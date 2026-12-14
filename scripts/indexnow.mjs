import fs from 'node:fs';
import path from 'node:path';

const SITEMAP_PATH = path.join(process.cwd(), 'docs', '.vitepress', 'dist', 'sitemap.xml');
const CACHE_PATH = path.join(process.cwd(), 'reports', 'indexnow-last-submitted.json');
const SITE_URL = 'https://jichangm.homes';
const HOST = 'jichangm.homes';

const args = process.argv.slice(2);
const isSubmit = args.includes('--submit');
const isDryRun = args.includes('--dry-run') || !isSubmit;

function getUrlsArg() {
  const idx = args.indexOf('--urls');
  if (idx !== -1 && args[idx + 1]) {
    return args[idx + 1]
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return null;
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const customUrls = getUrlsArg();
const candidateUrls = customUrls || sitemapUrls;

// Host validation & deduplication
const validDeduped = Array.from(
  new Set(candidateUrls.filter((u) => typeof u === 'string' && u.startsWith(`${SITE_URL}/`)))
);

// Compare against baseline queue if present (avoid redundant full-site blasts)
let previousSet = new Set();
if (fs.existsSync(CACHE_PATH)) {
  try {
    const prev = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (Array.isArray(prev.urls)) previousSet = new Set(prev.urls);
  } catch {}
}

const changedUrls = customUrls
  ? validDeduped
  : validDeduped.filter((u) => !previousSet.has(u));

const queueUrls = changedUrls.length > 0 ? changedUrls : validDeduped.slice(0, 10);
const key = process.env.INDEXNOW_KEY || '<SET_INDEXNOW_KEY_ENV_BEFORE_SUBMIT>';
const payload = {
  host: HOST,
  key,
  keyLocation: `${SITE_URL}/${process.env.INDEXNOW_KEY || 'indexnow-key'}.txt`,
  urlList: queueUrls
};

if (isDryRun) {
  console.log('=== IndexNow V6.0 Dry-Run Preview ===');
  console.log(`Target Host: ${payload.host}`);
  console.log(`Sitemap Total URLs: ${sitemapUrls.length}`);
  console.log(`Valid Deduped Queue Size: ${queueUrls.length}`);
  console.log('Sample Queue URLs:', queueUrls.slice(0, 8));
  console.log('Dry-run mode active: Zero external HTTP requests sent.');
  process.exit(0);
}

if (!process.env.INDEXNOW_KEY) {
  console.error('Refusing submission: INDEXNOW_KEY environment variable is not set.');
  process.exit(1);
}

// Submit with bounded retry on transient 5xx/429
let lastErr = null;
for (let attempt = 1; attempt <= 2; attempt++) {
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });
    console.log(`IndexNow Attempt ${attempt} HTTP status:`, res.status);
    if (res.ok || res.status === 202) {
      fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
      fs.writeFileSync(CACHE_PATH, JSON.stringify({ submittedAt: new Date().toISOString().slice(0, 10), urls: validDeduped }, null, 2));
      process.exit(0);
    }
    lastErr = new Error(`HTTP ${res.status}`);
  } catch (e) {
    lastErr = e;
  }
}

console.error('IndexNow submission failed:', lastErr?.message || lastErr);
process.exit(1);
