import { defineConfig } from 'vitepress'

const base = `${(process.env.PAGES_BASE_PATH ?? '').replace(/\/$/, '')}/`

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'ConvFusion 使用手册',
  description: 'ConvFusion for Codex 的安装、工作区、研究流程、工作台与 GPU 主机使用指南',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}convfusion.svg` }]],
  themeConfig: {
    logo: '/convfusion.svg',
    nav: [
      { text: 'Codex 手册', link: '/codex/' },
      { text: '快速开始', link: '/codex/quick-start' },
      { text: '常见问题', link: '/codex/troubleshooting' },
    ],
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: 'Codex 手册概览', link: '/codex/' },
          { text: '安装与更新', link: '/codex/install' },
          { text: '创建第一个研究项目', link: '/codex/quick-start' },
        ],
      },
      {
        text: '在 Codex 中做研究',
        items: [
          { text: '工作区与研究资料', link: '/codex/workspace' },
          { text: '研究流程与成果', link: '/codex/research-workflow' },
          { text: '决策辅助与自动推进', link: '/codex/decision-and-continuation' },
        ],
      },
      {
        text: '工作台',
        items: [
          { text: '工作台与研究进展', link: '/codex/workbench' },
          { text: 'GPU 主机', link: '/codex/gpu-hosts' },
          { text: '账号、研究网络与同步', link: '/codex/research-network' },
          { text: '常见问题', link: '/codex/troubleshooting' },
        ],
      },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索手册', buttonAriaLabel: '搜索手册' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '返回',
            noResultsText: '没有找到匹配的内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    outline: { label: '本页目录', level: [2, 3] },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    langMenuLabel: '语言',
  },
})
