<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VAiActionBar,
  VAiApprovalCard,
  VAiBubble,
  VAiComposer,
  VAiConversations,
  VAiModelPicker,
  VAiPrompts,
  VAiSources,
  VAiThinking,
  VAiToolCall,
  VButton,
  type AiApprovalStatus,
  type AiFeedbackValue,
  type VAiConversationItem,
  type VAiModelOption,
  type VAiPromptItem,
  type VAiSourceItem,
  useAiStream,
  useToast,
} from 'vork-ui'

interface DemoTurn {
  id: string
  role: 'user' | 'assistant'
  content: string
  thinking?: string
  thinkingDurationMs?: number
  toolCall?: {
    name: string
    summary: string
    input: Record<string, unknown>
    output: Record<string, unknown>
    durationMs: number
  }
  sources?: readonly VAiSourceItem[]
  approval?: {
    title: string
    description: string
    actionName: string
    status: AiApprovalStatus
  }
  feedback?: AiFeedbackValue
  tokens?: number
  durationMs?: number
}

const toast = useToast()
const stream = useAiStream()

const models: readonly VAiModelOption[] = [
  {
    id: 'deepseek-v4-pro',
    label: 'DeepSeek V4 Pro',
    provider: 'DeepSeek',
    description: '深度推理模型，适合架构排查与代码生成',
    contextWindow: '1M',
    tags: ['Reasoning', 'Streaming'],
  },
  {
    id: 'claude-sonnet-5-6',
    label: 'Claude Sonnet 5.6',
    provider: 'Anthropic',
    description: '均衡型工程助手，工具调用准确率高',
    contextWindow: '200K',
    tags: ['Tools', 'Vision'],
  },
  {
    id: 'gemini-4-neon',
    label: 'Gemini 4 Neon',
    provider: 'Google',
    description: '长上下文分析与多模态理解',
    contextWindow: '1M',
    tags: ['Long Context'],
  },
]

const selectedModel = ref<string>('deepseek-v4-pro')
const activeConvId = ref<string>('conv-gateway')
const draft = ref('')
const attachments = ref([{ id: 'att-1', name: 'vitepress-config.ts', meta: '3.2 KB' }])

const conversations = ref<VAiConversationItem[]>([
  {
    id: 'conv-gateway',
    title: 'AI 网关流式调度排查',
    preview: '已验证 SSE 断流恢复策略',
    group: '今天',
    pinned: true,
  },
  {
    id: 'conv-ui',
    title: 'vork-ui 组件库设计规范',
    preview: 'Warm Studio × Obsidian Tokens',
    group: '今天',
  },
  {
    id: 'conv-sql',
    title: 'Postgres 索引优化建议',
    preview: 'EXPLAIN ANALYZE 诊断记录',
    group: '近 7 天',
  },
])

const starterPrompts: readonly VAiPromptItem[] = [
  {
    id: 'p-sse',
    label: '检查 SSE 流式中断恢复',
    description: '模拟深度思考、工具调用与引用来源完整流程',
    icon: 'sparkles',
    badge: '推荐',
  },
  {
    id: 'p-approval',
    label: '生成高风险变更审批单',
    description: '演示 Agent 发起写操作前的 VAiApprovalCard 人工确认',
    icon: 'shield-alert',
  },
  {
    id: 'p-tokens',
    label: '总结 Warm Studio 令牌规范',
    description: '输出精简建议并附带知识库引用胶囊',
    icon: 'palette',
  },
]

const turnsByConv = ref<Record<string, DemoTurn[]>>({
  'conv-gateway': [
    {
      id: 't-1',
      role: 'user',
      content: '请帮我核对 AI 网关 SSE 流式输出在客户端中断时的状态清理逻辑。',
    },
    {
      id: 't-2',
      role: 'assistant',
      thinking:
        '1. 检查 useAiStream() 中的 AbortController 生命周期。\n2. 确认组件卸载 onUnmounted 时会自动调用 abort()。\n3. 检索 packages/ui 中的 SSE 解析工具函数。',
      thinkingDurationMs: 1200,
      toolCall: {
        name: 'inspect_vork_stream',
        summary: '检查 packages/ui/src/composables/use-ai-stream.ts',
        input: { target: 'useAiStream', checkAbort: true },
        output: { autoAbortOnUnmount: true, statusOnAbort: 'aborted' },
        durationMs: 185,
      },
      content:
        '已核对完毕：`useAiStream()` 在每次 `start()` 前都会先中止未完成的上游请求，并在组件卸载时自动触发 `AbortController.abort()`。\n\n当客户端手动点击「停止」时，状态会稳定落到 `aborted`，同时保留已接收的 `content` 与 `thinking` 片段。',
      sources: [
        { id: 's1', title: 'use-ai-stream.ts 源码', domain: 'packages/ui', score: 0.96 },
        { id: 's2', title: 'Vork AI 网关契约', url: 'https://vorkweb.cn', score: 0.89 },
      ],
      approval: {
        title: '应用生产网关超时重试参数？',
        description: '将 SSE 空闲超时由 30s 调整为 45s，需要管理员确认后下发配置。',
        actionName: 'gateway:update-timeout',
        status: 'pending',
      },
      tokens: 348,
      durationMs: 1420,
      feedback: null,
    },
  ],
  'conv-ui': [],
  'conv-sql': [],
})

const currentTurns = computed(() => turnsByConv.value[activeConvId.value] ?? [])

function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

async function runSimulatedReply(promptText: string) {
  const list = (turnsByConv.value[activeConvId.value] ??= [])
  list.push({
    id: `u-${Date.now()}`,
    role: 'user',
    content: promptText,
  })

  await stream.start(async ({ signal, push }) => {
    const thinkSteps = ['正在解析问题上下文…\n', '匹配当前选定模型能力与工具清单…']
    for (const chunk of thinkSteps) {
      await sleep(220, signal)
      push({ thinkingDelta: chunk })
    }

    const answer = `已收到指令：「${promptText}」。\n当前演示运行在 ${selectedModel.value} 模拟通道，你可以随时点击右下角「停止」按钮测试 AbortSignal 中断效果。`
    for (const ch of answer.split('')) {
      await sleep(24, signal)
      push({ delta: ch })
    }
    push({ usage: { totalTokens: 128 } })
  })

  if (stream.status.value === 'done' || stream.status.value === 'aborted') {
    list.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      thinking: stream.thinking.value || undefined,
      thinkingDurationMs: 440,
      content: stream.content.value,
      tokens: stream.usage.value?.totalTokens,
      durationMs: stream.durationMs.value,
      feedback: null,
    })
  }
}

function handleSubmit(text: string) {
  draft.value = ''
  void runSimulatedReply(text)
}

function handlePromptSelect(item: VAiPromptItem) {
  void runSimulatedReply(item.prompt ?? item.label)
}

function createConversation() {
  const id = `conv-${Date.now()}`
  conversations.value.unshift({
    id,
    title: `新对话 ${conversations.value.length + 1}`,
    preview: '等待开始…',
    group: '今天',
  })
  turnsByConv.value[id] = []
  activeConvId.value = id
}

function deleteConversation(item: VAiConversationItem) {
  conversations.value = conversations.value.filter((c) => c.id !== item.id)
  if (activeConvId.value === item.id) {
    activeConvId.value = conversations.value[0]?.id ?? ''
  }
}

function removeAttachment(id: string) {
  attachments.value = attachments.value.filter((item) => item.id !== id)
}

function updateApproval(turn: DemoTurn, next: AiApprovalStatus) {
  if (!turn.approval) return
  turn.approval.status = next
  toast.success(next === 'approved' ? '已批准 Agent 执行' : '已拒绝该操作')
}
</script>

<template>
  <div class="wb-demo">
    <div class="wb-demo__sidebar">
      <v-ai-conversations
        v-model:active-id="activeConvId"
        :items="conversations"
        pinnable
        @create="createConversation"
        @delete="deleteConversation"
        @pin="(item) => (item.pinned = !item.pinned)"
      />
    </div>

    <div class="wb-demo__main">
      <header class="wb-demo__topbar">
        <v-ai-model-picker v-model="selectedModel" :models="models" size="sm" />
        <v-button
          size="sm"
          variant="ghost"
          icon="rotate-ccw"
          @click="turnsByConv[activeConvId] = []"
        >
          清空当前会话
        </v-button>
      </header>

      <div class="wb-demo__stream">
        <v-ai-prompts
          v-if="!currentTurns.length && !stream.isStreaming.value"
          title="试试这些快捷指令"
          :items="starterPrompts"
          layout="grid"
          @select="handlePromptSelect"
        />

        <template v-for="turn in currentTurns" :key="turn.id">
          <v-ai-bubble :role="turn.role" :content="turn.content">
            <template #default>
              <div class="wb-demo__stack">
                <v-ai-thinking
                  v-if="turn.thinking"
                  :content="turn.thinking"
                  :duration-ms="turn.thinkingDurationMs"
                />
                <v-ai-tool-call
                  v-if="turn.toolCall"
                  :name="turn.toolCall.name"
                  :summary="turn.toolCall.summary"
                  :input="turn.toolCall.input"
                  :output="turn.toolCall.output"
                  :duration-ms="turn.toolCall.durationMs"
                />
                <p class="vk-ai-bubble__text">{{ turn.content }}</p>
                <v-ai-sources v-if="turn.sources?.length" :items="turn.sources" layout="pills" />
                <v-ai-approval-card
                  v-if="turn.approval"
                  :title="turn.approval.title"
                  :description="turn.approval.description"
                  :action-name="turn.approval.actionName"
                  :status="turn.approval.status"
                  risk="medium"
                  @approve="updateApproval(turn, 'approved')"
                  @reject="updateApproval(turn, 'rejected')"
                />
              </div>
            </template>

            <template v-if="turn.role === 'assistant'" #footer>
              <v-ai-action-bar
                v-model:feedback="turn.feedback"
                :copy-text="turn.content"
                :tokens="turn.tokens"
                :duration-ms="turn.durationMs"
                :model="selectedModel"
                @copy="toast.success('已复制回复内容')"
                @regenerate="toast.info('已触发重新生成')"
              />
            </template>
          </v-ai-bubble>
        </template>

        <v-ai-bubble v-if="stream.isStreaming.value" role="assistant" status="streaming">
          <div class="wb-demo__stack">
            <v-ai-thinking
              v-if="stream.thinking.value"
              status="thinking"
              :content="stream.thinking.value"
              default-open
            />
            <p class="vk-ai-bubble__text">
              {{ stream.content.value }}<span class="vk-ai-cursor" />
            </p>
          </div>
        </v-ai-bubble>
      </div>

      <div class="wb-demo__composer">
        <v-ai-composer
          v-model="draft"
          :streaming="stream.isStreaming.value"
          :attachments="attachments"
          @submit="handleSubmit"
          @stop="stream.abort()"
          @remove-attachment="removeAttachment"
        >
          <template #toolbar-left>
            <v-button
              size="sm"
              variant="ghost"
              icon="paperclip"
              @click="
                attachments.push({
                  id: `att-${Date.now()}`,
                  name: 'context.json',
                  meta: '1.1 KB',
                })
              "
            >
              添加上下文
            </v-button>
          </template>
        </v-ai-composer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wb-demo {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: 540px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-lg);
  background: var(--vk-bg-canvas);
  overflow: hidden;
}

@media (max-width: 768px) {
  .wb-demo {
    grid-template-columns: 1fr;
  }
  .wb-demo__sidebar {
    border-right: none;
    border-bottom: 1px solid var(--vk-border);
  }
}

.wb-demo__sidebar {
  padding: 12px;
  background: var(--vk-bg-rail);
  border-right: 1px solid var(--vk-border);
}

.wb-demo__main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.wb-demo__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--vk-border);
  background: var(--vk-bg-surface);
}

.wb-demo__stream {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px;
  max-height: 400px;
  overflow-y: auto;
}

.wb-demo__stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wb-demo__composer {
  padding: 12px 16px 16px;
  border-top: 1px solid var(--vk-border-subtle);
  background: var(--vk-bg-canvas);
}
</style>
