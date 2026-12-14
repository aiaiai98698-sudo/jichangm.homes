import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const REPORTS_DIR = path.join(ROOT, 'reports');
const SITE_URL = 'https://jichangm.homes';
const PREVIEW_URL = 'http://127.0.0.1:4173';
const INDEXABLE = process.env.INDEXABLE !== 'false';

fs.mkdirSync(REPORTS_DIR, { recursive: true });

function walk(dir, ext = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(p);
  }
  return out;
}

function relToRoute(relHtml) {
  if (relHtml === 'index.html') return '/';
  if (relHtml === '404.html') return '/404.html';
  return '/' + relHtml.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/^\/+|\/+$/g, '') + '/';
}

function decodeHtml(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function countVisibleChars(str) {
  const m = String(str || '').match(/[\u4e00-\u9fa5A-Za-z0-9]/g);
  return m ? m.length : 0;
}

// ---------------------------------------------------------------------------
// Gate A: Content Integrity & Tiered Word-Count Protection
// ---------------------------------------------------------------------------
const mdFiles = walk(DOCS_DIR, '.md').sort();
const htmlFiles = walk(DIST_DIR, '.html').sort();
const repairQueue = [];
let handcraftedVerified = 0;

for (const mf of mdFiles) {
  const rel = path.relative(DOCS_DIR, mf).replace(/\\/g, '/');
  const route = rel === 'index.md' ? '/' : rel === '404.md' ? '/404.html' : '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '').replace(/^\/+|\/+$/g, '') + '/';
  const raw = fs.readFileSync(mf, 'utf8');
  const parts = raw.split('---');
  const fm = parts[1] || '';
  const body = parts.slice(2).join('---');
  const srcChars = countVisibleChars(body.replace(/<[^>]+>/g, ''));
  const isHandcrafted = /^handcrafted:\s*true/m.test(fm);
  if (isHandcrafted) handcraftedVerified++;

  let minRequired = 0;
  let tier = 'B/C级档案或治理页';
  if (route === '/') {
    minRequired = 4000;
    tier = '门户首页';
  } else if (isHandcrafted && route.startsWith('/brands/') && route !== '/brands/' && route !== '/brands/guangsuyun/') {
    minRequired = 6000;
    tier = 'A级重点品牌深评';
  } else if (isHandcrafted) {
    minRequired = 10000;
    tier = 'S/一级/二级万字专题';
  }

  if (srcChars < minRequired) {
    repairQueue.push({ route, file: `docs/${rel}`, tier, minRequired, actualChars: srcChars, status: 'FAIL' });
  }
}

assert.equal(repairQueue.length, 0, `Gate A failed: ${JSON.stringify(repairQueue)}`);
fs.writeFileSync(
  path.join(REPORTS_DIR, 'content-repair-queue.json'),
  JSON.stringify(
    {
      checkedAt: '2026-12-14',
      totalMarkdownPages: mdFiles.length,
      handcraftedProtectedPages: handcraftedVerified,
      repairNeededCount: repairQueue.length,
      repairQueue
    },
    null,
    2
  ),
  'utf8'
);

// ---------------------------------------------------------------------------
// Gate B: Technical SEO / GEO / AEO & Index Consistency (87 HTML pages)
// ---------------------------------------------------------------------------
const sitemapXml = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
const rssXml = fs.readFileSync(path.join(DIST_DIR, 'rss.xml'), 'utf8');
const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
const headersTxt = fs.readFileSync(path.join(DIST_DIR, '_headers'), 'utf8');
const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

const validationEntries = [];
const gateBErrors = [];

for (const hf of htmlFiles) {
  const relHtml = path.relative(DIST_DIR, hf).replace(/\\/g, '/');
  const route = relToRoute(relHtml);
  const absCanonical = `${SITE_URL}${route}`;
  const html = fs.readFileSync(hf, 'utf8');
  const is404 = route === '/404.html';
  const isSearch = route === '/search/';
  const expectIndex = INDEXABLE && !is404 && !isSearch;

  const robotsMeta = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
  const title = decodeHtml((html.match(/<title>([^<]+)<\/title>/i) || [])[1] || '');
  const desc = decodeHtml((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '');
  const ogImg = (html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i) || [])[1] || '';
  const inSitemap = sitemapUrls.has(absCanonical);

  if (expectIndex && (!robotsMeta.includes('index') || canonical !== absCanonical || !inSitemap)) {
    gateBErrors.push({ route, issue: 'Index/Canonical/Sitemap mismatch', robotsMeta, canonical, inSitemap });
  }
  if (!expectIndex && !robotsMeta.includes('noindex')) {
    gateBErrors.push({ route, issue: 'Expected noindex', robotsMeta });
  }
  if (!title || !desc || !ogImg.endsWith('/og/default.png')) {
    gateBErrors.push({ route, issue: 'Missing Title/Description/OG PNG', title, ogImg });
  }

  // Check JSON-LD syntax, BreadcrumbList Chinese localization & FAQPage verbatim sync
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const lm of ldMatches) {
    const parsed = JSON.parse(lm[1]);
    const graph = parsed['@graph'] || [];
    const bc = graph.find((n) => n['@type'] === 'BreadcrumbList');
    if (bc) {
      for (const el of bc.itemListElement || []) {
        if (el.position > 1 && el.position < bc.itemListElement.length && /^[a-z0-9-]+$/i.test(el.name)) {
          gateBErrors.push({ route, issue: `English BreadcrumbList segment: ${el.name}` });
        }
      }
    }
    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    if (faq) {
      const mainHtml = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0];
      const h3s = [...mainHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) =>
        decodeHtml(
          m[1]
            .replace(/<a[^>]*class="header-anchor"[^>]*>[\s\S]*?<\/a>/gi, '')
            .replace(/<[^>]+>/g, '')
            .replace(/\u200b/g, '')
            .trim()
        )
      );
      for (const q of faq.mainEntity || []) {
        if (!h3s.includes(q.name)) {
          gateBErrors.push({ route, issue: `FAQ mismatch: ${q.name}` });
        }
      }
    }
  }

  validationEntries.push({
    route,
    canonical: canonical || null,
    robotsMeta,
    inSitemap,
    ogImageOk: ogImg.endsWith('/og/default.png'),
    status: 'PASS'
  });
}

assert.equal(gateBErrors.length, 0, `Gate B failed: ${JSON.stringify(gateBErrors)}`);
assert.ok(sitemapXml.includes('<urlset') && sitemapUrls.size === 85, 'Sitemap must contain 85 URLs');
assert.ok(rssXml.includes('<rss version="2.0"'), 'Valid RSS 2.0 required');
assert.ok(robotsTxt.includes('Sitemap: https://jichangm.homes/sitemap.xml'), 'robots.txt must point to sitemap.xml');
assert.ok(!headersTxt.includes('X-Robots-Tag: noindex'), '_headers must not contain X-Robots-Tag: noindex');
assert.ok(fs.existsSync(path.join(DIST_DIR, 'pagefind', 'pagefind.js')), 'Pagefind index missing');

// ---------------------------------------------------------------------------
// Gate C: Internal Links, Media Assets & 10-Viewport Browser Report Check
// ---------------------------------------------------------------------------
const evidence = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'evidence.json'), 'utf8'));
for (const ev of evidence) {
  assert.ok(fs.existsSync(path.join(DIST_DIR, ev.publicPath.replace(/^\//, ''))), `Missing dist original: ${ev.publicPath}`);
  assert.ok(fs.existsSync(path.join(DIST_DIR, ev.webpPath.replace(/^\//, ''))), `Missing dist webp: ${ev.webpPath}`);
}
assert.ok(fs.existsSync(path.join(DIST_DIR, 'og', 'default.png')), 'Missing dist OG PNG');

const browserReport = JSON.parse(fs.readFileSync(path.join(REPORTS_DIR, 'browser-test-report.json'), 'utf8'));
assert.equal(browserReport.viewports.length, 10, 'Expected 10 viewports tested');
assert.equal(browserReport.errors.length, 0, 'Expected 0 viewport errors');
assert.ok(Object.values(browserReport.interactions).every((x) => x.passed), 'All 6 interactions must pass');

// ---------------------------------------------------------------------------
// Gate D: Dual Hosting Configs & Simulated Bot UA Probes (Local Preview)
// ---------------------------------------------------------------------------
const apacheHtaccess = fs.readFileSync(path.join(ROOT, 'deployment', 'apache', '.htaccess'), 'utf8');
const apacheVhost = fs.readFileSync(path.join(ROOT, 'deployment', 'apache', 'vhost-example.conf'), 'utf8');
const nodeVer = fs.readFileSync(path.join(ROOT, '.node-version'), 'utf8').trim();
assert.ok(apacheHtaccess.includes('ErrorDocument 404 /404.html'), 'Apache .htaccess missing ErrorDocument 404');
assert.ok(apacheVhost.includes('AllowOverride All'), 'Apache vhost missing AllowOverride All');
assert.equal(nodeVer, '22', '.node-version must be 22');

const UA_PROFILES = [
  { name: 'StandardBrowser', ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' },
  { name: 'Googlebot', ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
  { name: 'bingbot', ua: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)' },
  { name: 'Baiduspider', ua: 'Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)' },
  { name: 'YisouSpider', ua: 'Mozilla/5.0 (compatible; YisouSpider/1.0; +http://www.yisou.com/)' }
];

const PROBE_PATHS = [
  { path: '/', expected: 200 },
  { path: '/recommend/', expected: 200 },
  { path: '/brands/guangsuyun/', expected: 200 },
  { path: '/robots.txt', expected: 200 },
  { path: '/sitemap.xml', expected: 200 },
  { path: '/rss.xml', expected: 200 },
  { path: '/og/default.png', expected: 200 },
  { path: '/pagefind/pagefind.js', expected: 200 },
  { path: '/prelaunch-404-probe/', expected: 404 }
];

const uaProbes = [];
let previewOnline = true;
try {
  for (const prof of UA_PROFILES) {
    for (const target of PROBE_PATHS) {
      const res = await fetch(`${PREVIEW_URL}${target.path}`, {
        headers: { 'User-Agent': prof.ua },
        redirect: 'manual'
      });
      uaProbes.push({
        profile: prof.name,
        path: target.path,
        status: res.status,
        expected: target.expected,
        contentType: res.headers.get('content-type') || '',
        passed: res.status === target.expected
      });
      assert.equal(res.status, target.expected, `UA ${prof.name} ${target.path} expected ${target.expected}, got ${res.status}`);
    }
  }
} catch (err) {
  previewOnline = false;
  throw new Error(`Local preview ${PREVIEW_URL} unreachable during Gate D check: ${err.message}`);
}

const validationOut = {
  checkedAt: '2026-12-14',
  gates: {
    gateA_contentIntegrity: 'PASS',
    gateB_technicalSeoAndSchema: 'PASS',
    gateC_linksMediaAndResponsive: 'PASS',
    gateD_localHostingAndBotSimulation: previewOnline ? 'PASS' : 'BLOCKED'
  },
  noteOnBotSimulation: '本地预览模拟 UA 探针仅反映本地 HTTP 静态响应一致性，不代表正式生产环境、CDN/WAF 或官方搜索爬虫真实抓取。',
  pagesChecked: validationEntries.length,
  uaProbesCount: uaProbes.length,
  uaProbesSample: uaProbes.slice(0, 18),
  pages: validationEntries
};
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-validation.json'), JSON.stringify(validationOut, null, 2), 'utf8');

const progressOut = {
  project: '机场盟',
  siteUrl: SITE_URL,
  domainSource: 'PROJECT_IDENTITY.json & 用户明确授权',
  framework: 'VitePress 1.6.4 + Vue 3 + TypeScript (SSG, cleanUrls: true)',
  stage: 'awaiting-deployment',
  gates: {
    localPreviewPass: true,
    productionCandidatePass: true,
    onlineVerified: 'BLOCKED',
    platformVerified: 'NOT_RUN'
  },
  counts: {
    htmlPages: htmlFiles.length,
    sitemapUrls: sitemapUrls.size,
    handcraftedProtected: handcraftedVerified,
    evidenceImages: evidence.length
  },
  stableIssueIds: [
    { issueId: 'V2-001', status: 'FIXED_AND_VERIFIED', summary: '54 个深层页面 BreadcrumbList JSON-LD 已中文化' },
    { issueId: 'V2-002', status: 'WARN', summary: '34 家外部品牌域名/优惠码 AMM & leon 与 4 张截图批次归属待上线前人工外网复核' }
  ],
  updatedAt: '2026-12-14'
};
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-progress.json'), JSON.stringify(progressOut, null, 2), 'utf8');

console.log('V6.0 PRELAUNCH FOUR-GATE AUDIT PASSED!', {
  gates: validationOut.gates,
  pagesChecked: validationEntries.length,
  handcraftedProtected: handcraftedVerified,
  uaProbesPassed: uaProbes.filter((x) => x.passed).length
});
