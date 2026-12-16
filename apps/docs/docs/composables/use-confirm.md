<script setup lang="ts">
import ModalDemo from '../.vitepress/demos/ModalDemo.vue'
</script>

# useConfirm 命令式确认框

`useConfirm` 返回 Promise 风格的异步确认函数，配合挂载在应用根节点的 [`<VConfirmDialog />`](/components/modal) 使用，彻底替代原生 `window.confirm()`。

## 在线演示

<demo-box title="命令式 useConfirm() 与弹窗对比">
  <modal-demo />
</demo-box>

## 用法示例

```ts
import { useConfirm, useToast } from 'vork-ui'

const { confirm } = useConfirm()
const toast = useToast()

async function deleteItem() {
  const accepted = await confirm({
    title: '确认删除该记录？',
    description: '删除后不可恢复。',
    confirmText: '确认删除',
    cancelText: '取消',
    danger: true,
  })
  if (accepted) {
    toast.success('已删除')
  }
}
```

## API

| 方法 / 属性      | 签名                                            | 说明                                                        |
| ---------------- | ----------------------------------------------- | ----------------------------------------------------------- |
| `currentConfirm` | `DeepReadonly<Ref<PendingConfirm \| null>>`     | 当前挂起的确认请求（供全局 `VConfirmDialog` 消费）          |
| `confirm`        | `(options: ConfirmOptions) => Promise<boolean>` | 打开确认框并等待用户响应；确认返回 `true`，取消返回 `false` |
| `accept`         | `() => void`                                    | 接受当前确认框（`resolve(true)`）                           |
| `cancel`         | `() => void`                                    | 取消当前确认框（`resolve(false)`）                          |

### 类型定义

```ts
export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
}

export interface PendingConfirm extends ConfirmOptions {
  id: number
}
```
