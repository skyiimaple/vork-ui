<script setup lang="ts">
import { useToast, type ToastTone } from '../composables/use-toast'
import VIcon from '../icons/VIcon.vue'
import VIconButton from './VIconButton.vue'

export interface VToastHostProps {
  position?: 'top-right' | 'bottom-right'
}

withDefaults(defineProps<VToastHostProps>(), {
  position: 'top-right',
})

const { items, dismiss } = useToast()

const toneIcons: Record<ToastTone, string> = {
  info: 'info',
  success: 'check-draw',
  warning: 'alert-beacon',
  error: 'circle-x',
}
</script>

<template>
  <teleport to="body">
    <transition-group
      name="vk-toast-slide"
      tag="div"
      class="vk-toast-host"
      :class="`vk-toast-host--${position}`"
      aria-live="polite"
    >
      <div
        v-for="item in items"
        :key="item.id"
        class="vk-toast"
        :class="[`vk-toast--${item.tone}`, { 'vk-toast--with-title': Boolean(item.title) }]"
        role="status"
      >
        <div class="vk-toast__main">
          <v-icon class="vk-toast__icon" :name="toneIcons[item.tone]" :size="18" />
          <div class="vk-toast__body">
            <div v-if="item.title" class="vk-toast__title">
              {{ item.title }}
            </div>
            <div class="vk-toast__message">{{ item.message }}</div>
          </div>
        </div>
        <v-icon-button
          class="vk-toast__close"
          icon="x"
          label="关闭提示"
          size="sm"
          @click="dismiss(item.id)"
        />
      </div>
    </transition-group>
  </teleport>
</template>
