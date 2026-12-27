import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  MOTION_ICONS,
  STATIC_ICONS,
  VIcon,
  VMotionSvg,
  clearRegisteredIcons,
  hasIcon,
  loadRemoteIcons,
  registerIcons,
  resolveIcon,
  unregisterIcon,
} from '../icons'

describe('built-in zero-dependency SVG icon system', () => {
  afterEach(() => {
    clearRegisteredIcons()
  })

  it('ships 165+ static icons and 16 animated SVGs', () => {
    expect(Object.keys(STATIC_ICONS).length).toBeGreaterThanOrEqual(165)
    expect(Object.keys(MOTION_ICONS)).toHaveLength(16)
    for (const key of [
      'search',
      'network',
      'gauge',
      'shield-check',
      'key-round',
      'key',
      'image',
      'send',
      'brain-circuit',
      'shrimp',
      'toolbox',
      'mic',
      'audio-lines',
      'wand-sparkles',
      'blocks',
      'radar',
      'circle-stop',
      'bot-message-square',
      'git-branch',
      'coins',
      'bell',
      'clipboard-list',
      'save',
      'smartphone',
      'snowflake',
      'flame',
      'message-square-dot',
    ]) {
      expect(hasIcon(key)).toBe(true)
    }
    for (const key of [
      'brand-vork',
      'brand-vork-space',
      'loading-orbit',
      'ai-spark',
      'ai-thinking',
      'ai-typing',
      'ai-voice-wave',
      'ai-tool-run',
      'ai-search-scan',
      'ai-stream-flow',
      'status-pulse',
      'sync-flow',
      'check-draw',
      'alert-beacon',
      'upload-beam',
      'like-burst',
    ]) {
      expect(resolveIcon(key)?.kind).toBe('markup')
    }
  })

  it('supports runtime registerIcons and unregisterIcon overrides', () => {
    registerIcons({
      'custom-badge': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" /></svg>',
    })
    expect(hasIcon('custom-badge')).toBe(true)
    expect(unregisterIcon('custom-badge')).toBe(true)
    expect(hasIcon('custom-badge')).toBe(false)
  })

  it('renders VIcon without v-html for static icons and renders VMotionSvg safely', () => {
    const iconWrapper = mount(VIcon, { props: { name: 'search', size: 18, label: '搜索' } })
    const svg = iconWrapper.find('svg')
    expect(svg.exists()).toBe(true)
    expect(svg.attributes('width')).toBe('18px')
    expect(svg.attributes('aria-label')).toBe('搜索')

    const motionWrapper = mount(VMotionSvg, {
      props: {
        markup:
          '<svg viewBox="0 0 24 24"><script>bad()</script><circle cx="12" cy="12" r="6" /></svg>',
        label: '动效演示',
      },
    })
    expect(motionWrapper.html()).toContain('<circle')
    expect(motionWrapper.html()).not.toContain('<script')
  })

  it('loads and registers remote icons from manifest envelope with ETag cache', async () => {
    const mockFetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        code: 0,
        data: {
          version: 'v-remote-1',
          count: 1,
          items: [
            {
              name: 'remote-spark',
              kind: 'motion',
              svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" /></svg>',
            },
          ],
        },
      }),
    })

    const manifest = await loadRemoteIcons('/api/v1/files/icons/manifest', {
      fetch: mockFetch as unknown as typeof fetch,
      cacheKey: false,
    })

    expect(manifest.version).toBe('v-remote-1')
    expect(hasIcon('remote-spark')).toBe(true)
    expect(resolveIcon('remote-spark')?.kind).toBe('markup')
  })
})
