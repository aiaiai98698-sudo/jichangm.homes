<script setup lang="ts">
import { ref, onMounted } from 'vue';

const query = ref('');
const category = ref('全部');
const loading = ref(false);
const results = ref<{ url: string; title: string; excerpt: string; category: string }[]>([]);
const msg = ref('输入关键词立即检索全站静态索引（支持中文、品牌别名、套餐周期、客户端及技术实体）。');
let pf: any = null;

const CATEGORIES = ['全部', '品牌档案', '推荐与价格', '权益与方案', '客户端中心', '技术与证据', 'AI与资源'];

async function doSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    return;
  }
  loading.value = true;
  if (!pf && typeof window !== 'undefined') {
    try {
      const dynamicImport = new Function('p', 'return import(p)');
      pf = await dynamicImport('/pagefind/pagefind.js');
    } catch {
      pf = null;
    }
  }
  if (!pf) {
    loading.value = false;
    msg.value = 'Pagefind 静态索引仅在生产构建产物（npm run build）中可用。';
    return;
  }
  const opts = category.value === '全部' ? {} : { filters: { 分类: category.value } };
  const s = await pf.search(q, opts);
  const data = await Promise.all(s.results.slice(0, 30).map((r: any) => r.data()));
  results.value = data.map((d: any) => ({
    url: d.url,
    title: d.meta?.title || d.url,
    excerpt: d.excerpt || '',
    category: d.filters?.分类?.[0] || '站内档案'
  }));
  msg.value = results.value.length ? `共匹配 ${results.value.length} 篇站内档案` : '无匹配记录，建议缩短关键词或切换全部分类重试。';
  loading.value = false;
}

const presets = ['光速云', '暮光加速', 'Roxi', '99元年付', '147元一次性', 'Clash', 'IEPL', 'VLESS', 'AI短剧', '免费资源'];

onMounted(() => {
  if (typeof window !== 'undefined') {
    const sp = new URLSearchParams(window.location.search).get('q');
    if (sp) {
      query.value = sp;
      doSearch();
    }
  }
});
</script>

<template>
  <section class="page-search-box" data-pagefind-ignore>
    <div style="display: flex; gap: 8px; margin-bottom: 10px;">
      <input
        v-model="query"
        type="search"
        class="ps-input"
        placeholder="输入品牌、套餐、客户端或技术实体关键词…"
        aria-label="站内搜索输入框"
        @input="doSearch"
      />
      <button type="button" class="mosaic-btn mosaic-btn-primary" @click="doSearch">搜索</button>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px;">
      <button
        v-for="cat in CATEGORIES"
        :key="cat"
        type="button"
        class="mosaic-btn"
        :class="{ 'mosaic-btn-primary': category === cat }"
        style="min-height: 30px; padding: 4px 10px; font-size: 12.5px;"
        @click="category = cat; doSearch()"
      >
        {{ cat }}
      </button>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;">
      <button
        v-for="p in presets"
        :key="p"
        type="button"
        class="mosaic-btn"
        style="min-height: 30px; padding: 4px 10px; font-size: 12.5px;"
        @click="query = p; doSearch()"
      >
        {{ p }}
      </button>
    </div>

    <p style="font-size: 13px; color: var(--mosaic-muted);">{{ loading ? '正在检索…' : msg }}</p>

    <ul v-if="results.length" style="list-style: none; padding: 0; margin: 14px 0 0;">
      <li v-for="item in results" :key="item.url" style="padding: 12px 0; border-bottom: 1px solid var(--mosaic-border);">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <a :href="item.url" style="font-weight: 700; font-size: 15.5px;">{{ item.title }}</a>
          <span class="mosaic-badge">{{ item.category }}</span>
        </div>
        <div style="font-size: 12px; color: var(--mosaic-muted);">{{ item.url }}</div>
        <p style="margin: 6px 0 0; font-size: 13.5px;" v-html="item.excerpt"></p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.ps-input {
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  font-size: 14.5px;
}
</style>
