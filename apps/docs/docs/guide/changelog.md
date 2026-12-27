# 发版日志

`vork-ui` 遵循语义化版本（SemVer），通过版本 tag 经 npm Trusted Publishing（OIDC）自动发布。完整包级记录见仓库内 `packages/ui/CHANGELOG.md`。

## 1.1.4

### 新增

- **工作区基础组件套件**：新增 `VAvatar`、`VAvatarGroup`、`VBreadcrumb`、`VContextMenu` 及完整交互文档；`VBreadcrumb` 支持容器宽度不足时自动收缩为单个图标按钮并弹出完整路径菜单。
- **全局消息 `VMessageHost` & `useMessage`**：居中轻量级反馈体系，支持 `top` / `center` / `bottom` 停靠位置与 `offset` 自定义垂直高度。
- **远程图标体系**：新增 `brand-vork-space` 动效图标、`loadRemoteIcons()` 远程 SVG 清单加载器（内置 `localStorage` 缓存与 `If-None-Match` ETag 校验）及 `pnpm icons:promote` 内置转正脚本。

### 优化

- **弹窗与轻提示细节**：修复 `VModal` / `VConfirmDialog` 无正文时的空白带与双边框问题，统一 `VToastHost` 图标与关闭按钮垂直对齐。
- **顶栏、面包屑与浮层层级**：修复 `VBreadcrumb` 节点重叠与文档样式泄漏；优化 `VTopbar` 左右区弹性布局，并提升 `--vk-z-dropdown` 层级以兼容弹窗内下拉组件。

## 1.1.3

### 新增

- **按钮交互动效**：`VButton` 与 `VIconButton` 新增点击按压与波纹反馈动画。
- **浮层统一过渡动画**：为 `VModal`、`VDrawer`、`VDropdown`、`VPopover`、`VSelect`、`VCommandPalette`、`VTooltip` 与 `VToastHost` 统一补充进出场过渡动画。
- **数据表格 `VDataTable` 升级**：重构为表头表体分离滚动并优化右上角列设置入口，新增三态排序切换（升序 / 降序 / 恢复默认）。

### 优化

- **数据表格 `VDataTable` 细节**：操作列默认改为左对齐并支持 `actionsAlign` 配置；优化隐藏列后的横向滚动宽度与列设置全选交互；调高表头行高以增强与数据行的层级区分。
- **自动发版**：npm 发布 workflow 新增自动创建 GitHub Release 步骤。

## 1.1.2

### 新增

- **日期选择器 `VDatePicker`**：零第三方依赖，支持 `date` / `datetime` 模式、日/月/年三级视图切换、`min`/`max` 范围限制、快捷「今天 / 此刻」、一键清空与键盘交互；`VInput` 在 `type="date"` 与 `type="datetime-local"` 时自动委托渲染 `VDatePicker`。
- **虚拟滚动 `useVirtualList` & `VVirtualList`**：支持定高（`O(1)`）与动态行高（前缀和 + 二分查找 + 滚动防抖补偿），内置 `requestAnimationFrame` 合帧、`ResizeObserver` 尺寸监听、`scrollTop` 钳制与 `scrollToIndex`。
- **博客互动与文章导航组件**：
  - `VLikeButton`：支持 `heart` / `thumbs-up` 双图标、`pill` / `outline` / `ghost` 变体、点赞动画与千分位简写。
  - `VCommentSection`：支持评论发布（`⌘/Ctrl + Enter`）、昵称校验、最新/最热排序、一级楼中楼回复、点赞、删除、加载态与空状态。
  - `VArticleNav`：路由无关的上一篇/下一篇文章切换卡片，支持 `#prev` / `#next` 插槽。
- **内置图标扩充**：
  - 静态图标新增 `flame`（热度）、`message-square-dot`（评论提示点）。
  - 动效图标新增 `like-burst`（心形跳动 + 放射光芒点赞动效）。

### 优化

- **数据表格 `VDataTable`**：
  - 修复文档 `.vp-doc` 样式泄漏、默认行高过高及纵向撑开问题，定制 6px 细滚动条与 `stickyHeader` 粘性表头。
  - 新增 `density`（`compact` / `default` / `comfortable`）及列属性 `minWidth` / `wrap` / `ellipsis`。
  - 新增 `scrollX` 横向滚动与左右 `fixed` 固定列（自动固定复选框/操作列，支持累加偏移与滚动边缘渐变阴影）。
  - 新增列设置（显隐、排序、重置与 `localStorage` 持久化），触发按钮固定为表头右上角纯图标，含 hover 与未全选圆点提示。
  - 新增 `#toolbar` 与 `#footer` 插槽。
  - 接入 `useVirtualList`，支持 `virtual`、`rowHeight`、`overscan`、`dynamicRowHeight` 与 `scrollToIndex`。

## 1.1.1

- 新增 5 个内置 24×24 静态 SVG 图标：`bell`、`clipboard-list`、`save`、`smartphone`、`snowflake`。

## 1.1.0

- 新增 `VAiModelSettings`：纯展示、受控的多供应商模型配置面板，支持启用 / 停用、新增 / 删除供应商与自定义模型。
- 导出 `VAiProviderConfig`、`VAiManagedModel` 及相关辅助函数，便于将已启用模型映射为 `VAiModelPicker` 选项。
- 新增基于版本 tag 的 npm 发布 workflow，使用 trusted publishing（OIDC），无需长期 npm token。

## 1.0.0

- 首个正式版本发布：零第三方运行时依赖的 Vue 3 组件库，包含 Warm Studio × Obsidian 双主题设计令牌、十字交点折叠应用壳层、基础表单与数据展示组件、浮层反馈体系、AI/Agent 套件及内置静态与动效 SVG 图标。
