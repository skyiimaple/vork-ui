<script setup lang="ts">
import { ref } from 'vue'
import { VAiComposer, VButton, type VAiAttachment, useToast } from 'vork-ui'

const toast = useToast()
const text = ref('')
const streaming = ref(false)
const attachments = ref<VAiAttachment[]>([
  { id: '1', name: 'VAppShell.vue', meta: '198 行' },
  { id: '2', name: 'theme.css', meta: '103 行' },
])

let timer: ReturnType<typeof setTimeout> | null = null

function handleSubmit(val: string) {
  toast.success(`已发送：${val}`)
  text.value = ''
  streaming.value = true
  timer = setTimeout(() => {
    streaming.value = false
  }, 1600)
}

function handleStop() {
  if (timer) clearTimeout(timer)
  streaming.value = false
  toast.warning('已停止当前生成')
}

function addContext() {
  attachments.value.push({
    id: String(Date.now()),
    name: `snippet-${attachments.value.length + 1}.ts`,
    meta: '2 KB',
  })
}

function removeAttachment(id: string) {
  attachments.value = attachments.value.filter((item) => item.id !== id)
}
</script>

<template>
  <v-ai-composer
    v-model="text"
    :streaming="streaming"
    :maxlength="500"
    :attachments="attachments"
    @submit="handleSubmit"
    @stop="handleStop"
    @remove-attachment="removeAttachment"
  >
    <template #toolbar-left>
      <v-button size="sm" variant="ghost" icon="paperclip" @click="addContext">
        附加上下文
      </v-button>
    </template>
  </v-ai-composer>
</template>
