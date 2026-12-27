import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import {
  VAiActionBar,
  VAiApprovalCard,
  VAiBubble,
  VAiComposer,
  VAiConversations,
  VAiMessageList,
  VAiModelPicker,
  VAiPrompts,
  VAiSources,
  VAiThinking,
  VAiToolCall,
  parseSseLines,
  useAiStream,
} from '../index'

describe('AI components and useAiStream', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('VAiBubble renders role alignment, streaming cursor, error status, and custom slot', () => {
    const userBubble = mount(VAiBubble, {
      props: { role: 'user', content: '你好，帮我排查构建报错' },
    })
    expect(userBubble.classes()).toContain('vk-ai-bubble--right')
    expect(userBubble.text()).toContain('你好，帮我排查构建报错')

    const streamingBubble = mount(VAiBubble, {
      props: { role: 'assistant', content: '正在分析', status: 'streaming' },
    })
    expect(streamingBubble.find('.vk-ai-cursor').exists()).toBe(true)

    const errorBubble = mount(VAiBubble, {
      props: { role: 'assistant', status: 'error', errorText: '上游超时' },
      slots: { default: '<div class="custom-md">自定义插槽正文</div>' },
    })
    expect(errorBubble.find('.custom-md').text()).toBe('自定义插槽正文')
    expect(errorBubble.find('[role="alert"]').text()).toContain('上游超时')
  })

  it('VAiThinking toggles open state and displays formatted duration', async () => {
    const wrapper = mount(VAiThinking, {
      props: {
        status: 'done',
        durationMs: 1500,
        content: '先检查 tsconfig，再验证 VitePress SSR 外部依赖配置。',
      },
    })
    expect(wrapper.text()).toContain('1.5s')
    expect(wrapper.find('.vk-ai-thinking__body').exists()).toBe(false)

    await wrapper.find('button.vk-ai-thinking__trigger').trigger('click')
    expect(wrapper.find('.vk-ai-thinking__body').text()).toContain('VitePress SSR')
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true])
  })

  it('VAiToolCall renders status badge and toggles JSON input/output details', async () => {
    const wrapper = mount(VAiToolCall, {
      props: {
        name: 'ai_gateway_invoke',
        status: 'success',
        summary: 'deepseek-flash · 128 tokens',
        input: { model: 'deepseek-flash', temperature: 0.2 },
        output: { ok: true },
        durationMs: 320,
      },
    })
    expect(wrapper.text()).toContain('ai_gateway_invoke')
    expect(wrapper.text()).toContain('320ms')
    expect(wrapper.find('.vk-ai-tool__body').exists()).toBe(false)

    await wrapper.find('button.vk-ai-tool__head').trigger('click')
    expect(wrapper.find('.vk-ai-tool__body').text()).toContain('"deepseek-flash"')
    expect(wrapper.find('.vk-ai-tool__body').text()).toContain('"ok": true')
  })

  it('VAiSources renders pills/cards, filters unsafe URLs, and expands remaining items', async () => {
    const items = [
      { id: '1', title: '官方文档', url: 'https://vorkweb.cn/docs', snippet: '使用指南' },
      { id: '2', title: '危险协议', url: 'javascript:alert(1)' },
      { id: '3', title: '本地知识', domain: 'knowledge-base', score: 0.92 },
    ]
    const wrapper = mount(VAiSources, {
      props: { items, maxVisible: 2, layout: 'pills' },
    })

    expect(wrapper.findAll('.vk-ai-sources__pill')).toHaveLength(2)
    // javascript: URL should render as button instead of anchor
    expect(wrapper.findAll('a.vk-ai-sources__pill')).toHaveLength(1)

    await wrapper.find('.vk-ai-sources__head button').trigger('click')
    expect(wrapper.findAll('.vk-ai-sources__pill')).toHaveLength(3)

    await wrapper.findAll('.vk-ai-sources__pill')[2]!.trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ id: '3' })
  })

  it('VAiApprovalCard emits approve/reject in pending state and renders resolved badge', async () => {
    const status = ref<'pending' | 'approved' | 'rejected'>('pending')
    const onApprove = vi.fn(() => {
      status.value = 'approved'
    })
    const wrapper = mount({
      components: { VAiApprovalCard },
      setup: () => ({ status, onApprove }),
      template: `
        <v-ai-approval-card
          title="执行数据库迁移"
          risk="high"
          :status="status"
          :details="[{ label: '环境', value: 'staging' }]"
          @approve="onApprove"
        />
      `,
    })

    const approveBtn = wrapper.findAll('button').find((btn) => btn.text().includes('批准执行'))
    await approveBtn?.trigger('click')
    expect(onApprove).toHaveBeenCalledTimes(1)
    await nextTick()
    expect(wrapper.text()).toContain('已批准执行')
  })

  it('VAiComposer handles Enter submit, Shift+Enter, IME composition, stop button, and attachments', async () => {
    const value = ref('你好世界')
    const wrapper = mount({
      components: { VAiComposer },
      setup: () => ({
        value,
        attachments: [{ id: 'f1', name: 'schema.sql', meta: '4 KB' }],
      }),
      template: `
        <v-ai-composer
          v-model="value"
          :attachments="attachments"
          @submit="(v) => $emit('submitted', v)"
        />
      `,
    })

    const textarea = wrapper.find('textarea')
    // Shift+Enter should not submit
    await textarea.trigger('keydown', { key: 'Enter', shiftKey: true })
    expect(wrapper.emitted('submitted')).toBeUndefined()

    // IME composition should block Enter submit
    await textarea.trigger('compositionstart')
    await textarea.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('submitted')).toBeUndefined()
    await textarea.trigger('compositionend')

    // Plain Enter submits trimmed content
    await textarea.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('submitted')?.[0]).toEqual(['你好世界'])

    // Streaming mode shows stop button
    const streamingWrapper = mount(VAiComposer, {
      props: { modelValue: '', streaming: true },
    })
    await streamingWrapper.find('button').trigger('click')
    expect(streamingWrapper.emitted('stop')).toHaveLength(1)
  })

  it('VAiPrompts and VAiConversations emit selection and actions', async () => {
    const prompts = mount(VAiPrompts, {
      props: {
        items: [
          { id: 'p1', label: '总结文档', icon: 'sparkles' },
          { id: 'p2', label: '已禁用', disabled: true },
        ],
      },
    })
    const promptBtns = prompts.findAll('button.vk-ai-prompts__item')
    await promptBtns[1]!.trigger('click')
    expect(prompts.emitted('select')).toBeUndefined()
    await promptBtns[0]!.trigger('click')
    expect(prompts.emitted('select')?.[0]?.[0]).toMatchObject({ id: 'p1' })

    const convs = mount(VAiConversations, {
      props: {
        activeId: 'c1',
        pinnable: true,
        items: [
          { id: 'c1', title: '组件库重构', group: '今天', pinned: true },
          { id: 'c2', title: 'SQL 索引优化', group: '近 7 天' },
        ],
      },
    })
    expect(convs.text()).toContain('置顶会话')
    expect(convs.text()).toContain('近 7 天')

    await convs.findAll('button.vk-ai-conv__select')[1]!.trigger('click')
    expect(convs.emitted('update:activeId')?.[0]).toEqual(['c2'])

    await convs.find('button[aria-label="删除会话"]').trigger('click')
    expect(convs.emitted('delete')?.[0]?.[0]).toMatchObject({ id: 'c1' })
  })

  it('VAiModelPicker filters models and emits selection', async () => {
    const picked = ref('gpt-6.1-sol')
    const wrapper = mount({
      components: { VAiModelPicker },
      setup: () => ({
        picked,
        models: [
          { id: 'gpt-6.1-sol', label: 'GPT-6.1 Sol', provider: 'OpenAI', contextWindow: '1M' },
          {
            id: 'claude-sonnet-5-6',
            label: 'Claude Sonnet 5.6',
            provider: 'Anthropic',
            contextWindow: '200K',
          },
        ],
      }),
      template: '<v-ai-model-picker v-model="picked" :models="models" />',
    })

    await wrapper.find('button.vk-ai-model-trigger').trigger('click')
    await nextTick()

    const searchInput = document.body.querySelector('.vk-ai-model-menu input') as HTMLInputElement
    searchInput.value = 'claude'
    searchInput.dispatchEvent(new Event('input'))
    await nextTick()

    const options = document.body.querySelectorAll('.vk-ai-model-menu__option')
    expect(options).toHaveLength(1)
    ;(options[0] as HTMLButtonElement).click()
    await nextTick()
    expect(picked.value).toBe('claude-sonnet-5-6')
    wrapper.unmount()
  })

  it('VAiActionBar handles copy, regenerate, and feedback toggle', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const wrapper = mount(VAiActionBar, {
      props: { copyText: 'hello ai', feedback: null, tokens: 420, durationMs: 850 },
    })

    await wrapper.find('button.vk-ai-actions__btn').trigger('click')
    expect(writeText).toHaveBeenCalledWith('hello ai')
    expect(wrapper.text()).toContain('已复制')
    expect(wrapper.emitted('copy')).toHaveLength(1)

    await wrapper.find('button[aria-label="有帮助"]').trigger('click')
    expect(wrapper.emitted('update:feedback')?.[0]).toEqual(['up'])
  })

  it('useAiStream and parseSseLines manage streaming, abort, and SSE parsing', async () => {
    const parsed = parseSseLines(
      'data: {"delta":"你"}\n\ndata: {"delta":"好"}\n\ndata: {"incomplete',
    )
    expect(parsed.events).toEqual(['{"delta":"你"}', '{"delta":"好"}'])
    expect(parsed.rest).toBe('data: {"incomplete')

    const stream = useAiStream()
    await stream.start(async function* () {
      yield { thinkingDelta: '分析中…' }
      yield { delta: '你好，' }
      yield { delta: 'Vork！', usage: { totalTokens: 12 } }
    })

    expect(stream.status.value).toBe('done')
    expect(stream.thinking.value).toBe('分析中…')
    expect(stream.content.value).toBe('你好，Vork！')
    expect(stream.usage.value).toEqual({ totalTokens: 12 })

    // Abort mid-stream
    const pending = stream.start(
      ({ signal, push }) =>
        new Promise<void>((resolve) => {
          push('片段1')
          signal.addEventListener('abort', () => resolve())
        }),
    )
    expect(stream.isStreaming.value).toBe(true)
    stream.abort()
    await pending
    expect(stream.status.value).toBe('aborted')
    expect(stream.content.value).toBe('片段1')
  })

  it('supports VAiBubble borderless, VAiModelPicker ghost, VAiComposer upload, and VAiMessageList jump button', async () => {
    const bubble = mount(VAiBubble, {
      props: { role: 'assistant', variant: 'borderless', content: '无边框正文' },
    })
    expect(bubble.classes()).toContain('vk-ai-bubble--borderless')

    const picker = mount(VAiModelPicker, {
      props: {
        modelValue: 'm1',
        variant: 'ghost',
        models: [{ id: 'm1', label: 'Gemini Neon', provider: 'Google' }],
      },
    })
    expect(picker.find('button.vk-ai-model-trigger').classes()).toContain(
      'vk-ai-model-trigger--ghost',
    )

    const composer = mount(VAiComposer, {
      props: { modelValue: '', showUpload: true },
    })
    expect(composer.find('.vk-ai-composer__upload-btn').exists()).toBe(true)

    const list = mount(VAiMessageList, {
      props: { scrollTrigger: 1, threshold: 40 },
      slots: { default: '<div class="msg">Hello</div>' },
    })
    await nextTick()
    const viewport = list.find('.vk-ai-messages__viewport').element as HTMLDivElement
    Object.defineProperty(viewport, 'scrollHeight', { value: 1000, configurable: true })
    Object.defineProperty(viewport, 'clientHeight', { value: 400, configurable: true })
    viewport.scrollTop = 100
    await list.find('.vk-ai-messages__viewport').trigger('scroll')
    await nextTick()
    expect(list.find('.vk-ai-messages__jump').exists()).toBe(true)

    await list.setProps({ scrollTrigger: 2 })
    await nextTick()
    await nextTick()
    expect(list.find('.vk-ai-messages__jump').text()).toContain('1 条新消息')
  })
})
