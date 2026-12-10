<template>
  <section id="concept" class="section">
    <div class="container">
      <div class="concept__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede" v-html="t.lede" />
      </div>

      <div class="matrix">
        <article
          v-for="(part, idx) in t.parts"
          :key="part.key"
          class="matrix__cell"
        >
          <div class="matrix__top">
            <span class="matrix__key mono" :class="`matrix__key--${part.tone}`">{{ part.key }}</span>
            <span class="matrix__idx mono">0{{ idx + 1 }}</span>
          </div>
          <h3 class="matrix__title">{{ part.title }}</h3>
          <p class="matrix__desc">{{ part.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'Employee as Code · zevzev.io/v1',
    title: 'An AI employee is a deployable, governable, testable unit.',
    lede: 'Just like a Kubernetes <span class="mono">Deployment</span> declares a workload, a ZevZev <span class="mono">Employee</span> manifest defines identity, runtime, skills, tools, and approval gates — versioned in Git, reviewed in PRs, and promoted only after passing evals.',
    parts: [
      {
        key: 'spec.role',
        tone: 'brand',
        title: 'Identity & mission',
        desc: 'Job title and accountable mission — the north star anchoring every autonomous decision.'
      },
      {
        key: 'spec.runtime',
        tone: 'brand',
        title: 'Runtime neutral',
        desc: 'Bind to OpenAI-compatible APIs (cloud, gateways, local Ollama), CLI coding agents, or Agent SDKs without rewriting the employee.'
      },
      {
        key: 'spec.skills',
        tone: 'live',
        title: 'Skills over prompts',
        desc: 'Compose reusable, independently versioned and testable capability packages instead of fragile prompt strings.'
      },
      {
        key: 'spec.tools',
        tone: 'brand',
        title: 'Brokered Tool Gateway',
        desc: 'Governed access to MCP tools and internal systems. Credentials are brokered by the gateway — never embedded in prompts.'
      },
      {
        key: 'spec.permission',
        tone: 'gate',
        title: 'Governance by design',
        desc: 'Explicit authority tiers and human-in-the-loop approval gates for production changes, merges, and external messages.'
      },
      {
        key: 'kind: Employee',
        tone: 'live',
        title: 'One portable contract',
        desc: 'Diffable, testable, and portable across local Studio, CLI daemons, and enterprise shared node pools.'
      }
    ]
  },
  zh: {
    eyebrow: '员工即代码 · zevzev.io/v1',
    title: 'AI 员工是一个可部署、可治理、可测试的软件单元。',
    lede: '正如 Kubernetes 的 <span class="mono">Deployment</span> 声明工作负载，ZevZev 的 <span class="mono">Employee</span> 清单完整声明岗位职责、运行时、技能、工具与审批门禁 —— 在 Git 中版本化评审，通过评估门禁后上线。',
    parts: [
      {
        key: 'spec.role',
        tone: 'brand',
        title: '身份与使命',
        desc: '明确岗位头衔与端到端职责使命，为每一次自主决策提供清晰边界与目标。'
      },
      {
        key: 'spec.runtime',
        tone: 'brand',
        title: '运行时中立',
        desc: '统一适配 OpenAI 兼容模型 API（云端、统一网关、本地 Ollama）、研发 CLI Agent 与各类 Agent SDK，随时切换无需重写员工。'
      },
      {
        key: 'spec.skills',
        tone: 'live',
        title: '技能胜于提示词',
        desc: '将专家 SOP 沉淀为可复用、可测试、可独立版本化的技能包，彻底告别脆弱的复制粘贴提示词。'
      },
      {
        key: 'spec.tools',
        tone: 'brand',
        title: '受治理的工具网关',
        desc: '通过 Tool Gateway 代理访问 MCP 工具与内部系统，凭据隔离代管，绝不写死在提示词里。'
      },
      {
        key: 'spec.permission',
        tone: 'gate',
        title: '治理内建于清单',
        desc: '从第一行起即声明权限等级，在生产变更、主干合并与对外发送前自动触发人工审批门禁。'
      },
      {
        key: 'kind: Employee',
        tone: 'live',
        title: '一份可移植的组织契约',
        desc: '可在个人本机 Studio、CLI 守护进程与企业共享异构节点池之间无缝迁移运行。'
      }
    ]
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.concept__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 52px;
}
.concept__head :deep(.mono) {
  color: #8dabff;
  font-size: 0.92em;
}

/* Swiss 1px Border-Collapsed Matrix */
.matrix {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--border-soft);
  gap: 1px;
}
.matrix__cell {
  background: var(--surface);
  padding: 28px 26px;
  transition: background 150ms ease;
}
.matrix__cell:hover {
  background: var(--surface-hover);
}
.matrix__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 18px;
}
.matrix__key {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 5px;
}
.matrix__key--brand {
  color: #8dabff;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
}
.matrix__key--live {
  color: var(--live);
  background: var(--live-dim);
  border: 1px solid var(--live-border);
}
.matrix__key--gate {
  color: var(--gate);
  background: var(--gate-dim);
  border: 1px solid var(--gate-border);
}
.matrix__idx {
  font-size: 11.5px;
  color: var(--text-faint);
}
.matrix__title {
  font-size: 1.08rem;
  font-weight: 650;
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}
.matrix__desc {
  color: var(--text-dim);
  font-size: 0.92rem;
  line-height: 1.62;
}
@media (max-width: 920px) {
  .concept__head {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .matrix {
    grid-template-columns: 1fr;
  }
}
</style>
