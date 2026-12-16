# 主题与设计令牌

`vork-ui` 采用 **Warm Studio（浅色）× Obsidian（深色）** 双主题视觉语言，所有颜色、圆角、阴影、字体与布局尺寸均通过 `--vk-*` CSS 自定义属性暴露。

## 主题切换机制

`theme.css` 通过以下选择器声明两套完整令牌：

- **浅色（Warm Studio）**：匹配 `:root` 与 `[data-theme='light']`
- **深色（Obsidian）**：匹配 `[data-theme='dark']` 与 `.dark`

这意味着无论你的项目使用 `useTheme()`（同时写入 `data-theme` 属性与 `.dark` 类名），还是与 Tailwind / VitePress 的 `.dark` 切换逻辑集成，组件都会自动响应主题切换。

## 覆盖设计令牌

在业务项目的全局样式中（务必在 `vork-ui/style.css` 之后导入），直接覆写对应的 `--vk-*` 变量即可完成品牌定制：

```css
:root {
  --vk-accent: #2563eb;
  --vk-accent-hover: #1d4ed8;
  --vk-accent-soft: rgba(37, 99, 235, 0.12);
  --vk-radius-md: 8px;
}

[data-theme='dark'],
.dark {
  --vk-accent: #60a5fa;
  --vk-accent-hover: #3b82f6;
  --vk-accent-soft: rgba(96, 165, 250, 0.16);
}
```

## 实时令牌调色板

点击任意卡片可复制 `var(--vk-...)` 引用，切换页面右上角深浅色开关可实时观察两套主题下的色值变化：

<token-palette />
