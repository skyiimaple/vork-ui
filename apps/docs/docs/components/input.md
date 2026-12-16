<script setup lang="ts">
import InputDemo from '../.vitepress/demos/InputDemo.vue'
</script>

# VInput & VTextarea

单行输入框与多行文本域，统一使用 `--vk-*` 焦点环、禁用态、校验错态与等宽字体令牌。

## 在线演示

<demo-box title="输入框尺寸、前后缀图标、一键清空与字符计数">
  <input-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VInput, VTextarea } from 'vork-ui'

const keyword = ref('')
const summary = ref('')
</script>

<template>
  <v-input v-model="keyword" prefix-icon="search" clearable placeholder="搜索..." />
  <v-textarea v-model="summary" :rows="3" :maxlength="120" show-count />
</template>
```

  </template>
</demo-box>

## VInput Props

| 属性           | 类型                   | 默认值   | 说明                            |
| -------------- | ---------------------- | -------- | ------------------------------- |
| `modelValue`   | `string \| number`     | `''`     | 绑定值（支持 `v-model`）        |
| `type`         | `string`               | `'text'` | 原生输入框 `type`               |
| `placeholder`  | `string`               | —        | 占位文本                        |
| `size`         | `'sm' \| 'md' \| 'lg'` | `'md'`   | 输入框高度尺寸                  |
| `disabled`     | `boolean`              | `false`  | 是否禁用                        |
| `readonly`     | `boolean`              | `false`  | 是否只读                        |
| `clearable`    | `boolean`              | `false`  | 非空且非只读/禁用时显示清除按钮 |
| `prefixIcon`   | `string`               | —        | 前置图标名称                    |
| `suffixIcon`   | `string`               | —        | 后置图标名称                    |
| `invalid`      | `boolean`              | `false`  | 校验错误状态（红色边框与光晕）  |
| `mono`         | `boolean`              | `false`  | 启用等宽字体 `--vk-font-mono`   |
| `id`           | `string`               | —        | 关联 `VFormField` 的 `forId`    |
| `name`         | `string`               | —        | 原生 `name` 属性                |
| `autocomplete` | `string`               | —        | 原生 `autocomplete` 属性        |

### VInput Events

| 事件名              | 参数                  | 说明               |
| ------------------- | --------------------- | ------------------ |
| `update:modelValue` | `(value: string)`     | 输入变化时触发     |
| `clear`             | `()`                  | 点击清空按钮时触发 |
| `focus`             | `(event: FocusEvent)` | 获得焦点时触发     |
| `blur`              | `(event: FocusEvent)` | 失去焦点时触发     |

## VTextarea Props

| 属性          | 类型      | 默认值  | 说明                     |
| ------------- | --------- | ------- | ------------------------ |
| `modelValue`  | `string`  | `''`    | 绑定值（支持 `v-model`） |
| `rows`        | `number`  | `3`     | 初始可见行数             |
| `placeholder` | `string`  | —       | 占位文本                 |
| `disabled`    | `boolean` | `false` | 是否禁用                 |
| `readonly`    | `boolean` | `false` | 是否只读                 |
| `invalid`     | `boolean` | `false` | 校验错误状态             |
| `mono`        | `boolean` | `false` | 是否启用等宽字体         |
| `maxlength`   | `number`  | —       | 最大字符数               |
| `showCount`   | `boolean` | `false` | 是否在右下角显示字数统计 |
| `id`          | `string`  | —       | 关联表单项 `id`          |
| `name`        | `string`  | —       | 原生 `name`              |

### VTextarea Events

- `update:modelValue`: `(value: string)`
- `focus`: `(event: FocusEvent)`
- `blur`: `(event: FocusEvent)`
