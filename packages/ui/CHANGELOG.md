# Changelog

## 1.1.1

- 新增 5 个内置 24×24 静态 SVG 图标：`bell`、`clipboard-list`、`save`、`smartphone`、`snowflake`。

## 1.1.0

- 新增 `VAiModelSettings`：纯展示、受控的多供应商模型配置面板，支持启用 / 停用、新增 / 删除供应商与自定义模型。
- 导出 `VAiProviderConfig`、`VAiManagedModel` 及相关辅助函数，便于将已启用模型映射为 `VAiModelPicker` 选项。
- 新增基于版本 tag 的 npm 发布 workflow，使用 trusted publishing（OIDC），无需长期 npm token。
