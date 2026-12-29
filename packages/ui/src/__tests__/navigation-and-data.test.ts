import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import {
  VCodeBlock,
  VCollapsible,
  VDataTable,
  VFileDropzone,
  VFilterPills,
  VPagination,
  VProgressBar,
  VSegmented,
  VTabs,
  VTextClamp,
  VTree,
  type SortOrder,
} from '../index'

describe('Navigation and filtering components', () => {
  it('VSegmented, VTabs, VFilterPills emit expected selection updates', async () => {
    const seg = ref<string | number>('all')
    const tab = ref<string | number>('platforms')
    const filters = ref<Array<string | number>>([])
    const wrapper = mount({
      components: { VSegmented, VTabs, VFilterPills },
      setup: () => ({
        seg,
        tab,
        filters,
        segOpts: [
          { label: '全部', value: 'all', count: 4 },
          { label: '启用', value: 'on' },
        ],
        tabItems: [
          { label: '平台配置', value: 'platforms' },
          { label: '调用日志', value: 'logs' },
        ],
        pillOpts: [
          { label: 'OpenAI', value: 'openai' },
          { label: 'DeepSeek', value: 'deepseek' },
        ],
      }),
      template: `
        <div>
          <v-segmented v-model="seg" :options="segOpts" />
          <v-tabs v-model="tab" :items="tabItems" />
          <v-filter-pills v-model="filters" :options="pillOpts" multiple />
        </div>
      `,
    })

    await wrapper.findAll('.vk-segmented__item')[1]!.trigger('click')
    expect(seg.value).toBe('on')

    await wrapper.findAll('.vk-tabs__tab')[1]!.trigger('click')
    expect(tab.value).toBe('logs')

    await wrapper.findAll('.vk-filter-pill')[0]!.trigger('click')
    await wrapper.findAll('.vk-filter-pill')[1]!.trigger('click')
    expect(filters.value).toEqual(['openai', 'deepseek'])
  })

  it('VCollapsible and VPagination toggle and navigate pages', async () => {
    const pageIndex = ref(1)
    const wrapper = mount({
      components: { VCollapsible, VPagination },
      setup: () => ({ pageIndex }),
      template: `
        <div>
          <v-collapsible title="高级选项">
            <div class="secret-panel">详情内容</div>
          </v-collapsible>
          <v-pagination v-model:page-index="pageIndex" :page-size="20" :total="55" />
        </div>
      `,
    })

    expect(wrapper.find('.secret-panel').exists()).toBe(false)
    await wrapper.find('.vk-collapsible__trigger').trigger('click')
    expect(wrapper.find('.secret-panel').exists()).toBe(true)

    await wrapper.find('button[aria-label="下一页"]').trigger('click')
    expect(pageIndex.value).toBe(2)
  })

  it('VFileDropzone validates file extension and size', async () => {
    const wrapper = mount(VFileDropzone, {
      props: { accept: '.svg', maxSizeBytes: 100 },
    })
    const input = wrapper.find('input[type="file"]').element as HTMLInputElement

    const badFile = new File(['hello'], 'test.txt', { type: 'text/plain' })
    Object.defineProperty(input, 'files', { value: [badFile], configurable: true })
    await wrapper.find('input[type="file"]').trigger('change')
    expect(wrapper.emitted('error')?.[0]?.[0]).toContain('不支持的文件类型')

    const goodSvg = new File(['<svg></svg>'], 'anim.svg', { type: 'image/svg+xml' })
    Object.defineProperty(input, 'files', { value: [goodSvg], configurable: true })
    await wrapper.find('input[type="file"]').trigger('change')
    expect(wrapper.emitted('select')?.[0]?.[0]).toHaveLength(1)
  })
})

describe('Data display, tree, and text clamp', () => {
  it('VProgressBar switches tone classes at warningAt and dangerAt thresholds', () => {
    const warn = mount(VProgressBar, { props: { value: 85, max: 100, showLabel: true } })
    expect(warn.find('.vk-progress__fill').classes()).toContain('vk-progress__fill--warning')

    const danger = mount(VProgressBar, { props: { value: 100, max: 100 } })
    expect(danger.find('.vk-progress__fill').classes()).toContain('vk-progress__fill--danger')
  })

  it('VDataTable renders rows, sorts columns, and supports row selection', async () => {
    const selected = ref<Array<string | number>>([])
    const sortKey = ref('')
    const sortOrder = ref<SortOrder>(null)
    const wrapper = mount({
      components: { VDataTable },
      setup: () => ({
        selected,
        sortKey,
        sortOrder,
        columns: [
          { key: 'code', label: '平台', sortable: true },
          { key: 'status', label: '状态' },
        ],
        rows: [
          { id: 1, code: 'deepseek', status: 'ok' },
          { id: 2, code: 'openai', status: 'warn' },
        ],
      }),
      template: `
        <v-data-table
          v-model:selected-keys="selected"
          v-model:sort-key="sortKey"
          v-model:sort-order="sortOrder"
          :columns="columns"
          :rows="rows"
          selectable
        />
      `,
    })

    await wrapper.find('.vk-table__sort').trigger('click')
    expect(sortKey.value).toBe('code')
    expect(sortOrder.value).toBe('asc')
    expect(wrapper.find('.vk-table__sort').classes()).toContain('vk-table__sort--active')

    await wrapper.find('.vk-table__sort').trigger('click')
    expect(sortKey.value).toBe('code')
    expect(sortOrder.value).toBe('desc')

    await wrapper.find('.vk-table__sort').trigger('click')
    expect(sortKey.value).toBe('')
    expect(sortOrder.value).toBeNull()
    expect(wrapper.find('.vk-table__sort').classes()).not.toContain('vk-table__sort--active')

    const checkboxes = wrapper.findAll('input[type="checkbox"]')
    await checkboxes[0]!.setValue(true)
    expect(selected.value).toEqual([1, 2])
  })

  it('VDataTable supports density, maxHeight scrollable sticky header, and column wrap/ellipsis', () => {
    const wrapper = mount(VDataTable, {
      props: {
        density: 'compact',
        maxHeight: '280px',
        columns: [
          { key: 'title', label: '标题', ellipsis: true, minWidth: '180px' },
          { key: 'desc', label: '描述', wrap: true },
        ],
        rows: [{ id: 1, title: '长标题内容', desc: '可换行描述' }],
      },
    })

    const wrap = wrapper.find('.vk-table-wrap')
    expect(wrap.classes()).toContain('vk-table-wrap--scrollable')
    expect(wrap.classes()).toContain('vk-table-wrap--sticky')
    expect(wrap.attributes('style')).toContain('max-height: 280px')

    expect(wrapper.find('.vk-table').classes()).toContain('vk-table--compact')
    const tds = wrapper.findAll('tbody td')
    expect(tds[0]!.classes()).toContain('vk-table__cell--ellipsis')
    expect(tds[0]!.attributes('style')).toContain('min-width: 180px')
    expect(tds[1]!.classes()).toContain('vk-table__cell--wrap')
  })

  it('VDataTable supports column settings, reordering, localStorage persistence, and footer slot', async () => {
    const key = 'vk-test-table-cols'
    window.localStorage.removeItem(key)

    const columns = [
      { key: 'name', label: '名称', hideable: false },
      { key: 'protocol', label: '协议' },
      { key: 'status', label: '状态' },
    ]
    const rows = [{ id: 1, name: 'DeepSeek', protocol: 'openai', status: 'ok' }]

    const wrapper = mount(VDataTable, {
      props: { columns, rows, columnSettings: true, storageKey: key },
      slots: { footer: '<span class="footer-meta">共 1 条</span>' },
    })

    expect(wrapper.find('.vk-table__footer .footer-meta').text()).toBe('共 1 条')

    // Open column settings panel
    await wrapper.find('.vk-table__settings-btn').trigger('click')
    await nextTick()
    const panel = document.body.querySelector('.vk-table__settings-panel')
    expect(panel).not.toBeNull()

    // Non-hideable column checkbox is disabled
    const checkboxes = panel!.querySelectorAll('.vk-table__settings-list input[type="checkbox"]')
    expect((checkboxes[0] as HTMLInputElement).disabled).toBe(true)

    // Hide "protocol" column
    ;(checkboxes[1] as HTMLInputElement).click()
    await nextTick()
    expect(wrapper.findAll('thead th').map((th) => th.text())).toEqual(['名称', '状态'])
    const savedRaw = window.localStorage.getItem(key)
    expect(savedRaw).not.toBeNull()
    expect(JSON.parse(savedRaw!).columns).toEqual([
      { key: 'name', visible: true },
      { key: 'protocol', visible: false },
      { key: 'status', visible: true },
    ])

    // Select-all checkbox restores all columns, unchecking hides all hideable columns
    const selectAllCb = panel!.querySelector(
      '.vk-table__settings-header input[type="checkbox"]',
    ) as HTMLInputElement
    selectAllCb.click()
    await nextTick()
    expect(wrapper.findAll('thead th').map((th) => th.text())).toEqual(['名称', '协议', '状态'])
    selectAllCb.click()
    await nextTick()
    expect(wrapper.findAll('thead th').map((th) => th.text())).toEqual(['名称'])
    // Restore status so reorder check below keeps working
    ;(checkboxes[2] as HTMLInputElement).click()
    await nextTick()

    // Reorder: move "status" up above "protocol"
    ;(panel!.querySelector('button[aria-label="上移 状态"]') as HTMLButtonElement).click()
    await nextTick()
    expect(JSON.parse(window.localStorage.getItem(key)!).columns).toEqual([
      { key: 'name', visible: true },
      { key: 'status', visible: true },
      { key: 'protocol', visible: false },
    ])
    wrapper.unmount()

    // Fresh mount restores settings and reconciles newly added column
    const remount = mount(VDataTable, {
      props: {
        columns: [...columns, { key: 'region', label: '区域' }],
        rows: [{ id: 1, name: 'DeepSeek', protocol: 'openai', status: 'ok', region: 'sh' }],
        columnSettings: true,
        storageKey: key,
      },
    })
    expect(remount.findAll('thead th').map((th) => th.text())).toEqual(['名称', '状态', '区域'])

    // Reset clears localStorage and restores defaults
    await remount.find('.vk-table__settings-btn').trigger('click')
    await nextTick()
    ;(document.body.querySelector('.vk-table__settings-reset') as HTMLButtonElement).click()
    await nextTick()
    expect(remount.findAll('thead th').map((th) => th.text())).toEqual([
      '名称',
      '协议',
      '状态',
      '区域',
    ])
    expect(window.localStorage.getItem(key)).toBeNull()
    remount.unmount()
  })

  it('VDataTable supports scrollX and left/right fixed columns with auto selection/actions pin', () => {
    const wrapper = mount(VDataTable, {
      props: {
        scrollX: 980,
        selectable: true,
        columns: [
          { key: 'title', label: '标题', width: '200px', fixed: 'left' },
          { key: 'type', label: '类型', width: '120px' },
          { key: 'status', label: '状态', width: '110px', fixed: 'right' },
        ],
        rows: [{ id: 1, title: '文章一', type: '深度稿', status: '已发布' }],
      },
      slots: {
        actions: '<button type="button">编辑</button>',
      },
    })

    expect(wrapper.find('.vk-table').attributes('style')).toContain('min-width: 980px')

    const headers = wrapper.findAll('thead th')
    // Selection auto-fixed left at 0px
    expect(headers[0]!.classes()).toContain('vk-table__cell--fixed-left')
    expect(headers[0]!.attributes('style')).toContain('left: 0px')
    // Title fixed left after 40px checkbox column, marked as last left fixed
    expect(headers[1]!.classes()).toContain('vk-table__cell--fixed-left-last')
    expect(headers[1]!.attributes('style')).toContain('left: 40px')
    // Middle column is not fixed
    expect(headers[2]!.classes()).not.toContain('vk-table__cell--fixed')
    // Status fixed right after 96px fallback actions column, marked as first right fixed
    expect(headers[3]!.classes()).toContain('vk-table__cell--fixed-right-first')
    expect(headers[3]!.attributes('style')).toContain('right: 96px')
    // Actions auto-fixed right at 0px
    expect(headers[4]!.classes()).toContain('vk-table__cell--fixed-right')
    expect(headers[4]!.attributes('style')).toContain('right: 0px')

    // Split header & body wrappers sync horizontal scrollLeft
    const headerWrap = wrapper.find('.vk-table-header-wrap').element as HTMLElement
    const bodyWrap = wrapper.find('.vk-table-body-wrap').element as HTMLElement
    bodyWrap.scrollLeft = 120
    bodyWrap.dispatchEvent(new Event('scroll'))
    expect(headerWrap.scrollLeft).toBe(120)
  })

  it('VDataTable shrinks minWidth below static scrollX when columns are hidden', async () => {
    const wrapper = mount(VDataTable, {
      props: {
        scrollX: 960,
        columnSettings: true,
        columns: [
          { key: 'name', label: '名称', width: '160px', fixed: 'left', hideable: false },
          { key: 'colA', label: '列A', width: '240px' },
          { key: 'colB', label: '列B', width: '240px' },
        ],
        rows: [{ id: 1, name: 'A', colA: '1', colB: '2' }],
      },
      slots: {
        actions: '<button type="button">操作</button>',
      },
    })

    expect(wrapper.find('.vk-table').attributes('style')).toContain('min-width: 960px')

    await wrapper.find('.vk-table__settings-btn').trigger('click')
    await nextTick()
    const selectAllCb = document.body.querySelector(
      '.vk-table__settings-header input[type="checkbox"]',
    ) as HTMLInputElement
    selectAllCb.click()
    await nextTick()

    // Only name (160) + actions (96) remain visible -> minWidth shrinks to 256px
    expect(wrapper.find('.vk-table').attributes('style')).toContain('min-width: 256px')
    wrapper.unmount()
  })

  it('VDataTable colgroup keeps non-fixed minWidth columns auto and aligns header scrollbar gutter', async () => {
    const wrapper = mount(VDataTable, {
      props: {
        scrollX: 980,
        selectable: true,
        actionsWidth: '220px',
        columns: [
          { key: 'pinned', label: '标题', minWidth: '180px', fixed: 'left' },
          { key: 'flex', label: '摘要', minWidth: '220px' },
          { key: 'status', label: '状态', width: '104px' },
        ],
        rows: [{ id: 1, pinned: '文章', flex: '内容', status: 'ok' }],
      },
      slots: {
        actions: '<button type="button">编辑</button>',
      },
    })

    const headerCols = wrapper.findAll('.vk-table--header colgroup col')
    const bodyCols = wrapper.findAll('.vk-table--body colgroup col')
    expect(headerCols).toHaveLength(5)
    expect(bodyCols).toHaveLength(5)

    for (const cols of [headerCols, bodyCols]) {
      expect(cols[0]!.attributes('style')).toContain('width: 40px')
      expect(cols[1]!.attributes('style')).toContain('width: 180px')
      expect(cols[2]!.attributes('style')).toBeUndefined()
      expect(cols[3]!.attributes('style')).toContain('width: 104px')
      expect(cols[4]!.attributes('style')).toContain('width: 220px')
    }

    const headerBar = wrapper.find('.vk-table-header-bar')
    expect(headerBar.exists()).toBe(true)
    const headerWrap = headerBar.find('.vk-table-header-wrap')
    expect(headerWrap.exists()).toBe(true)

    const bodyWrapEl = wrapper.find('.vk-table-body-wrap').element as HTMLElement
    Object.defineProperty(bodyWrapEl, 'offsetWidth', { value: 800, configurable: true })
    Object.defineProperty(bodyWrapEl, 'clientWidth', { value: 794, configurable: true })
    await wrapper.setProps({ density: 'compact' })
    await nextTick()
    await nextTick()

    const headerWrapStyle = headerWrap.attributes('style') ?? ''
    expect(headerWrapStyle).toContain('margin-right: 6px')
    expect(headerWrapStyle).not.toContain('padding-right')
    wrapper.unmount()
  })

  it('VCodeBlock toggles copied state and VTree expands & selects nodes', async () => {
    const codeWrapper = mount(VCodeBlock, { props: { code: 'const x = 1', language: 'ts' } })
    await codeWrapper.find('button[aria-label="复制代码"]').trigger('click')
    expect(codeWrapper.text()).toContain('已复制')

    const selectedId = ref<string | number | null>(null)
    const treeWrapper = mount({
      components: { VTree },
      setup: () => ({
        selectedId,
        nodes: [
          {
            id: 'overview',
            label: '概览',
            children: [{ id: 'dashboard', label: '看板' }],
          },
        ],
      }),
      template: '<v-tree v-model:selected-id="selectedId" :nodes="nodes" />',
    })

    expect(treeWrapper.text()).not.toContain('看板')
    await treeWrapper.find('.vk-tree__toggle').trigger('click')
    expect(treeWrapper.text()).toContain('看板')
    await treeWrapper.findAll('.vk-tree__row')[1]!.trigger('click')
    expect(selectedId.value).toBe('dashboard')
  })

  it('VTextClamp detects overflow and supports inline, fade, and popover modes', async () => {
    const inlineWrapper = mount(VTextClamp, {
      props: { text: '这是一段很长的文本内容用于测试多行截断与展开功能', lines: 2, mode: 'fade' },
    })
    const bodyEl = inlineWrapper.find('.vk-clamp__body').element as HTMLElement
    Object.defineProperty(bodyEl, 'clientHeight', { value: 40, configurable: true })
    Object.defineProperty(bodyEl, 'scrollHeight', { value: 96, configurable: true })
    inlineWrapper.vm.recheckOverflow()
    await nextTick()

    expect(inlineWrapper.find('.vk-clamp__mask--surface').exists()).toBe(true)
    const actionBtn = inlineWrapper.find('.vk-clamp__action')
    expect(actionBtn.text()).toContain('展开')

    await actionBtn.trigger('click')
    expect(inlineWrapper.find('.vk-clamp__body').classes()).not.toContain('vk-clamp__body--clamped')
    expect(inlineWrapper.find('.vk-clamp__action').text()).toContain('收起')

    const popWrapper = mount(VTextClamp, {
      props: { text: '完整日志错误内容 detail trace', lines: 1, mode: 'popover' },
    })
    const popBody = popWrapper.find('.vk-clamp__body').element as HTMLElement
    Object.defineProperty(popBody, 'clientHeight', { value: 20, configurable: true })
    Object.defineProperty(popBody, 'scrollHeight', { value: 64, configurable: true })
    popWrapper.vm.recheckOverflow()
    await nextTick()

    await popWrapper.find('.vk-clamp__action').trigger('click')
    await nextTick()
    expect(document.body.textContent).toContain('完整日志错误内容 detail trace')
    popWrapper.unmount()
  })
})
