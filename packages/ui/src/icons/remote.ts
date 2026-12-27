import { registerIcons } from './registry'

export type RemoteIconKind = 'static' | 'motion'

export interface RemoteIconItem {
  id?: number
  name: string
  kind: RemoteIconKind
  svg: string
  checksum?: string
  updatedAt?: string | null
}

export interface RemoteIconManifest {
  version: string
  count: number
  items: RemoteIconItem[]
}

export interface LoadRemoteIconsOptions {
  /** Custom fetch implementation (useful for SSR or unit tests) */
  fetch?: typeof globalThis.fetch
  /** Optional request headers (e.g. Authorization for private endpoints) */
  headers?: Record<string, string>
  /** Cache key in localStorage; set to false to disable browser caching */
  cacheKey?: string | false
  /** Only register icons matching this kind */
  kind?: RemoteIconKind
}

const DEFAULT_CACHE_KEY = 'vork-ui:remote-icons:v1'

interface CachedManifest {
  endpoint: string
  manifest: RemoteIconManifest
}

function unwrapManifest(payload: unknown): RemoteIconManifest {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    const inner = (payload as { data?: unknown }).data
    if (inner && typeof inner === 'object' && 'items' in inner) {
      return inner as RemoteIconManifest
    }
  }
  if (payload && typeof payload === 'object' && 'items' in payload) {
    return payload as RemoteIconManifest
  }
  return { version: 'empty', count: 0, items: [] }
}

function readCache(cacheKey: string, endpoint: string): RemoteIconManifest | null {
  if (typeof window === 'undefined' || !window.localStorage) return null
  try {
    const raw = window.localStorage.getItem(cacheKey)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedManifest
    if (parsed?.endpoint !== endpoint || !Array.isArray(parsed?.manifest?.items)) return null
    return parsed.manifest
  } catch {
    return null
  }
}

function writeCache(cacheKey: string, endpoint: string, manifest: RemoteIconManifest) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const payload: CachedManifest = { endpoint, manifest }
    window.localStorage.setItem(cacheKey, JSON.stringify(payload))
  } catch {
    // ignore storage quota errors
  }
}

function applyManifest(manifest: RemoteIconManifest, kind?: RemoteIconKind) {
  const entries: Record<string, string> = {}
  for (const item of manifest.items) {
    if (!item?.name || typeof item.svg !== 'string') continue
    if (kind && item.kind !== kind) continue
    entries[item.name] = item.svg
  }
  registerIcons(entries)
}

/**
 * Fetches a remote SVG icon manifest (e.g. from vork-server `/api/v1/files/icons/manifest`)
 * and registers all returned icons into the vork-ui runtime icon registry.
 *
 * When `cacheKey` is enabled (default), cached icons are registered immediately before
 * the network request finishes and revalidated via `If-None-Match` ETag.
 */
export async function loadRemoteIcons(
  endpoint: string,
  options: LoadRemoteIconsOptions = {},
): Promise<RemoteIconManifest> {
  const cacheKey = options.cacheKey === false ? null : (options.cacheKey ?? DEFAULT_CACHE_KEY)
  const cached = cacheKey ? readCache(cacheKey, endpoint) : null

  if (cached) {
    applyManifest(cached, options.kind)
  }

  const fetchImpl = options.fetch ?? globalThis.fetch
  if (typeof fetchImpl !== 'function') {
    return cached ?? { version: 'empty', count: 0, items: [] }
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...options.headers,
  }
  if (cached?.version) {
    headers['If-None-Match'] = `"${cached.version}"`
  }

  const url = options.kind
    ? `${endpoint}${endpoint.includes('?') ? '&' : '?'}kind=${encodeURIComponent(options.kind)}`
    : endpoint

  const response = await fetchImpl(url, { headers })
  if (response.status === 304 && cached) {
    return cached
  }
  if (!response.ok) {
    if (cached) return cached
    throw new Error(`Failed to load remote icons (${response.status})`)
  }

  const manifest = unwrapManifest(await response.json())
  applyManifest(manifest, options.kind)
  if (cacheKey) {
    writeCache(cacheKey, endpoint, manifest)
  }
  return manifest
}
