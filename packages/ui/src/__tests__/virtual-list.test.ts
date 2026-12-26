import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { useVirtualList, VDataTable, VVirtualList } from '../index'

describe('useVirtualList composable', () => {
  it('slices fixed-height items, handles scrollToIndex, and clamps on data shrink', async () => {
    const items = ref(Array.from({ length: 100 }, (_, i) => ({ id: i, label: `row-${i}` })))
    const containerRef = ref<HTMLElement | null>(null)
    let api!: ReturnType<typeof useVirtualList<{ id: number; label: string }>>

    const Host = defineComponent({
      setup() {
        api = useVirtualList({
          items,
          containerRef,
          itemHeight: 40,
          overscan: 2,
          getItemKey: (item) => item.id,
        })
        return { containerRef }
      },
      template: '<div ref="containerRef" style="height: 200px; overflow-y: auto" />',
    })

    const wrapper = mount(Host)
    await nextTick()

    expect(api.totalHeight.value).toBe(4000)
    expect(api.startIndex.value).toBe(0)
    expect(api.endIndex.value).toBe(7) // 200/40 = 5 + 2 overscan
    expect(api.topPadding.value).toBe(0)
    expect(api.bottomPadding.value).toBe(4000 - 7 * 40)

    api.scrollToIndex(50, { align: 'start' })
    await nextTick()
    expect(api.scrollTop.value).toBe(2000)
    expect(api.startIndex.value).toBe(48)
    expect(api.endIndex.value).toBe(57)

    // Center alignment check
    api.scrollToIndex(20, { align: 'center' })
    await nextTick()
    expect(api.scrollTop.value).toBe(20 * 40 - (200 - 40) / 2)

    // Shrink data so scrollTop must clamp
    items.value = items.value.slice(0, 10)
    await nextTick()
    expect(api.totalHeight.value).toBe(400)
    expect(api.scrollTop.value).toBe(200)
    wrapper.unmount()
  })

  it('supports dynamic height measurement and invalidation', async () => {
    const items = ref(Array.from({ length: 20 }, (_, i) => ({ id: `k-${i}` })))
    const containerRef = ref<HTMLElement | null>(null)
    let api!: ReturnType<typeof useVirtualList<{ id: string }>>

    const Host = defineComponent({
      setup() {
        api = useVirtualList({
          items,
          containerRef,
          itemHeight: 40,
          overscan: 1,
          dynamic: true,
          getItemKey: (item) => item.id,
        })
        return { containerRef }
      },
      template: '<div ref="containerRef" style="height: 200px; overflow-y: auto" />',
    })

    const wrapper = mount(Host)
    await nextTick()
    expect(api.totalHeight.value).toBe(800)

    const mockEl = {
      getBoundingClientRect: () => ({ height: 100 }),
      offsetHeight: 100,
    } as unknown as Element

    api.measureItem(0, mockEl)
    await nextTick()
    expect(api.totalHeight.value).toBe(860) // +60px delta on row 0
    expect(api.visibleItems.value[1]?.offsetTop).toBe(100)

    api.invalidateHeights()
    await nextTick()
    expect(api.totalHeight.value).toBe(800)
    wrapper.unmount()
  })
})

describe('VVirtualList component', () => {
  it('renders only a visible window for 1000 items, scrolls via expose, and handles empty state', async () => {
    const items = Array.from({ length: 1000 }, (_, i) => ({ id: i, text: `item-${i}` }))
    const wrapper = mount(VVirtualList, {
      props: { items, height: '200px', itemHeight: 40, overscan: 2 },
      slots: {
        default: ({ item }: { item: unknown }) => (item as { id: number; text: string }).text,
      },
    })
    await nextTick()

    const rendered = wrapper.findAll('.vk-virtual-list__item')
    expect(rendered.length).toBeLessThan(20)
    expect(rendered[0]!.text()).toBe('item-0')

    wrapper.vm.scrollToIndex(500, { align: 'start' })
    await nextTick()
    expect(wrapper.find('.vk-virtual-list__item').text()).toBe('item-498')

    await wrapper.setProps({ items: [] })
    await nextTick()
    expect(wrapper.find('.vk-empty').exists()).toBe(true)
    wrapper.unmount()
  })
})

describe('VDataTable virtual scrolling', () => {
  it('renders only visible slice + spacers, preserves full select-all, and supports scrollToIndex', async () => {
    const selectedKeys = ref<Array<string | number>>([])
    const columns = [
      { key: 'name', label: '名称' },
      { key: 'score', label: '分数' },
    ]
    const rows = Array.from({ length: 500 }, (_, i) => ({
      id: i + 1,
      name: `节点-${i + 1}`,
      score: i,
    }))

    const wrapper = mount(VDataTable, {
      props: {
        columns,
        rows,
        virtual: true,
        maxHeight: '200px',
        rowHeight: 40,
        overscan: 2,
        selectable: true,
        selectedKeys: selectedKeys.value,
        'onUpdate:selectedKeys': (val: Array<string | number>) => {
          selectedKeys.value = val
        },
      },
    })
    await nextTick()

    const dataRows = wrapper.findAll('tbody tr:not(.vk-table__row--spacer)')
    expect(dataRows.length).toBeLessThan(20)
    expect(wrapper.findAll('tbody tr.vk-table__row--spacer')).toHaveLength(1) // bottom spacer only at top

    // Jump to middle -> both top & bottom spacers exist
    wrapper.vm.scrollToIndex(250, { align: 'start' })
    await nextTick()
    expect(wrapper.findAll('tbody tr.vk-table__row--spacer')).toHaveLength(2)
    expect(wrapper.text()).toContain('节点-251')

    // Select-all still selects all 500 rows, not just the visible slice
    await wrapper.find('thead input[type="checkbox"]').setValue(true)
    expect(selectedKeys.value).toHaveLength(500)
    wrapper.unmount()
  })

  it('supports dynamicRowHeight on VDataTable without errors', async () => {
    const columns = [{ key: 'content', label: '内容', wrap: true }]
    const rows = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      content: i % 2 === 0 ? '短内容' : '长内容'.repeat(10),
    }))

    const wrapper = mount(VDataTable, {
      props: {
        columns,
        rows,
        virtual: true,
        dynamicRowHeight: true,
        maxHeight: '240px',
        rowHeight: 44,
        overscan: 2,
      },
    })
    await nextTick()

    const dataRows = wrapper.findAll('tbody tr:not(.vk-table__row--spacer)')
    expect(dataRows.length).toBeGreaterThan(0)
    expect(dataRows.length).toBeLessThan(20)
    wrapper.vm.invalidateHeights()
    await nextTick()
    wrapper.unmount()
  })
})
