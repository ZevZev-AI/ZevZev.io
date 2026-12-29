<template>
  <section id="quickstart" class="section">
    <div class="container qs">
      <div class="qs__head">
        <span class="eyebrow">{{ t.eyebrow }}</span>
        <h2 class="section-title">{{ t.title }}</h2>
        <p class="section-lede" v-html="t.lede" />
      </div>

      <div class="panel qs__panel">
        <div class="panel__bar qs__bar">
          <div class="qs__tabs" role="tablist">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              type="button"
              role="tab"
              class="qs__tab mono"
              :class="{ 'is-active': activeTab === tab.id }"
              :aria-selected="activeTab === tab.id"
              @click="activeTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>
          <button type="button" class="qs__copy mono" @click="copySnippet">
            {{ copied ? t.copied : t.copy }}
          </button>
        </div>

        <div class="panel__body qs__body">
          <pre class="code" v-html="currentTab.html" />
        </div>
      </div>

      <p class="qs__foot" v-html="t.foot" />
    </div>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    defaultTab?: 'cli' | 'daemon' | 'studio' | 'zevroute'
  }>(),
  {
    defaultTab: 'cli'
  }
)

const { locale } = useLocale()
const activeTab = ref<'cli' | 'daemon' | 'studio' | 'zevroute'>(props.defaultTab)
const copied = ref(false)

watch(
  () => props.defaultTab,
  (next) => {
    activeTab.value = next
  }
)

const copy = {
  en: {
    eyebrow: 'Quick Start',
    title: 'From zero to a verified employee in three commands.',
    lede: 'Build the CLI, deploy an Employee v1 manifest, and run its evaluation suite. If you know <span class="mono">kubectl</span>, you already know ZevZev.',
    foot: '<span class="mono">zev</span> is local-first — run via terminal or open <strong>ZevZev Studio</strong> visually. Need team shared node pools, SSO &amp; unified credential meters? Explore <a href="https://zevzev.ai" target="_blank" rel="noopener">zevzev.ai</a>.',
    copy: 'Copy commands',
    copied: 'Copied ✓'
  },
  zh: {
    eyebrow: '快速开始',
    title: '三条命令，从零启动并验收一名数字员工。',
    lede: '构建 CLI、部署一份 Employee v1 清单并执行岗位评估集。只要熟悉 <span class="mono">kubectl</span>，你就能零门槛上手 ZevZev。',
    foot: '<span class="mono">zev</span> 本地优先 —— 支持命令行驱动，也可使用 <strong>ZevZev Studio</strong> 可视化操作。需要多人共享异构节点池、SSO 与统一凭据治理？了解企业版 <a href="https://zevzev.ai" target="_blank" rel="noopener">zevzev.ai</a>。',
    copy: '复制命令',
    copied: '已复制 ✓'
  }
}
const t = computed(() => copy[locale.value])

const tabs = [
  {
    id: 'cli' as const,
    label: 'CLI · zev',
    raw: `git clone https://github.com/ZevZev-AI/ZevZev.git && cd ZevZev
make build
./bin/zev deploy examples/zevops
./bin/zev get employees
./bin/zev eval zevops`,
    html: `<span class="tok-prompt">$</span> <span class="tok-cmd">zev deploy examples/zevops</span>
<span class="tok-out">employee </span><span class="tok-str">"zevops"</span><span class="tok-out"> deployed to local registry</span> <span class="tok-ok">✓</span>

<span class="tok-prompt">$</span> <span class="tok-cmd">zev get employees</span>
<span class="tok-comment">NAME      ROLE           WORKSPACE     STATUS</span>
<span class="tok-cmd">zevdev</span>    <span class="tok-out">Engineer</span>       <span class="tok-out">git-worktree</span>  <span class="tok-ok">● Running</span>
<span class="tok-cmd">zevops</span>    <span class="tok-out">AI SRE</span>         <span class="tok-out">managed</span>       <span class="tok-gate">● Approval</span>
<span class="tok-cmd">zevdata</span>   <span class="tok-out">Data Analyst</span>   <span class="tok-out">folder</span>        <span class="tok-ok">● Running</span>

<span class="tok-prompt">$</span> <span class="tok-cmd">zev eval zevops</span>
<span class="tok-out">Score: </span><span class="tok-ok">94/100</span><span class="tok-out">  ·  Result: </span><span class="tok-ok">Passed ✓</span>`
  },
  {
    id: 'daemon' as const,
    label: 'Daemon · zevd',
    raw: `./bin/zevd -addr 127.0.0.1:7833
curl http://127.0.0.1:7833/healthz
curl http://127.0.0.1:7833/v1/employees`,
    html: `<span class="tok-comment"># Start the local control-plane daemon (state in ~/.zevzev)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">zevd -addr 127.0.0.1:7833</span>
<span class="tok-out">zevd listening on </span><span class="tok-key">http://127.0.0.1:7833</span> <span class="tok-ok">✓</span>

<span class="tok-prompt">$</span> <span class="tok-cmd">curl -s http://127.0.0.1:7833/v1/employees | jq '.[].metadata.name'</span>
<span class="tok-str">"zevops"</span>
<span class="tok-str">"zevdev"</span>
<span class="tok-str">"zevdata"</span>`
  },
  {
    id: 'studio' as const,
    label: 'ZevZev Studio',
    raw: `git clone https://github.com/ZevZev-AI/zevzev-studio.git && cd zevzev-studio
pnpm install
pnpm dev`,
    html: `<span class="tok-comment"># Clone and run open-source ZevZev Studio (Primary Bot + L0/L1 Memory + Dual Workbench)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">git clone https://github.com/ZevZev-AI/zevzev-studio.git &amp;&amp; cd zevzev-studio</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">pnpm install &amp;&amp; pnpm dev</span>

<span class="tok-out">ZevZev Studio Ready → </span><span class="tok-key">Primary Bot + Local MCP Memory (L0/L1)</span> <span class="tok-ok">✓</span>
<span class="tok-out">Modes: </span><span class="tok-str">Bot-First A2A/H2A</span><span class="tok-out"> · </span><span class="tok-str">Office Folder</span><span class="tok-out"> · </span><span class="tok-str">Git Worktree</span><span class="tok-out"> · </span><span class="tok-gate">[ESCALATE] Inbox</span>`
  },
  {
    id: 'zevroute' as const,
    label: 'ZevRoute · AI Gateway',
    raw: `git clone https://github.com/ZevZev-AI/zevroute.git && cd zevroute/deploy/compose
docker compose up -d --build
curl -s localhost:8080/v1/chat/completions \\
  -H 'Authorization: Bearer demo-token-change-me-0001' \\
  -H 'X-ZR-Scene: comment-moderation' \\
  -d '{"messages":[{"role":"user","content":"is this ok?"}]}'`,
    html: `<span class="tok-comment"># Boot ZevRoute + etcd + Redis + Console + mock upstream + Prometheus</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">git clone https://github.com/ZevZev-AI/zevroute.git &amp;&amp; cd zevroute/deploy/compose</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">docker compose up -d --build</span>

<span class="tok-comment"># Route by business scene (Console at http://localhost:9300)</span>
<span class="tok-prompt">$</span> <span class="tok-cmd">curl -s localhost:8080/v1/chat/completions \\</span>
    <span class="tok-cmd">-H 'X-ZR-Scene: comment-moderation' \\</span>
    <span class="tok-cmd">-d '{"messages":[{"role":"user","content":"is this ok?"}]}'</span>
<span class="tok-out">X-ZR-Target: </span><span class="tok-str">flash@relay</span><span class="tok-out"> · X-ZR-Stage: </span><span class="tok-key">discount</span><span class="tok-out"> · </span><span class="tok-ok">200 OK ✓</span>`
  }
]

const currentTab = computed(() => tabs.find((x) => x.id === activeTab.value) ?? tabs[0])

function copySnippet() {
  if (!import.meta.client || !navigator.clipboard) return
  navigator.clipboard.writeText(currentTab.value.raw).then(() => {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  })
}
</script>

<style scoped>
.qs__head {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 38px;
}
.qs__head .section-lede {
  margin-left: auto;
  margin-right: auto;
}
.qs__head :deep(.mono),
.qs__foot :deep(.mono) {
  color: #8dabff;
  font-size: 0.92em;
}
.qs__panel {
  max-width: 780px;
  margin: 0 auto;
}
.qs__bar {
  padding: 8px 12px;
}
.qs__tabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
}
.qs__tab {
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-faint);
  font-size: 12px;
  font-weight: 500;
  padding: 5px 11px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 140ms ease;
}
.qs__tab:hover {
  color: var(--text-dim);
}
.qs__tab.is-active {
  background: var(--bg-elev-2);
  border-color: var(--border);
  color: var(--text);
}
.qs__copy {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-dim);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 140ms ease;
}
.qs__copy:hover {
  border-color: var(--accent-border);
  color: var(--text);
}
.qs__body {
  padding: 24px 26px;
}
.qs__foot {
  text-align: center;
  color: var(--text-faint);
  font-size: 0.9rem;
  margin-top: 22px;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}
.qs__foot :deep(strong) {
  color: var(--text-dim);
}
.qs__foot :deep(a) {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
