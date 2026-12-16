<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type TreeNodeId = string | number

export interface VTreeNode {
  id: TreeNodeId
  label: string
  icon?: string
  disabled?: boolean
  children?: readonly VTreeNode[]
}

export interface VTreeProps {
  nodes: readonly VTreeNode[]
  selectedId?: TreeNodeId | null
  expandedIds?: readonly TreeNodeId[]
  defaultExpandAll?: boolean
  selectable?: boolean
}

const props = withDefaults(defineProps<VTreeProps>(), {
  selectedId: null,
  expandedIds: undefined,
  defaultExpandAll: false,
  selectable: true,
})

const emit = defineEmits<{
  'update:selectedId': [id: TreeNodeId]
  'update:expandedIds': [ids: TreeNodeId[]]
  select: [node: VTreeNode]
}>()

function collectParentIds(list: readonly VTreeNode[]): TreeNodeId[] {
  const ids: TreeNodeId[] = []
  for (const node of list) {
    if (node.children?.length) {
      ids.push(node.id, ...collectParentIds(node.children))
    }
  }
  return ids
}

const internalExpanded = ref<TreeNodeId[]>(
  props.defaultExpandAll ? collectParentIds(props.nodes) : [],
)

watch(
  () => props.expandedIds,
  (val) => {
    if (val !== undefined) internalExpanded.value = [...val]
  },
)

const activeExpanded = computed(() =>
  props.expandedIds !== undefined ? props.expandedIds : internalExpanded.value,
)

interface FlatTreeRow {
  node: VTreeNode
  depth: number
  hasChildren: boolean
  expanded: boolean
}

const visibleRows = computed<FlatTreeRow[]>(() => {
  const expandedSet = new Set(activeExpanded.value)
  const out: FlatTreeRow[] = []
  function walk(list: readonly VTreeNode[], depth: number) {
    for (const node of list) {
      const hasChildren = Boolean(node.children?.length)
      const expanded = hasChildren && expandedSet.has(node.id)
      out.push({ node, depth, hasChildren, expanded })
      if (expanded && node.children) {
        walk(node.children, depth + 1)
      }
    }
  }
  walk(props.nodes, 0)
  return out
})

function toggleExpand(id: TreeNodeId) {
  const next = new Set(activeExpanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  const arr = Array.from(next)
  internalExpanded.value = arr
  emit('update:expandedIds', arr)
}

function handleSelect(node: VTreeNode) {
  if (!props.selectable || node.disabled) return
  emit('update:selectedId', node.id)
  emit('select', node)
}
</script>

<template>
  <ul class="vk-tree" role="tree">
    <li
      v-for="row in visibleRows"
      :key="String(row.node.id)"
      role="treeitem"
      :aria-expanded="row.hasChildren ? row.expanded : undefined"
      :aria-selected="selectable ? selectedId === row.node.id : undefined"
    >
      <div
        class="vk-tree__row"
        :class="{ 'vk-tree__row--selected': selectable && selectedId === row.node.id }"
        :style="{ paddingLeft: `${row.depth * 18 + 8}px` }"
        @click="handleSelect(row.node)"
      >
        <button
          v-if="row.hasChildren"
          type="button"
          class="vk-tree__toggle"
          :aria-label="row.expanded ? '收起节点' : '展开节点'"
          @click.stop="toggleExpand(row.node.id)"
        >
          <v-icon :name="row.expanded ? 'chevron-down' : 'chevron-right'" :size="14" />
        </button>
        <span v-else style="width: 20px; flex-shrink: 0" />
        <v-icon v-if="row.node.icon" :name="row.node.icon" :size="15" />
        <slot
          name="node"
          :node="row.node"
          :depth="row.depth"
          :expanded="row.expanded"
          :selected="selectedId === row.node.id"
        >
          <span>{{ row.node.label }}</span>
        </slot>
      </div>
    </li>
  </ul>
</template>
