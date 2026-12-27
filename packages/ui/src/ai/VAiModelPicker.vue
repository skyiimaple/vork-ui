<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import VBadge from '../components/VBadge.vue'
import VInput from '../components/VInput.vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiModelOption {
  id: string
  label: string
  provider?: string
  description?: string
  contextWindow?: string
  tags?: readonly string[]
  disabled?: boolean
}

export type AiModelPickerVariant = 'default' | 'ghost'

export interface VAiModelPickerProps {
  modelValue?: string | null
  models: readonly VAiModelOption[]
  placeholder?: string
  searchable?: boolean
  disabled?: boolean
  size?: 'sm' | 'md'
  variant?: AiModelPickerVariant
  showIcon?: boolean
  showProvider?: boolean
  emptyText?: string
}

const props = withDefaults(defineProps<VAiModelPickerProps>(), {
  modelValue: null,
  placeholder: '选择模型',
  searchable: true,
  disabled: false,
  size: 'md',
  variant: 'default',
  showIcon: undefined,
  showProvider: true,
  emptyText: '暂无匹配模型',
})

const effectiveShowIcon = computed(() => props.showIcon ?? props.variant !== 'ghost')

const emit = defineEmits<{
  'update:modelValue': [id: string]
  change: [model: VAiModelOption]
}>()

const open = ref(false)
const query = ref('')
const triggerRef = ref<HTMLButtonElement | null>(null)
const menuRef = ref<HTMLDivElement | null>(null)
const menuStyle = ref<Record<string, string>>({})

const selectedModel = computed(
  () => props.models.find((item) => item.id === props.modelValue) ?? null,
)

const filteredModels = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.models
  return props.models.filter(
    (m) =>
      m.label.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q) ||
      (m.provider?.toLowerCase().includes(q) ?? false) ||
      (m.description?.toLowerCase().includes(q) ?? false),
  )
})

const groupedModels = computed(() => {
  const map = new Map<string, VAiModelOption[]>()
  for (const model of filteredModels.value) {
    const key = model.provider ?? ''
    const list = map.get(key)
    if (list) list.push(model)
    else map.set(key, [model])
  }
  return Array.from(map.entries()).map(([provider, options]) => ({ provider, options }))
})

function updatePosition() {
  const el = triggerRef.value
  if (!el || typeof window === 'undefined') return
  const rect = el.getBoundingClientRect()
  const spaceBelow = window.innerHeight - rect.bottom
  const openAbove = spaceBelow < 260 && rect.top > spaceBelow
  const width = Math.max(280, rect.width)
  const left = Math.min(rect.left, Math.max(8, window.innerWidth - width - 8))

  menuStyle.value = {
    left: `${left}px`,
    width: `${width}px`,
    top: openAbove ? 'auto' : `${rect.bottom + 6}px`,
    bottom: openAbove ? `${window.innerHeight - rect.top + 6}px` : 'auto',
  }
}

async function toggleOpen() {
  if (props.disabled) return
  open.value = !open.value
  if (open.value) {
    query.value = ''
    await nextTick()
    updatePosition()
  }
}

function selectModel(model: VAiModelOption) {
  if (model.disabled) return
  emit('update:modelValue', model.id)
  emit('change', model)
  open.value = false
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return
  const target = event.target as Node | null
  if (target && (triggerRef.value?.contains(target) || menuRef.value?.contains(target))) return
  open.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') {
    open.value = false
    triggerRef.value?.focus()
  }
}

watch(open, (isOpen) => {
  if (typeof window === 'undefined') return
  if (isOpen) {
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
  } else {
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  }
})

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  }
})
</script>

<template>
  <button
    ref="triggerRef"
    type="button"
    class="vk-ai-model-trigger"
    :class="[`vk-ai-model-trigger--${size}`, `vk-ai-model-trigger--${variant}`]"
    :disabled="disabled"
    :aria-expanded="open"
    aria-haspopup="listbox"
    @click="toggleOpen"
  >
    <span class="vk-ai-model-trigger__lead">
      <v-icon v-if="effectiveShowIcon" name="sparkles" :size="14" />
      <span class="vk-ai-model-trigger__label">{{ selectedModel?.label || placeholder }}</span>
      <span v-if="showProvider && selectedModel?.provider" class="vk-ai-model-trigger__provider">
        {{ selectedModel.provider }}
      </span>
    </span>
    <v-icon
      :name="variant === 'ghost' ? 'chevron-down' : 'chevrons-up-down'"
      :size="14"
      class="vk-ai-muted"
    />
  </button>

  <teleport to="body">
    <div
      v-if="open"
      ref="menuRef"
      class="vk-ai-model-menu"
      :style="menuStyle"
      role="listbox"
      aria-label="模型选择列表"
    >
      <v-input
        v-if="searchable"
        v-model="query"
        size="sm"
        prefix-icon="search"
        clearable
        placeholder="搜索模型名称或服务商…"
      />

      <div v-if="!groupedModels.length" class="vk-ai-model-menu__empty">{{ emptyText }}</div>

      <div v-else class="vk-ai-model-menu__list">
        <template v-for="group in groupedModels" :key="group.provider || '__default'">
          <div v-if="group.provider" class="vk-ai-model-menu__group">{{ group.provider }}</div>
          <button
            v-for="model in group.options"
            :key="model.id"
            type="button"
            role="option"
            class="vk-ai-model-menu__option"
            :class="{ 'vk-ai-model-menu__option--active': model.id === modelValue }"
            :aria-selected="model.id === modelValue"
            :disabled="model.disabled"
            @click="selectModel(model)"
          >
            <div>
              <div class="vk-ai-model-menu__title">
                <span>{{ model.label }}</span>
                <v-icon v-if="model.id === modelValue" name="check" :size="13" />
              </div>
              <div v-if="model.description" class="vk-ai-model-menu__desc">
                {{ model.description }}
              </div>
              <div v-if="model.tags?.length" class="vk-ai-model-menu__tags">
                <v-badge v-for="tag in model.tags" :key="tag" tone="default">{{ tag }}</v-badge>
              </div>
            </div>
            <span v-if="model.contextWindow" class="vk-ai-model-menu__ctx">
              {{ model.contextWindow }}
            </span>
          </button>
        </template>
      </div>
    </div>
  </teleport>
</template>
