<script setup lang="ts">
import { ref, computed } from 'vue';
import entitlementsRaw from '../../../../data/entitlements.json';

const entitlements = entitlementsRaw as any[];
const selectedSlugs = ref<string[]>(['guangsuyun', 'twilight', 'xingdaomeng', 'roxi']);
const onlyDiff = ref(false);
const showConditions = ref(true);
const copiedNotice = ref('');

const DIMENSIONS = [
  { key: 'paymentCycles', label: '付款周期结构' },
  { key: 'trafficResetRule', label: '流量周期与重置规则' },
  { key: 'deviceLimit', label: '设备与同时在线条件' },
  { key: 'dedicatedIp', label: '独享 IP 边界（套餐级）' },
  { key: 'routeArchitecture', label: '资料记载线路架构' },
  { key: 'protocolSupport', label: '资料记载协议' },
  { key: 'thirdPartyClients', label: '第三方客户端与订阅' },
  { key: 'aiAndStreaming', label: 'AI 与流媒体使用条件' },
  { key: 'speedEvidence', label: '实测/历史证据状态' },
  { key: 'refundAndRenewal', label: '退款与续费条款资料' }
];

const selectedBrands = computed(() =>
  selectedSlugs.value.map((s) => entitlements.find((e) => e.slug === s)).filter(Boolean)
);

const visibleDimensions = computed(() => {
  if (!onlyDiff.value || selectedBrands.value.length < 2) return DIMENSIONS;
  return DIMENSIONS.filter((dim) => {
    const vals = new Set(selectedBrands.value.map((b) => b.dimensions[dim.key]?.value || ''));
    return vals.size > 1;
  });
});

function toggleBrand(slug: string) {
  if (selectedSlugs.value.includes(slug)) {
    if (selectedSlugs.value.length <= 2) return;
    selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug);
  } else {
    if (selectedSlugs.value.length >= 4) {
      selectedSlugs.value = [...selectedSlugs.value.slice(1), slug];
    } else {
      selectedSlugs.value = [...selectedSlugs.value, slug];
    }
  }
}

function copyComparison() {
  const lines = visibleDimensions.value.map((d) => {
    const row = selectedBrands.value.map((b) => `${b.name}: ${b.dimensions[d.key].value}（${b.dimensions[d.key].status}）`).join(' | ');
    return `${d.label} => ${row}`;
  });
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
  }
  copiedNotice.value = '已复制当前非敏感权益对照文本';
  setTimeout(() => (copiedNotice.value = ''), 2400);
}
</script>

<template>
  <section class="matrix-wrap" aria-label="跨品牌套餐权益对照矩阵">
    <div class="matrix-controls">
      <div>
        <strong>选择对比品牌（2–4 家，当前已选 {{ selectedBrands.length }} 家）：</strong>
        <div class="brand-pills">
          <button
            v-for="b in entitlements.slice(0, 20)"
            :key="b.slug"
            type="button"
            class="b-pill"
            :class="{ active: selectedSlugs.includes(b.slug) }"
            @click="toggleBrand(b.slug)"
          >
            {{ b.name }}
          </button>
        </div>
      </div>

      <div class="matrix-toggles">
        <label class="m-check">
          <input v-model="onlyDiff" type="checkbox" />
          <span>仅显示存在差异的维度</span>
        </label>
        <label class="m-check">
          <input v-model="showConditions" type="checkbox" />
          <span>展开适用范围与状态口径</span>
        </label>
        <button type="button" class="mosaic-btn" @click="copyComparison">复制对照结果</button>
        <span v-if="copiedNotice" class="mosaic-badge mosaic-badge-amber">{{ copiedNotice }}</span>
      </div>
    </div>

    <div class="mosaic-table-scroll">
      <table class="mosaic-table">
        <thead>
          <tr>
            <th>比较维度</th>
            <th v-for="b in selectedBrands" :key="b.slug">
              <a :href="`/brands/${b.slug}/`">{{ b.name }}</a>
              <div style="font-size: 11.5px; font-weight: 400; color: var(--mosaic-muted);">
                {{ b.tierLabelZh }} · {{ b.planCount }} 档原录
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="dim in visibleDimensions" :key="dim.key">
            <td style="font-weight: 700; min-width: 140px;">{{ dim.label }}</td>
            <td v-for="b in selectedBrands" :key="b.slug" style="min-width: 185px;">
              <div>{{ b.dimensions[dim.key]?.value }}</div>
              <div v-if="showConditions" style="margin-top: 6px;">
                <span class="mosaic-badge" :class="b.dimensions[dim.key]?.status === '未测试' || b.dimensions[dim.key]?.status === '资料不足' ? 'mosaic-badge-muted' : ''">
                  {{ b.dimensions[dim.key]?.status }}
                </span>
                <div style="font-size: 12px; color: var(--mosaic-muted); margin-top: 3px;">
                  {{ b.dimensions[dim.key]?.scope }}
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.matrix-wrap {
  margin: 18px 0 24px;
}
.matrix-controls {
  background: var(--mosaic-bg);
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 14px;
  margin-bottom: 14px;
}
.brand-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
}
.b-pill {
  padding: 4px 10px;
  font-size: 12.5px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  cursor: pointer;
}
.b-pill.active {
  background: var(--mosaic-primary);
  border-color: var(--mosaic-primary);
  color: #FFFFFF;
}
.matrix-toggles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
.m-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  cursor: pointer;
}
</style>
