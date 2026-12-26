<script setup lang="ts">
import DatePickerDemo from '../.vitepress/demos/DatePickerDemo.vue'
</script>

# VDatePicker 日期选择

零第三方依赖的自定义日期与日期时间选择器，替代卡顿且外观不统一的浏览器原生 `<input type="date">` / `datetime-local`。支持日/月/年三级视图切换、`min`/`max` 范围限制、快捷「今天 / 此刻」、一键清空与主题自适应。

> `VInput` 在 `type="date"` 与 `type="datetime-local"` 时会自动委托渲染 `VDatePicker`，现有业务代码无需改动即可获得一致的下拉体验。

## 在线演示

<demo-box title="日期、日期时间、范围限制与 VInput 兼容模式">
  <date-picker-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VDatePicker, VInput } from 'vork-ui'

const date = ref('2026-12-26')
const dateTime = ref('2026-12-26T15:30')
</script>

<template>
  <v-date-picker v-model="date" />
  <v-date-picker v-model="dateTime" mode="datetime" />
  <v-input v-model="date" type="date" clearable />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                   | 默认值                      | 说明                                              |
| ------------- | ---------------------- | --------------------------- | ------------------------------------------------- |
| `modelValue`  | `string \| null`       | `''`                        | 绑定值（`YYYY-MM-DD` 或 `YYYY-MM-DDTHH:mm`）      |
| `mode`        | `'date' \| 'datetime'` | `'date'`                    | 选择模式                                          |
| `placeholder` | `string`               | `'选择日期' / '选择日期时间'` | 占位文案                                          |
| `size`        | `'sm' \| 'md' \| 'lg'` | `'md'`                      | 触发器高度尺寸                                    |
| `disabled`    | `boolean`              | `false`                     | 是否禁用                                          |
| `readonly`    | `boolean`              | `false`                     | 是否只读                                          |
| `clearable`   | `boolean`              | `true`                      | 是否显示清空按钮                                  |
| `invalid`     | `boolean`              | `false`                     | 校验错误状态                                      |
| `min`         | `string`               | —                           | 可选最小日期（如 `'2026-01-01'`）                 |
| `max`         | `string`               | —                           | 可选最大日期（如 `'2026-12-31'`）                 |
| `id`          | `string`               | —                           | 触发按钮 `id`（可配合 `VFormField` 的 `forId`）   |
| `name`        | `string`               | —                           | 原生表单提交字段名（通过隐藏 `<input>` 同步值）   |

## Events

| 事件名              | 参数                  | 说明                 |
| ------------------- | --------------------- | -------------------- |
| `update:modelValue` | `(value: string)`     | 选中值变化时触发     |
| `change`            | `(value: string)`     | 选中值变化时触发     |
| `clear`             | `()`                  | 点击清空时触发       |
| `focus`             | `(event: FocusEvent)` | 触发器获得焦点时触发 |
| `blur`              | `(event: FocusEvent)` | 触发器失去焦点时触发 |

## TypeScript Types

```ts
export type DatePickerMode = 'date' | 'datetime'
```
