<script setup lang="ts">
import { useTheme } from '../composables/use-theme'
import VButton from './VButton.vue'
import VIconButton from './VIconButton.vue'

export interface VThemeToggleProps {
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  storageKey?: string
}

const props = withDefaults(defineProps<VThemeToggleProps>(), {
  showLabel: false,
  size: 'md',
})

const { resolvedTheme, toggleTheme } = useTheme(props.storageKey)
</script>

<template>
  <v-button
    v-if="showLabel"
    variant="outline"
    :size="size"
    :icon="resolvedTheme === 'dark' ? 'sun' : 'moon'"
    :aria-label="resolvedTheme === 'dark' ? '切换到亮色主题' : '切换到深色主题'"
    @click="toggleTheme"
  >
    {{ resolvedTheme === 'dark' ? '亮色模式' : '深色模式' }}
  </v-button>
  <v-icon-button
    v-else
    variant="ghost"
    :size="size"
    :icon="resolvedTheme === 'dark' ? 'sun' : 'moon'"
    :label="resolvedTheme === 'dark' ? '切换到亮色主题' : '切换到深色主题'"
    @click="toggleTheme"
  />
</template>
