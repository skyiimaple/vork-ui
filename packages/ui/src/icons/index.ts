export { default as VIcon } from './VIcon.vue'
export { default as VMotionSvg } from './VMotionSvg.vue'
export type { VMotionSvgProps } from './VMotionSvg.vue'
export { MOTION_ICONS, type MotionIconName } from './motion'
export { STATIC_ICONS, type StaticIconName, type SvgNode } from './static'
export {
  clearRegisteredIcons,
  hasIcon,
  registerIcons,
  resolveIcon,
  unregisterIcon,
  type IconName,
  type RegisteredIconEntry,
  type ResolvedIcon,
} from './registry'
export {
  loadRemoteIcons,
  type LoadRemoteIconsOptions,
  type RemoteIconItem,
  type RemoteIconKind,
  type RemoteIconManifest,
} from './remote'
export { sanitizeSvgMarkup, type SanitizeSvgOptions } from './svg-sanitizer'
