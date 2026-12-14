<script setup lang="ts">
import { ref, computed } from 'vue';
import { useData } from 'vitepress';
import SiteHeader from '../components/SiteHeader.vue';
import SiteFooter from '../components/SiteFooter.vue';
import SearchDialog from '../components/SearchDialog.vue';
import ArticleToc from '../components/ArticleToc.vue';

const { frontmatter, page } = useData();
const searchOpen = ref(false);

const isHome = computed(() => frontmatter.value.layout === 'mosaic-home' || page.value.relativePath === 'index.md');
const isNotFound = computed(() => page.value.isNotFound || frontmatter.value.layout === '404');
const isSearchPage = computed(() => page.value.relativePath === 'search/index.md');
const hasHeaders = computed(() => Array.isArray(page.value.headers) && page.value.headers.length > 0);
const wordCount = computed(() => Number(frontmatter.value.wordCount) || 0);
const readMinutes = computed(() => (wordCount.value > 0 ? Math.max(1, Math.round(wordCount.value / 450)) : 0));

const pageCategory = computed(() => {
  const rel = page.value.relativePath || '';
  if (rel.startsWith('brands/')) return '品牌档案';
  if (rel.startsWith('recommend/') || rel.startsWith('ranking/') || rel.startsWith('pricing/') || rel.startsWith('offers/') || rel.startsWith('compare/')) return '推荐与价格';
  if (rel.startsWith('matrix/') || rel.startsWith('portfolio/')) return '权益与方案';
  if (rel.startsWith('clients/')) return '客户端中心';
  if (rel.startsWith('network/') || rel.startsWith('graph/') || rel.startsWith('evidence/') || rel.startsWith('benchmark/') || rel.startsWith('guides/') || rel.startsWith('scenarios/') || rel.startsWith('diagnostics/') || rel.startsWith('intel/')) return '技术与证据';
  if (rel.startsWith('ai/') || rel.startsWith('resources/')) return 'AI与资源';
  return '门户与治理';
});

const breadcrumbs = computed(() => {
  const raw = page.value.relativePath || '';
  if (!raw || raw === 'index.md') return [];
  const segs = raw.replace(/index\.md$/, '').replace(/\.md$/, '').split('/').filter(Boolean);
  const labelMap: Record<string, string> = {
    recommend: '机场推荐',
    ranking: '分类排行榜',
    brands: '品牌联盟库',
    pricing: '套餐价格库',
    history: '历史价格档案',
    matrix: '权益矩阵',
    plans: '套餐周期',
    devices: '设备与在线条件',
    clients: '客户端中心',
    routes: '线路与协议',
    graph: '实体关系图谱',
    portfolio: '方案与预算研究',
    'annual-budget': '年度预算研究',
    'one-time': '一次性流量研究',
    compare: '品牌横向比较',
    network: '网络技术百科',
    'iepl-vs-iplc': 'IEPL 与 IPLC 对比',
    protocols: '协议技术详解',
    'native-vs-dedicated-ip': '原生IP与独享IP',
    evidence: '事实证据中心',
    benchmark: '性能研究面板',
    scenarios: '多场景应用研究',
    guides: '新手教程指南',
    diagnostics: '网络故障诊断',
    intel: '风险情报与避坑',
    ai: 'AI工具知识库',
    'short-drama': 'AI短剧与漫剧专题',
    workflow: '9步制作工作流',
    cost: '制作成本计算器',
    rights: '版权与合规清单',
    resources: '免费资源分享中心',
    offers: '优惠与注册入口',
    search: '站内全文搜索'
  };
  const crumbs: { label: string; href: string }[] = [{ label: '首页', href: '/' }];
  let acc = '';
  segs.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLast = i === segs.length - 1;
    crumbs.push({
      label: isLast && frontmatter.value.shortTitle ? frontmatter.value.shortTitle : (labelMap[seg] || seg),
      href: `${acc}/`
    });
  });
  return crumbs;
});
</script>

<template>
  <div class="mosaic-shell">
    <SiteHeader @open-search="searchOpen = true" />

    <main class="mosaic-main">
      <div class="mosaic-container">
        <template v-if="isNotFound">
          <div class="mosaic-doc-card">
            <h1>404｜未找到请求的页面</h1>
            <p>您访问的地址在机场盟（jichangm.homes）中不存在、已调整或已并入对应规范专题页。</p>
            <p>
              <a href="/" class="mosaic-btn mosaic-btn-primary">返回首页</a>
              <a href="/brands/" class="mosaic-btn" style="margin-left: 8px;">浏览 34 家品牌档案</a>
              <a href="/sitemap/" class="mosaic-btn" style="margin-left: 8px;">查看 HTML 站点地图</a>
            </p>
          </div>
        </template>

        <template v-else-if="isHome">
          <div data-pagefind-body>
            <span data-pagefind-filter="分类" style="display: none;">{{ pageCategory }}</span>
            <Content />
          </div>
        </template>

        <template v-else>
          <nav v-if="breadcrumbs.length > 1" class="mosaic-breadcrumb" data-pagefind-ignore aria-label="面包屑导航">
            <template v-for="(c, idx) in breadcrumbs" :key="c.href">
              <span v-if="idx > 0">/</span>
              <a v-if="idx < breadcrumbs.length - 1" :href="c.href">{{ c.label }}</a>
              <span v-else aria-current="page">{{ c.label }}</span>
            </template>
          </nav>

          <div :class="hasHeaders ? 'mosaic-doc-grid' : ''">
            <article class="mosaic-doc-card" v-bind="isSearchPage ? { 'data-pagefind-ignore': '' } : { 'data-pagefind-body': '' }">
              <span v-if="!isSearchPage" data-pagefind-filter="分类" style="display: none;">{{ pageCategory }}</span>
              <div v-if="frontmatter.categoryBadge || frontmatter.dateModified || wordCount > 0" data-pagefind-ignore style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; align-items: center;">
                <span v-if="frontmatter.categoryBadge" class="mosaic-badge">{{ frontmatter.categoryBadge }}</span>
                <span v-if="frontmatter.dateModified" class="mosaic-badge mosaic-badge-muted">更新日期：{{ String(frontmatter.dateModified).slice(0, 10) }}</span>
                <span v-if="wordCount > 0" class="mosaic-badge mosaic-badge-muted">深度研究：约 {{ wordCount.toLocaleString() }} 字 · 预计 {{ readMinutes }} 分钟</span>
                <span v-if="frontmatter.noindex" class="mosaic-badge mosaic-badge-amber">此页不纳入搜索引擎索引</span>
              </div>
              <div v-if="hasHeaders" class="mosaic-toc-mobile-slot">
                <ArticleToc variant="mobile" />
              </div>
              <Content />
            </article>

            <aside v-if="hasHeaders" class="mosaic-toc-desktop-slot">
              <ArticleToc variant="desktop" />
            </aside>
          </div>
        </template>
      </div>
    </main>

    <SiteFooter />
    <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>
