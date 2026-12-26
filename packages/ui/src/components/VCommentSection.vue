<script setup lang="ts">
import { computed, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VBadge from './VBadge.vue'
import VButton from './VButton.vue'
import VEmptyState from './VEmptyState.vue'
import VInput from './VInput.vue'
import VLikeButton from './VLikeButton.vue'
import VSegmented from './VSegmented.vue'
import VSkeleton from './VSkeleton.vue'
import VTextarea from './VTextarea.vue'

export type CommentSort = 'latest' | 'hot'

export interface VCommentItem {
  id: string | number
  author: string
  avatar?: string
  role?: string
  content: string
  createdAt: string
  likes?: number
  liked?: boolean
  replyTo?: string
  canDelete?: boolean
  replies?: readonly VCommentItem[]
}

export interface VCommentSubmitPayload {
  content: string
  author: string
  parentId?: string | number
  replyTo?: string
}

export interface VCommentSectionProps {
  comments: readonly VCommentItem[]
  total?: number
  title?: string
  placeholder?: string
  authorName?: string
  authorPlaceholder?: string
  requireAuthor?: boolean
  submitting?: boolean
  loading?: boolean
  allowReply?: boolean
  allowLike?: boolean
  maxLength?: number
  emptyText?: string
  sort?: CommentSort
  showSort?: boolean
}

const props = withDefaults(defineProps<VCommentSectionProps>(), {
  title: '评论',
  placeholder: '写下你的想法…',
  authorName: '',
  authorPlaceholder: '你的昵称',
  requireAuthor: true,
  submitting: false,
  loading: false,
  allowReply: true,
  allowLike: true,
  maxLength: 1000,
  emptyText: '还没有评论，来发表第一条吧',
  sort: 'latest',
  showSort: false,
})

const emit = defineEmits<{
  submit: [payload: VCommentSubmitPayload]
  like: [comment: VCommentItem]
  delete: [comment: VCommentItem]
  'update:authorName': [value: string]
  'update:sort': [value: CommentSort]
}>()

const draftContent = ref('')
const localAuthor = ref(props.authorName)
const replyParentId = ref<string | number | null>(null)
const replyTargetAuthor = ref('')
const replyContent = ref('')

const sortOptions = [
  { label: '最新', value: 'latest' },
  { label: '最热', value: 'hot' },
] as const

const currentAuthor = computed({
  get: () => props.authorName || localAuthor.value,
  set: (val: string) => {
    localAuthor.value = val
    emit('update:authorName', val)
  },
})

const totalCount = computed(() => {
  if (typeof props.total === 'number') return props.total
  let count = 0
  for (const item of props.comments) {
    count += 1 + (item.replies?.length ?? 0)
  }
  return count
})

const canSubmitRoot = computed(() => {
  if (props.submitting) return false
  if (!draftContent.value.trim()) return false
  if (props.requireAuthor && !currentAuthor.value.trim()) return false
  return true
})

const canSubmitReply = computed(() => {
  if (props.submitting) return false
  if (!replyContent.value.trim()) return false
  if (props.requireAuthor && !currentAuthor.value.trim()) return false
  return true
})

function avatarInitial(name: string): string {
  const trimmed = name.trim()
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : '?'
}

function submitRoot() {
  if (!canSubmitRoot.value) return
  emit('submit', {
    content: draftContent.value.trim(),
    author: currentAuthor.value.trim(),
  })
  draftContent.value = ''
}

function handleComposerKeydown(event: KeyboardEvent, target: 'root' | 'reply') {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
    event.preventDefault()
    if (target === 'root') submitRoot()
    else submitReply()
  }
}

function openReply(parentId: string | number, targetAuthor: string) {
  if (replyParentId.value === parentId && replyTargetAuthor.value === targetAuthor) {
    cancelReply()
    return
  }
  replyParentId.value = parentId
  replyTargetAuthor.value = targetAuthor
  replyContent.value = ''
}

function cancelReply() {
  replyParentId.value = null
  replyTargetAuthor.value = ''
  replyContent.value = ''
}

function submitReply() {
  if (!canSubmitReply.value || replyParentId.value === null) return
  emit('submit', {
    content: replyContent.value.trim(),
    author: currentAuthor.value.trim(),
    parentId: replyParentId.value,
    replyTo: replyTargetAuthor.value || undefined,
  })
  cancelReply()
}

function handleSortChange(val: string | number) {
  if (val === 'latest' || val === 'hot') {
    emit('update:sort', val)
  }
}
</script>

<template>
  <section class="vk-comments" :aria-label="title">
    <header class="vk-comments__header">
      <div class="vk-comments__title-wrap">
        <h3 class="vk-comments__title">{{ title }}</h3>
        <span class="vk-comments__count">{{ totalCount }}</span>
      </div>
      <v-segmented
        v-if="showSort"
        :model-value="sort"
        size="sm"
        :options="sortOptions"
        @update:model-value="handleSortChange"
      />
    </header>

    <div class="vk-comments__composer">
      <div v-if="requireAuthor" class="vk-comments__author-row">
        <v-input
          v-model="currentAuthor"
          size="sm"
          prefix-icon="circle-user"
          :placeholder="authorPlaceholder"
          class="vk-comments__author-input"
        />
      </div>
      <v-textarea
        v-model="draftContent"
        :rows="3"
        :maxlength="maxLength"
        show-count
        :placeholder="placeholder"
        @keydown="handleComposerKeydown($event, 'root')"
      />
      <div class="vk-comments__composer-actions">
        <span class="vk-comments__shortcut">⌘ / Ctrl + Enter 发送</span>
        <v-button
          variant="primary"
          size="sm"
          :loading="submitting"
          :disabled="!canSubmitRoot"
          @click="submitRoot"
        >
          发表评论
        </v-button>
      </div>
    </div>

    <div v-if="loading" class="vk-comments__loading">
      <v-skeleton v-for="n in 3" :key="n" variant="rect" height="72px" />
    </div>

    <v-empty-state v-else-if="!comments.length" :title="emptyText" />

    <ul v-else class="vk-comments__list">
      <li v-for="comment in comments" :key="String(comment.id)" class="vk-comment">
        <div class="vk-comment__avatar">
          <img v-if="comment.avatar" :src="comment.avatar" :alt="comment.author" />
          <span v-else>{{ avatarInitial(comment.author) }}</span>
        </div>

        <div class="vk-comment__main">
          <div class="vk-comment__meta">
            <strong class="vk-comment__author">{{ comment.author }}</strong>
            <v-badge v-if="comment.role" tone="accent">{{ comment.role }}</v-badge>
            <time class="vk-comment__time">{{ comment.createdAt }}</time>
          </div>
          <p class="vk-comment__content">{{ comment.content }}</p>

          <div class="vk-comment__actions">
            <v-like-button
              v-if="allowLike"
              size="sm"
              variant="ghost"
              icon="thumbs-up"
              :liked="Boolean(comment.liked)"
              :count="comment.likes ?? 0"
              @toggle="emit('like', comment)"
            />
            <button
              v-if="allowReply"
              type="button"
              class="vk-comment__action"
              @click="openReply(comment.id, comment.author)"
            >
              <v-icon name="message-square" :size="13" />
              <span>回复</span>
            </button>
            <button
              v-if="comment.canDelete"
              type="button"
              class="vk-comment__action vk-comment__action--danger"
              @click="emit('delete', comment)"
            >
              <v-icon name="trash-2" :size="13" />
              <span>删除</span>
            </button>
          </div>

          <ul v-if="comment.replies?.length" class="vk-comment__replies">
            <li
              v-for="reply in comment.replies"
              :key="String(reply.id)"
              class="vk-comment vk-comment--reply"
            >
              <div class="vk-comment__avatar vk-comment__avatar--sm">
                <img v-if="reply.avatar" :src="reply.avatar" :alt="reply.author" />
                <span v-else>{{ avatarInitial(reply.author) }}</span>
              </div>
              <div class="vk-comment__main">
                <div class="vk-comment__meta">
                  <strong class="vk-comment__author">{{ reply.author }}</strong>
                  <v-badge v-if="reply.role" tone="accent">{{ reply.role }}</v-badge>
                  <time class="vk-comment__time">{{ reply.createdAt }}</time>
                </div>
                <p class="vk-comment__content">
                  <span v-if="reply.replyTo" class="vk-comment__mention">@{{ reply.replyTo }}</span>
                  {{ reply.content }}
                </p>
                <div class="vk-comment__actions">
                  <v-like-button
                    v-if="allowLike"
                    size="sm"
                    variant="ghost"
                    icon="thumbs-up"
                    :liked="Boolean(reply.liked)"
                    :count="reply.likes ?? 0"
                    @toggle="emit('like', reply)"
                  />
                  <button
                    v-if="allowReply"
                    type="button"
                    class="vk-comment__action"
                    @click="openReply(comment.id, reply.author)"
                  >
                    <v-icon name="message-square" :size="13" />
                    <span>回复</span>
                  </button>
                  <button
                    v-if="reply.canDelete"
                    type="button"
                    class="vk-comment__action vk-comment__action--danger"
                    @click="emit('delete', reply)"
                  >
                    <v-icon name="trash-2" :size="13" />
                    <span>删除</span>
                  </button>
                </div>
              </div>
            </li>
          </ul>

          <div v-if="replyParentId === comment.id" class="vk-comment__reply-box">
            <div class="vk-comment__reply-hint">回复 @{{ replyTargetAuthor }}</div>
            <v-textarea
              v-model="replyContent"
              :rows="2"
              :maxlength="maxLength"
              show-count
              :placeholder="`回复 @${replyTargetAuthor}…`"
              @keydown="handleComposerKeydown($event, 'reply')"
            />
            <div class="vk-comment__reply-actions">
              <v-button size="sm" variant="ghost" @click="cancelReply">取消</v-button>
              <v-button
                size="sm"
                variant="primary"
                :loading="submitting"
                :disabled="!canSubmitReply"
                @click="submitReply"
              >
                发送回复
              </v-button>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
