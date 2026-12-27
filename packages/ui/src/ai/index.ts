export { default as VAiBubble } from './VAiBubble.vue'
export type {
  AiBubbleAlign,
  AiBubbleStatus,
  AiBubbleVariant,
  AiMessageRole,
  VAiBubbleProps,
} from './VAiBubble.vue'

export { default as VAiMessageList } from './VAiMessageList.vue'
export type { VAiMessageListProps } from './VAiMessageList.vue'

export { default as VAiThinking } from './VAiThinking.vue'
export type { AiThinkingStatus, VAiThinkingProps } from './VAiThinking.vue'

export { default as VAiToolCall } from './VAiToolCall.vue'
export type { AiToolCallStatus, VAiToolCallProps } from './VAiToolCall.vue'

export { default as VAiSources } from './VAiSources.vue'
export type { VAiSourceItem, VAiSourcesProps } from './VAiSources.vue'

export { default as VAiApprovalCard } from './VAiApprovalCard.vue'
export type {
  AiApprovalRisk,
  AiApprovalStatus,
  VAiApprovalCardProps,
  VAiApprovalDetail,
} from './VAiApprovalCard.vue'

export { default as VAiComposer } from './VAiComposer.vue'
export type { VAiAttachment, VAiComposerProps } from './VAiComposer.vue'

export { default as VAiPrompts } from './VAiPrompts.vue'
export type { VAiPromptItem, VAiPromptsProps } from './VAiPrompts.vue'

export { default as VAiConversations } from './VAiConversations.vue'
export type { VAiConversationItem, VAiConversationsProps } from './VAiConversations.vue'

export { default as VAiModelPicker } from './VAiModelPicker.vue'
export type {
  AiModelPickerVariant,
  VAiModelOption,
  VAiModelPickerProps,
} from './VAiModelPicker.vue'

export { default as VAiModelSettings } from './VAiModelSettings.vue'
export type { VAiModelSettingsProps } from './VAiModelSettings.vue'
export {
  DEFAULT_AI_MODEL_SETTINGS_LABELS,
  cloneAiProviderConfigs,
  createAiManagedModelId,
  createAiModelOptionId,
  createAiProviderId,
  isAiManagedModelEnabled,
  isAiProviderEnabled,
  parseAiModelOptionId,
  toAiModelPickerOptions,
} from './model-settings'
export type { VAiManagedModel, VAiModelSettingsLabels, VAiProviderConfig } from './model-settings'

export { default as VAiActionBar } from './VAiActionBar.vue'
export type { AiFeedbackValue, VAiActionBarProps } from './VAiActionBar.vue'
