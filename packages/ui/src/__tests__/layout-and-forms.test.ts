import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import {
  VAppShell,
  VButton,
  VCheckbox,
  VDatePicker,
  VInput,
  VSelect,
  VSwitch,
  VThemeToggle,
} from '../index'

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

  it('VDatePicker opens calendar, respects min/max, switches views, selects datetime, and clears', async () => {
    const dateVal = ref('2026-12-20')
    const wrapper = mount({
      components: { VDatePicker },
      setup: () => ({ dateVal }),
      template: '<v-date-picker v-model="dateVal" min="2026-12-10" max="2026-12-25" />',
    })

    const trigger = wrapper.find('.vk-datepicker__trigger')
    expect(trigger.text()).toContain('2026-12-20')

    await trigger.trigger('click')
    await nextTick()
    const panel = document.body.querySelector('.vk-datepicker__panel')
    expect(panel).not.toBeNull()

    const outOfRange = panel!.querySelector('[data-date="2026-12-09"]') as HTMLButtonElement
    expect(outOfRange.disabled).toBe(true)

    const validDay = panel!.querySelector('[data-date="2026-12-15"]') as HTMLButtonElement
    expect(validDay.disabled).toBe(false)
    validDay.click()
    await nextTick()
    expect(dateVal.value).toBe('2026-12-15')
    expect(document.body.querySelector('.vk-datepicker__panel')).toBeNull()

    // Reopen and switch days -> months -> years
    await trigger.trigger('click')
    await nextTick()
    const titleBtn = document.body.querySelector('.vk-datepicker__title') as HTMLButtonElement
    expect(titleBtn.textContent).toContain('2026 年 12 月')
    titleBtn.click()
    await nextTick()
    expect(titleBtn.textContent).toContain('2026 年')
    titleBtn.click()
    await nextTick()
    expect(titleBtn.textContent).toContain('2020 - 2029')

    // Escape closes panel
    await wrapper.find('.vk-datepicker').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(document.body.querySelector('.vk-datepicker__panel')).toBeNull()

    // Clear button resets value
    const clearBtn = wrapper.find('[aria-label="清空日期"]')
    await clearBtn.trigger('click')
    expect(dateVal.value).toBe('')
    wrapper.unmount()

    // Datetime mode + time controls + today/confirm
    const dtVal = ref('2026-12-26T09:15')
    const dtWrapper = mount({
      components: { VDatePicker },
      setup: () => ({ dtVal }),
      template: '<v-date-picker v-model="dtVal" mode="datetime" />',
    })
    await dtWrapper.find('.vk-datepicker__trigger').trigger('click')
    await nextTick()
    ;(document.body.querySelector('[aria-label="增加小时"]') as HTMLButtonElement).click()
    await nextTick()
    expect(dtVal.value).toBe('2026-12-26T10:15')
    ;(document.body.querySelector('[aria-label="选择分钟"]') as HTMLButtonElement).click()
    await nextTick()
    const minGrid = document.body.querySelectorAll('.vk-datepicker__time-option')
    expect(minGrid).toHaveLength(60)
    ;(minGrid[30] as HTMLButtonElement).click()
    await nextTick()
    expect(dtVal.value).toBe('2026-12-26T10:30')
    ;(document.body.querySelector('.vk-datepicker__confirm') as HTMLButtonElement).click()
    await nextTick()
    expect(document.body.querySelector('.vk-datepicker__panel')).toBeNull()
    dtWrapper.unmount()
  })

  it('VInput delegates type="date" and type="datetime-local" to VDatePicker', async () => {
    const d = ref('2026-12-26')
    const dt = ref('2026-12-26T14:20')
    const wrapper = mount({
      components: { VInput },
      setup: () => ({ d, dt }),
      template: `
        <div>
          <v-input v-model="d" type="date" clearable />
          <v-input v-model="dt" type="datetime-local" />
        </div>
      `,
    })

    const pickers = wrapper.findAll('.vk-datepicker')
    expect(pickers).toHaveLength(2)
    expect(pickers[0]!.text()).toContain('2026-12-26')
    expect(pickers[1]!.text()).toContain('2026-12-26 14:20')
    wrapper.unmount()
  })
})
