import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA = path.join(ROOT, 'data');

const brands = JSON.parse(fs.readFileSync(path.join(DATA, 'brands.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(DATA, 'plans.json'), 'utf8'));

const uiBrandsLite = brands.map((b) => ({
  brandId: b.brandId,
  displayOrder: b.displayOrder,
  slug: b.slug,
  name: b.name,
  tier: b.tier,
  tierLabelZh: b.tierLabelZh,
  isCommercialRecommended: b.isCommercialRecommended,
  isHistorical: b.isHistorical,
  canonicalUrl: b.canonicalUrl,
  researchDirection: b.researchDirection,
  protocols: b.protocols,
  routes: b.routes,
  coupon: b.coupon,
  primaryAffiliateUrl: b.primaryAffiliateUrl,
  evidenceIds: b.evidenceIds
}));

const uiPlansLite = plans.map((p) => ({
  planId: p.planId,
  brandId: p.brandId,
  brandSlug: p.brandSlug,
  brandName: p.brandName,
  planName: p.planName,
  billingCycle: p.billingCycle,
  billingCategory: p.billingCategory,
  price: p.price,
  currency: p.currency,
  trafficAmountGb: p.trafficAmountGb,
  trafficCycle: p.trafficCycle,
  isOneTime: p.isOneTime,
  deviceLimit: p.deviceLimit,
  routeInfo: p.routeInfo,
  verificationStatus: p.verificationStatus,
  saleStatus: p.saleStatus,
  homepageFixedSlot: p.homepageFixedSlot
}));

fs.writeFileSync(path.join(DATA, 'ui-brands-lite.json'), JSON.stringify(uiBrandsLite), 'utf8');
fs.writeFileSync(path.join(DATA, 'ui-plans-lite.json'), JSON.stringify(uiPlansLite), 'utf8');

console.log('Generated lightweight UI datasets:', {
  uiBrandsLiteBytes: fs.statSync(path.join(DATA, 'ui-brands-lite.json')).size,
  uiPlansLiteBytes: fs.statSync(path.join(DATA, 'ui-plans-lite.json')).size
});
