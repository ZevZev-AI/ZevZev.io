<template>
  <div>
    <EcosystemHubHero />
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
    title: 'ZevZev — Open-Source Stack for Intelligent Organizations (Core, Studio, ZevRoute)',
    description:
      'Build governed digital employee teams with the Apache-2.0 ZevZev open-source triad: ZevZev Core (zevzev.io/v1 Employee as Code), ZevZev Studio (office & Git worktree workbench), and ZevRoute (scene-aware AI gateway with 7-layer fallback).',
    keywords:
      'ZevZev, Employee as Code, Intelligent Organization OS, open source AI agent platform, digital employees, zevzev.io/v1, ZevZev Core, ZevZev Studio, ZevRoute, AI gateway, Apache-2.0',
    ogAlt: 'ZevZev Open Source Triad — ZevZev Core, ZevZev Studio, and ZevRoute'
  },
  zh: {
    title: 'ZevZev 开源生态 — 智能组织三大底座（Core / Studio / ZevRoute）',
    description:
      '以 Apache-2.0 协议开源的智能组织基础设施三件套：ZevZev Core（zevzev.io/v1 员工即代码规范与双轨内核）、ZevZev Studio（白领与研发双模式工作台）与 ZevRoute（按业务场景路由的七层兜底 AI 网关）。',
    keywords:
      'ZevZev, 员工即代码, 智能组织操作系统, 开源数字员工, zevzev.io/v1, ZevZev Core, ZevZev Studio, ZevRoute, 开源 AI 网关, Apache-2.0',
    ogAlt: 'ZevZev 开源三件套 — ZevZev Core、ZevZev Studio 与 ZevRoute'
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
            description: 'Open-source dual-mode Human + AI workbench with Office Folder mode and Git Worktree engineering mode.'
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
