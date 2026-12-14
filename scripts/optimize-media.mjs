import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const EVIDENCE_JSON = path.join(ROOT, 'data', 'evidence.json');
const PUBLIC_DIR = path.join(ROOT, 'docs', 'public');
const WEBP_DIR = path.join(PUBLIC_DIR, 'evidence', 'webp');
fs.mkdirSync(WEBP_DIR, { recursive: true });

const evidence = JSON.parse(fs.readFileSync(EVIDENCE_JSON, 'utf8'));
const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  // 1. Render 1200x630 OG PNG from default.svg
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const ogSvgPath = path.join(PUBLIC_DIR, 'og', 'default.svg');
  const ogSvgData = fs.readFileSync(ogSvgPath, 'utf8');
  await ogPage.setContent(
    `<!doctype html><html><body style="margin:0;padding:0;background:#F9FAFC;">${ogSvgData}</body></html>`,
    { waitUntil: 'load' }
  );
  const ogPngPath = path.join(PUBLIC_DIR, 'og', 'default.png');
  await ogPage.screenshot({ path: ogPngPath, type: 'png' });
  await ogPage.close();
  console.log('Generated OG PNG:', ogPngPath, fs.statSync(ogPngPath).size, 'bytes');

  // 2. Encode all 24 evidence images into lossless-dimension WebP display variants
  const webpPage = await browser.newPage();
  let totalOrig = 0;
  let totalWebp = 0;

  for (const ev of evidence) {
    const srcRel = ev.publicPath.replace(/^\//, '');
    const srcFile = path.join(PUBLIC_DIR, srcRel);
    const origBuf = fs.readFileSync(srcFile);
    totalOrig += origBuf.length;

    const ext = path.extname(srcFile).toLowerCase();
    const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
    const b64 = origBuf.toString('base64');

    const webpBase64 = await webpPage.evaluate(
      async ({ dataUrl, width, height }) => {
        const img = new Image();
        img.src = dataUrl;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        const canvas = document.createElement('canvas');
        canvas.width = width || img.naturalWidth;
        canvas.height = height || img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/webp', 0.82);
      },
      { dataUrl: `data:${mime};base64,${b64}`, width: ev.width, height: ev.height }
    );

    const webpBuf = Buffer.from(webpBase64.split(',')[1], 'base64');
    if (webpBuf.length < 1024) {
      throw new Error(`WebP output unexpectedly small for ${ev.evidenceId}`);
    }
    const baseName = path.basename(srcFile, ext);
    const webpOut = path.join(WEBP_DIR, `${baseName}.webp`);
    fs.writeFileSync(webpOut, webpBuf);
    totalWebp += webpBuf.length;

    ev.webpPath = `/evidence/webp/${baseName}.webp`;
    ev.origBytes = origBuf.length;
    ev.webpBytes = webpBuf.length;
  }

  fs.writeFileSync(EVIDENCE_JSON, JSON.stringify(evidence, null, 2), 'utf8');
  console.log(
    `Encoded ${evidence.length} WebP variants: ${(totalOrig / 1024 / 1024).toFixed(2)} MB -> ${(totalWebp / 1024 / 1024).toFixed(2)} MB (${Math.round((1 - totalWebp / totalOrig) * 100)}% reduction)`
  );
  await webpPage.close();
} finally {
  await browser.close();
}
