<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
  category: string;
}

const query = ref('');
const category = ref('全部');
const loading = ref(false);
const results = ref<SearchResultItem[]>([]);
const statusMsg = ref('输入品牌名（如 光速云、暮光加速、Roxi）、套餐或技术词（如 IEPL、VLESS、Clash、AI短剧）开始检索。');
let pfModule: any = null;

const CATEGORIES = ['全部', '品牌档案', '推荐与价格', '权益与方案', '客户端中心', '技术与证据', 'AI与资源'];

function detectCategory(url: string): string {
  if (url.startsWith('/brands/')) return '品牌档案';
  if (url.startsWith('/recommend/') || url.startsWith('/ranking/') || url.startsWith('/pricing/') || url.startsWith('/offers/') || url.startsWith('/compare/')) return '推荐与价格';
  if (url.startsWith('/matrix/') || url.startsWith('/portfolio/')) return '权益与方案';
  if (url.startsWith('/clients/')) return '客户端中心';
  if (url.startsWith('/network/') || url.startsWith('/evidence/') || url.startsWith('/benchmark/') || url.startsWith('/graph/') || url.startsWith('/guides/') || url.startsWith('/scenarios/') || url.startsWith('/diagnostics/') || url.startsWith('/intel/')) return '技术与证据';
  if (url.startsWith('/ai/') || url.startsWith('/resources/')) return 'AI与资源';
  return '门户与治理';
}

async function ensurePagefind() {
  if (pfModule || typeof window === 'undefined') return;
  try {
    const dynamicImport = new Function('p', 'return import(p)');
    pfModule = await dynamicImport('/pagefind/pagefind.js');
    await pfModule.options({ excerptLength: 20 });
  } catch {
    pfModule = null;
  }
}

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    statusMsg.value = '输入品牌名、客户端、线路协议或 AI 工具名称以搜索全站静态档案。';
    return;
  }
  loading.value = true;
  await ensurePagefind();
  if (!pfModule) {
    loading.value = false;
    statusMsg.value = '当前为开发预览或索引尚未生成，请前往 /search/ 页面查看静态索引说明，或先运行 npm run build。';
    return;
  }
  try {
    const searchOpts = category.value === '全部' ? {} : { filters: { 分类: category.value } };
    const search = await pfModule.search(q, searchOpts);
    const items = await Promise.all(search.results.slice(0, 24).map((r: any) => r.data()));
    results.value = items.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt || '',
      category: d.filters?.分类?.[0] || detectCategory(d.url)
    }));
    statusMsg.value = results.value.length ? `找到 ${results.value.length} 条相关档案（由 Pagefind 本地静态检索提供）` : '未找到完全匹配结果，请尝试更换关键词或清除分类筛选。';
  } catch {
    statusMsg.value = '检索过程遇到异常，请稍后重试。';
  } finally {
    loading.value = false;
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) emit('close');
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <div v-if="open" class="search-backdrop" role="dialog" aria-modal="true" aria-label="站内全文搜索" @click.self="emit('close')">
    <div class="search-modal">
      <div class="search-head">
        <input
          v-model="query"
          type="search"
          class="search-input"
          placeholder="搜索：光速云、99元年付、147元一次性、Clash、IEPL、VLESS、AI短剧…"
          autofocus
          @input="runSearch"
        />
        <button type="button" class="mosaic-btn" aria-label="关闭搜索弹窗" @click="emit('close')">关闭</button>
      </div>

      <div class="search-cats">
        <button
          v-for="cat in CATEGORIES"
          :key="cat"
          type="button"
          class="cat-pill"
          :class="{ active: category === cat }"
          @click="category = cat; runSearch()"
        >
          {{ cat }}
        </button>
      </div>

      <div class="search-status">{{ loading ? '正在检索引擎索引…' : statusMsg }}</div>

      <ul v-if="results.length" class="search-list">
        <li v-for="item in results" :key="item.url" class="search-item">
          <a :href="item.url" @click="emit('close')">
            <div class="search-item-top">
              <strong>{{ item.title }}</strong>
              <span class="mosaic-badge">{{ item.category }}</span>
            </div>
            <p class="search-excerpt" v-html="item.excerpt"></p>
          </a>
        </li>
      </ul>

      <div class="search-foot">
        <span>站内静态全文索引 · 非实时互联网搜索</span>
        <a href="/search/" @click="emit('close')">打开完整搜索页 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(16, 24, 39, 0.56);
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 56px 14px 20px;
}
.search-modal {
  width: 100%;
  max-width: 720px;
  max-height: 82vh;
  background: #FFFFFF;
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(16, 24, 39, 0.2);
}
.search-head {
  display: flex;
  gap: 8px;
  padding: 14px;
  border-bottom: 1px solid var(--mosaic-border);
}
.search-input {
  flex: 1;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  font-size: 14.5px;
  color: var(--mosaic-ink);
}
.search-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 14px;
  background: var(--mosaic-bg);
  border-bottom: 1px solid var(--mosaic-border);
}
.cat-pill {
  padding: 4px 10px;
  font-size: 12.5px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-muted);
  cursor: pointer;
}
.cat-pill.active {
  background: var(--mosaic-primary);
  border-color: var(--mosaic-primary);
  color: #FFFFFF;
}
.search-status {
  padding: 8px 14px;
  font-size: 12.5px;
  color: var(--mosaic-muted);
  border-bottom: 1px solid var(--mosaic-fog);
}
.search-list {
  list-style: none;
  margin: 0;
  padding: 8px 14px;
  overflow-y: auto;
  flex: 1;
}
.search-item {
  border-bottom: 1px solid var(--mosaic-fog);
  padding: 10px 0;
}
.search-item a {
  display: block;
  text-decoration: none;
  color: inherit;
}
.search-item-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.search-excerpt {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--mosaic-muted);
}
.search-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: var(--mosaic-fog);
  font-size: 12.5px;
  color: var(--mosaic-muted);
}
</style>
