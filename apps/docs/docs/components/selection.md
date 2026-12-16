<script setup lang="ts">
import SelectionDemo from '../.vitepress/demos/SelectionDemo.vue'
</script>

# VCheckbox & VSwitch

布尔选择控件。`VCheckbox` 支持 `indeterminate` 半选态与辅助描述；`VSwitch` 提供 `sm` / `md` 两种开关尺寸。

## 在线演示

<demo-box title="半选联动复选框与双尺寸开关">
  <selection-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VCheckbox, VSwitch } from 'vork-ui'

const checked = ref(true)
const enabled = ref(false)
</script>

<template>
  <v-checkbox v-model="checked" :indeterminate="false" label="同意条款" description="辅助说明" />
  <v-switch v-model="enabled" size="md" label="开启自动部署" />
</template>
```

  </template>
</demo-box>

## VCheckbox Props / Events / Slots

| 属性            | 类型      | 默认值  | 说明                       |
| --------------- | --------- | ------- | -------------------------- |
| `modelValue`    | `boolean` | `false` | 选中状态（支持 `v-model`） |
| `indeterminate` | `boolean` | `false` | 半选视觉态                 |
| `disabled`      | `boolean` | `false` | 是否禁用                   |
| `label`         | `string`  | —       | 主标签文本                 |
| `description`   | `string`  | —       | 次级说明文本               |

- **Events**: `update:modelValue: [value: boolean]`、`change: [value: boolean]`
- **Slots**: `default`（覆盖 `label` 渲染自定义标签内容）

## VSwitch Props / Events / Slots

| 属性         | 类型           | 默认值  | 说明                       |
| ------------ | -------------- | ------- | -------------------------- |
| `modelValue` | `boolean`      | `false` | 开关状态（支持 `v-model`） |
| `disabled`   | `boolean`      | `false` | 是否禁用                   |
| `size`       | `'sm' \| 'md'` | `'md'`  | 开关尺寸                   |
| `label`      | `string`       | —       | 右侧标签文本               |

- **Events**: `update:modelValue: [value: boolean]`、`change: [value: boolean]`
- **Slots**: `default`（自定义右侧标签内容）
