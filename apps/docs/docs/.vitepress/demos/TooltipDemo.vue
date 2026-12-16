<script setup lang="ts">
import { VButton, VTooltip } from 'vork-ui'
</script>

<template>
  <div class="tip-demo">
    <v-tooltip content="上方提示" placement="top">
      <v-button variant="outline">Top</v-button>
    </v-tooltip>

    <v-tooltip content="右侧提示" detail="支持附带说明与快捷键徽标" shortcut="⌘B" placement="right">
      <v-button variant="outline">Right (带详情与快捷键)</v-button>
    </v-tooltip>

    <v-tooltip content="下方提示" placement="bottom">
      <v-button variant="outline">Bottom</v-button>
    </v-tooltip>

    <v-tooltip content="左侧提示" placement="left">
      <v-button variant="outline">Left</v-button>
    </v-tooltip>
  </div>
</template>

<style scoped>
.tip-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
