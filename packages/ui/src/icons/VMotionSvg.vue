<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { resolveIcon } from './registry'
import { sanitizeSvgMarkup } from './svg-sanitizer'

export interface VMotionSvgProps {
  name?: string
  markup?: string
  code?: string
  loader?: (code: string) => Promise<string>
  width?: number | string
  height?: number | string
  label?: string
}

const props = withDefaults(defineProps<VMotionSvgProps>(), {
  width: '100%',
  height: 'auto',
})

const uid = useId()
const remoteMarkup = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

watch(
  () => [props.code, props.loader] as const,
  async ([code, loader], _old, onCleanup) => {
    let active = true
    onCleanup(() => {
      active = false
    })
    remoteMarkup.value = ''
    error.value = null
    if (!code || !loader) return
    loading.value = true
    try {
      const raw = await loader(code)
      if (active) remoteMarkup.value = raw
    } catch (err) {
      if (active) error.value = err instanceof Error ? err.message : '加载动图失败'
    } finally {
      if (active) loading.value = false
    }
  },
  { immediate: true },
)

const rawSvg = computed(() => {
  if (props.markup) return props.markup
  if (remoteMarkup.value) return remoteMarkup.value
  const lookupKey = props.name || props.code || ''
  if (!lookupKey) return ''
  const resolved = resolveIcon(lookupKey)
  return resolved?.kind === 'markup' ? resolved.markup : ''
})

const safeMarkup = computed(() => {
  if (!rawSvg.value) return ''
  return sanitizeSvgMarkup(rawSvg.value, { scopeId: `vkms_${uid}` })
})

const boxStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
}))
</script>

<template>
  <span
    class="vk-motion-svg"
    :style="boxStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <slot v-if="loading" name="loading" />
    <slot v-else-if="error" name="error" :error="error" />
    <!-- eslint-disable-next-line vue/no-v-html -->
    <span v-else-if="safeMarkup" class="vk-motion-svg" :style="boxStyle" v-html="safeMarkup" />
    <slot v-else name="empty" />
  </span>
</template>
