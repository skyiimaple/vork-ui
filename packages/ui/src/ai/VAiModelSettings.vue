<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import VBadge from '../components/VBadge.vue'
import VButton from '../components/VButton.vue'
import VEmptyState from '../components/VEmptyState.vue'
import VFormField from '../components/VFormField.vue'
import VIconButton from '../components/VIconButton.vue'
import VInput from '../components/VInput.vue'
import VSwitch from '../components/VSwitch.vue'
import VTag from '../components/VTag.vue'
import VIcon from '../icons/VIcon.vue'
import {
  DEFAULT_AI_MODEL_SETTINGS_LABELS,
  cloneAiProviderConfigs,
  createAiManagedModelId,
  createAiProviderId,
  isAiManagedModelEnabled,
  isAiProviderEnabled,
  type VAiManagedModel,
  type VAiModelSettingsLabels,
  type VAiProviderConfig,
} from './model-settings'

export type { VAiManagedModel, VAiModelSettingsLabels, VAiProviderConfig }

export interface VAiModelSettingsProps {
  modelValue?: readonly VAiProviderConfig[]
  providers?: readonly VAiProviderConfig[]
  activeProviderId?: string | null
  showApiKey?: boolean
  allowAddProvider?: boolean
  allowAddModel?: boolean
  allowRemoveProvider?: boolean
  allowRemoveModel?: boolean
  readonly?: boolean
  labels?: VAiModelSettingsLabels
}

const props = withDefaults(defineProps<VAiModelSettingsProps>(), {
  activeProviderId: undefined,
  showApiKey: true,
  allowAddProvider: true,
  allowAddModel: true,
  allowRemoveProvider: true,
  allowRemoveModel: true,
  readonly: false,
})

const emit = defineEmits<{
  'update:modelValue': [providers: VAiProviderConfig[]]
  'update:providers': [providers: VAiProviderConfig[]]
  'update:activeProviderId': [id: string | null]
  'add-provider': [provider: VAiProviderConfig]
  'remove-provider': [provider: VAiProviderConfig]
  'add-model': [payload: { provider: VAiProviderConfig; model: VAiManagedModel }]
  'remove-model': [payload: { provider: VAiProviderConfig; model: VAiManagedModel }]
  'toggle-provider': [payload: { provider: VAiProviderConfig; enabled: boolean }]
  'toggle-model': [
    payload: { provider: VAiProviderConfig; model: VAiManagedModel; enabled: boolean },
  ]
}>()

const uid = useId()
const innerActiveId = ref<string | null>(null)
const addingModel = ref(false)
const draftModelId = ref('')
const draftModelLabel = ref('')
const draftModelDescription = ref('')
const draftError = ref('')

const text = computed(() => ({
  ...DEFAULT_AI_MODEL_SETTINGS_LABELS,
  ...props.labels,
}))

const sourceProviders = computed(() => props.modelValue ?? props.providers ?? [])

const canMutate = computed(() => !props.readonly)
const canAddProvider = computed(() => canMutate.value && props.allowAddProvider)
const canAddModel = computed(() => canMutate.value && props.allowAddModel)
const canRemoveProvider = computed(() => canMutate.value && props.allowRemoveProvider)
const canRemoveModel = computed(() => canMutate.value && props.allowRemoveModel)

const resolvedActiveId = computed(() => {
  const requested =
    props.activeProviderId !== undefined ? props.activeProviderId : innerActiveId.value
  if (requested && sourceProviders.value.some((item) => item.id === requested)) return requested
  return sourceProviders.value[0]?.id ?? null
})

const activeProvider = computed(
  () => sourceProviders.value.find((item) => item.id === resolvedActiveId.value) ?? null,
)

watch(
  resolvedActiveId,
  (id) => {
    innerActiveId.value = id
  },
  { immediate: true },
)

watch(resolvedActiveId, () => {
  resetDraft()
})

function fieldId(name: string) {
  return `vk-ai-settings-${uid}-${name}`
}

function emitProviders(next: VAiProviderConfig[]) {
  emit('update:modelValue', next)
  emit('update:providers', next)
}

function selectProvider(id: string) {
  innerActiveId.value = id
  emit('update:activeProviderId', id)
}

function patchActiveProvider(patch: Partial<VAiProviderConfig>) {
  const current = activeProvider.value
  if (!current || !canMutate.value) return
  const next = cloneAiProviderConfigs(sourceProviders.value).map((provider) =>
    provider.id === current.id ? { ...provider, ...patch } : provider,
  )
  emitProviders(next)
}

function addProvider() {
  if (!canAddProvider.value) return
  const next = cloneAiProviderConfigs(sourceProviders.value)
  const provider: VAiProviderConfig = {
    id: createAiProviderId(next.map((item) => item.id)),
    name: text.value.newProviderName,
    baseUrl: '',
    apiKey: '',
    enabled: true,
    models: [],
  }
  next.push(provider)
  emitProviders(next)
  emit('add-provider', provider)
  selectProvider(provider.id)
}

function removeProvider(provider: VAiProviderConfig) {
  if (!canRemoveProvider.value) return
  const snapshot = cloneAiProviderConfigs([provider])[0]!
  const next = cloneAiProviderConfigs(sourceProviders.value).filter(
    (item) => item.id !== provider.id,
  )
  emitProviders(next)
  emit('remove-provider', snapshot)
  if (resolvedActiveId.value === provider.id) {
    const fallback = next[0]?.id ?? null
    innerActiveId.value = fallback
    emit('update:activeProviderId', fallback)
  }
}

function toggleProvider(provider: VAiProviderConfig, enabled: boolean) {
  if (!canMutate.value) return
  const next = cloneAiProviderConfigs(sourceProviders.value).map((item) =>
    item.id === provider.id ? { ...item, enabled } : item,
  )
  const updated = next.find((item) => item.id === provider.id)!
  emitProviders(next)
  emit('toggle-provider', { provider: updated, enabled })
}

function toggleModel(model: VAiManagedModel, enabled: boolean) {
  const current = activeProvider.value
  if (!current || !canMutate.value) return
  const next = cloneAiProviderConfigs(sourceProviders.value).map((provider) => {
    if (provider.id !== current.id) return provider
    return {
      ...provider,
      models: provider.models.map((item) => (item.id === model.id ? { ...item, enabled } : item)),
    }
  })
  const updatedProvider = next.find((item) => item.id === current.id)!
  const updatedModel = updatedProvider.models.find((item) => item.id === model.id)!
  emitProviders(next)
  emit('toggle-model', { provider: updatedProvider, model: updatedModel, enabled })
}

function removeModel(model: VAiManagedModel) {
  const current = activeProvider.value
  if (!current || !canRemoveModel.value) return
  const snapshotModel = { ...model, tags: model.tags ? [...model.tags] : undefined }
  const next = cloneAiProviderConfigs(sourceProviders.value).map((provider) => {
    if (provider.id !== current.id) return provider
    return {
      ...provider,
      models: provider.models.filter((item) => item.id !== model.id),
    }
  })
  const updatedProvider = next.find((item) => item.id === current.id)!
  emitProviders(next)
  emit('remove-model', { provider: updatedProvider, model: snapshotModel })
}

function startAddModel() {
  if (!canAddModel.value || !activeProvider.value) return
  addingModel.value = true
  draftError.value = ''
}

function resetDraft() {
  addingModel.value = false
  draftModelId.value = ''
  draftModelLabel.value = ''
  draftModelDescription.value = ''
  draftError.value = ''
}

function confirmAddModel() {
  const current = activeProvider.value
  if (!current || !canAddModel.value) return
  const id =
    draftModelId.value.trim() || createAiManagedModelId(current.models.map((item) => item.id))
  if (!id) {
    draftError.value = text.value.requiredModelId
    return
  }
  if (current.models.some((item) => item.id === id)) {
    draftError.value = text.value.duplicateModelId
    return
  }
  const model: VAiManagedModel = {
    id,
    label: draftModelLabel.value.trim() || id,
    description: draftModelDescription.value.trim() || undefined,
    enabled: true,
  }
  const next = cloneAiProviderConfigs(sourceProviders.value).map((provider) => {
    if (provider.id !== current.id) return provider
    return { ...provider, models: [...provider.models, model] }
  })
  const updatedProvider = next.find((item) => item.id === current.id)!
  emitProviders(next)
  emit('add-model', { provider: updatedProvider, model })
  resetDraft()
}

function enabledModelCount(provider: VAiProviderConfig) {
  return provider.models.filter((model) => isAiManagedModelEnabled(model)).length
}
</script>

<template>
  <section
    class="vk-ai-settings"
    :class="{ 'vk-ai-settings--readonly': readonly }"
    :aria-label="text.providers"
  >
    <aside class="vk-ai-settings__sidebar">
      <div class="vk-ai-settings__sidebar-head">
        <div class="vk-ai-settings__sidebar-title">
          <v-icon name="server" :size="15" />
          <span>{{ text.providers }}</span>
        </div>
        <v-button
          v-if="canAddProvider"
          size="sm"
          variant="outline"
          icon="plus"
          @click="addProvider"
        >
          {{ text.addProvider }}
        </v-button>
      </div>

      <div v-if="!sourceProviders.length" class="vk-ai-settings__sidebar-empty">
        {{ text.emptyProviders }}
      </div>

      <div v-else class="vk-ai-settings__provider-list" role="listbox" :aria-label="text.providers">
        <button
          v-for="provider in sourceProviders"
          :key="provider.id"
          type="button"
          role="option"
          class="vk-ai-settings__provider"
          :class="{
            'vk-ai-settings__provider--active': provider.id === resolvedActiveId,
            'vk-ai-settings__provider--disabled': !isAiProviderEnabled(provider),
          }"
          :aria-selected="provider.id === resolvedActiveId"
          :data-provider-id="provider.id"
          @click="selectProvider(provider.id)"
        >
          <span class="vk-ai-settings__provider-icon">
            <v-icon name="cpu" :size="14" />
          </span>
          <span class="vk-ai-settings__provider-meta">
            <span class="vk-ai-settings__provider-name">{{ provider.name }}</span>
            <span class="vk-ai-settings__provider-count">
              {{ enabledModelCount(provider) }}/{{ provider.models.length }} {{ text.modelCount }}
            </span>
          </span>
          <v-badge :tone="isAiProviderEnabled(provider) ? 'success' : 'default'">
            {{ isAiProviderEnabled(provider) ? text.enabled : text.disabled }}
          </v-badge>
        </button>
      </div>
    </aside>

    <div class="vk-ai-settings__detail">
      <v-empty-state
        v-if="!activeProvider"
        icon="settings"
        :title="sourceProviders.length ? text.selectProvider : text.emptyProviders"
      />

      <template v-else>
        <header class="vk-ai-settings__detail-head">
          <div class="vk-ai-settings__detail-title">
            <h3>{{ activeProvider.name }}</h3>
            <v-badge :tone="isAiProviderEnabled(activeProvider) ? 'success' : 'warning'">
              {{ isAiProviderEnabled(activeProvider) ? text.enabled : text.disabled }}
            </v-badge>
          </div>
          <div class="vk-ai-settings__detail-actions">
            <v-switch
              size="sm"
              :model-value="isAiProviderEnabled(activeProvider)"
              :disabled="readonly"
              :label="text.enableProvider"
              @update:model-value="toggleProvider(activeProvider, $event)"
            />
            <v-icon-button
              v-if="canRemoveProvider"
              icon="trash-2"
              :label="text.removeProvider"
              size="sm"
              variant="ghost"
              @click="removeProvider(activeProvider)"
            />
          </div>
        </header>

        <div class="vk-ai-settings__fields">
          <v-form-field :label="text.providerName" :for-id="fieldId('name')">
            <v-input
              :id="fieldId('name')"
              :model-value="activeProvider.name"
              :readonly="readonly"
              :disabled="readonly"
              @update:model-value="patchActiveProvider({ name: $event })"
            />
          </v-form-field>

          <v-form-field :label="text.baseUrl" :for-id="fieldId('base-url')">
            <v-input
              :id="fieldId('base-url')"
              :model-value="activeProvider.baseUrl ?? ''"
              :readonly="readonly"
              :disabled="readonly"
              prefix-icon="link-2"
              placeholder="https://api.example.com/v1"
              mono
              @update:model-value="patchActiveProvider({ baseUrl: $event })"
            />
          </v-form-field>

          <v-form-field v-if="showApiKey" :label="text.apiKey" :for-id="fieldId('api-key')">
            <v-input
              :id="fieldId('api-key')"
              type="password"
              :model-value="activeProvider.apiKey ?? ''"
              :readonly="readonly"
              :disabled="readonly"
              prefix-icon="key-round"
              autocomplete="off"
              @update:model-value="patchActiveProvider({ apiKey: $event })"
            />
          </v-form-field>
        </div>

        <div v-if="$slots['provider-extra']" class="vk-ai-settings__extra">
          <slot name="provider-extra" :provider="activeProvider" />
        </div>

        <section class="vk-ai-settings__models">
          <div class="vk-ai-settings__models-head">
            <div class="vk-ai-settings__models-title">
              <v-icon name="sparkles" :size="14" />
              <span>{{ text.models }}</span>
            </div>
            <v-button
              v-if="canAddModel && !addingModel"
              size="sm"
              variant="outline"
              icon="plus"
              @click="startAddModel"
            >
              {{ text.addModel }}
            </v-button>
          </div>

          <div v-if="addingModel" class="vk-ai-settings__draft">
            <v-form-field :label="text.modelId" :for-id="fieldId('draft-id')" :error="draftError">
              <v-input
                :id="fieldId('draft-id')"
                v-model="draftModelId"
                mono
                placeholder="gpt-4o-mini"
              />
            </v-form-field>
            <v-form-field :label="text.modelLabel" :for-id="fieldId('draft-label')">
              <v-input
                :id="fieldId('draft-label')"
                v-model="draftModelLabel"
                placeholder="GPT-4o mini"
              />
            </v-form-field>
            <v-form-field :label="text.modelDescription" :for-id="fieldId('draft-desc')">
              <v-input :id="fieldId('draft-desc')" v-model="draftModelDescription" />
            </v-form-field>
            <div class="vk-ai-settings__draft-actions">
              <v-button size="sm" variant="primary" @click="confirmAddModel">
                {{ text.confirmAddModel }}
              </v-button>
              <v-button size="sm" variant="ghost" @click="resetDraft">
                {{ text.cancelAddModel }}
              </v-button>
            </div>
          </div>

          <div
            v-if="!activeProvider.models.length && !addingModel"
            class="vk-ai-settings__models-empty"
          >
            {{ text.emptyModels }}
          </div>

          <ul v-else-if="activeProvider.models.length" class="vk-ai-settings__model-list">
            <li
              v-for="model in activeProvider.models"
              :key="model.id"
              class="vk-ai-settings__model"
              :class="{ 'vk-ai-settings__model--disabled': !isAiManagedModelEnabled(model) }"
              :data-model-id="model.id"
            >
              <div class="vk-ai-settings__model-main">
                <div class="vk-ai-settings__model-title">
                  <span>{{ model.label }}</span>
                  <span class="vk-ai-settings__model-id">{{ model.id }}</span>
                </div>
                <p v-if="model.description" class="vk-ai-settings__model-desc">
                  {{ model.description }}
                </p>
                <div v-if="model.tags?.length" class="vk-ai-settings__model-tags">
                  <v-tag v-for="tag in model.tags" :key="tag">{{ tag }}</v-tag>
                </div>
              </div>
              <div class="vk-ai-settings__model-actions">
                <v-switch
                  size="sm"
                  :model-value="isAiManagedModelEnabled(model)"
                  :disabled="readonly"
                  :label="text.enableModel"
                  @update:model-value="toggleModel(model, $event)"
                />
                <v-icon-button
                  v-if="canRemoveModel"
                  icon="trash-2"
                  :label="text.removeModel"
                  size="sm"
                  @click="removeModel(model)"
                />
              </div>
            </li>
          </ul>
        </section>
      </template>
    </div>
  </section>
</template>
