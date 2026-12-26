# Changelog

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
