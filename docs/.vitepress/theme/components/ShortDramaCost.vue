<script setup lang="ts">
import { ref, computed } from 'vue';

const episodes = ref(10);
const secPerEp = ref(60);
const retryFactor = ref(3.5);
const pricePerSec = ref(0.6);
const currency = ref<'CNY' | 'USD'>('CNY');
const membershipCost = ref(140);
const assetCost = ref(50);
const voiceCost = ref(80);
const laborCost = ref(500);
const otherCost = ref(0);

const totalGenSeconds = computed(() => Number((episodes.value * secPerEp.value * retryFactor.value).toFixed(1)));
const generationFee = computed(() => Number((totalGenSeconds.value * pricePerSec.value).toFixed(2)));
const totalBudget = computed(() =>
  Number((generationFee.value + membershipCost.value + assetCost.value + voiceCost.value + laborCost.value + otherCost.value).toFixed(2))
);
const perEpisodeCost = computed(() =>
  episodes.value > 0 ? Number((totalBudget.value / episodes.value).toFixed(2)) : 0
);
</script>

<template>
  <section class="sd-cost-box" aria-label="AI短剧制作成本估算计算器">
    <div class="sd-inputs">
      <label><span>剧集数量（集）</span><input v-model.number="episodes" type="number" min="1" /></label>
      <label><span>单集成片时长（秒）</span><input v-model.number="secPerEp" type="number" min="1" /></label>
      <label><span>抽卡返工系数（倍）</span><input v-model.number="retryFactor" type="number" min="1" step="0.1" /></label>
      <label><span>计价币种</span>
        <select v-model="currency">
          <option value="CNY">CNY (¥)</option>
          <option value="USD">USD ($)</option>
        </select>
      </label>
      <label><span>每秒生成费用（用户输入）</span><input v-model.number="pricePerSec" type="number" min="0" step="0.05" /></label>
      <label><span>会员分摊费用</span><input v-model.number="membershipCost" type="number" min="0" /></label>
      <label><span>外部素材/字体授权</span><input v-model.number="assetCost" type="number" min="0" /></label>
      <label><span>配音与音乐费用</span><input v-model.number="voiceCost" type="number" min="0" /></label>
      <label><span>人工编导与后期</span><input v-model.number="laborCost" type="number" min="0" /></label>
      <label><span>其他未重复计入费用</span><input v-model.number="otherCost" type="number" min="0" /></label>
    </div>

    <div class="sd-results">
      <div class="sd-card">
        <span>预计实际生成总时长</span>
        <strong>{{ totalGenSeconds }} 秒</strong>
      </div>
      <div class="sd-card">
        <span>视频生成计费小计</span>
        <strong>{{ currency }} {{ generationFee }}</strong>
      </div>
      <div class="sd-card">
        <span>项目总预算（估算）</span>
        <strong>{{ currency }} {{ totalBudget }}</strong>
      </div>
      <div class="sd-card">
        <span>单集平均成本（估算）</span>
        <strong>{{ currency }} {{ perEpisodeCost }} / 集</strong>
      </div>
    </div>

    <p style="font-size: 12.5px; color: var(--mosaic-muted); margin-top: 10px;">
      计算说明：预计生成总时长 = 集数 × 每集成片秒数 × 生成及返工系数；生成费用 = 预计生成总时长 × 每秒费用；所有输入框默认值为用户可调估算参数，不代表官方实时报价、制作收益或爆款播放量承诺。
    </p>
  </section>
</template>

<style scoped>
.sd-cost-box {
  background: var(--mosaic-bg);
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 18px;
  margin: 16px 0;
}
.sd-inputs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}
@media (max-width: 900px) {
  .sd-inputs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .sd-inputs {
    grid-template-columns: 1fr;
  }
}
.sd-inputs label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12.5px;
  color: var(--mosaic-muted);
}
.sd-inputs input,
.sd-inputs select {
  padding: 7px 9px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  font-size: 13.5px;
}
.sd-results {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 780px) {
  .sd-results {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .sd-results {
    grid-template-columns: 1fr;
  }
}
.sd-card {
  background: #FFFFFF;
  border: 1px solid var(--mosaic-slate);
  border-radius: 3px;
  padding: 12px;
}
.sd-card span {
  display: block;
  font-size: 12px;
  color: var(--mosaic-muted);
}
.sd-card strong {
  font-size: 1.2rem;
  color: var(--mosaic-flagship);
  font-variant-numeric: tabular-nums;
}
</style>
