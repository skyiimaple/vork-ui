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
        :class="`vk-toast--${item.tone}`"
        role="status"
      >
        <div style="display: flex; align-items: flex-start; gap: 10px; min-width: 0">
          <v-icon :name="toneIcons[item.tone]" :size="18" />
          <div style="min-width: 0">
            <div v-if="item.title" style="font-weight: 600; margin-bottom: 2px">
              {{ item.title }}
            </div>
            <div>{{ item.message }}</div>
          </div>
        </div>
        <v-icon-button icon="x" label="关闭提示" size="sm" @click="dismiss(item.id)" />
      </div>
    </transition-group>
  </teleport>
</template>
