import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import { VAppShell, VButton, VCheckbox, VInput, VSelect, VSwitch, VThemeToggle } from '../index'

describe('VAppShell crosshair collapse', () => {
  it('defaults to hidden collapseMode (224px <-> 0px) and supports Cmd/Ctrl+B', async () => {
    const wrapper = mount(VAppShell, {
      props: { storageKey: 'test-shell-hidden' },
      slots: {
        sidebar: '<div>nav</div>',
        topbar: '<div>header</div>',
        default: '<div>main</div>',
      },
    })

    const aside = wrapper.find('.vk-shell__aside')
    const handle = wrapper.find('.vk-shell__crosshair')
    expect(aside.attributes('style')).toContain('width: 224px')
    expect(handle.attributes('aria-expanded')).toBe('true')

    await handle.trigger('click')
    expect(aside.attributes('style')).toContain('width: 0px')
    expect(aside.classes()).toContain('vk-shell__aside--hidden')
    expect(wrapper.find('.vk-shell__topbar').classes()).toContain('vk-shell__topbar--reopen-offset')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', ctrlKey: true }))
    await nextTick()
    expect(aside.attributes('style')).toContain('width: 224px')
  })

  it('supports optional rail collapseMode (224px <-> 64px)', async () => {
    const wrapper = mount(VAppShell, {
      props: { collapseMode: 'rail' },
      slots: {
        sidebar: '<div>nav</div>',
        default: '<div>main</div>',
      },
    })

    await wrapper.find('.vk-shell__crosshair').trigger('click')
    expect(wrapper.find('.vk-shell__aside').attributes('style')).toContain('width: 64px')
  })

  it('respects defaultCollapsed when storage has no value', async () => {
    window.localStorage.removeItem('test-shell-default-collapsed')
    const wrapper = mount(VAppShell, {
      props: { defaultCollapsed: true, storageKey: 'test-shell-default-collapsed' },
      slots: {
        sidebar: '<div>nav</div>',
        topbar: '<div>header</div>',
        default: '<div>main</div>',
      },
    })

    expect(wrapper.find('.vk-shell__aside').attributes('style')).toContain('width: 0px')
    expect(wrapper.find('.vk-shell__aside').classes()).toContain('vk-shell__aside--hidden')
    expect(wrapper.find('.vk-shell__crosshair').attributes('aria-expanded')).toBe('false')

    await wrapper.find('.vk-shell__crosshair').trigger('click')
    expect(wrapper.find('.vk-shell__aside').attributes('style')).toContain('width: 224px')
    expect(wrapper.find('.vk-shell__crosshair').attributes('aria-expanded')).toBe('true')
  })
})

describe('Basic form controls', () => {
  it('VButton disables when loading and renders loading-orbit', () => {
    const wrapper = mount(VButton, {
      props: { variant: 'primary', loading: true },
      slots: { default: '提交中' },
    })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
    expect(wrapper.html()).toContain('vkOrbitCw')
  })

  it('VInput supports clearable and password visibility toggle', async () => {
    const val = ref('secret123')
    const wrapper = mount({
      components: { VInput },
      setup: () => ({ val }),
      template: '<v-input v-model="val" type="password" clearable />',
    })
    const input = wrapper.find('input')
    expect(input.attributes('type')).toBe('password')

    await wrapper.find('button[aria-label="显示密码"]').trigger('click')
    expect(input.attributes('type')).toBe('text')

    await wrapper.find('button[aria-label="清空输入"]').trigger('click')
    expect(val.value).toBe('')
  })

  it('VSelect opens listbox, selects an option, and closes on Escape', async () => {
    const selected = ref<string | null>(null)
    const wrapper = mount({
      components: { VSelect },
      setup: () => ({
        selected,
        options: [
          { label: 'DeepSeek', value: 'deepseek' },
          { label: 'OpenAI', value: 'openai' },
        ],
      }),
      template: '<v-select v-model="selected" :options="options" />',
    })

    const trigger = wrapper.find('button[role="combobox"]')
    await trigger.trigger('click')
    await nextTick()
    const options = document.body.querySelectorAll('[role="option"]')
    expect(options).toHaveLength(2)
    ;(options[0] as HTMLButtonElement).click()
    await nextTick()
    expect(selected.value).toBe('deepseek')
    expect(document.body.querySelectorAll('[role="option"]')).toHaveLength(0)

    await trigger.trigger('click')
    await nextTick()
    await wrapper.find('.vk-select').trigger('keydown', { key: 'Escape' })
    expect(document.body.querySelectorAll('[role="option"]')).toHaveLength(0)
    wrapper.unmount()
  })

  it('VCheckbox, VSwitch, and VThemeToggle emit expected updates', async () => {
    const checked = ref(false)
    const enabled = ref(false)
    const wrapper = mount({
      components: { VCheckbox, VSwitch, VThemeToggle },
      setup: () => ({ checked, enabled }),
      template: `
        <div>
          <v-checkbox v-model="checked" label="同意条款" />
          <v-switch v-model="enabled" label="启用账号" />
          <v-theme-toggle />
        </div>
      `,
    })

    await wrapper.find('input[type="checkbox"]').setValue(true)
    expect(checked.value).toBe(true)

    const sw = wrapper.find('button[role="switch"]')
    await sw.trigger('click')
    expect(enabled.value).toBe(true)
    expect(sw.attributes('aria-checked')).toBe('true')

    await wrapper.find('button[aria-label="切换到深色主题"]').trigger('click')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})
