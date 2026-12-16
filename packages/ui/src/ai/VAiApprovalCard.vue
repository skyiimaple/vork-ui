<script setup lang="ts">
import { computed } from 'vue'
import VBadge, { type BadgeTone } from '../components/VBadge.vue'
import VButton from '../components/VButton.vue'
import VIcon from '../icons/VIcon.vue'

export type AiApprovalRisk = 'low' | 'medium' | 'high'
export type AiApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface VAiApprovalDetail {
  label: string
  value: string
}

export interface VAiApprovalCardProps {
  title: string
  description?: string
  actionName?: string
  risk?: AiApprovalRisk
  status?: AiApprovalStatus
  details?: readonly VAiApprovalDetail[]
  approveText?: string
  rejectText?: string
  loading?: boolean
}

const props = withDefaults(defineProps<VAiApprovalCardProps>(), {
  risk: 'medium',
  status: 'pending',
  approveText: '批准执行',
  rejectText: '拒绝',
  loading: false,
})

const emit = defineEmits<{
  approve: []
  reject: []
}>()

const riskMeta = computed<{ label: string; tone: BadgeTone; icon: string }>(() => {
  if (props.risk === 'high') {
    return { label: '高风险操作', tone: 'danger', icon: 'shield-alert' }
  }
  if (props.risk === 'low') {
    return { label: '低风险', tone: 'info', icon: 'shield-check' }
  }
  return { label: '需确认', tone: 'warning', icon: 'shield' }
})
</script>

<template>
  <section class="vk-ai-approval" :class="`vk-ai-approval--${risk}`" :aria-label="title">
    <div class="vk-ai-approval__head">
      <div class="vk-ai-approval__title-wrap">
        <v-icon :name="riskMeta.icon" :size="17" />
        <h4 class="vk-ai-approval__title">{{ title }}</h4>
      </div>
      <v-badge :tone="riskMeta.tone" dot>{{ riskMeta.label }}</v-badge>
    </div>

    <p v-if="description" class="vk-ai-approval__desc">{{ description }}</p>

    <div v-if="details?.length" class="vk-ai-approval__details">
      <div v-for="item in details" :key="item.label">
        <div class="vk-ai-approval__detail-key">{{ item.label }}</div>
        <div class="vk-ai-approval__detail-val">{{ item.value }}</div>
      </div>
    </div>

    <slot />

    <div class="vk-ai-approval__foot">
      <v-badge v-if="actionName" tone="default">{{ actionName }}</v-badge>

      <div class="vk-ai-approval__actions">
        <slot name="actions">
          <template v-if="status === 'pending'">
            <v-button size="sm" variant="outline" :disabled="loading" @click="emit('reject')">
              {{ rejectText }}
            </v-button>
            <v-button
              size="sm"
              :variant="risk === 'high' ? 'danger' : 'primary'"
              :loading="loading"
              icon="check"
              @click="emit('approve')"
            >
              {{ approveText }}
            </v-button>
          </template>
          <v-badge v-else-if="status === 'approved'" tone="success" dot>已批准执行</v-badge>
          <v-badge v-else tone="danger" dot>已拒绝执行</v-badge>
        </slot>
      </div>
    </div>
  </section>
</template>
