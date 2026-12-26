import {
  computed,
  onUnmounted,
  ref,
  toValue,
  watch,
  type ComputedRef,
  type MaybeRefOrGetter,
  type Ref,
} from 'vue'

export type VirtualScrollAlign = 'auto' | 'start' | 'center' | 'end'

export interface UseVirtualListOptions<T> {
  items: MaybeRefOrGetter<readonly T[]>
  containerRef: Ref<HTMLElement | null>
  itemHeight: MaybeRefOrGetter<number>
  overscan?: MaybeRefOrGetter<number>
  enabled?: MaybeRefOrGetter<boolean>
  dynamic?: MaybeRefOrGetter<boolean>
  getItemKey?: (item: T, index: number) => string | number
}

export interface VirtualListItem<T> {
  item: T
  index: number
  key: string | number
  offsetTop: number
  size: number
}

export interface UseVirtualListReturn<T> {
  visibleItems: ComputedRef<VirtualListItem<T>[]>
  startIndex: ComputedRef<number>
  endIndex: ComputedRef<number>
  topPadding: ComputedRef<number>
  bottomPadding: ComputedRef<number>
  totalHeight: ComputedRef<number>
  scrollTop: Ref<number>
  containerHeight: Ref<number>
  measureItem: (index: number, el: Element | null) => void
  invalidateHeights: () => void
  scrollToIndex: (
    index: number,
    options?: { align?: VirtualScrollAlign; behavior?: ScrollBehavior },
  ) => void
  scrollToOffset: (offset: number, behavior?: ScrollBehavior) => void
}

function parsePixelValue(raw: string): number {
  if (!raw) return 0
  const trimmed = raw.trim()
  if (trimmed.endsWith('px')) {
    const num = Number.parseFloat(trimmed)
    return Number.isFinite(num) && num > 0 ? num : 0
  }
  const num = Number.parseFloat(trimmed)
  return Number.isFinite(num) && num > 0 ? num : 0
}

function readContainerHeight(el: HTMLElement | null): number {
  if (!el) return 400
  if (el.clientHeight > 0) return el.clientHeight
  const fromStyle = parsePixelValue(el.style.maxHeight) || parsePixelValue(el.style.height)
  return fromStyle > 0 ? fromStyle : 400
}

function findOffsetIndex(offsets: readonly number[], scrollTop: number): number {
  const maxIdx = offsets.length - 2
  if (maxIdx <= 0) return 0
  let low = 0
  let high = maxIdx
  while (low < high) {
    const mid = (low + high + 1) >> 1
    if (offsets[mid]! <= scrollTop) {
      low = mid
    } else {
      high = mid - 1
    }
  }
  return low
}

export function useVirtualList<T>(options: UseVirtualListOptions<T>): UseVirtualListReturn<T> {
  const scrollTop = ref(0)
  const containerHeight = ref(400)
  const measureVersion = ref(0)
  const measuredHeights = new Map<string | number, number>()

  let boundEl: HTMLElement | null = null
  let resizeObserver: ResizeObserver | null = null
  let rafId: number | null = null

  const resolveKey = (item: T, index: number): string | number => {
    if (options.getItemKey) return options.getItemKey(item, index)
    return index
  }

  const normalizedItemHeight = computed(() => {
    const raw = toValue(options.itemHeight)
    return Number.isFinite(raw) && raw > 0 ? raw : 40
  })

  const normalizedOverscan = computed(() => {
    const raw = toValue(options.overscan ?? 6)
    return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 6
  })

  const isEnabled = computed(() => Boolean(toValue(options.enabled ?? true)))
  const isDynamic = computed(() => Boolean(toValue(options.dynamic ?? false)))

  const dynamicOffsets = computed(() => {
    void measureVersion.value
    const list = toValue(options.items)
    const fallback = normalizedItemHeight.value
    if (!isEnabled.value || !isDynamic.value) return [] as number[]

    const offsets = new Array<number>(list.length + 1)
    offsets[0] = 0
    for (let i = 0; i < list.length; i++) {
      const key = resolveKey(list[i]!, i)
      const size = measuredHeights.get(key) ?? fallback
      offsets[i + 1] = offsets[i]! + size
    }
    return offsets
  })

  const totalHeight = computed(() => {
    const list = toValue(options.items)
    if (!isEnabled.value || list.length === 0) return 0
    if (isDynamic.value) {
      const offsets = dynamicOffsets.value
      return offsets[offsets.length - 1] ?? 0
    }
    return list.length * normalizedItemHeight.value
  })

  const range = computed(() => {
    const list = toValue(options.items)
    const count = list.length
    if (count === 0) {
      return { start: 0, end: 0, top: 0, bottom: 0 }
    }
    if (!isEnabled.value) {
      return { start: 0, end: count, top: 0, bottom: 0 }
    }

    const viewHeight = Math.max(1, containerHeight.value)
    const overscan = normalizedOverscan.value
    const currentScroll = Math.max(0, scrollTop.value)

    if (isDynamic.value) {
      const offsets = dynamicOffsets.value
      const total = offsets[count] ?? 0
      const rawStart = findOffsetIndex(offsets, currentScroll)
      const viewBottom = currentScroll + viewHeight
      let rawEnd = rawStart
      while (rawEnd < count && offsets[rawEnd]! < viewBottom) {
        rawEnd++
      }
      if (rawEnd <= rawStart) rawEnd = Math.min(count, rawStart + 1)

      const start = Math.max(0, rawStart - overscan)
      const end = Math.min(count, rawEnd + overscan)
      const top = offsets[start] ?? 0
      const bottom = Math.max(0, total - (offsets[end] ?? total))
      return { start, end, top, bottom }
    }

    const size = normalizedItemHeight.value
    const total = count * size
    const rawStart = Math.floor(currentScroll / size)
    const rawEnd = Math.ceil((currentScroll + viewHeight) / size)
    const start = Math.max(0, Math.min(count - 1, rawStart - overscan))
    const end = Math.min(count, Math.max(start + 1, rawEnd + overscan))
    const top = start * size
    const bottom = Math.max(0, total - end * size)
    return { start, end, top, bottom }
  })

  const startIndex = computed(() => range.value.start)
  const endIndex = computed(() => range.value.end)
  const topPadding = computed(() => range.value.top)
  const bottomPadding = computed(() => range.value.bottom)

  const visibleItems = computed<VirtualListItem<T>[]>(() => {
    const list = toValue(options.items)
    const { start, end } = range.value
    const result: VirtualListItem<T>[] = []
    if (start >= end) return result

    const fallback = normalizedItemHeight.value
    const offsets = isEnabled.value && isDynamic.value ? dynamicOffsets.value : null

    for (let i = start; i < end; i++) {
      const item = list[i]!
      const key = resolveKey(item, i)
      const offsetTop = offsets ? offsets[i]! : i * fallback
      const size = offsets ? offsets[i + 1]! - offsetTop : fallback
      result.push({ item, index: i, key, offsetTop, size })
    }
    return result
  })

  function syncScrollTop() {
    if (!boundEl) return
    scrollTop.value = boundEl.scrollTop
  }

  function handleScroll() {
    if (typeof window === 'undefined') {
      syncScrollTop()
      return
    }
    if (rafId !== null) return
    rafId = window.requestAnimationFrame(() => {
      rafId = null
      syncScrollTop()
    })
  }

  function unbindContainer() {
    if (boundEl) {
      boundEl.removeEventListener('scroll', handleScroll)
      boundEl = null
    }
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
    if (rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  function bindContainer(el: HTMLElement | null) {
    unbindContainer()
    if (!el || !isEnabled.value) {
      if (el) containerHeight.value = readContainerHeight(el)
      return
    }
    boundEl = el
    containerHeight.value = readContainerHeight(el)
    scrollTop.value = el.scrollTop
    el.addEventListener('scroll', handleScroll, { passive: true })

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!boundEl) return
        const nextHeight = readContainerHeight(boundEl)
        if (nextHeight !== containerHeight.value) {
          containerHeight.value = nextHeight
        }
      })
      resizeObserver.observe(el)
    }
  }

  function measureItem(index: number, el: Element | null) {
    if (!el || !isEnabled.value || !isDynamic.value) return
    const list = toValue(options.items)
    if (index < 0 || index >= list.length) return

    const htmlEl = el as HTMLElement
    const measured = htmlEl.getBoundingClientRect().height || htmlEl.offsetHeight
    if (!Number.isFinite(measured) || measured <= 0) return

    const key = resolveKey(list[index]!, index)
    const fallback = normalizedItemHeight.value
    const prevSize = measuredHeights.get(key) ?? fallback
    const delta = measured - prevSize
    if (Math.abs(delta) < 0.5) return

    const prevOffset = dynamicOffsets.value[index] ?? index * fallback
    measuredHeights.set(key, measured)
    measureVersion.value++

    if (boundEl && prevOffset < scrollTop.value) {
      const nextScroll = Math.max(0, scrollTop.value + delta)
      scrollTop.value = nextScroll
      boundEl.scrollTop = nextScroll
    }
  }

  function invalidateHeights() {
    measuredHeights.clear()
    measureVersion.value++
  }

  function scrollToOffset(offset: number, behavior: ScrollBehavior = 'auto') {
    const maxScroll = Math.max(0, totalHeight.value - containerHeight.value)
    const clamped = Math.min(Math.max(0, offset), maxScroll)
    scrollTop.value = clamped
    const el = options.containerRef.value
    if (!el) return
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({ top: clamped, behavior })
      if (behavior === 'auto') el.scrollTop = clamped
    } else {
      el.scrollTop = clamped
    }
  }

  function scrollToIndex(
    index: number,
    scrollOptions: { align?: VirtualScrollAlign; behavior?: ScrollBehavior } = {},
  ) {
    const list = toValue(options.items)
    if (list.length === 0) return
    const clampedIndex = Math.min(Math.max(0, index), list.length - 1)
    const align = scrollOptions.align ?? 'auto'
    const behavior = scrollOptions.behavior ?? 'auto'

    const size = normalizedItemHeight.value
    const itemTop = isDynamic.value
      ? (dynamicOffsets.value[clampedIndex] ?? clampedIndex * size)
      : clampedIndex * size
    const itemSize = isDynamic.value
      ? (dynamicOffsets.value[clampedIndex + 1] ?? itemTop + size) - itemTop
      : size
    const itemBottom = itemTop + itemSize
    const viewTop = scrollTop.value
    const viewHeight = Math.max(1, containerHeight.value)
    const viewBottom = viewTop + viewHeight

    let targetOffset = viewTop
    if (align === 'start') {
      targetOffset = itemTop
    } else if (align === 'center') {
      targetOffset = itemTop - (viewHeight - itemSize) / 2
    } else if (align === 'end') {
      targetOffset = itemBottom - viewHeight
    } else if (itemTop < viewTop) {
      targetOffset = itemTop
    } else if (itemBottom > viewBottom) {
      targetOffset = itemBottom - viewHeight
    } else {
      return
    }

    scrollToOffset(targetOffset, behavior)
  }

  watch(
    () => [options.containerRef.value, isEnabled.value] as const,
    ([el]) => {
      bindContainer(el)
    },
    { immediate: true, flush: 'post' },
  )

  watch(totalHeight, (nextTotal) => {
    if (!isEnabled.value) return
    const maxScroll = Math.max(0, nextTotal - containerHeight.value)
    if (scrollTop.value > maxScroll) {
      scrollTop.value = maxScroll
      if (boundEl) boundEl.scrollTop = maxScroll
    }
  })

  onUnmounted(() => {
    unbindContainer()
  })

  return {
    visibleItems,
    startIndex,
    endIndex,
    topPadding,
    bottomPadding,
    totalHeight,
    scrollTop,
    containerHeight,
    measureItem,
    invalidateHeights,
    scrollToIndex,
    scrollToOffset,
  }
}
