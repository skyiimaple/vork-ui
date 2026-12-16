<script setup lang="ts">
import SidebarTopbarDemo from '../.vitepress/demos/SidebarTopbarDemo.vue'
</script>

# VSidebar & VTopbar

`VSidebar` 与 `VTopbar` 通常作为 `VAppShell` 的具名插槽内容使用，也可以在自定义布局中独立挂载。

## 在线演示

<demo-box title="VSidebar 侧边栏与 VTopbar 进度顶栏">
  <sidebar-topbar-demo />
  <template #code>

```vue
<template>
  <v-sidebar :collapsed="false">
    <template #brand>Logo</template>
    <nav>导航项</nav>
    <template #footer>版本信息</template>
  </v-sidebar>

  <v-topbar :progress="65">
    <template #left>标题</template>
    <template #center>状态</template>
    <template #right>操作按钮</template>
  </v-topbar>
</template>
```

  </template>
</demo-box>

## VSidebar Props & Slots

| 属性        | 类型      | 默认值  | 说明                                               |
| ----------- | --------- | ------- | -------------------------------------------------- |
| `collapsed` | `boolean` | `false` | 透传给 `#brand`、默认插槽与 `#footer` 的折叠态标识 |

| 插槽      | 作用域参数               | 说明                                                   |
| --------- | ------------------------ | ------------------------------------------------------ |
| `brand`   | `{ collapsed: boolean }` | 侧栏顶部品牌标识区                                     |
| `default` | `{ collapsed: boolean }` | 侧栏主体导航列表（语义 `<nav aria-label="侧边导航">`） |
| `footer`  | `{ collapsed: boolean }` | 侧栏底部状态/操作区                                    |

## VTopbar Props & Slots

| 属性       | 类型     | 默认值 | 说明                                              |
| ---------- | -------- | ------ | ------------------------------------------------- |
| `progress` | `number` | —      | 可选 `0`–`100` 进度值；设置后在顶栏底部渲染进度条 |

| 插槽     | 作用域参数 | 说明                                           |
| -------- | ---------- | ---------------------------------------------- |
| `left`   | —          | 顶栏左侧区域（如面包屑、标题、移动端菜单按钮） |
| `center` | —          | 顶栏居中区域（仅传入时渲染）                   |
| `right`  | —          | 顶栏右侧区域（如主题切换、用户操作）           |
