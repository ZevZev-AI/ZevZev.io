<template>
  <section id="studio" class="section section--elev st-hero">
    <div class="st-hero__grid" aria-hidden="true" />
    <div class="container st-hero__inner">
      <div class="st__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h1 class="section-title st__page-title">{{ t.title }}</h1>
          <p class="section-lede">{{ t.lede }}</p>
        </div>

        <div class="st__head-actions">
          <a class="btn btn--primary" :href="studioRepo" target="_blank" rel="noopener">
            <IconGithub />
            {{ t.repoCta }}
          </a>
          <a class="btn btn--ghost" href="#quickstart">{{ t.runLocal }} →</a>
        </div>
      </div>

      <!-- Interactive Studio Workbench Mockup -->
      <div class="workbench">
        <!-- Window Top Chrome + Mode Switcher -->
        <div class="wb__top">
          <div class="wb__brand">
            <svg width="18" height="18" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M10 10 H41 V18 L21 38 H10 L30 18 H10 Z" fill="#F2F4F8" />
              <path d="M54 54 H23 V46 L43 26 H54 L34 46 H54 Z" fill="#F2F4F8" />
              <rect x="46" y="10" width="8" height="8" rx="1.5" fill="#4D7CFF" />
              <rect x="10" y="46" width="8" height="8" rx="1.5" fill="#2EE6B8" />
            </svg>
            <span class="wb__title">ZevZev <span class="wb__title-sub">Studio</span></span>
            <span class="mono wb__ver">OSS · Desktop &amp; Web</span>
          </div>

          <div class="wb__modes" role="tablist" aria-label="Studio workspace mode">
            <button
              type="button"
              role="tab"
              class="wb__mode-btn"
              :class="{ 'is-active': mode === 'dev' }"
              :aria-selected="mode === 'dev'"
              @click="mode = 'dev'"
            >
              <span class="mono">⎇</span> {{ t.modeDev }}
            </button>
            <button
              type="button"
              role="tab"
              class="wb__mode-btn"
              :class="{ 'is-active': mode === 'office' }"
              :aria-selected="mode === 'office'"
              @click="mode = 'office'"
            >
              <span class="mono">◰</span> {{ t.modeOffice }}
            </button>
          </div>

          <span class="status-pill status-pill--live">
            <span class="status-dot" />
            {{ mode === 'dev' ? t.nodeSsh : t.nodeLocal }}
          </span>
        </div>

        <!-- 3-Pane Studio Body -->
        <div class="wb__body">
          <!-- Left Sidebar -->
          <aside class="wb__side">
            <div class="wb__sec-label mono">{{ t.sidebarWorkspaces }}</div>
            <div class="wb__list">
              <div
                v-for="ws in currentView.workspaces"
                :key="ws.name"
                class="wb__item"
                :class="{ 'is-active': ws.active }"
              >
                <span class="wb__item-name">{{ ws.name }}</span>
                <span class="wb__item-tag mono">{{ ws.tag }}</span>
              </div>
            </div>

            <div class="wb__sec-label mono" style="margin-top: 18px">{{ t.sidebarEmployees }}</div>
            <div class="wb__list">
              <div v-for="emp in currentView.employees" :key="emp.name" class="wb__emp">
                <span
                  class="status-dot"
                  :style="{
                    color:
                      emp.state === 'gate'
                        ? 'var(--gate)'
                        : emp.state === 'brand'
                          ? 'var(--accent)'
                          : 'var(--live)'
                  }"
                />
                <span class="wb__emp-name">{{ emp.name }}</span>
                <span class="wb__emp-role mono">{{ emp.role }}</span>
              </div>
            </div>
          </aside>

          <!-- Main Stage -->
          <div class="wb__main">
            <div class="wb__stage-head">
              <div>
                <div class="wb__stage-title">{{ currentView.missionTitle }}</div>
                <div class="wb__stage-sub mono">{{ currentView.missionMeta }}</div>
              </div>
              <span class="status-pill status-pill--brand">
                <span class="status-dot" />
                {{ currentView.modePill }}
              </span>
            </div>

            <!-- Cards -->
            <div class="wb__cards">
              <div v-for="card in currentView.cards" :key="card.actor" class="wb__card">
                <div class="wb__card-top">
                  <strong class="wb__card-actor">{{ card.actor }}</strong>
                  <span
                    class="mono wb__card-stat"
                    :class="`wb__card-stat--${card.tone}`"
                  >
                    ● {{ card.status }}
                  </span>
                </div>
                <p class="wb__card-msg">{{ card.msg }}</p>
                <div class="wb__card-foot mono">{{ card.artifact }}</div>
              </div>
            </div>

            <!-- Mode-Specific Bottom Strip: PTY/Diff for Dev, Clean Deliverable Bar for Office -->
            <div v-if="mode === 'dev'" class="wb__terminal">
              <div class="wb__term-bar mono">
                <span>PTY · git worktree (feat/oauth-pkce) · ssh://mac-studio-dev</span>
                <span class="tok-ok">18/18 tests passed</span>
              </div>
              <pre class="wb__term-code mono"><span class="tok-prompt">$</span> git diff --stat
 <span class="tok-out">src/auth/pkce.ts       | 64 +++++++++++++++++++++++</span>
 <span class="tok-out">tests/pkce.spec.ts     | 92 ++++++++++++++++++++++++++++++++</span>
<span class="tok-gate">▲ Gate: awaiting human approval before merge-to-main</span></pre>
            </div>

            <div v-else class="wb__office-bar">
              <div>
                <div class="mono wb__office-tag">{{ t.officeZeroCliTag }}</div>
                <div class="wb__office-msg">{{ t.officeZeroCliMsg }}</div>
              </div>
              <div class="wb__office-files mono">
                <span>Q4-Launch-Brief.md</span>
                <span>Retention-Cohort.xlsx</span>
                <span>zevdata.employee.yaml</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 4-Cell Capability & Open-Core Boundary Matrix -->
      <div class="st__matrix">
        <article v-for="(item, idx) in t.pillars" :key="item.title" class="st__cell">
          <div class="st__cell-top mono">
            <span>0{{ idx + 1 }}</span>
            <span class="st__cell-tag" :class="{ 'is-ent': item.enterprise }">{{ item.badge }}</span>
          </div>
          <h3 class="st__cell-title">{{ item.title }}</h3>
          <p class="st__cell-desc">{{ item.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const studioRepo = 'https://github.com/ZevZev-AI/zevzev-studio'
const { locale } = useLocale()
const mode = ref<'dev' | 'office'>('dev')

const copy = {
  en: {
    eyebrow: 'Open-Source Workbench · ZevZev Studio',
    title: 'One open-source workbench. Built for both engineers and business teams.',
    lede: 'ZevZev Studio is the visual companion to zevzev.io/v1 — delivering a clean, zero-terminal Office Folder mode for operations, marketing, and analysts alongside isolated Git Worktrees, PTY terminals, and single-user SSH remote dev for engineers.',
    repoCta: 'ZevZev Studio on GitHub',
    runLocal: 'Run Locally',
    modeDev: 'Git Worktree (Dev)',
    modeOffice: 'Office Folder (Business)',
    nodeSsh: 'Local + SSH Remote',
    nodeLocal: 'Local Folder · No Terminal',
    sidebarWorkspaces: 'WORKSPACES',
    sidebarEmployees: 'ACTIVE EMPLOYEES',
    officeZeroCliTag: 'ZERO GIT · ZERO TERMINAL CLUTTER',
    officeZeroCliMsg: 'Files stay directly inside your local folder — review deliverables and export zevzev.io/v1 YAML in one click.',
    views: {
      dev: {
        workspaces: [
          { name: '⎇ billing-api', tag: 'worktree', active: true },
          { name: '⎇ auth-service', tag: 'ssh', active: false },
          { name: '◰ q4-launch', tag: 'folder', active: false }
        ],
        employees: [
          { name: 'ZevLead', role: 'Lead', state: 'brand' },
          { name: 'ZevDev', role: 'Dev', state: 'live' },
          { name: 'ZevOps', role: 'SRE', state: 'gate' }
        ],
        missionTitle: 'Mission · OAuth PKCE Migration & Pool Hardening',
        missionMeta: 'git worktree · feat/oauth-pkce · 3 employees · File Claims active',
        modePill: 'Engineering Mode',
        cards: [
          {
            actor: 'ZevDev · Engineering',
            status: 'Running',
            tone: 'live',
            msg: 'Implemented PKCE verifier in isolated worktree and brought unit test coverage to 94%.',
            artifact: 'locked: src/auth/pkce.ts'
          },
          {
            actor: 'ZevOps · AI SRE',
            status: 'Approval Gate',
            tone: 'gate',
            msg: 'Verified staging rollout latency (p99 41ms). Paused at human sign-off before production merge.',
            artifact: 'gate: merge-to-main'
          }
        ]
      },
      office: {
        workspaces: [
          { name: '◰ q4-launch', tag: 'folder', active: true },
          { name: '◰ customer-ops', tag: 'folder', active: false },
          { name: '⎇ billing-api', tag: 'git', active: false }
        ],
        employees: [
          { name: 'ZevLead', role: 'Lead', state: 'brand' },
          { name: 'ZevData', role: 'Data', state: 'live' },
          { name: 'ZevDesk', role: 'Office', state: 'live' }
        ],
        missionTitle: 'Mission · Q4 Launch Briefing & Customer FAQ Update',
        missionMeta: '~/Documents/q4-launch · 3 employees · Shared Blackboard #12',
        modePill: 'Office Folder Mode',
        cards: [
          {
            actor: 'ZevData · Analytics',
            status: 'Completed',
            tone: 'live',
            msg: 'Analyzed Q4 retention cohorts from CSV exports and wrote executive summary into the workspace folder.',
            artifact: 'saved: Retention-Cohort.xlsx'
          },
          {
            actor: 'ZevDesk · Office & Support',
            status: 'Running',
            tone: 'brand',
            msg: 'Drafting customer-facing release FAQ and syncing glossary updates to the shared team wiki.',
            artifact: 'draft: Q4-Launch-Brief.md'
          }
        ]
      }
    },
    pillars: [
      {
        badge: 'OSS · FREE',
        enterprise: false,
        title: 'Local-First + Single-User SSH',
        desc: 'Run natively on macOS, Linux, or Windows via Electron & Web, and connect over SSH to your own remote dev machine.'
      },
      {
        badge: 'ZEVZEV.IO/V1',
        enterprise: false,
        title: 'Visual Employee YAML Debugger',
        desc: 'Create, inspect, test, and one-click export standard zevzev.io/v1 manifests directly from the workbench.'
      },
      {
        badge: 'API + CLI',
        enterprise: false,
        title: 'Runtime Neutral Execution',
        desc: 'Combine OpenAI-compatible APIs (cloud, gateways, local Ollama) with local CLI coding agents in one mission.'
      },
      {
        badge: 'OPEN-CORE',
        enterprise: true,
        title: 'Clean Scale to Team & Enterprise',
        desc: 'Single-user Studio is open-source. Upgrade at zevzev.ai when you need multi-user shared node pools, SSO, and RBAC.'
      }
    ]
  },
  zh: {
    eyebrow: '开源可视化工作台 · ZEVZEV STUDIO',
    title: '一套开源人机工作台，原生融合白领办公与研发工程。',
    lede: 'ZevZev Studio 是 zevzev.io/v1 协议的旗舰可视化工作台 —— 为运营、市场、分析与客服团队提供零黑框的「办公目录模式」，同时为研发工程师解锁隔离 Git Worktree、内置 PTY 终端与单人 SSH 远程开发。',
    repoCta: '访问 ZevZev Studio 仓库',
    runLocal: '本地启动',
    modeDev: '研发工作树模式 (Git)',
    modeOffice: '办公目录模式 (Folder)',
    nodeSsh: '本机 + 单人 SSH 远程机',
    nodeLocal: '本地目录 · 零命令行门槛',
    sidebarWorkspaces: '工作空间',
    sidebarEmployees: '在岗数字员工',
    officeZeroCliTag: '无需 GIT · 自动隐藏终端黑框',
    officeZeroCliMsg: '全部产出直接落盘在你的本地办公文件夹中，可审阅交付物并一键导出标准 zevzev.io/v1 清单。',
    views: {
      dev: {
        workspaces: [
          { name: '⎇ billing-api', tag: 'worktree', active: true },
          { name: '⎇ auth-service', tag: 'ssh', active: false },
          { name: '◰ q4-launch', tag: 'folder', active: false }
        ],
        employees: [
          { name: 'ZevLead', role: '总控', state: 'brand' },
          { name: 'ZevDev', role: '研发', state: 'live' },
          { name: 'ZevOps', role: '运维', state: 'gate' }
        ],
        missionTitle: 'Mission · OAuth PKCE 升级与连接池加固',
        missionMeta: 'git worktree · feat/oauth-pkce · 3 位员工并行 · 文件认领防冲突',
        modePill: '研发工作树模式',
        cards: [
          {
            actor: 'ZevDev · 研发工程师',
            status: '运行中',
            tone: 'live',
            msg: '已在隔离 Worktree 完成 PKCE 校验实现，并将单测覆盖率提升至 94%。',
            artifact: '已锁定: src/auth/pkce.ts'
          },
          {
            actor: 'ZevOps · AI SRE',
            status: '等待审批',
            tone: 'gate',
            msg: '预发压测通过（p99 41ms），已停在人工审批门禁，等待确认后合并主干。',
            artifact: '审批门禁: merge-to-main'
          }
        ]
      },
      office: {
        workspaces: [
          { name: '◰ q4-launch', tag: 'folder', active: true },
          { name: '◰ customer-ops', tag: 'folder', active: false },
          { name: '⎇ billing-api', tag: 'git', active: false }
        ],
        employees: [
          { name: 'ZevLead', role: '总控', state: 'brand' },
          { name: 'ZevData', role: '分析', state: 'live' },
          { name: 'ZevDesk', role: '办公', state: 'live' }
        ],
        missionTitle: 'Mission · Q4 发布复盘简报与客户 FAQ 同步',
        missionMeta: '~/Documents/q4-launch · 3 位员工协作 · 团队黑板 #12',
        modePill: '办公目录模式',
        cards: [
          {
            actor: 'ZevData · 数据分析师',
            status: '已完成',
            tone: 'live',
            msg: '已基于导出 CSV 完成 Q4 留存归因拆解，并在办公目录内生成高管简报表格。',
            artifact: '已写入: Retention-Cohort.xlsx'
          },
          {
            actor: 'ZevDesk · 办公与服务',
            status: '运行中',
            tone: 'brand',
            msg: '正在结合最新数据撰写对外发布 FAQ，并同步更新团队知识库词条。',
            artifact: '草稿: Q4-Launch-Brief.md'
          }
        ]
      }
    },
    pillars: [
      {
        badge: 'OSS · 免费开源',
        enterprise: false,
        title: '本地优先 + 单人 SSH 远程开发',
        desc: '提供 Web 与 Electron 桌面壳，支持本机零配置运行，也可通过 SSH 直连你自己的远程 Mac / Linux 服务器。'
      },
      {
        badge: 'ZEVZEV.IO/V1',
        enterprise: false,
        title: '可视化 Employee YAML 调试器',
        desc: '在界面内编排岗位、技能与审批策略，双向同步并一键导出标准 zevzev.io/v1 声明式清单。'
      },
      {
        badge: 'API + CLI',
        enterprise: false,
        title: '双执行引擎无缝混编',
        desc: '同一任务室可同时调度 OpenAI 兼容模型 API（云端 / 网关 / 本地 Ollama）与本机研发 CLI Agent。'
      },
      {
        badge: 'OPEN-CORE',
        enterprise: true,
        title: '清晰的开源与企业版边界',
        desc: '单人极致干活体验全量开源；团队需要多人共享异构节点池、统一凭据池与 RBAC 审计时可平滑升级至 zevzev.ai。'
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
const currentView = computed(() => t.value.views[mode.value])
</script>

<style scoped>
.st-hero {
  position: relative;
  overflow: hidden;
  padding-top: 72px;
}
.st-hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 85% 65% at 50% 0%, #000 18%, transparent 78%);
  pointer-events: none;
}
.st-hero__inner {
  position: relative;
}
.st__page-title {
  font-size: clamp(2.1rem, 4.1vw, 3.15rem);
  line-height: 1.08;
}
.st__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.st__head-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.st__head-actions :deep(svg) {
  width: 17px;
  height: 17px;
}

/* Workbench Frame */
.workbench {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 32px 72px -34px rgba(0, 0, 0, 0.9);
  margin-bottom: 18px;
}
.wb__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  padding: 11px 16px;
  background: var(--surface);
  border-bottom: 1px solid var(--border-soft);
}
.wb__brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
.wb__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.96rem;
  letter-spacing: -0.02em;
}
.wb__title-sub {
  color: var(--text-dim);
  font-weight: 500;
}
.wb__ver {
  font-size: 11px;
  color: var(--text-faint);
  border: 1px solid var(--border-soft);
  padding: 2px 7px;
  border-radius: 5px;
}

.wb__modes {
  display: inline-flex;
  gap: 4px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 3px;
}
.wb__mode-btn {
  border: none;
  background: transparent;
  color: var(--text-dim);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 140ms ease;
}
.wb__mode-btn:hover {
  color: var(--text);
}
.wb__mode-btn.is-active {
  background: var(--accent-dim);
  color: #ffffff;
  box-shadow: inset 0 0 0 1px var(--accent-border);
}

.wb__body {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr);
}
.wb__side {
  background: #0b0e14;
  border-right: 1px solid var(--border-soft);
  padding: 18px 14px;
}
.wb__sec-label {
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: var(--text-faint);
  margin-bottom: 8px;
  padding: 0 6px;
}
.wb__list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wb__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  font-size: 12.5px;
  color: var(--text-dim);
}
.wb__item.is-active {
  background: var(--accent-dim);
  color: var(--text);
  font-weight: 600;
}
.wb__item-tag {
  font-size: 10px;
  color: var(--text-faint);
}
.wb__item.is-active .wb__item-tag {
  color: #8dabff;
}
.wb__emp {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 9px;
  font-size: 12.5px;
  color: var(--text-dim);
}
.wb__emp-name {
  color: var(--text);
  font-weight: 500;
}
.wb__emp-role {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--text-faint);
}

.wb__main {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.wb__stage-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-soft);
}
.wb__stage-title {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 700;
}
.wb__stage-sub {
  font-size: 11.5px;
  color: var(--text-faint);
  margin-top: 3px;
}

.wb__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.wb__card {
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.wb__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.wb__card-actor {
  font-size: 13px;
  font-weight: 650;
}
.wb__card-stat {
  font-size: 11px;
  font-weight: 600;
}
.wb__card-stat--live { color: var(--live); }
.wb__card-stat--gate { color: var(--gate); }
.wb__card-stat--brand { color: #8dabff; }
.wb__card-msg {
  font-size: 12.5px;
  color: var(--text-dim);
  line-height: 1.55;
}
.wb__card-foot {
  margin-top: auto;
  padding-top: 6px;
  border-top: 1px solid var(--border-soft);
  font-size: 11px;
  color: var(--text-faint);
}

.wb__terminal {
  background: #06080c;
  border: 1px solid var(--border);
  border-radius: 9px;
  overflow: hidden;
}
.wb__term-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px 13px;
  background: var(--surface);
  border-bottom: 1px solid var(--border-soft);
  font-size: 11px;
  color: var(--text-faint);
}
.wb__term-code {
  margin: 0;
  padding: 12px 14px;
  font-size: 12px;
  line-height: 1.65;
  overflow-x: auto;
}

.wb__office-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 16px;
  border-radius: 9px;
  background: rgba(77, 124, 255, 0.07);
  border: 1px solid var(--accent-border);
}
.wb__office-tag {
  font-size: 11px;
  font-weight: 600;
  color: #8dabff;
  letter-spacing: 0.05em;
  margin-bottom: 3px;
}
.wb__office-msg {
  font-size: 12.5px;
  color: var(--text-dim);
}
.wb__office-files {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11px;
}
.wb__office-files span {
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
}

/* 4-Cell Matrix */
.st__matrix {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.st__cell {
  background: var(--surface);
  padding: 22px 20px;
  transition: background 140ms ease;
}
.st__cell:hover {
  background: var(--surface-hover);
}
.st__cell-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--text-faint);
  margin-bottom: 14px;
}
.st__cell-tag {
  color: var(--live);
  background: var(--live-dim);
  border: 1px solid var(--live-border);
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
}
.st__cell-tag.is-ent {
  color: #8dabff;
  background: var(--accent-dim);
  border-color: var(--accent-border);
}
.st__cell-title {
  font-size: 1rem;
  font-weight: 650;
  margin-bottom: 7px;
}
.st__cell-desc {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.58;
}

@media (max-width: 960px) {
  .wb__body {
    grid-template-columns: 1fr;
  }
  .wb__side {
    border-right: none;
    border-bottom: 1px solid var(--border-soft);
  }
  .st__matrix {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .wb__cards,
  .st__matrix {
    grid-template-columns: 1fr;
  }
}
</style>
