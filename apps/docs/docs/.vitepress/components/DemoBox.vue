<script setup lang="ts">
import { ref, useSlots } from 'vue'
import { VButton } from 'vork-ui'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    padded?: boolean
  }>(),
  {
    padded: true,
  },
)

const slots = useSlots()
const showCode = ref(false)
</script>

<template>
  <div class="demo-box">
    <div v-if="title || description" class="demo-box__header">
      <div>
        <div v-if="title" class="demo-box__title">{{ title }}</div>
        <div v-if="description" class="demo-box__desc">{{ description }}</div>
      </div>
    </div>

    <client-only>
      <div class="vp-raw demo-box__stage" :class="{ 'demo-box__stage--padded': padded }">
        <slot />
      </div>
    </client-only>

    <div v-if="slots.code" class="demo-box__actions vp-raw">
      <v-button
        variant="ghost"
        size="sm"
        :icon="showCode ? 'chevron-up' : 'code-xml'"
        @click="showCode = !showCode"
      >
        {{ showCode ? '收起代码' : '查看代码' }}
      </v-button>
    </div>

    <div v-if="slots.code && showCode" class="demo-box__code">
      <slot name="code" />
    </div>
  </div>
</template>
