<script setup lang="ts">
import ThemeToggleDemo from '../.vitepress/demos/ThemeToggleDemo.vue'
</script>

# useTheme 主题管理

`useTheme` 负责管理 Warm Studio（浅色）与 Obsidian（深色）主题偏好，自动持久化至 `localStorage` 并监听系统 `prefers-color-scheme` 变化，同时向 `document.documentElement` 同步写入 `data-theme="light" | "dark"` 与 `.dark` 类名。

## 在线演示

<demo-box title="useTheme 与 VThemeToggle 联动">
  <theme-toggle-demo />
</demo-box>

## 用法示例

```ts
import { useTheme, resolveThemeValue } from 'vork-ui'

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme('vork:theme')

// 手动设置偏好
setTheme('dark')
setTheme('system')

// 工具函数：纯计算解析结果
const actual = resolveThemeValue('system', true) // 'dark'
```

## API

### 参数

| 参数         | 类型     | 默认值         | 说明                    |
| ------------ | -------- | -------------- | ----------------------- |
| `storageKey` | `string` | `'vork:theme'` | `localStorage` 存储键名 |

### 返回值

| 字段            | 类型                              | 说明                                        |
| --------------- | --------------------------------- | ------------------------------------------- |
| `theme`         | `Ref<ThemePreference>`            | 当前偏好（`'light' \| 'dark' \| 'system'`） |
| `resolvedTheme` | `ComputedRef<ResolvedTheme>`      | 实际生效的主题（`'light' \| 'dark'`）       |
| `setTheme`      | `(next: ThemePreference) => void` | 更新并持久化主题偏好                        |
| `toggleTheme`   | `() => void`                      | 在 `light` 与 `dark` 之间快速切换           |

### 类型定义

```ts
export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'
```
