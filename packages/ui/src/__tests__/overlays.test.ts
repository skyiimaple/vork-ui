import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import {
  VCommandPalette,
  VConfirmDialog,
  VDrawer,
  VDropdown,
  VMessageHost,
  VModal,
  VPopover,
  VToastHost,
  VTooltip,
  useConfirm,
  useMessage,
  useToast,
} from '../index'

describe('Overlay components', () => {
  afterEach(() => {
    useToast().clear()
    useMessage().clear()
    document.body.innerHTML = ''
  })

  it('VModal and VDrawer open and close on Escape', async () => {
    const modalOpen = ref(true)
    const drawerOpen = ref(true)
    const wrapper = mount({
      components: { VModal, VDrawer },
      setup: () => ({ modalOpen, drawerOpen }),
      template: `
        <div>
          <v-modal v-model:open="modalOpen" title="编辑平台" />
          <v-drawer v-model:open="drawerOpen" title="详情抽屉" side="left" />
        </div>
      `,
    })

    expect(document.body.querySelectorAll('[role="dialog"]')).toHaveLength(2)
    expect(document.body.querySelector('.vk-modal .vk-modal__body')).toBeNull()
    expect(document.body.querySelector('.vk-modal')?.classList.contains('vk-modal--no-body')).toBe(
      true,
    )
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(modalOpen.value).toBe(false)
    expect(drawerOpen.value).toBe(false)
    wrapper.unmount()
  })

  it('VConfirmDialog omits empty body band and integrates with global useConfirm()', async () => {
    const wrapper = mount(VConfirmDialog)
    const { confirm } = useConfirm()

    const pending = confirm({
      title: '确认吊销令牌？',
      description: '吊销后将立即失效。',
      danger: true,
    })
    await nextTick()
    expect(document.body.textContent).toContain('确认吊销令牌？')
    expect(document.body.querySelector('.vk-modal__body')).toBeNull()
    expect(document.body.querySelector('.vk-modal')?.classList.contains('vk-modal--no-body')).toBe(
      true,
    )

    const buttons = Array.from(document.body.querySelectorAll('button'))
    const confirmBtn = buttons.find((b) => b.textContent?.includes('确认'))
    confirmBtn?.click()
    expect(await pending).toBe(true)
    wrapper.unmount()
  })

  it('VPopover and VDropdown open and emit selections', async () => {
    const onSelect = ref('')
    const wrapper = mount({
      components: { VPopover, VDropdown },
      setup: () => ({
        onSelect,
        items: [
          { key: 'edit', label: '编辑' },
          { key: 'sep', separator: true },
          { key: 'del', label: '删除', danger: true },
        ],
      }),
      template: `
        <div>
          <v-popover>
            <template #trigger><button class="pop-btn">气泡</button></template>
            <div class="pop-content">气泡正文</div>
          </v-popover>
          <v-dropdown :items="items" @select="(k) => (onSelect = k)">
            <template #trigger><button class="menu-btn">操作</button></template>
          </v-dropdown>
        </div>
      `,
    })

    await wrapper.find('.pop-btn').trigger('click')
    await nextTick()
    expect(document.body.querySelector('.pop-content')).not.toBeNull()

    await wrapper.find('.menu-btn').trigger('click')
    await nextTick()
    const menuItems = document.body.querySelectorAll('[role="menuitem"]')
    expect(menuItems).toHaveLength(2)
    ;(menuItems[1] as HTMLButtonElement).click()
    await nextTick()
    expect(onSelect.value).toBe('del')
    wrapper.unmount()
  })

  it('VCommandPalette opens via Cmd/Ctrl+K, filters items, and selects via Enter', async () => {
    const picked = ref('')
    const wrapper = mount({
      components: { VCommandPalette },
      setup: () => ({
        picked,
        items: [
          { id: 'ai', label: 'AI 平台中心', group: '概览' },
          { id: 'articles', label: '文章管理', group: '内容' },
        ],
      }),
      template: '<v-command-palette :items="items" @select="(i) => (picked = i.id)" />',
    })

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
    await nextTick()
    expect(document.body.querySelector('[aria-label="命令面板"]')).not.toBeNull()

    const input = document.body.querySelector('.vk-command__search input') as HTMLInputElement
    input.value = '文章'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    const options = document.body.querySelectorAll('[role="option"]')
    expect(options).toHaveLength(1)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    await nextTick()
    expect(picked.value).toBe('articles')
    wrapper.unmount()
  })

  it('VTooltip and VToastHost render floating feedback with proper alignment classes', async () => {
    const wrapper = mount({
      components: { VTooltip, VToastHost },
      template: `
        <div>
          <v-tooltip content="收起侧栏" shortcut="⌘B">
            <button class="tip-target">按钮</button>
          </v-tooltip>
          <v-toast-host />
        </div>
      `,
    })

    await wrapper.find('.vk-tooltip-trigger').trigger('mouseenter')
    await nextTick()
    expect(document.body.querySelector('[role="tooltip"]')?.textContent).toContain('收起侧栏')

    useToast().success('保存成功', { duration: 0 })
    await nextTick()
    const toastEl = document.body.querySelector('.vk-toast')
    expect(toastEl?.textContent).toContain('保存成功')
    expect(toastEl?.classList.contains('vk-toast--with-title')).toBe(false)
    expect(toastEl?.querySelector('.vk-toast__main')).not.toBeNull()

    await (
      document.body.querySelector('button[aria-label="关闭提示"]') as HTMLButtonElement
    ).click()
    await nextTick()
    expect(document.body.querySelectorAll('[role="status"]')).toHaveLength(0)
    wrapper.unmount()
  })

  it('VMessageHost supports top/center/bottom placements and custom offset heights', async () => {
    const wrapper = mount(VMessageHost, {
      props: { placement: 'top', offset: 24 },
    })

    const msg = useMessage()
    msg.info('顶部默认偏移', { duration: 0 })
    msg.success('居中自定义高度', { placement: 'center', offset: '30vh', duration: 0 })
    msg.warning('底部自定义偏移', { placement: 'bottom', offset: 64, duration: 0, closable: true })
    await nextTick()

    const topHost = document.body.querySelector('.vk-message-host--top') as HTMLElement | null
    const centerHost = document.body.querySelector('.vk-message-host--center') as HTMLElement | null
    const bottomHost = document.body.querySelector('.vk-message-host--bottom') as HTMLElement | null

    expect(topHost?.style.top).toBe('24px')
    expect(centerHost?.style.top).toBe('30vh')
    expect(bottomHost?.style.bottom).toBe('64px')
    expect(document.body.querySelectorAll('.vk-message')).toHaveLength(3)

    ;(document.body.querySelector('button[aria-label="关闭消息"]') as HTMLButtonElement).click()
    await nextTick()
    expect(document.body.querySelectorAll('.vk-message')).toHaveLength(2)

    msg.clear()
    await nextTick()
    expect(document.body.querySelectorAll('.vk-message')).toHaveLength(0)
    wrapper.unmount()
  })
})
