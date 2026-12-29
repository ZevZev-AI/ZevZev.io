<template>
  <section id="features" class="section section--elev">
    <div class="container">
      <div class="feat__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <!-- Top 2 Flagship Bento Spotlight Cells -->
      <div class="bento-hero">
        <article
          v-for="(item, idx) in t.spotlights"
          :key="item.title"
          class="spotlight"
        >
          <div class="spotlight__top">
            <span class="spotlight__icon" v-html="spotlightIcons[idx]" />
            <span class="status-pill" :class="idx === 0 ? 'status-pill--brand' : 'status-pill--live'">
              <span class="status-dot" />
              {{ item.tag }}
            </span>
          </div>
          <h3 class="spotlight__title">{{ item.title }}</h3>
          <p class="spotlight__desc">{{ item.desc }}</p>
          <div class="spotlight__chips">
            <span v-for="c in item.chips" :key="c" class="chip mono">{{ c }}</span>
          </div>
        </article>
      </div>

      <!-- 6 Technical Modules in Hairline Matrix -->
      <div class="mod-grid">
        <article
          v-for="(m, idx) in t.modules"
          :key="m.title"
          class="mod-cell"
        >
          <div class="mod-cell__head">
            <span class="mod-cell__icon" v-html="moduleIcons[idx]" />
            <span class="mod-cell__tag mono">{{ m.tag }}</span>
          </div>
          <h3 class="mod-cell__title">{{ m.title }}</h3>
          <p class="mod-cell__desc">{{ m.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`

const spotlightIcons = [
  icon('<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="9" y1="10" x2="21" y2="10"/>'),
  icon('<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>')
]

const moduleIcons = [
  icon('<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="17" x2="7.01" y2="17"/>'),
  icon('<polyline points="4 7 9 12 4 17"/><line x1="12" y1="17" x2="20" y2="17"/>'),
  icon('<path d="M12 2 4 6v12l8 4 8-4V6z"/><path d="M4 6l8 4 8-4"/><line x1="12" y1="10" x2="12" y2="22"/>'),
  icon('<path d="M12 2l2.4 6.9H21l-5.3 4.1 2 6.9L12 16.8 6.3 19.9l2-6.9L3 8.9h6.6z"/>'),
  icon('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  icon('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>')
]

const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'Open-Core Architecture',
    title: 'Everything you need to run a digital workforce.',
    lede: 'A local-first, control-plane-decoupled architecture — pairing ZevZev Studio for everyday office and engineering teams with declarative Employee-as-Code runtimes.',
    spotlights: [
      {
        title: 'Local-First Cross-Agent Memory Hub (L0 / L1 / L2)',
        tag: 'Zero Raw Cloud Upload',
        desc: 'Auto-index multi-agent sessions locally in SQLite FTS5 and share context via built-in local MCP (zev_memory_search). Your Primary Bot searches on-device to deflect 70%+ lookups while raw chats never leave your machine.',
        chips: ['sqlite-fts5', 'local-mcp-memory', 'zero-raw-upload', 'L2-skill-promotion']
      },
      {
        title: 'ZevZev Studio · Primary Bot & Dual-Mode Workbench',
        tag: 'Bot-First · Office + Dev',
        desc: 'Run your @handle Primary Bot alongside clean Office Folders for business teams and isolated Git Worktrees + PTY terminals for engineers — escalating only edge cases with pre-checked Evidence and 1-click Drafts.',
        chips: ['A2A · H2A · A2H · H2H', 'folder-mode', 'git-worktree', 'escalation-inbox']
      }
    ],
    modules: [
      {
        title: 'Dual Execution Runtimes',
        tag: 'API + CLI',
        desc: 'Run OpenAI-compatible Model APIs (cloud, Ollama, gateways) alongside CLI coding agents behind one portable manifest.'
      },
      {
        title: 'Zev CLI & Local Daemon',
        tag: '$ zev / zevd',
        desc: 'Decoupled local daemon keeps long-running tasks alive even when you close the UI, with terminal-native inspection.'
      },
      {
        title: 'Employee Registry',
        tag: 'zevzev.io/v1',
        desc: 'Version, diff, and share declarative employee.yaml definitions visually in Studio or via Git pull requests.'
      },
      {
        title: 'Composable Skill System',
        tag: 'skills > prompts',
        desc: 'Package domain workflows into reusable, testable skill bundles attached to any digital employee role.'
      },
      {
        title: 'Tool & Credential Gateway',
        tag: 'governed access',
        desc: 'Scoped access to MCP servers and internal APIs with brokered credentials and immutable audit trails.'
      },
      {
        title: 'Evaluation-First Gating',
        tag: 'eval gate',
        desc: 'Score every employee against real role benchmarks before rollout — answer whether it can be trusted for the job.'
      }
    ]
  },
  zh: {
    eyebrow: '开源核心架构',
    title: '构建与运转数字劳动力所需的一切。',
    lede: '控制面与执行面彻底解耦的本地优先底座 —— 兼顾全员日常使用的 ZevZev Studio 与声明式 Employee as Code 规范。',
    spotlights: [
      {
        title: 'Local-First 跨 Agent 记忆中枢（L0 / L1 / L2）',
        tag: '原始对话零上传',
        desc: '在本机 SQLite FTS5 无感归档多 Agent 完整会话，通过内置本地 MCP（zev_memory_search）实现切换工具不断上下文；前置分身在本机检索脱敏作答，原始聊天 100% 不离机。',
        chips: ['sqlite-fts5', '内置本地 MCP', '原始零上传', 'L2 资产沉淀']
      },
      {
        title: 'ZevZev Studio · 前置分身与双模式工作台',
        tag: 'Bot-First · 办公 + 研发',
        desc: '一套面向全员的桌面与 Web 工作台：承载成员前置数字分身并原生融合白领零黑框「办公目录空间」与研发隔离「Git Worktree」，触及红线时携证据与草稿一键升级真人。',
        chips: ['A2A · H2A · A2H · H2H', 'folder-mode', 'git-worktree', '求助收件箱']
      }
    ],
    modules: [
      {
        title: '双执行引擎适配',
        tag: 'API + CLI',
        desc: '一套 Employee 清单同时驱动 OpenAI 兼容模型 API（云端、Ollama、统一网关）与研发 CLI Agent，无厂商锁定。'
      },
      {
        title: 'Zev CLI 与本地守护进程',
        tag: '$ zev / zevd',
        desc: '独立守护进程持久托管工作区与长时任务，关闭界面不中断执行，支持终端原生观测。'
      },
      {
        title: '员工注册中心',
        tag: 'zevzev.io/v1',
        desc: '统一版本化管理声明式 employee.yaml 清单，支持 Studio 可视化编排与 Git PR 评审。'
      },
      {
        title: '可组合技能系统',
        tag: '技能 > 提示词',
        desc: '将专家 SOP 封装为可复用、可测试的技能包按需装配，替代脆弱的手工提示词。'
      },
      {
        title: '工具与凭据网关',
        tag: '受治理访问',
        desc: '统一代理 MCP 工具与内部 API，按最小权限作用域授权并全链路留痕审计。'
      },
      {
        title: '评估优先门禁',
        tag: '上线前评测',
        desc: '上线与升级前对照岗位评估集量化打分，用客观结果判断员工能否胜任生产任务。'
      }
    ]
  }
}
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.feat__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 44px;
}

.bento-hero {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}
.spotlight {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 160ms ease, background 160ms ease;
}
.spotlight:hover {
  border-color: var(--accent-border);
  background: var(--surface-hover);
}
.spotlight__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.spotlight__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 9px;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  color: #8dabff;
}
.spotlight__icon :deep(svg) {
  width: 20px;
  height: 20px;
}
.spotlight__title {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.025em;
}
.spotlight__desc {
  color: var(--text-dim);
  font-size: 0.94rem;
  line-height: 1.65;
}
.spotlight__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: auto;
  padding-top: 6px;
}
.chip {
  font-size: 11px;
  color: var(--text-dim);
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  padding: 3px 8px;
  border-radius: 5px;
}

.mod-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.mod-cell {
  background: var(--surface);
  padding: 24px;
  transition: background 150ms ease;
}
.mod-cell:hover {
  background: var(--surface-hover);
}
.mod-cell__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.mod-cell__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-soft);
  color: var(--accent);
}
.mod-cell__icon :deep(svg) {
  width: 17px;
  height: 17px;
}
.mod-cell__tag {
  font-size: 11px;
  color: var(--text-faint);
  border: 1px solid var(--border-soft);
  border-radius: 5px;
  padding: 2px 7px;
}
.mod-cell__title {
  font-size: 1.02rem;
  font-weight: 650;
  margin-bottom: 7px;
}
.mod-cell__desc {
  color: var(--text-dim);
  font-size: 0.9rem;
  line-height: 1.6;
}

@media (max-width: 960px) {
  .feat__head,
  .bento-hero {
    grid-template-columns: 1fr;
  }
  .mod-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .mod-grid {
    grid-template-columns: 1fr;
  }
}
</style>
