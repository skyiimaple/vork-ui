import './tokens/theme.css'
import './styles/components.css'
import './styles/advanced.css'
import './styles/ai.css'

export {
  resolveThemeValue,
  useTheme,
  type ResolvedTheme,
  type ThemePreference,
} from './composables/use-theme'
export {
  useToast,
  type ToastItem,
  type ToastOptions,
  type ToastTone,
} from './composables/use-toast'
export {
  useMessage,
  type MessageItem,
  type MessageOffset,
  type MessageOptions,
  type MessagePlacement,
  type MessageTone,
} from './composables/use-message'
export { useConfirm, type ConfirmOptions, type PendingConfirm } from './composables/use-confirm'
export {
  parseSseLines,
  useAiStream,
  type AiStreamChunk,
  type AiStreamProducer,
  type AiStreamStartContext,
  type AiStreamStatus,
  type AiStreamUsage,
  type UseAiStreamOptions,
} from './composables/use-ai-stream'
export {
  useVirtualList,
  type UseVirtualListOptions,
  type UseVirtualListReturn,
  type VirtualListItem,
  type VirtualScrollAlign,
} from './composables/use-virtual-list'

export * from './icons/index'
export * from './ai/index'

export { default as VAppShell } from './layout/VAppShell.vue'
export type { CollapseMode, VAppShellProps } from './layout/VAppShell.vue'
export { default as VSidebar } from './layout/VSidebar.vue'
export type { VSidebarProps } from './layout/VSidebar.vue'
export { default as VTopbar } from './layout/VTopbar.vue'
export type { VTopbarProps } from './layout/VTopbar.vue'

export { default as VThemeToggle } from './components/VThemeToggle.vue'
export type { VThemeToggleProps } from './components/VThemeToggle.vue'
export { default as VButton } from './components/VButton.vue'
export type { ButtonSize, ButtonVariant, VButtonProps } from './components/VButton.vue'
export { default as VIconButton } from './components/VIconButton.vue'
export type { VIconButtonProps } from './components/VIconButton.vue'
export { default as VInput } from './components/VInput.vue'
export type { InputSize, VInputProps } from './components/VInput.vue'
export { default as VTextarea } from './components/VTextarea.vue'
export type { VTextareaProps } from './components/VTextarea.vue'
export { default as VSelect } from './components/VSelect.vue'
export type { SelectValue, VSelectOption, VSelectProps } from './components/VSelect.vue'
export { default as VDatePicker } from './components/VDatePicker.vue'
export type { DatePickerMode, VDatePickerProps } from './components/VDatePicker.vue'
export { default as VCheckbox } from './components/VCheckbox.vue'
export type { VCheckboxProps } from './components/VCheckbox.vue'
export { default as VSwitch } from './components/VSwitch.vue'
export type { VSwitchProps } from './components/VSwitch.vue'
export { default as VFormField } from './components/VFormField.vue'
export type { VFormFieldProps } from './components/VFormField.vue'

export { default as VSegmented } from './components/VSegmented.vue'
export type { SegmentedValue, VSegmentedOption, VSegmentedProps } from './components/VSegmented.vue'
export { default as VTabs } from './components/VTabs.vue'
export type { TabValue, VTabItem, VTabsProps } from './components/VTabs.vue'
export { default as VFilterPills } from './components/VFilterPills.vue'
export type {
  FilterValue,
  VFilterPillOption,
  VFilterPillsProps,
} from './components/VFilterPills.vue'
export { default as VCollapsible } from './components/VCollapsible.vue'
export type { VCollapsibleProps } from './components/VCollapsible.vue'
export { default as VPagination } from './components/VPagination.vue'
export type { VPaginationProps } from './components/VPagination.vue'
export { default as VFileDropzone } from './components/VFileDropzone.vue'
export type { VFileDropzoneProps } from './components/VFileDropzone.vue'

export { default as VCard } from './components/VCard.vue'
export type { VCardProps } from './components/VCard.vue'
export { default as VBadge } from './components/VBadge.vue'
export type { BadgeTone, VBadgeProps } from './components/VBadge.vue'
export { default as VTag } from './components/VTag.vue'
export type { VTagProps } from './components/VTag.vue'
export { default as VStatCard } from './components/VStatCard.vue'
export type { VStatCardProps } from './components/VStatCard.vue'
export { default as VProgressBar } from './components/VProgressBar.vue'
export type { VProgressBarProps } from './components/VProgressBar.vue'
export { default as VDataTable } from './components/VDataTable.vue'
export type {
  RowKeyValue,
  RowRecord,
  SortOrder,
  TableDensity,
  VDataTableProps,
  VTableColumn,
  VTableColumnSetting,
} from './components/VDataTable.vue'
export { default as VVirtualList } from './components/VVirtualList.vue'
export type { VVirtualListProps } from './components/VVirtualList.vue'
export { default as VLikeButton } from './components/VLikeButton.vue'
export type {
  LikeButtonSize,
  LikeButtonVariant,
  LikeIconType,
  VLikeButtonProps,
} from './components/VLikeButton.vue'
export { default as VCommentSection } from './components/VCommentSection.vue'
export type {
  CommentSort,
  VCommentItem,
  VCommentSectionProps,
  VCommentSubmitPayload,
} from './components/VCommentSection.vue'
export { default as VArticleNav } from './components/VArticleNav.vue'
export type { VArticleNavItem, VArticleNavProps } from './components/VArticleNav.vue'
export { default as VCodeBlock } from './components/VCodeBlock.vue'
export type { VCodeBlockProps } from './components/VCodeBlock.vue'
export { default as VEmptyState } from './components/VEmptyState.vue'
export type { VEmptyStateProps } from './components/VEmptyState.vue'
export { default as VSkeleton } from './components/VSkeleton.vue'
export type { VSkeletonProps } from './components/VSkeleton.vue'
export { default as VTree } from './components/VTree.vue'
export type { TreeNodeId, VTreeNode, VTreeProps } from './components/VTree.vue'
export { default as VTextClamp } from './components/VTextClamp.vue'
export type { VTextClampProps } from './components/VTextClamp.vue'

export { default as VModal } from './components/VModal.vue'
export type { VModalProps } from './components/VModal.vue'
export { default as VConfirmDialog } from './components/VConfirmDialog.vue'
export type { VConfirmDialogProps } from './components/VConfirmDialog.vue'
export { default as VDrawer } from './components/VDrawer.vue'
export type { VDrawerProps } from './components/VDrawer.vue'
export { default as VPopover } from './components/VPopover.vue'
export type { VPopoverProps } from './components/VPopover.vue'
export { default as VDropdown } from './components/VDropdown.vue'
export type { VDropdownItem, VDropdownProps } from './components/VDropdown.vue'
export { default as VCommandPalette } from './components/VCommandPalette.vue'
export type { VCommandItem, VCommandPaletteProps } from './components/VCommandPalette.vue'
export { default as VTooltip } from './components/VTooltip.vue'
export type { VTooltipProps } from './components/VTooltip.vue'
export { default as VToastHost } from './components/VToastHost.vue'
export type { VToastHostProps } from './components/VToastHost.vue'
export { default as VMessageHost } from './components/VMessageHost.vue'
export type { VMessageHostProps } from './components/VMessageHost.vue'

export { default as VAvatar } from './components/VAvatar.vue'
export type { AvatarShape, AvatarSize, AvatarStatus, VAvatarProps } from './components/VAvatar.vue'
export { default as VAvatarGroup } from './components/VAvatarGroup.vue'
export type { VAvatarGroupProps, VAvatarItem } from './components/VAvatarGroup.vue'
export { default as VBreadcrumb } from './components/VBreadcrumb.vue'
export type { VBreadcrumbItem, VBreadcrumbProps } from './components/VBreadcrumb.vue'
export { default as VContextMenu } from './components/VContextMenu.vue'
export type { VContextMenuItem, VContextMenuProps } from './components/VContextMenu.vue'
