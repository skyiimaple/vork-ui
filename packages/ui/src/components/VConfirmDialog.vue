<script setup lang="ts">
import { computed } from 'vue'
import { useConfirm } from '../composables/use-confirm'
import VButton from './VButton.vue'
import VModal from './VModal.vue'

export interface VConfirmDialogProps {
  open?: boolean
  bindGlobal?: boolean
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<VConfirmDialogProps>(), {
  open: undefined,
  bindGlobal: true,
  confirmText: '确认',
  cancelText: '取消',
  danger: false,
  loading: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  confirm: []
  cancel: []
}>()

const globalConfirm = useConfirm()

const isGlobalMode = computed(() => props.open === undefined && props.bindGlobal)
const isOpen = computed(() =>
  isGlobalMode.value ? Boolean(globalConfirm.currentConfirm.value) : Boolean(props.open),
)

const resolvedTitle = computed(() =>
  isGlobalMode.value ? (globalConfirm.currentConfirm.value?.title ?? '') : (props.title ?? ''),
)
const resolvedDescription = computed(() =>
  isGlobalMode.value ? globalConfirm.currentConfirm.value?.description : props.description,
)
const resolvedDanger = computed(() =>
  isGlobalMode.value ? Boolean(globalConfirm.currentConfirm.value?.danger) : props.danger,
)
const resolvedConfirmText = computed(() =>
  isGlobalMode.value
    ? (globalConfirm.currentConfirm.value?.confirmText ?? '确认')
    : props.confirmText,
)
const resolvedCancelText = computed(() =>
  isGlobalMode.value
    ? (globalConfirm.currentConfirm.value?.cancelText ?? '取消')
    : props.cancelText,
)

function handleCancel() {
  if (isGlobalMode.value) {
    globalConfirm.cancel()
  } else {
    emit('update:open', false)
    emit('cancel')
  }
}

function handleConfirm() {
  if (isGlobalMode.value) {
    globalConfirm.accept()
  } else {
    emit('confirm')
  }
}
</script>

<template>
  <v-modal
    :open="isOpen"
    :title="resolvedTitle"
    :description="resolvedDescription"
    size="sm"
    role="alertdialog"
    :closable="!loading"
    :close-on-mask="!loading"
    :close-on-esc="!loading"
    @update:open="(next) => !next && handleCancel()"
  >
    <slot v-if="$slots.default" />
    <template #footer>
      <v-button variant="outline" :disabled="loading" @click="handleCancel">
        {{ resolvedCancelText }}
      </v-button>
      <v-button
        :variant="resolvedDanger ? 'danger' : 'primary'"
        :loading="loading"
        @click="handleConfirm"
      >
        {{ resolvedConfirmText }}
      </v-button>
    </template>
  </v-modal>
</template>
