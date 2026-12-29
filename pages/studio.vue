<template>
  <div>
    <StudioShowcase />
    <BotFirstNetworkSection />
    <TeamTopologySection />
    <FeatureGrid />
    <QuickStart default-tab="studio" />
  </div>
</template>

<script setup lang="ts">
useProductSeo({
  path: '/studio',
  ogImage: '/og-studio.png',
  en: {
    title: 'ZevZev Studio — Primary Bot Workbench, Local-First Cross-Agent Memory & Dual-Mode Spaces',
    description:
      'Open-source Desktop & Web workbench uniting a Local-First Cross-Agent Memory Hub (L0/L1/L2, zero raw cloud upload), your Bot-First Primary Bot host (A2A · H2A · A2H · H2H), zero-terminal Office Folders, and isolated Git Worktrees with PTY terminals & Solo SSH.',
    keywords:
      'ZevZev Studio, Primary Bot, Bot-First collaboration, A2A H2A A2H H2H, Local-First Cross-Agent Memory, local MCP memory, Git worktree AI workbench, office folder AI assistant, Escalation Inbox, zevzev.io/v1',
    ogAlt: 'ZevZev Studio — Primary Bot Host, Local-First Cross-Agent Memory Hub & Dual-Mode Workbench'
  },
  zh: {
    title: 'ZevZev Studio — 前置数字分身宿主、Local-First 跨 Agent 记忆中枢与双模式工作台',
    description:
      '基于 Apache-2.0 开源的桌面端与 Web 工作台：承载成员前置数字分身（Primary Bot）与 Local-First 跨 Agent 记忆中枢（原始对话 100% 留存本机 SQLite FTS5 + 内置本地 MCP），原生融合白领办公目录与研发 Git Worktree、PTY 终端与单人 SSH 远程开发。',
    keywords:
      'ZevZev Studio, 前置数字分身, Bot-First 组织协作网络, A2A H2A A2H H2H, Local-First 跨 Agent 记忆中枢, 本地 MCP 记忆, Git Worktree AI 工作台, 办公目录模式, 求助收件箱, zevzev.io/v1',
    ogAlt: 'ZevZev Studio — 融合前置分身、本机零上传跨 Agent 记忆与办公/研发双模式的开源工作台'
  },
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ZevZev Open Source', item: 'https://zevzev.io/' },
          { '@type': 'ListItem', position: 2, name: 'ZevZev Studio', item: 'https://zevzev.io/studio' }
        ]
      },
      {
        '@type': 'SoftwareApplication',
        name: 'ZevZev Studio',
        url: 'https://zevzev.io/studio',
        applicationCategory: 'DeveloperApplication, BusinessApplication',
        operatingSystem: 'macOS, Linux, Windows, Web',
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        description:
          'Open-source local-first workbench hosting each member’s Primary Bot and Local-First Cross-Agent Memory Hub (L0/L1/L2), uniting zero-terminal Office Folder spaces for business teams with Git Worktree isolation, PTY terminals, and single-user SSH remote workspaces for engineers.',
        featureList: [
          'Local-First Cross-Agent Memory Hub (L0 on-device SQLite FTS5 + built-in local MCP zev_memory_search, zero raw cloud upload)',
          'Primary Bot host for Bot-First Org Collaboration (A2A · H2A · A2H · H2H) with [ESCALATE] Evidence + Draft protocol',
          'Dual workspace modes: zero-terminal Office Folder mode & isolated Git Worktree dev mode',
          'Multi-employee collaboration topology (ZevLead, ZevDev, ZevOps, ZevData, ZevDesk) with shared blackboard and file claims',
          'Visual zevzev.io/v1 Employee YAML inspector, runtime-neutral API + CLI execution, and Solo SSH remote dev'
        ],
        author: {
          '@type': 'Organization',
          name: 'ZevZev',
          url: 'https://zevzev.io/'
        }
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'ZevZev Studio Repository',
        codeRepository: 'https://github.com/ZevZev-AI/zevzev-studio',
        programmingLanguage: ['TypeScript', 'Vue', 'Go'],
        license: 'https://www.apache.org/licenses/LICENSE-2.0'
      }
    ]
  }
})
</script>
