<script setup lang="ts">
export interface VFormFieldProps {
  label?: string
  forId?: string
  required?: boolean
  hint?: string
  error?: string
}

withDefaults(defineProps<VFormFieldProps>(), {
  required: false,
})
</script>

<template>
  <div class="vk-field">
    <label v-if="label" :for="forId" class="vk-field__label">
      <span>{{ label }}</span>
      <span v-if="required" class="vk-field__required" aria-hidden="true">*</span>
    </label>
    <slot />
    <span v-if="error" class="vk-field__error" role="alert">{{ error }}</span>
    <span v-else-if="hint" class="vk-field__hint">{{ hint }}</span>
  </div>
</template>
