<template>
  <footer class="ft">
    <div class="container">
      <div class="ft__cta">
        <h2 class="ft__cta-title">{{ t.ctaTitle }}</h2>
        <div class="ft__cta-actions">
          <a class="btn btn--primary" href="#quickstart">{{ t.getStarted }}</a>
          <a class="btn btn--ghost" :href="repo" target="_blank" rel="noopener">
            <IconGithub />
            {{ t.viewGithub }}
          </a>
        </div>
      </div>

      <div class="ft__bar">
        <div class="ft__brand">
          <svg class="ft__mark" viewBox="0 0 64 64" fill="none" role="img" aria-label="ZevZev logo">
            <path d="M10 10 H41 V18 L21 38 H10 L30 18 H10 Z" fill="#F2F4F8" />
            <path d="M54 54 H23 V46 L43 26 H54 L34 46 H54 Z" fill="#F2F4F8" />
            <rect x="46" y="10" width="8" height="8" rx="1.5" fill="#4D7CFF" />
            <rect x="10" y="46" width="8" height="8" rx="1.5" fill="#2EE6B8" />
          </svg>
          <span>ZevZev</span>
        </div>
        <div class="ft__meta mono">{{ t.meta }}</div>
        <div class="ft__links">
          <a :href="repo" target="_blank" rel="noopener">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href="https://zevzev.ai" target="_blank" rel="noopener">{{ t.enterprise }}</a>
          <span aria-hidden="true">·</span>
          <span>© {{ year }} GigaValue</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const repo = 'https://github.com/ZevZev-AI/ZevZev'
const year = new Date().getFullYear()
const { locale } = useLocale()

const copy = {
  en: {
    ctaTitle: 'Create your first digital employee in minutes.',
    getStarted: 'Get Started',
    viewGithub: 'View on GitHub',
    meta: 'Open-source · Local-first · Apache-2.0',
    enterprise: 'Enterprise'
  },
  zh: {
    ctaTitle: '几分钟创建你的第一个数字员工。',
    getStarted: '开始使用',
    viewGithub: '在 GitHub 查看',
    meta: '开源 · 本地优先 · Apache-2.0',
    enterprise: '企业版'
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.ft {
  border-top: 1px solid var(--border-soft);
  padding: 80px 0 40px;
}
.ft__cta {
  text-align: center;
  padding: 40px 24px 56px;
}
.ft__cta-title {
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  max-width: 620px;
  margin: 0 auto 26px;
}
.ft__cta-actions {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}
.ft__cta-actions :deep(svg) {
  width: 17px;
  height: 17px;
}
.ft__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 30px;
  border-top: 1px solid var(--border-soft);
  flex-wrap: wrap;
}
.ft__brand {
  display: flex;
  align-items: center;
  gap: 9px;
  font-weight: 650;
}
.ft__mark {
  display: block;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}
.ft__meta {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text-faint);
}
.ft__links {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--text-dim);
}
.ft__links a:hover {
  color: var(--text);
}
@media (max-width: 640px) {
  .ft__bar {
    justify-content: center;
    text-align: center;
  }
}
</style>
