<script setup lang="ts">
import CollapsibleDemo from '../.vitepress/demos/CollapsibleDemo.vue'
</script>

# VCollapsible 折叠面板

用于收纳长表单、高级配置或说明信息，同时支持非受控（`defaultOpen`）和受控（`v-model:open`）两种用法。

## 在线演示

<demo-box title="非受控、受控及自定义触发器插槽">
  <collapsible-demo />
  <template #code>

```vue
<template>
  <v-collapsible default-open title="高级设置">
    <p>展开后的内容</p>
  </v-collapsible>

  <v-collapsible v-model:open="isOpen">
    <template #trigger="{ open }">
      <span>自定义标题 ({{ open ? '开' : '关' }})</span>
    </template>
    <p>受控内容</p>
  </v-collapsible>
</template>
```

  </template>
</demo-box>

## Props

| 属性               | 类型                   | 默认值      | 说明                                |
| ------------------ | ---------------------- | ----------- | ----------------------------------- |
| `open`             | `boolean \| undefined` | `undefined` | 受控展开状态（支持 `v-model:open`） |
| `defaultOpen`      | `boolean`              | `false`     | 非受控初始展开状态                  |
| `title`            | `string`               | —           | 默认触发栏标题文案                  |
| `triggerAriaLabel` | `string`               | —           | 自定义触发按钮 `aria-label`         |
| `disabled`         | `boolean`              | `false`     | 是否禁止点击展开/收起               |

## Events & Slots

| 事件名        | 参数               | 说明               |
| ------------- | ------------------ | ------------------ |
| `update:open` | `(value: boolean)` | 展开状态变更时触发 |

| 插槽      | 作用域参数          | 说明                   |
| --------- | ------------------- | ---------------------- |
| `trigger` | `{ open: boolean }` | 自定义头部触发区域内容 |
| `default` | —                   | 折叠主体内容           |
