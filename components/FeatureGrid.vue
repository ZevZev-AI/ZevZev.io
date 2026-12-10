<template>
  <section id="features" class="section section--surface">
    <div class="container">
      <span class="eyebrow">// {{ t.eyebrow }}</span>
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-lede">{{ t.lede }}</p>

      <div class="feat__grid">
        <article
          v-for="f in features"
          :key="f.title"
          class="feat"
        >
          <div class="feat__icon" v-html="f.icon" />
          <h3 class="feat__title">{{ f.title }}</h3>
          <p class="feat__desc">{{ f.desc }}</p>
          <span v-if="f.tag" class="feat__tag mono">{{ f.tag }}</span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const i = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`

const { locale } = useLocale()

// Icons are locale-independent; zipped into the localized cards below by index.
const icons = [
  i('<polyline points="4 7 9 12 4 17"/><line x1="12" y1="17" x2="20" y2="17"/>'),
  i('<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="17" x2="7.01" y2="17"/>'),
  i('<path d="M12 2 4 6v12l8 4 8-4V6z"/><path d="M4 6l8 4 8-4"/><line x1="12" y1="10" x2="12" y2="22"/>'),
  i('<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>'),
  i('<path d="M12 2l2.4 6.9H21l-5.3 4.1 2 6.9L12 16.8 6.3 19.9l2-6.9L3 8.9h6.6z"/>'),
  i('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  i('<path d="M12 3a4 4 0 0 0-4 4 4 4 0 0 0-2 7 3.5 3.5 0 0 0 3 5 3 3 0 0 0 3 1V4a3 3 0 0 0-3-1z"/><path d="M12 3a4 4 0 0 1 4 4 4 4 0 0 1 2 7 3.5 3.5 0 0 1-3 5 3 3 0 0 1-3 1"/>'),
  i('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>')
]

const copy = {
  en: {
    eyebrow: 'The platform',
    title: 'Everything you need to build and orchestrate digital employees.',
    lede: 'A decoupled, local-first open core — pairing ZevZev Studio for everyday office and engineering work with declarative Employee-as-Code specs, dual runtimes, and evaluation.',
    items: [
      { title: 'ZevZev Studio', tag: 'office + dev', desc: 'Desktop & web workbench with clean Office Folders for business teams and isolated Git Worktrees + PTY terminals for engineers.' },
      { title: 'Multi-Employee & Nightly Shifts', tag: 'orchestration', desc: 'Dispatch specialists in parallel or schedule 24×7 autonomous runs — nightly code cleanup, wiki/doc knowledge curation, and morning reports — with approval gates.' },
      { title: 'Dual Runtimes', tag: 'API + CLI', desc: 'Run OpenAI-compatible Model APIs (OpenAI, DeepSeek, Ollama, gateways) alongside CLI coding agents under one portable manifest.' },
      { title: 'Zev CLI & Daemon', tag: '$ zev', desc: 'A decoupled local daemon and terminal-native CLI that holds workspace state, schedules employees, and keeps long runs alive.' },
      { title: 'Employee Registry', tag: 'zevzev.io/v1', desc: 'Store, version, and share declarative employee.yaml manifests — edit visually in Studio or review in Git pull requests.' },
      { title: 'Skill System', tag: 'skills > prompts', desc: 'Package capabilities into reusable, testable skills and compose them onto any employee instead of maintaining fragile prompts.' },
      { title: 'Tool & Credential Gateway', tag: 'governed access', desc: 'Brokered access to MCP tools, internal APIs, and credentials with scoped permissions and full audit trails by design.' },
      { title: 'Evaluation Framework', tag: 'evaluation first', desc: 'Score an employee against its role before rollout. Answers the only question that matters: can this employee be trusted for this job?' }
    ]
  },
  zh: {
    eyebrow: '平台能力',
    title: '构建与编排数字劳动力所需的一切。',
    lede: '控制面与执行面彻底解耦的本地优先开源核心 —— 兼顾全员日常使用的 ZevZev Studio、声明式员工规范、双执行引擎与评估体系。',
    items: [
      { title: 'ZevZev Studio 工作台', tag: '办公 + 研发', desc: 'Web 与桌面端工作台：业务团队使用清爽的「办公目录空间」，研发按仓库解锁隔离 Git Worktree 与内置 PTY 终端。' },
      { title: '多员工编排与夜间值守', tag: '智能体编排', desc: '并行派发多位数字员工协同，或编排 7×24 定时班次（夜间代码清理、飞书文档与知识库自动整理、跨平台打包与晨间简报），高危步骤触发人工审批。' },
      { title: '双执行引擎', tag: 'API + CLI', desc: '一套 Employee 清单同时驱动 OpenAI 兼容大模型 API（云端模型、Ollama、统一网关）与研发 CLI Agent，告别厂商锁定。' },
      { title: 'Zev CLI 与本地守护进程', tag: '$ zev', desc: '独立本地守护进程 + 终端原生工作流，持久托管工作区状态与后台任务，关闭界面不中断数字员工执行。' },
      { title: '员工注册中心', tag: 'zevzev.io/v1', desc: '统一版本化管理声明式 employee.yaml 清单 —— 既可在 Studio 可视化编辑，也能像代码一样在 Git 中评审流转。' },
      { title: '技能系统', tag: '技能 > 提示词', desc: '将业务与工程能力封装为可复用、可测试的技能包，按需装配到不同岗位员工，替代脆弱的手工提示词。' },
      { title: '工具与凭据网关', tag: '受治理访问', desc: '统一代理 MCP 工具、内部 API 与账号凭据，按作用域授权并留痕审计，凭据绝不硬编码进提示词。' },
      { title: '评估框架', tag: '评估优先', desc: '上线前对照岗位评估集打分，变更前自动跑回归，用量化结果判断这名数字员工能否胜任生产任务。' }
    ]
  }
}

const features = computed(() =>
  copy[locale.value].items.map((item, idx) => ({ ...item, icon: icons[idx] }))
)
const t = computed(() => copy[locale.value])
</script>

<style scoped>
.section--surface {
  background: linear-gradient(180deg, var(--bg), var(--bg-elev) 60%, var(--bg));
  border-top: 1px solid var(--border-soft);
  border-bottom: 1px solid var(--border-soft);
}
.feat__grid {
  margin-top: 46px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.feat {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius);
  padding: 24px;
  transition: border-color 0.18s ease, transform 0.18s ease,
    box-shadow 0.18s ease;
}
.feat:hover {
  border-color: var(--border);
  transform: translateY(-3px);
  box-shadow: 0 18px 40px -28px rgba(0, 0, 0, 0.9);
}
.feat__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--accent-dim);
  color: var(--accent);
  margin-bottom: 18px;
}
.feat__icon :deep(svg) {
  width: 21px;
  height: 21px;
}
.feat__title {
  font-size: 1.08rem;
  font-weight: 600;
  margin-bottom: 8px;
}
.feat__desc {
  color: var(--text-dim);
  font-size: 0.93rem;
}
.feat__tag {
  display: inline-block;
  margin-top: 14px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--text-faint);
  border: 1px solid var(--border-soft);
  border-radius: 5px;
  padding: 2px 7px;
}
@media (max-width: 1040px) {
  .feat__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 620px) {
  .feat__grid {
    grid-template-columns: 1fr;
  }
}
</style>
