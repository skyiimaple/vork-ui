import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { VAvatar, VAvatarGroup, VBreadcrumb, VContextMenu } from '../index'

describe('VAvatar & VAvatarGroup', () => {
  it('renders initials and status dot when no image src is given', () => {
    const wrapper = mount(VAvatar, {
      props: { name: 'Alice Chen', size: 'sm', status: 'online' },
    })
    expect(wrapper.find('.vk-avatar__initials').text()).toBe('AC')
    expect(wrapper.find('.vk-avatar__status--online').exists()).toBe(true)
  })

  it('falls back to initials when image fails to load', async () => {
    const wrapper = mount(VAvatar, {
      props: { name: '张三', src: 'https://invalid.local/avatar.png' },
    })
    expect(wrapper.find('img').exists()).toBe(true)
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('.vk-avatar__initials').text()).toBe('张三')
  })

  it('caps visible avatars and emits overflow-click on +N button', async () => {
    const items = [
      { id: '1', name: 'Alice' },
      { id: '2', name: 'Bob' },
      { id: '3', name: 'Carol' },
      { id: '4', name: 'Dave' },
    ]
    const wrapper = mount(VAvatarGroup, {
      props: { items, max: 2 },
    })
    expect(wrapper.findAll('.vk-avatar-group__item')).toHaveLength(2)
    const moreBtn = wrapper.find('.vk-avatar-group__more')
    expect(moreBtn.text()).toBe('+2')
    await moreBtn.trigger('click')
    expect(wrapper.emitted('overflow-click')?.[0]?.[0]).toHaveLength(2)
  })
})

describe('VBreadcrumb', () => {
  it('renders items, marks last as current, and emits select on earlier items', async () => {
    const items = [
      { key: 'ws', label: '工作区' },
      { key: 'space', label: '研发空间' },
      { key: 'doc', label: '架构设计' },
    ]
    const wrapper = mount(VBreadcrumb, { props: { items } })
    expect(wrapper.find('[aria-current="page"]').text()).toContain('架构设计')
    const links = wrapper.findAll('.vk-breadcrumb__link')
    expect(links).toHaveLength(2)
    await links[1]!.trigger('click')
    expect(wrapper.emitted('select')?.[0]).toEqual([items[1], 1])
  })

  it('collapses middle items when maxItems is exceeded', () => {
    const items = [
      { key: '1', label: 'A' },
      { key: '2', label: 'B' },
      { key: '3', label: 'C' },
      { key: '4', label: 'D' },
    ]
    const wrapper = mount(VBreadcrumb, { props: { items, maxItems: 3 } })
    expect(wrapper.find('.vk-breadcrumb__ellipsis').exists()).toBe(true)
    expect(wrapper.text()).toContain('A')
    expect(wrapper.text()).toContain('D')
    expect(wrapper.text()).not.toContain('B')
  })

  it('collapses into an icon menu when container width overflows', async () => {
    const callbacks: Array<() => void> = []
    const OriginalRO = globalThis.ResizeObserver
    globalThis.ResizeObserver = class MockResizeObserver {
      constructor(cb: () => void) {
        callbacks.push(cb)
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver

    try {
      const items = [
        { key: 'ws', label: 'Alice 的协作空间', icon: 'layers', disabled: true },
        { key: 'space', label: '产品研发空间', icon: 'folder' },
        { key: 'doc', label: '欢迎使用 Vork Space', icon: 'file-text' },
      ]
      const wrapper = mount(VBreadcrumb, {
        props: { items },
        attachTo: document.body,
      })

      const navEl = wrapper.find('nav').element
      const listEl = wrapper.find('ol').element
      Object.defineProperty(navEl, 'clientWidth', { configurable: true, value: 140 })
      Object.defineProperty(listEl, 'scrollWidth', { configurable: true, value: 360 })

      callbacks.forEach((cb) => cb())
      await nextTick()

      const collapseBtn = wrapper.find('.vk-breadcrumb__collapse-btn')
      expect(collapseBtn.exists()).toBe(true)

      await collapseBtn.trigger('click')
      await nextTick()

      const menuItems = document.body.querySelectorAll('.vk-breadcrumb__menu [role="menuitem"]')
      expect(menuItems.length).toBe(3)
      ;(menuItems[1] as HTMLButtonElement).click()
      await nextTick()

      expect(wrapper.emitted('select')?.[0]).toEqual([items[1], 1])
      expect(document.body.querySelector('.vk-breadcrumb__menu')).toBeNull()
      wrapper.unmount()
    } finally {
      globalThis.ResizeObserver = OriginalRO
    }
  })
})

describe('VContextMenu', () => {
  it('opens on contextmenu and emits select on menuitem click', async () => {
    const items = [
      { key: 'rename', label: '重命名', shortcut: 'F2' },
      { key: 'sep', separator: true },
      { key: 'delete', label: '删除', danger: true },
    ]
    const wrapper = mount(VContextMenu, {
      props: { items },
      slots: { default: '<div class="target">右键区域</div>' },
      attachTo: document.body,
    })

    await wrapper.find('.vk-context-trigger').trigger('contextmenu', {
      clientX: 120,
      clientY: 80,
    })
    await nextTick()

    const menuItems = document.body.querySelectorAll('.vk-context-menu [role="menuitem"]')
    expect(menuItems.length).toBe(2)
    ;(menuItems[0] as HTMLButtonElement).click()
    await nextTick()

    expect(wrapper.emitted('select')?.[0]?.[0]).toBe('rename')
    expect(document.body.querySelector('.vk-context-menu')).toBeNull()
    wrapper.unmount()
  })
})
