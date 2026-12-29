<template>
  <section id="architecture" class="section section--elev">
    <div class="container">
      <div class="os__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <!-- 4-Plane Open-Core Operating System Strip -->
      <div class="os__planes">
        <article v-for="p in t.planes" :key="p.num" class="os__plane">
          <div class="os__plane-top mono">
            <span class="os__num">{{ p.num }}</span>
            <span class="status-pill" :class="`status-pill--${p.tone}`">
              <span class="status-dot" />
              {{ p.edition }}
            </span>
          </div>
          <h3 class="os__name">{{ p.name }}</h3>
          <div class="os__verb">{{ p.verb }}</div>
          <p class="os__desc">{{ p.desc }}</p>
        </article>
      </div>

      <div class="os__boundary">
        <div class="os__bcol">
          <span class="status-pill status-pill--brand"><span class="status-dot" />{{ t.ossBoundaryTag }}</span>
          <p>{{ t.ossBoundaryDesc }}</p>
        </div>
        <div class="os__bcol">
          <span class="status-pill status-pill--live"><span class="status-dot" />{{ t.saasBoundaryTag }}</span>
          <p>{{ t.saasBoundaryDesc }}</p>
        </div>
      </div>

      <!-- Dual-Track Harness Architecture -->
      <div class="harness__wrap">
        <div class="harness__head">
          <span class="eyebrow" style="margin-bottom: 8px">{{ t.harnessEyebrow }}</span>
          <h3 class="harness__title">{{ t.harnessTitle }}</h3>
          <p class="harness__sub">{{ t.harnessSub }}</p>
        </div>

        <div class="harness__grid">
          <article v-for="tr in t.tracks" :key="tr.tag" class="harness__card">
            <div class="harness__card-top">
              <span class="status-pill" :class="`status-pill--${tr.tone}`">
                <span class="status-dot" />
                {{ tr.tag }}
              </span>
              <span class="mono harness__roles">{{ tr.roles }}</span>
            </div>
            <h4 class="harness__card-title">{{ tr.title }}</h4>
            <p class="harness__card-desc">{{ tr.desc }}</p>
            <ul class="harness__list">
              <li v-for="pt in tr.points" :key="pt">
                <span class="mono harness__tick">›</span>
                <span>{{ pt }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'Intelligent Organization OS · 4-Plane Architecture',
    title: 'How ZevZev Core fits into the four-plane Intelligent Organization.',
    lede: 'Studio handles communication. Work owns commitments & validation. Control enforces authorization, fences & zero-secret brokers. Core defines Employee as Code & the Dual-Track Harness.',
    planes: [
      {
        num: 'PLANE 01',
        edition: 'OSS · Single-User',
        tone: 'brand',
        name: 'ZevZev Studio',
        verb: 'Primary Bot, L0/L1 Memory & Dual Workbench',
        desc: 'Hosts each member’s Primary Bot and Local-First Cross-Agent Memory Hub (L0 archive + built-in local MCP). Polls isolated orgId:userId queues, runs Office Folders + Git Worktrees, and keeps raw chats 100% on-device.'
      },
      {
        num: 'PLANE 02',
        edition: 'Team & Enterprise',
        tone: 'live',
        name: 'ZevZev Work',
        verb: 'Bot-First Network, Escalation Inbox & Validation',
        desc: 'Runs the Org Bot Directory, A2A · H2A · A2H · H2H collaboration bus, Escalation Inbox (Evidence + Draft), 3-view Human + AI Inbox, and Bot Deflection Rate KPIs.'
      },
      {
        num: 'PLANE 03',
        edition: 'Enterprise Control',
        tone: 'gate',
        name: 'ZevZev Control',
        verb: 'ACL, Shared Pools, Fence & Dual-Region Isolation',
        desc: 'Enforces visibility ACLs (org/admins/private), bot_first/human_approval policies, 12h OpenSSH CA + Zero-SSH E2EE Relay pools, Trusted Brokers, and Global (zevzev.ai) / CN (zevzev.cn) physical isolation.'
      },
      {
        num: 'PLANE 04',
        edition: 'OSS · Apache-2.0',
        tone: 'brand',
        name: 'ZevZev Core',
        verb: 'Employee as Code, Escalation Rules & Harness',
        desc: 'Declares scopeSummary, escalationRules, SOUL.md, skills/, and drills/ under zevzev.io/v1, executed by outbound-only zevd nodes with zero inbound ports.'
      }
    ],
    ossBoundaryTag: 'OPEN SOURCE (FREE · APACHE-2.0)',
    ossBoundaryDesc:
      'ZevZev Core (zevzev.io/v1 + Dual-Track Harness + zev / zevd), single-user ZevZev Studio (Desktop & Web + Local-First Cross-Agent Memory Hub + Solo SSH), and ZevRoute (scene-aware AI gateway with L1–L7 fallback) are open source under Apache-2.0 with zero lock-in.',
    saasBoundaryTag: 'ZEVZEV CLOUD HYBRID SAAS & ENTERPRISE',
    saasBoundaryDesc:
      'ZevZev Work (Org Bot Directory, A2A · H2A · A2H · H2H bus, Escalation Inbox & Feishu/Lark/Slack bridges) and ZevZev Control (12h OpenSSH CA + Zero-SSH E2EE Relay host pools, team_settings sync, Trusted Broker & Global/CN dual-region isolation) power ZevZev Cloud SaaS & Enterprise.',
    harnessEyebrow: 'Dual-Track Execution Harness',
    harnessTitle: 'Native Governed Harness + Pluggable External CLI Adapters.',
    harnessSub:
      'Instead of choosing between a closed black-box CLI or reinventing coding loops from scratch, ZevZev Core runs a dual-track harness inside one portable Employee v1 contract.',
    tracks: [
      {
        tag: 'TRACK 01 · ZEVZEV NATIVE HARNESS',
        tone: 'live',
        roles: 'ZevOps · ZevData · ZevDesk · ZevLead',
        title: 'Kernel-governed execution for 24×7 organizational roles',
        desc: 'Built for continuous shifts, business folders, and high-trust governance where black-box coding CLIs fall short.',
        points: [
          'Hard-enforced tool whitelists, path scopes, and budget breakers before every tool call',
          'Durable pause/resume across multi-day human approval gates and node restarts',
          'Role-aware context assembly from SOUL.md, skills/, and append-only Workspace Facts',
          'One-click Run-to-Drill recording to turn real production incidents into regression evals'
        ]
      },
      {
        tag: 'TRACK 02 · EXTERNAL CLI ADAPTERS',
        tone: 'brand',
        roles: 'ZevDev · Frontier Coding',
        title: 'Runtime-neutral adapters for frontier coding agents',
        desc: 'Plug in external coding CLIs and model APIs behind the exact same zevzev.io/v1 manifest, lease, and approval gate.',
        points: [
          'Swap underlying coding engines without rewriting employee specs or skills',
          'Isolated per-mission Git Worktrees with File Claims preventing cross-agent conflicts',
          'Plan-First read-only boundary and Trusted Broker push isolation kept outside the CLI',
          'Zero vendor lock-in across cloud gateways and local Ollama models'
        ]
      }
    ]
  },
  zh: {
    eyebrow: '智能组织操作系统 · 四面分离架构',
    title: 'ZevZev Core 如何嵌入四面智能组织操作系统。',
    lede: 'Studio 管沟通与工作台，Work 管承诺与人机收件箱，Control 管授权、围栏与零密钥受控代理，Core 管岗位代码化资产与双轨执行内核。',
    planes: [
      {
        num: 'PLANE 01',
        edition: 'OSS · 单人开源',
        tone: 'brand',
        name: 'ZevZev Studio',
        verb: '前置分身、本机记忆中枢与双模式工作台',
        desc: '承载成员前置数字分身与 Local-First 跨 Agent 记忆中枢（L0 原始会话 + 内置本地 MCP）；通过出站 orgId:userId 隔离队列查证作答，原始对话 100% 不离机。'
      },
      {
        num: 'PLANE 02',
        edition: '团队与企业版',
        tone: 'live',
        name: 'ZevZev Work',
        verb: '分身协作网络、求助收件箱与验收',
        desc: '维护组织分身目录与求助收件箱，统一编排 A2A · H2A · A2H · H2H 四象限流转、三视图同构收件箱与分身自动拦截率（Bot Deflection Rate）量化。'
      },
      {
        num: 'PLANE 03',
        edition: '企业安全控制面',
        tone: 'gate',
        name: 'ZevZev Control',
        verb: 'ACL、共享主机池、围栏与双区隔离',
        desc: '强制执行可见性 ACL、自动回复策略、12h OpenSSH CA + Zero-SSH E2EE 中继池、team_settings 策略下发、Trusted Broker 零密钥提交与国际/国内双区物理隔离。'
      },
      {
        num: 'PLANE 04',
        edition: 'OSS · Apache-2.0',
        tone: 'brand',
        name: 'ZevZev Core',
        verb: '岗位契约、升级规则与双轨内核',
        desc: '通过 employee.yaml 声明 scopeSummary、escalationRules、SOUL.md、skills/ 与 drills/，由零入站出站型 zevd 节点执行并支持回归演练。'
      }
    ],
    ossBoundaryTag: '开源免费（OSS · Apache-2.0）',
    ossBoundaryDesc:
      'ZevZev Core（zevzev.io/v1 协议 + 单机双轨 Harness + zev/zevd）、单人版 ZevZev Studio（含 Local-First 跨 Agent 记忆中枢 + 内置本地 MCP + 单人 SSH）以及 ZevRoute（七层兜底开源 AI 网关）均以 Apache-2.0 开源。',
    saasBoundaryTag: 'ZEVZEV CLOUD 混合云 SaaS 与企业版',
    saasBoundaryDesc:
      'ZevZev Work（组织分身目录、A2A · H2A · A2H · H2H 协作总线、求助收件箱与飞书/Lark/Slack 桥接）与 ZevZev Control（12h OpenSSH CA + Zero-SSH E2EE 中继主机池、策略强制同步、Trusted Broker 与 Global/CN 双区物理隔离）以混合云 SaaS 或私有化交付。',
    harnessEyebrow: '双轨执行内核 · Dual-Track Harness',
    harnessTitle: '自有受治理原生 Harness + 可插拔外部 CLI Adapter 并存。',
    harnessSub:
      '既不从零卷单兵写代码 CLI，也不被黑盒外部工具绑死安全边界 —— ZevZev Core 在同一份 Employee v1 契约下提供双轨执行内核。',
    tracks: [
      {
        tag: 'TRACK 01 · ZEVZEV 原生受治理内核',
        tone: 'live',
        roles: 'ZevOps · ZevData · ZevDesk · ZevLead',
        title: '面向 7×24 组织值守、办公分析与编排的原生引擎',
        desc: '专为需要严格策略强拦截、长时间跨天审批暂停与确定性演练评测的组织岗位打造。',
        points: [
          '每次工具调用前在内核层硬拦截路径 Scope、权限等级与 Token 预算熔断',
          '原生 Durable Execution：停在人工审批门禁数日或节点重启后零丢失续跑',
          '按岗位自动拼装 SOUL.md、skills/ 与 Workspace 只追加事实证据上下文',
          '支持真实 Run 一键录制为 Drill 回归用例，形成持续进化的数据飞轮'
        ]
      },
      {
        tag: 'TRACK 02 · 可插拔外部 CLI 适配层',
        tone: 'brand',
        roles: 'ZevDev · 前沿研发编码',
        title: '运行时中立，随时插拔前沿外部 Coding CLI',
        desc: '研发重编码岗位通过标准 Adapter 直接复用最强外部编码引擎，同时复用 ZevZev 的工作树隔离与审批边界。',
        points: [
          '切换底层编码引擎或模型无需重写岗位清单与技能包',
          '按任务自动隔离 Git Worktree 并由 File Claims 避免多员工改冲突',
          '只读规划边界与零密钥 Trusted Broker 落账独立于外部 CLI 之外',
          '统一兼容云端大模型网关与本地 Ollama 离线算力，告别厂商锁定'
        ]
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
</script>

<style scoped>
.os__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 40px;
}

.os__planes {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  margin-bottom: 24px;
}
.os__plane {
  background: var(--surface);
  padding: 24px 20px;
  transition: background 140ms ease;
}
.os__plane:hover {
  background: var(--surface-hover);
}
.os__plane-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
}
.os__num {
  font-size: 11px;
  color: var(--text-faint);
  font-weight: 600;
}
.os__name {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.os__verb {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 10px;
}
.os__desc {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.6;
}

.os__boundary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-bottom: 24px;
}
.os__bcol {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.os__bcol p {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.62;
}

.harness__wrap {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
}
.harness__head {
  max-width: 720px;
  margin-bottom: 24px;
}
.harness__title {
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  margin-bottom: 8px;
}
.harness__sub {
  color: var(--text-dim);
  font-size: 0.94rem;
  line-height: 1.65;
}
.harness__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.harness__card {
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-sm);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.harness__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.harness__roles {
  font-size: 11px;
  color: var(--text-faint);
}
.harness__card-title {
  font-size: 1.06rem;
  font-weight: 650;
}
.harness__card-desc {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.6;
}
.harness__list {
  list-style: none;
  margin: 4px 0 0;
  padding: 12px 0 0;
  border-top: 1px solid var(--border-soft);
  display: grid;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--text-dim);
}
.harness__list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.harness__tick {
  color: var(--accent);
  font-weight: 700;
}

@media (max-width: 1020px) {
  .os__planes {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 820px) {
  .os__head,
  .os__boundary,
  .harness__grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}
@media (max-width: 560px) {
  .os__planes {
    grid-template-columns: 1fr;
  }
  .harness__wrap {
    padding: 20px 18px;
  }
}
</style>
