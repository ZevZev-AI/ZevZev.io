<template>
  <section id="top" class="hub">
    <div class="hub__grid" aria-hidden="true" />
    <div class="hub__zenith" aria-hidden="true" />

    <div class="container hub__inner">
      <div class="hub__top">
        <a class="hub__badge" href="https://github.com/ZevZev-AI" target="_blank" rel="noopener">
          <span class="status-dot hub__dot" />
          <span>{{ t.badge }}</span>
          <span class="hub__arrow">→</span>
        </a>

        <h1 class="hub__title">
          {{ t.titleLine1 }}<br />
          <span class="hub__accent">{{ t.titleLine2 }}</span>
        </h1>

        <p class="hub__sub">{{ t.sub }}</p>

        <div class="hub__cta">
          <NuxtLink class="btn btn--primary" to="/studio">{{ t.exploreCore }} →</NuxtLink>
          <a class="btn btn--ghost" href="#quickstart">{{ t.quickStart }}</a>
          <a class="btn btn--ghost" href="https://github.com/ZevZev-AI" target="_blank" rel="noopener">
            <IconGithub />
            GitHub Org
          </a>
        </div>
      </div>

      <!-- The Open-Source Triad: 3 Dedicated Product Entries -->
      <div class="triad__head">
        <span class="eyebrow" style="margin: 0">{{ t.triadEyebrow }}</span>
        <span class="mono triad__note">{{ t.triadNote }}</span>
      </div>

      <div class="triad">
        <NuxtLink
          v-for="p in t.projects"
          :key="p.to"
          :to="p.to"
          class="tcard"
        >
          <div class="tcard__top">
            <span class="mono tcard__num">{{ p.num }}</span>
            <span class="status-pill" :class="`status-pill--${p.tone}`">
              <span class="status-dot" />
              {{ p.tag }}
            </span>
          </div>

          <h2 class="tcard__name">{{ p.name }}</h2>
          <div class="tcard__role">{{ p.role }}</div>
          <p class="tcard__desc">{{ p.desc }}</p>

          <div class="tcard__chips">
            <span v-for="c in p.chips" :key="c" class="tchip mono">{{ c }}</span>
          </div>

          <div class="tcard__foot">
            <span class="mono tcard__repo">{{ p.repo }}</span>
            <span class="tcard__go">{{ t.enterPage }} →</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const copy = {
  en: {
    badge: 'ZevZev Open Source · Bot-First Network · Local-First Memory',
    titleLine1: 'Let teammates & agents ask your Primary Bot first —',
    titleLine2: 'escalate only when judgment matters.',
    sub: 'ZevZev is the open-source operating system for AI-native organizations. Define digital employees as code with ZevZev Core, run your Primary Bot & Local-First Cross-Agent Memory Hub (L0/L1/L2) in ZevZev Studio, and route multi-provider AI traffic reliably with ZevRoute.',
    exploreCore: 'Explore ZevZev Studio',
    quickStart: 'Quick Start',
    triadEyebrow: 'Open-Source Projects',
    triadNote: 'Select a project to open its dedicated architecture & docs page',
    enterPage: 'Explore',
    projects: [
      {
        num: '01 / CORE',
        to: '/core',
        tag: 'zevzev.io/v1',
        tone: 'brand',
        name: 'ZevZev Core',
        role: 'Employee as Code, Escalation Rules & Dual-Track Harness',
        desc: 'Declarative employee.yaml (scopeSummary + escalationRules) + SOUL.md + skills/ + drills/ spec, outbound-only zevd daemon, 7-stage governed lifecycle, and zev eval.',
        chips: ['Go', 'zev / zevd', 'Dual Harness', 'zev eval'],
        repo: 'ZevZev-AI/ZevZev'
      },
      {
        num: '02 / STUDIO',
        to: '/studio',
        tag: 'Primary Bot + L0/L1',
        tone: 'live',
        name: 'ZevZev Studio',
        role: 'Primary Bot Host, Local-First Memory Hub & Dual-Mode Workbench',
        desc: 'Open workbench hosting your on-device Primary Bot and SQLite FTS5 cross-agent memory (built-in local MCP, zero raw upload), plus Office Folders, Git Worktrees & Solo SSH.',
        chips: ['L0/L1 Memory', 'A2A / H2A', 'Office + Git', 'Solo SSH'],
        repo: 'ZevZev-AI/zevzev-studio'
      },
      {
        num: '03 / AI GATEWAY',
        to: '/zevroute',
        tag: 'L1–L7 Fallback',
        tone: 'gate',
        name: 'ZevRoute',
        role: 'Scene-Aware AI Gateway with Layered Fallback',
        desc: 'Route by business scene (X-ZR-Scene) instead of raw models. Cross-protocol chains (OpenAI / Anthropic / Gemini), declarative dialects + Wasm plugins, etcd releases & embedded Dashboard.',
        chips: ['Go 1.24', 'etcd v3', 'Wasm Plugins', 'Dashboard'],
        repo: 'ZevZev-AI/zevroute'
      }
    ]
  },
  zh: {
    badge: 'ZevZev 开源生态 · Bot-First 协作网络 · Local-First 记忆中枢',
    titleLine1: '让同事与 Agent 先找你的数字分身，',
    titleLine2: '只在需要拍板时求助真人。',
    sub: 'ZevZev 是面向智能组织的开源数字员工操作系统 —— 用 ZevZev Core 声明员工即代码与升级契约，用 ZevZev Studio 承载前置分身与本机零上传跨 Agent 记忆中枢（L0/L1/L2），用 ZevRoute 提供七层兜底场景路由 AI 网关。',
    exploreCore: '探索 ZevZev Studio',
    quickStart: '快速开始',
    triadEyebrow: '开源项目矩阵',
    triadNote: '点击进入各项目独立专页查看架构细节与交互演示',
    enterPage: '进入专页',
    projects: [
      {
        num: '01 / CORE',
        to: '/core',
        tag: 'zevzev.io/v1',
        tone: 'brand',
        name: 'ZevZev Core',
        role: '员工即代码协议、升级红线与双轨 Harness',
        desc: '声明式 employee.yaml（scopeSummary + escalationRules）+ SOUL.md + skills/ + drills/ 规范、出站型 zevd 守护进程、七阶段受治理生命周期与 zev eval 评测。',
        chips: ['Go', 'zev / zevd', '双轨内核', 'zev eval'],
        repo: 'ZevZev-AI/ZevZev'
      },
      {
        num: '02 / STUDIO',
        to: '/studio',
        tag: '前置分身 + L0/L1 记忆',
        tone: 'live',
        name: 'ZevZev Studio',
        role: '前置分身宿主、Local-First 记忆中枢与双模式工作台',
        desc: '个人开源旗舰工作台：本机 SQLite FTS5 无感归档跨 Agent 会话 + 内置本地 MCP（原始聊天零上传）、承载前置分身并原生融合白领办公目录与研发 Git Worktree。',
        chips: ['L0/L1 零上传记忆', 'A2A / H2A', '办公 + 研发', '单人 SSH'],
        repo: 'ZevZev-AI/zevzev-studio'
      },
      {
        num: '03 / AI GATEWAY',
        to: '/zevroute',
        tag: 'L1–L7 七层兜底',
        tone: 'gate',
        name: 'ZevRoute',
        role: '按业务场景路由的开源 AI 网关',
        desc: '调用方只需声明业务场景（X-ZR-Scene）。支持跨 OpenAI / Anthropic / Gemini 协议兜底链、声明式方言 + Wasm 沙箱插件、etcd 不可变发布与内嵌 Dashboard。',
        chips: ['Go 1.24', 'etcd v3', 'Wasm 插件', 'Dashboard'],
        repo: 'ZevZev-AI/zevroute'
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
</script>

<style scoped>
.hub {
  position: relative;
  padding: 84px 0 92px;
  overflow: hidden;
  border-bottom: 1px solid var(--border-soft);
}
.hub__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.032) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.032) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 0%, #000 25%, transparent 80%);
  pointer-events: none;
}
.hub__zenith {
  position: absolute;
  top: -180px;
  left: 50%;
  transform: translateX(-50%);
  width: 980px;
  height: 440px;
  background: radial-gradient(
    ellipse at center,
    rgba(77, 124, 255, 0.2),
    rgba(46, 230, 184, 0.04) 45%,
    transparent 70%
  );
  pointer-events: none;
}
.hub__inner {
  position: relative;
}
.hub__top {
  max-width: 780px;
  margin-bottom: 60px;
}
.hub__badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-dim);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 5px 13px;
  margin-bottom: 24px;
  transition: border-color 150ms ease, color 150ms ease;
}
.hub__badge:hover {
  border-color: var(--accent-border);
  color: var(--text);
}
.hub__dot {
  color: var(--live);
  box-shadow: 0 0 8px rgba(46, 230, 184, 0.6);
}
.hub__arrow {
  color: var(--text-faint);
}
.hub__title {
  font-size: clamp(2.5rem, 5.2vw, 4rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.hub__accent {
  color: var(--accent);
}
.hub__sub {
  margin-top: 22px;
  font-size: 1.08rem;
  color: var(--text-dim);
  max-width: 680px;
  line-height: 1.72;
}
.hub__cta {
  display: flex;
  gap: 12px;
  margin-top: 30px;
  flex-wrap: wrap;
}
.hub__cta :deep(svg) {
  width: 17px;
  height: 17px;
}

.triad__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.triad__note {
  font-size: 12px;
  color: var(--text-faint);
}

.triad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.tcard {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px 24px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 160ms ease, transform 160ms ease, background 160ms ease;
}
.tcard:hover {
  border-color: var(--accent);
  background: var(--surface-hover);
  transform: translateY(-3px);
}
.tcard__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.tcard__num {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-faint);
}
.tcard__name {
  font-size: 1.42rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}
.tcard__role {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent);
}
.tcard__desc {
  font-size: 0.9rem;
  color: var(--text-dim);
  line-height: 1.65;
  margin-top: 2px;
}
.tcard__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
}
.tchip {
  font-size: 11px;
  color: var(--text-dim);
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  padding: 3px 8px;
  border-radius: 5px;
}
.tcard__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--border-soft);
  font-size: 0.84rem;
}
.tcard__repo {
  font-size: 11.5px;
  color: var(--text-faint);
}
.tcard__go {
  font-weight: 600;
  color: var(--text);
  transition: color 140ms ease;
}
.tcard:hover .tcard__go {
  color: var(--accent);
}

@media (max-width: 960px) {
  .triad {
    grid-template-columns: 1fr;
  }
}
</style>
