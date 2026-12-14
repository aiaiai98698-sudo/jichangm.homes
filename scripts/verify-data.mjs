import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA = path.join(ROOT, 'data');
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));

const identity = JSON.parse(fs.readFileSync(path.join(ROOT, 'PROJECT_IDENTITY.json'), 'utf8'));
const brands = readJson('brands.json');
const plans = readJson('plans.json');
const clients = readJson('clients.json');
const aiTools = readJson('ai-tools.json');
const freeResources = readJson('free-resources.json');
const shortDrama = readJson('short-drama.json');
const evidence = readJson('evidence.json');
const entities = readJson('entities.json');
const relations = readJson('entity-relations.json');
const sources = readJson('sources.json');
const entitlements = readJson('entitlements.json');
const keywords = readJson('keywords.json');
const qa = readJson('qa.json');

// 1. Scale assertions
assert.equal(brands.length, 34, 'Must have 34 airport brands');
assert.equal(plans.length, 231, 'Must preserve 231 raw price rows');
assert.equal(clients.length, 28, 'Must have 28 proxy clients');
assert.equal(aiTools.length, 45, 'Must have 45 general AI tools');
assert.equal(freeResources.length, 48, 'Must have 48 free resources');
assert.equal(shortDrama.tools.length, 40, 'Must have 40 short drama tools');
assert.equal(evidence.length, 24, 'Must have 24 evidence images');
assert.equal(keywords.length, 2748, 'Must preserve 2748 candidate keywords');
assert.equal(qa.length, 707, 'Must preserve 707 natural language Q&As');

// 2. Fixed commercial sequence 01-15
const commercialBrands = brands.filter((b) => b.isCommercialRecommended).map((b) => b.slug);
assert.deepEqual(commercialBrands, identity.commercialOrderSlugs, 'Commercial order 01-15 must match PROJECT_IDENTITY.json');

// 3. Guangsusyun 7 plans + homepage 4 fixed slots (monthly -> annual -> one-time)
const gsyPlans = plans.filter((p) => p.brandSlug === 'guangsuyun');
assert.equal(gsyPlans.length, 7, 'Guangsusyun must have all 7 plans');
const homeSlots = gsyPlans
  .filter((p) => p.homepageFixedSlot !== null)
  .sort((a, b) => a.homepageFixedSlot - b.homepageFixedSlot)
  .map((p) => `${p.planName}:${p.price}:${p.billingCycle}`);
assert.deepEqual(homeSlots, [
  '极速版:25:月付',
  '量子版:68:月付',
  '轻量版:99:年付',
  '致敬斯诺克147永久套餐:147:一次性付费'
]);

// 4. Affiliate link exact preservation
const gsy = brands.find((b) => b.slug === 'guangsuyun');
const roxi = brands.find((b) => b.slug === 'roxi');
const kuaili = brands.find((b) => b.slug === 'kuaili');
assert.equal(gsy.primaryAffiliateUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y');
assert.equal(gsy.coupon, 'AMM');
assert.equal(roxi.primaryAffiliateUrl, 'https://www.roxi123.us/leon');
assert.equal(kuaili.primaryAffiliateUrl, 'https://work.kuailicloud.cc/#/?code=AiqyM8oG');

// 5. M-Graph evidence-backed relation integrity (0 unsourced edges, 0 broken refs)
const entityIds = new Set(entities.map((e) => e.entityId));
const sourceIds = new Set(sources.map((s) => s.sourceId));
for (const r of relations) {
  assert.ok(entityIds.has(r.fromEntityId), `Missing fromEntityId ${r.fromEntityId}`);
  assert.ok(entityIds.has(r.toEntityId), `Missing toEntityId ${r.toEntityId}`);
  assert.ok(sourceIds.has(r.sourceId), `Missing sourceId ${r.sourceId}`);
  assert.ok(r.conditions && r.limitations, `Relation ${r.relationId} missing conditions/limitations`);
}

// 6. M-Matrix governance: unknown != unsupported, untested != failed, dedicated IP isolated
const gsyEnt = entitlements.find((e) => e.slug === 'guangsuyun');
assert.ok(gsyEnt.dimensions.dedicatedIp.value.includes('680元/月定制套餐'), 'Dedicated IP must be isolated to custom plan');
for (const e of entitlements) {
  for (const dim of Object.values(e.dimensions)) {
    assert.ok(!['user_supplied', 'vendor_reported', 'editorial', 'review-required'].includes(dim.status), 'No raw English status enums');
  }
}

// 7. Portfolio & Short Drama cost formula unit checks
function calcPortfolioAnnual(items) {
  const monthly = items.filter((i) => i.cycle === 'monthly').reduce((s, i) => s + i.price, 0);
  const annual = items.filter((i) => i.cycle === 'annual').reduce((s, i) => s + i.price, 0);
  const oneTime = items.filter((i) => i.cycle === 'one-time').reduce((s, i) => s + i.price, 0);
  return monthly * 12 + annual + oneTime;
}
assert.equal(calcPortfolioAnnual([{ cycle: 'monthly', price: 25 }, { cycle: 'annual', price: 99 }, { cycle: 'one-time', price: 147 }]), 25 * 12 + 99 + 147);

function calcShortDrama({ episodes, secPerEp, retry, pricePerSec, extra }) {
  const genSec = episodes * secPerEp * retry;
  const genFee = genSec * pricePerSec;
  const total = genFee + extra;
  return { genSec, genFee, total, perEp: total / episodes };
}
const sdTest = calcShortDrama({ episodes: 10, secPerEp: 60, retry: 3, pricePerSec: 0.5, extra: 200 });
assert.equal(sdTest.genSec, 1800);
assert.equal(sdTest.total, 1100);
assert.equal(sdTest.perEp, 110);

// 8. Check all 24 evidence files + 24 WebP variants + OG PNG exist on disk
assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'public', 'og', 'default.png')), 'Missing OG PNG');
for (const ev of evidence) {
  const p = path.join(ROOT, 'docs', 'public', ev.publicPath.replace(/^\//, ''));
  assert.ok(fs.existsSync(p), `Missing copied evidence image: ${ev.publicPath}`);
  assert.ok(ev.webpPath, `Missing webpPath for ${ev.evidenceId}`);
  const wp = path.join(ROOT, 'docs', 'public', ev.webpPath.replace(/^\//, ''));
  assert.ok(fs.existsSync(wp), `Missing WebP variant: ${ev.webpPath}`);
}

console.log('ALL DATA & FORMULA VERIFICATION PASSED:', {
  brands: brands.length,
  plans: plans.length,
  entities: entities.length,
  relations: relations.length,
  evidence: evidence.length,
  keywords: keywords.length,
  qa: qa.length
});
