<template>
  <div>
    <ZevRouteShowcase />
    <ZevRouteDeepDive />
    <QuickStart default-tab="zevroute" />
  </div>
</template>

<script setup lang="ts">
useProductSeo({
  path: '/zevroute',
  ogImage: '/og-zevroute.png',
  en: {
    title: 'ZevRoute — Open-Source Scene-Aware AI Gateway with 7-Layer Fallback (Go + etcd)',
    description:
      'Open-source Go + etcd AI gateway that routes by business scene (X-ZR-Scene) instead of raw model names. Features L1–L7 deterministic fallback, cross-protocol OpenAI/Anthropic/Gemini failover, declarative YAML dialects, CEL rules, wazero Wasm plugins, and embedded Console.',
    keywords:
      'ZevRoute, open-source AI gateway, scene-aware LLM routing, 7-layer LLM fallback, cross-protocol AI proxy, OpenAI Anthropic Gemini failover, Go etcd AI gateway, wazero Wasm plugin, CEL error routing, X-ZR-Scene, Apache-2.0',
    ogAlt: 'ZevRoute — Open-Source Scene-Aware AI Gateway with 7-Layer Fallback in Go + etcd'
  },
  zh: {
    title: 'ZevRoute — 按业务场景路由、七层兜底的开源 AI 网关（Go + etcd）',
    description:
      'Apache-2.0 开源高性能 AI 网关：调用方仅需声明业务场景（X-ZR-Scene），内置 L1–L7 系统化七层兜底、同链跨 OpenAI / Anthropic / Gemini 协议无缝切换、声明式 YAML 方言与 CEL 规则、wazero Wasm 沙箱插件、etcd 不可变发布及内嵌可视化控制台。',
    keywords:
      'ZevRoute, 开源 AI 网关, 大模型路由网关, 业务场景路由, 七层兜底, 跨协议容灾, OpenAI Anthropic Gemini 切换, Go etcd AI 网关, wazero Wasm 插件, X-ZR-Scene, Apache-2.0',
    ogAlt: 'ZevRoute — 按业务场景路由、七层兜底的开源 AI 网关'
  },
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ZevZev Open Source', item: 'https://zevzev.io/' },
          { '@type': 'ListItem', position: 2, name: 'ZevRoute', item: 'https://zevzev.io/zevroute' }
        ]
      },
      {
        '@type': 'SoftwareApplication',
        name: 'ZevRoute',
        url: 'https://zevzev.io/zevroute',
        applicationCategory: 'DeveloperApplication, NetworkingApplication',
        operatingSystem: 'Linux, macOS, Docker, Kubernetes',
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        description:
          'High-availability open-source AI gateway written in Go with etcd immutable releases, routing by business scene (X-ZR-Scene) with L1–L7 deterministic fallback, cross-protocol OpenAI/Anthropic/Gemini translation, declarative YAML dialects, and sandboxed wazero WebAssembly plugins.',
        featureList: [
          'Scene-first routing via X-ZR-Scene with per-scene latency budgets, contracts, and priority admission',
          '7-layer deterministic fallback architecture (L1 Admission through L7 Control-Plane Survival)',
          'Transparent cross-protocol failover across OpenAI, Anthropic Messages, Gemini, and self-hosted vLLM/SGLang',
          'Declarative YAML vendor dialects, CEL error classification, and sandboxed wazero Wasm plugins',
          'Immutable etcd v3 releases with zrctl validate/diff/plan/publish/rollback and Last-Known-Good survival',
          'Single Go binary with embedded React Console, Prometheus metrics, attempt traces, and shadow traffic'
        ],
        author: {
          '@type': 'Organization',
          name: 'ZevZev',
          url: 'https://zevzev.io/'
        }
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'ZevRoute Repository',
        codeRepository: 'https://github.com/ZevZev-AI/zevroute',
        programmingLanguage: ['Go', 'TypeScript', 'WebAssembly'],
        license: 'https://www.apache.org/licenses/LICENSE-2.0'
      }
    ]
  }
})
</script>
