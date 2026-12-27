import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'vork-ui',
  description: '零第三方运行时依赖的 Vue 3 UI 组件库与 SVG 图标动效体系',
  outDir: '../dist',
  cleanUrls: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]],
  vite: {
    ssr: {
      noExternal: ['vork-ui'],
    },
    server: {
      host: '127.0.0.1',
      port: 5176,
    },
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'vork-ui',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    socialLinks: [{ icon: 'github', link: 'https://github.com/skyiimaple/vork-ui' }],
    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '^/guide/' },
      { text: '组件', link: '/components/overview', activeMatch: '^/components/' },
      { text: 'AI 组件', link: '/ai/overview', activeMatch: '^/ai/' },
      { text: '图标与动效', link: '/icons/', activeMatch: '^/icons/' },
      { text: '组合式函数', link: '/composables/use-theme', activeMatch: '^/composables/' },
      { text: '发版日志', link: '/guide/changelog', activeMatch: '^/guide/changelog' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '主题与设计令牌', link: '/guide/theming' },
            { text: '发版日志', link: '/guide/changelog' },
          ],
        },
        {
          text: '延伸阅读',
          items: [
            { text: '组件总览', link: '/components/overview' },
            { text: '图标与动效 SVG', link: '/icons/' },
            { text: '组合式函数', link: '/composables/use-theme' },
          ],
        },
      ],
      '/icons/': [
        {
          text: '图标与动效',
          items: [
            { text: '图标库与动效 SVG', link: '/icons/' },
            { text: 'VIcon & VMotionSvg', link: '/icons/#vicon-静态与动态图标' },
            { text: '自定义图标与安全消毒', link: '/icons/#自定义注册与安全消毒' },
          ],
        },
      ],
      '/composables/': [
        {
          text: '组合式函数',
          items: [
            { text: 'useTheme 主题管理', link: '/composables/use-theme' },
            { text: 'useToast 全局轻提示', link: '/composables/use-toast' },
            { text: 'useMessage 全局消息', link: '/composables/use-message' },
            { text: 'useConfirm 命令式确认框', link: '/composables/use-confirm' },
            { text: 'useVirtualList 虚拟滚动', link: '/composables/use-virtual-list' },
            { text: 'useAiStream 流式状态管理', link: '/ai/use-ai-stream' },
          ],
        },
      ],
      '/ai/': [
        {
          text: 'AI 套件',
          items: [{ text: '总览与工作台演示', link: '/ai/overview' }],
        },
        {
          text: '对话与输入',
          collapsed: false,
          items: [
            { text: 'VAiBubble 对话气泡', link: '/ai/bubble' },
            { text: 'VAiComposer 输入发送器', link: '/ai/composer' },
            { text: 'VAiPrompts 快捷提示词', link: '/ai/prompts' },
            { text: 'VAiActionBar 消息操作栏', link: '/ai/action-bar' },
          ],
        },
        {
          text: 'Agent 推理与协作',
          collapsed: false,
          items: [
            { text: 'VAiThinking 深度思考', link: '/ai/thinking' },
            { text: 'VAiToolCall 工具调用', link: '/ai/tool-call' },
            { text: 'VAiSources 引用来源', link: '/ai/sources' },
            { text: 'VAiApprovalCard 审批确认卡', link: '/ai/approval-card' },
          ],
        },
        {
          text: '会话、模型与流式',
          collapsed: false,
          items: [
            { text: 'VAiConversations 会话列表', link: '/ai/conversations' },
            { text: 'VAiModelPicker 模型选择器', link: '/ai/model-picker' },
            { text: 'VAiModelSettings 模型设置', link: '/ai/model-settings' },
            { text: 'useAiStream 流式状态管理', link: '/ai/use-ai-stream' },
          ],
        },
      ],
      '/components/': [
        {
          text: '总览',
          items: [{ text: '组件总览', link: '/components/overview' }],
        },
        {
          text: '布局与壳层',
          collapsed: false,
          items: [
            { text: 'VAppShell 应用壳层', link: '/components/app-shell' },
            { text: 'VSidebar & VTopbar', link: '/components/sidebar-topbar' },
          ],
        },
        {
          text: '基础与表单',
          collapsed: false,
          items: [
            { text: 'VButton & VIconButton', link: '/components/button' },
            { text: 'VInput & VTextarea', link: '/components/input' },
            { text: 'VSelect 选择器', link: '/components/select' },
            { text: 'VDatePicker 日期选择', link: '/components/date-picker' },
            { text: 'VCheckbox & VSwitch', link: '/components/selection' },
            { text: 'VFormField 表单项', link: '/components/form-field' },
            { text: 'VFileDropzone 文件上传', link: '/components/file-dropzone' },
          ],
        },
        {
          text: '导航与主题',
          collapsed: false,
          items: [
            { text: 'VThemeToggle 主题切换', link: '/components/theme-toggle' },
            { text: 'VSegmented & VTabs', link: '/components/tabs' },
            { text: 'VFilterPills 筛选胶囊', link: '/components/filter-pills' },
            { text: 'VCollapsible 折叠面板', link: '/components/collapsible' },
            { text: 'VBreadcrumb 面包屑', link: '/components/breadcrumb' },
            { text: 'VPagination 分页', link: '/components/pagination' },
            { text: 'VTree 树形控件', link: '/components/tree' },
          ],
        },
        {
          text: '数据展示',
          collapsed: false,
          items: [
            { text: 'VAvatar & VAvatarGroup', link: '/components/avatar' },
            { text: 'VCard & VStatCard', link: '/components/card' },
            { text: 'VBadge & VTag', link: '/components/badge-tag' },
            { text: 'VDataTable 数据表格', link: '/components/data-table' },
            { text: 'VVirtualList 虚拟列表', link: '/components/virtual-list' },
            { text: 'VLikeButton & 评论/文章导航', link: '/components/blog-engagement' },
            { text: 'VProgressBar & VSkeleton', link: '/components/progress-skeleton' },
            { text: 'VCodeBlock & VTextClamp', link: '/components/code-text' },
            { text: 'VEmptyState 空状态', link: '/components/empty-state' },
          ],
        },
        {
          text: '浮层与反馈',
          collapsed: false,
          items: [
            { text: 'VModal & VConfirmDialog', link: '/components/modal' },
            { text: 'VDrawer 抽屉', link: '/components/drawer' },
            { text: 'VPopover & VDropdown', link: '/components/popover-dropdown' },
            { text: 'VContextMenu 右键菜单', link: '/components/context-menu' },
            { text: 'VTooltip 文字提示', link: '/components/tooltip' },
            { text: 'VCommandPalette 命令面板', link: '/components/command-palette' },
            { text: 'VToastHost 轻提示', link: '/components/toast' },
            { text: 'VMessageHost 全局消息', link: '/components/message' },
          ],
        },
      ],
    },
  },
})
