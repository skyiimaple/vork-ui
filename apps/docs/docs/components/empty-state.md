<script setup lang="ts">
import EmptyStateDemo from '../.vitepress/demos/EmptyStateDemo.vue'
</script>

# VEmptyState 空状态

当列表、搜索结果或工作区尚无数据时展示的空状态引导组件。

## 在线演示

<demo-box title="带图标与动作按钮的空状态">
  <empty-state-demo />
  <template #code>

```vue
<template>
  <v-empty-state
    icon="package"
    title="还没有创建任何资产"
    description="支持上传 .svg 文件或粘贴源码。"
  >
    <template #action>
      <v-button variant="primary" icon="plus">新建资产</v-button>
    </template>
  </v-empty-state>
</template>
```

  </template>
</demo-box>

## Props & Slots

| 属性          | 类型     | 默认值       | 说明         |
| ------------- | -------- | ------------ | ------------ |
| `icon`        | `string` | `'search'`   | 中心图标名称 |
| `title`       | `string` | `'暂无内容'` | 主标题文案   |
| `description` | `string` | —            | 辅助描述文案 |

| 插槽     | 说明                   |
| -------- | ---------------------- |
| `action` | 底部引导按钮或操作区域 |
