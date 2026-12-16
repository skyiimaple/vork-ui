<script setup lang="ts">
import ToastDemo from '../.vitepress/demos/ToastDemo.vue'
</script>

# useToast 全局轻提示

`useToast` 提供命令式的全局消息通知队列，配合挂载在应用根节点的 [`<VToastHost />`](/components/toast) 使用。

## 在线演示

<demo-box title="触发不同语义与时长的 Toast">
  <toast-demo />
</demo-box>

## 用法示例

```ts
import { useToast } from 'vork-ui'

const toast = useToast()

toast.info('已同步最新网关目录')
toast.success('保存成功', { title: '配置更新' })
toast.warning('配额使用已达 85%')
toast.error('请求失败', { duration: 5000 })

// 也可以调用通用方法并接收返回的 id
const id = toast.push('处理中…', { tone: 'info', duration: 0 })
toast.dismiss(id)
toast.clear()
```

## API

| 方法 / 属性 | 签名                                                                | 说明                                                                        |
| ----------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `items`     | `DeepReadonly<Ref<ToastItem[]>>`                                    | 当前活跃的 Toast 列表                                                       |
| `push`      | `(message: string, options?: ToastOptions) => string`               | 推入一条通知并返回唯一 `id`（`duration: 0` 表示不自动关闭，默认 `3500` ms） |
| `info`      | `(message: string, options?: Omit<ToastOptions, 'tone'>) => string` | 快捷发送 `info` 通知                                                        |
| `success`   | `(message: string, options?: Omit<ToastOptions, 'tone'>) => string` | 快捷发送 `success` 通知                                                     |
| `warning`   | `(message: string, options?: Omit<ToastOptions, 'tone'>) => string` | 快捷发送 `warning` 通知                                                     |
| `error`     | `(message: string, options?: Omit<ToastOptions, 'tone'>) => string` | 快捷发送 `error` 通知                                                       |
| `dismiss`   | `(id: string) => void`                                              | 手动关闭指定通知                                                            |
| `clear`     | `() => void`                                                        | 清空全部通知并清理定时器                                                    |

### 类型定义

```ts
export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export interface ToastOptions {
  tone?: ToastTone
  title?: string
  duration?: number
}

export interface ToastItem {
  id: string
  tone: ToastTone
  title?: string
  message: string
  duration: number
}
```
