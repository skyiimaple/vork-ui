<script setup lang="ts">
import AiWorkbenchDemo from '../.vitepress/demos/AiWorkbenchDemo.vue'
</script>

# AI 组件总览

`vork-ui` 提供一套面向对话式 AI 与 Agent 协同场景的零依赖组件与流式状态管理组合，无缝复用 Warm Studio × Obsidian 设计令牌与内置 SVG 图标系统（含 **7 个 AI 专属动效 SVG** 与 **30+ AI 场景静态图标**，可前往 [图标与动效](/icons/) 浏览）。

## 综合工作台演示

下面的完整工作台组合了 **10 个 AI 组件** 与 **`useAiStream`**：支持会话切换与置顶、模型检索、模拟流式输出、中途停止、思考链展开、工具调用 JSON 预览、引用来源及人工审批操作。

<demo-box title="AI Agent 对话工作台（可交互）" :padded="false">
  <div style="padding: 16px">
    <ai-workbench-demo />
  </div>
</demo-box>

## 组件与能力清单

### 对话与输入

| 名称           | 定位                                                               | 文档                       |
| -------------- | ------------------------------------------------------------------ | -------------------------- |
| `VAiBubble`    | 支持 `user / assistant / system / tool` 角色、流式光标与插槽的气泡 | [查看详情](/ai/bubble)     |
| `VAiComposer`  | 多行输入、IME 防误触发送、附件上下文标签与停止生成按钮             | [查看详情](/ai/composer)   |
| `VAiPrompts`   | 开场提示卡与追问建议胶囊（`grid / list / wrap`）                   | [查看详情](/ai/prompts)    |
| `VAiActionBar` | 复制、重新生成、赞踩反馈与模型 / Token / 耗时元数据栏              | [查看详情](/ai/action-bar) |

### Agent 推理与协作

| 名称              | 定位                                              | 文档                          |
| ----------------- | ------------------------------------------------- | ----------------------------- |
| `VAiThinking`     | DeepSeek-R1 / Claude 风格的深度思考推理链折叠面板 | [查看详情](/ai/thinking)      |
| `VAiToolCall`     | 工具调用状态、耗时与可折叠入参 / 出参 JSON 详情卡 | [查看详情](/ai/tool-call)     |
| `VAiSources`      | 检索引用来源（编号胶囊与摘要卡片双布局）          | [查看详情](/ai/sources)       |
| `VAiApprovalCard` | Agent 执行高风险操作前的人工审批确认卡            | [查看详情](/ai/approval-card) |

### 会话、模型与流式调度

| 名称               | 定位                                                                          | 文档                           |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------ |
| `VAiConversations` | 按时间/置顶分组的会话历史侧边列表                                             | [查看详情](/ai/conversations)  |
| `VAiModelPicker`   | 按服务商分组、支持关键词检索与上下文窗口标识的模型选择器                      | [查看详情](/ai/model-picker)   |
| `VAiModelSettings` | 多供应商 Base URL / API Key / 模型启用配置面板，纯展示受控                    | [查看详情](/ai/model-settings) |
| `useAiStream`      | 统一管理 `AsyncIterable` / SSE 流式状态、`AbortController` 与 `parseSseLines` | [查看详情](/ai/use-ai-stream)  |
