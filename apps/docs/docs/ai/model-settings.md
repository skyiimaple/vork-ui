<script setup lang="ts">
import AiModelSettingsDemo from '../.vitepress/demos/AiModelSettingsDemo.vue'
</script>

# VAiModelSettings 模型设置

纯展示、受控的多供应商模型配置面板。左侧管理供应商，右侧编辑当前供应商的 Base URL、API Key 与模型列表，支持启用 / 停用、新增和删除。组件不持久化、不发网络请求、不内置供应商预设；保存策略、密钥存储、测试连接和演示引擎均由使用方负责。

## 在线演示

<demo-box title="多供应商接口与模型启用配置" :padded="false">
  <div style="padding: 16px">
    <ai-model-settings-demo />
  </div>
  <template #code>

```vue
<template>
  <v-ai-model-settings v-model="providers" v-model:active-provider-id="activeProviderId">
    <template #provider-extra="{ provider }">
      <v-button size="sm" @click="testConnection(provider)">测试连接</v-button>
    </template>
  </v-ai-model-settings>
</template>
```

  </template>
</demo-box>

## 与 VAiModelPicker 配合

将已启用供应商下已启用的模型映射为选择器选项，推荐使用 `` `${providerId}:${modelId}` `` 作为选项 ID。库内提供 `toAiModelPickerOptions`、`createAiModelOptionId` 与 `parseAiModelOptionId`。

```ts
import { toAiModelPickerOptions } from 'vork-ui'

const models = toAiModelPickerOptions(providers)
```

## Props

| 属性                  | 类型                           | 默认值      | 说明                                                                  |
| --------------------- | ------------------------------ | ----------- | --------------------------------------------------------------------- |
| `modelValue`          | `readonly VAiProviderConfig[]` | `undefined` | 供应商配置列表（支持 `v-model`）                                      |
| `providers`           | `readonly VAiProviderConfig[]` | `undefined` | `modelValue` 的别名；同时传入时以 `modelValue` 为准                   |
| `activeProviderId`    | `string \| null`               | `undefined` | 当前选中供应商（支持 `v-model:active-provider-id`）；未传入时内部维护 |
| `showApiKey`          | `boolean`                      | `true`      | 是否显示 API Key 密码框                                               |
| `allowAddProvider`    | `boolean`                      | `true`      | 是否允许新增供应商                                                    |
| `allowAddModel`       | `boolean`                      | `true`      | 是否允许新增自定义模型                                                |
| `allowRemoveProvider` | `boolean`                      | `true`      | 是否允许删除供应商                                                    |
| `allowRemoveModel`    | `boolean`                      | `true`      | 是否允许删除模型                                                      |
| `readonly`            | `boolean`                      | `false`     | 只读：禁用编辑、开关与增删，仍可切换供应商                            |
| `labels`              | `VAiModelSettingsLabels`       | 内置中文    | 覆盖界面文案，便于国际化                                              |

`enabled` 缺省视为启用。更新时组件会发出新的数组 / 对象，不会直接修改传入的 props。

## Events

- `update:modelValue` / `update:providers`: `[providers: VAiProviderConfig[]]`
- `update:activeProviderId`: `[id: string | null]`
- `add-provider`: `[provider: VAiProviderConfig]`
- `remove-provider`: `[provider: VAiProviderConfig]`
- `add-model`: `[{ provider, model }]`
- `remove-model`: `[{ provider, model }]`
- `toggle-provider`: `[{ provider, enabled }]`
- `toggle-model`: `[{ provider, model, enabled }]`

新增 / 删除 / 启停会同时更新 `v-model` 并发出对应事件。

## Slots

- `provider-extra`：作用域 `{ provider: VAiProviderConfig }`，可放入测试连接按钮、演示引擎开关等使用方控件。

## Types

```ts
export interface VAiManagedModel {
  id: string
  label: string
  enabled?: boolean
  description?: string
  tags?: readonly string[]
}

export interface VAiProviderConfig {
  id: string
  name: string
  baseUrl?: string
  apiKey?: string
  enabled?: boolean
  models: VAiManagedModel[]
}
```
