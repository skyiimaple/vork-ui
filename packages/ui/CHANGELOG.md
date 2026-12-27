# Changelog

## 1.1.5

### 新增

- 新增 `VAiMessageList` AI 对话消息列表组件，统一管理消息渲染与自动滚动体验。

### 优化

- 优化 `VAiBubble`、`VAiComposer`、`VAiModelPicker` 交互细节与 `ai.css` 样式，并补充对应单元测试。

## 1.1.4

### 新增

- 新增工作区基础组件：`VAvatar`、`VAvatarGroup`、`VBreadcrumb`、`VContextMenu`，并补充对应文档、交互演示与单元测试。
- 新增 `VMessageHost` 与 `useMessage()` 全局消息能力，支持上 / 中 / 下（`top` / `center` / `bottom`）停靠与自定义 `offset` 垂直偏移。
- 新增 `brand-vork-space` 动效图标、远程 SVG 图标清单加载器 `loadRemoteIcons()`（支持 `localStorage` 缓存与 ETag 校验）及 `icons:promote` 转正脚本。
- `VBreadcrumb`：新增容器宽度不足时自动收缩为单个图标按钮并弹出完整路径下拉菜单的能力（`collapsible` / `collapseIcon`）。

### 优化

- 修复 `VModal` / `VConfirmDialog` 无正文时的空白间距与双边框问题，修复 `VToastHost` 垂直对齐。
- 修复 `VBreadcrumb` 窄宽节点重叠与 VitePress `.vp-doc` 样式泄漏问题。
- 优化 `VTopbar` 左右区域弹性收缩与 `--vk-z-dropdown` 层级，避免弹窗内下拉浮层被遮挡。

## 1.1.3

### 新增

- 按钮（`VButton`）与图标按钮（`VIconButton`）新增点击按压与波纹反馈动画。
- 弹窗、抽屉、浮层与轻提示（`VModal`、`VDrawer`、`VDropdown`、`VPopover`、`VSelect`、`VCommandPalette`、`VTooltip`、`VToastHost`）统一补充进出场过渡动画。
- `VDataTable`：重构为表头与表体分离滚动，优化右上角列设置入口，并支持三态排序切换（升序 / 降序 / 恢复默认）。

### 优化

- `VDataTable`：操作列默认改为左对齐并支持 `actionsAlign` 配置；优化隐藏列后的横向滚动宽度与列设置全选交互；调高表头行高以增强与数据行的层级区分。
- 发布流程：npm 发布完成后自动读取变更日志创建 GitHub Release。

## 1.1.2

### 新增

- 新增 `VDatePicker` 日期/日期时间选择器，并由 `VInput` 在 `type="date"` 与 `type="datetime-local"` 时自动委托渲染。
- 新增 `useVirtualList` 组合式函数与 `VVirtualList` 虚拟列表组件，支持定高与动态行高模式。
- 新增博客互动与文章导航组件：`VLikeButton`、`VCommentSection`、`VArticleNav`。
- 新增静态图标 `flame`、`message-square-dot` 与动效图标 `like-burst`。

### 优化

- `VDataTable`：修复行高撑开、滚动条与 `.vp-doc` 样式泄漏；新增 `density`、`scrollX`、左右 `fixed` 固定列与边缘阴影、表头右上角图标式列设置（`localStorage` 持久化）、`#toolbar` / `#footer` 插槽及定高/动态行高虚拟滚动。

## 1.1.1

- 新增 5 个内置 24×24 静态 SVG 图标：`bell`、`clipboard-list`、`save`、`smartphone`、`snowflake`。

## 1.1.0

- 新增 `VAiModelSettings`：纯展示、受控的多供应商模型配置面板，支持启用 / 停用、新增 / 删除供应商与自定义模型。
- 导出 `VAiProviderConfig`、`VAiManagedModel` 及相关辅助函数，便于将已启用模型映射为 `VAiModelPicker` 选项。
- 新增基于版本 tag 的 npm 发布 workflow，使用 trusted publishing（OIDC），无需长期 npm token。
