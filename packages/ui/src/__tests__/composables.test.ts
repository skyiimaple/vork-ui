import { afterEach, describe, expect, it } from 'vitest'
import { useConfirm } from '../composables/use-confirm'
import { resolveThemeValue, useTheme } from '../composables/use-theme'
import { useToast } from '../composables/use-toast'

describe('composables', () => {
  afterEach(() => {
    useToast().clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  it('useTheme updates document data-theme and dark class', () => {
    expect(resolveThemeValue('system', true)).toBe('dark')
    expect(resolveThemeValue('system', false)).toBe('light')

    const { setTheme, toggleTheme, resolvedTheme } = useTheme('vk-test-theme')
    setTheme('dark')
    expect(resolvedTheme.value).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    toggleTheme()
    expect(resolvedTheme.value).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('useToast pushes and dismisses items', () => {
    const toast = useToast()
    const id = toast.success('已保存', { duration: 0 })
    expect(toast.items.value).toHaveLength(1)
    expect(toast.items.value[0]?.tone).toBe('success')
    toast.dismiss(id)
    expect(toast.items.value).toHaveLength(0)
  })

  it('useConfirm resolves promise on accept or cancel', async () => {
    const { confirm, currentConfirm, accept, cancel } = useConfirm()
    const p1 = confirm({ title: '确认删除？', danger: true })
    expect(currentConfirm.value?.title).toBe('确认删除？')
    accept()
    expect(await p1).toBe(true)
    expect(currentConfirm.value).toBeNull()

    const p2 = confirm({ title: '取消操作' })
    cancel()
    expect(await p2).toBe(false)
  })
})
