import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const TARGET_PAGES = [
  { file: 'docs/recommend/index.md', components: ['<FeaturedBrand'] },
  { file: 'docs/ranking/index.md', components: [] },
  { file: 'docs/pricing/index.md', components: [] },
  { file: 'docs/offers/index.md', components: [] },

  { file: 'docs/brands/index.md', components: ['<BrandDirectory'] },
  { file: 'docs/brands/guangsuyun/index.md', components: ['<EvidencePanel'] },
  { file: 'docs/compare/index.md', components: ['<BrandCompare'] },

  { file: 'docs/matrix/index.md', components: ['<EntitlementMatrix'] },
  { file: 'docs/matrix/plans/index.md', components: [] },
  { file: 'docs/matrix/devices/index.md', components: [] },
  { file: 'docs/matrix/clients/index.md', components: [] },
  { file: 'docs/matrix/routes/index.md', components: [] },

  { file: 'docs/portfolio/index.md', components: ['<PortfolioBuilder'] },
  { file: 'docs/portfolio/annual-budget/index.md', components: [] },
  { file: 'docs/portfolio/one-time/index.md', components: [] },
  { file: 'docs/pricing/history/index.md', components: [] },

  { file: 'docs/clients/index.md', components: ['<CompatibilityMatrix'] },
  { file: 'docs/clients/windows/index.md', components: [] },
  { file: 'docs/clients/macos/index.md', components: [] },
  { file: 'docs/clients/android/index.md', components: [] },
  { file: 'docs/clients/ios/index.md', components: [] },
  { file: 'docs/clients/linux/index.md', components: [] },
  { file: 'docs/clients/openwrt/index.md', components: [] },

  { file: 'docs/network/index.md', components: [] },
  { file: 'docs/graph/index.md', components: ['<EntityGraph'] },
  { file: 'docs/network/iepl-vs-iplc/index.md', components: [] },
  { file: 'docs/network/protocols/index.md', components: ['<SvgCharts'] },
  { file: 'docs/network/native-vs-dedicated-ip/index.md', components: [] },
  { file: 'docs/evidence/index.md', components: ['<EvidencePanel'] },
  { file: 'docs/benchmark/index.md', components: [] },

  { file: 'docs/guides/index.md', components: [] },
  { file: 'docs/scenarios/index.md', components: [] },
  { file: 'docs/diagnostics/index.md', components: [] },
  { file: 'docs/intel/index.md', components: [] },

  { file: 'docs/ai/index.md', components: [] },
  { file: 'docs/ai/short-drama/index.md', components: [] },
  { file: 'docs/ai/short-drama/workflow/index.md', components: [] },
  { file: 'docs/ai/short-drama/cost/index.md', components: ['<ShortDramaCost'] },
  { file: 'docs/ai/short-drama/rights/index.md', components: [] },
  { file: 'docs/resources/index.md', components: [] }
];

const BRAND_A_TIER = [
  { file: 'docs/brands/twilight/index.md', minChars: 6000, components: [] },
  { file: 'docs/brands/flycat/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/breezenet/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/dalaoyun/index.md', minChars: 6000, components: [] },
  { file: 'docs/brands/xingdaomeng/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/jilianyun/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/speedworld/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/invisible/index.md', minChars: 6000, components: [] },
  { file: 'docs/brands/u1s1/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/weitu/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/guangnianti/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/kuaili/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/ermaoyun/index.md', minChars: 6000, components: ['<EvidencePanel'] },
  { file: 'docs/brands/roxi/index.md', minChars: 6000, components: [] }
];

const HOME_TIER = [{ file: 'docs/index.md', minChars: 4000, components: ['<MosaicHero', '<FeaturedBrand', '<BrandDirectory', '<SvgCharts'] }];

const ALL_CHECKS = [
  ...TARGET_PAGES.map((x) => ({ ...x, minChars: 10000 })),
  ...BRAND_A_TIER,
  ...HOME_TIER
];

const results = [];
const longParaMap = new Map();
let totalChars = 0;

for (const item of ALL_CHECKS) {
  const fullPath = path.join(ROOT, item.file);
  assert.ok(fs.existsSync(fullPath), `Missing target file: ${item.file}`);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const parts = raw.split('---');
  assert.ok(parts.length >= 3, `Invalid YAML frontmatter in ${item.file}`);
  const fm = parts[1];
  const body = parts.slice(2).join('---');

  assert.ok(/^handcrafted:\s*true/m.test(fm), `Missing handcrafted: true in ${item.file}`);
  const faqMatches = fm.match(/^\s*-\s*q:/gm) || [];
  assert.ok(faqMatches.length >= 8, `Expected >= 8 FAQs in ${item.file}, got ${faqMatches.length}`);

  for (const comp of item.components) {
    assert.ok(body.includes(comp), `Missing preserved Vue component ${comp} in ${item.file}`);
  }

  // Visible character count
  const vis = body
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, '')
    .match(/[\u4e00-\u9fa5A-Za-z0-9]/g);
  const count = vis ? vis.length : 0;
  assert.ok(count >= item.minChars, `${item.file} has only ${count} visible chars (< ${item.minChars})`);
  totalChars += count;

  // Duplicate paragraph check (> 100 chars occurring across >= 3 pages)
  const paras = body
    .split(/\n{2,}/)
    .map((p) => p.replace(/<[^>]+>/g, '').replace(/\s+/g, ''))
    .filter((p) => p.length > 100);
  for (const p of paras) {
    if (!longParaMap.has(p)) longParaMap.set(p, new Set());
    longParaMap.get(p).add(item.file);
  }

  results.push({ file: item.file, chars: count, faqs: faqMatches.length });
}

const repeatedAcrossPages = [...longParaMap.entries()]
  .filter(([, files]) => files.size >= 3)
  .map(([p, files]) => ({ sample: p.slice(0, 60), files: [...files] }));

assert.equal(repeatedAcrossPages.length, 0, `Cross-page boilerplate detected: ${JSON.stringify(repeatedAcrossPages)}`);

console.log(`ALL ${ALL_CHECKS.length} HANDCRAFTED PAGES VERIFIED!`, {
  l1L2Count: TARGET_PAGES.length,
  commercialBrandCount: BRAND_A_TIER.length,
  homeCount: HOME_TIER.length,
  totalVisibleChars: totalChars,
  avgChars: Math.round(totalChars / results.length),
  minChars: Math.min(...results.map((r) => r.chars)),
  maxChars: Math.max(...results.map((r) => r.chars))
});
