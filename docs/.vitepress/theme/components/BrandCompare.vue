<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsRaw from '../../../../data/ui-brands-lite.json';
import entitlementsRaw from '../../../../data/entitlements.json';

const brands = brandsRaw as any[];
const entitlements = entitlementsRaw as any[];

const brandA = ref('guangsuyun');
const brandB = ref('twilight');

const detailA = computed(() => ({
  b: brands.find((x) => x.slug === brandA.value) || brands[0],
  e: entitlements.find((x) => x.slug === brandA.value) || entitlements[0]
}));
const detailB = computed(() => ({
  b: brands.find((x) => x.slug === brandB.value) || brands[1],
  e: entitlements.find((x) => x.slug === brandB.value) || entitlements[1]
}));
</script>

<template>
  <section class="compare-box" aria-label="双品牌并排比较">
    <div class="cmp-selectors">
      <label>
        <span>品牌 A：</span>
        <select v-model="brandA" class="cmp-select">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">#{{ b.displayOrder }} {{ b.name }}</option>
        </select>
      </label>
      <label>
        <span>品牌 B：</span>
        <select v-model="brandB" class="cmp-select">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">#{{ b.displayOrder }} {{ b.name }}</option>
        </select>
      </label>
    </div>

    <div class="mosaic-table-scroll">
      <table class="mosaic-table">
        <thead>
          <tr>
            <th>客观对照项目</th>
            <th><a :href="detailA.b.canonicalUrl">{{ detailA.b.name }}</a>（{{ detailA.b.tierLabelZh }}）</th>
            <th><a :href="detailB.b.canonicalUrl">{{ detailB.b.name }}</a>（{{ detailB.b.tierLabelZh }}）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>研究定位</strong></td>
            <td>{{ detailA.b.researchDirection }}</td>
            <td>{{ detailB.b.researchDirection }}</td>
          </tr>
          <tr>
            <td><strong>已记录套餐档位数</strong></td>
            <td>{{ detailA.e.planCount }} 档</td>
            <td>{{ detailB.e.planCount }} 档</td>
          </tr>
          <tr>
            <td><strong>月付最低原录</strong></td>
            <td>{{ detailA.e.monthlyEntryPrice !== null ? `¥${detailA.e.monthlyEntryPrice}` : '无月付记录或待核' }}</td>
            <td>{{ detailB.e.monthlyEntryPrice !== null ? `¥${detailB.e.monthlyEntryPrice}` : '无月付记录或待核' }}</td>
          </tr>
          <tr>
            <td><strong>年付最低原录</strong></td>
            <td>{{ detailA.e.annualEntryPrice !== null ? `¥${detailA.e.annualEntryPrice}` : '无年付记录或待核' }}</td>
            <td>{{ detailB.e.annualEntryPrice !== null ? `¥${detailB.e.annualEntryPrice}` : '无年付记录或待核' }}</td>
          </tr>
          <tr>
            <td><strong>线路资料</strong></td>
            <td>{{ detailA.e.dimensions.routeArchitecture.value }}</td>
            <td>{{ detailB.e.dimensions.routeArchitecture.value }}</td>
          </tr>
          <tr>
            <td><strong>协议资料</strong></td>
            <td>{{ detailA.e.dimensions.protocolSupport.value }}</td>
            <td>{{ detailB.e.dimensions.protocolSupport.value }}</td>
          </tr>
          <tr>
            <td><strong>客户端订阅条件</strong></td>
            <td>{{ detailA.e.dimensions.thirdPartyClients.value }}</td>
            <td>{{ detailB.e.dimensions.thirdPartyClients.value }}</td>
          </tr>
          <tr>
            <td><strong>实测与证据状态</strong></td>
            <td>{{ detailA.e.dimensions.speedEvidence.value }}</td>
            <td>{{ detailB.e.dimensions.speedEvidence.value }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.cmp-selectors {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 14px;
}
.cmp-select {
  padding: 7px 10px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  font-size: 13.5px;
}
</style>
