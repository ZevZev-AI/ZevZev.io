<template>
  <header class="hd">
    <div class="container hd__inner">
      <NuxtLink to="/" class="hd__brand" aria-label="ZevZev Open Source Home">
        <svg class="hd__mark" viewBox="0 0 64 64" fill="none" role="img" aria-label="ZevZev">
          <path d="M10 10 H41 V18 L21 38 H10 L30 18 H10 Z" fill="#F2F4F8" />
          <path d="M54 54 H23 V46 L43 26 H54 L34 46 H54 Z" fill="#F2F4F8" />
          <rect x="46" y="10" width="8" height="8" rx="1.5" fill="#4D7CFF" />
          <rect x="10" y="46" width="8" height="8" rx="1.5" fill="#2EE6B8" />
        </svg>
        <span class="hd__name">ZevZev</span>
        <span class="hd__tag mono">zevzev.io</span>
      </NuxtLink>

      <nav class="hd__nav" aria-label="Primary">
        <NuxtLink to="/" class="hd__link" :class="{ 'is-active': isExact('/') }">{{ t.overview }}</NuxtLink>
        <NuxtLink to="/core" class="hd__link" :class="{ 'is-active': isRoute('/core') }">Core</NuxtLink>
        <NuxtLink to="/studio" class="hd__link" :class="{ 'is-active': isRoute('/studio') }">Studio</NuxtLink>
        <NuxtLink to="/zevroute" class="hd__link" :class="{ 'is-active': isRoute('/zevroute') }">ZevRoute</NuxtLink>
        <a href="#quickstart" class="hd__link">{{ t.quickstart }}</a>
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

        <a class="hd__gh" :href="currentRepo" target="_blank" rel="noopener" aria-label="GitHub">
          <IconGithub />
          <span>GitHub</span>
        </a>

        <a class="btn btn--primary btn--sm" href="#quickstart">{{ t.getStarted }}</a>
      </div>
    </div>

    <nav class="hd__mobile-nav" aria-label="Mobile sections">
      <div class="container hd__mobile-inner">
        <NuxtLink to="/" class="hd__mlink" :class="{ 'is-active': isExact('/') }">{{ t.overview }}</NuxtLink>
        <NuxtLink to="/core" class="hd__mlink" :class="{ 'is-active': isRoute('/core') }">Core</NuxtLink>
        <NuxtLink to="/studio" class="hd__mlink" :class="{ 'is-active': isRoute('/studio') }">Studio</NuxtLink>
        <NuxtLink to="/zevroute" class="hd__mlink" :class="{ 'is-active': isRoute('/zevroute') }">ZevRoute</NuxtLink>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale, setLocale } = useLocale()

function normalizePath(p: string) {
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p
}

function isExact(target: string) {
  return normalizePath(route.path) === target
}

function isRoute(target: string) {
  const cur = normalizePath(route.path)
  return cur === target || cur.startsWith(`${target}/`)
}

const currentRepo = computed(() => {
  if (isRoute('/studio')) return 'https://github.com/ZevZev-AI/zevzev-studio'
  if (isRoute('/zevroute')) return 'https://github.com/ZevZev-AI/zevroute'
  if (isRoute('/core')) return 'https://github.com/ZevZev-AI/ZevZev'
  return 'https://github.com/ZevZev-AI'
})

const copy = {
  en: {
    overview: 'Overview',
    quickstart: 'Quick Start',
    getStarted: 'Get Started'
  },
  zh: {
    overview: '总览',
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
  background: rgba(9, 11, 16, 0.86);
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
  gap: 6px;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-dim);
}
.hd__link {
  padding: 6px 11px;
  border-radius: 7px;
  border: 1px solid transparent;
  transition: color 140ms ease, background 140ms ease, border-color 140ms ease;
}
.hd__link:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.03);
}
.hd__link.is-active {
  color: #ffffff;
  background: var(--accent-dim);
  border-color: var(--accent-border);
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
.hd__mobile-nav {
  display: none;
  border-top: 1px solid var(--border-soft);
  background: rgba(9, 11, 16, 0.94);
}
.hd__mobile-inner {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 8px;
  padding-bottom: 8px;
  overflow-x: auto;
}
.hd__mlink {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-dim);
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  white-space: nowrap;
}
.hd__mlink.is-active {
  color: #ffffff;
  background: var(--accent-dim);
  border-color: var(--accent-border);
}
@media (max-width: 920px) {
  .hd__nav {
    display: none;
  }
  .hd__mobile-nav {
    display: block;
  }
}
@media (max-width: 560px) {
  .hd__gh span,
  .hd__tag {
    display: none;
  }
}
</style>
