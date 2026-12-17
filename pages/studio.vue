<template>
  <div>
    <StudioShowcase />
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
    title: 'ZevZev Studio — Open-Source Dual-Mode Human + AI Workbench (Office & Git Worktree)',
    description:
      'Open-source Desktop & Web workbench for collaborating with digital employees. Switch seamlessly between zero-terminal Office Folder mode for business teams and isolated Git Worktrees with PTY terminals & SSH remote dev for engineers.',
    keywords:
      'ZevZev Studio, open-source AI workbench, multi-agent workspace, Git worktree AI coding, office folder AI assistant, human approval gates, single-user SSH AI IDE, Electron Web workbench, zevzev.io/v1',
    ogAlt: 'ZevZev Studio — Open-Source Dual-Mode Workbench for Office Folders and Git Worktrees'
  },
  zh: {
    title: 'ZevZev Studio — 开源双模式人机协同工作台（办公目录 + 研发 Git Worktree）',
    description:
      '基于 Apache-2.0 开源的桌面端与 Web 人机工作台：为白领办公团队提供零黑框的「办公目录模式」，同时为研发工程师提供隔离 Git Worktree、内置 PTY 终端、单人 SSH 远程开发与可视化 Employee YAML 调试。',
    keywords:
      'ZevZev Studio, 开源 AI 工作台, 多智能体协作, Git Worktree AI 编程, 办公目录 AI 助手, 人工审批门禁, SSH 远程开发, Electron Web 工作台, zevzev.io/v1',
    ogAlt: 'ZevZev Studio — 融合白领办公目录与研发 Git Worktree 的开源人机工作台'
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
          'Open-source local-first dual-mode Human + AI workbench uniting Office Folder spaces for business teams with Git Worktree isolation, built-in PTY terminals, and single-user SSH remote workspaces for engineers.',
        featureList: [
          'Dual workspace modes: zero-terminal Office Folder mode & isolated Git Worktree dev mode',
          'Multi-employee collaboration topology (ZevLead, ZevDev, ZevOps, ZevData, ZevDesk) with shared blackboard and file claims',
          'Visual zevzev.io/v1 Employee YAML inspector and one-click manifest export',
          'Runtime-neutral execution mixing OpenAI-compatible APIs, local Ollama, and CLI coding agents',
          'Built-in single-user SSH remote workspace support across macOS, Linux, and Windows'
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
