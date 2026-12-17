<template>
  <footer class="ft">
    <div class="ft__grid" aria-hidden="true" />
    <div class="container ft__inner">
      <div class="ft__cta">
        <span class="eyebrow">{{ t.eyebrow }}</span>
        <h2 class="ft__cta-title">{{ t.ctaTitle }}</h2>
        <p class="ft__cta-sub">{{ t.ctaSub }}</p>
        <div class="ft__cta-actions">
          <a class="btn btn--primary" href="#quickstart">{{ t.getStarted }}</a>
          <a class="btn btn--ghost" :href="repo" target="_blank" rel="noopener">
            <IconGithub />
            {{ t.viewGithub }}
          </a>
          <a class="btn btn--ghost" href="https://zevzev.ai" target="_blank" rel="noopener">
            {{ t.enterpriseCta }} →
          </a>
        </div>
      </div>

      <div class="ft__bar">
        <div class="ft__brand">
          <svg class="ft__mark" viewBox="0 0 64 64" fill="none" role="img" aria-label="ZevZev">
            <path d="M10 10 H41 V18 L21 38 H10 L30 18 H10 Z" fill="#F2F4F8" />
            <path d="M54 54 H23 V46 L43 26 H54 L34 46 H54 Z" fill="#F2F4F8" />
            <rect x="46" y="10" width="8" height="8" rx="1.5" fill="#4D7CFF" />
            <rect x="10" y="46" width="8" height="8" rx="1.5" fill="#2EE6B8" />
          </svg>
          <span class="ft__wordmark">ZevZev</span>
          <span class="ft__sep" aria-hidden="true">/</span>
          <span class="mono ft__meta">{{ t.meta }}</span>
        </div>

        <div class="ft__links">
          <a :href="repo" target="_blank" rel="noopener">ZevZev Core</a>
          <a :href="studioRepo" target="_blank" rel="noopener">ZevZev Studio</a>
          <a :href="routeRepo" target="_blank" rel="noopener">ZevRoute</a>
          <a href="https://zevzev.ai" target="_blank" rel="noopener">zevzev.ai</a>
          <a href="https://zevzev.cn" target="_blank" rel="noopener">zevzev.cn</a>
          <span class="ft__copy">© {{ year }} GigaValue</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const repo = 'https://github.com/ZevZev-AI/ZevZev'
const studioRepo = 'https://github.com/ZevZev-AI/zevzev-studio'
const routeRepo = 'https://github.com/ZevZev-AI/zevroute'
const year = new Date().getFullYear()
const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'ZevZev Open Core · Apache-2.0',
    ctaTitle: 'Organizations that never clock out.',
    ctaSub:
      'Start locally with the open zevzev.io/v1 specification and ZevZev Studio — upgrade seamlessly to shared node pools and enterprise governance when your team scales.',
    getStarted: 'Quick Start',
    viewGithub: 'View on GitHub',
    enterpriseCta: 'Enterprise Platform',
    meta: 'Employee as Code · zevzev.io/v1'
  },
  zh: {
    eyebrow: 'ZevZev 开源底座 · Apache-2.0',
    ctaTitle: '让组织，日夜生长。',
    ctaSub:
      '从本地优先的 zevzev.io/v1 规范与 ZevZev Studio 起步；当团队扩大时，无缝升级至企业级共享异构节点池、统一凭据池与全链路治理。',
    getStarted: '快速开始',
    viewGithub: '访问 GitHub',
    enterpriseCta: '企业版平台',
    meta: '员工即代码 · zevzev.io/v1'
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.ft {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--border);
  padding: 96px 0 44px;
  background: var(--bg);
}
.ft__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 0%, #000 10%, transparent 75%);
  pointer-events: none;
}
.ft__inner {
  position: relative;
}
.ft__cta {
  text-align: center;
  max-width: 680px;
  margin: 0 auto 76px;
}
.ft__cta-title {
  font-size: clamp(1.9rem, 3.8vw, 2.85rem);
  letter-spacing: -0.035em;
}
.ft__cta-sub {
  margin-top: 16px;
  color: var(--text-dim);
  font-size: 1rem;
  line-height: 1.65;
}
.ft__cta-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
  flex-wrap: wrap;
}
.ft__cta-actions :deep(svg) {
  width: 17px;
  height: 17px;
}
.ft__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 28px;
  border-top: 1px solid var(--border-soft);
  font-size: 0.86rem;
  color: var(--text-faint);
}
.ft__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.ft__mark {
  display: block;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}
.ft__wordmark {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text);
  font-size: 0.98rem;
  letter-spacing: -0.02em;
}
.ft__sep {
  color: var(--border-strong);
}
.ft__meta {
  font-size: 12px;
  color: var(--text-faint);
}
.ft__links {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.ft__links a {
  color: var(--text-dim);
  transition: color 140ms ease;
}
.ft__links a:hover {
  color: var(--text);
}
.ft__copy {
  color: var(--text-faint);
}
</style>
