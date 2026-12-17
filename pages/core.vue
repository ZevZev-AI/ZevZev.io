<template>
  <div>
    <HeroSection />
    <ConceptSection />
    <LifecycleFlow />
    <FlagshipZevOps />
    <QuickStart default-tab="cli" />
  </div>
</template>

<script setup lang="ts">
useProductSeo({
  path: '/core',
  ogImage: '/og-core.png',
  en: {
    title: 'ZevZev Core — Employee as Code (zevzev.io/v1) & Dual-Track Harness',
    description:
      'Define, deploy, evaluate, and govern digital employees as versioned YAML manifests under the Apache-2.0 zevzev.io/v1 spec. Includes zev CLI, outbound-only zevd daemon, native governed harness, and pluggable external CLI adapters.',
    keywords:
      'ZevZev Core, Employee as Code, zevzev.io/v1, declarative AI employee YAML, AI agent evaluation harness, dual-track harness, AI SRE ZevOps, zev CLI, zevd daemon, GitOps AI agents, Apache-2.0',
    ogAlt: 'ZevZev Core — Employee as Code (zevzev.io/v1) Open Specification & Dual-Track Harness'
  },
  zh: {
    title: 'ZevZev Core — 员工即代码（zevzev.io/v1）开放规范与双轨执行内核',
    description:
      '基于 Apache-2.0 开源的 zevzev.io/v1 协议，将数字员工定义、编排、评测与审批门禁代码化。包含 zev CLI、零入站出站型 zevd 守护进程、原生受治理执行内核与可插拔外部 CLI 适配层。',
    keywords:
      'ZevZev Core, 员工即代码, zevzev.io/v1, 声明式数字员工 YAML, AI Agent 评测, 双轨 Harness, AI SRE ZevOps, zev CLI, zevd, Apache-2.0',
    ogAlt: 'ZevZev Core — 员工即代码（zevzev.io/v1）规范与双轨执行内核'
  },
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ZevZev Open Source', item: 'https://zevzev.io/' },
          { '@type': 'ListItem', position: 2, name: 'ZevZev Core', item: 'https://zevzev.io/core' }
        ]
      },
      {
        '@type': 'SoftwareApplication',
        name: 'ZevZev Core',
        alternateName: 'zevzev.io/v1',
        url: 'https://zevzev.io/core',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows',
        softwareVersion: 'v1',
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        description:
          'Open specification (zevzev.io/v1), Dual-Track Execution Harness, zev CLI, and zevd local control-plane daemon for Employee as Code.',
        featureList: [
          'Declarative Employee v1 YAML manifests (employee.yaml + SOUL.md + skills + drills)',
          'Dual-Track Harness: Native governed runtime + pluggable external CLI adapters',
          'Human-in-the-loop approval gates and durable pause/resume execution',
          'Built-in evaluation suite (zev eval) and Run-to-Drill regression recording',
          'Outbound-only zevd daemon with zero inbound ports'
        ],
        author: {
          '@type': 'Organization',
          name: 'ZevZev',
          url: 'https://zevzev.io/'
        }
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'ZevZev Core Repository',
        codeRepository: 'https://github.com/ZevZev-AI/ZevZev',
        programmingLanguage: ['Go', 'YAML'],
        license: 'https://www.apache.org/licenses/LICENSE-2.0'
      }
    ]
  }
})
</script>
