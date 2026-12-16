<script setup lang="ts">
import ButtonDemo from '../.vitepress/demos/ButtonDemo.vue'
</script>

# VButton & VIconButton

提供五种语义变体、三种尺寸、加载态与内置图标支持；`VIconButton` 强制要求传入 `label` 以确保无障碍与 Tooltip 提示完整。

## 在线演示

<demo-box title="按钮变体、尺寸、加载态与纯图标按钮">
  <button-demo />
  <template #code>

```vue
<template>
  <v-button variant="primary" icon="plus">新建</v-button>
  <v-button variant="outline" icon-right="arrow-right">下一步</v-button>
  <v-button variant="danger" :loading="true">删除中</v-button>

  <v-icon-button icon="settings" label="系统设置" variant="ghost" />
  <v-icon-button icon="plus" label="快速创建" variant="primary" rounded />
</template>
```

  </template>
</demo-box>

## VButton Props

| 属性        | 类型                                                           | 默认值        | 说明                                                |
| ----------- | -------------------------------------------------------------- | ------------- | --------------------------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'secondary'` | 按钮视觉风格                                        |
| `size`      | `'sm' \| 'md' \| 'lg'`                                         | `'md'`        | 按钮尺寸                                            |
| `type`      | `'button' \| 'submit' \| 'reset'`                              | `'button'`    | 原生按钮 `type` 属性                                |
| `loading`   | `boolean`                                                      | `false`       | 加载中状态，自动显示 `loading-orbit` 动效并禁用交互 |
| `disabled`  | `boolean`                                                      | `false`       | 是否禁用                                            |
| `block`     | `boolean`                                                      | `false`       | 是否占满父容器宽度                                  |
| `icon`      | `string`                                                       | —             | 左侧前置图标名称                                    |
| `iconRight` | `string`                                                       | —             | 右侧后置图标名称                                    |

### VButton Slots

- `default`：按钮文本内容。

## VIconButton Props

| 属性       | 类型                              | 默认值     | 说明                                      |
| ---------- | --------------------------------- | ---------- | ----------------------------------------- |
| `icon`     | `string`                          | **必填**   | 图标名称                                  |
| `label`    | `string`                          | **必填**   | 同时用作 `aria-label` 与原生 `title` 提示 |
| `variant`  | `ButtonVariant`                   | `'ghost'`  | 按钮变体                                  |
| `size`     | `ButtonSize`                      | `'md'`     | 按钮尺寸                                  |
| `rounded`  | `boolean`                         | `false`    | 是否呈正圆形                              |
| `loading`  | `boolean`                         | `false`    | 加载态                                    |
| `disabled` | `boolean`                         | `false`    | 是否禁用                                  |
| `type`     | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生按钮 `type`                           |
