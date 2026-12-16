<script setup lang="ts">
import AiApprovalCardDemo from '../.vitepress/demos/AiApprovalCardDemo.vue'
</script>

# VAiApprovalCard 审批确认卡

面向 Human-in-the-Loop（人机协同）Agent 场景，当模型尝试执行写库、发送请求或敏感变更前，向用户展示风险等级、影响参数明细与批准/拒绝操作按钮。

## 在线演示

<demo-box title="高风险操作审批卡片">
  <ai-approval-card-demo />
  <template #code>

```vue
<template>
  <v-ai-approval-card
    title="执行生产库索引重建"
    description="将影响 sessions 表写入约 1.2 秒。"
    action-name="db:reindex"
    risk="high"
    :status="status"
    :details="[{ label: '目标集群', value: 'prod-pg-01' }]"
    @approve="onApprove"
    @reject="onReject"
  />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                                    | 默认值       | 说明                             |
| ------------- | --------------------------------------- | ------------ | -------------------------------- |
| `title`       | `string`                                | **必填**     | 审批操作标题                     |
| `description` | `string`                                | —            | 操作影响与上下文说明             |
| `actionName`  | `string`                                | —            | 动作标识徽标（例如工具或权限码） |
| `risk`        | `'low' \| 'medium' \| 'high'`           | `'medium'`   | 风险等级（影响边框与徽标色调）   |
| `status`      | `'pending' \| 'approved' \| 'rejected'` | `'pending'`  | 当前审批状态                     |
| `details`     | `readonly VAiApprovalDetail[]`          | —            | 结构化键值明细网格               |
| `approveText` | `string`                                | `'批准执行'` | 批准按钮文案                     |
| `rejectText`  | `string`                                | `'拒绝'`     | 拒绝按钮文案                     |
| `loading`     | `boolean`                               | `false`      | 审批提交中的加载态               |

## Events, Slots & Types

- **Events**: `approve: []`、`reject: []`
- **Slots**: `default`（追加自定义预览区）、`actions`（自定义底部操作区）

```ts
export interface VAiApprovalDetail {
  label: string
  value: string
}
```
