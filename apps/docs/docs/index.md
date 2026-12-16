---
layout: home

hero:
  name: vork-ui
  text: 零第三方运行时依赖的 Vue 3 组件库
  tagline: Warm Studio × Obsidian 双主题设计令牌、十字交点可折叠应用壳层（VAppShell）、49 个业务与 AI 组件、179 个内置静态 & 动效 SVG 图标。
  image:
    src: /logo.svg
    alt: vork-ui Logo
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 浏览组件 (49)
      link: /components/overview
    - theme: alt
      text: AI 组件套件
      link: /ai/overview
    - theme: alt
      text: 图标与动效
      link: /icons/

features:
  - title: 零第三方运行时依赖
    details: 仅声明 vue >= 3.5.0 peerDependency，不捆绑任何第三方 UI 或图标运行时包，支持 Tree-Shaking 按需导入。
  - title: Warm Studio × Obsidian 双主题
    details: 基于 --vk-* CSS 变量构建暖色调工作室浅色主题与深邃黑曜石暗色主题，通过 [data-theme="dark"] 或 .dark 一键切换。
  - title: 十字交点折叠应用壳层
    details: VAppShell 在 54px 顶栏线与侧栏分隔线交点处放置交互式圆形把手，支持 hidden（0px 完全隐藏）与 rail（64px 图标轨）及 ⌘B 快捷键。
  - title: 安全 SVG 图标与动效体系
    details: 内置 165 个纯 VNode 静态图标与 14 个动效 SVG，内置白名单 XSS 消毒与实例级 ID / @keyframes 作用域隔离。
  - title: 完整的 TypeScript 类型推导
    details: 所有组件 Props、Events、Slots 与 Composables 均附带严格 TypeScript 类型导出，开箱即享 IDE 补全。
  - title: 覆盖全站业务与 AI 场景
    details: 涵盖布局壳层、表单表格、浮层反馈以及对话气泡、深度思考、工具调用、引用来源、审批卡与流式调度等 AI 套件。
---
