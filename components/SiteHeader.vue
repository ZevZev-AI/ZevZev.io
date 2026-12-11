<template>
  <header class="hd">
    <div class="container hd__inner">
      <a href="#top" class="hd__brand" aria-label="ZevZev home">
        <svg class="hd__mark" viewBox="0 0 64 64" fill="none" role="img" aria-label="ZevZev">
          <path d="M10 10 H41 V18 L21 38 H10 L30 18 H10 Z" fill="#F2F4F8" />
          <path d="M54 54 H23 V46 L43 26 H54 L34 46 H54 Z" fill="#F2F4F8" />
          <rect x="46" y="10" width="8" height="8" rx="1.5" fill="#4D7CFF" />
          <rect x="10" y="46" width="8" height="8" rx="1.5" fill="#2EE6B8" />
        </svg>
        <span class="hd__name">ZevZev</span>
        <span class="hd__tag mono">zevzev.io/v1</span>
      </a>

      <nav class="hd__nav" aria-label="Primary">
        <a href="#studio">Studio</a>
        <a href="#concept">{{ t.concept }}</a>
        <a href="#architecture">{{ t.arch }}</a>
        <a href="#team">{{ t.team }}</a>
        <a href="#lifecycle">{{ t.lifecycle }}</a>
        <a href="#quickstart">{{ t.quickstart }}</a>
      </nav>

      <div class="hd__actions">
        <div class="hd__lang" role="group" aria-label="Language">
          <button
            type="button"
            :class="{ 'is-active': locale === 'en' }"
            :aria-pressed="locale === 'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
          <button
            type="button"
            :class="{ 'is-active': locale === 'zh' }"
            :aria-pressed="locale === 'zh'"
            @click="setLocale('zh')"
          >
            中文
          </button>
        </div>

        <a class="hd__gh" :href="repo" target="_blank" rel="noopener" aria-label="GitHub">
          <IconGithub />
          <span>GitHub</span>
        </a>

        <a class="btn btn--primary btn--sm" href="#quickstart">{{ t.getStarted }}</a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const repo = 'https://github.com/ZevZev-AI/ZevZev'
const { locale, setLocale } = useLocale()

const copy = {
  en: {
    concept: 'Spec v1',
    arch: '4-Plane OS',
    team: 'Topology',
    modules: 'Platform',
    lifecycle: 'Lifecycle',
    quickstart: 'Quick Start',
    getStarted: 'Get Started'
  },
  zh: {
    concept: '规范 v1',
    arch: '四面架构',
    team: '协同拓扑',
    modules: '平台能力',
    lifecycle: '生命周期',
    quickstart: '快速开始',
    getStarted: '开始使用'
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.hd {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(9, 11, 16, 0.82);
  backdrop-filter: saturate(160%) blur(16px);
  border-bottom: 1px solid var(--border-soft);
}
.hd__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
}
.hd__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.08rem;
  letter-spacing: -0.03em;
}
.hd__mark {
  display: block;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}
.hd__tag {
  font-size: 11px;
  font-weight: 500;
  color: #8dabff;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  border-radius: 5px;
  padding: 2px 7px;
  letter-spacing: 0.01em;
}
.hd__nav {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-dim);
}
.hd__nav a {
  transition: color 140ms ease;
}
.hd__nav a:hover {
  color: var(--text);
}
.hd__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.hd__lang {
  display: inline-flex;
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 7px;
  padding: 2px;
  font-family: var(--font-mono);
  font-size: 11.5px;
}
.hd__lang button {
  background: transparent;
  border: none;
  padding: 4px 8px;
  border-radius: 5px;
  cursor: pointer;
  color: var(--text-faint);
  font-family: inherit;
  font-size: inherit;
  font-weight: 600;
  transition: color 140ms ease, background 140ms ease;
}
.hd__lang button:hover {
  color: var(--text-dim);
}
.hd__lang button.is-active {
  background: var(--bg-elev-2);
  color: var(--text);
}
.hd__gh {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-dim);
  transition: color 140ms ease;
}
.hd__gh:hover {
  color: var(--text);
}
.hd__gh :deep(svg) {
  width: 17px;
  height: 17px;
}
@media (max-width: 920px) {
  .hd__nav {
    display: none;
  }
}
@media (max-width: 560px) {
  .hd__gh span,
  .hd__tag {
    display: none;
  }
}
</style>
