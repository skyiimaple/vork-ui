<script setup lang="ts">
import BlogEngagementDemo from '../.vitepress/demos/BlogEngagementDemo.vue'
</script>

# VLikeButton / VCommentSection / VArticleNav

面向博客与内容站点的文章互动与导航三件套：点赞按钮、评论与楼中楼回复区、上一篇/下一篇文章切换卡片。全部保持零第三方依赖与路由无关，可直接搭配 `vue-router` 或普通 `<a>` 使用。

## 在线演示

<demo-box title="文章点赞、上一篇/下一篇切换与评论回复">
  <blog-engagement-demo />
  <template #code>

```vue
<template>
  <v-like-button v-model:liked="liked" :count="likes" label="喜欢" />

  <v-article-nav :prev="prevArticle" :next="nextArticle" @select="onSwitch">
    <!-- 接入 vue-router 时可自定义 #prev / #next 插槽 -->
  </v-article-nav>

  <v-comment-section
    v-model:author-name="authorName"
    v-model:sort="sort"
    :comments="comments"
    show-sort
    @submit="onSubmit"
    @like="onLike"
    @delete="onDelete"
  />
</template>
```

  </template>
</demo-box>

## VLikeButton

| 属性        | 类型                           | 默认值    | 说明                                |
| ----------- | ------------------------------ | --------- | ----------------------------------- |
| `liked`     | `boolean`                      | `false`   | 是否已点赞（支持 `v-model:liked`）  |
| `count`     | `number`                       | `0`       | 点赞数量（`>= 1000` 自动格式化为 `k`） |
| `icon`      | `'heart' \| 'thumbs-up'`       | `'heart'` | 图标样式                            |
| `label`     | `string`                       | —         | 可选按钮文案                        |
| `size`      | `'sm' \| 'md' \| 'lg'`         | `'md'`    | 尺寸                                |
| `variant`   | `'pill' \| 'outline' \| 'ghost'` | `'pill'` | 视觉变体                            |
| `showCount` | `boolean`                      | `true`    | 是否展示计数                        |
| `loading`   | `boolean`                      | `false`   | 加载态                              |
| `disabled`  | `boolean`                      | `false`   | 禁用态                              |

**Events**：`update:liked(value: boolean)`、`toggle({ liked, count })`。

## VCommentSection

| 属性                | 类型                   | 默认值                       | 说明                                 |
| ------------------- | ---------------------- | ---------------------------- | ------------------------------------ |
| `comments`          | `readonly VCommentItem[]` | **必填**                   | 评论列表（支持一级 `replies` 嵌套）  |
| `total`             | `number`               | 自动统计                     | 评论总数显示                         |
| `title`             | `string`               | `'评论'`                     | 区块标题                             |
| `authorName`        | `string`               | `''`                         | 昵称（支持 `v-model:author-name`）   |
| `requireAuthor`     | `boolean`              | `true`                       | 是否要求填写昵称                     |
| `sort`              | `'latest' \| 'hot'`    | `'latest'`                   | 排序方式（支持 `v-model:sort`）      |
| `showSort`          | `boolean`              | `false`                      | 是否显示最新/最热切换                |
| `allowReply`        | `boolean`              | `true`                       | 是否允许回复                         |
| `allowLike`         | `boolean`              | `true`                       | 是否允许评论点赞                     |
| `submitting`        | `boolean`              | `false`                      | 提交中状态                           |
| `loading`           | `boolean`              | `false`                      | 加载骨架屏                           |
| `maxLength`         | `number`               | `1000`                       | 评论最大字数                         |

**Events**：`submit(payload)`、`like(comment)`、`delete(comment)`、`update:authorName(value)`、`update:sort(value)`。

## VArticleNav

| 属性        | 类型                    | 默认值     | 说明                       |
| ----------- | ----------------------- | ---------- | -------------------------- |
| `prev`      | `VArticleNavItem \| null` | `null`   | 上一篇文章                 |
| `next`      | `VArticleNavItem \| null` | `null`   | 下一篇文章                 |
| `prevLabel` | `string`                | `'上一篇'` | 默认左卡片方向标签         |
| `nextLabel` | `string`                | `'下一篇'` | 默认右卡片方向标签         |

**Events**：`select({ direction: 'prev' | 'next', item, event })`。  
**Slots**：`#prev="{ item }"`、`#next="{ item }"`（便于接入 `<router-link>`）。
