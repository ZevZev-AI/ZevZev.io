<template>
  <section id="lifecycle" class="section">
    <div class="container">
      <div class="life__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <!-- Interactive 7-Stage Architectural Rail -->
      <ol class="rail" role="tablist" aria-label="Employee lifecycle stages">
        <li
          v-for="(s, idx) in t.stages"
          :key="s.cmd"
          class="rail__item"
        >
          <button
            type="button"
            role="tab"
            class="rail__btn"
            :class="{
              'is-active': activeIdx === idx,
              'is-gate': s.gate
            }"
            :aria-selected="activeIdx === idx"
            @click="activeIdx = idx"
            @mouseenter="activeIdx = idx"
          >
            <span class="rail__num mono">{{ String(idx + 1).padStart(2, '0') }}</span>
            <span class="rail__name">{{ s.name }}</span>
            <span v-if="s.gate" class="rail__gate-dot" title="Governance / Eval Gate" />
          </button>
        </li>
      </ol>

      <!-- Active Stage Detail Panel -->
      <div class="stage-detail">
        <div class="stage-detail__left">
          <div class="stage-detail__meta">
            <span class="mono stage-detail__step">STAGE {{ String(activeIdx + 1).padStart(2, '0') }} / 07</span>
            <span
              v-if="currentStage.gateLabel"
              class="status-pill"
              :class="currentStage.gateTone === 'live' ? 'status-pill--live' : 'status-pill--gate'"
            >
              <span class="status-dot" />
              {{ currentStage.gateLabel }}
            </span>
          </div>
          <h3 class="stage-detail__title">{{ currentStage.name }} — {{ currentStage.headline }}</h3>
          <p class="stage-detail__desc">{{ currentStage.desc }}</p>
        </div>

        <div class="stage-detail__cmd">
          <div class="stage-detail__cmd-label mono">{{ t.cmdLabel }}</div>
          <pre class="stage-detail__pre mono"><span class="tok-prompt">$</span> {{ currentStage.cmd }}
<span class="tok-out">{{ currentStage.output }}</span></pre>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()
const activeIdx = ref(3) // Default highlight: 04 Evaluate (the signature governance stage)

const copy = {
  en: {
    eyebrow: 'Governed Lifecycle',
    title: 'Manage employees like people. Ship them like code.',
    lede: 'Every digital employee moves through a deterministic seven-stage pipeline — with quantitative evaluation and approval gates guarding every promotion.',
    cmdLabel: 'CLI Equivalent',
    stages: [
      {
        name: 'Hire',
        headline: 'Scaffold & register the manifest',
        desc: 'Author a declarative employee.yaml in Git or Studio and onboard the digital employee into your registry with explicit scope and role.',
        cmd: 'zev init zevops --role sre',
        output: 'created ./zevops/employee.yaml (zevzev.io/v1)',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: 'Train',
        headline: 'Attach skills & institutional memory',
        desc: 'Compose versioned skill packages, SOPs, and shared knowledge bases onto the employee instead of rewriting ad-hoc prompts.',
        cmd: 'zev skill attach zevops incident-response k8s-debug',
        output: 'attached 2 versioned skills to zevops',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: 'Deploy',
        headline: 'Launch onto local daemon or node pool',
        desc: 'Start the employee on your local zevd daemon or dispatch it across a team shared node pool (Mac / Linux / GPU).',
        cmd: 'zev deploy ./zevops',
        output: 'employee "zevops" running on node local-01 ✓',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: 'Evaluate',
        headline: 'Score against real role benchmarks',
        desc: 'Run deterministic evaluation suites before trusting an employee in production. Promotion is blocked if score drops below threshold.',
        cmd: 'zev eval zevops --suite prod-sre',
        output: 'Score: 94/100 · Result: PASSED (gate satisfied) ✓',
        gate: true,
        gateLabel: 'Eval Gate · 94/100 Passed',
        gateTone: 'live'
      },
      {
        name: 'Upgrade',
        headline: 'Swap models or skills safely',
        desc: 'Upgrade runtimes, add new capabilities, and automatically run regression evals with human sign-off before rollout.',
        cmd: 'zev upgrade zevops --model flagship-v2 --verify',
        output: 'regression +3.2% · awaiting human sign-off',
        gate: true,
        gateLabel: 'Human Approval Checkpoint',
        gateTone: 'gate'
      },
      {
        name: 'Transfer',
        headline: 'Move proven employees across teams',
        desc: 'Export the portable manifest + skills bundle and transfer a battle-tested digital employee to another department or cluster.',
        cmd: 'zev export zevops -o zevops.bundle.tgz',
        output: 'exported portable Employee v1 bundle',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: 'Retire',
        headline: 'Revoke credentials & archive audit logs',
        desc: 'Decommission gracefully in one command — instantly revoking gateway tokens while preserving institutional memory and audit history.',
        cmd: 'zev stop zevops --revoke-tokens --archive',
        output: 'credentials revoked · audit trail archived ✓',
        gate: true,
        gateLabel: 'Zero-Trust Revocation',
        gateTone: 'gate'
      }
    ]
  },
  zh: {
    eyebrow: '全链路生命周期',
    title: '像管理人一样管理员工，像交付代码一样交付他们。',
    lede: '每一名数字员工都遵循确定性的七阶段受治理生命周期 —— 由量化评估与人工审批门禁守护每一次上线与变更。',
    cmdLabel: '对应 CLI 命令',
    stages: [
      {
        name: '雇佣',
        headline: '创建声明式清单并注册入编',
        desc: '在 Git 或 Studio 中编写 employee.yaml，明确岗位职责、边界与权限等级，纳入组织注册中心。',
        cmd: 'zev init zevops --role sre',
        output: 'created ./zevops/employee.yaml (zevzev.io/v1)',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: '训练',
        headline: '装配技能包与组织记忆',
        desc: '按需挂载版本化技能包、专家 SOP 与团队知识库，沉淀可复用能力而非零散提示词。',
        cmd: 'zev skill attach zevops incident-response k8s-debug',
        output: 'attached 2 versioned skills to zevops',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: '部署',
        headline: '下发至本机守护进程或共享节点池',
        desc: '一键部署至个人本机 zevd，或由企业控制面调度至 Mac / Linux / GPU 共享异构节点池。',
        cmd: 'zev deploy ./zevops',
        output: 'employee "zevops" running on node local-01 ✓',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: '评估',
        headline: '对照岗位基准集量化打分',
        desc: '上岗前自动执行岗位评测集，未达标自动拦截晋升，用客观分数回答「它能否胜任生产任务」。',
        cmd: 'zev eval zevops --suite prod-sre',
        output: 'Score: 94/100 · Result: PASSED (gate satisfied) ✓',
        gate: true,
        gateLabel: '评估门禁 · 94/100 通过',
        gateTone: 'live'
      },
      {
        name: '升级',
        headline: '安全切换模型与回归验收',
        desc: '更换底层模型或新增技能时自动跑回归评测，高危变更触发人工确认后再放量。',
        cmd: 'zev upgrade zevops --model flagship-v2 --verify',
        output: 'regression +3.2% · awaiting human sign-off',
        gate: true,
        gateLabel: '人工审批门禁',
        gateTone: 'gate'
      },
      {
        name: '交接',
        headline: '跨部门与跨环境无损迁移',
        desc: '打包导出一份久经验证的数字员工清单与技能组合，跨团队或跨集群一键复刻上岗。',
        cmd: 'zev export zevops -o zevops.bundle.tgz',
        output: 'exported portable Employee v1 bundle',
        gate: false,
        gateLabel: '',
        gateTone: 'live'
      },
      {
        name: '注销',
        headline: '一键收回凭据并归档审计',
        desc: '下线时即时吊销工具网关访问凭据，完整保留沉淀的组织记忆与不可篡改审计日志。',
        cmd: 'zev stop zevops --revoke-tokens --archive',
        output: 'credentials revoked · audit trail archived ✓',
        gate: true,
        gateLabel: '零信任权限回收',
        gateTone: 'gate'
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
const currentStage = computed(() => t.value.stages[activeIdx.value])
</script>

<style scoped>
.life__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 42px;
}

.rail {
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: var(--border-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.rail__btn {
  width: 100%;
  border: none;
  background: var(--surface);
  color: var(--text-dim);
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  cursor: pointer;
  position: relative;
  text-align: left;
  font-family: inherit;
  transition: background 140ms ease, color 140ms ease;
}
.rail__btn:hover {
  background: var(--surface-hover);
  color: var(--text);
}
.rail__btn.is-active {
  background: var(--bg-elev-2);
  color: var(--text);
}
.rail__btn.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--accent);
}
.rail__num {
  font-size: 11px;
  color: var(--text-faint);
}
.rail__btn.is-active .rail__num {
  color: var(--accent);
}
.rail__name {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 650;
}
.rail__gate-dot {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--live);
}

.stage-detail {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
  gap: 28px;
  align-items: center;
  padding: 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}
.stage-detail__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.stage-detail__step {
  font-size: 11.5px;
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 0.06em;
}
.stage-detail__title {
  font-size: 1.32rem;
  margin-bottom: 10px;
}
.stage-detail__desc {
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.65;
}
.stage-detail__cmd {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.stage-detail__cmd-label {
  padding: 8px 14px;
  font-size: 11px;
  color: var(--text-faint);
  border-bottom: 1px solid var(--border-soft);
  background: var(--bg-elev);
}
.stage-detail__pre {
  margin: 0;
  padding: 16px;
  font-size: 12.5px;
  line-height: 1.75;
  overflow-x: auto;
  color: var(--text);
}

@media (max-width: 920px) {
  .life__head,
  .stage-detail {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .rail {
    grid-template-columns: repeat(4, 1fr);
  }
}
@media (max-width: 560px) {
  .rail {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
