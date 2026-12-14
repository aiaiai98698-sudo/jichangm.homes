import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');
const DOCS_DIR = path.join(ROOT, 'docs');

const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'plans.json'), 'utf8'));
const entitlements = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'entitlements.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'clients.json'), 'utf8'));
const aiTools = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'ai-tools.json'), 'utf8'));
const freeResources = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'free-resources.json'), 'utf8'));
const shortDrama = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'short-drama.json'), 'utf8'));
const evidence = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'evidence.json'), 'utf8'));
const entities = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'entities.json'), 'utf8'));
const relations = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'entity-relations.json'), 'utf8'));
const sources = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'sources.json'), 'utf8'));

const STATUS_ZH_MAP = [
  ['user_supplied', '用户提供资料'],
  ['vendor_reported', '服务商资料'],
  ['editorial', '编辑研究'],
  ['review-required', '待人工复核'],
  ['measured', '实测截图支持']
];

function convertMdBoldSafe(md) {
  return md.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
}

function sanitizeZh(text) {
  if (!text) return '';
  let out = String(text);
  for (const [en, zh] of STATUS_ZH_MAP) {
    out = out.replaceAll(en, zh);
  }
  // Remove leftover markdown bold syntax when generating clean prose or normalize spacing
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*\*/g, '');
  // Convert any bare URL (including those adjacent to Chinese punctuation) into explicit Markdown link or code
  out = out.replace(/(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)/g, (m, url, offset, str) => {
    const prev = str[offset - 1] || '';
    if (prev === '"' || prev === "'" || prev === '(' || prev === '[' || prev === '`') return m;
    return ` [${url}](${url}) `;
  });
  return out;
}

function escapeYaml(str) {
  return String(str || '')
    .replace(/\r?\n/g, ' ')
    .replace(/"/g, '\\"')
    .trim();
}

const FORCE_OVERWRITE = process.argv.includes('--force-overwrite');

function writePage(relPath, fm, body) {
  const fullPath = path.join(DOCS_DIR, relPath);
  if (!FORCE_OVERWRITE && fs.existsSync(fullPath)) {
    const existing = fs.readFileSync(fullPath, 'utf8');
    if (/^handcrafted:\s*true/m.test(existing)) {
      console.log(`Skipping handcrafted page: ${relPath}`);
      return;
    }
  }
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const faqYaml =
    Array.isArray(fm.faq) && fm.faq.length
      ? `faq:\n${fm.faq
          .map((item) => `  - q: "${escapeYaml(item.q)}"\n    a: "${escapeYaml(item.a)}"`)
          .join('\n')}\n`
      : '';
  const extraKeys = Object.entries(fm)
    .filter(([k]) => !['title', 'description', 'h1', 'shortTitle', 'schemaType', 'categoryBadge', 'datePublished', 'dateModified', 'noindex', 'layout', 'faq', 'ogType'].includes(k))
    .map(([k, v]) => `${k}: ${typeof v === 'boolean' ? v : `"${escapeYaml(v)}"`}`)
    .join('\n');

  const header = `---
title: "${escapeYaml(fm.title)}"
description: "${escapeYaml(fm.description)}"
h1: "${escapeYaml(fm.h1 || fm.title)}"
shortTitle: "${escapeYaml(fm.shortTitle || fm.title)}"
schemaType: "${fm.schemaType || 'WebPage'}"
categoryBadge: "${escapeYaml(fm.categoryBadge || '网络研究')}"
datePublished: "${fm.datePublished || '2026-12-14'}"
dateModified: "${fm.dateModified || '2026-12-14'}"
${fm.noindex ? 'noindex: true\n' : ''}${fm.layout ? `layout: "${fm.layout}"\n` : ''}${fm.ogType ? `ogType: "${fm.ogType}"\n` : ''}${extraKeys ? extraKeys + '\n' : ''}${faqYaml}---

`;
  fs.writeFileSync(fullPath, header + convertMdBoldSafe(body.trim()) + '\n', 'utf8');
}

function renderFaqSection(faqItems) {
  if (!faqItems || !faqItems.length) return '';
  return [
    '## 常见问题与核验说明',
    '',
    ...faqItems.flatMap((qa) => [`### ${qa.q}`, '', qa.a, ''])
  ].join('\n');
}

function renderAffiliateBlock(brand) {
  if (!brand.primaryAffiliateUrl) {
    return `<div class="mosaic-panel" style="border-left: 3px solid var(--mosaic-amber); margin: 16px 0;">
<strong>入口状态说明：</strong>原始档案暂未收录 ${brand.name} 的可用直连注册地址，本站不伪造或拼接未知官网链接。建议购买前通过公开渠道自行核实官方域名与当前在售情况。
</div>`;
  }
  const couponText = brand.coupon ? ` ｜ 原文记录优惠码：<code>${brand.coupon}</code>` : '';
  return `<div class="mosaic-panel" style="border-left: 3px solid var(--mosaic-amber); margin: 16px 0;">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;">
<div>
<strong>${brand.name} 资料登记入口</strong>（${brand.affiliateStatus}${couponText}）<br/>
<span class="mosaic-muted" style="font-size: 13px;">商业披露：以下入口完整保留原始推广或候选参数，通过链接注册可能为本站带来佣金；客观研究口径不受佣金影响。</span>
</div>
<a href="${brand.primaryAffiliateUrl}" target="_blank" rel="nofollow sponsored noopener" class="mosaic-btn mosaic-btn-amber">前往 ${brand.name} 登记入口</a>
</div>
</div>`;
}

// ---------------------------------------------------------------------------
// 1. Homepage: docs/index.md
// ---------------------------------------------------------------------------
const homeFaq = [
  {
    q: '机场盟名称中的「盟」是否代表收录品牌之间存在官方联盟关系？',
    a: '不代表。「盟」仅代表本站对品牌档案、套餐价格、客户端软件、线路协议与实测证据进行结构化知识连接，不代表本站与任何机场品牌存在商业联盟、官方认证、共同运营或共享物理线路关系。'
  },
  {
    q: '首页光速云展示的四档套餐顺序为什么固定为月付、年付再到一次性？',
    a: '按照本站固定展示规范，首页旗舰区依次展示极速版（25元/月、168GB/月）、量子版（68元/月、568GB/月）、轻量版（99元/年、69GB/月）与致敬斯诺克147永久套餐（147元/次、247GB总流量），完整七档套餐全部保留在光速云品牌详情页，禁止智能化动态替换。'
  },
  {
    q: '如何理解跨品牌权益矩阵中的「资料不足」与「未测试」？',
    a: '在本站口径中，资料不足表示原始档案未记载该字段，绝不等于明确不支持；未测试表示本站未执行独立实测，绝不等于失败或无法解锁。'
  },
  {
    q: '两个机场套餐的流量额度可以在组合预算里直接相加吗？',
    a: '不能直接合并描述为单一账户可用额度。不同机场的节点、计费周期、倍率规则与客户端策略彼此独立，本站组合预算工具会分别统计不同周期流量与对应币种成本。'
  }
];

writePage(
  'index.md',
  {
    title: '机场推荐、机场评测、品牌对比与套餐价格',
    description:
      '机场盟提供中文机场推荐、机场排行榜、品牌深度评测、套餐价格比较、跨品牌权益矩阵、客户端兼容性、网络技术及AI工具知识，帮助用户了解品牌服务条件与实际消费成本。',
    h1: '机场推荐与品牌对比：机场排行榜、套餐价格及网络服务研究',
    shortTitle: '首页',
    layout: 'mosaic-home',
    schemaType: 'CollectionPage',
    categoryBadge: '中文网络研究门户',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    faq: homeFaq
  },
  `
<MosaicHero />

<section class="mosaic-section" aria-label="四大核心研究入口">
  <div class="mosaic-grid-4">
    <a href="/brands/" class="mosaic-panel" style="display:block; text-decoration:none;">
      <span class="mosaic-badge">M-Alliance</span>
      <h2 style="font-size:16px; margin:10px 0 6px; border:none; padding:0;">34 家全品牌档案库</h2>
      <p class="mosaic-muted" style="font-size:13px; margin:0;">固定 15 家商业推荐序 + 19 家普通收录，含 231 条原始含价表格记录。</p>
    </a>
    <a href="/matrix/" class="mosaic-panel" style="display:block; text-decoration:none;">
      <span class="mosaic-badge">M-Matrix</span>
      <h2 style="font-size:16px; margin:10px 0 6px; border:none; padding:0;">跨品牌套餐权益矩阵</h2>
      <p class="mosaic-muted" style="font-size:13px; margin:0;">支持 2–4 家并排对照与仅看差异，套餐级绑定不跨档外推。</p>
    </a>
    <a href="/graph/" class="mosaic-panel" style="display:block; text-decoration:none;">
      <span class="mosaic-badge">M-Graph</span>
      <h2 style="font-size:16px; margin:10px 0 6px; border:none; padding:0;">实体知识关系图谱</h2>
      <p class="mosaic-muted" style="font-size:13px; margin:0;">276 个去重实体与 216 条有源关系，点击连线即可核验资料来源。</p>
    </a>
    <a href="/portfolio/" class="mosaic-panel" style="display:block; text-decoration:none;">
      <span class="mosaic-badge">M-Portfolio</span>
      <h2 style="font-size:16px; margin:10px 0 6px; border:none; padding:0;">网络方案组合预算</h2>
      <p class="mosaic-muted" style="font-size:13px; margin:0;">按月付、年付、一次性分池算账，不重复计费，本地隐私运行。</p>
    </a>
  </div>
</section>

<FeaturedBrand />

<section class="mosaic-panel mosaic-section" aria-labelledby="home-commercial-title">
  <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:14px;">
    <div>
      <h2 id="home-commercial-title" style="margin:0 0 4px; border:none; padding:0;">固定商业精选品牌序列（第 01–15 位）</h2>
      <p class="mosaic-muted" style="margin:0; font-size:13.5px;">按指定商业展示顺序排列，仅作编辑精选导航，不代表实测速度或稳定性客观名次。</p>
    </div>
    <a href="/brands/" class="mosaic-btn">查看全部 34 家档案 →</a>
  </div>
  <BrandDirectory mode="home" />
</section>

<section class="mosaic-grid-2 mosaic-section" aria-label="核心专题枢纽">
  <div class="mosaic-panel">
    <h2 style="margin:0 0 8px; border:none; padding:0; font-size:18px;">多维数据研究与客观榜单</h2>
    <p style="font-size:14px; color:var(--mosaic-muted);">区分原始价格记录、去重在售口径与历史档案，提供真实可复核的消费与技术底座。</p>
    <ul style="font-size:14px; padding-left:18px; margin-bottom:12px;">
      <li><a href="/recommend/">机场综合推荐与场景选购条件指南</a></li>
      <li><a href="/ranking/">多维度分类榜单（月付 / 年付 / 大流量 / 一次性）</a></li>
      <li><a href="/pricing/">231 条原始含价记录与套餐数据库</a></li>
      <li><a href="/pricing/history/">历史价格留档与 4 家归档品牌说明</a></li>
      <li><a href="/compare/">34 品牌并排横向对照工具</a></li>
    </ul>
    <SvgCharts />
  </div>

  <div class="mosaic-panel">
    <h2 style="margin:0 0 8px; border:none; padding:0; font-size:18px;">客户端、证据与扩展知识库</h2>
    <p style="font-size:14px; color:var(--mosaic-muted);">从设备兼容、实测截图局限到 AI 工具、AI 短剧生产流与 48 份免费资源，构建全链路网络参考。</p>
    <ul style="font-size:14px; padding-left:18px;">
      <li><a href="/clients/">28 份代理客户端档案与 6 大平台兼容性查询</a></li>
      <li><a href="/network/">线路与协议百科（IEPL / IPLC / VLESS / 原生IP）</a></li>
      <li><a href="/evidence/">24 份实测与流媒体解锁原始截图证据中心</a></li>
      <li><a href="/diagnostics/">连接超时、订阅失败与 TUN 故障诊断手册</a></li>
      <li><a href="/intel/">跑路预警特征、假冒入口与长期订阅风险情报</a></li>
      <li><a href="/ai/">45 款通用 AI 工具使用条件与地区限制库</a></li>
      <li><a href="/ai/short-drama/">AI 短剧与 AI 漫剧 40 工具与 9 步工作流</a></li>
      <li><a href="/resources/">48 份合法免费资源与开源软件分享中心</a></li>
    </ul>
  </div>
</section>

<section class="mosaic-doc-card">
${renderFaqSection(homeFaq)}
</section>
`
);

// ---------------------------------------------------------------------------
// 2. 34 Individual Brand Deep Reviews: docs/brands/{slug}/index.md
// ---------------------------------------------------------------------------
function renderRawPriceHtmlTable(brand) {
  if (brand.slug === 'guangsuyun') {
    const gsyPlans = plans.filter((p) => p.brandSlug === 'guangsuyun');
    return `
<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>套餐名称</th><th>付款周期</th><th>实付金额</th><th>流量额度与重置</th><th>设备与倍率资料</th><th>折扣及限制口径</th></tr></thead>
<tbody>
${gsyPlans
  .map(
    (p) =>
      `<tr><td><strong>${p.planName}</strong></td><td>${p.billingCycle}</td><td>¥${p.price}</td><td>${p.trafficAmountGb}GB（${p.trafficCycle}）</td><td>${p.deviceLimit}｜${p.multiplier}</td><td>${p.discountNote}；${p.conditions}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>`;
  }
  if (!brand.rawPriceRows || !brand.rawPriceRows.length) {
    return '<p>当前原始档案未记录含价格符号的明细表格行，请以服务商现行结算页面为准。</p>';
  }
  const headers = brand.rawPriceRows[0].headers || ['套餐名称', '周期', '价格', '流量'];
  return `
<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr>${headers.map((h) => `<th>${sanitizeZh(h)}</th>`).join('')}<th>原档行号</th></tr></thead>
<tbody>
${brand.rawPriceRows
  .map((r) => `<tr>${r.cells.map((c) => `<td>${sanitizeZh(c)}</td>`).join('')}<td>L${r.sourceLine}</td></tr>`)
  .join('\n')}
</tbody>
</table>
</div>`;
}

function buildGuangsusyunExtraSections(brand) {
  const gsyShots = evidence.filter((e) => e.brandSlug === 'guangsuyun');
  const peerSlugs = ['twilight', 'xingdaomeng', 'jilianyun', 'roxi'];
  const peers = peerSlugs.map((s) => brands.find((b) => b.slug === s)).filter(Boolean);

  return `
## 二、七档套餐权益结构与三类付款周期拆解

光速云在现行原始档案中共记录 **7 档套餐**，覆盖 5 档月付、1 档年付及 1 档一次性不限时流量。与首页旗舰区固定展示的 4 档代表方案不同，完整品牌页保留全部 7 档并严格隔离各档适用范围，避免将高端定制方案的权益错误外推至入门套餐。

${renderRawPriceHtmlTable(brand)}

### 1. 入门年付「轻量版」与 8.25 元折算口径的消费真相

轻量版标明 **¥99/年、每月 69GB 流量**。将其除以 12 个月后可得约 **¥8.25/月** 的名义月均价，名义全年累计可用额度为 828GB（每月 69GB 重置，不跨月结转）。然而在真实消费结算中，用户需一次性实际支付 ¥99，且不能以 ¥8.25 进行按月扣费；同时光速云专项原始资料明确记载：**轻量版与 147 元永久套餐均不参与折扣**，因此新人优惠码 \`AMM\` 在选购前必须于实际结算页确认是否适用于目标月付档位。

### 2. 「致敬斯诺克 147 永久套餐」的流量边界

该档位实付 **¥147/次**，提供 **247GB 一次性总流量**（原文标注不过期），名义单价约 **¥0.595/GB**。阅读与选购时必须厘清两点边界：第一，247GB 为总流量池，**并非每月重置 247GB**；第二，「不过期」描述流量本身在服务正常运营期内无月度清零期限，不等价于无限流量或对服务商永久运营的法律担保。

### 3. 月付五档阶梯与 680 元「定制套餐」的权益隔离

普通月付梯队包含极速版（¥25/168GB，名义约 ¥0.149/GB）、流光版（¥34/268GB，约 ¥0.127/GB）、量子版（¥68/568GB，约 ¥0.120/GB）与无界版（¥138/900GB，约 ¥0.153/GB）。其中**极速版**专项资料记录全球 IPLC、全节点 1 倍流量、不限设备及单节点最高 2.5Gbps 标称规格（半年 9 折、年付 8 折、两年 75 折、三年 7 折）。而 **¥680/月定制套餐（500GB/月）**属于按需线下沟通的独立部署产品，**独享原生 IP 与独立带宽仅限该定制档位**，严禁将其误读为全部普通月付套餐同样配备独享原生 IP。

## 三、线路架构、节点覆盖与客户端兼容核查

在网络架构方面，品牌原始资料记载光速云采用 **IEPL 专线与企业级内网专线**，部分套餐及定制方案涉及 **IPLC 线路**；区域链路说明中提及香港与新加坡采用 Gomami 三网精品线路、美国采用 DMIT 三网精品线路、台湾与日本采用 NEBURST 三网精品线路。需要指出的是，上述线路信息属于服务商与用户提供资料口径，未经独立物理路由追踪实验验证。

节点地区原始资料共覆盖香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2，以及英国、法国、德国、土耳其、泰国、巴西等地区。原始地区计数反映文档登记时规模，不代表任意时刻的实时在线节点数量。

协议与客户端方面，资料列明支持 **VLESS**（且 2026-08-19 实测截图中亦可见 Shadowsocks 与 AnyTLS 类型节点），并提供**自研客户端**及 **Clash、Shadowrocket 等第三方客户端订阅**。根据本站实体关系治理原则，协议名称相通并不自动等价于全部版本 Clash 或 sing-box 客户端均无条件兼容，用户导入前仍需结合具体套餐订阅格式及客户端内核（如 Mihomo / Xray）核对实际可用性。

## 四、实测截图档案与 2026-10-19 历史文字记录的严格区隔

光速云是本站目前归档实测视觉证据最丰富的品牌之一，共计 **6 份独立图像证据**（含 1 份 2026-08-11 标准批次测速图与 5 份 2026-08-19 专项测试/流媒体解锁截图），同时另有 1 组 2026-10-19 历史文字记录。本站严格执行「截图证据」与「历史文字」双轨隔离治理，不将不同日期、不同运营商、不同线程数的单次测试混排为绝对性能排行。

<EvidencePanel brandSlug="guangsuyun" />

### 2026-08-19 五组专项截图核心观察与限制

从上面展示的 5 张 2026-08-19 用户提供专项测试图可见：
1. **三网 2Gbps 6 线程 Shadowsocks 测速与解锁（长沙电信、广西移动、河北联通）**：62/62 节点均参与测试，不同运营商在晚间/日间呈现明显的延迟与吞吐差异（例如部分欧美节点在特定运营商下速率降至 KB 级或 10–20MB 区间，而日新港节点普遍较高），OpenAI 在香港节点多显示「仅APP(HK)」，Gemini 在部分地区显示「失败」。
2. **珠海联通 9Gbps 单线程 VLESS/AnyTLS 70 节点流媒体与速度**：70 个节点中含 60 个 VLESS 与 10 个 AnyTLS（电信标注节点），基础流媒体与 OpenAI、Steam 货币区域存在节点级差异（例如部分新加坡/台湾节点 YouTube 显示送中 CN，部分节点请求失败）；测速图中如实保留了美国02（平均 1.60KB）的低速异常样本。

### 2026-10-19 非晚高峰历史文字记录（无原始截图）

| 地区 | 延迟 | 下载速度 | 证据状态与限制 |
|---|---:|---:|---|
| 香港 | 22ms | 529Mbps | 用户提供历史文字记录（非晚高峰），无原始截图与完整测试环境 |
| 台湾 | 41ms | 114Mbps | 同上，不可外推为全天或长期承诺 |
| 新加坡 | 46ms | 387Mbps | 同上 |
| 日本 | 57ms | 135Mbps | 同上 |
| 美国 | 143ms | 18Mbps | 同上 |

## 五、光速云与同类重点品牌横向对照研究

在相同研究体系下，我们选取 **暮光加速、星岛梦、极连云、Roxi** 与光速云进行周期、流量、线路与实测档案的客观对照（以下结论仅基于当前资料库记录，不构成综合性能名次）：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>对照品牌</th><th>商业序</th><th>核心研究特点</th><th>线路与协议资料</th><th>证据图数量</th><th>主要差异边界</th></tr></thead>
<tbody>
<tr><td><strong>光速云</strong></td><td>#01</td><td>7档完整阶梯（25元月付/99元年付/147元不限时/680元定制）</td><td>IEPL / IPLC / VLESS / SS / AnyTLS</td><td>${gsyShots.length} 份</td><td>仅定制档含独享原生IP；99元与147元明确不打折</td></tr>
${peers
  .map(
    (p) =>
      `<tr><td><a href="${p.canonicalUrl}"><strong>${p.name}</strong></a></td><td>#${String(p.displayOrder).padStart(2, '0')}</td><td>${p.researchDirection}</td><td>${p.routes.join('/') || '待核'}｜${p.protocols.join('/') || '待核'}</td><td>${p.evidenceIds.length} 份</td><td>${sanitizeZh(p.limitationsSummary || '详见品牌独立评测页')}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>

## 六、购买前核查清单与不宜直接选购的人群

- **适合优先核对光速云的用户**：需要同时在自研客户端与 Clash / Shadowrocket 之间切换；预算在 99 元/年入门或 147 元不限时备用档；或者关注多地区 60+ 节点覆盖的用户。
- **不宜盲目下单的情形**：若您的核心刚需是「普通入门套餐必须附带独享住宅/原生 IP」、「全节点 100% 稳定解锁网页版 Gemini/ChatGPT」、或期望「99 元轻量版可按月 8.25 元随买随停」，请务必在结算前重新核查条款，避免期望偏差。
- **购买前必检 4 步**：1）核对当前注册域名与在售状态；2）确认优惠码 \`AMM\` 是否适用于选定月付档位；3）确认所用客户端版本支持对应订阅格式；4）小周期试错优先于大额多年长约。

## 七、多客户端配置与分场景消费预算深度研究

### 1. 光速云在不同操作系统客户端下的核查清单

光速云在原始品牌资料中记载支持自研客户端以及 Clash、Shadowrocket 等第三方订阅。在实际部署中，不同操作系统用户应当把「软件客户端能力」「网络内核版本」与「套餐订阅权限」拆开核对：

- **Windows 与 macOS 桌面用户**：常见开源图形端包括 [Clash Verge Rev](/clients/windows/)、[FlClash](/clients/windows/)、[v2rayN](/clients/windows/) 与 [Surge Mac](/clients/macos/)。如果采用 Clash YAML 订阅模板，建议提前核对客户端内置 Mihomo 内核是否完整支持光速云当期节点采用的 VLESS 或 Shadowsocks 加密参数；若使用 macOS Apple Silicon 机型，请优先选择官方发布的 arm64 或 Universal 通用构建版。
- **iOS 与 iPadOS 移动用户**：主流工具如 Shadowrocket、Stash、Quantumult X 及 Surge 5 均依赖非中国大陆区 App Store 账户付费购买或订阅管理。在导入光速云订阅前，需先确保本地商店账户合法授权且系统版本满足对应客户端最低要求。
- **Android 与 OpenWrt 软路由用户**：安卓端建议优先从官方 GitHub Releases 核对 SHA-256 后安装 v2rayNG、FlClash 或 Clash Meta for Android；OpenWrt 环境下（OpenClash / Nikki / PassWall2）需额外核实路由器可用闪存空间、firewall4 与 nftables 兼容状态。

### 2. 多周期消费情景下的光速云实际预算推演

为了避免被「折合月价」或「不过期」字面表述误导，以下基于光速云已记录的 7 档价格，按 3 类典型消费周期做出透明财务口径拆解（均不计入未核实折扣）：

1. **低频备份情景（每年约消耗 100GB–200GB）**：若选用「致敬斯诺克 147 永久套餐」（¥147 一次性 247GB），不设月度重置限制，按每年消耗 120GB 估算约可覆盖两年，折合名义流量单价约 ¥0.595/GB；相比之下，「轻量版」（¥99/年、每月 69GB 重置）适合每月稳定低用量（10GB–60GB）的常规用户，全年连续使用折合名义单价仅 ¥0.120/GB，但无法把闲置月份的 69GB 累计结转至下月。
2. **常规主力情景（每月 120GB–250GB）**：极速版（¥25/月、168GB）与流光版（¥34/月、268GB）连续月付 12 个月总支出分别为 ¥300 与 ¥408；专项资料记载极速版提供半年 9 折、年付 8 折、两年 75 折、三年 7 折周期阶梯，若按年付 8 折理论口径推算约为 ¥240/年，但具体是否与新人优惠码 \`AMM\` 叠加必须在下单结账页最终确认。
3. **高流量与特定团队情景（每月 500GB 以上）**：量子版（¥68/月、568GB，名义约 ¥0.120/GB）是目前月付梯队中单位名义流量成本最低的一档；无界版（¥138/月、900GB）适合连续高频高流量传输；而 ¥680/月的定制套餐（500GB）定位并非普通追求性价比的大流量用户，而是明确需要独享原生 IP 与独立带宽隔离的专项业务场景。

### 3. 2026 年实测证据与公开地理区域分布补充研判

结合本页上方嵌入的 6 份图像证据（2026-08-11 标准测速批次 + 2026-08-19 电信/移动/联通三网与珠海联通单线程 70 节点检测）可以看到：香港（20 个节点资料）与新加坡（10 个节点资料）在三网测试中均呈现出相对较低的 TLS RTT 与较高的局部吞吐，但美国、德国、泰国等远端或边缘节点在特定运营商或单线程环境下会出现显著的延迟升高与速率下降（如美国02 节点单线程测出 1.60KB 样本）。与此同时，香港节点在 OpenAI 检测中普遍表现为「仅APP(HK)」而网页端受限、Gemini 多项失败，这再次印证了本站的核心结论：**购买前必须区分节点地区分布表与全平台无差别解锁能力**，任何跨区 AI 办公或流媒体任务都应结合具体节点检测反馈与平台自身账号资格共同判断。

如需进一步将光速云与暮光加速、星岛梦、极连云或 Roxi 在 10 项权益维度上逐行比对差异，或测算光速云轻量版搭配其他一次性套餐的年度现金流，可直接使用本站的 [跨品牌权益矩阵](/matrix/) 与 [套餐组合预算台](/portfolio/)。
`;
}

for (const b of brands) {
  const brandEv = evidence.filter((e) => e.brandSlug === b.slug);
  const ent = entitlements.find((e) => e.slug === b.slug);
  const dimRows = ent
    ? Object.entries(ent.dimensions)
        .map(([k, v]) => {
          const labelMap = {
            paymentCycles: '付款周期结构',
            trafficResetRule: '流量周期与重置规则',
            deviceLimit: '设备与同时在线条件',
            dedicatedIp: '独享 IP 边界（套餐级）',
            routeArchitecture: '线路架构资料',
            protocolSupport: '协议资料',
            thirdPartyClients: '第三方客户端与订阅',
            aiAndStreaming: 'AI 与流媒体条件',
            speedEvidence: '实测与历史证据状态',
            refundAndRenewal: '退款与续费资料'
          };
          return `<tr><td><strong>${labelMap[k] || k}</strong></td><td>${sanitizeZh(v.value)}</td><td><span class="mosaic-badge">${v.status}</span></td><td>${sanitizeZh(v.scope)}</td></tr>`;
        })
        .join('\n')
    : '';

  const relatedPeerLinks = brands
    .filter((x) => x.slug !== b.slug && (x.isCommercialRecommended || x.evidenceIds.length > 0))
    .slice(0, 4)
    .map((x) => `- [${x.name}（#${String(x.displayOrder).padStart(2, '0')}｜${x.researchDirection}）](${x.canonicalUrl})`)
    .join('\n');

  const body = `
# ${b.h1 || `${b.name} 品牌档案与深度评测`}

<div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
  <span class="mosaic-badge ${b.displayOrder === 1 ? 'mosaic-badge-amber' : ''}">展示序 #${String(b.displayOrder).padStart(2, '0')} · ${b.tierLabelZh}</span>
  <span class="mosaic-badge">评测等级：${b.editorialLevel}级</span>
  <span class="mosaic-badge">资料核对：${b.updatedAt}</span>
</div>

${renderAffiliateBlock(b)}

## 一、核心结论与档案摘要（Answer-First）

${b.answerFirst.map((p) => sanitizeZh(p)).join('\n\n')}

${
  b.isHistorical
    ? `<div class="mosaic-panel" style="border-left: 3px solid #D48754; margin: 14px 0;">
<strong>历史档案提示：</strong>${b.name} 在本资料库中归类为<strong>历史归档品牌</strong>，其历史价格与运营状态尚未通过近期独立在售复核，因此<strong>不纳入现行在售套餐排行榜</strong>，仅保留原始历史记录供追溯查证。
</div>`
    : ''
}

${
  b.slug === 'guangsuyun'
    ? buildGuangsusyunExtraSections(b)
    : `
## 二、原始套餐价格记录与计费口径

以下完整保留来自资料库的 ${b.name} 原始价格表格记录（共 ${b.rawPriceRows.length} 条），并明确区分月付、年付折算与一次性总流量口径。

${renderRawPriceHtmlTable(b)}

${b.priceNoteBullets.length ? '### 价格口径拆解要点\n\n' + b.priceNoteBullets.map((x) => `- ${sanitizeZh(x)}`).join('\n') : ''}

## 三、跨维度服务权益与实体关系核查

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>权益维度</th><th>当前资料记录</th><th>证据状态</th><th>适用条件与限制边界</th></tr></thead>
<tbody>
${dimRows}
</tbody>
</table>
</div>

### 重点研究视角与局限提醒

- **核心研究主轴：** ${sanitizeZh(b.thesis || b.researchDirection)}
- **主要观察对象：** ${sanitizeZh(b.targetAudience || '关注该品牌价格结构与协议兼容条件的用户')}
- **必须核对的边界：** ${sanitizeZh(b.cautionAudience || b.limitationsSummary || '购买前请核实在售状态、退款条款与客户端兼容性')}

## 四、实测截图与历史性能证据

${
  brandEv.length
    ? `<p>${b.name} 当前已归档 <strong>${brandEv.length} 份</strong> 实测截图。所有截图均保留原始时间、后端环境与局部低速/失败样本，仅证明该时间点快照，不作为长期稳定性保证。</p>\n\n<EvidencePanel brandSlug="${b.slug}" />`
    : `<p>截至 ${b.updatedAt}，本站尚未收录 ${b.name} 的标准化 PNG/JPG 原始实测截图。${b.performanceNote ? '原档案中存在以下文字性性能记载：' + sanitizeZh(b.performanceNote) : '未执行独立实测的项目统一标为「未测试」，绝不将未知状态冒充为失败或通过。'}</p>`
}
`
}

## 关联研究与横向导航

${relatedPeerLinks}
- [打开跨品牌权益对照矩阵（M-Matrix）](/matrix/)
- [前往套餐组合与预算工作台（M-Portfolio）](/portfolio/)
- [在知识图谱中查看 ${b.name} 实体关系（M-Graph）](/graph/)

${renderFaqSection(b.qa.map((q) => ({ q: q.question, a: sanitizeZh(q.answer) })))}
`;

  writePage(
    `brands/${b.slug}/index.md`,
    {
      title: b.seoTitle || `${b.name}机场评测与套餐价格`,
      description: b.metaDescription || `${b.name}品牌资料、套餐价格、权益边界与常见问题研究。`,
      h1: b.h1 || `${b.name} 品牌档案与深度评测`,
      shortTitle: b.name,
      schemaType: 'Article',
      ogType: 'article',
      categoryBadge: `${b.tierLabelZh} · 品牌档案`,
      datePublished: '2026-12-14',
      dateModified: b.updatedAt,
      faq: b.qa.map((q) => ({ q: q.question, a: sanitizeZh(q.answer) }))
    },
    body
  );
}

// ---------------------------------------------------------------------------
// 3. Brand Directory, Recommend, Ranking, Pricing, History, Compare, Offers
// ---------------------------------------------------------------------------
writePage(
  'brands/index.md',
  {
    title: '品牌联盟库｜34家机场品牌完整档案与商业精选索引',
    description: '完整收录34家机场品牌档案（15家固定商业推荐序+19家普通收录），支持按协议、线路与层级筛选而不改变商业顺序。',
    h1: '机场品牌联盟库（M-Alliance）：34 家品牌档案与商业索引',
    shortTitle: '品牌联盟库',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Alliance 品牌中心'
  },
  `
# 机场品牌联盟库（M-Alliance）：34 家品牌档案与商业索引

**核心声明：**「品牌联盟库」为机场盟对网络服务资料的结构化编辑收录栏目，共登记 **${brands.length} 家**机场品牌，其中第 01–15 位为固定商业精选顺序，第 16–34 位为普通收录档案（含 4 家历史归档品牌）。收录与同页展示绝不意味着品牌之间存在真实商业联盟、共同运营或共享物理网络。

<BrandDirectory mode="full" />

## 全品牌原始档案静态摘要表

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>展示序</th><th>品牌</th><th>层级归类</th><th>协议资料</th><th>线路资料</th><th>实测图</th><th>核心研究方向</th></tr></thead>
<tbody>
${brands
  .map(
    (b) =>
      `<tr><td>#${String(b.displayOrder).padStart(2, '0')}</td><td><a href="${b.canonicalUrl}"><strong>${b.name}</strong></a></td><td>${b.tierLabelZh}</td><td>${b.protocols.join(' / ') || '资料不足'}</td><td>${b.routes.join(' / ') || '资料不足'}</td><td>${b.evidenceIds.length ? `${b.evidenceIds.length} 份` : '未测试'}</td><td>${b.researchDirection}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>
`
);

writePage(
  'recommend/index.md',
  {
    title: '机场推荐指南｜商业精选与多场景选购条件研究',
    description: '基于34家品牌资料与231条套餐原录的中文机场推荐指南，区分固定商业精选顺序与客观选型条件。',
    h1: '中文机场推荐指南：固定商业精选与自主消费核查条件',
    shortTitle: '机场推荐',
    schemaType: 'CollectionPage',
    categoryBadge: '消费研究与推荐',
    faq: [
      {
        q: '商业精选顺序是否代表机场速度最快或最稳定？',
        a: '不代表。第 01 至 15 位的展示顺序是本站固定的商业编辑精选排序，而网络性能、AI/流媒体可用性与稳定性需分别依据实测快照、协议条件与实时测试环境独立核验。'
      },
      {
        q: '低预算用户选年付套餐还是月付套餐更稳妥？',
        a: '低价年付虽然折算月均成本较低，但需要一次性预付整年费用并承担服务变更风险；初次接触陌生品牌时，小金额月付或一次性按量档位通常更容易控制试错成本。'
      }
    ]
  },
  `
# 中文机场推荐指南：固定商业精选与自主消费核查条件

**核心原则：** 本站坚持「商业推广展示」与「客观事实研究」严格分离。第一主推品牌为 **光速云**（含 25元/月、99元/年、147元一次性及定制等完整七档套餐）；其余重点品牌按照固定商业顺序展示，同时提供完整的多维选购条件供您自主判断。

<FeaturedBrand />

## 不同使用需求的选型核查方向

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>使用场景需求</th><th>重点关注指标</th><th>需规避的常见误区</th><th>建议研究入口</th></tr></thead>
<tbody>
<tr><td>轻量备份与低月耗</td><td>一次性不限时流量池、低门槛年付实付总额</td><td>把 99元/年误认为可按月 8.25元购买；把 247GB 一次性误认为每月重置</td><td><a href="/portfolio/one-time/">一次性流量研究</a></td></tr>
<tr><td>桌面/移动端第三方客户端</td><td>是否开放 Clash / Shadowrocket / sing-box 订阅</td><td>以为协议名称相同就必然支持全部第三方客户端</td><td><a href="/matrix/clients/">客户端兼容矩阵</a></td></tr>
<tr><td>AI 办公与流媒体核查</td><td>具体节点 IP 属性、平台账号区域风控与实测截图</td><td>仅凭「支持 ChatGPT/Netflix」宣传字样就认为全节点解锁</td><td><a href="/evidence/">实测与解锁证据中心</a></td></tr>
<tr><td>多设备与家庭共享</td><td>同时在线设备数、审计/并发限制与流量倍率</td><td>把「不限设备」误解为「不限带宽」或「无限流量」</td><td><a href="/matrix/devices/">设备与在线条件矩阵</a></td></tr>
</tbody>
</table>
</div>

${renderFaqSection([
  {
    q: '商业精选顺序是否代表机场速度最快或最稳定？',
    a: '不代表。第 01 至 15 位的展示顺序是本站固定的商业编辑精选排序，而网络性能、AI/流媒体可用性与稳定性需分别依据实测快照、协议条件与实时测试环境独立核验。'
  },
  {
    q: '低预算用户选年付套餐还是月付套餐更稳妥？',
    a: '低价年付虽然折算月均成本较低，但需要一次性预付整年费用并承担服务变更风险；初次接触陌生品牌时，小金额月付或一次性按量档位通常更容易控制试错成本。'
  }
])}
`
);

// Objective Ranking Page
const monthlySorted = plans
  .filter((p) => p.billingCategory === 'monthly' && p.price !== null && !p.saleStatus.includes('历史档案'))
  .sort((a, b) => a.price - b.price)
  .slice(0, 20);
const annualSorted = plans
  .filter((p) => p.billingCategory === 'annual' && p.price !== null && !p.saleStatus.includes('历史档案'))
  .sort((a, b) => a.price - b.price)
  .slice(0, 20);
const oneTimeSorted = plans
  .filter((p) => p.isOneTime && p.price !== null && !p.saleStatus.includes('历史档案'))
  .sort((a, b) => a.price - b.price);

writePage(
  'ranking/index.md',
  {
    title: '机场排行榜｜分周期价格榜、大流量榜与客观指标说明',
    description: '基于公开数值口径的机场分类排行榜：区分月付实付、年付实付、一次性总流量与历史归档，不依据商业佣金改变指标名次。',
    h1: '机场分类排行榜：公开指标口径与多周期客观对照',
    shortTitle: '分类排行榜',
    schemaType: 'CollectionPage',
    categoryBadge: '客观指标榜单'
  },
  `
# 机场分类排行榜：公开指标口径与多周期客观对照

**榜单治理准则：** 本站拒绝制作无公开测试条件的「全网综合速度第一」「绝对安全性排行榜」。下列榜单仅围绕 **资料已记载的价格、周期与流量数值** 进行同口径排序；**4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点）已明确剔除出在售榜**；同数值记录作并列处理，绝不因商业合作关系改动排序。

## 1. 月付套餐实付门槛排行（非历史档案）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>套餐名称</th><th>月付实付（CNY）</th><th>标称月度流量</th><th>名义每 GB 单价参考</th></tr></thead>
<tbody>
${monthlySorted
  .map(
    (p, idx) =>
      `<tr><td>${idx + 1}</td><td><a href="/brands/${p.brandSlug}/">${p.brandName}</a></td><td>${p.planName}</td><td>¥${p.price}</td><td>${p.trafficAmountGb !== null ? `${p.trafficAmountGb}GB` : '待核'}</td><td>${p.trafficAmountGb ? `¥${(p.price / p.trafficAmountGb).toFixed(3)}/GB` : '—'}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>

## 2. 年付套餐实付金额排行（按实际一次年付总额）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>套餐名称</th><th>年付实付（CNY）</th><th>折合月均</th><th>标称流量与周期</th></tr></thead>
<tbody>
${annualSorted
  .map(
    (p, idx) =>
      `<tr><td>${idx + 1}</td><td><a href="/brands/${p.brandSlug}/">${p.brandName}</a></td><td>${p.planName}</td><td>¥${p.price}</td><td>${p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent}/月` : '待核'}</td><td>${p.trafficAmountGb !== null ? `${p.trafficAmountGb}GB` : '待核'}（${p.trafficCycle}）</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>

## 3. 一次性 / 不限时套餐排行（按总流量额度独立核算）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>套餐名称</th><th>一次性实付（CNY）</th><th>总流量池</th><th>名义总量单价</th></tr></thead>
<tbody>
${oneTimeSorted
  .map(
    (p, idx) =>
      `<tr><td>${idx + 1}</td><td><a href="/brands/${p.brandSlug}/">${p.brandName}</a></td><td>${p.planName}</td><td>¥${p.price}</td><td>${p.trafficAmountGb !== null ? `${p.trafficAmountGb}GB` : '待核'}</td><td>${p.trafficAmountGb ? `¥${(p.price / p.trafficAmountGb).toFixed(3)}/GB` : '—'}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>
`
);

writePage(
  'pricing/index.md',
  {
    title: '套餐价格数据库｜231条原始价格记录全量归档',
    description: '完整收录34家机场品牌231条原始含价格符号套餐记录，严格区分为现行参考与历史档案，支持计算名义流量单价。',
    h1: '全站套餐价格数据库：231 条原始记录与口径治理',
    shortTitle: '套餐价格库',
    schemaType: 'Dataset',
    categoryBadge: '价格数据库'
  },
  `
# 全站套餐价格数据库：231 条原始记录与口径治理

本页完整归档资料库中的 **${plans.length} 条** 原始套餐价格记录。为避免误导消费决策，表格同时标注**付款周期**、**流量重置规则**（区分每月重置、全年总流量与一次性总量）以及**档案核验状态**。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>品牌</th><th>套餐名称</th><th>周期</th><th>价格</th><th>流量与周期</th><th>状态口径</th></tr></thead>
<tbody>
${plans
  .slice(0, 120)
  .map(
    (p) =>
      `<tr><td><a href="/brands/${p.brandSlug}/">${p.brandName}</a></td><td>${p.planName}</td><td>${p.billingCycle}</td><td>${p.price !== null ? `¥${p.price}` : '待核'}</td><td>${p.trafficAmountGb !== null ? `${p.trafficAmountGb}GB` : '待核'}（${p.trafficCycle}）</td><td>${p.saleStatus}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>

<p class="mosaic-muted">注：为保证页面流畅可读，上表展示前 120 条核心记录；其余记录（第 121–${plans.length} 条）均可进入各品牌独立档案页与 <a href="/pricing/history/">历史价格档案页</a> 查看完整原文表。</p>
`
);

writePage(
  'pricing/history/index.md',
  {
    title: '机场历史价格与归档记录｜历史套餐留档说明',
    description: '收录宇宙云、灵动云、浪网、边缘节点等历史归档价格与旧版摘要记录，不把无双时间点的记录虚构为涨跌曲线。',
    h1: '历史价格档案：归档品牌与版本留档治理',
    shortTitle: '历史价格档案',
    schemaType: 'Dataset',
    categoryBadge: '历史价格与冲突治理'
  },
  `
# 历史价格档案：归档品牌与版本留档治理

**口径说明：** 只有在存在两个及以上**真实可比时间点**时，本站才会计算价格变化幅度。当前阶段各品牌主干数据为 2026 年归档切片，因此**不生成虚构历史折线图**。以下专门列出 4 家在原始清单中标为「历史档案、现行状态未确认」的品牌记录供查证：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>归档品牌</th><th>套餐名称</th><th>历史标价</th><th>历史流量口径</th><th>归档原因</th></tr></thead>
<tbody>
${plans
  .filter((p) => p.saleStatus.includes('历史档案'))
  .map(
    (p) =>
      `<tr><td><a href="/brands/${p.brandSlug}/">${p.brandName}</a></td><td>${p.planName}</td><td>${p.price !== null ? `¥${p.price}` : '缺失'}</td><td>${p.trafficAmountGb !== null ? `${p.trafficAmountGb}GB` : '原始缺失'}（${p.trafficCycle}）</td><td>${p.saleStatus}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>
`
);

writePage(
  'compare/index.md',
  {
    title: '品牌横向比较工具｜34家机场双品牌并排对照',
    description: '在线并排对比任意两家机场品牌的套餐门槛、流量周期、线路资料、协议与实测证据状态，不依据佣金评分。',
    h1: '机场品牌横向对比工作台：多维度并排核查',
    shortTitle: '品牌横向比较',
    schemaType: 'WebApplication',
    categoryBadge: '横向对比工具'
  },
  `
# 机场品牌横向对比工作台：多维度并排核查

从下拉菜单中任选两家收录品牌，即可在统一数据口径下并排对照其研究定位、已记录套餐数、月付/年付最低原录、线路与协议资料以及实测图片覆盖情况。

<BrandCompare />

如需同时对比 3 至 4 家品牌的 10 项细节权益并高亮差异，请使用 [跨品牌套餐权益矩阵（M-Matrix）](/matrix/)。
`
);

writePage(
  'offers/index.md',
  {
    title: '机场优惠码与注册入口汇总｜商业披露与合规核对',
    description: '汇总全站保留的原始优惠码与推广/候选注册入口，完整保留大小写与代码参数，明确披露联盟佣金关系。',
    h1: '优惠码与官方/推广入口登记台账',
    shortTitle: '优惠与注册入口',
    schemaType: 'CollectionPage',
    categoryBadge: '商业披露与入口'
  },
  `
# 优惠码与官方/推广入口登记台账

本页集中展示品牌资料中记录的原始注册入口与候选优惠码。本站完整保留原 URL 路径、Hash 参数与大小写格式；所有推广链接统一使用 <code>rel="nofollow sponsored noopener"</code> 属性并披露佣金关系。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>商业序</th><th>品牌</th><th>记录优惠码</th><th>入口核对状态</th><th>登记链接</th></tr></thead>
<tbody>
${brands
  .filter((b) => b.primaryAffiliateUrl || b.coupon)
  .map(
    (b) =>
      `<tr><td>#${String(b.displayOrder).padStart(2, '0')}</td><td><a href="/brands/${b.slug}/">${b.name}</a></td><td>${b.coupon ? `<code>${b.coupon}</code>` : '无记录'}</td><td>${b.affiliateStatus}</td><td>${b.primaryAffiliateUrl ? `<a href="${b.primaryAffiliateUrl}" target="_blank" rel="nofollow sponsored noopener">前往登记入口</a>` : '暂无直链'}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>
`
);

// ---------------------------------------------------------------------------
// 4. M-Matrix, M-Graph, M-Portfolio & Sub-pages
// ---------------------------------------------------------------------------
writePage(
  'matrix/index.md',
  {
    title: '跨品牌套餐权益矩阵（M-Matrix）｜10大维度服务条件对照',
    description: '机场盟第二核心工程 M-Matrix：自主选择2-4家品牌横向对比付款周期、流量重置、设备限制、独享IP、客户端与实测状态。',
    h1: 'M-Matrix 跨品牌套餐权益对照矩阵',
    shortTitle: '权益矩阵',
    schemaType: 'WebApplication',
    categoryBadge: 'M-Matrix 核心工程'
  },
  `
# M-Matrix 跨品牌套餐权益对照矩阵

**矩阵治理规则：** 所有服务权益严格绑定至具体品牌与具体套餐档位；未知字段统一显示为「资料不足」，未做独立测试统一显示为「未测试」，绝不将未知误标为不支持或失败，亦不根据推广佣金自动计算所谓的「最佳品牌」。

<EntitlementMatrix />

## 分维度专题矩阵入口

- [套餐付款周期与流量重置规则专题](/matrix/plans/)
- [多设备权益与同时在线限制专题](/matrix/devices/)
- [第三方客户端与订阅格式兼容专题](/matrix/clients/)
- [线路架构（IEPL/IPLC/BGP）与协议资料专题](/matrix/routes/)
`
);

for (const sub of [
  {
    slug: 'plans',
    title: '套餐周期与流量重置规则对照',
    desc: '解析月付、年付、半年付、季付及一次性永久流量的重置机制、跨月结转与全年总流量口径区别。',
    dimKey: 'trafficResetRule'
  },
  {
    slug: 'devices',
    title: '设备数量限制与同时在线条件对照',
    desc: '梳理各品牌档案关于多设备、不限客户端与独立带宽的口径差异，辨析不限设备与无限流量的区别。',
    dimKey: 'deviceLimit'
  },
  {
    slug: 'clients',
    title: '第三方客户端与订阅格式兼容专题',
    desc: '区分自研专属客户端与通用 Clash/Shadowrocket 订阅开放范围，重点提示快狸等限定套餐权限。',
    dimKey: 'thirdPartyClients'
  },
  {
    slug: 'routes',
    title: '线路架构与协议资料对照矩阵',
    desc: '对比各品牌档案记录的 IEPL、IPLC、BGP、VLESS、Trojan 与 Shadowsocks 情况并说明物理线路独立性。',
    dimKey: 'routeArchitecture'
  }
]) {
  writePage(
    `matrix/${sub.slug}/index.md`,
    {
      title: sub.title,
      description: sub.desc,
      h1: `${sub.title}（M-Matrix 专项）`,
      shortTitle: sub.title,
      schemaType: 'CollectionPage',
      categoryBadge: 'M-Matrix 专项'
    },
    `
# ${sub.title}

${sub.desc}

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>资料记录详情</th><th>状态口径</th><th>适用范围与限制</th></tr></thead>
<tbody>
${entitlements
  .map(
    (e) =>
      `<tr><td>#${String(e.displayOrder).padStart(2, '0')}</td><td><a href="/brands/${e.slug}/">${e.name}</a></td><td>${sanitizeZh(e.dimensions[sub.dimKey].value)}</td><td><span class="mosaic-badge">${e.dimensions[sub.dimKey].status}</span></td><td>${sanitizeZh(e.dimensions[sub.dimKey].scope)}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>
`
  );
}

writePage(
  'graph/index.md',
  {
    title: '网络实体知识关系图谱（M-Graph）｜可追溯实体连接探索',
    description: '机场盟第一核心工程 M-Graph：由 276 个去重实体与 216 条有源关系驱动的交互式知识图谱，支持点击连线核验资料来源与限制。',
    h1: 'M-Graph 网络实体知识关系图谱',
    shortTitle: '实体关系图谱',
    schemaType: 'WebApplication',
    categoryBadge: 'M-Graph 第一核心工程'
  },
  `
# M-Graph 网络实体知识关系图谱

**图谱原则：** 本图谱完全由结构化实体（${entities.length} 个）与有源关系边（${relations.length} 条）驱动，覆盖机场品牌、套餐、客户端、内核、协议、平台、线路、AI 工具、免费资源与原始截图证据。每一条连线均绑定明确的资料来源（<code>sourceId</code>）与适用限制；未核实或无依据的猜想关系不会生成连接线。

<EntityGraph />

## 核心静态实体关系清单（无 JavaScript 环境完整可读）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>关系 ID</th><th>起点实体</th><th>关系类型</th><th>终点实体</th><th>核验状态</th><th>适用条件与限制</th></tr></thead>
<tbody>
${relations
  .slice(0, 80)
  .map((r) => {
    const fn = entities.find((e) => e.entityId === r.fromEntityId)?.name || r.fromEntityId;
    const tn = entities.find((e) => e.entityId === r.toEntityId)?.name || r.toEntityId;
    return `<tr><td><code>${r.relationId}</code></td><td>${fn}</td><td>${r.relationType}</td><td>${tn}</td><td>${r.verificationStatus}</td><td>${sanitizeZh(r.conditions)}</td></tr>`;
  })
  .join('\n')}
</tbody>
</table>
</div>
`
);

writePage(
  'portfolio/index.md',
  {
    title: '网络方案组合与透明预算研究（M-Portfolio）',
    description: '机场盟第三核心工程 M-Portfolio：支持单/多套餐及自定义套餐预算核算，严格分离货币与独立流量池，本地运行不上传个人记录。',
    h1: 'M-Portfolio 网络方案组合与透明预算工作台',
    shortTitle: '方案组合预算',
    schemaType: 'WebApplication',
    categoryBadge: 'M-Portfolio 核心工程'
  },
  `
# M-Portfolio 网络方案组合与透明预算工作台

**工作台定位：** 帮助用户透明核算一个或多个网络订阅方案的实际初始付款、月度持续支出、年度总预算与一次性单 GB 成本。本站绝不强制购买多套服务，亦不虚构多品牌组合必然形成物理网络冗余。

<PortfolioBuilder />

## 消费方案专题研究

- [单机场月付与年付的年度消费预算研究](/portfolio/annual-budget/)
- [一次性不限时流量与备用网络成本研究](/portfolio/one-time/)
`
);

writePage(
  'portfolio/annual-budget/index.md',
  {
    title: '年度消费预算研究｜月付、年付折算与预付风险比较',
    description: '以光速云等真实套餐为例，拆解月付×12与年付一次性实付的现金流区别及适用前提。',
    h1: '机场年度消费预算研究：月付连续续费与年付预付对照',
    shortTitle: '年度预算研究',
    schemaType: 'Article',
    categoryBadge: 'M-Portfolio 专题'
  },
  `
# 机场年度消费预算研究：月付连续续费与年付预付对照

**直接回答（Answer-First）：** 在连续使用 12 个月且价格不变的前提下，年付套餐通常具备更低的折合月均支出（例如光速云轻量版 ¥99/年折合 ¥8.25/月），但要求购买时一次性支付全部费用；月付方案初始支出低且随时可停，但全年累计实付往往显著高于年付。

## 核心计算口径与假设边界

1. **月付年度预算公式**：<code>月付金额 × 12</code>（严格建立在「连续 12 个月续费且品牌未涨价、未停运」的假设上）。
2. **年付折合月价公式**：<code>实际年付总金额 ÷ 12</code>（仅作横向参考，实际结算为一笔 ¥99 或对应年付额，不得同时把预付款与折算月价重复相加）。
3. **跨周期对比示例**：光速云轻量版（¥99/年、69GB/月）与极速版（¥25/月、168GB/月，若按原价月付 12 个月为 ¥300/年）之间相差 ¥201，但两者月度可用流量与线路档位并不同等。

建议通过 [方案组合与预算工作台](/portfolio/) 输入您的真实月度消耗量进行试算。
`
);

writePage(
  'portfolio/one-time/index.md',
  {
    title: '一次性不限时流量成本研究｜备用网络购买条件分析',
    description: '拆解147元/247GB等一次性套餐的单位GB成本、适用周期以及「不过期」与「永久运营」的边界。',
    h1: '一次性流量套餐与备用网络消费成本研究',
    shortTitle: '一次性流量研究',
    schemaType: 'Article',
    categoryBadge: 'M-Portfolio 专题'
  },
  `
# 一次性流量套餐与备用网络消费成本研究

**直接回答（Answer-First）：** 一次性流量成本应按 <code>实际付款金额 ÷ 标称总流量</code> 计算。以光速云「致敬斯诺克 147 永久套餐」（¥147 / 247GB 总流量）为例，名义单价约为 **¥0.595/GB**；若每月低频备用仅消耗 10GB，理论可使用约 24 个月（折合名义月成本约 ¥5.95/月），但前提是服务在相应期限内保持正常运营。

## 选购一次性套餐前必检 3 项

1. **区分总量与月度重置**：一次性 247GB 是总量池，用完即止，不每月补充。
2. **核查第三方订阅限制**：例如部分品牌（如快狸）的资料明确提示第三方订阅支持仅限一次性套餐。
3. **不神话备用冗余**：再低价的备用套餐，若未在客户端提前更新测试或与主用品牌底层入口重叠，仍可能在关键时刻不可用。
`
);

// ---------------------------------------------------------------------------
// 5. M-Connect Clients (Main + 6 Platforms)
// ---------------------------------------------------------------------------
writePage(
  'clients/index.md',
  {
    title: '代理客户端中心（M-Connect）｜28份软件档案与6平台兼容指南',
    description: '完整收录Windows、macOS、Android、iOS、Linux及OpenWrt共28份代理客户端档案，明确区分GUI软件、网络内核、协议与机场订阅格式。',
    h1: 'M-Connect 代理客户端中心：28 份跨平台软件档案与兼容查询',
    shortTitle: '客户端中心',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Connect 客户端库'
  },
  `
# M-Connect 代理客户端中心：28 份跨平台软件档案与兼容查询

**实体治理声明：** 客户端软件是运行在您本地设备上的配置与连接工具，与机场节点订阅服务属于两类完全独立的实体。软件免费开源或付费授权均**不包含节点流量**；同理，两个客户端使用相同协议名称也**不自动保证**与某家机场订阅格式兼容。本站仅链接至官方仓库或应用商店线索，绝不提供任何破解版或第三方来历不明的安装包。

<CompatibilityMatrix />

## 六大操作系统平台入口

<div class="mosaic-grid-3">
  <a href="/clients/windows/" class="mosaic-panel" style="display:block;"><strong>Windows 客户端</strong><br/><span class="mosaic-muted" style="font-size:13px;">Clash Verge Rev、v2rayN、FlClash 等</span></a>
  <a href="/clients/macos/" class="mosaic-panel" style="display:block;"><strong>macOS 客户端</strong><br/><span class="mosaic-muted" style="font-size:13px;">Surge Mac、sing-box、Clash Verge Rev 等</span></a>
  <a href="/clients/android/" class="mosaic-panel" style="display:block;"><strong>Android 客户端</strong><br/><span class="mosaic-muted" style="font-size:13px;">v2rayNG、NekoBox、Clash Meta 等</span></a>
  <a href="/clients/ios/" class="mosaic-panel" style="display:block;"><strong>iOS / iPadOS 客户端</strong><br/><span class="mosaic-muted" style="font-size:13px;">Shadowrocket、Stash、Quantumult X、Surge 5</span></a>
  <a href="/clients/linux/" class="mosaic-panel" style="display:block;"><strong>Linux 客户端</strong><br/><span class="mosaic-muted" style="font-size:13px;">v2rayA、sing-box Desktop、AppImage</span></a>
  <a href="/clients/openwrt/" class="mosaic-panel" style="display:block;"><strong>OpenWrt 软路由</strong><br/><span class="mosaic-muted" style="font-size:13px;">OpenClash、PassWall2、Nikki、HomeProxy</span></a>
</div>
`
);

const platformMeta = [
  { slug: 'windows', match: 'Windows', title: 'Windows 代理客户端大全与配置核查' },
  { slug: 'macos', match: 'macOS', title: 'macOS 代理客户端大全（Apple Silicon 与 Intel）' },
  { slug: 'android', match: 'Android', title: 'Android 安卓代理客户端与 APK 架构指南' },
  { slug: 'ios', match: 'iOS/iPadOS', title: 'iOS / iPadOS 苹果代理客户端与商店条件' },
  { slug: 'linux', match: 'Linux', title: 'Linux 桌面与网关代理客户端大全' },
  { slug: 'openwrt', match: 'OpenWrt', title: 'OpenWrt 软路由插件与内核指南' }
];

for (const pm of platformMeta) {
  const list = clients.filter((c) => c.platforms.includes(pm.match));
  const platformQa = list.flatMap((c) => c.qa).slice(0, 6);
  writePage(
    `clients/${pm.slug}/index.md`,
    {
      title: pm.title,
      description: `收录适用于 ${pm.match} 平台的 ${list.length} 款代理客户端档案、官方项目入口、核心差异与订阅兼容边界。`,
      h1: pm.title,
      shortTitle: `${pm.match} 客户端`,
      schemaType: 'CollectionPage',
      categoryBadge: `${pm.match} 平台专题`,
      faq: platformQa.map((q) => ({ q: q.question, a: sanitizeZh(q.answer) }))
    },
    `
# ${pm.title}

本页汇总适用 **${pm.match}** 环境的 **${list.length} 份** 客户端档案。安装前请核实设备 CPU 架构（如 x86_64 / arm64）、系统版本及官方发布签名。

${list
  .map(
    (c) => `
## ${c.name}

- **官方项目/商店入口：** ${c.officialUrls.length ? c.officialUrls.map((u) => `[官方入口](${u})`).join(' ｜ ') : '见档案说明'}
- **研究焦点：** ${sanitizeZh(c.architecture)}
- **支持平台：** ${sanitizeZh(c.platformsRaw)}
- **功能核对：** ${sanitizeZh(c.answerFirst)}
`
  )
  .join('\n')}

${renderFaqSection(platformQa.map((q) => ({ q: q.question, a: sanitizeZh(q.answer) })))}
`
  );
}

// ---------------------------------------------------------------------------
// 6. M-Knowledge, M-Evidence, Benchmark, Scenarios, Guides, Diagnostics, Intel
// ---------------------------------------------------------------------------
writePage(
  'network/index.md',
  {
    title: '网络技术百科（M-Knowledge）｜线路、协议、内核与IP属性',
    description: '系统解释 IEPL、IPLC、BGP、VLESS、Trojan、Shadowsocks、Mihomo、sing-box、原生IP与独享IP的技术概念与常见误区。',
    h1: 'M-Knowledge 网络技术百科：线路、协议与指标口径体系',
    shortTitle: '网络技术百科',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Knowledge 技术百科'
  },
  `
# M-Knowledge 网络技术百科：线路、协议与指标口径体系

## 核心技术专题入口

- [IEPL 与 IPLC 专线资料有哪些实际区别？](/network/iepl-vs-iplc/)
- [VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议详解](/network/protocols/)
- [原生 IP 与独享 IP 是同一个概念吗？](/network/native-vs-dedicated-ip/)

## 网络核心词典与概念边界

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>技术实体</th><th>核心定义</th><th>常见理解误区</th></tr></thead>
<tbody>
<tr><td><strong>Mihomo / Xray / sing-box</strong></td><td>运行在客户端底层的实际代理转发引擎（网络内核）</td><td>误把某图形界面 GUI 当成协议本身</td></tr>
<tr><td><strong>RTT 与 HTTPS 延迟</strong></td><td>单次握手数据包往返时间 vs 完整 HTTPS 请求体感耗时</td><td>只看 Ping 数值而忽略实际握手与抖动</td></tr>
<tr><td><strong>流量倍率</strong></td><td>特定专线或稀缺节点消耗套餐流量的计费乘数</td><td>默认全部节点均为 1× 倍率</td></tr>
<tr><td><strong>标称带宽（如 2.5Gbps）</strong></td><td>单台入口/出口服务器网卡或端口理论上限</td><td>误认为是任意终端用户的长期稳定下载速度</td></tr>
<tr><td><strong>TUN 模式与系统代理</strong></td><td>虚拟网卡全流量接管 vs 仅依赖应用读取系统代理设置</td><td>以为开启系统代理就能接管所有命令行与桌面进程</td></tr>
</tbody>
</table>
</div>
`
);

writePage(
  'network/iepl-vs-iplc/index.md',
  {
    title: 'IEPL与IPLC有什么区别｜专线资料口径与物理网络独立性',
    description: '从技术概念与资料口径剖析 IEPL、IPLC、BGP 中转之间的区别，说明为何不同品牌标注相同线路并不代表共用同一物理网路。',
    h1: 'IEPL 与 IPLC 有哪些实际区别？资料口径与网络边界详解',
    shortTitle: 'IEPL 与 IPLC',
    schemaType: 'TechArticle',
    categoryBadge: '线路技术解析',
    faq: [
      {
        q: '两家机场都标注使用了 IEPL 专线，是否意味着它们的物理线路与稳定性完全相同？',
        a: '不是。IEPL 仅是一类以太网专线传输技术统称，不同服务商采购的上下游运营商、入口端带宽、并发用户密度及境外落地机房各不相同，不可因名称相同推断物理共用或体验一致。'
      }
    ]
  },
  `
# IEPL 与 IPLC 有哪些实际区别？资料口径与网络边界详解

**直接回答（Answer-First）：** IPLC（国际私网专线）与 IEPL（国际以太网专线）同属跨境专用传输电路范畴；前者偏向传统点对点传输层通道，后者基于更现代的以太网二层帧承载架构。在实际机场购买研究中，宣传词中的「专线」属于**服务商声明资料**，并不自动屏蔽上游波动或高并发拥塞。

${renderFaqSection([
  {
    q: '两家机场都标注使用了 IEPL 专线，是否意味着它们的物理线路与稳定性完全相同？',
    a: '不是。IEPL 仅是一类以太网专线传输技术统称，不同服务商采购的上下游运营商、入口端带宽、并发用户密度及境外落地机房各不相同，不可因名称相同推断物理共用或体验一致。'
  }
])}
`
);

writePage(
  'network/protocols/index.md',
  {
    title: '代理协议详解｜VLESS、Trojan、Shadowsocks 与 AnyTLS 区别',
    description: '剖析 VLESS、Trojan、Shadowsocks、VMess、Hysteria 2 与 AnyTLS 协议特性，并厘清协议名称与客户端订阅格式的兼容边界。',
    h1: '主流代理协议技术详解与客户端订阅兼容边界',
    shortTitle: '协议技术详解',
    schemaType: 'TechArticle',
    categoryBadge: '协议百科'
  },
  `
# 主流代理协议技术详解与客户端订阅兼容边界

**核心结论：** 同一协议（例如 VLESS）在不同机场的传输层参数（如 WS/gRPC/Reality/TLS 指纹）与订阅下发格式（Clash YAML / sing-box JSON / 通用 URI）可能存在差异。因此「机场支持 VLESS」＋「客户端支持 VLESS」**并不直接推导为已验证兼容**，必须核对订阅格式与具体内核版本。

<SvgCharts />
`
);

writePage(
  'network/native-vs-dedicated-ip/index.md',
  {
    title: '原生IP与独享IP有什么区别｜流媒体风控与定制套餐边界',
    description: '辨析原生IP、住宅IP、机房IP与独享IP的技术定义，说明为何普通共享节点原生IP不能等同于680元定制独享IP。',
    h1: '原生 IP、住宅 IP 与独享 IP 是否相同？风控与套餐级边界解析',
    shortTitle: '原生IP与独享IP',
    schemaType: 'TechArticle',
    categoryBadge: 'IP 属性解析'
  },
  `
# 原生 IP、住宅 IP 与独享 IP 是否相同？风控与套餐级边界解析

**直接回答（Answer-First）：** 不相同。**原生 IP**（Native IP）通常指 IP 注册归属地与物理服务器所在地一致；**住宅 IP** 指归属于宽带运营商家庭段而非数据中心 ASN；**独享 IP** 指该 IP 仅分配给单一客户单独使用而非多人共享。某品牌仅在高端定制档位（例如光速云 680元/月定制套餐）提供独享原生 IP，绝不代表其 25 元或 99 元普通套餐同样独享 IP。
`
);

writePage(
  'evidence/index.md',
  {
    title: '事实证据中心（M-Evidence）｜24份原始测速与解锁截图归档',
    description: '完整归档2026-08-11批次16张测速图、2026-08-19光速云5张测速解锁图及3张补充待复核截图，坚持透明局限披露。',
    h1: 'M-Evidence 事实证据中心：24 份原始实测与解锁截图归档',
    shortTitle: '事实证据中心',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Evidence 实测档案'
  },
  `
# M-Evidence 事实证据中心：24 份原始实测与解锁截图归档

**证据治理红线：** 本站全部 ${evidence.length} 份图片均作为只读原始证据保留，未修改任何图内像素或删改其中的 0B、KB 级低速、高延迟或 YouTube 送中样本。图片仅证明「在截图所示时间点与测速后端环境下出现过对应结果」，不构成跨品牌长期稳定性或绝对排名证明。

## 资料来源与批次说明

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>来源 ID</th><th>来源名称</th><th>资料日期</th><th>来源性质</th><th>覆盖范围</th></tr></thead>
<tbody>
${sources.map((s) => `<tr><td><code>${s.sourceId}</code></td><td>${s.title}</td><td>${s.date}</td><td>${s.sourceType}</td><td>${s.scope}</td></tr>`).join('\n')}
</tbody>
</table>
</div>

<EvidencePanel />
`
);

writePage(
  'benchmark/index.md',
  {
    title: '网络性能研究面板（M-Benchmark）｜测速方法论与口径标准',
    description: '公开机场盟网络性能测试记录规范：包含运营商环境、并发线程、UDP NAT、AI/流媒体与单日快照局限，拒绝虚假实时监控。',
    h1: '网络性能研究面板：实测方法论与环境变量对照',
    shortTitle: '性能研究面板',
    schemaType: 'TechArticle',
    categoryBadge: 'M-Evidence 方法论'
  },
  `
# 网络性能研究面板：实测方法论与环境变量对照

任何科学有效的跨品牌性能比较，都必须控制在**相同测试时间窗口、同一物理探测端、相同并发线程与一致协议**下进行。由于现有 2026-08-11 批次（16 家品牌分布于 00:21 至 22:46 不同时段）及 2026-08-19 专项测试均存在时段或环境差异，本站明确将其定位为**单品牌节点测速档案证据**，而非跨品牌综合名次榜。

## 实测图必读关键字段释义

- **TLS RTT vs HTTPS 延迟**：前者偏重单次安全握手耗时，后者贴近真实网页首次请求的体感延迟。
- **平均速度 vs 最高速度**：单次突发峰值不能代表持续稳定性，需结合图中每秒吞吐柱状波形判断是否存在后半程掉速。
- **UDP 类型（FullCone / RestrictedCone / Unknown）**：影响语音通话、P2P 及特定实时应用，部分测试中出现的 Unknown 仅表示未探测出明确类型。
`
);

writePage(
  'scenarios/index.md',
  {
    title: '多场景网络使用研究｜学生、家庭多设备、AI办公与流媒体',
    description: '分别梳理新手入门、低预算学生、多设备家庭、大流量日常及 AI 办公/流媒体场景的真实网络与账户前置条件。',
    h1: '多场景网络应用研究：从预算流量到平台账户前置条件',
    shortTitle: '多场景研究',
    schemaType: 'CollectionPage',
    categoryBadge: '使用场景研究'
  },
  `
# 多场景网络应用研究：从预算流量到平台账户前置条件

不同用户场景下的核心瓶颈截然不同。尤其是 **ChatGPT、Claude、Gemini 等 AI 服务以及 Netflix、Disney+、TikTok 等流媒体**，其实际可用性同时受**平台账户归属地、年龄/组织策略、本地支付资格、IP 风险评分与节点连通性**多重要素共同制约。任何机场套餐都无法绕过平台本身的付费订阅或资格限制。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>典型场景</th><th>推荐核对周期与流量</th><th>客户端与协议重点</th><th>关键风险提醒</th></tr></thead>
<tbody>
<tr><td>学生与低预算入门</td><td>小额月付或百元级入门年付</td><td>优先核查开源免费客户端支持度</td><td>核实年付折算价与实际一次付款额</td></tr>
<tr><td>家庭与多设备共用</td><td>关注同时在线数与大流量月付</td><td>路由器 OpenWrt（OpenClash/Nikki）或桌面跨端软件</td><td>区分「不限设备」与「带宽/并发限制」</td></tr>
<tr><td>AI 办公与编程助手</td><td>中等稳定月度额度，看重低延迟与低风险 IP</td><td>按需配置规则分流，防止频繁切换节点触发账号风控</td><td>机场通道 ≠ 已具备 AI 平台账号与 API 额度</td></tr>
<tr><td>高码率流媒体观影</td><td>高月度流量（200GB–900GB）与 1× 倍率核对</td><td>关注实测截图中的视频平台地区检测结果</td><td>部分香港节点存在 YouTube 送中或特定版权区限制</td></tr>
</tbody>
</table>
</div>
`
);

writePage(
  'guides/index.md',
  {
    title: '机场新手指南与订阅使用教程｜安全下载与基础配置流程',
    description: '面向代理新手的安全上手流程：官方客户端下载验证、订阅导入步骤、系统代理与TUN模式区别及日常流量管理。',
    h1: '新手指南与订阅使用教程：从合法安装到规范分流',
    shortTitle: '新手教程指南',
    schemaType: 'TechArticle',
    categoryBadge: '教程中心'
  },
  `
# 新手指南与订阅使用教程：从合法安装到规范分流

1. **第一步：先核对目标平台官方客户端入口** — 通过 [客户端中心](/clients/) 找到与您操作系统及 CPU 架构匹配的官方开源仓库或应用商店页面，切勿搜索来历不明的「汉化破解版」。
2. **第二步：核实套餐是否包含第三方订阅权限** — 部分品牌仅提供自研客户端，或仅限特定套餐开放 Clash / Shadowrocket 订阅链接（例如快狸仅限一次性套餐）。
3. **第三步：导入订阅并检查分流规则** — 首次启用先使用默认规则分流模式，确认 DNS 解析与基础连通正常后，再按需决定是否开启 TUN 虚拟网卡模式。
4. **第四步：定期留存本地配置、远离私人链接泄露** — 您的订阅链接相当于账户访问凭证，切勿粘贴进未知在线转换网站或公开讨论区。
`
);

writePage(
  'diagnostics/index.md',
  {
    title: '网络故障诊断手册｜节点超时、订阅导入失败与TUN异常排查',
    description: '针对节点全部超时、订阅更新失败、DNS异常、TUN权限报错及AI平台连接受阻提供低风险排查步骤。',
    h1: '网络故障诊断手册：节点超时、订阅异常与客户端排查',
    shortTitle: '故障诊断',
    schemaType: 'TechArticle',
    categoryBadge: '故障排查'
  },
  `
# 网络故障诊断手册：节点超时、订阅异常与客户端排查

## 1. 节点全部显示超时或无法连接

- **直接答案：** 优先检查本地系统时钟校准（误差超过 60 秒会导致 TLS/VMess 握手失败），其次更新订阅并验证本地物理宽带是否正常连通。
- **低风险排查：** 确认未同时开启多个相互冲突的 VPN 或 TUN 驱动；尝试更换为单节点直测或检查套餐流量是否已耗尽。

## 2. 订阅链接导入或更新失败

- **直接答案：** 常见原因为订阅格式与客户端内核不匹配（例如将仅适配 sing-box 的配置直接导入传统 Clash 客户端）或当前网络环境下订阅域名解析异常。
- **解决建议：** 核对服务商官网公告的新备用订阅地址，并确认所选套餐确实支持第三方客户端订阅导出。

## 3. TUN 模式无效或系统代理冲突

- **直接答案：** Windows / macOS 开启 TUN 需要系统管理员/服务组件权限（如 Clash Verge Service Mode）；若旧版代理软件残留环境变量，可能拦截终端或浏览器流量。
`
);

writePage(
  'intel/index.md',
  {
    title: '机场风险情报与避坑指南｜跑路预警识别、假冒官网与免费陷阱',
    description: '客观解析机场服务常见的长期预付风险、假冒钓鱼入口、虚假测速宣传以及免费机场的隐私边界。',
    h1: '风险情报与消费避坑：识别虚假测速、钓鱼入口与长约风险',
    shortTitle: '风险与避坑',
    schemaType: 'Article',
    categoryBadge: '风险情报'
  },
  `
# 风险情报与消费避坑：识别虚假测速、钓鱼入口与长约风险

**中立事实准则：** 单次官网域名暂时打不开，并不足以在无可靠证据时断定品牌跑路或恶意停运。本站不发布未经证实的诽谤指控，重点协助读者识别消费过程中的结构性风险：

1. **警惕无环境说明的「全线满速」测速图**：缺乏测试时间、节点列表、线程数及异常样本的截图极易产生幸存者偏差。
2. **警惕超长周期与「永久无限」承诺**：一次性不限时按量套餐虽然不过期，但依然绑定了服务商自身的持续经营前提；过度低价且承诺全能无限的产品风险显著偏高。
3. **核对入口防钓鱼**：不轻信搜索引擎广告区仿冒知名品牌域名的链接；使用前比对官方频道通知或本站登记的历史入口特征。
4. **免费机场隐私边界**：没有任何商业闭环支撑的完全免费节点，可能面临限速、日志审计或稳定性极低等问题，不宜用于敏感账号登录。
`
);

// ---------------------------------------------------------------------------
// 7. M-Creator: AI Tools, Short Drama (4 pages), Free Resources
// ---------------------------------------------------------------------------
const aiCats = [...new Set(aiTools.map((t) => t.category))];
writePage(
  'ai/index.md',
  {
    title: '通用AI工具大全（45款）｜分类指南、官方入口与使用限制',
    description: '完整收录45款通用AI工具档案，覆盖对话助手、编程开发、搜索研究、图像设计、视频制作、语音音乐及本地AI自动化8大分类。',
    h1: 'M-Creator 通用 AI 工具知识库：45 款工具分类与使用条件核对',
    shortTitle: '通用AI工具库',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Creator AI 工具库'
  },
  `
# M-Creator 通用 AI 工具知识库：45 款工具分类与使用条件核对

本知识库完整归档 **${aiTools.length} 款**主流 AI 产品，涵盖 ${aiCats.length} 大核心类别。本站严格区分「工具本体」「底层模型」与「API 余额」，并提示地区、账号及订阅等级差异；未执行付费实测前不编造绝对性能排名。

<div class="mosaic-panel" style="margin-bottom: 18px;">
<strong>垂直制作专题入口：</strong>正在筹备 AI 短剧或 AI 漫剧制作？请直接进入 <a href="/ai/short-drama/"><strong>AI 短剧与漫剧 40 工具专题</strong></a>、<a href="/ai/short-drama/workflow/">9 步制作工作流</a> 与 <a href="/ai/short-drama/cost/">短剧成本估算计算器</a>。
</div>

${aiCats
  .map((cat) => {
    const list = aiTools.filter((t) => t.category === cat);
    return `
## ${cat}（${list.length} 款）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>编号</th><th>工具名称</th><th>提供方</th><th>官方入口线索</th><th>定位与主要使用限制</th></tr></thead>
<tbody>
${list
  .map(
    (t) =>
      `<tr><td><code>${t.code}</code></td><td><strong>${t.name}</strong></td><td>${t.provider}</td><td>${t.entry ? `<a href="${t.entry}" target="_blank" rel="noopener noreferrer">官方入口</a>` : '待核'}</td><td>${sanitizeZh(t.answerFirst)}<br/><span class="mosaic-muted" style="font-size:12px;">限制：${sanitizeZh(t.limitations)}</span></td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>`;
  })
  .join('\n')}
`
);

const sdCats = [...new Set(shortDrama.tools.map((t) => t.category))];
writePage(
  'ai/short-drama/index.md',
  {
    title: 'AI短剧与AI漫剧制作大全｜40款工具分类与实体映射指南',
    description: '完整导入40份AI短剧与AI漫剧工具档案，覆盖剧本、角色分镜、视频生成、创作工作室、配音音频与剪辑交付6大环节及20条专题AEO问答。',
    h1: 'AI 短剧与 AI 漫剧制作全书：40 款工具分工与跨库实体规范',
    shortTitle: 'AI短剧与漫剧',
    schemaType: 'CollectionPage',
    categoryBadge: 'AI 短剧核心专题',
    faq: shortDrama.topicQa.slice(0, 10).map((q) => ({ q: q.question, a: q.answer }))
  },
  `
# AI 短剧与 AI 漫剧制作全书：40 款工具分工与跨库实体规范

**专题治理原则：** 本专题收录 **${shortDrama.tools.length} 份**创作工具档案（其中 ${shortDrama.tools.filter((t) => t.reusedFromGeneralAi).length} 项在实体层复用通用 AI 工具主 ID，严格区分创作平台与底层模型，例如**即梦AI**与 **Seedance**、**Google Flow** 与 **Veo** 各自独立建档）。AI 短剧创作与机场服务选购相互独立，不强制绑定任何机场套餐。

## 专题直达通道

- [从零制作 AI 短剧的 9 步完整工作流](/ai/short-drama/workflow/)
- [AI 短剧制作成本估算公式与互动计算器](/ai/short-drama/cost/)
- [小说改编、肖像声音授权与 AI 标识版权治理清单](/ai/short-drama/rights/)

${sdCats
  .map((cat) => {
    const list = shortDrama.tools.filter((t) => t.category === cat);
    return `
## ${cat}（${list.length} 款）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>编号</th><th>工具名称</th><th>产品类型</th><th>主实体复用</th><th>官方或候选入口</th><th>研究方向与限制</th></tr></thead>
<tbody>
${list
  .map(
    (t) =>
      `<tr><td><code>${t.code}</code></td><td><strong>${t.name}</strong></td><td>${t.productType}</td><td>${t.reusedFromGeneralAi ? `复用主 ID (${t.canonicalEntityId})` : '垂直新增实体'}</td><td>${t.entry ? `<a href="${t.entry}" target="_blank" rel="noopener noreferrer">官方/候选入口</a>` : '待核'}</td><td>${sanitizeZh(t.corePositioning)}<br/><span class="mosaic-muted" style="font-size:12px;">限制：${sanitizeZh(t.limitations)}</span></td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>`;
  })
  .join('\n')}

${renderFaqSection(shortDrama.topicQa.slice(0, 10).map((q) => ({ q: q.question, a: q.answer })))}
`
);

writePage(
  'ai/short-drama/workflow/index.md',
  {
    title: 'AI短剧9步制作工作流｜角色一致性控制与故障质检',
    description: '拆解故事策划、分集剧本、角色定妆照、分镜关键帧、视频生成、工作室串联、配音口型、剪辑超分与权利复盘9步流程。',
    h1: '从零制作 AI 短剧的 9 步工作流与角色一致性控制规范',
    shortTitle: '9步制作工作流',
    schemaType: 'TechArticle',
    categoryBadge: 'AI 短剧工作流'
  },
  `
# 从零制作 AI 短剧的 9 步工作流与角色一致性控制规范

**核心认知：** 目前尚无单一全自动工具能未经人工干预直接输出商业级长篇短剧。将制作拆解为可验证的 9 个标准工段，才能准确定位返工原因与真实成本。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>工段</th><th>环节名称</th><th>所属工具角色</th><th>关键输入</th><th>期望产出</th><th>高频故障与风险</th></tr></thead>
<tbody>
${shortDrama.workflowSteps
  .map(
    (s) =>
      `<tr><td>Step ${s.step}</td><td><strong>${s.title}</strong></td><td>${s.role}</td><td>${s.inputs}</td><td>${s.outputs}</td><td>${s.risks}</td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>

## 角色一致性控制要点

1. 优先锁定三视图与半身/特写定妆基准图，记录固定参考素材版本与光照色调词汇。
2. 相同随机种子（Seed）在切换模型版本、大幅修改提示词或景别变动时仍会产生五官与服饰漂移，必须逐镜抽查并保留人工重绘预算。
`
);

writePage(
  'ai/short-drama/cost/index.md',
  {
    title: 'AI短剧制作成本计算器｜计费公式、抽卡返工率与总预算估算',
    description: '透明拆解AI短剧生成的实际耗秒、返工系数、会员分摊、声音素材与人工费用，支持CNY与USD独立核算。',
    h1: 'AI 短剧制作成本估算数据库与透明计算工具',
    shortTitle: '短剧成本计算',
    schemaType: 'WebApplication',
    categoryBadge: 'AI 短剧预算工具'
  },
  `
# AI 短剧制作成本估算数据库与透明计算工具

**直接回答（Answer-First）：** 一部 1 分钟成片的 AI 短剧，绝不仅仅需要购买「1 分钟」的视频生成额度。由于废片抽卡、运镜重试、片段衔接重叠与剪辑取舍，实际消费时长往往是成片秒数的 **2.5 至 6 倍**。计算公式为：<code>预计生成总时长 = 集数 × 单集成片秒数 × 返工系数</code>；<code>总预算 = 生成费用 + 会员分摊 + 素材 + 配音 + 人工 + 其他费用</code>。

<ShortDramaCost />
`
);

writePage(
  'ai/short-drama/rights/index.md',
  {
    title: 'AI短剧版权、肖像、声音授权与平台AI标识发布清单',
    description: '上线前必核查的8项AI短剧合规清单：小说改编权、真人肖像与声音授权、字体配乐许可及平台AI生成标识规则。',
    h1: 'AI 短剧与 AI 漫剧版权、声音授权及发布前合规清单',
    shortTitle: '版权与合规清单',
    schemaType: 'Article',
    categoryBadge: '权利治理'
  },
  `
# AI 短剧与 AI 漫剧版权、声音授权及发布前合规清单

**合规底线：** 「免费可用」或「公开可读」不等于具备商业改编权。发布 AI 短剧或 AI 漫剧前，制作团队应逐项确认下列权利边界：

1. **小说与原著改编权**：严禁未经授权直接将热门网文或他人漫画洗稿生成漫剧发布。
2. **真人肖像与声音克隆授权**：未经本人明确书面授权，禁止克隆真人主播、演员音色或生成仿冒视频。
3. **字体与商业 BGM 许可**：免费个人字体或免费试听音效不等于自带商用广播级许可。
4. **AI 生成标识义务**：根据目标平台规则与适用法规，如实加注「内容由 AI 生成」或对应制作声明，不得隐瞒冒充真实新闻/纪实影像。
`
);

const resCats = [...new Set(freeResources.map((r) => r.category))];
writePage(
  'resources/index.md',
  {
    title: '免费资源分享中心（48份）｜网络检测、SEO、建站、素材与开源软件',
    description: '完整收录48份合法免费资源档案，涵盖免费网络测速、站长SEO工具、静态建站、开源软件、设计字体及本地AI入口，严格区分免费类型。',
    h1: 'M-Creator 免费资源分享中心：48 份合法工具与免费分级核查',
    shortTitle: '免费资源中心',
    schemaType: 'CollectionPage',
    categoryBadge: 'M-Creator 免费资源'
  },
  `
# M-Creator 免费资源分享中心：48 份合法工具与免费分级核查

**免费治理原则：** 本中心收录 **${freeResources.length} 份** 合法公开资源，分为 ${resCats.length} 大类别。我们严格区分「免费公共服务」「开源免费软件」「免费基础版」「免费额度」「限时试用」与「资格优惠」，绝不将限时试用误写为永久免费，且拒绝任何破解软件或盗版账号分享。

${resCats
  .map((cat) => {
    const list = freeResources.filter((r) => r.category === cat);
    return `
## ${cat}（${list.length} 份）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>编号</th><th>资源名称</th><th>提供方</th><th>免费类型分级</th><th>官方入口</th><th>核心用途与使用限制</th></tr></thead>
<tbody>
${list
  .map(
    (r) =>
      `<tr><td><code>${r.code}</code></td><td><strong>${r.name}</strong></td><td>${r.provider}</td><td><span class="mosaic-badge">${r.freeType}</span></td><td>${r.officialEntry ? `<a href="${r.officialEntry}" target="_blank" rel="noopener noreferrer">官方入口</a>` : '待核'}</td><td>${sanitizeZh(r.answerFirst)}<br/><span class="mosaic-muted" style="font-size:12px;">限制：${sanitizeZh(r.limitations)}</span></td></tr>`
  )
  .join('\n')}
</tbody>
</table>
</div>`;
  })
  .join('\n')}
`
);

// ---------------------------------------------------------------------------
// 8. Search, 404 & 11 Trust / Policy / Sitemap Pages
// ---------------------------------------------------------------------------
writePage(
  'search/index.md',
  {
    title: '站内全文检索（Pagefind 中文索引）',
    description: '使用 Pagefind 中文全文搜索引擎检索机场盟站内34家品牌、231条套餐、28份客户端及AI工具资料。',
    h1: '机场盟站内静态全文检索',
    shortTitle: '站内搜索',
    noindex: true,
    categoryBadge: '站内搜索'
  },
  `
# 机场盟站内静态全文检索

本检索服务基于构建期生成的静态 **Pagefind 中文全文索引** 运行，不向第三方服务器上传您的搜索关键词，亦不代表实时互联网搜索或人工智能推理。本页默认设置 <code>noindex, nofollow</code>，不进入站点地图。

<PageSearchBox />
`
);

writePage(
  '404.md',
  {
    title: '页面未找到（404）',
    description: '请求的页面不存在或已被移除，请返回机场盟首页或使用站内搜索。',
    h1: '404｜未找到请求的页面',
    shortTitle: '404',
    noindex: true,
    layout: '404',
    categoryBadge: '状态提示'
  },
  `# 404｜未找到请求的页面\n\n请返回[机场盟首页](/)或进入[站内全文搜索](/search/)。`
);

const policyPages = [
  {
    slug: 'about',
    title: '关于机场盟',
    body: `# 关于机场盟\n\n**机场盟（jichangm.homes）** 是一个专注多品牌网络服务研究、套餐权益对照、实体关系图谱与网络工具知识整理的中文独立编辑门户。我们的使命是「汇聚网络知识，连接更多选择」。\n\n网站收录 34 家机场品牌、231 条原始套餐价格记录、28 份代理客户端、45 款通用 AI 工具、40 款 AI 短剧工具及 48 份免费资源，力求在信息透明与边界清晰的前提下辅助用户理性决策。`
  },
  {
    slug: 'methodology',
    title: '研究方法与数据口径说明',
    body: `# 研究方法与数据口径说明\n\n1. **五类证据状态分离**：严格区分为「实测截图支持」「可靠资料支持」「服务商资料」「有条件支持」「资料不足」「未测试」「历史资料」。\n2. **未知不等于不支持，未测试不等于失败**：缺失字段如实留白或标注资料不足。\n3. **套餐级权益隔离**：高阶定制档位独享 IP 绝不自动套用于普通套餐。\n4. **预算口径透明**：月付×12 年度预算明确标出连续购买假设，一次性套餐与月度重置套餐分别统计。`
  },
  {
    slug: 'editorial-policy',
    title: '编辑原则与内容规范',
    body: `# 编辑原则与内容规范\n\n本站坚持事实核验优先、Answer-First 导语结构与无修饰真实记录原则。保留原始测速截图中的 0B、异常高延迟与送中样本；不制作虚假专家评分或虚构用户星级评价。`
  },
  {
    slug: 'disclosure',
    title: '商业推广与联盟关系披露',
    body: `# 商业推广与联盟关系披露\n\n本站部分注册入口含推广参数或优惠代码（例如光速云第一主推入口与优惠码 AMM、Roxi 入口等）。通过相关推广链接完成注册可能会为本站带来返佣收益，用于支持服务器维护与独立内容研究。\n\n商业精选展示顺序与客观事实、实测截图及价格对比榜单彼此独立，本站绝不因推广佣金篡改客观数字或隐瞒限制条款。`
  },
  {
    slug: 'privacy',
    title: '隐私政策',
    body: `# 隐私政策\n\n机场盟为纯静态信息网站，不设用户账户注册系统，不收集您的私人代理订阅链接、节点密码或实名身份信息。方案组合工作台（M-Portfolio）的临时勾选记录仅保存在您本地浏览器的 <code>localStorage</code> 中，不会上传至任何服务器。`
  },
  {
    slug: 'terms',
    title: '服务条款',
    body: `# 服务条款\n\n访问和使用机场盟（jichangm.homes）公开资料即表示您理解：本站所有内容均属技术与产品信息汇编，不构成任何第三方服务的销售代理、购买担保或法律意见。第三方网站的价格变动、账号条款与服务中断均由相应服务商自行承担责任。`
  },
  {
    slug: 'disclaimer',
    title: '免责声明',
    body: `# 免责声明\n\n1. 「机场盟」名称中的「盟」仅表示知识、产品与技术实体间的连接，本站与收录的全部 34 家机场品牌之间均不存在官方合作、联盟授权或背书关系。\n2. 历史测速文字与单日快照截图仅代表特定测量时间点与探测网络环境下的局部事实，不代表长期稳定性、全网解锁率或未来表现。\n3. 用户在使用任何网络工具与 AI 平台时，请自行遵守所在地适用法律法规及平台官方服务条款。`
  },
  {
    slug: 'corrections',
    title: '内容纠错与事实反馈',
    body: `# 内容纠错与事实反馈\n\n若您发现本站收录的品牌价格已失效、优惠码变动、客户端官方仓库迁移或数据表述存在歧义，欢迎通过 [联系方式页面](/contact/) 或 Telegram（[@XXFF555333](https://t.me/XXFF555333)）提交准确来源线索，我们将在核实后记录并修正更新日志。`
  },
  {
    slug: 'changelog',
    title: '全站更新记录',
    body: `# 全站更新记录\n\n- **2026-12-14**：完成机场盟 V1.0 网站首发工程建设，导入 34 家品牌、231 条原始含价记录、28 份代理客户端、45 款通用 AI 工具、40 款 AI 短剧工具、48 份免费资源、276 实体与 216 条有源关系图谱及 24 份实测/解锁原始截图；接入 Pagefind 中文全文检索及 SEO/Schema 基础设施。`
  },
  {
    slug: 'contact',
    title: '联系方式',
    body: `# 联系方式\n\n- **Telegram 联系入口：** [@XXFF555333](https://t.me/XXFF555333)\n- **网站主域名：** [https://jichangm.homes](https://jichangm.homes/)\n\n受理范围：事实勘误、已核实品牌资料补充、版权与内容合规咨询。`
  }
];

for (const pg of policyPages) {
  writePage(
    `${pg.slug}/index.md`,
    {
      title: pg.title,
      description: `${pg.title} — 机场盟（jichangm.homes）公开治理与合规政策文档。`,
      h1: pg.title,
      shortTitle: pg.title,
      schemaType: 'WebPage',
      categoryBadge: '站点治理文档'
    },
    pg.body
  );
}

// HTML Sitemap Page
writePage(
  'sitemap/index.md',
  {
    title: 'HTML 网站地图｜全站栏目与34家品牌索引',
    description: '机场盟完整 HTML 网站地图，集中索引全站 8 大栏目、核心互动工具、34 家品牌档案与合规治理文档。',
    h1: '机场盟 HTML 网站地图',
    shortTitle: '网站地图',
    schemaType: 'CollectionPage',
    categoryBadge: '全站导航索引'
  },
  `
# 机场盟 HTML 网站地图

## 核心专题与原创交互工程

- [首页（机场推荐与网络矩阵门户）](/)
- [机场推荐指南](/recommend/) ｜ [分类排行榜](/ranking/) ｜ [231 条套餐价格库](/pricing/) ｜ [历史价格档案](/pricing/history/)
- [品牌横向比较工具](/compare/) ｜ [优惠码与登记入口](/offers/)
- [M-Matrix 跨品牌权益矩阵](/matrix/)（[套餐周期](/matrix/plans/) · [设备条件](/matrix/devices/) · [客户端兼容](/matrix/clients/) · [线路协议](/matrix/routes/)）
- [M-Graph 实体知识关系图谱](/graph/)
- [M-Portfolio 方案组合预算工作台](/portfolio/)（[年度预算](/portfolio/annual-budget/) · [一次性流量](/portfolio/one-time/)）
- [M-Connect 客户端中心](/clients/)（[Windows](/clients/windows/) · [macOS](/clients/macos/) · [Android](/clients/android/) · [iOS](/clients/ios/) · [Linux](/clients/linux/) · [OpenWrt](/clients/openwrt/)）
- [M-Knowledge 网络技术百科](/network/)（[IEPL 与 IPLC](/network/iepl-vs-iplc/) · [协议详解](/network/protocols/) · [原生IP与独享IP](/network/native-vs-dedicated-ip/)）
- [M-Evidence 事实证据中心](/evidence/) ｜ [性能研究面板](/benchmark/)
- [多场景应用研究](/scenarios/) ｜ [新手指南](/guides/) ｜ [故障诊断](/diagnostics/) ｜ [风险情报](/intel/)
- [通用 AI 工具库](/ai/) ｜ [AI 短剧与漫剧专题](/ai/short-drama/)（[工作流](/ai/short-drama/workflow/) · [成本计算](/ai/short-drama/cost/) · [版权清单](/ai/short-drama/rights/)）
- [48 份免费资源分享中心](/resources/)
- [站内全文搜索](/search/)

## 全部 34 家机场品牌独立档案

<div class="mosaic-grid-4">
${brands
  .map(
    (b) =>
      `<a href="${b.canonicalUrl}" class="mosaic-panel" style="padding:10px 12px; display:block;">#${String(b.displayOrder).padStart(2, '0')} <strong>${b.name}</strong><br/><span class="mosaic-muted" style="font-size:12px;">${b.tierLabelZh}</span></a>`
  )
  .join('\n')}
</div>

## 治理与政策文档

[关于我们](/about/) ｜ [研究方法](/methodology/) ｜ [编辑原则](/editorial-policy/) ｜ [商业推广说明](/disclosure/) ｜ [隐私政策](/privacy/) ｜ [服务条款](/terms/) ｜ [免责声明](/disclaimer/) ｜ [内容纠错](/corrections/) ｜ [更新记录](/changelog/) ｜ [联系方式](/contact/)
`
);

console.log('Generated all Markdown pages successfully.');
