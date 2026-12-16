<script setup lang="ts">
import ModalDemo from '../.vitepress/demos/ModalDemo.vue'
</script>

# VModal & VConfirmDialog

模态对话框与确认对话框。`VConfirmDialog` 默认开启 `bindGlobal: true`，在应用根节点挂载一个实例即可自动承接所有 `useConfirm().confirm(...)` 调用；若希望在局部以受控弹窗形式使用，请传入 `:bind-global="false"`。

## 在线演示

<demo-box title="VModal、受控 VConfirmDialog 与命令式 useConfirm()">
  <modal-demo />
  <template #code>

```vue
<template>
  <v-modal v-model:open="open" title="创建令牌" size="md">
    <p>弹窗正文</p>
    <template #footer>
      <v-button variant="ghost" @click="open = false">取消</v-button>
      <v-button variant="primary" @click="open = false">确认</v-button>
    </template>
  </v-modal>

  <v-confirm-dialog
    v-model:open="confirmOpen"
    :bind-global="false"
    title="确认发布？"
    @confirm="onConfirm"
  />
</template>
```

  </template>
</demo-box>

## VModal Props / Events / Slots

| 属性          | 类型                           | 默认值     | 说明                                |
| ------------- | ------------------------------ | ---------- | ----------------------------------- |
| `open`        | `boolean`                      | **必填**   | 控制显示状态（支持 `v-model:open`） |
| `title`       | `string`                       | —          | 弹窗标题                            |
| `description` | `string`                       | —          | 标题下方副标题                      |
| `size`        | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'`     | 弹窗宽度档位                        |
| `role`        | `'dialog' \| 'alertdialog'`    | `'dialog'` | ARIA 语义角色                       |
| `closable`    | `boolean`                      | `true`     | 是否显示右上角关闭按钮              |
| `closeOnMask` | `boolean`                      | `true`     | 点击遮罩是否关闭                    |
| `closeOnEsc`  | `boolean`                      | `true`     | 按 `Esc` 键是否关闭                 |

- **Events**: `update:open: [value: boolean]`、`close: []`
- **Slots**: `header`、`default`、`footer`

## VConfirmDialog Props / Events / Slots

| 属性          | 类型                   | 默认值      | 说明                                 |
| ------------- | ---------------------- | ----------- | ------------------------------------ |
| `open`        | `boolean \| undefined` | `undefined` | 受控开关状态（支持 `v-model:open`）  |
| `bindGlobal`  | `boolean`              | `true`      | 是否自动绑定全局 `useConfirm()` 状态 |
| `title`       | `string`               | —           | 确认标题                             |
| `description` | `string`               | —           | 确认说明                             |
| `confirmText` | `string`               | `'确认'`    | 确认按钮文案                         |
| `cancelText`  | `string`               | `'取消'`    | 取消按钮文案                         |
| `danger`      | `boolean`              | `false`     | 是否使用危险按钮样式                 |
| `loading`     | `boolean`              | `false`     | 确认按钮加载态                       |

- **Events**: `update:open: [value: boolean]`、`confirm: []`、`cancel: []`
- **Slots**: `default`（自定义内容补充）
