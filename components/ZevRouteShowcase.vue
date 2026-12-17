<template>
  <section id="zevroute" class="section zr-hero">
    <div class="zr-hero__grid" aria-hidden="true" />
    <div class="container zr-hero__inner">
      <div class="zr__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h1 class="section-title zr__page-title">{{ t.title }}</h1>
          <p class="section-lede">{{ t.lede }}</p>
        </div>

        <div class="zr__actions">
          <a class="btn btn--primary" :href="zevrouteRepo" target="_blank" rel="noopener">
            <IconGithub />
            {{ t.repoCta }}
          </a>
          <a class="btn btn--ghost" href="#quickstart">{{ t.tryDocker }} →</a>
        </div>
      </div>

      <!-- Interactive 7-Layer Fallback Rail + Live Config / Attempt Trace Panel -->
      <div class="zr__board">
        <!-- Left: L1-L7 Interactive Fallback Architecture -->
        <div class="zr__layers">
          <div class="zr__panel-head">
            <span class="mono zr__panel-title">{{ t.layersTitle }}</span>
            <span class="status-pill status-pill--live">
              <span class="status-dot" />
              {{ t.layersHint }}
            </span>
          </div>

          <div class="zr__rail" role="tablist" aria-label="ZevRoute L1 to L7 fallback layers">
            <button
              v-for="(layer, idx) in t.layers"
              :key="layer.code"
              type="button"
              role="tab"
              class="zr__lbtn"
              :class="[`zr__lbtn--${layer.tone}`, { 'is-active': activeLayer === idx }]"
              :aria-selected="activeLayer === idx"
              @click="activeLayer = idx"
              @mouseenter="activeLayer = idx"
            >
              <span class="zr__lcode mono">{{ layer.code }}</span>
              <span class="zr__lname">{{ layer.name }}</span>
              <span class="zr__lstage mono">{{ layer.when }}</span>
            </button>
          </div>

          <div class="zr__ldetail">
            <div class="zr__ldetail-top">
              <span class="status-pill" :class="`status-pill--${currentLayer.tone}`">
                <span class="status-dot" />
                {{ currentLayer.code }} · {{ currentLayer.name }}
              </span>
              <span class="mono zr__lscope">{{ currentLayer.trigger }}</span>
            </div>
            <p class="zr__ldesc">{{ currentLayer.desc }}</p>
          </div>
        </div>

        <!-- Right: Scene Config / Attempt Trace Inspector -->
        <div class="panel zr__inspector">
          <div class="panel__bar zr__ibar">
            <div class="zr__itabs" role="tablist">
              <button
                type="button"
                role="tab"
                class="zr__itab mono"
                :class="{ 'is-active': codeTab === 'scene' }"
                :aria-selected="codeTab === 'scene'"
                @click="codeTab = 'scene'"
              >
                scene-chain.yaml
              </button>
              <button
                type="button"
                role="tab"
                class="zr__itab mono"
                :class="{ 'is-active': codeTab === 'trace' }"
                :aria-selected="codeTab === 'trace'"
                @click="codeTab = 'trace'"
              >
                attempt-trace.http
              </button>
            </div>
            <span class="mono zr__ibadge">X-ZR-Scene</span>
          </div>

          <div class="panel__body zr__ibody">
            <pre class="code" v-html="codeTab === 'scene' ? sceneHtml : traceHtml" />
          </div>

          <div class="zr__ifoot mono">
            <span>Go 1.24 · Single Binary</span>
            <span>etcd v3 Immutable Releases</span>
            <span style="color: var(--live)">● Control Plane Off Hot Path</span>
          </div>
        </div>
      </div>

      <!-- 4-Cell Technical Highlights Matrix -->
      <div class="zr__matrix">
        <article v-for="(item, idx) in t.highlights" :key="item.title" class="zr__cell">
          <div class="zr__cell-top mono">
            <span>0{{ idx + 1 }}</span>
            <span class="zr__cell-tag" :class="`zr__cell-tag--${item.tone}`">{{ item.badge }}</span>
          </div>
          <h3 class="zr__cell-title">{{ item.title }}</h3>
          <p class="zr__cell-desc">{{ item.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const zevrouteRepo = 'https://github.com/ZevZev-AI/zevroute'
const { locale } = useLocale()
const activeLayer = ref(4) // Default highlight: L5 Cross-Stage & Cross-Protocol Degradation
const codeTab = ref<'scene' | 'trace'>('scene')

const copy = {
  en: {
    eyebrow: 'Open-Source AI Gateway · Apache-2.0 · Go + etcd',
    title: 'ZevRoute: Route by business scene, not raw model names.',
    lede: 'Callers only declare what they are doing (X-ZR-Scene). ZevRoute applies each scene’s latency budget, capability contract, cost preference, and 7-layer fallback chain — switching seamlessly across OpenAI, Anthropic, Gemini, and self-hosted models with full attempt traces.',
    repoCta: 'ZevRoute on GitHub',
    tryDocker: 'Try with Docker',
    layersTitle: '7-LAYER DETERMINISTIC FALLBACK (L1 → L7)',
    layersHint: 'Click or hover any layer',
    layers: [
      {
        code: 'L1',
        name: 'Admission & Shedding',
        when: 'Pre-route',
        tone: 'brand',
        trigger: 'Trigger: global / scene concurrency full',
        desc: 'Priority-aware admission (critical / standard / batch) with deadline-bounded short queuing. Separates admission 429s from upstream rate limits.'
      },
      {
        code: 'L2',
        name: 'Pre-Send Elimination',
        when: 'Pre-plan',
        tone: 'brand',
        trigger: 'Trigger: breaker open / quota / bad fault domain',
        desc: 'Drops ineligible targets before sending a byte — disabled switches, missing modalities, open circuit breakers, exhausted quotas, or already-failed fault domains.'
      },
      {
        code: 'L3',
        name: 'In-Provider Recovery',
        when: 'Per-target',
        tone: 'live',
        trigger: 'Trigger: key-level 429/401 or pre-submit dial error',
        desc: 'Cools down only the failing credential (honoring Retry-After) and rotates to healthy keys in the pool; retries provably-unsubmitted connection errors inside budget.'
      },
      {
        code: 'L4',
        name: 'Intra-Stage Failover',
        when: 'In-stage',
        tone: 'live',
        trigger: 'Trigger: 5xx / timeout / invalid JSON contract',
        desc: 'Switches immediately to the next equivalent candidate within the same stage when an upstream overloads, times out, or breaks the scene’s output contract.'
      },
      {
        code: 'L5',
        name: 'Cross-Stage & Cross-Protocol',
        when: 'Across stages',
        tone: 'gate',
        trigger: 'Trigger: stage exhausted → degrade gracefully',
        desc: 'Steps down to the next stage (discount relay → official provider → self-hosted small model), translating OpenAI, Anthropic, and Gemini protocols transparently mid-chain.'
      },
      {
        code: 'L6',
        name: 'Scene Exhaustion Fallback',
        when: 'Chain end',
        tone: 'gate',
        trigger: 'Trigger: all stages failed or deadline hit',
        desc: 'Executes scene-level on_exhausted policy: return a safe static payload (e.g. needs_human_review) or hand off asynchronously to an external queue/webhook (HTTP 202).'
      },
      {
        code: 'L7',
        name: 'Control-Plane Survival',
        when: 'Always on',
        tone: 'live',
        trigger: 'Trigger: etcd / Console outage or partition',
        desc: 'Control plane never sits on the hot request path. Data plane keeps serving from atomic in-memory snapshots and Last-Known-Good (LKG) files even if etcd goes down.'
      }
    ],
    highlights: [
      {
        badge: 'CROSS-PROTOCOL',
        tone: 'brand',
        title: 'One OpenAI API In, Any Protocol Out',
        desc: 'Callers speak standard OpenAI Chat Completions while a single fallback chain switches across OpenAI-compatible, Anthropic Messages, Gemini, and self-hosted vLLM/SGLang.'
      },
      {
        badge: 'DIALECTS + WASM',
        tone: 'live',
        title: 'Zero-Code Vendor Onboarding',
        desc: 'Describe vendor quirks declaratively with YAML dialects and CEL error rules — or drop in sandboxed wazero WebAssembly plugins (no FS, no network) without rebuilding.'
      },
      {
        badge: 'ETCD RELEASES',
        tone: 'brand',
        title: 'Config as Immutable Release',
        desc: 'Validate, diff, simulate routing plans (zrctl plan), publish via CAS to etcd, and roll back in seconds. Ops switches carry automatic TTL expiry.'
      },
      {
        badge: 'OBSERVABILITY',
        tone: 'gate',
        title: 'Embedded Dashboard & Attempt Traces',
        desc: 'Single Go binary ships an embedded React Console, Prometheus metrics, fallback funnels, live attempt traces, shadow traffic, and decision replay.'
      }
    ]
  },
  zh: {
    eyebrow: '开源 AI 网关 · Apache-2.0 · Go + etcd',
    title: 'ZevRoute：按业务场景路由、七层兜底的开源 AI 网关。',
    lede: '调用方只需声明“我在做什么”（X-ZR-Scene），ZevRoute 按场景的时延预算、能力契约、成本偏好与七层兜底链决策最优上游；支持同链跨 OpenAI / Anthropic / Gemini 协议无缝切换，并为每次请求留存完整 attempt trace。',
    repoCta: '访问 ZevRoute 仓库',
    tryDocker: 'Docker 一键体验',
    layersTitle: '系统化七层兜底体系（L1 → L7）',
    layersHint: '点击或悬停查看每层策略',
    layers: [
      {
        code: 'L1',
        name: '准入与削峰',
        when: '选路前',
        tone: 'brand',
        trigger: '触发条件：实例或场景并发满载',
        desc: '按业务优先级（critical / standard / batch）执行准入与受 deadline 约束的短排队，将准入 429 与上游限流严格区隔。'
      },
      {
        code: 'L2',
        name: '发送前剔除',
        when: '计划前',
        tone: 'brand',
        trigger: '触发条件：熔断 OPEN / 配额满 / 故障域已坏',
        desc: '越早兜底越便宜：在发出请求前剔除被开关禁用、模态不符、熔断打开、配额耗尽或同故障域已坏的候选，份额自动让给健康节点。'
      },
      {
        code: 'L3',
        name: '渠道内恢复',
        when: '单目标内',
        tone: 'live',
        trigger: '触发条件：Key 级 429/401 或未提交连接失败',
        desc: '仅冷却出问题的单把 Key（遵循 Retry-After），同渠道其余 Key 继续服务；对可证明未提交的连接失败在预算内退避重试。'
      },
      {
        code: 'L4',
        name: '同层切换',
        when: 'Stage 内',
        tone: 'live',
        trigger: '触发条件：过载 / 5xx / 超时 / 输出不合规',
        desc: '在同一等价 Stage 内按权重顺序快速切换下一个候选目标，覆盖上游异常、超 TTFT 或未满足 JSON 结构化输出契约。'
      },
      {
        code: 'L5',
        name: '跨层与跨协议降级',
        when: 'Stage 间',
        tone: 'gate',
        trigger: '触发条件：当前 Stage 耗尽 → 逐层降级',
        desc: '平滑降级到下一 Stage（折扣中转 → 官方直连 → 自托管小模型），同一条兜底链可跨 OpenAI / Anthropic / Gemini 协议透明翻译切换。'
      },
      {
        code: 'L6',
        name: '场景终局兜底',
        when: '链耗尽',
        tone: 'gate',
        trigger: '触发条件：全部 Stage 失败或预算耗尽',
        desc: '执行场景级 on_exhausted 策略：返回业务安全预设结果（如 needs_human_review），或投递外部队列 / Webhook 异步补偿（返回 202）。'
      },
      {
        code: 'L7',
        name: '控制面失效兜底',
        when: '任意时刻',
        tone: 'live',
        trigger: '触发条件：etcd / Console 故障或网络分区',
        desc: '控制面永远不在请求热路径上：etcd 不可达时数据面继续用内存原子快照服务，冷启动自动降级读取本地 Last-Known-Good 文件。'
      }
    ],
    highlights: [
      {
        badge: '跨协议兜底',
        tone: 'brand',
        title: '统一 OpenAI 入口，同链跨协议切换',
        desc: '调用方只对接 OpenAI Chat Completions；上游可自由混编 OpenAI 兼容、Anthropic Messages、Gemini 与自托管 vLLM / SGLang。'
      },
      {
        badge: '方言 + WASM',
        tone: 'live',
        title: '渠道上架是数据，而非改代码',
        desc: '用声明式 YAML 方言与 CEL 错误分类规则接入新厂商；非常规签名或信封交给纯 Go wazero 沙箱 Wasm 插件（无文件无网络），免重编网关。'
      },
      {
        badge: '不可变发布',
        tone: 'brand',
        title: 'etcd 不可变 Release 与秒级回滚',
        desc: 'zrctl 提供严格校验、结构化 diff、与线上同源码的计划模拟器（plan）、CAS 原子发布与带自动 TTL 过期的运维开关。'
      },
      {
        badge: '开箱可观测',
        tone: 'gate',
        title: '内嵌 Dashboard、兜底漏斗与回放',
        desc: '单二进制内嵌 React Console、Prometheus 指标、场景维度兜底漏斗、完整 attempt trace、影子流量与决策回放。'
      }
    ]
  }
}

const t = computed(() => copy[locale.value])
const currentLayer = computed(() => t.value.layers[activeLayer.value]!)

const sceneHtml = `<span class="tok-comment"># examples/config.yaml — scene-first routing with cross-protocol chain</span>
<span class="tok-key">scenes</span><span class="tok-punct">:</span>
  <span class="tok-key">comment-moderation</span><span class="tok-punct">:</span>
    <span class="tok-key">budget_ms</span><span class="tok-punct">:</span> <span class="tok-num">8000</span>
    <span class="tok-key">priority</span><span class="tok-punct">:</span> <span class="tok-str">critical</span>
    <span class="tok-key">contract</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">modalities</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">text</span><span class="tok-punct">],</span> <span class="tok-key">json_output</span><span class="tok-punct">:</span> <span class="tok-ok">true</span> <span class="tok-punct">}</span>
    <span class="tok-key">on_exhausted</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">action</span><span class="tok-punct">:</span> <span class="tok-gate">static</span><span class="tok-punct">,</span> <span class="tok-key">body</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">decision</span><span class="tok-punct">:</span> <span class="tok-gate">needs_human_review</span> <span class="tok-punct">}</span> <span class="tok-punct">}</span>
    <span class="tok-key">chain</span><span class="tok-punct">:</span>
      <span class="tok-punct">-</span> <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">discount</span>    <span class="tok-comment"># openai dialect · 3s budget / 1.5s TTFT</span>
        <span class="tok-key">candidates</span><span class="tok-punct">:</span> <span class="tok-punct">[{</span> <span class="tok-key">target</span><span class="tok-punct">:</span> <span class="tok-str">flash@relay</span> <span class="tok-punct">}]</span>
      <span class="tok-punct">-</span> <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">official</span>    <span class="tok-comment"># gemini dialect · cross-protocol failover</span>
        <span class="tok-key">candidates</span><span class="tok-punct">:</span> <span class="tok-punct">[{</span> <span class="tok-key">target</span><span class="tok-punct">:</span> <span class="tok-str">flash@official</span> <span class="tok-punct">}]</span>
      <span class="tok-punct">-</span> <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">degraded</span>    <span class="tok-comment"># self-hosted · guaranteed 1.5s budget</span>
        <span class="tok-key">candidates</span><span class="tok-punct">:</span> <span class="tok-punct">[{</span> <span class="tok-key">target</span><span class="tok-punct">:</span> <span class="tok-str">small@self</span> <span class="tok-punct">}]</span>`

const traceHtml = `<span class="tok-comment"># Caller declares scene only — ZevRoute handles L1–L6 automatically</span>
<span class="tok-prompt">POST</span> <span class="tok-cmd">/v1/chat/completions</span>
<span class="tok-key">X-ZR-Scene</span><span class="tok-punct">:</span> <span class="tok-str">comment-moderation</span>

<span class="tok-comment"># Fault-injected attempt trace (GET /admin/traces?limit=1)</span>
<span class="tok-out">1. flash@relay     [openai]  → </span><span class="tok-gate">503 unavailable</span>   <span class="tok-out">(L5 → next stage)</span>
<span class="tok-out">2. flash@official  [gemini]  → </span><span class="tok-gate">3000ms timeout</span>   <span class="tok-out">(L5 → degraded)</span>
<span class="tok-out">3. small@self      [openai]  → </span><span class="tok-gate">500 overloaded</span>   <span class="tok-out">(L6 → static)</span>

<span class="tok-ok">HTTP/1.1 200 OK</span>
<span class="tok-key">X-ZR-Fallback</span><span class="tok-punct">:</span> <span class="tok-gate">exhausted-static</span>
<span class="tok-str">{"decision":"needs_human_review"}</span>`
</script>

<style scoped>
.zr-hero {
  position: relative;
  overflow: hidden;
  padding-top: 72px;
}
.zr-hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 85% 65% at 50% 0%, #000 18%, transparent 78%);
  pointer-events: none;
}
.zr-hero__inner {
  position: relative;
}
.zr__page-title {
  font-size: clamp(2.1rem, 4.1vw, 3.15rem);
  line-height: 1.08;
}
.zr__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.zr__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.zr__actions :deep(svg) {
  width: 17px;
  height: 17px;
}

.zr__board {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;
  margin-bottom: 18px;
}

.zr__layers {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.zr__panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.zr__panel-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.07em;
  color: var(--text-dim);
}

.zr__rail {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
}
.zr__lbtn {
  width: 100%;
  border: 1px solid var(--border-soft);
  background: var(--bg-elev);
  color: var(--text-dim);
  border-radius: 8px;
  padding: 9px 12px;
  display: grid;
  grid-template-columns: 36px 1fr auto;
  align-items: center;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: all 140ms ease;
}
.zr__lbtn:hover {
  border-color: var(--border-strong);
  color: var(--text);
}
.zr__lbtn.is-active {
  background: var(--bg-elev-2);
  color: var(--text);
  border-color: var(--accent);
}
.zr__lbtn--live.is-active {
  border-color: var(--live);
}
.zr__lbtn--gate.is-active {
  border-color: var(--gate);
}
.zr__lcode {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent);
}
.zr__lbtn--live .zr__lcode {
  color: var(--live);
}
.zr__lbtn--gate .zr__lcode {
  color: var(--gate);
}
.zr__lname {
  font-size: 0.88rem;
  font-weight: 600;
}
.zr__lstage {
  font-size: 11px;
  color: var(--text-faint);
}

.zr__ldetail {
  margin-top: auto;
  background: var(--bg);
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  padding: 14px 15px;
}
.zr__ldetail-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.zr__lscope {
  font-size: 11px;
  color: var(--text-faint);
}
.zr__ldesc {
  font-size: 0.86rem;
  color: var(--text-dim);
  line-height: 1.6;
}

.zr__inspector {
  display: flex;
  flex-direction: column;
}
.zr__ibar {
  padding: 8px 12px;
}
.zr__itabs {
  display: flex;
  gap: 4px;
}
.zr__itab {
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-faint);
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 140ms ease;
}
.zr__itab:hover {
  color: var(--text-dim);
}
.zr__itab.is-active {
  background: var(--bg-elev-2);
  border-color: var(--border);
  color: var(--text);
}
.zr__ibadge {
  font-size: 11px;
  color: #8dabff;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
  padding: 2px 8px;
  border-radius: 5px;
}
.zr__ibody {
  flex: 1;
  padding: 20px;
}
.zr__ifoot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 16px;
  background: var(--bg-elev);
  border-top: 1px solid var(--border-soft);
  font-size: 11px;
  color: var(--text-faint);
}

.zr__matrix {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.zr__cell {
  background: var(--surface);
  padding: 22px 20px;
  transition: background 140ms ease;
}
.zr__cell:hover {
  background: var(--surface-hover);
}
.zr__cell-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--text-faint);
  margin-bottom: 14px;
}
.zr__cell-tag {
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
}
.zr__cell-tag--brand {
  color: #8dabff;
  background: var(--accent-dim);
  border: 1px solid var(--accent-border);
}
.zr__cell-tag--live {
  color: var(--live);
  background: var(--live-dim);
  border: 1px solid var(--live-border);
}
.zr__cell-tag--gate {
  color: var(--gate);
  background: var(--gate-dim);
  border: 1px solid var(--gate-border);
}
.zr__cell-title {
  font-size: 1rem;
  font-weight: 650;
  margin-bottom: 7px;
}
.zr__cell-desc {
  font-size: 0.87rem;
  color: var(--text-dim);
  line-height: 1.6;
}

@media (max-width: 980px) {
  .zr__board {
    grid-template-columns: 1fr;
  }
  .zr__matrix {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 580px) {
  .zr__matrix {
    grid-template-columns: 1fr;
  }
}
</style>
