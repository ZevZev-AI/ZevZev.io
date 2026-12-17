<template>
  <section id="top" class="hero">
    <div class="hero__grid" aria-hidden="true" />
    <div class="hero__zenith" aria-hidden="true" />

    <div class="container hero__inner">
      <div class="hero__copy">
        <a class="hero__badge" :href="repo" target="_blank" rel="noopener">
          <span class="status-dot hero__live-dot" />
          <span>{{ t.badge }}</span>
          <span class="hero__badge-arrow">→</span>
        </a>

        <h1 class="hero__title">
          {{ t.titleLine1 }}<br />
          <span class="hero__accent">{{ t.titleLine2 }}</span>
        </h1>

        <p class="hero__sub" v-html="t.sub" />

        <div class="hero__cta">
          <a class="btn btn--primary" href="#quickstart">{{ t.getStarted }}</a>
          <NuxtLink class="btn btn--ghost" to="/studio">{{ t.exploreStudio }} →</NuxtLink>
          <a class="btn btn--ghost" :href="repo" target="_blank" rel="noopener">
            <IconGithub />
            {{ t.star }}
          </a>
        </div>

        <div class="hero__analogy">
          <div class="analogy__row">
            <span class="analogy__k mono">Kubernetes</span>
            <span class="analogy__v">{{ t.analogyK8s }}</span>
          </div>
          <div class="analogy__row analogy__row--active">
            <span class="analogy__k mono">ZevZev</span>
            <span class="analogy__v">{{ t.analogyZev }}</span>
          </div>
        </div>
      </div>

      <div class="hero__demo">
        <div class="panel spec-panel">
          <div class="panel__bar spec-panel__bar">
            <div class="spec-tabs" role="tablist" aria-label="Employee manifest examples">
              <button
                v-for="item in manifests"
                :key="item.id"
                type="button"
                role="tab"
                class="spec-tab mono"
                :class="{ 'is-active': activeId === item.id }"
                :aria-selected="activeId === item.id"
                @click="activeId = item.id"
              >
                {{ item.file }}
              </button>
            </div>

            <button type="button" class="copy-btn mono" @click="copyCurrent">
              {{ copied ? t.copied : t.copy }}
            </button>
          </div>

          <div class="panel__body spec-panel__body">
            <pre class="code" v-html="currentManifest.html" />
          </div>

          <div class="spec-panel__foot">
            <span class="status-pill status-pill--live">
              <span class="status-dot" />
              {{ currentManifest.evalLabel }}
            </span>
            <span
              class="status-pill"
              :class="currentManifest.gateType === 'gate' ? 'status-pill--gate' : 'status-pill--brand'"
            >
              <span class="status-dot" />
              {{ currentManifest.gateLabel }}
            </span>
            <span class="mono spec-panel__cmd">$ zev deploy ./{{ currentManifest.id }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const repo = 'https://github.com/ZevZev-AI/ZevZev'
const { locale } = useLocale()
const activeId = ref<'zevops' | 'zevdev' | 'zevdata'>('zevops')
const copied = ref(false)

const copy = {
  en: {
    badge: 'Open Specification · Apache-2.0 · zevzev.io/v1',
    titleLine1: 'Employee as Code.',
    titleLine2: 'Governed by design.',
    sub: 'Define, orchestrate, evaluate, and operate digital employees as versioned software units. Pair <strong>ZevZev Studio</strong> (office &amp; engineering dual workspace) with the open <span class="mono">zevzev.io/v1</span> spec to build an Intelligent Organization.',
    exploreStudio: 'Explore ZevZev Studio',
    getStarted: 'Quick Start',
    star: 'Star on GitHub',
    analogyK8s: 'manages containers.',
    analogyZev: 'manages digital employees.',
    copy: 'Copy',
    copied: 'Copied ✓'
  },
  zh: {
    badge: '开放规范 · Apache-2.0 · zevzev.io/v1',
    titleLine1: '员工即代码，',
    titleLine2: '组织可编排。',
    sub: '把数字员工当作可版本化、可审批、可评估的软件单元来构建与运营。将面向办公与研发双模式的 <strong>ZevZev Studio</strong> 工作台与开放的 <span class="mono">zevzev.io/v1</span> 规范结合，打造日夜接力的智能组织。',
    exploreStudio: '体验 ZevZev Studio',
    getStarted: '快速开始',
    star: '在 GitHub 加星',
    analogyK8s: '编排容器，',
    analogyZev: '编排数字员工。',
    copy: '复制',
    copied: '已复制 ✓'
  }
}
const t = computed(() => copy[locale.value])

const manifests = [
  {
    id: 'zevops' as const,
    file: 'zevops.yaml',
    evalLabel: 'Eval 94/100 · Passed',
    gateLabel: 'Approval Gate: production-change',
    gateType: 'gate' as const,
    raw: `apiVersion: zevzev.io/v1
kind: Employee
metadata:
  name: zevops
  description: AI SRE employee for 24x7 incident response
spec:
  role:
    title: SRE Engineer
    mission: Triage alerts, correlate metrics, propose fixes.
  runtime:
    type: adapter/cli-or-api
    model: { provider: gateway, name: flagship-reasoning }
  skills: [incident-response, k8s-debug, postmortem]
  tools: [github, grafana, kubernetes]
  permission:
    level: proposer
    requireApproval: [production-change, external-message]`,
    html: `<span class="tok-key">apiVersion</span><span class="tok-punct">:</span> <span class="tok-str">zevzev.io/v1</span>
<span class="tok-key">kind</span><span class="tok-punct">:</span> <span class="tok-cmd">Employee</span>
<span class="tok-key">metadata</span><span class="tok-punct">:</span>
  <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">zevops</span>
  <span class="tok-key">description</span><span class="tok-punct">:</span> <span class="tok-out">AI SRE employee for 24x7 incident response</span>
<span class="tok-key">spec</span><span class="tok-punct">:</span>
  <span class="tok-key">role</span><span class="tok-punct">:</span>
    <span class="tok-key">title</span><span class="tok-punct">:</span> <span class="tok-str">SRE Engineer</span>
    <span class="tok-key">mission</span><span class="tok-punct">:</span> <span class="tok-out">Triage alerts, correlate metrics, propose fixes.</span>
  <span class="tok-key">runtime</span><span class="tok-punct">:</span>
    <span class="tok-key">type</span><span class="tok-punct">:</span> <span class="tok-str">adapter/cli-or-api</span>
    <span class="tok-key">model</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">provider</span><span class="tok-punct">:</span> <span class="tok-str">gateway</span><span class="tok-punct">,</span> <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">flagship-reasoning</span> <span class="tok-punct">}</span>
  <span class="tok-key">skills</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">incident-response</span><span class="tok-punct">,</span> <span class="tok-str">k8s-debug</span><span class="tok-punct">,</span> <span class="tok-str">postmortem</span><span class="tok-punct">]</span>
  <span class="tok-key">tools</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">github</span><span class="tok-punct">,</span> <span class="tok-str">grafana</span><span class="tok-punct">,</span> <span class="tok-str">kubernetes</span><span class="tok-punct">]</span>
  <span class="tok-key">permission</span><span class="tok-punct">:</span>
    <span class="tok-key">level</span><span class="tok-punct">:</span> <span class="tok-gate">proposer</span>
    <span class="tok-key">requireApproval</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-gate">production-change</span><span class="tok-punct">,</span> <span class="tok-gate">external-message</span><span class="tok-punct">]</span>`
  },
  {
    id: 'zevdev' as const,
    file: 'zevdev.yaml',
    evalLabel: 'Eval 96/100 · Passed',
    gateLabel: 'Workspace: Git Worktree',
    gateType: 'brand' as const,
    raw: `apiVersion: zevzev.io/v1
kind: Employee
metadata:
  name: zevdev
  description: Autonomous engineering specialist in isolated worktrees
spec:
  role:
    title: Staff Software Engineer
    mission: Implement features, write tests, open clean PRs.
  workspace:
    mode: git-worktree
    isolation: per-mission-branch
  skills: [code-review, test-driven-dev, nightly-refactor]
  tools: [git, terminal-pty, github-pr]
  permission:
    level: contributor
    requireApproval: [merge-to-main, release-tag]`,
    html: `<span class="tok-key">apiVersion</span><span class="tok-punct">:</span> <span class="tok-str">zevzev.io/v1</span>
<span class="tok-key">kind</span><span class="tok-punct">:</span> <span class="tok-cmd">Employee</span>
<span class="tok-key">metadata</span><span class="tok-punct">:</span>
  <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">zevdev</span>
  <span class="tok-key">description</span><span class="tok-punct">:</span> <span class="tok-out">Autonomous engineering specialist in isolated worktrees</span>
<span class="tok-key">spec</span><span class="tok-punct">:</span>
  <span class="tok-key">role</span><span class="tok-punct">:</span>
    <span class="tok-key">title</span><span class="tok-punct">:</span> <span class="tok-str">Staff Software Engineer</span>
    <span class="tok-key">mission</span><span class="tok-punct">:</span> <span class="tok-out">Implement features, write tests, open clean PRs.</span>
  <span class="tok-key">workspace</span><span class="tok-punct">:</span>
    <span class="tok-key">mode</span><span class="tok-punct">:</span> <span class="tok-str">git-worktree</span>
    <span class="tok-key">isolation</span><span class="tok-punct">:</span> <span class="tok-str">per-mission-branch</span>
  <span class="tok-key">skills</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">code-review</span><span class="tok-punct">,</span> <span class="tok-str">test-driven-dev</span><span class="tok-punct">,</span> <span class="tok-str">nightly-refactor</span><span class="tok-punct">]</span>
  <span class="tok-key">tools</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">git</span><span class="tok-punct">,</span> <span class="tok-str">terminal-pty</span><span class="tok-punct">,</span> <span class="tok-str">github-pr</span><span class="tok-punct">]</span>
  <span class="tok-key">permission</span><span class="tok-punct">:</span>
    <span class="tok-key">level</span><span class="tok-punct">:</span> <span class="tok-str">contributor</span>
    <span class="tok-key">requireApproval</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-gate">merge-to-main</span><span class="tok-punct">,</span> <span class="tok-gate">release-tag</span><span class="tok-punct">]</span>`
  },
  {
    id: 'zevdata' as const,
    file: 'zevdata.yaml',
    evalLabel: 'Eval 92/100 · Passed',
    gateLabel: 'Workspace: Office Folder',
    gateType: 'brand' as const,
    raw: `apiVersion: zevzev.io/v1
kind: Employee
metadata:
  name: zevdata
  description: Business analytics & scheduled executive briefs
spec:
  role:
    title: Data & Growth Analyst
    mission: Turn raw metrics into verified daily briefings.
  workspace:
    mode: folder
    schedule: "0 7 * * 1-5"
  skills: [sql-synthesis, cohort-retention, wiki-curation]
  tools: [warehouse-readonly, spreadsheets, team-wiki]
  permission:
    level: reader
    requireApproval: [publish-company-wide]`,
    html: `<span class="tok-key">apiVersion</span><span class="tok-punct">:</span> <span class="tok-str">zevzev.io/v1</span>
<span class="tok-key">kind</span><span class="tok-punct">:</span> <span class="tok-cmd">Employee</span>
<span class="tok-key">metadata</span><span class="tok-punct">:</span>
  <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">zevdata</span>
  <span class="tok-key">description</span><span class="tok-punct">:</span> <span class="tok-out">Business analytics &amp; scheduled executive briefs</span>
<span class="tok-key">spec</span><span class="tok-punct">:</span>
  <span class="tok-key">role</span><span class="tok-punct">:</span>
    <span class="tok-key">title</span><span class="tok-punct">:</span> <span class="tok-str">Data &amp; Growth Analyst</span>
    <span class="tok-key">mission</span><span class="tok-punct">:</span> <span class="tok-out">Turn raw metrics into verified daily briefings.</span>
  <span class="tok-key">workspace</span><span class="tok-punct">:</span>
    <span class="tok-key">mode</span><span class="tok-punct">:</span> <span class="tok-str">folder</span>
    <span class="tok-key">schedule</span><span class="tok-punct">:</span> <span class="tok-num">"0 7 * * 1-5"</span>
  <span class="tok-key">skills</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">sql-synthesis</span><span class="tok-punct">,</span> <span class="tok-str">cohort-retention</span><span class="tok-punct">,</span> <span class="tok-str">wiki-curation</span><span class="tok-punct">]</span>
  <span class="tok-key">tools</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">warehouse-readonly</span><span class="tok-punct">,</span> <span class="tok-str">spreadsheets</span><span class="tok-punct">,</span> <span class="tok-str">team-wiki</span><span class="tok-punct">]</span>
  <span class="tok-key">permission</span><span class="tok-punct">:</span>
    <span class="tok-key">level</span><span class="tok-punct">:</span> <span class="tok-str">reader</span>
    <span class="tok-key">requireApproval</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-gate">publish-company-wide</span><span class="tok-punct">]</span>`
  }
]

const currentManifest = computed(
  () => manifests.find((m) => m.id === activeId.value) ?? manifests[0]
)

function copyCurrent() {
  if (!import.meta.client || !navigator.clipboard) return
  navigator.clipboard.writeText(currentManifest.value.raw).then(() => {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  })
}
</script>

<style scoped>
.hero {
  position: relative;
  padding: 84px 0 92px;
  overflow: hidden;
  border-bottom: 1px solid var(--border-soft);
}
.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.032) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.032) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 0%, #000 25%, transparent 80%);
  pointer-events: none;
}
.hero__zenith {
  position: absolute;
  top: -180px;
  left: 50%;
  transform: translateX(-50%);
  width: 960px;
  height: 440px;
  background: radial-gradient(
    ellipse at center,
    rgba(77, 124, 255, 0.2),
    rgba(46, 230, 184, 0.04) 45%,
    transparent 70%
  );
  pointer-events: none;
}
.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.06fr);
  gap: 52px;
  align-items: center;
}
.hero__badge {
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
.hero__badge:hover {
  border-color: var(--accent-border);
  color: var(--text);
}
.hero__live-dot {
  color: var(--live);
  box-shadow: 0 0 8px rgba(46, 230, 184, 0.6);
}
.hero__badge-arrow {
  color: var(--text-faint);
}
.hero__title {
  font-size: clamp(2.45rem, 5vw, 3.85rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.hero__accent {
  color: var(--accent);
}
.hero__sub {
  margin-top: 22px;
  font-size: 1.05rem;
  color: var(--text-dim);
  max-width: 520px;
  line-height: 1.7;
}
.hero__sub :deep(strong) {
  color: var(--text);
  font-weight: 600;
}
.hero__sub :deep(.mono) {
  color: #8dabff;
  font-size: 0.92em;
}
.hero__cta {
  display: flex;
  gap: 12px;
  margin-top: 28px;
  flex-wrap: wrap;
}
.hero__cta :deep(svg) {
  width: 17px;
  height: 17px;
}
.hero__analogy {
  margin-top: 34px;
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-sm);
  background: rgba(16, 19, 27, 0.72);
  overflow: hidden;
  max-width: 460px;
}
.analogy__row {
  display: grid;
  grid-template-columns: 112px 1fr;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  font-size: 0.88rem;
  color: var(--text-faint);
}
.analogy__row + .analogy__row {
  border-top: 1px solid var(--border-soft);
}
.analogy__row--active {
  background: rgba(77, 124, 255, 0.08);
  color: var(--text);
}
.analogy__k {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
}
.analogy__row--active .analogy__k {
  color: var(--accent);
}
.hero__demo {
  min-width: 0;
}
.spec-panel__bar {
  padding: 8px 12px;
}
.spec-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
}
.spec-tab {
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-faint);
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;
}
.spec-tab:hover {
  color: var(--text-dim);
}
.spec-tab.is-active {
  background: var(--bg-elev-2);
  border-color: var(--border);
  color: var(--text);
}
.copy-btn {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-dim);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 140ms ease;
}
.copy-btn:hover {
  border-color: var(--accent-border);
  color: var(--text);
}
.spec-panel__body {
  padding: 18px 20px;
}
.spec-panel__foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 11px 16px;
  background: var(--bg-elev);
  border-top: 1px solid var(--border-soft);
}
.spec-panel__cmd {
  margin-left: auto;
  font-size: 11.5px;
  color: var(--text-faint);
}
@media (max-width: 960px) {
  .hero__inner {
    grid-template-columns: 1fr;
    gap: 42px;
  }
}
</style>
