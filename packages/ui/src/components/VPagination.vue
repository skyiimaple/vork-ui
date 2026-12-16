<script setup lang="ts">
import { computed } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VSelect, { type VSelectOption } from './VSelect.vue'

export interface VPaginationProps {
  pageIndex: number
  pageSize: number
  total: number
  pageSizeOptions?: readonly number[]
}

const props = withDefaults(defineProps<VPaginationProps>(), {
  pageSizeOptions: () => [10, 20, 50, 100],
})

const emit = defineEmits<{
  'update:pageIndex': [value: number]
  'update:pageSize': [value: number]
  change: [payload: { pageIndex: number; pageSize: number }]
}>()

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))))

const pages = computed(() => {
  const max = totalPages.value
  const cur = props.pageIndex
  const start = Math.max(1, cur - 2)
  const end = Math.min(max, start + 4)
  const adjustedStart = Math.max(1, end - 4)
  const result: number[] = []
  for (let i = adjustedStart; i <= end; i++) result.push(i)
  return result
})

const sizeOptions = computed<VSelectOption[]>(() =>
  props.pageSizeOptions.map((n) => ({ label: `${n} / 页`, value: n })),
)

function goTo(nextPage: number) {
  const clamped = Math.max(1, Math.min(totalPages.value, nextPage))
  if (clamped === props.pageIndex) return
  emit('update:pageIndex', clamped)
  emit('change', { pageIndex: clamped, pageSize: props.pageSize })
}

function changeSize(nextSize: string | number) {
  const size = Number(nextSize)
  emit('update:pageSize', size)
  emit('update:pageIndex', 1)
  emit('change', { pageIndex: 1, pageSize: size })
}
</script>

<template>
  <div class="vk-pagination" role="navigation" aria-label="分页导航">
    <span class="vk-pagination__meta"
      >共 {{ total }} 条 · 第 {{ pageIndex }} / {{ totalPages }} 页</span
    >
    <div class="vk-pagination__controls">
      <div v-if="pageSizeOptions.length" style="width: 100px">
        <v-select
          :model-value="pageSize"
          :options="sizeOptions"
          size="sm"
          @update:model-value="changeSize"
        />
      </div>
      <button
        type="button"
        class="vk-pagination__page"
        aria-label="上一页"
        :disabled="pageIndex <= 1"
        @click="goTo(pageIndex - 1)"
      >
        <v-icon name="chevron-left" :size="14" />
      </button>
      <button
        v-for="page in pages"
        :key="page"
        type="button"
        class="vk-pagination__page"
        :class="{ 'vk-pagination__page--active': page === pageIndex }"
        :aria-current="page === pageIndex ? 'page' : undefined"
        @click="goTo(page)"
      >
        {{ page }}
      </button>
      <button
        type="button"
        class="vk-pagination__page"
        aria-label="下一页"
        :disabled="pageIndex >= totalPages"
        @click="goTo(pageIndex + 1)"
      >
        <v-icon name="chevron-right" :size="14" />
      </button>
    </div>
  </div>
</template>
