import { computed, getCurrentInstance, onMounted, ref } from 'vue'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const DEFAULT_STORAGE_KEY = 'vork:theme'

const preferenceState = ref<ThemePreference>('light')
const systemDarkState = ref(false)
let initialized = false

function readSystemDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyDocumentTheme(theme: ResolvedTheme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.classList.toggle('dark', theme === 'dark')
}

export function resolveThemeValue(pref: ThemePreference, systemDark: boolean): ResolvedTheme {
  if (pref === 'system') return systemDark ? 'dark' : 'light'
  return pref
}

export function useTheme(storageKey = DEFAULT_STORAGE_KEY) {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true
    systemDarkState.value = readSystemDark()
    try {
      const saved = window.localStorage.getItem(storageKey)
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        preferenceState.value = saved
      }
    } catch {
      // Ignore storage failures
    }
    applyDocumentTheme(resolveThemeValue(preferenceState.value, systemDarkState.value))

    if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      const onChange = (event: MediaQueryListEvent) => {
        systemDarkState.value = event.matches
        applyDocumentTheme(resolveThemeValue(preferenceState.value, systemDarkState.value))
      }
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onChange)
      }
    }
  }

  if (getCurrentInstance()) {
    onMounted(() => {
      applyDocumentTheme(resolveThemeValue(preferenceState.value, systemDarkState.value))
    })
  }

  const resolvedTheme = computed<ResolvedTheme>(() =>
    resolveThemeValue(preferenceState.value, systemDarkState.value),
  )

  function setTheme(next: ThemePreference) {
    preferenceState.value = next
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(storageKey, next)
      }
    } catch {
      // Ignore storage failures
    }
    applyDocumentTheme(resolveThemeValue(next, systemDarkState.value))
  }

  function toggleTheme() {
    setTheme(resolvedTheme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme: preferenceState,
    resolvedTheme,
    setTheme,
    toggleTheme,
  }
}
