# Changelog

## Unreleased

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
