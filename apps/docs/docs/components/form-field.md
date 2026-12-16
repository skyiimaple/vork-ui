<script setup lang="ts">
import FormFieldDemo from '../.vitepress/demos/FormFieldDemo.vue'
</script>

# VFormField 表单项

为表单控件提供统一的标签（`<label>`）、必填星号、帮助提示与错误校验信息布局。

## 在线演示

<demo-box title="完整表单组合与必填校验">
  <form-field-demo />
  <template #code>

```vue
<template>
  <v-form-field
    label="平台名称"
    for-id="platform-name"
    required
    :error="errorMsg"
    hint="用于 AI 网关调度与后台列表展示"
  >
    <v-input id="platform-name" v-model="name" :invalid="Boolean(errorMsg)" />
  </v-form-field>
</template>
```

  </template>
</demo-box>

## Props

| 属性       | 类型      | 默认值  | 说明                                       |
| ---------- | --------- | ------- | ------------------------------------------ |
| `label`    | `string`  | —       | 表单项标签文本                             |
| `forId`    | `string`  | —       | 绑定到 `<label :for="forId">` 的控件 ID    |
| `required` | `boolean` | `false` | 是否在标签旁展示必填星号                   |
| `hint`     | `string`  | —       | 底部辅助提示文案（无 `error` 时展示）      |
| `error`    | `string`  | —       | 错误校验文案（存在时优先替代 `hint` 展示） |

## Slots

- `default`：包裹 `VInput`、`VSelect`、`VTextarea` 等任意表单控件。
