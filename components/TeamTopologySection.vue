<template>
  <section id="team" class="section">
    <div class="container">
      <div class="topo__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <div class="topo__shell">
        <div class="topo__bar">
          <div class="topo__bar-left">
            <span class="topo__live" />
            <strong>{{ t.barTitle }}</strong>
            <span class="mono topo__crumb">{{ t.crumb }}</span>
          </div>
          <span class="topo__hint">{{ t.hint }}</span>
        </div>

        <div class="topo__grid">
          <div class="topo__col">
            <div
              v-for="a in t.agents"
              :key="a.id"
              class="topo__node topo__agent"
              :class="{ 'is-active': activeAgent === a.id, 'is-dim': activeAgent && activeAgent !== a.id }"
              @mouseenter="activeAgent = a.id"
              @mouseleave="activeAgent = null"
            >
              <span class="topo__ava" :style="{ background: a.color }">
                {{ a.short }}
              </span>
              <div class="topo__body">
                <div class="topo__top">
                  <span class="topo__name">{{ a.name }}</span>
                  <span class="topo__badge mono">{{ a.badge }}</span>
                </div>
                <div class="topo__status">
                  <span class="topo__dot" :class="{ amber: a.id === 'ops' }" />
                  <span>{{ a.status }}</span>
                </div>
              </div>
              <span class="topo__port topo__port--right" />
            </div>
          </div>

          <div class="topo__wires" aria-hidden="true">
            <svg viewBox="0 0 200 448" preserveAspectRatio="none" class="topo__svg">
              <defs>
                <linearGradient id="wireGradIo" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#4d7cff" />
                  <stop offset="100%" stop-color="#2ee6b8" />
                </linearGradient>
              </defs>
              <g
                v-for="e in edges"
                :key="e.id"
                class="wire__group"
                :class="{ 'is-dim': !isEdgeHighlighted(e) }"
              >
                <path :d="e.d" class="wire__base" />
                <path :d="e.d" class="wire__flow" />
                <circle r="3.4" class="wire__packet">
                  <animateMotion :dur="e.dur" :begin="e.delay" repeatCount="indefinite" :path="e.d" />
                </circle>
              </g>
            </svg>
          </div>

          <div class="topo__col">
            <div
              v-for="p in t.primitives"
              :key="p.id"
              class="topo__node topo__prim"
              :class="{ 'is-target': isPrimitiveHighlighted(p.id) }"
            >
              <span class="topo__port topo__port--left" />
              <div class="topo__body">
                <div class="topo__top">
                  <span class="topo__pdot" :style="{ background: p.accent }" :class="{ amber: p.amber }" />
                  <span class="topo__name">{{ p.title }}</span>
                </div>
                <div class="topo__meta">{{ p.meta }}</div>
                <div v-if="p.progress" class="topo__bar-track">
                  <div class="topo__bar-fill" :style="{ width: `${p.progress}%` }" />
                </div>
                <div class="topo__detail">{{ p.detail }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="topo__feed">
          <div class="feed__head">
            <span class="mono feed__title">{{ t.feedTitle }}</span>
            <span class="mono feed__sub">{{ t.feedSub }}</span>
          </div>
          <div class="feed__rows">
            <div v-for="(row, i) in t.feed" :key="i" class="feed__row">
              <span class="mono feed__tag">{{ row.tag }}</span>
              <strong class="feed__actor">{{ row.actor }}</strong>
              <span class="feed__msg">{{ row.msg }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()
const activeAgent = ref<string | null>(null)

const agentTargets: Record<string, string[]> = {
  coord: ['brief', 'tasks', 'board'],
  'prod-a': ['tasks', 'board'],
  data: ['board', 'claims'],
  dev: ['tasks', 'board', 'claims'],
  ops: ['approval', 'board']
}

const edges = [
  { id: 'e1', from: 'coord', to: 'brief', d: 'M 0,44 C 85,44 115,44 200,44', dur: '3.2s', delay: '0s' },
  { id: 'e2', from: 'coord', to: 'board', d: 'M 0,44 C 95,44 105,314 200,314', dur: '4.1s', delay: '0.6s' },
  { id: 'e3', from: 'prod-a', to: 'tasks', d: 'M 0,134 C 85,134 115,134 200,134', dur: '3.0s', delay: '0.3s' },
  { id: 'e4', from: 'prod-a', to: 'board', d: 'M 0,134 C 90,134 110,314 200,314', dur: '3.8s', delay: '1.1s' },
  { id: 'e5', from: 'data', to: 'board', d: 'M 0,224 C 85,224 115,314 200,314', dur: '3.4s', delay: '0.5s' },
  { id: 'e6', from: 'dev', to: 'tasks', d: 'M 0,314 C 90,314 110,134 200,134', dur: '4.0s', delay: '0.9s' },
  { id: 'e7', from: 'dev', to: 'claims', d: 'M 0,314 C 85,314 115,404 200,404', dur: '3.3s', delay: '1.4s' },
  { id: 'e8', from: 'ops', to: 'approval', d: 'M 0,404 C 95,404 105,224 200,224', dur: '3.6s', delay: '0.2s' },
  { id: 'e9', from: 'ops', to: 'board', d: 'M 0,404 C 85,404 115,314 200,314', dur: '3.5s', delay: '1.7s' }
]

const copy = {
  en: {
    eyebrow: 'Multi-Employee Orchestration',
    title: 'One Coordinator, five shared primitives, live collaboration.',
    lede: 'Inside ZevZev Studio, digital employees collaborate through structured primitives — Brief, Shared Task Board, Plan Approval, Team Blackboard, and File Claims — instead of chaotic isolated chats.',
    barTitle: 'Agent Team Room',
    crumb: 'workspace · q4-launch · live',
    hint: 'Hover an employee to trace active flows',
    agents: [
      { id: 'coord', short: 'L', name: 'ZevLead · Coordinator', badge: 'lead', status: 'Orchestrating', color: '#4d7cff' },
      { id: 'prod-a', short: 'P', name: 'Product · Model A', badge: 'office', status: 'Running', color: '#38bdf8' },
      { id: 'data', short: 'D', name: 'ZevData', badge: 'data', status: 'Running', color: '#34d399' },
      { id: 'dev', short: 'Z', name: 'ZevDev', badge: 'dev', status: 'Running', color: '#818cf8' },
      { id: 'ops', short: 'O', name: 'ZevOps', badge: 'sre', status: 'Waiting approval', color: '#f59e0b' }
    ],
    primitives: [
      { id: 'brief', title: 'Mission Brief', meta: 'Confirmed · 6 acceptance criteria', detail: 'Broadcast to all 4 specialists', accent: '#7cc5ff', progress: 0, amber: false },
      { id: 'tasks', title: 'Shared Task Board', meta: '2 running · 3 todo · 4 done', detail: 'Product finished T1 → unlocked T2/T4', accent: '#4d7cff', progress: 58, amber: false },
      { id: 'approval', title: 'Plan Approval Gate', meta: 'Human-in-the-loop · Active', detail: 'ZevOps paused for sign-off before rollout', accent: '#f59e0b', progress: 0, amber: true },
      { id: 'board', title: 'Team Blackboard', meta: '12 posts · async cross-agent sync', detail: 'ZevData read #8–#11 · ZevDev posted #12', accent: '#34d399', progress: 0, amber: false },
      { id: 'claims', title: 'File Claims', meta: '2 active locks · zero conflicts', detail: 'ZevDev locked auth.ts · ZevData locked q4.csv', accent: '#818cf8', progress: 0, amber: false }
    ],
    feedTitle: 'RECENT DATAFLOW',
    feedSub: 'blackboard · tasks · approvals',
    feed: [
      { tag: 'blackboard', actor: 'ZevDev', msg: 'posted #12 — synced contract & 94% test pass' },
      { tag: 'task-board', actor: 'ZevData', msg: 'read #8–#11 and published retention report' },
      { tag: 'approval', actor: 'ZevOps', msg: 'paused at human gate — awaiting confirmation' },
      { tag: 'coordinator', actor: 'Lead', msg: 'notified: T1 & T2 done → triggering final review' }
    ]
  },
  zh: {
    eyebrow: '多数字员工编排',
    title: '一个协调器、五大共享原语、实时协同拓扑。',
    lede: '在 ZevZev Studio 中，多位数字员工通过「需求简报、共享任务板、计划审批、团队黑板、文件认领」五大结构化原语异步协同，彻底告别孤岛式单轮聊天。',
    barTitle: '智能体团队协作室',
    crumb: 'workspace · q4-launch · 实时',
    hint: '悬停左侧员工高亮数据流路径',
    agents: [
      { id: 'coord', short: '领', name: 'ZevLead · 编排协调', badge: 'lead', status: '正在调度', color: '#4d7cff' },
      { id: 'prod-a', short: '产', name: '产品专家 · Model A', badge: 'office', status: '进行中', color: '#38bdf8' },
      { id: 'data', short: '数', name: 'ZevData', badge: 'data', status: '进行中', color: '#34d399' },
      { id: 'dev', short: '研', name: 'ZevDev', badge: 'dev', status: '进行中', color: '#818cf8' },
      { id: 'ops', short: '运', name: 'ZevOps', badge: 'sre', status: '等待人工审批', color: '#f59e0b' }
    ],
    primitives: [
      { id: 'brief', title: '需求简报', meta: '已确认 · 6 条验收标准', detail: '已送达全部 4 位数字员工', accent: '#7cc5ff', progress: 0, amber: false },
      { id: 'tasks', title: '共享任务板', meta: '2 进行中 · 3 待办 · 4 已完成', detail: '产品专家完成 T1 → 解锁 T2 / T4', accent: '#4d7cff', progress: 58, amber: false },
      { id: 'approval', title: '计划审批门禁', meta: '人工确认 · 已开启', detail: 'ZevOps 等待批准生产变更计划', accent: '#f59e0b', progress: 0, amber: true },
      { id: 'board', title: '团队黑板', meta: '12 条帖子 · 跨员工互通', detail: 'ZevData 读取 #8–#11 · ZevDev 发帖 #12', accent: '#34d399', progress: 0, amber: false },
      { id: 'claims', title: '文件认领', meta: '2 项活动锁定 · 零踩踏', detail: 'ZevDev 锁定 auth.ts · ZevData 锁定 q4.csv', accent: '#818cf8', progress: 0, amber: false }
    ],
    feedTitle: '最近的数据流',
    feedSub: '团队黑板 · 任务认领 · 人工审批',
    feed: [
      { tag: '团队黑板', actor: 'ZevDev', msg: '发布了 #12 — 已同步接口契约与核心单测' },
      { tag: '共享任务板', actor: 'ZevData', msg: '读取 #8–#11 并输出 Q4 留存归因分析' },
      { tag: '计划审批', actor: 'ZevOps', msg: '已触发人工门禁 — 等待负责人批准' },
      { tag: '协调器', actor: 'Lead', msg: '收到 T1 & T2 完成通知 → 推进最终评审' }
    ]
  }
}

const t = computed(() => copy[locale.value])

function isEdgeHighlighted(edge: { from: string; to: string }) {
  if (!activeAgent.value) return true
  return edge.from === activeAgent.value
}

function isPrimitiveHighlighted(primId: string) {
  if (!activeAgent.value) return false
  return (agentTargets[activeAgent.value] ?? []).includes(primId)
}
</script>

<style scoped>
.topo__head {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 40px;
  align-items: end;
  margin-bottom: 42px;
}

.topo__shell {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.9);
}

.topo__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 20px;
  background: var(--bg-elev-2);
  border-bottom: 1px solid var(--border-soft);
  font-size: 0.88rem;
  flex-wrap: wrap;
}

.topo__bar-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.topo__live {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--live);
  animation: ioPulse 2s infinite;
}

.topo__crumb {
  font-size: 0.78rem;
  color: var(--text-faint);
}

.topo__hint {
  font-size: 0.78rem;
  color: var(--text-faint);
}

.topo__grid {
  display: grid;
  grid-template-columns: minmax(240px, 1fr) 200px minmax(270px, 1.15fr);
  align-items: stretch;
  padding: 24px 22px;
  background: radial-gradient(600px 260px at 50% 45%, rgba(77, 124, 255, 0.06), transparent 72%);
}

.topo__col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.topo__node {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 78px;
  padding: 12px 14px;
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  border-radius: 10px;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
}

.topo__agent {
  cursor: pointer;
}

.topo__agent:hover,
.topo__agent.is-active {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px rgba(77, 124, 255, 0.25), 0 10px 24px -14px var(--accent-glow);
  transform: translateX(3px);
}

.topo__node.is-dim {
  opacity: 0.42;
}

.topo__prim.is-target {
  border-color: var(--accent);
  background: rgba(77, 124, 255, 0.06);
  transform: translateX(-2px);
}

.topo__ava {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}

.topo__body {
  min-width: 0;
  flex: 1;
}

.topo__top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.topo__name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.topo__badge {
  margin-left: auto;
  font-size: 0.7rem;
  color: var(--text-faint);
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 1px 6px;
}

.topo__status {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 4px;
  font-size: 0.78rem;
  color: var(--text-dim);
}

.topo__dot,
.topo__pdot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex: 0 0 auto;
}

.topo__dot {
  animation: ioPulse 2.2s infinite;
}

.topo__dot.amber,
.topo__pdot.amber {
  background: #f59e0b;
  animation: ioPulseAmber 1.8s infinite;
}

.topo__meta {
  margin-top: 3px;
  font-size: 0.78rem;
  color: var(--text-dim);
}

.topo__detail {
  margin-top: 3px;
  font-size: 0.75rem;
  color: var(--text-faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.topo__bar-track {
  margin-top: 6px;
  height: 5px;
  border-radius: 999px;
  background: var(--bg-elev-2);
  overflow: hidden;
}

.topo__bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #4d7cff, #7cc5ff, #4d7cff);
  background-size: 200% 100%;
  animation: ioShimmer 3s linear infinite;
}

.topo__port {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--bg);
  border: 2px solid var(--accent);
  transform: translateY(-50%);
}

.topo__port--right {
  right: -5px;
}

.topo__port--left {
  left: -5px;
}

.topo__wires {
  display: flex;
  align-items: stretch;
}

.topo__svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.wire__group {
  transition: opacity 0.25s ease;
}

.wire__group.is-dim {
  opacity: 0.14;
}

.wire__base {
  fill: none;
  stroke: #26262c;
  stroke-width: 1.5;
}

.wire__flow {
  fill: none;
  stroke: url(#wireGradIo);
  stroke-width: 1.9;
  stroke-dasharray: 6 10;
  animation: ioDash 2.6s linear infinite;
}

.wire__packet {
  fill: #4d7cff;
  filter: drop-shadow(0 0 5px rgba(77, 124, 255, 0.8));
}

.topo__feed {
  border-top: 1px solid var(--border-soft);
  background: var(--bg);
  padding: 15px 20px;
}

.feed__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.feed__title {
  font-size: 0.74rem;
  color: var(--accent);
  letter-spacing: 0.06em;
}

.feed__sub {
  font-size: 0.74rem;
  color: var(--text-faint);
}

.feed__rows {
  display: grid;
  gap: 8px;
}

.feed__row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.82rem;
  flex-wrap: wrap;
}

.feed__tag {
  font-size: 0.72rem;
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--accent-dim);
  color: var(--accent);
}

.feed__actor {
  color: var(--text);
  font-weight: 600;
}

.feed__msg {
  color: var(--text-dim);
}

@keyframes ioDash {
  to {
    stroke-dashoffset: -32;
  }
}

@keyframes ioPulse {
  0% {
    box-shadow: 0 0 0 0 rgba(46, 230, 184, 0.55);
  }
  70% {
    box-shadow: 0 0 0 7px rgba(46, 230, 184, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(46, 230, 184, 0);
  }
}

@keyframes ioPulseAmber {
  0% {
    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.55);
  }
  70% {
    box-shadow: 0 0 0 7px rgba(245, 158, 11, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0);
  }
}

@keyframes ioShimmer {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 200% 50%;
  }
}

@media (max-width: 940px) {
  .topo__head,
  .topo__grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .topo__wires,
  .topo__port,
  .topo__hint {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .topo__live,
  .topo__dot,
  .topo__pdot,
  .wire__flow,
  .topo__bar-fill {
    animation: none;
  }
  .wire__packet {
    display: none;
  }
}
</style>
