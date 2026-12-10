<template>
  <section id="zevops" class="section section--elev">
    <div class="container zevops">
      <div class="zevops__copy">
        <span class="eyebrow">{{ t.eyebrow }}</span>
        <h2 class="section-title">{{ t.title }}</h2>
        <p class="section-lede">{{ t.lede }}</p>

        <ul class="zevops__list">
          <li v-for="c in t.caps" :key="c">
            <span class="zevops__check mono" aria-hidden="true">✓</span>
            <span>{{ c }}</span>
          </li>
        </ul>

        <div class="zevops__roster">
          <span class="mono zevops__roster-label">{{ t.rosterLabel }}</span>
          <div class="zevops__pills">
            <span class="status-pill status-pill--brand"><span class="status-dot" />ZevLead</span>
            <span class="status-pill status-pill--live"><span class="status-dot" />ZevDev</span>
            <span class="status-pill status-pill--gate"><span class="status-dot" />ZevOps</span>
            <span class="status-pill status-pill--live"><span class="status-dot" />ZevData</span>
            <span class="status-pill status-pill--brand"><span class="status-dot" />ZevDesk</span>
          </div>
        </div>
      </div>

      <div class="zevops__demo">
        <div class="panel">
          <div class="panel__bar">
            <span class="panel__title">
              <span class="status-dot" style="color: var(--live)" />
              zevops — incident #4821
            </span>
            <span class="status-pill" :class="approved ? 'status-pill--live' : 'status-pill--gate'">
              <span class="status-dot" />
              {{ approved ? t.statusApproved : t.statusWaiting }}
            </span>
          </div>

          <div class="panel__body">
            <pre class="code" v-html="log" />
          </div>

          <div class="gate-banner" :class="{ 'is-approved': approved }">
            <div class="gate-banner__info">
              <div class="gate-banner__tag mono">
                {{ approved ? t.gateApprovedTag : t.gatePendingTag }}
              </div>
              <div class="gate-banner__msg">
                {{ approved ? t.gateApprovedMsg : t.gatePendingMsg }}
              </div>
            </div>

            <button
              type="button"
              class="gate-btn"
              :class="{ 'is-approved': approved }"
              @click="approved = !approved"
            >
              {{ approved ? t.resetBtn : t.approveBtn }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()
const approved = ref(false)

const copy = {
  en: {
    eyebrow: 'Flagship Digital Employee',
    title: 'Meet ZevOps, your 24×7 AI SRE.',
    lede: 'ZevOps ships out of the box alongside ZevDesk (office & support), ZevData (analytics), ZevDev (engineering), and ZevLead (orchestration). When a 3am alert fires, ZevOps triages root cause, opens the GitHub issue, and pauses cleanly at your approval gate.',
    rosterLabel: 'BUILT-IN ROSTER',
    caps: [
      'Correlates Prometheus/Grafana alerts with recent deploys',
      'Inspects Kubernetes pod logs and narrows root cause',
      'Files a structured GitHub issue with evidence attached',
      'Drafts a crisp incident report for the on-call engineer',
      'Pauses before any production mutation for human sign-off'
    ],
    statusWaiting: 'Awaiting Approval',
    statusApproved: 'Approved · Executed',
    gatePendingTag: '▲ APPROVAL GATE · production-change',
    gatePendingMsg: 'Scale DB max_connections & roll api-gateway pool patch (rollback verified)',
    gateApprovedTag: '✓ APPROVED BY ON-CALL LEAD · AUDIT LOGGED',
    gateApprovedMsg: 'Rollout applied cleanly · p99 latency returned to 42ms · postmortem archived',
    approveBtn: 'Approve',
    resetBtn: 'Reset'
  },
  zh: {
    eyebrow: '旗舰数字员工',
    title: '认识 ZevOps —— 你的 7×24 AI SRE。',
    lede: '开箱内置 ZevOps，并随附 ZevDesk（办公与服务）、ZevData（数据分析）、ZevDev（研发工程）与 ZevLead（编排协调）。凌晨 3 点告警触发时，ZevOps 自动完成排查并起草报告，在高危变更前精准停在人工审批门禁。',
    rosterLabel: '内置标准员工体系',
    caps: [
      '自动关联告警信号与近期发布变更记录',
      '查询指标并排查 Kubernetes 容器日志上下文',
      '推理定位根因，附带完整证据链创建 GitHub Issue',
      '为值班工程师起草结构化事故复盘报告',
      '任何生产环境写操作前强制等待人工批准'
    ],
    statusWaiting: '等待人工审批',
    statusApproved: '已批准 · 执行完成',
    gatePendingTag: '▲ 人工审批门禁 · production-change',
    gatePendingMsg: '申请扩容 DB max_connections 并滚动更新连接池配置（已校验回滚预案）',
    gateApprovedTag: '✓ 值班主管已批准 · 已写入不可篡改审计日志',
    gateApprovedMsg: '变更已安全生效 · api-gateway p99 恢复至 42ms · 复盘已归档',
    approveBtn: '模拟批准',
    resetBtn: '重置状态'
  }
}
const t = computed(() => copy[locale.value])

const log = `<span class="tok-comment"># alert received · api-gateway p99 latency > 1800ms</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">triaging alert</span> <span class="tok-key">ALT-4821</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">querying</span> <span class="tok-str">grafana</span> <span class="tok-out">metrics (window=30m)</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">inspecting</span> <span class="tok-str">kubernetes</span> <span class="tok-out">logs for</span> <span class="tok-key">svc/api-gateway</span>
<span class="tok-out">  → connection pool exhausted after deploy</span> <span class="tok-key">v2.14.0</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">root cause:</span> <span class="tok-str">DB max_connections not scaled with replicas</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">filed</span> <span class="tok-str">github</span> <span class="tok-out">issue</span> <span class="tok-key">#4821</span> <span class="tok-ok">✓</span>
<span class="tok-prompt">zevops ›</span> <span class="tok-out">drafted incident report</span> <span class="tok-ok">✓</span>
<span class="tok-gate">zevops › paused at approval gate: [production-change]</span>`
</script>

<style scoped>
.zevops {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: 52px;
  align-items: center;
}
.zevops__list {
  list-style: none;
  margin: 26px 0 28px;
  padding: 0;
  display: grid;
  gap: 11px;
}
.zevops__list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--text-dim);
  font-size: 0.95rem;
}
.zevops__check {
  color: var(--live);
  font-weight: 700;
  flex-shrink: 0;
}
.zevops__roster {
  padding-top: 20px;
  border-top: 1px solid var(--border-soft);
}
.zevops__roster-label {
  display: block;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--text-faint);
  margin-bottom: 10px;
}
.zevops__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.zevops__demo {
  min-width: 0;
}
.gate-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  background: var(--gate-dim);
  border-top: 1px solid var(--gate-border);
  transition: background 180ms ease, border-color 180ms ease;
}
.gate-banner.is-approved {
  background: var(--live-dim);
  border-top-color: var(--live-border);
}
.gate-banner__tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--gate);
  letter-spacing: 0.04em;
  margin-bottom: 3px;
}
.gate-banner.is-approved .gate-banner__tag {
  color: var(--live);
}
.gate-banner__msg {
  font-size: 12.5px;
  color: var(--text);
  line-height: 1.45;
}
.gate-btn {
  flex-shrink: 0;
  border: none;
  background: var(--gate);
  color: #090b10;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 7px;
  cursor: pointer;
  transition: opacity 140ms ease, background 140ms ease;
}
.gate-btn:hover {
  opacity: 0.9;
}
.gate-btn.is-approved {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text);
}
@media (max-width: 960px) {
  .zevops {
    grid-template-columns: 1fr;
    gap: 38px;
  }
}
@media (max-width: 560px) {
  .gate-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
