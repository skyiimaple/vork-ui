<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VArticleNav,
  VCommentSection,
  VLikeButton,
  type CommentSort,
  type VArticleNavItem,
  type VCommentItem,
  type VCommentSubmitPayload,
  useToast,
} from 'vork-ui'

const toast = useToast()

const articleLiked = ref(false)
const articleLikes = ref(128)
const helpfulLiked = ref(true)
const helpfulCount = ref(1042)

const authorName = ref('访客')
const sort = ref<CommentSort>('latest')

interface MutableComment extends Omit<VCommentItem, 'replies'> {
  replies: MutableComment[]
}

const comments = ref<MutableComment[]>([
  {
    id: 1,
    author: 'Maple',
    role: '作者',
    content: 'vork-ui 的点赞、评论与文章导航都保持零第三方依赖，可以直接接入 vork-blog。',
    createdAt: '2026-12-26 14:20',
    likes: 12,
    liked: false,
    replies: [
      {
        id: 101,
        author: '林澈',
        content: '上一篇 / 下一篇卡片支持自定义 slot，接入 vue-router 也很干净。',
        createdAt: '2026-12-26 14:35',
        likes: 4,
        liked: false,
        replyTo: 'Maple',
        replies: [],
      },
    ],
  },
  {
    id: 2,
    author: 'Chen',
    content: '期待评论区的热评排序接后端接口后的效果！',
    createdAt: '2026-12-26 15:05',
    likes: 7,
    liked: false,
    replies: [],
  },
])

const sortedComments = computed(() => {
  const list = [...comments.value]
  if (sort.value === 'hot') {
    list.sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0))
  }
  return list
})

const prevArticle: VArticleNavItem = {
  title: '用 useVirtualList 打造万级数据表格',
  meta: '2026-12-20',
}

const nextArticle: VArticleNavItem = {
  title: '从原生 input 到自定义 VDatePicker',
  meta: '2026-12-28',
}

function handleArticleToggle(payload: { liked: boolean; count: number }) {
  articleLikes.value = payload.count
}

function handleHelpfulToggle(payload: { liked: boolean; count: number }) {
  helpfulCount.value = payload.count
}

function handleNavSelect(payload: { direction: 'prev' | 'next'; item: VArticleNavItem }) {
  toast.info(`切换至${payload.direction === 'prev' ? '上一篇' : '下一篇'}：${payload.item.title}`)
}

function handleCommentSubmit(payload: VCommentSubmitPayload) {
  const now = new Date()
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const newItem: MutableComment = {
    id: Date.now(),
    author: payload.author || '匿名读者',
    content: payload.content,
    createdAt: stamp,
    likes: 0,
    liked: false,
    replyTo: payload.replyTo,
    canDelete: true,
    replies: [],
  }
  if (payload.parentId !== undefined) {
    const parent = comments.value.find((item) => item.id === payload.parentId)
    if (parent) parent.replies.push(newItem)
  } else {
    comments.value.unshift(newItem)
  }
  toast.success('评论已发布')
}

function handleCommentLike(target: VCommentItem) {
  for (const item of comments.value) {
    if (item.id === target.id) {
      item.liked = !item.liked
      item.likes = Math.max(0, (item.likes ?? 0) + (item.liked ? 1 : -1))
      return
    }
    const reply = item.replies.find((r) => r.id === target.id)
    if (reply) {
      reply.liked = !reply.liked
      reply.likes = Math.max(0, (reply.likes ?? 0) + (reply.liked ? 1 : -1))
      return
    }
  }
}

function handleCommentDelete(target: VCommentItem) {
  const rootIdx = comments.value.findIndex((item) => item.id === target.id)
  if (rootIdx >= 0) {
    comments.value.splice(rootIdx, 1)
    return
  }
  for (const item of comments.value) {
    const replyIdx = item.replies.findIndex((r) => r.id === target.id)
    if (replyIdx >= 0) {
      item.replies.splice(replyIdx, 1)
      return
    }
  }
}
</script>

<template>
  <div class="blog-eng-demo">
    <div class="blog-eng-demo__likes">
      <v-like-button
        v-model:liked="articleLiked"
        :count="articleLikes"
        label="喜欢"
        @toggle="handleArticleToggle"
      />
      <v-like-button
        v-model:liked="helpfulLiked"
        :count="helpfulCount"
        icon="thumbs-up"
        variant="outline"
        label="有帮助"
        @toggle="handleHelpfulToggle"
      />
    </div>

    <v-article-nav :prev="prevArticle" :next="nextArticle" @select="handleNavSelect" />

    <v-comment-section
      v-model:author-name="authorName"
      v-model:sort="sort"
      :comments="sortedComments"
      show-sort
      @submit="handleCommentSubmit"
      @like="handleCommentLike"
      @delete="handleCommentDelete"
    />
  </div>
</template>

<style scoped>
.blog-eng-demo {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.blog-eng-demo__likes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
