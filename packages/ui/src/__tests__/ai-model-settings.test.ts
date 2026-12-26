import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import {
  VAiModelSettings,
  createAiModelOptionId,
  parseAiModelOptionId,
  toAiModelPickerOptions,
  type VAiProviderConfig,
} from '../index'

function sampleProviders(): VAiProviderConfig[] {
  return [
    {
      id: 'openai',
      name: 'OpenAI',
      baseUrl: 'https://api.openai.com/v1',
      apiKey: 'sk-demo',
      enabled: true,
      models: [
        {
          id: 'gpt-6.1-sol',
          label: 'GPT-6.1 Sol',
          enabled: true,
          description: '多模态旗舰',
          tags: ['Vision'],
        },
        { id: 'gpt-6-luna', label: 'GPT-6 Luna', enabled: false },
      ],
    },
    {
      id: 'deepseek',
      name: 'DeepSeek',
      baseUrl: 'https://api.deepseek.com',
      enabled: true,
      models: [
        { id: 'deepseek-flash', label: 'DeepSeek V4.1 Flash', enabled: true, tags: ['Fast'] },
      ],
    },
  ]
}

describe('VAiModelSettings', () => {
  it('renders providers, active detail fields, and model tags', () => {
    const wrapper = mount(VAiModelSettings, {
      props: { modelValue: sampleProviders(), activeProviderId: 'openai' },
    })

    expect(wrapper.text()).toContain('OpenAI')
    expect(wrapper.text()).toContain('DeepSeek')
    expect(wrapper.text()).toContain('GPT-6.1 Sol')
    expect(wrapper.text()).toContain('Vision')
    const baseUrlInput = wrapper
      .findAll('input')
      .find((input) => (input.element as HTMLInputElement).value === 'https://api.openai.com/v1')
    expect(baseUrlInput).toBeTruthy()
    expect(wrapper.find('input[type="password"]').exists()).toBe(true)
  })

  it('switches the active provider and shows that provider models', async () => {
    const activeId = ref<string | null>('openai')
    const wrapper = mount({
      components: { VAiModelSettings },
      setup: () => ({ providers: sampleProviders(), activeId }),
      template:
        '<v-ai-model-settings v-model:active-provider-id="activeId" :model-value="providers" />',
    })

    await wrapper.find('[data-provider-id="deepseek"]').trigger('click')
    expect(activeId.value).toBe('deepseek')
    await nextTick()
    expect(wrapper.text()).toContain('DeepSeek V4.1 Flash')
    expect(wrapper.text()).not.toContain('GPT-6 Luna')
  })

  it('toggles provider and model enabled state without mutating props', async () => {
    const original = sampleProviders()
    const providers = ref(sampleProviders())
    const wrapper = mount({
      components: { VAiModelSettings },
      setup: () => ({ providers }),
      template: '<v-ai-model-settings v-model="providers" active-provider-id="openai" />',
    })

    const switches = wrapper.findAll('[role="switch"]')
    await switches[0]!.trigger('click')
    expect(providers.value[0]?.enabled).toBe(false)
    expect(original[0]?.enabled).toBe(true)
    expect(wrapper.emitted()).toBeTruthy()

    const modelSwitch = wrapper.find('[data-model-id="gpt-6.1-sol"]').find('[role="switch"]')
    await modelSwitch.trigger('click')
    expect(providers.value[0]?.models[0]?.enabled).toBe(false)
    expect(original[0]?.models[0]?.enabled).toBe(true)
  })

  it('adds and removes providers and custom models', async () => {
    const providers = ref(sampleProviders())
    const activeId = ref<string | null>('openai')
    const wrapper = mount({
      components: { VAiModelSettings },
      setup: () => ({ providers, activeId }),
      template: '<v-ai-model-settings v-model="providers" v-model:active-provider-id="activeId" />',
    })

    const addProviderBtn = wrapper
      .findAll('button')
      .find((btn) => btn.text().includes('新增供应商'))
    await addProviderBtn!.trigger('click')
    expect(providers.value).toHaveLength(3)
    expect(providers.value[2]?.name).toBe('新供应商')
    expect(activeId.value).toBe(providers.value[2]?.id)

    await wrapper.find('button[aria-label="删除供应商"]').trigger('click')
    expect(providers.value).toHaveLength(2)

    activeId.value = 'openai'
    await nextTick()

    const addModelBtn = wrapper.findAll('button').find((btn) => btn.text().includes('新增模型'))
    await addModelBtn!.trigger('click')
    await wrapper.find('input[placeholder="gpt-6-luna"]').setValue('custom-reasoner')
    await wrapper.find('input[placeholder="GPT-6 Luna"]').setValue('Custom Reasoner')
    const confirmBtn = wrapper.findAll('button').find((btn) => btn.text() === '添加')
    await confirmBtn!.trigger('click')
    expect(providers.value[0]?.models.some((model) => model.id === 'custom-reasoner')).toBe(true)

    const removeButtons = wrapper.findAll('button[aria-label="删除模型"]')
    await removeButtons[removeButtons.length - 1]!.trigger('click')
    expect(providers.value[0]?.models.some((model) => model.id === 'custom-reasoner')).toBe(false)
  })

  it('renders provider-extra slot with the active provider', () => {
    const wrapper = mount(VAiModelSettings, {
      props: { modelValue: sampleProviders(), activeProviderId: 'deepseek' },
      slots: {
        'provider-extra': ({ provider }: { provider: VAiProviderConfig }) =>
          `扩展操作：${provider.name}`,
      },
    })

    expect(wrapper.text()).toContain('扩展操作：DeepSeek')
  })

  it('hides mutation controls in readonly mode and can hide the API key field', async () => {
    const wrapper = mount(VAiModelSettings, {
      props: {
        modelValue: sampleProviders(),
        activeProviderId: 'openai',
        readonly: true,
        showApiKey: false,
      },
    })

    expect(wrapper.text()).not.toContain('新增供应商')
    expect(wrapper.text()).not.toContain('新增模型')
    expect(wrapper.find('button[aria-label="删除供应商"]').exists()).toBe(false)
    expect(wrapper.find('input[type="password"]').exists()).toBe(false)
    expect(wrapper.find('[role="switch"]').attributes('disabled')).toBeDefined()

    await wrapper.find('[data-provider-id="deepseek"]').trigger('click')
    expect(wrapper.emitted('update:activeProviderId')?.[0]).toEqual(['deepseek'])
  })

  it('maps enabled models to picker options with provider-scoped ids', () => {
    const options = toAiModelPickerOptions(sampleProviders())
    expect(options.map((item) => item.id)).toEqual([
      'openai:gpt-6.1-sol',
      'deepseek:deepseek-flash',
    ])
    expect(createAiModelOptionId('openai', 'gpt-6.1-sol')).toBe('openai:gpt-6.1-sol')
    expect(parseAiModelOptionId('openai:gpt-6.1-sol')).toEqual({
      providerId: 'openai',
      modelId: 'gpt-6.1-sol',
    })
  })
})
