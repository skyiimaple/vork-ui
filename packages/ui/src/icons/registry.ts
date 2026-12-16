import { MOTION_ICONS, type MotionIconName } from './motion'
import { STATIC_ICONS, type StaticIconName, type SvgNode } from './static'

export type IconName = StaticIconName | MotionIconName | (string & {})

export type RegisteredIconEntry =
  { kind: 'nodes'; nodes: readonly SvgNode[] } | { kind: 'markup'; markup: string }

export type ResolvedIcon =
  { kind: 'nodes'; nodes: readonly SvgNode[] } | { kind: 'markup'; markup: string }

const ICON_ALIASES: Readonly<Record<string, StaticIconName>> = {
  'alert-triangle': 'triangle-alert',
  'arrow-up-circle': 'circle-arrow-up',
  'bar-chart-3': 'chart-column',
  'code-2': 'code-xml',
  'globe-2': 'earth',
  key: 'key-round',
  sliders: 'sliders-vertical',
}

const customRegistry = new Map<string, RegisteredIconEntry>()

export function registerIcons(entries: Record<string, string | readonly SvgNode[]>) {
  for (const [name, value] of Object.entries(entries)) {
    const key = name.trim()
    if (!key) continue
    if (typeof value === 'string') {
      customRegistry.set(key, { kind: 'markup', markup: value })
    } else {
      customRegistry.set(key, { kind: 'nodes', nodes: value })
    }
  }
}

export function unregisterIcon(name: string): boolean {
  return customRegistry.delete(name.trim())
}

export function clearRegisteredIcons() {
  customRegistry.clear()
}

export function resolveIcon(name: string): ResolvedIcon | null {
  const key = name.trim()
  if (!key) return null

  const registered = customRegistry.get(key)
  if (registered) return registered

  if (Object.prototype.hasOwnProperty.call(MOTION_ICONS, key)) {
    return {
      kind: 'markup',
      markup: MOTION_ICONS[key as MotionIconName],
    }
  }

  const canonical = (ICON_ALIASES[key] ?? key) as StaticIconName
  if (Object.prototype.hasOwnProperty.call(STATIC_ICONS, canonical)) {
    return {
      kind: 'nodes',
      nodes: STATIC_ICONS[canonical],
    }
  }

  return null
}

export function hasIcon(name: string): boolean {
  return resolveIcon(name) !== null
}
