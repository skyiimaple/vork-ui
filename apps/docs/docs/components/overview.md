# 组件总览

`vork-ui` 共导出 **60 个 Vue 3 组件**（含 11 个 AI 专属组件）与 **6 个组合式函数**，按职责分为以下 7 类。

## 布局与壳层 (3)

| 组件        | 说明                                                                | 文档                                   |
| ----------- | ------------------------------------------------------------------- | -------------------------------------- |
| `VAppShell` | 十字交点折叠应用工作台（支持 `hidden` / `rail`、`⌘B` 与移动端抽屉） | [查看详情](/components/app-shell)      |
| `VSidebar`  | 标准侧边栏容器（`#brand` / 默认导航区 / `#footer`）                 | [查看详情](/components/sidebar-topbar) |
| `VTopbar`   | 顶部栏容器（`#left` / `#center` / `#right` 与阅读进度条）           | [查看详情](/components/sidebar-topbar) |

## 图标与动效 (2)

| 组件         | 说明                                                    | 文档                                         |
| ------------ | ------------------------------------------------------- | -------------------------------------------- |
| `VIcon`      | 统一静态 SVG 与动效 SVG 渲染入口（139+ 内置图标）       | [查看详情](/icons/)                          |
| `VMotionSvg` | 动效 SVG 安全容器，支持远程加载、白名单消毒与作用域隔离 | [查看详情](/icons/#vmotionsvg-动效-svg-容器) |

## 基础与表单 (10)

| 组件            | 说明                                               | 文档                                  |
| --------------- | -------------------------------------------------- | ------------------------------------- |
| `VButton`       | 多变体、多尺寸、支持加载态与左右图标的按钮         | [查看详情](/components/button)        |
| `VIconButton`   | 带无障碍标签的纯图标按钮，支持圆形与加载态         | [查看详情](/components/button)        |
| `VInput`        | 单行文本输入框，支持前后缀图标、一键清空与等宽字体 | [查看详情](/components/input)         |
| `VTextarea`     | 多行文本域，支持字符计数与等宽模式                 | [查看详情](/components/input)         |
| `VSelect`       | 自定义下拉选择器，支持选项描述与关键词搜索         | [查看详情](/components/select)        |
| `VDatePicker`   | 自定义日期与日期时间选择器，支持三级视图与范围限制 | [查看详情](/components/date-picker)   |
| `VCheckbox`     | 支持 `indeterminate` 半选态与描述文案的复选框      | [查看详情](/components/selection)     |
| `VSwitch`       | 双尺寸滑动开关控件                                 | [查看详情](/components/selection)     |
| `VFormField`    | 表单项包装器（标签、必填标记、提示文案与错误提示） | [查看详情](/components/form-field)    |
| `VFileDropzone` | 拖拽 / 点击文件上传区域，内置格式与大小校验        | [查看详情](/components/file-dropzone) |

## 导航与主题 (8)

| 组件           | 说明                                               | 文档                                 |
| -------------- | -------------------------------------------------- | ------------------------------------ |
| `VThemeToggle` | 一键切换 Warm Studio / Obsidian 主题按钮           | [查看详情](/components/theme-toggle) |
| `VSegmented`   | 分段控制器，支持图标与计数徽标                     | [查看详情](/components/tabs)         |
| `VTabs`        | 线条 (`line`) 与胶囊 (`pill`) 两种风格的标签页     | [查看详情](/components/tabs)         |
| `VFilterPills` | 支持单选与多选的胶囊筛选器                         | [查看详情](/components/filter-pills) |
| `VCollapsible` | 支持受控 / 非受控模式的折叠面板                    | [查看详情](/components/collapsible)  |
| `VBreadcrumb`  | 层级路径导航，支持自定义分隔图标与超长路径自动折叠 | [查看详情](/components/breadcrumb)   |
| `VPagination`  | 页码跳转与每页条数切换分页器                       | [查看详情](/components/pagination)   |
| `VTree`        | 支持展开/折叠、节点选择与自定义节点插槽的树形控件  | [查看详情](/components/tree)         |

## 数据展示 (16)

| 组件              | 说明                                               | 文档                                      |
| ----------------- | -------------------------------------------------- | ----------------------------------------- |
| `VAvatar`         | 成员头像，支持首字母哈希回退、自定义尺寸与在线状态 | [查看详情](/components/avatar)            |
| `VAvatarGroup`    | 叠放头像组，支持最大展示数与 `+N` 溢出折叠提示     | [查看详情](/components/avatar)            |
| `VCard`           | 基础卡片容器（标题、副标题、操作区与底部栏）       | [查看详情](/components/card)              |
| `VStatCard`       | 指标统计卡（主数值、增量徽标、图标与说明）         | [查看详情](/components/card)              |
| `VBadge`          | 7 种语义色调与圆点脉冲徽标                         | [查看详情](/components/badge-tag)         |
| `VTag`            | 可选中、可关闭、带图标的标签                       | [查看详情](/components/badge-tag)         |
| `VDataTable`      | 支持排序、多选、虚拟滚动、列设置与自定义插槽的表格 | [查看详情](/components/data-table)        |
| `VVirtualList`    | 基于 `useVirtualList` 的定高/动态行高虚拟列表      | [查看详情](/components/virtual-list)      |
| `VLikeButton`     | 支持心形/拇指、动效与千分位简写的点赞按钮          | [查看详情](/components/blog-engagement)   |
| `VCommentSection` | 博客评论与楼中楼回复区（支持点赞、排序、删除）     | [查看详情](/components/blog-engagement)   |
| `VArticleNav`     | 上一篇/下一篇文章切换卡片（路由无关、支持插槽）    | [查看详情](/components/blog-engagement)   |
| `VProgressBar`    | 支持预警/危险阈值自动变色的进度条                  | [查看详情](/components/progress-skeleton) |
| `VSkeleton`       | `text` / `rect` / `circle` 骨架屏占位              | [查看详情](/components/progress-skeleton) |
| `VCodeBlock`      | 带标题栏与一键复制功能的代码展示块                 | [查看详情](/components/code-text)         |
| `VTextClamp`      | 多行文本折叠、内联/渐隐/浮层展开与复制             | [查看详情](/components/code-text)         |
| `VEmptyState`     | 空状态插画、文案与动作引导区                       | [查看详情](/components/empty-state)       |

## 浮层与反馈 (10)

| 组件              | 说明                                                   | 文档                                     |
| ----------------- | ------------------------------------------------------ | ---------------------------------------- |
| `VModal`          | 多尺寸模态对话框                                       | [查看详情](/components/modal)            |
| `VConfirmDialog`  | 确认对话框（支持受控模式或自动绑定 `useConfirm()`）    | [查看详情](/components/modal)            |
| `VDrawer`         | 左右滑出抽屉面板                                       | [查看详情](/components/drawer)           |
| `VPopover`        | 点击 / 悬停触发的气泡浮层                              | [查看详情](/components/popover-dropdown) |
| `VDropdown`       | 带图标、分隔线与危险样式的下拉菜单                     | [查看详情](/components/popover-dropdown) |
| `VContextMenu`    | 右键上下文菜单，支持视口边界防溢出与快捷键提示         | [查看详情](/components/context-menu)     |
| `VTooltip`        | 支持详情说明与快捷键徽标的文字提示                     | [查看详情](/components/tooltip)          |
| `VCommandPalette` | 全局命令搜索与键盘导航面板（默认支持 `⌘K` / `Ctrl+K`） | [查看详情](/components/command-palette)  |
| `VToastHost`      | 全局 Toast 轻提示挂载容器                              | [查看详情](/components/toast)            |
| `VMessageHost`    | 居中轻量级全局消息容器，支持上/中/下停靠与自定义高度   | [查看详情](/components/message)          |

## AI 与 Agent 套件 (11)

| 组件               | 说明                                                    | 文档                           |
| ------------------ | ------------------------------------------------------- | ------------------------------ |
| `VAiBubble`        | 支持流式光标、角色对齐与自定义正文插槽的对话气泡        | [查看详情](/ai/bubble)         |
| `VAiThinking`      | DeepSeek / Claude 风格的深度思考与推理链折叠面板        | [查看详情](/ai/thinking)       |
| `VAiToolCall`      | Agent / MCP 工具调用状态、耗时与入参出参 JSON 卡片      | [查看详情](/ai/tool-call)      |
| `VAiSources`       | 检索引用来源展示（胶囊与摘要卡片双布局）                | [查看详情](/ai/sources)        |
| `VAiApprovalCard`  | 高风险操作人工审批确认卡                                | [查看详情](/ai/approval-card)  |
| `VAiComposer`      | 支持 Enter 发送、IME 防误触、附件胶囊与停止生成的输入器 | [查看详情](/ai/composer)       |
| `VAiPrompts`       | 网格 / 列表 / 追问胶囊推荐提示词列表                    | [查看详情](/ai/prompts)        |
| `VAiConversations` | 分组、置顶与增删管理的对话历史列表                      | [查看详情](/ai/conversations)  |
| `VAiModelPicker`   | 支持服务商分组与搜索过滤的模型选择器                    | [查看详情](/ai/model-picker)   |
| `VAiModelSettings` | 多供应商接口与模型启用配置面板                          | [查看详情](/ai/model-settings) |
| `VAiActionBar`     | 复制、重新生成、赞踩反馈与 Token 耗时元数据栏           | [查看详情](/ai/action-bar)     |
