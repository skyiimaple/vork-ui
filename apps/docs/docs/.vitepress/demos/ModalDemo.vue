<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VConfirmDialog, VModal, useConfirm, useToast } from 'vork-ui'

const toast = useToast()
const { confirm } = useConfirm()

const modalOpen = ref(false)
const confirmOpen = ref(false)

function confirmCreateToken() {
  modalOpen.value = false
  toast.success('令牌已创建')
}

async function openImperativeConfirm() {
  const accepted = await confirm({
    title: '确认下线该 AI 平台账号？',
    description: '下线后正在使用此 accountCode 的调度请求将切换至备用账号。',
    confirmText: '确认下线',
    cancelText: '再想想',
    danger: true,
  })
  if (accepted) {
    toast.success('已执行下线操作')
  } else {
    toast.info('已取消操作')
  }
}
</script>

<template>
  <div class="modal-demo">
    <div class="modal-demo__row">
      <v-button variant="primary" @click="modalOpen = true">打开 VModal 弹窗</v-button>
      <v-button variant="outline" @click="confirmOpen = true">受控 VConfirmDialog</v-button>
      <v-button variant="danger" @click="openImperativeConfirm">命令式 useConfirm()</v-button>
    </div>

    <v-modal
      v-model:open="modalOpen"
      title="创建独立访问令牌"
      description="生成后请妥善保存，离开弹窗后将不再展示完整明文。"
      size="md"
    >
      <p class="modal-demo__body">
        支持通过 <code>Esc</code> 键或点击遮罩层关闭弹窗，并内置焦点与无障碍属性
        <code>role="dialog"</code>。
      </p>
      <template #footer>
        <v-button variant="ghost" @click="modalOpen = false">取消</v-button>
        <v-button variant="primary" @click="confirmCreateToken">确认创建</v-button>
      </template>
    </v-modal>

    <v-confirm-dialog
      v-model:open="confirmOpen"
      :bind-global="false"
      title="发布当前文章草稿？"
      description="发布后文章将立即对博客站访客可见。"
      confirm-text="立即发布"
      @confirm="toast.success('受控确认：文章已发布')"
      @cancel="toast.info('已取消发布')"
    />
  </div>
</template>

<style scoped>
.modal-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.modal-demo__body {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vk-text-secondary);
}
</style>
