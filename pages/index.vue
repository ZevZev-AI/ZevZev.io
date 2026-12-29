<template>
  <div>
    <EcosystemHubHero />
    <BotFirstNetworkSection />
    <ArchitectureSection />
    <QuickStart default-tab="cli" />
    <PrinciplesSection />
  </div>
</template>

<script setup lang="ts">
useProductSeo({
  path: '/',
  ogImage: '/og-home.png',
  en: {
    title: 'ZevZev — Bot-First Collaboration Network & Local-First Open-Source Stack (Core, Studio, ZevRoute)',
    description:
      'The open-source foundation for AI-native organizations: Employee as Code (ZevZev Core), Primary Bot & Local-First Cross-Agent Memory workbench (ZevZev Studio), and scene-aware L1–L7 fallback AI gateway (ZevRoute).',
    keywords:
      'ZevZev, Bot-First Collaboration Network, A2A H2A A2H H2H, Local-First Cross-Agent Memory, Employee as Code, Intelligent Organization OS, zevzev.io/v1, ZevZev Core, ZevZev Studio, ZevRoute, Apache-2.0',
    ogAlt: 'ZevZev Open Source Triad — Bot-First Collaboration Network & Local-First Stack'
  },
  zh: {
    title: 'ZevZev 开源生态 — Bot-First 智能组织协作网络与本地优先三大底座（Core / Studio / ZevRoute）',
    description:
      '面向 AI 原生组织的 Apache-2.0 开源基础设施：以 ZevZev Core 定义员工即代码（zevzev.io/v1），以 ZevZev Studio 承载前置数字分身与 Local-First 跨 Agent 记忆中枢（原始对话零上传），以 ZevRoute 提供七层兜底场景路由网关。',
    keywords:
      'ZevZev, Bot-First 组织协作网络, A2A H2A A2H H2H, Local-First 跨 Agent 记忆中枢, 员工即代码, 智能组织操作系统, zevzev.io/v1, ZevZev Core, ZevZev Studio, ZevRoute, Apache-2.0',
    ogAlt: 'ZevZev 开源三件套 — Bot-First 协作网络与 Local-First 智能组织底座'
  },
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://zevzev.io/#organization',
        name: 'ZevZev',
        url: 'https://zevzev.io/',
        logo: 'https://zevzev.io/favicon.svg',
        sameAs: [
          'https://github.com/ZevZev-AI',
          'https://zevzev.ai',
          'https://zevzev.cn'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://zevzev.io/#website',
        url: 'https://zevzev.io/',
        name: 'ZevZev Open Source',
        publisher: { '@id': 'https://zevzev.io/#organization' },
        inLanguage: ['en', 'zh-CN']
      },
      {
        '@type': 'ItemList',
        name: 'ZevZev Open-Source Stack',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'ZevZev Core',
            url: 'https://zevzev.io/core',
            description: 'Employee as Code (zevzev.io/v1) specification, Dual-Track Harness, zev CLI and zevd daemon.'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'ZevZev Studio',
            url: 'https://zevzev.io/studio',
            description: 'Open-source Primary Bot & Local-First Cross-Agent Memory workbench uniting Office Folder mode with Git Worktree engineering mode.'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'ZevRoute',
            url: 'https://zevzev.io/zevroute',
            description: 'Scene-aware open-source AI gateway in Go + etcd with 7-layer deterministic fallback and cross-protocol routing.'
          }
        ]
      }
    ]
  }
})
</script>
