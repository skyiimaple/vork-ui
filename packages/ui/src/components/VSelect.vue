<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, useAttrs, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VInput from './VInput.vue'

defineOptions({ inheritAttrs: false })

export type SelectValue = string | number

export interface VSelectOption {
  label: string
  value: SelectValue
  disabled?: boolean
  description?: string
}

export interface VSelectProps {
  modelValue?: SelectValue | null
  options: readonly VSelectOption[]
  placeholder?: string
  searchable?: boolean
  disabled?: boolean
  invalid?: boolean
  size?: 'sm' | 'md' | 'lg'
  emptyText?: string
  id?: string
}

const props = withDefaults(defineProps<VSelectProps>(), {
  modelValue: null,
  placeholder: '请选择',
  searchable: false,
  disabled: false,
  invalid: false,
  size: 'md',
  emptyText: '暂无匹配选项',
})

const emit = defineEmits<{
  'update:modelValue': [value: SelectValue]
  change: [value: SelectValue]
}>()

const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const open = ref(false)
const query = ref('')
const activeIndex = ref(-1)
const dropdownStyle = ref<Record<string, string>>({})

const attrs = useAttrs()
const rootAttrs = computed(() => ({
  class: attrs.class,
  style: attrs.style,
}))
const triggerAttrs = computed(() => {
  const rest: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'style') {
      rest[key] = val
    }
  }
  return rest
})

const selectedOption = computed(
  () => props.options.find((opt) => opt.value === props.modelValue) ?? null,
)

const filteredOptions = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(q) ||
      (opt.description && opt.description.toLowerCase().includes(q)),
  )
})

function updatePosition() {
  const trigger = triggerRef.value
  if (!trigger || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const spaceBelow = window.innerHeight - rect.bottom
  const openAbove = spaceBelow < 220 && rect.top > spaceBelow
  dropdownStyle.value = {
    left: `${rect.left}px`,
    width: `${Math.max(rect.width, 160)}px`,
    top: openAbove ? 'auto' : `${rect.bottom + 4}px`,
    bottom: openAbove ? `${window.innerHeight - rect.top + 4}px` : 'auto',
  }
}

async function openDropdown() {
  if (props.disabled) return
  query.value = ''
  const selectedIdx = filteredOptions.value.findIndex((o) => o.value === props.modelValue)
  activeIndex.value = selectedIdx >= 0 ? selectedIdx : 0
  updatePosition()
  open.value = true
  await nextTick()
  updatePosition()
}

function closeDropdown() {
  open.value = false
  query.value = ''
}

function toggleDropdown() {
  if (open.value) closeDropdown()
  else void openDropdown()
}

function selectOption(option: VSelectOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
  closeDropdown()
  triggerRef.value?.focus()
}

function moveActive(step: 1 | -1) {
  const list = filteredOptions.value
  if (!list.length) return
  let idx = activeIndex.value
  for (let i = 0; i < list.length; i++) {
    idx = (idx + step + list.length) % list.length
    if (!list[idx]?.disabled) {
      activeIndex.value = idx
      return
    }
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  if (!open.value) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      void openDropdown()
    }
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDropdown()
    triggerRef.value?.focus()
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveActive(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveActive(-1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const target = filteredOptions.value[activeIndex.value]
    if (target) selectOption(target)
  }
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return
  const target = event.target as Node | null
  if (!target) return
  if (rootRef.value?.contains(target) || dropdownRef.value?.contains(target)) return
  closeDropdown()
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
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  }
})
</script>

<template>
  <div ref="rootRef" v-bind="rootAttrs" class="vk-select" @keydown="handleKeydown">
    <button
      :id="id"
      ref="triggerRef"
      v-bind="triggerAttrs"
      type="button"
      role="combobox"
      class="vk-select__trigger"
      :class="[
        `vk-select__trigger--${size}`,
        { 'vk-select__trigger--open': open, 'vk-select__trigger--invalid': invalid },
      ]"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :disabled="disabled"
      @click="toggleDropdown"
    >
      <span v-if="selectedOption">{{ selectedOption.label }}</span>
      <span v-else class="vk-select__placeholder">{{ placeholder }}</span>
      <v-icon name="chevron-down" :size="14" />
    </button>

    <teleport to="body">
      <transition name="vk-popover-pop">
        <div
          v-if="open"
          ref="dropdownRef"
          class="vk-select__dropdown"
          :style="dropdownStyle"
          @keydown="handleKeydown"
        >
          <v-input
            v-if="searchable"
            v-model="query"
            size="sm"
            prefix-icon="search"
            placeholder="筛选选项…"
            clearable
          />
          <div role="listbox" class="vk-select__list">
            <button
              v-for="(option, index) in filteredOptions"
              :key="String(option.value)"
              type="button"
              role="option"
              class="vk-select__option"
              :class="{
                'vk-select__option--selected': option.value === modelValue,
                'vk-select__option--active': index === activeIndex,
              }"
              :aria-selected="option.value === modelValue"
              :disabled="option.disabled"
              @click="selectOption(option)"
              @keydown.enter.prevent.stop="selectOption(option)"
            >
              <span>{{ option.label }}</span>
              <v-icon v-if="option.value === modelValue" name="check" :size="14" />
            </button>
            <div v-if="!filteredOptions.length" class="vk-select__empty">{{ emptyText }}</div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>
