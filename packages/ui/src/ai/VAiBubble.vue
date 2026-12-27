<script setup lang="ts">
import { computed } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type AiMessageRole = 'user' | 'assistant' | 'system' | 'tool'
export type AiBubbleStatus = 'idle' | 'streaming' | 'done' | 'error' | 'interrupted'
export type AiBubbleAlign = 'auto' | 'left' | 'right'
export type AiBubbleVariant = 'card' | 'borderless'

export interface VAiBubbleProps {
  role?: AiMessageRole
  content?: string
  name?: string
  avatarIcon?: string
  timestamp?: string
  status?: AiBubbleStatus
  errorText?: string
  align?: AiBubbleAlign
  variant?: AiBubbleVariant
  maxWidth?: string
}

const props = withDefaults(defineProps<VAiBubbleProps>(), {
  role: 'assistant',
  content: '',
  status: 'done',
  align: 'auto',
  variant: 'card',
  maxWidth: '100%',
})

const resolvedAlign = computed(() => {
  if (props.align !== 'auto') return props.align
  return props.role === 'user' ? 'right' : 'left'
})

const resolvedAvatarIcon = computed(() => {
  if (props.avatarIcon) return props.avatarIcon
  if (props.role === 'user') return 'circle-user'
  if (props.role === 'tool') return 'wrench'
  if (props.role === 'system') return 'settings'
  return 'ai-spark'
})

const resolvedName = computed(() => {
  if (props.name) return props.name
  if (props.role === 'user') return '你'
  if (props.role === 'tool') return '工具调用'
  if (props.role === 'system') return '系统'
  return 'AI 助手'
})
</script>

<template>
  <article
    class="vk-ai-bubble"
    :class="[
      `vk-ai-bubble--${role}`,
      `vk-ai-bubble--${resolvedAlign}`,
      {
        'vk-ai-bubble--borderless': variant === 'borderless',
        'vk-ai-bubble--error': status === 'error',
      },
    ]"
  >
    <div class="vk-ai-bubble__avatar">
      <slot name="avatar">
        <v-icon :name="resolvedAvatarIcon" :size="17" />
      </slot>
    </div>

    <div class="vk-ai-bubble__main">
      <div class="vk-ai-bubble__header">
        <slot name="header">
          <span class="vk-ai-bubble__name">{{ resolvedName }}</span>
          <span v-if="timestamp" class="vk-ai-bubble__time">{{ timestamp }}</span>
        </slot>
      </div>

      <div class="vk-ai-bubble__surface" :style="{ maxWidth }">
        <slot>
          <p v-if="content" class="vk-ai-bubble__text">
            {{ content }}<span v-if="status === 'streaming'" class="vk-ai-cursor" />
          </p>
          <span v-else-if="status === 'streaming'" class="vk-ai-cursor" />
        </slot>

        <div
          v-if="status === 'error'"
          role="alert"
          class="vk-ai-bubble__status vk-ai-bubble__status--error"
        >
          <v-icon name="circle-x" :size="14" />
          <span>{{ errorText || '生成响应时出现异常' }}</span>
        </div>

        <div
          v-else-if="status === 'interrupted'"
          class="vk-ai-bubble__status vk-ai-bubble__status--interrupted"
        >
          <v-icon name="pause" :size="14" />
          <span>已停止生成</span>
        </div>
      </div>

      <div v-if="$slots.footer" class="vk-ai-bubble__footer">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>
