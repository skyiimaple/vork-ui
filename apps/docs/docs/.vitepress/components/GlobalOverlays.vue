<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { VConfirmDialog, VToastHost } from 'vork-ui'

const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <template v-if="mounted">
    <v-toast-host />
    <v-confirm-dialog />
  </template>
</template>
