import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist');
const INDEXABLE = process.env.INDEXABLE !== 'false';

function walkFiles(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(p, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(p);
  }
  return out;
}

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

const htmlFiles = walkFiles(DIST, '.html');
assert.ok(htmlFiles.length >= 85, `Expected >= 85 HTML files, found ${htmlFiles.length}`);

const seenTitles = new Map();
const issues = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const isSearch = rel === 'search/index.html';
  const is404 = rel === '404.html';

  // Robots check
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  if (!robotsMatch) {
    issues.push({ level: 'P0', file: rel, msg: 'Missing meta robots' });
  } else if (isSearch || is404 || !INDEXABLE) {
    if (!robotsMatch[1].includes('noindex')) {
      issues.push({ level: 'P0', file: rel, msg: `Expected noindex, got ${robotsMatch[1]}` });
    }
  } else if (!robotsMatch[1].includes('index')) {
    issues.push({ level: 'P0', file: rel, msg: `Expected index, got ${robotsMatch[1]}` });
  }

  // Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    issues.push({ level: 'P0', file: rel, msg: 'Missing <title>' });
  } else {
    const t = decodeHtml(titleMatch[1]);
    if (seenTitles.has(t) && !is404) {
      issues.push({ level: 'P1', file: rel, msg: `Duplicate title "${t}" with ${seenTitles.get(t)}` });
    }
    seenTitles.set(t, rel);
  }

  // Single H1 check (skip static SSR check for VitePress SPA 404 fallback shell)
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[0] : html;
  const h1Count = (mainHtml.match(/<h1[\s>]/gi) || []).length;
  if (!is404 && h1Count !== 1) {
    issues.push({ level: 'P0', file: rel, msg: `Expected exactly 1 <h1> in <main>, found ${h1Count}` });
  }

  // Duplicate H2 check inside main
  const h2Texts = [...mainHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').trim()
  );
  if (new Set(h2Texts).size !== h2Texts.length) {
    issues.push({ level: 'P1', file: rel, msg: `Duplicate <h2> headings in ${rel}` });
  }

  // Unparsed ** check in rendered main text
  const textOnly = mainHtml.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');
  if (textOnly.includes('**')) {
    issues.push({ level: 'P1', file: rel, msg: 'Unparsed ** detected in rendered HTML' });
  }

  // Bare URL adjacent to CJK punctuation
  if (/https?:\/\/[^\s<"']+[\u4e00-\u9fa5，。；：！？、]/.test(textOnly)) {
    issues.push({ level: 'P1', file: rel, msg: 'Bare URL adjacent to CJK punctuation' });
  }

  // Raw ISO T00:00:00.000Z leakage
  if (textOnly.includes('T00:00:00.000Z')) {
    issues.push({ level: 'P1', file: rel, msg: 'Raw ISO timestamp leaked in visible HTML' });
  }

  // Unlocalized English enums in visible text
  for (const badEnum of ['user_supplied', 'vendor_reported', 'review-required']) {
    if (textOnly.includes(badEnum)) {
      issues.push({ level: 'P1', file: rel, msg: `Unlocalized internal enum leaked: ${badEnum}` });
    }
  }

  // No local /Users/ path in public HTML
  if (html.includes('/Users/')) {
    issues.push({ level: 'P0', file: rel, msg: 'Machine-local /Users/ path leaked in HTML' });
  }

  // Image explicit width/height check
  for (const imgTag of mainHtml.matchAll(/<img\b[^>]*>/gi)) {
    const tag = imgTag[0];
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) {
      issues.push({ level: 'P1', file: rel, msg: `<img> missing explicit width/height: ${tag.slice(0, 90)}` });
    }
  }

  // JSON-LD FAQPage verbatim sync check & no AggregateRating
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const lm of ldMatches) {
    if (lm[1].includes('AggregateRating')) {
      issues.push({ level: 'P0', file: rel, msg: 'Forbidden AggregateRating found in JSON-LD' });
    }
    const parsed = JSON.parse(lm[1]);
    const graph = parsed['@graph'] || [];
    const bcNode = graph.find((n) => n['@type'] === 'BreadcrumbList');
    if (bcNode) {
      for (const item of bcNode.itemListElement || []) {
        if (item.position > 1 && item.position < bcNode.itemListElement.length && /^[a-z0-9-]+$/i.test(item.name)) {
          issues.push({
            level: 'P1',
            file: rel,
            msg: `BreadcrumbList intermediate segment not localized in Chinese: "${item.name}"`
          });
        }
      }
    }
    const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
    if (faqNode) {
      const h3s = [...mainHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) =>
        decodeHtml(
          m[1]
            .replace(/<a[^>]*class="header-anchor"[^>]*>[\s\S]*?<\/a>/gi, '')
            .replace(/<[^>]+>/g, '')
            .replace(/\u200b/g, '')
            .trim()
        )
      );
      for (const qObj of faqNode.mainEntity || []) {
        if (!h3s.includes(qObj.name)) {
          issues.push({
            level: 'P0',
            file: rel,
            msg: `FAQPage question not verbatim matched in visible <h3>: "${qObj.name}"`
          });
        }
      }
    }
  }

  // External link rel checks
  for (const aTag of mainHtml.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/gi)) {
    const full = aTag[0];
    const href = aTag[1];
    if (href.startsWith('https://jichangm.homes')) continue;
    const isAff = href.includes('gsyvipaff.com') || href.includes('roxi123.us') || href.includes('kuailicloud.cc');
    if (isAff && !/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener/.test(full)) {
      issues.push({ level: 'P0', file: rel, msg: `Affiliate link missing rel="nofollow sponsored noopener": ${href}` });
    } else if (!/rel="[^"]*noopener/.test(full)) {
      issues.push({ level: 'P1', file: rel, msg: `External link missing noopener: ${href}` });
    }
  }
}

// Check _headers & robots.txt & sitemap.xml
const headersFile = fs.readFileSync(path.join(DIST, '_headers'), 'utf8');
if (headersFile.includes('X-Robots-Tag: noindex')) {
  issues.push({ level: 'P0', file: '_headers', msg: 'Forbidden X-Robots-Tag: noindex in _headers' });
}

const robotsTxt = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
if (INDEXABLE) {
  assert.ok(robotsTxt.includes('Allow: /') && robotsTxt.includes('https://jichangm.homes/sitemap.xml'), 'robots.txt must allow indexing in default mode');
} else {
  assert.ok(robotsTxt.includes('Disallow: /'), 'robots.txt must disallow when INDEXABLE=false');
}

// Repo-wide /Users/ absolute path hygiene check
for (const sub of ['data', 'docs/.vitepress', 'scripts', 'PROJECT_IDENTITY.json', 'DATA-AUDIT.md', 'KEYWORD-RESEARCH.md']) {
  const full = path.join(ROOT, sub);
  if (!fs.existsSync(full)) continue;
  const targets = fs.statSync(full).isDirectory() ? walkFiles(full) : [full];
  for (const t of targets) {
    if (t.endsWith('.png') || t.endsWith('.jpg') || t.includes('dist/') || t.includes('cache/')) continue;
    const content = fs.readFileSync(t, 'utf8');
    if (/\/Users\/[A-Za-z0-9._-]+/.test(content)) {
      issues.push({ level: 'P0', file: path.relative(ROOT, t), msg: 'Machine-local /Users/ path found in repo file' });
    }
  }
}

// Programmatic Pagefind index verification over local HTTP for 17 required queries
const pagefindDir = path.join(DIST, 'pagefind');
assert.ok(fs.existsSync(path.join(pagefindDir, 'pagefind.js')), 'Missing generated Pagefind index');

const REQUIRED_QUERIES = [
  '光速云',
  '暮光加速',
  'Roxi',
  '机场推荐',
  '机场套餐权益',
  '机场品牌对比',
  '机场客户端兼容',
  '99元年付',
  '147元一次性',
  'Clash',
  'Shadowrocket',
  'IEPL',
  'IPLC',
  'VLESS',
  '独享IP',
  'AI短剧',
  '免费资源'
];

import http from 'node:http';
import { chromium } from 'playwright';

const pfServer = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST, urlPath);
  if (urlPath.endsWith('/')) filePath = path.join(filePath, 'index.html');
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  const mimeMap = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.wasm': 'application/wasm'
  };
  res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => pfServer.listen(0, '127.0.0.1', r));
const pfPort = pfServer.address().port;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let queryHits = {};
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${pfPort}/search/`, { waitUntil: 'networkidle' });
  queryHits = await page.evaluate(async (queries) => {
    const pf = await import('/pagefind/pagefind.js');
    const out = {};
    for (const q of queries) {
      const res = await pf.search(q);
      out[q] = res.results.length;
    }
    return out;
  }, REQUIRED_QUERIES);
} finally {
  await browser.close();
  pfServer.close();
}

for (const q of REQUIRED_QUERIES) {
  if (!queryHits[q] || queryHits[q] === 0) {
    issues.push({ level: 'P1', file: 'pagefind', msg: `Zero Pagefind hits for required query: ${q}` });
  }
}

if (issues.length) {
  console.error('SEO AUDIT ISSUES:', issues);
  if (issues.some((i) => i.level === 'P0' || i.level === 'P1')) {
    process.exit(1);
  }
}

console.log('ALL SEO & PAGEFIND AUDITS PASSED!', {
  htmlPagesChecked: htmlFiles.length,
  indexable: INDEXABLE,
  issuesFound: issues.length,
  pagefindHits: queryHits
});
