<script setup lang="ts">
import MessageDemo from '../.vitepress/demos/MessageDemo.vue'
</script>

# useMessage 全局消息

`useMessage` 提供命令式的轻量居中消息提示，配合挂载在应用根节点的 [`<VMessageHost />`](/components/message) 使用，支持 **上 / 中 / 下** 位置与自定义垂直高度。

## 在线演示

<demo-box title="位置切换与自定义高度演示">
  <message-demo />
</demo-box>

## 用法示例

```ts
import { useMessage } from 'vork-ui'

const message = useMessage()

// 默认顶部弹出
message.info('已复制到剪贴板')
message.success('保存成功')

// 指定上 / 中 / 下位置
message.info('居中展示', { placement: 'center' })
message.warning('底部提示', { placement: 'bottom' })

// 自定义高度（数字默认 px，或传 vh / % 等任意 CSS 长度）
message.success('距顶部 100px', { placement: 'top', offset: 100 })
message.info('距顶部 30vh 居中', { placement: 'center', offset: '30vh' })
message.warning('距底部 64px', { placement: 'bottom', offset: 64 })

// 加载态（默认 duration: 0，不自动关闭）
const id = message.loading('正在提交…')
message.dismiss(id)
message.clear()
```

## API

| 方法 / 属性 | 签名                                                                  | 说明                                                                          |
| ----------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `items`     | `DeepReadonly<Ref<MessageItem[]>>`                                    | 当前活跃的消息列表                                                            |
| `show`      | `(content: string, options?: MessageOptions) => string`               | 显示一条消息并返回唯一 `id`（默认 `duration: 3000` ms，`loading` 默认为 `0`） |
| `info`      | `(content: string, options?: Omit<MessageOptions, 'tone'>) => string` | 快捷发送 `info` 消息                                                          |
| `success`   | `(content: string, options?: Omit<MessageOptions, 'tone'>) => string` | 快捷发送 `success` 消息                                                       |
| `warning`   | `(content: string, options?: Omit<MessageOptions, 'tone'>) => string` | 快捷发送 `warning` 消息                                                       |
| `error`     | `(content: string, options?: Omit<MessageOptions, 'tone'>) => string` | 快捷发送 `error` 消息                                                         |
| `loading`   | `(content: string, options?: Omit<MessageOptions, 'tone'>) => string` | 快捷发送 `loading` 消息（默认不自动关闭）                                     |
| `dismiss`   | `(id: string) => void`                                                | 手动关闭指定消息                                                              |
| `clear`     | `() => void`                                                          | 清空全部消息并清理定时器                                                      |

### 类型定义

```ts
export type MessageTone = 'info' | 'success' | 'warning' | 'error' | 'loading'
export type MessagePlacement = 'top' | 'center' | 'bottom'
export type MessageOffset = number | string

export interface MessageOptions {
  tone?: MessageTone
  duration?: number
  placement?: MessagePlacement
  offset?: MessageOffset
  closable?: boolean
}

export interface MessageItem {
  id: string
  tone: MessageTone
  content: string
  duration: number
  placement?: MessagePlacement
  offset?: MessageOffset
  closable: boolean
}
```
