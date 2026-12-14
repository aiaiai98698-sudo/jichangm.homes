import { defineConfig, type HeadConfig } from 'vitepress';

const SITE_URL = 'https://jichangm.homes';
const SITE_NAME = '机场盟';
const INDEXABLE = process.env.INDEXABLE !== 'false';

const SEGMENT_LABELS: Record<string, string> = {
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

function toCanonicalPath(relativePath: string): string {
  if (!relativePath || relativePath === 'index.md') return '/';
  if (relativePath === '404.md') return '/404.html';
  const cleaned = relativePath.replace(/index\.md$/, '').replace(/\.md$/, '');
  return `/${cleaned.replace(/^\/+|\/+$/g, '')}/`;
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description:
    '机场盟提供中文机场推荐、机场排行榜、品牌深度评测、套餐价格比较、跨品牌权益矩阵、客户端兼容性、网络技术及AI工具知识，帮助用户了解品牌服务条件与实际消费成本。',
  cleanUrls: true,
  ignoreDeadLinks: false,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#314D86' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }]
  ],
  markdown: {
    html: true,
    linkify: false,
    headers: {
      level: [2, 3]
    },
    config: (md) => {
      const defaultLinkOpen =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx];
        const href = token.attrGet('href') || '';
        if (/^https?:\/\//i.test(href) && !href.startsWith(SITE_URL)) {
          token.attrSet('target', '_blank');
          const existingRel = token.attrGet('rel') || '';
          if (!existingRel.includes('sponsored')) {
            token.attrSet('rel', 'noopener noreferrer');
          }
        }
        return defaultLinkOpen(tokens, idx, options, env, self);
      };
    }
  },
  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const relPath = pageData.relativePath || '';
    const fm = pageData.frontmatter || {};
    const canonicalPath = toCanonicalPath(relPath);
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const isNoindex = Boolean(fm.noindex) || relPath === '404.md' || canonicalPath === '/search/' || !INDEXABLE;

    head.push(['meta', { name: 'robots', content: isNoindex ? 'noindex, nofollow' : 'index, follow' }]);
    if (!isNoindex) {
      head.push(['link', { rel: 'canonical', href: canonicalUrl }]);
    }

    const pageTitle = fm.title || pageData.title || SITE_NAME;
    const pageDesc =
      fm.description ||
      pageData.description ||
      '机场盟提供中文机场推荐、品牌关系图谱、跨品牌套餐权益矩阵与网络技术研究。';

    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    head.push(['meta', { property: 'og:description', content: pageDesc }]);
    head.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    head.push(['meta', { property: 'og:type', content: fm.ogType || (canonicalPath.startsWith('/brands/') && canonicalPath !== '/brands/' ? 'article' : 'website') }]);
    head.push(['meta', { property: 'og:image', content: `${SITE_URL}/og/default.png` }]);
    head.push(['meta', { property: 'og:image:width', content: '1200' }]);
    head.push(['meta', { property: 'og:image:height', content: '630' }]);
    head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
    head.push(['meta', { name: 'twitter:image', content: `${SITE_URL}/og/default.png` }]);

    // Zero-placeholder webmaster verification hooks (emitted only when env vars are set)
    if (process.env.SITE_VERIFY_GOOGLE) {
      head.push(['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }]);
    }
    if (process.env.SITE_VERIFY_BING) {
      head.push(['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }]);
    }
    if (process.env.SITE_VERIFY_BAIDU) {
      head.push(['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }]);
    }
    if (process.env.SITE_VERIFY_SHENMA) {
      head.push(['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }]);
    }

    // Structured JSON-LD Graph
    const graph: any[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/brand/logo.svg`,
          width: 168,
          height: 36
        },
        sameAs: ['https://t.me/XXFF555333']
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` }
      }
    ];

    if (relPath !== '404.md') {
      const schemaType = fm.schemaType || 'WebPage';
      const pageNode: Record<string, any> = {
        '@type': schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        headline: fm.h1 || pageTitle,
        description: pageDesc,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${SITE_URL}/#website` }
      };
      if (fm.datePublished) pageNode.datePublished = String(fm.datePublished).slice(0, 10);
      if (fm.dateModified) pageNode.dateModified = String(fm.dateModified).slice(0, 10);
      if (schemaType === 'Article' || schemaType === 'TechArticle') {
        pageNode.author = { '@id': `${SITE_URL}/#organization` };
        pageNode.publisher = { '@id': `${SITE_URL}/#organization` };
      }
      graph.push(pageNode);

      // BreadcrumbList
      if (canonicalPath !== '/') {
        const segs = canonicalPath.split('/').filter(Boolean);
        const items = [{ '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }];
        let acc = '';
        segs.forEach((seg, idx) => {
          acc += `/${seg}`;
          items.push({
            '@type': 'ListItem',
            position: idx + 2,
            name: idx === segs.length - 1 ? (fm.shortTitle || pageTitle) : (SEGMENT_LABELS[seg] || seg),
            item: `${SITE_URL}${acc}/`
          });
        });
        graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
      }

      // FAQPage verbatim sync with frontmatter.faq
      if (Array.isArray(fm.faq) && fm.faq.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: fm.faq.map((qa: { q: string; a: string }) => ({
            '@type': 'Question',
            name: qa.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: qa.a
            }
          }))
        });
      }
    }

    head.push(['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })]);
    return head;
  }
});
