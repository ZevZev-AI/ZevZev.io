<template>
  <section id="bot-first" class="section">
    <div class="container">
      <div class="bf__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <!-- 4-Quadrant Interactive Selector -->
      <div class="bf__quads" role="tablist" aria-label="Bot-First routing quadrants">
        <button
          v-for="(q, idx) in t.quadrants"
          :key="q.code"
          type="button"
          role="tab"
          class="bf__qcard"
          :class="[`bf__qcard--${q.tone}`, { 'is-active': activeQuad === idx }]"
          :aria-selected="activeQuad === idx"
          @click="activeQuad = idx"
        >
          <div class="bf__qtop">
            <span class="mono bf__qcode">{{ q.code }}</span>
            <span class="status-pill" :class="`status-pill--${q.tone}`">
              <span class="status-dot" />
              {{ q.badge }}
            </span>
          </div>
          <div class="bf__qflow mono">{{ q.flow }}</div>
          <h3 class="bf__qtitle">{{ q.title }}</h3>
          <p class="bf__qdesc">{{ q.desc }}</p>
        </button>
      </div>

      <!-- Interactive Protocol Trace Inspector -->
      <div class="bf__trace">
        <div class="bf__trace-bar">
          <div class="bf__trace-left">
            <span class="status-dot" :style="{ color: activeColor }" />
            <strong class="mono">{{ currentQuad.code }}</strong>
            <span class="mono bf__trace-route">{{ currentQuad.wireMeta }}</span>
          </div>
          <span class="mono bf__trace-kpi">{{ currentQuad.outcome }}</span>
        </div>

        <div class="bf__trace-body">
          <div class="bf__trace-col">
            <div class="mono bf__col-label">{{ t.requestLabel }}</div>
            <pre class="bf__code mono">{{ currentQuad.requestSnippet }}</pre>
          </div>
          <div class="bf__trace-col">
            <div class="mono bf__col-label">{{ t.responseLabel }}</div>
            <pre class="bf__code mono" :class="`bf__code--${currentQuad.tone}`">{{ currentQuad.responseSnippet }}</pre>
          </div>
        </div>

        <div class="bf__invariants">
          <div v-for="inv in t.invariants" :key="inv.label" class="bf__inv">
            <span class="mono bf__inv-k">{{ inv.label }}</span>
            <span class="bf__inv-v">{{ inv.value }}</span>
          </div>
        </div>
      </div>

      <!-- Local-First Cross-Agent Memory Hub (L0 / L1 / L2) -->
      <div class="mem">
        <div class="mem__head">
          <div>
            <span class="eyebrow" style="margin-bottom: 10px">{{ t.memoryEyebrow }}</span>
            <h3 class="mem__title">{{ t.memoryTitle }}</h3>
          </div>
          <p class="mem__lede">{{ t.memoryLede }}</p>
        </div>

        <div class="mem__layers">
          <article
            v-for="layer in t.memoryLayers"
            :key="layer.level"
            class="mem__card"
            :class="`mem__card--${layer.tone}`"
          >
            <div class="mem__top">
              <span class="mono mem__level">{{ layer.level }}</span>
              <span class="status-pill" :class="`status-pill--${layer.tone}`">
                <span class="status-dot" />
                {{ layer.residency }}
              </span>
            </div>
            <h4 class="mem__name">{{ layer.name }}</h4>
            <p class="mem__desc">{{ layer.desc }}</p>
            <div class="mem__meta mono">{{ layer.mechanism }}</div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()
const activeQuad = ref(0)

const copy = {
  en: {
    eyebrow: 'Bot-First Collaboration Network · A2A · H2A · A2H · H2H',
    title: 'Let teammates and agents ask your Primary Bot first — escalate only when judgment matters.',
    lede: 'When every person runs AI agents, humans quickly turn into human routers copy-pasting context across chats. ZevZev gives every member a Primary Bot (@handle) backed by local memory so routine lookups resolve automatically and approvals arrive with pre-checked evidence and a 1-click draft.',
    requestLabel: 'INBOUND REQUEST & ROUTING',
    responseLabel: 'ON-DEVICE BOT EXECUTION / ESCALATION',
    quadrants: [
      {
        code: 'A2A',
        tone: 'brand',
        badge: 'Zero human forwarding',
        flow: 'Agent → Teammate Primary Bot',
        title: 'Agent-to-Agent Direct Lookup',
        desc: 'Cross-member coding and ops agents query each other’s Primary Bots directly for API contracts, schema details, or staging ports.',
        wireMeta: 'POST /v1/a2a/ask · queue org:user_b · waitSeconds=25',
        outcome: 'Deflected in 3.2s · 0 interruptions',
        requestSnippet: `from:  @alex/agent (ZevDev · billing-api)
to:    @maya (Primary Bot · auth-service)
query: "What signing algorithm & JWKS TTL does
        login.zevzev.ai enforce for Studio tokens?"`,
        responseSnippet: `[AUTO-ANSWERED · L1 LOCAL MEMORY + WORKTREE]
- Algorithm: ES256 (kid rotated via JWKS cache)
- Token TTL: 15m access / 12h OpenSSH CA cert
- Source:    src/auth/jwks.go:L42 (policy-filtered)
Raw chats stayed 100% on @maya's device.`
      },
      {
        code: 'H2A',
        tone: 'live',
        badge: '70%+ deflection',
        flow: 'Human → Teammate Primary Bot',
        title: 'Ask the Primary Bot First',
        desc: 'Teammates ask @handle from Studio, Console, or IM and get immediate, workspace-grounded answers without breaking expert deep work.',
        wireMeta: 'H2A · @ferris · policy=bot_first · acl=org',
        outcome: 'Answered in 2.4s · Flow preserved',
        requestSnippet: `from:  @lin (Product Lead · Office Folder)
to:    @ferris (Primary Bot · Platform)
query: "Did the CN region router cutover finish
        and which domain does Studio default to?"`,
        responseSnippet: `[AUTO-ANSWERED · L1 ON-DEVICE RETRIEVAL]
- Status: Completed & verified in Global + CN
- Global: console/login/relay/router.zevzev.ai
- CN:     console/login/relay/router.zevzev.cn
- Isolation: 100% physical & data separated.`
      },
      {
        code: 'A2H',
        tone: 'gate',
        badge: 'Evidence + 1-click Draft',
        flow: 'Primary Bot → Human Escalation Inbox',
        title: 'Structured Escalation to Human',
        desc: 'Risky writes, production approvals, low confidence, or private data trigger [ESCALATE] with pre-checked evidence and an editable draft reply.',
        wireMeta: 'A2H · trigger=approval_required · [ESCALATE]',
        outcome: '1-click Approve / Edit in Inbox',
        requestSnippet: `from:  @sam/agent (ZevOps · SRE On-Call)
to:    @maya (Primary Bot · auth-service)
query: "Approve rotating prod Relay signing key
        and draining old sessions in eu-west?"`,
        responseSnippet: `[ESCALATE]
Reason:   approval_required + production write_action
Evidence: staging soak passed (0 drops / 40m);
          2 active Studio connectors need graceful drain
Draft:    "Approved for 02:00 UTC window with dual-key
          overlap enabled for 30 minutes."`
      },
      {
        code: 'H2H',
        tone: 'gate',
        badge: 'Urgent & Offline Fallback',
        flow: 'Human → Human Escalation Inbox',
        title: 'Direct Human Escalation',
        desc: 'Urgent incidents (urgent: true), offline Primary Bots, or direct_human policies route straight to the human owner with full auditability.',
        wireMeta: 'H2H · urgent=true · bypass=direct_human',
        outcome: 'Delivered immediately · Audited',
        requestSnippet: `from:  @ops-lead (Incident Commander)
to:    @maya (Human Owner · urgent: true)
query: "SEV-1 payment webhook spike — confirm
        immediate rollback of release v2.18.4."`,
        responseSnippet: `[DIRECT ESCALATION · ESCALATION INBOX + IM]
- Bypassed Primary Bot (urgent flag honored)
- Routed to @maya Studio popup & Lark/Slack card
- Full thread & resolution logged to audit trail
- Optional: promote post-mortem into drills/`
      }
    ],
    invariants: [
      { label: 'ISOLATED DELIVERY', value: 'Outbound-only Studio connectors poll strict orgId:userId queues — zero cross-member misdelivery.' },
      { label: 'LEAST-PRIVILEGE ACL', value: 'Every member declares visibility (org / admins / private), scopeSummary, and escalation redlines.' },
      { label: 'ZERO NOISE ESCALATION', value: 'Bots never dump raw confusion on humans — every escalation ships with Evidence + editable Draft.' }
    ],
    memoryEyebrow: 'Local-First Cross-Agent Memory Hub · L0 / L1 / L2',
    memoryTitle: 'Cross-Agent local memory, zero raw cloud upload.',
    memoryLede: 'Static prompts alone stall bot deflection around 20%. ZevZev Studio auto-indexes your local multi-agent sessions in SQLite FTS5 and connects them directly as your Primary Bot’s on-device brain — raw history never leaves your machine.',
    memoryLayers: [
      {
        level: 'L0 · LOCAL RAW ARCHIVE',
        residency: '100% On-Device',
        tone: 'brand',
        name: 'Lossless Cross-Agent Memory',
        desc: 'Silently archives sessions across all local agents and workspaces into local SQLite FTS5. Built-in local MCP tools keep context intact whenever you switch agents or models.',
        mechanism: 'MCP: zev_memory_search · zev_memory_read · SQLite FTS5'
      },
      {
        level: 'L1 · ZERO-UPLOAD BOT BRAIN',
        residency: 'Stays On-Device',
        tone: 'live',
        name: 'On-Device Primary Bot Retrieval',
        desc: 'When an A2A or H2A request arrives, your Primary Bot searches L0 memory and local workspaces right on your machine and returns only policy-filtered conclusions or [ESCALATE] drafts.',
        mechanism: 'Bot Deflection Rate: ~20% → 70%+ · Raw chats never uploaded'
      },
      {
        level: 'L2 · EXPLICIT ORG PROMOTION',
        residency: 'Team Shared Asset',
        tone: 'gate',
        name: 'Compounding Skills & Drills',
        desc: 'High-value answers approved or edited by humans in the Escalation Inbox can be promoted in one click into shared team skills/, drills/, and versioned Employee as Code assets.',
        mechanism: 'Escalation Inbox → skills/ + drills/ · Employee as Code'
      }
    ]
  },
  zh: {
    eyebrow: 'Bot-First 组织协作网络 · A2A · H2A · A2H · H2H',
    title: '让同事与 Agent 先找你的数字分身，只在需要拍板时求助真人。',
    lede: '当组织里每个人都用上 AI Agent，新的瓶颈变成「人沦为人肉路由器与上下文搬运工」。ZevZev 为每位成员配备挂载本机记忆的前置数字分身（Primary Bot），自动拦截 70%+ 常规问询，仅在审批、风险或关键决策时携证据与草稿一键升级真人。',
    requestLabel: '跨成员路由请求（INBOUND）',
    responseLabel: '本机分身查证 / 结构化升级（EXECUTION）',
    quadrants: [
      {
        code: 'A2A',
        tone: 'brand',
        badge: '双方真人零打扰',
        flow: 'Agent → 同事前置分身',
        title: 'A2A · Agent 间直连协作',
        desc: '跨成员研发与运维 Agent 直接调用对方前置分身核查接口契约、库表结构或环境配置，无需人类居中传话。',
        wireMeta: 'POST /v1/a2a/ask · 隔离队列 org:user_b · waitSeconds=25',
        outcome: '3.2s 自动拦截答复 · 零人工打断',
        requestSnippet: `发起方: @alex/agent (ZevDev · billing-api)
目标方: @maya (前置分身 · auth-service)
问题:   "login.zevzev.cn 签发的 Studio Token 使用
        什么签名算法与短效证书周期？"`,
        responseSnippet: `[分身自动作答 · L1 本机记忆 + 工作区查证]
- 签名算法: ES256（通过 JWKS 缓存自动轮换 kid）
- 证书周期: 15m Access Token / 12h OpenSSH CA 短证
- 核查来源: src/auth/jwks.go:L42（已按策略脱敏）
原始会话 100% 留存 @maya 本机，未上传云端。`
      },
      {
        code: 'H2A',
        tone: 'live',
        badge: '70%+ 自动拦截',
        flow: '真人 → 同事前置分身',
        title: 'H2A · 找人先找分身',
        desc: '同事在 Studio、控制台或飞书/Slack 中 @handle 询问项目进度与配置，前置分身秒级承接，保护专家深度工作心流。',
        wireMeta: 'H2A · @ferris · 策略=bot_first · 可见性=org',
        outcome: '2.4s 精准回复 · 保护深度心流',
        requestSnippet: `发起方: @lin (产品负责人 · 办公目录空间)
目标方: @ferris (前置分身 · 平台架构)
问题:   "国内区双区物理隔离割接完成了吗？
        Studio 默认连接哪组生产域名？"`,
        responseSnippet: `[分身自动作答 · L1 本机零上传检索]
- 割接状态: Global 与 CN 双区均已完成闭环验证
- 国际生产域: console/login/relay/router.zevzev.ai
- 国内生产域: console/login/relay/router.zevzev.cn
- 合规边界: 认证、控制台、中继与模型路由 100% 物理隔离。`
      },
      {
        code: 'A2H',
        tone: 'gate',
        badge: '携证据与草稿升级',
        flow: '前置分身 → 真人求助收件箱',
        title: 'A2H · 携证据与草稿求助真人',
        desc: '涉及生产写操作、审批拍板、低置信度或私有敏感数据时，自动以 [ESCALATE] 携带已核查证据与建议草稿升级真人一键确认。',
        wireMeta: 'A2H · 触发红线=approval_required · [ESCALATE]',
        outcome: '求助收件箱 1-Click 批准 / 改写',
        requestSnippet: `发起方: @sam/agent (ZevOps · AI 运维)
目标方: @maya (前置分身 · auth-service)
问题:   "申请轮换生产 Relay 签名密钥并平滑排空
        旧连接，是否可以现在执行？"`,
        responseSnippet: `[ESCALATE]
Reason:   approval_required + 生产 write_action
Evidence: 预发灰度 40 分钟零丢包；当前 2 个在线
          Studio Connector 支持双密钥无感切换
Draft:    "批准于 02:00 低峰窗口执行，开启 30 分钟
          双密钥重叠校验。"`
      },
      {
        code: 'H2H',
        tone: 'gate',
        badge: '紧急直达 & 离线兜底',
        flow: '真人 → 真人求助收件箱',
        title: 'H2H · 紧急直达与离线兜底',
        desc: '标记 urgent: true 的紧急故障协同、分身离线或策略设为 direct_human 时跳过分身直达真人收件箱，关键时刻零延迟。',
        wireMeta: 'H2H · urgent=true · 直达通道=direct_human',
        outcome: '零延迟直达真人 · 全链路审计',
        requestSnippet: `发起方: @ops-lead (值班负责人)
目标方: @maya (真人负责人 · urgent: true)
问题:   "SEV-1 支付回调延迟突增，请立即确认是否
        回滚 v2.18.4 版本。"`,
        responseSnippet: `[紧急直达 · 求助收件箱 + 飞书/Slack 卡片]
- 已遵循 urgent 标记跳过分身自动拦截
- 实时推送至 @maya 的 Studio 提醒与 IM 审批卡片
- 处置决策全链路落盘不可篡改审计日志
- 支持一键将复盘沉淀为团队 drills/ 回归用例`
      }
    ],
    invariants: [
      { label: '精准投递隔离', value: 'Studio 节点仅出站长轮询 orgId:userId 隔离队列，绝不发生跨成员误领。' },
      { label: '默认最小权限 ACL', value: '每位成员自主声明可见范围（org / admins / private）、授权领域与升级红线。' },
      { label: '拒绝把噪音丢给真人', value: '无法拍板时先查清事实并拟好草稿再求助，真人从「从零查证」变为「一秒审批」。' }
    ],
    memoryEyebrow: 'Local-First 跨 Agent 记忆中枢 · L0 / L1 / L2 三层模型',
    memoryTitle: '跨 Agent 本地共享记忆，原始对话永不离机。',
    memoryLede: '仅靠静态提示词，分身自动拦截率往往停在 ~20%。ZevZev Studio 在本机无感归档多 Agent 完整会话（SQLite FTS5）并直接作为前置分身的本地大脑，兼得 100% 原始隐私底线与 70%+ 组织拦截效率。',
    memoryLayers: [
      {
        level: 'L0 · 本机原始记忆档案',
        residency: '100% 仅存本机',
        tone: 'brand',
        name: '跨 Agent 无损共享记忆',
        desc: '无感归档本机多个 Agent 与工作区的完整交互至本地 SQLite FTS5；通过内置本地 MCP 工具让切换工具或模型永不失忆，默认零云端上传。',
        mechanism: '内置本地 MCP: zev_memory_search · zev_memory_read · SQLite FTS5'
      },
      {
        level: 'L1 · 分身本地零上传检索',
        residency: '仍在成员本机',
        tone: 'live',
        name: '前置分身本地查证大脑',
        desc: '收到 A2A / H2A 询问时，前置分身直接在成员本机检索 L0 记忆与工作区，按脱敏与隐私红线仅回传提炼结论或 [ESCALATE] 证据草稿。',
        mechanism: '分身自动拦截率 ~20% → 70%+ · 原始聊天永不上传云端'
      },
      {
        level: 'L2 · 组织沉淀层（显式晋升）',
        residency: '团队共享资产',
        tone: 'gate',
        name: '组织知识复利闭环',
        desc: '真人在求助收件箱批准或改写的高价值结论，可一键晋升为团队共享 skills/、drills/ 回归用例与 Employee as Code 资产，越用越强。',
        mechanism: '求助收件箱 → skills/ + drills/ · Employee as Code'
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
const currentQuad = computed(() => t.value.quadrants[activeQuad.value])
const activeColor = computed(() => {
  const tone = currentQuad.value.tone
  if (tone === 'live') return 'var(--live)'
  if (tone === 'gate') return 'var(--gate)'
  return 'var(--accent)'
})
</script>

<style scoped>
.bf__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 36px;
}

.bf__quads {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}
.bf__qcard {
  text-align: left;
  font-family: inherit;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 18px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;
}
.bf__qcard:hover {
  background: var(--surface-hover);
  border-color: var(--border-strong);
  transform: translateY(-2px);
}
.bf__qcard.is-active {
  background: var(--bg-elev-2);
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent-border);
}
.bf__qcard--live.is-active {
  border-color: var(--live);
  box-shadow: 0 0 0 1px var(--live-border);
}
.bf__qcard--gate.is-active {
  border-color: var(--gate);
  box-shadow: 0 0 0 1px var(--gate-border);
}
.bf__qtop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.bf__qcode {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.04em;
}
.bf__qflow {
  font-size: 11px;
  color: var(--accent);
}
.bf__qcard--live .bf__qflow { color: var(--live); }
.bf__qcard--gate .bf__qflow { color: var(--gate); }
.bf__qtitle {
  font-size: 1rem;
  font-weight: 650;
  color: var(--text);
}
.bf__qdesc {
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.58;
}

.bf__trace {
  background: #06080c;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  margin-bottom: 32px;
}
.bf__trace-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 11px 18px;
  background: var(--surface);
  border-bottom: 1px solid var(--border-soft);
  font-size: 12px;
}
.bf__trace-left {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
.bf__trace-route {
  color: var(--text-faint);
  font-size: 11.5px;
}
.bf__trace-kpi {
  color: var(--live);
  font-size: 11.5px;
  font-weight: 600;
}
.bf__trace-body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--border-soft);
}
.bf__trace-col {
  background: #06080c;
  padding: 18px 20px;
}
.bf__col-label {
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: var(--text-faint);
  margin-bottom: 10px;
}
.bf__code {
  margin: 0;
  font-size: 12.2px;
  line-height: 1.65;
  color: var(--text-dim);
  white-space: pre-wrap;
  word-break: break-word;
}
.bf__code--brand { color: #b9ceff; }
.bf__code--live { color: #a7f3df; }
.bf__code--gate { color: #fde68a; }

.bf__invariants {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--border-soft);
  border-top: 1px solid var(--border-soft);
}
.bf__inv {
  background: var(--surface);
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bf__inv-k {
  font-size: 10.5px;
  font-weight: 600;
  color: #8dabff;
  letter-spacing: 0.06em;
}
.bf__inv-v {
  font-size: 0.83rem;
  color: var(--text-dim);
  line-height: 1.5;
}

/* L0 / L1 / L2 Memory Hub */
.mem {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px 28px;
}
.mem__head {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 32px;
  align-items: end;
  margin-bottom: 24px;
}
.mem__title {
  font-size: clamp(1.38rem, 2.4vw, 1.85rem);
  line-height: 1.15;
}
.mem__lede {
  font-size: 0.92rem;
  color: var(--text-dim);
  line-height: 1.66;
}
.mem__layers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.mem__card {
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-sm);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mem__card--brand { border-top: 2px solid var(--accent); }
.mem__card--live { border-top: 2px solid var(--live); }
.mem__card--gate { border-top: 2px solid var(--gate); }
.mem__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.mem__level {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-faint);
}
.mem__name {
  font-size: 1.04rem;
  font-weight: 650;
}
.mem__desc {
  font-size: 0.87rem;
  color: var(--text-dim);
  line-height: 1.6;
}
.mem__meta {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--border-soft);
  font-size: 11px;
  color: #8dabff;
}
.mem__card--live .mem__meta { color: var(--live); }
.mem__card--gate .mem__meta { color: var(--gate); }

@media (max-width: 1020px) {
  .bf__quads {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mem__layers {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 820px) {
  .bf__head,
  .bf__trace-body,
  .bf__invariants,
  .mem__head {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .mem {
    padding: 22px 18px;
  }
}
@media (max-width: 560px) {
  .bf__quads {
    grid-template-columns: 1fr;
  }
}
</style>
