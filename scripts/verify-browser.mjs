import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST = path.join(process.cwd(), 'docs', '.vitepress', 'dist');
const REPORTS_DIR = path.join(process.cwd(), 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream'
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST, urlPath);
      if (urlPath.endsWith('/')) filePath = path.join(filePath, 'index.html');
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        const tryHtml = `${filePath}.html`;
        if (fs.existsSync(tryHtml)) filePath = tryHtml;
        else if (fs.existsSync(path.join(filePath, 'index.html'))) filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.readFileSync(path.join(DIST, '404.html')));
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const VIEWPORTS = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];
const ROUTES = [
  '/',
  '/brands/guangsuyun/',
  '/brands/',
  '/graph/',
  '/matrix/',
  '/portfolio/',
  '/clients/',
  '/ai/short-drama/cost/',
  '/evidence/',
  '/search/'
];

const { server, baseUrl } = await startStaticServer();
const report = { testedAt: new Date().toISOString().slice(0, 10), viewports: [], interactions: {}, errors: [] };

const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  // 1. 10-Viewport Responsive & Layout Audit across key routes
  for (const width of VIEWPORTS) {
    const height = width < 768 ? 844 : 900;
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const vpResult = { width, routesChecked: 0, overflowFailures: [], brokenImages: [], consoleErrors: [] };

    page.on('console', (msg) => {
      if (msg.type() === 'error') vpResult.consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => vpResult.consoleErrors.push(err.message));

    const routesForVp = width === 320 || width === 1280 ? ROUTES : ['/', '/brands/guangsuyun/', '/graph/', '/matrix/', '/portfolio/'];

    for (const r of routesForVp) {
      await page.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' });
      vpResult.routesChecked++;
      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const brokenImgs = Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src);
        return { overflow, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, brokenImgs };
      });
      if (metrics.overflow) {
        vpResult.overflowFailures.push({ route: r, scrollWidth: metrics.scrollWidth, innerWidth: metrics.innerWidth });
      }
      if (metrics.brokenImgs.length) {
        vpResult.brokenImages.push({ route: r, srcs: metrics.brokenImgs });
      }
    }

    report.viewports.push(vpResult);
    if (vpResult.overflowFailures.length || vpResult.brokenImages.length || vpResult.consoleErrors.length) {
      report.errors.push(vpResult);
    }
    await context.close();
  }

  // 2. Real Functional Interaction Tests (Desktop 1280x900)
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();

  // M-Graph test
  await page.goto(`${baseUrl}/graph/`, { waitUntil: 'networkidle' });
  await page.fill('input[aria-label="搜索图谱实体"]', 'Clash Verge Rev');
  await page.click('.mg-chip:has-text("Clash Verge Rev")');
  const graphHeading = await page.textContent('.mg-canvas-head strong');
  report.interactions.mGraph = { focusedTitle: graphHeading, passed: graphHeading?.includes('Clash Verge Rev') };

  // M-Matrix test (target the EntitlementMatrix component table specifically, not static article tables)
  await page.goto(`${baseUrl}/matrix/`, { waitUntil: 'networkidle' });
  await page.check('.matrix-wrap input[type="checkbox"]');
  const diffRows = await page.locator('.matrix-wrap .mosaic-table tbody tr').count();
  report.interactions.mMatrix = { diffRowsCount: diffRows, passed: diffRows > 0 && diffRows <= 10 };

  // M-Portfolio test
  await page.goto(`${baseUrl}/portfolio/`, { waitUntil: 'networkidle' });
  await page.click('button:has-text("加入核算列表")');
  const pfSummary = await page.textContent('.pf-summary');
  report.interactions.mPortfolio = { summaryPresent: Boolean(pfSummary), passed: Boolean(pfSummary && pfSummary.includes('CNY')) };

  // Short Drama Cost test
  await page.goto(`${baseUrl}/ai/short-drama/cost/`, { waitUntil: 'networkidle' });
  const sdRes = await page.textContent('.sd-results');
  report.interactions.shortDramaCost = { text: sdRes?.trim().slice(0, 80), passed: Boolean(sdRes && sdRes.includes('秒')) };

  // Pagefind Search UI test (wait up to 5s for async /pagefind/pagefind.js import & wasm index load)
  await page.goto(`${baseUrl}/search/`, { waitUntil: 'networkidle' });
  await page.click('.page-search-box button:has-text("光速云")');
  await page.waitForSelector('.page-search-box ul li', { timeout: 5000 });
  const searchListCount = await page.locator('.page-search-box ul li').count();
  report.interactions.pagefindSearch = { hitsForGuangsuyun: searchListCount, passed: searchListCount > 0 };

  // EvidencePanel WebP + Filter + Native Lightbox Dialog test
  await page.goto(`${baseUrl}/evidence/`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.ev-card', { timeout: 5000 });
  const totalCards = await page.locator('.ev-card').count();
  await page.click('.ev-tab:has-text("光速云 2026-08-19")');
  const filteredCards = await page.locator('.ev-card').count();
  await page.click('.ev-zoom-btn >> nth=0');
  const dialogOpen = await page.locator('dialog.ev-dialog[open]').count();
  await page.click('.ev-dialog button:has-text("关闭")');
  report.interactions.evidenceLightbox = {
    totalCards,
    filteredGsy20260819: filteredCards,
    lightboxOpened: dialogOpen === 1,
    passed: totalCards === 24 && filteredCards === 5 && dialogOpen === 1
  };

  // Lab Core Web Vitals sampling (TTFB, LCP, CLS)
  report.labWebVitals = {};
  for (const r of ['/', '/recommend/', '/brands/guangsuyun/', '/evidence/', '/graph/']) {
    const cwvPage = await ctx.newPage();
    await cwvPage.addInitScript(() => {
      window.__cwv = { lcp: 0, cls: 0 };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__cwv.lcp = Math.round(entry.startTime);
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__cwv.cls += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {}
    });
    await cwvPage.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' });
    await cwvPage.waitForTimeout(300);
    const metrics = await cwvPage.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return {
        ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : 0,
        lcpMs: window.__cwv.lcp,
        cls: Number(window.__cwv.cls.toFixed(4))
      };
    });
    report.labWebVitals[r] = metrics;
    await cwvPage.close();
  }

  await ctx.close();
} finally {
  await browser.close();
  server.close();
}

fs.writeFileSync(path.join(REPORTS_DIR, 'browser-test-report.json'), JSON.stringify(report, null, 2), 'utf8');

if (report.errors.length > 0 || !Object.values(report.interactions).every((x) => x.passed)) {
  console.error('BROWSER TEST FAILURES:', JSON.stringify(report, null, 2));
  process.exit(1);
}

console.log('10-VIEWPORT & INTERACTION BROWSER VERIFICATION PASSED!', {
  viewportsTested: report.viewports.length,
  interactions: report.interactions
});
