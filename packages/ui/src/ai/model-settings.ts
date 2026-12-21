import type { VAiModelOption } from './VAiModelPicker.vue'

export interface VAiManagedModel {
  id: string
  label: string
  enabled?: boolean
  description?: string
  tags?: readonly string[]
}

export interface VAiProviderConfig {
  id: string
  name: string
  baseUrl?: string
  apiKey?: string
  enabled?: boolean
  models: VAiManagedModel[]
}

export interface VAiModelSettingsLabels {
  providers?: string
  addProvider?: string
  removeProvider?: string
  enableProvider?: string
  providerName?: string
  baseUrl?: string
  apiKey?: string
  models?: string
  addModel?: string
  removeModel?: string
  enableModel?: string
  modelId?: string
  modelLabel?: string
  modelDescription?: string
  confirmAddModel?: string
  cancelAddModel?: string
  emptyProviders?: string
  emptyModels?: string
  selectProvider?: string
  newProviderName?: string
  enabled?: string
  disabled?: string
  modelCount?: string
  duplicateModelId?: string
  requiredModelId?: string
}

export const DEFAULT_AI_MODEL_SETTINGS_LABELS: Required<VAiModelSettingsLabels> = {
  providers: '供应商',
  addProvider: '新增供应商',
  removeProvider: '删除供应商',
  enableProvider: '启用供应商',
  providerName: '显示名称',
  baseUrl: 'Base URL',
  apiKey: 'API Key',
  models: '模型',
  addModel: '新增模型',
  removeModel: '删除模型',
  enableModel: '启用模型',
  modelId: '模型 ID',
  modelLabel: '显示名称',
  modelDescription: '描述（可选）',
  confirmAddModel: '添加',
  cancelAddModel: '取消',
  emptyProviders: '暂无供应商，请先新增一个接口配置。',
  emptyModels: '当前供应商还没有模型。',
  selectProvider: '请选择左侧供应商以编辑接口与模型。',
  newProviderName: '新供应商',
  enabled: '已启用',
  disabled: '已停用',
  modelCount: '个模型',
  duplicateModelId: '该模型 ID 已存在',
  requiredModelId: '请填写模型 ID',
}

export function isAiProviderEnabled(provider: Pick<VAiProviderConfig, 'enabled'>): boolean {
  return provider.enabled !== false
}

export function isAiManagedModelEnabled(model: Pick<VAiManagedModel, 'enabled'>): boolean {
  return model.enabled !== false
}

export function createAiModelOptionId(providerId: string, modelId: string): string {
  return `${providerId}:${modelId}`
}

export function parseAiModelOptionId(
  optionId: string,
): { providerId: string; modelId: string } | null {
  const index = optionId.indexOf(':')
  if (index <= 0 || index >= optionId.length - 1) return null
  return {
    providerId: optionId.slice(0, index),
    modelId: optionId.slice(index + 1),
  }
}

export function cloneAiProviderConfigs(
  providers: readonly VAiProviderConfig[],
): VAiProviderConfig[] {
  return providers.map((provider) => ({
    ...provider,
    models: provider.models.map((model) => ({
      ...model,
      tags: model.tags ? [...model.tags] : undefined,
    })),
  }))
}

export function toAiModelPickerOptions(providers: readonly VAiProviderConfig[]): VAiModelOption[] {
  const options: VAiModelOption[] = []
  for (const provider of providers) {
    if (!isAiProviderEnabled(provider)) continue
    for (const model of provider.models) {
      if (!isAiManagedModelEnabled(model)) continue
      options.push({
        id: createAiModelOptionId(provider.id, model.id),
        label: model.label,
        provider: provider.name,
        description: model.description,
        tags: model.tags,
      })
    }
  }
  return options
}

export function createAiProviderId(existingIds: readonly string[] = []): string {
  return createUniqueId('provider', existingIds)
}

export function createAiManagedModelId(
  existingIds: readonly string[] = [],
  prefix = 'model',
): string {
  return createUniqueId(prefix, existingIds)
}

function createUniqueId(prefix: string, existingIds: readonly string[]): string {
  const used = new Set(existingIds)
  let index = used.size + 1
  let candidate = `${prefix}-${index}`
  while (used.has(candidate)) {
    index += 1
    candidate = `${prefix}-${index}`
  }
  return candidate
}
