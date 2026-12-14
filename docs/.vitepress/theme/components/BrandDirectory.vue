<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsData from '../../../../data/ui-brands-lite.json';

const props = withDefaults(defineProps<{ mode?: 'home' | 'full' }>(), { mode: 'full' });

const brands = brandsData as any[];
const filterTier = ref<'all' | 'commercial' | 'directory'>('all');
const filterProtocol = ref('all');
const filterRoute = ref('all');
const searchKw = ref('');

const filteredBrands = computed(() => {
  return brands.filter((b) => {
    if (props.mode === 'home' && !b.isCommercialRecommended) return false;
    if (filterTier.value === 'commercial' && !b.isCommercialRecommended) return false;
    if (filterTier.value === 'directory' && b.isCommercialRecommended) return false;
    if (filterProtocol.value !== 'all' && !b.protocols.includes(filterProtocol.value)) return false;
    if (filterRoute.value !== 'all' && !b.routes.includes(filterRoute.value)) return false;
    if (searchKw.value.trim()) {
      const q = searchKw.value.trim().toLowerCase();
      if (!b.name.toLowerCase().includes(q) && !b.researchDirection.toLowerCase().includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <section class="brand-dir">
    <div v-if="mode === 'full'" class="dir-filters">
      <input
        v-model="searchKw"
        type="search"
        class="dir-input"
        placeholder="按品牌名或特征筛选（共 34 家）…"
        aria-label="筛选品牌目录"
      />
      <select v-model="filterTier" class="dir-select" aria-label="按收录层级筛选">
        <option value="all">全部 34 家（保持商业展示原序）</option>
        <option value="commercial">固定 15 家商业推荐</option>
        <option value="directory">19 家普通收录档案</option>
      </select>
      <select v-model="filterProtocol" class="dir-select" aria-label="按资料协议筛选">
        <option value="all">全部协议资料</option>
        <option value="VLESS">VLESS</option>
        <option value="Trojan">Trojan</option>
        <option value="Shadowsocks">Shadowsocks</option>
        <option value="VMess">VMess</option>
      </select>
      <select v-model="filterRoute" class="dir-select" aria-label="按资料线路筛选">
        <option value="all">全部线路资料</option>
        <option value="IEPL">IEPL</option>
        <option value="IPLC">IPLC</option>
        <option value="BGP">BGP</option>
        <option value="中转线路">中转线路</option>
      </select>
    </div>

    <div class="dir-list">
      <article v-for="b in filteredBrands" :key="b.brandId" class="dir-row">
        <div class="dir-order">
          <span class="order-num">#{{ String(b.displayOrder).padStart(2, '0') }}</span>
          <span class="mosaic-badge" :class="b.displayOrder === 1 ? 'mosaic-badge-amber' : b.isHistorical ? 'mosaic-badge-muted' : ''">
            {{ b.tierLabelZh }}
          </span>
        </div>

        <div class="dir-main">
          <div class="dir-title-line">
            <h3>
              <a :href="b.canonicalUrl">{{ b.name }}</a>
            </h3>
            <span v-if="b.evidenceIds.length" class="mosaic-badge">含 {{ b.evidenceIds.length }} 份实测图</span>
            <span v-if="b.coupon" class="mosaic-badge mosaic-badge-amber">优惠码 {{ b.coupon }}</span>
          </div>
          <p class="dir-summary">{{ b.researchDirection }}</p>
          <p class="dir-meta">
            协议资料：{{ b.protocols.join(' / ') || '待核实' }} ｜ 线路资料：{{ b.routes.join(' / ') || '待核实' }}
          </p>
        </div>

        <div class="dir-actions">
          <a :href="b.canonicalUrl" class="mosaic-btn mosaic-btn-primary">完整评测</a>
          <a
            v-if="b.primaryAffiliateUrl"
            :href="b.primaryAffiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="mosaic-btn"
          >
            推广/候选入口
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.dir-filters {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;
}
@media (max-width: 820px) {
  .dir-filters {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 500px) {
  .dir-filters {
    grid-template-columns: 1fr;
  }
}
.dir-input,
.dir-select {
  padding: 8px 10px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  font-size: 13.5px;
}
.dir-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dir-row {
  display: grid;
  grid-template-columns: 150px 1fr auto;
  gap: 14px;
  align-items: center;
  background: #FFFFFF;
  border: 1px solid var(--mosaic-border);
  border-radius: 3px;
  padding: 14px 16px;
}
.dir-order {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
}
.order-num {
  font-family: var(--mosaic-font-mono);
  font-weight: 700;
  color: var(--mosaic-muted);
  font-size: 13px;
}
.dir-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.dir-title-line h3 {
  margin: 0;
  font-size: 16px;
}
.dir-summary {
  margin: 4px 0 2px;
  font-size: 13.5px;
  color: var(--mosaic-ink);
}
.dir-meta {
  margin: 0;
  font-size: 12.5px;
  color: var(--mosaic-muted);
}
.dir-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
@media (max-width: 780px) {
  .dir-row {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>
