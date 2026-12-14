import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const PUBLIC_DIR = path.join(DOCS_DIR, 'public');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const SITE_URL = 'https://jichangm.homes';
const INDEXABLE = process.env.INDEXABLE !== 'false';

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

// 1. Generate Cloudflare Pages _headers (Never X-Robots-Tag: noindex in production)
const headersContent = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/robots.txt
  Cache-Control: public, max-age=300, must-revalidate
  Content-Type: text/plain; charset=utf-8

/sitemap.xml
  Cache-Control: public, max-age=0, must-revalidate
  Content-Type: application/xml; charset=utf-8

/rss.xml
  Cache-Control: public, max-age=0, must-revalidate
  Content-Type: application/xml; charset=utf-8

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=2592000

/evidence/*
  Cache-Control: public, max-age=2592000

/og/*
  Cache-Control: public, max-age=2592000
`;
fs.writeFileSync(path.join(PUBLIC_DIR, '_headers'), headersContent, 'utf8');
if (fs.existsSync(DIST_DIR)) {
  fs.writeFileSync(path.join(DIST_DIR, '_headers'), headersContent, 'utf8');
}

// 2. Generate robots.txt dynamically based on INDEXABLE
const robotsContent = INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsContent, 'utf8');
if (fs.existsSync(DIST_DIR)) {
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsContent, 'utf8');
}

// 3. Collect all public Markdown pages with real dateModified for sitemap.xml & rss.xml
function walkMd(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMd(p));
    else if (entry.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (kv) {
      let val = kv[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      fm[kv[1]] = val;
    }
  }
  return fm;
}

const mdFiles = walkMd(DOCS_DIR);
const sitemapItems = [];

for (const file of mdFiles) {
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/');
  if (rel === '404.md' || rel === 'search/index.md') continue;
  const raw = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(raw);
  if (fm.noindex === 'true') continue;
  const route =
    rel === 'index.md'
      ? '/'
      : `/${rel.replace(/index\.md$/, '').replace(/\.md$/, '').replace(/^\/+|\/+$/g, '')}/`;
  const lastmod = (fm.dateModified || '2026-12-14').slice(0, 10);
  sitemapItems.push({
    loc: `${SITE_URL}${route}`,
    lastmod,
    title: fm.title || route,
    description: fm.description || ''
  });
}

sitemapItems.sort((a, b) => a.loc.localeCompare(b.loc));

if (INDEXABLE) {
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapItems
  .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
} else {
  const emptyMap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), emptyMap, 'utf8');
}

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const rssItems = sitemapItems.slice(0, 40);
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>机场盟｜中文机场推荐与多品牌网络服务研究门户</title>
    <link>${SITE_URL}/</link>
    <description>汇聚网络知识，连接更多选择。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.loc}</link>
      <guid>${item.loc}</guid>
      <pubDate>${new Date(`${item.lastmod}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf8');

// 4. Generate Pagefind Chinese full-text search index
console.log(`Generating Pagefind zh-cn index for ${DIST_DIR}...`);
execSync(`npx pagefind --site "${DIST_DIR}" --force-language zh-cn`, { stdio: 'inherit' });

console.log(`Postbuild complete. INDEXABLE=${INDEXABLE}, Sitemap URLs=${INDEXABLE ? sitemapItems.length : 0}`);
