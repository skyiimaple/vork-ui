<script setup lang="ts">
import FileDropzoneDemo from '../.vitepress/demos/FileDropzoneDemo.vue'
</script>

# VFileDropzone 文件上传

支持点击选择与拖拽放入的文件接收区，内置格式（`accept`）与单文件体积上限（`maxSizeBytes`）校验。

## 在线演示

<demo-box title="拖拽或点击选择文件（限制 2 MB）">
  <file-dropzone-demo />
  <template #code>

```vue
<template>
  <v-file-dropzone
    accept=".svg,.png,.json"
    :max-size-bytes="2 * 1024 * 1024"
    multiple
    @select="onFiles"
    @error="onError"
  />
</template>
```

  </template>
</demo-box>

## Props

| 属性           | 类型      | 默认值                     | 说明                                            |
| -------------- | --------- | -------------------------- | ----------------------------------------------- |
| `accept`       | `string`  | —                          | 透传给原生 `<input type="file">` 的接收类型列表 |
| `maxSizeBytes` | `number`  | —                          | 单文件允许的最大字节数，超出时触发 `error` 事件 |
| `multiple`     | `boolean` | `false`                    | 是否允许一次选择多个文件                        |
| `disabled`     | `boolean` | `false`                    | 是否禁用上传区                                  |
| `title`        | `string`  | `'点击或拖拽文件到此区域'` | 主标题提示                                      |
| `hint`         | `string`  | `'支持本地文件读取'`       | 副标题说明                                      |

## Events

| 事件名   | 参数                | 说明                                 |
| -------- | ------------------- | ------------------------------------ |
| `select` | `(files: File[])`   | 通过校验的文件列表                   |
| `error`  | `(message: string)` | 超出体积限制或格式不符时返回错误说明 |
