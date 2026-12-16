<script setup lang="ts">
import ThemeToggleDemo from '../.vitepress/demos/ThemeToggleDemo.vue'
</script>

# VThemeToggle 主题切换

内置封装 `useTheme()` 的主题切换按钮，支持纯图标按钮模式与带文字标签的按钮模式。

## 在线演示

<demo-box title="图标按钮模式与标签按钮模式">
  <theme-toggle-demo />
  <template #code>

```vue
<template>
  <v-theme-toggle size="sm" />
  <v-theme-toggle size="md" show-label />
</template>
```

  </template>
</demo-box>

## Props

| 属性         | 类型                   | 默认值  | 说明                                                          |
| ------------ | ---------------------- | ------- | ------------------------------------------------------------- |
| `showLabel`  | `boolean`              | `false` | `false` 时渲染 `VIconButton`；`true` 时渲染带文字的 `VButton` |
| `size`       | `'sm' \| 'md' \| 'lg'` | `'md'`  | 按钮尺寸                                                      |
| `storageKey` | `string`               | —       | 透传给 `useTheme(storageKey)` 的 `localStorage` 键名          |
