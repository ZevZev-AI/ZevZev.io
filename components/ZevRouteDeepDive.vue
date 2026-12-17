<template>
  <section class="section section--elev">
    <div class="container">
      <div class="zrd__head">
        <div>
          <span class="eyebrow">{{ t.eyebrow }}</span>
          <h2 class="section-title">{{ t.title }}</h2>
        </div>
        <p class="section-lede">{{ t.lede }}</p>
      </div>

      <div class="zrd__grid">
        <!-- Declarative Dialects + Wasm Plugins -->
        <div class="panel">
          <div class="panel__bar">
            <span class="panel__title">{{ t.dialectTitle }}</span>
            <span class="status-pill status-pill--live"><span class="status-dot" />wazero WASI</span>
          </div>
          <div class="panel__body">
            <pre class="code" v-html="dialectHtml" />
          </div>
        </div>

        <!-- zrctl Operations CLI -->
        <div class="zrd__cli">
          <div class="zrd__cli-head">
            <span class="mono zrd__cli-title">{{ t.cliTitle }}</span>
            <span class="mono zrd__cli-sub">zrctl · Control CLI</span>
          </div>
          <div class="zrd__rows">
            <div v-for="cmd in t.commands" :key="cmd.c" class="zrd__row">
              <code class="zrd__cmd">{{ cmd.c }}</code>
              <span class="zrd__desc">{{ cmd.d }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useLocale()

const copy = {
  en: {
    eyebrow: 'Dialects · Wasm Plugins · zrctl',
    title: 'Onboard new providers as data, release atomically via etcd.',
    lede: 'A dialect combines a built-in protocol family (openai / anthropic / gemini) with declarative YAML transforms and CEL error rules. For custom signing or non-standard envelopes, drop in a sandboxed WebAssembly plugin without rebuilding the gateway.',
    dialectTitle: 'dialect + wasm plugin (zero rebuild)',
    cliTitle: 'OPERATIONAL CLI REFERENCE',
    commands: [
      { c: 'zrctl validate --config FILE', d: 'Strict schema, reference, and budget feasibility validation' },
      { c: 'zrctl plan --scene S --at TIME', d: 'Simulate exact routing order using the data plane planner' },
      { c: 'zrctl diff --config FILE', d: 'Structured diff against the active etcd Release' },
      { c: 'zrctl publish --release ID --wait', d: 'CAS atomic publish & wait for all instances to converge' },
      { c: 'zrctl rollback [RELEASE]', d: 'Instant pointer switch back to previous known-good Release' },
      { c: 'zrctl switch set / list', d: 'TTL-expiring operational kill switches separated from releases' },
      { c: 'zrctl plugin push / run', d: 'Push & locally test sandboxed wazero WebAssembly plugins' },
      { c: 'zrctl secrets init / put / rotate', d: 'Managed credential vault — secrets never appear in Releases' }
    ]
  },
  zh: {
    eyebrow: '声明式方言 · Wasm 插件 · zrctl 运维工具',
    title: '渠道上架是数据而非改代码，通过 etcd 实现不可变原子发布。',
    lede: '方言 = 协议族（openai / anthropic / gemini）+ 声明式字段映射与 CEL 错误分类规则；遇到非常规签名或特殊响应信封，可挂载纯 Go wazero 沙箱 WebAssembly 插件（无文件无网络），无需重新编译网关。',
    dialectTitle: '声明式方言 + Wasm 插件示例',
    cliTitle: 'ZRCTL 核心运维命令速查',
    commands: [
      { c: 'zrctl validate --config FILE', d: '严格校验配置（未知字段、悬空引用、预算不可行直接拒绝）' },
      { c: 'zrctl plan --scene S --at TIME', d: '复用数据面同源码模拟器，预演选路顺序与剔除原因' },
      { c: 'zrctl diff --config FILE', d: '与当前线上活动 Release 做结构化变更对比' },
      { c: 'zrctl publish --release ID --wait', d: 'CAS 原子发布不可变 Release，并等待全部实例收敛' },
      { c: 'zrctl rollback [RELEASE]', d: '秒级切换活动指针，一键回滚至上一个可用 Release' },
      { c: 'zrctl switch set / list', d: '与发布分离的运维开关，支持自动 TTL 过期防忘记恢复' },
      { c: 'zrctl plugin push / run', d: '本地按网关方式测试并推送 wazero Wasm 方言插件到 etcd' },
      { c: 'zrctl secrets init / put / rotate', d: '托管密钥库管理，Release 中永远只出现引用、不出现明文密钥' }
    ]
  }
}

const t = computed(() => copy[locale.value])

const dialectHtml = `<span class="tok-key">dialects</span><span class="tok-punct">:</span>
  <span class="tok-key">relay-gemini</span><span class="tok-punct">:</span>
    <span class="tok-key">extends</span><span class="tok-punct">:</span> <span class="tok-str">gemini</span>
    <span class="tok-key">auth</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">type</span><span class="tok-punct">:</span> <span class="tok-str">header</span><span class="tok-punct">,</span> <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">X-Relay-Key</span> <span class="tok-punct">}</span>
    <span class="tok-key">request</span><span class="tok-punct">:</span>
      <span class="tok-punct">-</span> <span class="tok-punct">{</span> <span class="tok-key">op</span><span class="tok-punct">:</span> <span class="tok-str">default</span><span class="tok-punct">,</span> <span class="tok-key">path</span><span class="tok-punct">:</span> <span class="tok-str">"$.generationConfig.maxOutputTokens"</span><span class="tok-punct">,</span> <span class="tok-key">value</span><span class="tok-punct">:</span> <span class="tok-num">8192</span> <span class="tok-punct">}</span>
    <span class="tok-key">errors</span><span class="tok-punct">:</span>   <span class="tok-comment"># sandboxed CEL rules, first match wins</span>
      <span class="tok-punct">-</span> <span class="tok-punct">{</span> <span class="tok-key">when</span><span class="tok-punct">:</span> <span class="tok-str">"status == 400 &amp;&amp; body.contains('quota_spent')"</span><span class="tok-punct">,</span>
          <span class="tok-key">outcome</span><span class="tok-punct">:</span> <span class="tok-gate">overloaded</span><span class="tok-punct">,</span> <span class="tok-key">key_cooldown_ms</span><span class="tok-punct">:</span> <span class="tok-num">600000</span> <span class="tok-punct">}</span>
      <span class="tok-punct">-</span> <span class="tok-punct">{</span> <span class="tok-key">when</span><span class="tok-punct">:</span> <span class="tok-str">"status == 200 &amp;&amp; body.contains('503')"</span><span class="tok-punct">,</span>
          <span class="tok-key">on_2xx</span><span class="tok-punct">:</span> <span class="tok-ok">true</span><span class="tok-punct">,</span> <span class="tok-key">outcome</span><span class="tok-punct">:</span> <span class="tok-gate">unavailable</span> <span class="tok-punct">}</span>

<span class="tok-key">plugins</span><span class="tok-punct">:</span>      <span class="tok-comment"># pure-Go wazero sandbox: no FS, no net, hard timeout</span>
  <span class="tok-key">envelope</span><span class="tok-punct">:</span> <span class="tok-punct">{</span> <span class="tok-key">sha256</span><span class="tok-punct">:</span> <span class="tok-str">6372d0…a534</span><span class="tok-punct">,</span> <span class="tok-key">timeout_ms</span><span class="tok-punct">:</span> <span class="tok-num">200</span><span class="tok-punct">,</span> <span class="tok-key">memory_mib</span><span class="tok-punct">:</span> <span class="tok-num">32</span> <span class="tok-punct">}</span>`
</script>

<style scoped>
.zrd__head {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 44px;
  align-items: end;
  margin-bottom: 40px;
}
.zrd__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;
}
.zrd__cli {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.zrd__cli-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 16px;
  background: var(--bg-elev);
  border-bottom: 1px solid var(--border-soft);
}
.zrd__cli-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.07em;
  color: var(--text-dim);
}
.zrd__cli-sub {
  font-size: 11px;
  color: var(--accent);
}
.zrd__rows {
  display: flex;
  flex-direction: column;
}
.zrd__row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 16px;
  border-bottom: 1px solid var(--border-soft);
}
.zrd__row:last-child {
  border-bottom: none;
}
.zrd__cmd {
  font-size: 12px;
  font-weight: 600;
  color: #8dabff;
}
.zrd__desc {
  font-size: 12.5px;
  color: var(--text-dim);
}
@media (max-width: 960px) {
  .zrd__head,
  .zrd__grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
