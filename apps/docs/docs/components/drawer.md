<script setup lang="ts">
import DrawerDemo from '../.vitepress/demos/DrawerDemo.vue'
</script>

# VDrawer 抽屉

从屏幕左侧或右侧滑出的侧边面板，适合表单编辑、属性检查与详情预览。

## 在线演示

<demo-box title="左右方向与 sm / md / lg 尺寸">
  <drawer-demo />
  <template #code>

```vue
<template>
  <v-drawer v-model:open="open" side="right" size="md" title="属性检查器">
    <p>抽屉内容</p>
    <template #footer>
      <v-button variant="ghost" @click="open = false">关闭</v-button>
      <v-button variant="primary" @click="open = false">确定</v-button>
    </template>
  </v-drawer>
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                   | 默认值    | 说明                                |
| ------------- | ---------------------- | --------- | ----------------------------------- |
| `open`        | `boolean`              | **必填**  | 控制显示状态（支持 `v-model:open`） |
| `side`        | `'right' \| 'left'`    | `'right'` | 滑出方向                            |
| `size`        | `'sm' \| 'md' \| 'lg'` | `'md'`    | 抽屉宽度                            |
| `title`       | `string`               | —         | 标题                                |
| `description` | `string`               | —         | 副标题                              |
| `closable`    | `boolean`              | `true`    | 是否展示关闭按钮                    |
| `closeOnMask` | `boolean`              | `true`    | 点击遮罩层是否关闭                  |
| `closeOnEsc`  | `boolean`              | `true`    | 按 `Esc` 是否关闭                   |

## Events & Slots

- **Events**: `update:open: [value: boolean]`、`close: []`
- **Slots**: `header`、`default`、`footer`
