<template>
  <section id="principles" class="section section--elev">
    <div class="container">
      <div class="prin__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <!-- Swiss Architectural 5-Row Manifesto -->
      <ol class="manifesto">
        <li v-for="(p, idx) in t.principles" :key="p.name" class="manifesto__row">
          <span class="manifesto__idx mono">0{{ idx + 1 }}</span>
          <h3 class="manifesto__name">{{ p.name }}</h3>
          <p class="manifesto__desc">{{ p.desc }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'Engineering Manifesto · Intelligent Organization',
    title: 'Five architectural invariants.',
    lede: 'Every layer of ZevZev obeys five non-negotiable engineering principles — turning isolated AI tools into a coherent, accountable digital organization.',
    principles: [
      {
        name: 'Local First · Zero Raw Upload',
        desc: 'Your agents and L0 cross-agent SQLite FTS5 memory stay 100% on your machine. Primary Bots query local context on-device and return only policy-filtered answers — raw history never leaves your hardware.'
      },
      {
        name: 'Runtime Neutral',
        desc: 'OpenAI-compatible APIs, local Ollama, CLI coding agents, or Agent SDKs — the execution runtime is a swappable adapter, never a structural dependency.'
      },
      {
        name: 'Evaluation First',
        desc: 'Nothing earns production authority until it is quantitatively scored. Role benchmarks gate every deploy and every model upgrade.'
      },
      {
        name: 'Skills Over Prompts',
        desc: 'Institutional know-how is packaged into versioned, testable skill modules — never buried in brittle, copy-pasted prompt strings.'
      },
      {
        name: 'Governance & Bot-First Escalation',
        desc: 'Least-privilege ACLs, scoped tool gateways, [ESCALATE] Evidence + Draft human approval gates, and immutable audit trails are declared from line one of every Employee manifest.'
      }
    ]
  },
  zh: {
    eyebrow: '底层工程主张 · 智能组织',
    title: '五条不可妥协的架构铁律。',
    lede: '五条工程原则贯穿 ZevZev 的每一层设计 —— 把零散不可控的 AI 工具，重塑为与人类团队共生演进、可治理、可审计的智能组织。',
    principles: [
      {
        name: '本地优先 · 原始记忆零上传（Local First）',
        desc: '数字劳动力与 L0 跨 Agent 本地 SQLite FTS5 记忆库 100% 留存你的设备；前置分身本机查证并按策略脱敏回复，原始对话永不离机。'
      },
      {
        name: '运行时中立（Runtime Neutral）',
        desc: 'OpenAI 兼容 API、本地 Ollama、研发 CLI Agent 或各类 Agent SDK —— 运行时只是可替换的适配器，而非结构性绑定。'
      },
      {
        name: '评估优先（Evaluation First）',
        desc: '未经量化打分，绝不授予生产权限。岗位评估集为每一次部署、升级与晋升把关。'
      },
      {
        name: '技能胜于提示词（Skills > Prompts）',
        desc: '组织经验沉淀为可版本化、可测试、可复用的技能模块，彻底告别脆弱的复制粘贴提示词。'
      },
      {
        name: '治理内建与携证据升级（Governance by Design）',
        desc: '最小权限可见性 ACL、工具网关、[ESCALATE] 携证据与草稿人工审批门禁与不可篡改审计轨迹，从每份 Employee 清单的第一行起即内建其中。'
      }
    ]
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.prin__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 44px;
}
.manifesto {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border);
}
.manifesto__row {
  display: grid;
  grid-template-columns: 64px minmax(200px, 280px) 1fr;
  gap: 24px;
  align-items: baseline;
  padding: 24px 8px;
  border-bottom: 1px solid var(--border-soft);
  transition: background 150ms ease;
}
.manifesto__row:hover {
  background: rgba(255, 255, 255, 0.02);
}
.manifesto__idx {
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
}
.manifesto__name {
  font-size: 1.08rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.manifesto__desc {
  color: var(--text-dim);
  font-size: 0.94rem;
  line-height: 1.65;
}
@media (max-width: 820px) {
  .prin__head {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .manifesto__row {
    grid-template-columns: 42px 1fr;
    gap: 8px 16px;
  }
  .manifesto__desc {
    grid-column: 2;
  }
}
</style>
