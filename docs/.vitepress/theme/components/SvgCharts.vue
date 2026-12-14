<script setup lang="ts">
import brandsRaw from '../../../../data/ui-brands-lite.json';

const brands = brandsRaw as any[];
const protocolCounts = ['VLESS', 'Shadowsocks', 'Trojan', 'VMess', 'Hysteria 2'].map((p) => ({
  name: p,
  count: brands.filter((b) => b.protocols.includes(p)).length
}));
const maxCount = Math.max(...protocolCounts.map((x) => x.count), 1);
</script>

<template>
  <figure class="svg-chart-box">
    <figcaption style="font-weight: 700; margin-bottom: 8px;">
      图：34 家品牌档案中各类协议资料提及频次分布（非性能排名）
    </figcaption>
    <svg width="640" height="220" viewBox="0 0 640 220" role="img" aria-label="34 家品牌协议资料分布柱状图">
      <rect width="640" height="220" fill="#FFFFFF" stroke="#DCE2EB" rx="3" />
      <g v-for="(item, idx) in protocolCounts" :key="item.name">
        <text x="18" :y="42 + idx * 34" font-size="12.5" font-weight="600" fill="#263550">{{ item.name }}</text>
        <rect x="130" :y="27 + idx * 34" width="420" height="20" fill="#EDF1F8" rx="2" />
        <rect x="130" :y="27 + idx * 34" :width="Math.round((item.count / maxCount) * 420)" height="20" fill="#314D86" rx="2" />
        <text :x="562" :y="42 + idx * 34" font-size="12" font-weight="700" fill="#263B64">{{ item.count }} 家</text>
      </g>
      <text x="622" y="206" text-anchor="end" font-size="11" fill="#52617B">机场盟 · jichangm.homes</text>
    </svg>
  </figure>
</template>

<style scoped>
.svg-chart-box {
  margin: 16px 0;
  padding: 14px;
  background: var(--mosaic-bg);
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
}
</style>
