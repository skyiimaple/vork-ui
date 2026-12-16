<script setup lang="ts">
import { ref } from 'vue'
import { VAiApprovalCard, VButton, type AiApprovalStatus, useToast } from 'vork-ui'

const toast = useToast()
const status = ref<AiApprovalStatus>('pending')

function handleApprove() {
  status.value = 'approved'
  toast.success('已批准执行高风险操作')
}

function handleReject() {
  status.value = 'rejected'
  toast.warning('已拒绝该执行请求')
}
</script>

<template>
  <div class="ai-app-demo">
    <v-ai-approval-card
      title="同步删除 12 条过期会话缓存并重建索引"
      description="Agent 检测到缓存碎片率高于阈值，申请在生产库执行清理与索引重建任务。"
      action-name="db:reindex-sessions"
      risk="high"
      :status="status"
      :details="[
        { label: '目标集群', value: 'prod-pg-01' },
        { label: '影响范围', value: 'sessions (12 rows)' },
        { label: '预估耗时', value: '< 1.2s' },
      ]"
      @approve="handleApprove"
      @reject="handleReject"
    />

    <div v-if="status !== 'pending'">
      <v-button size="sm" variant="outline" @click="status = 'pending'">重置为待审批</v-button>
    </div>
  </div>
</template>

<style scoped>
.ai-app-demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
