import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const args = process.argv.slice(2);
function getArg(flag, fallbackEnv, defaultRel) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1]) return path.resolve(args[idx + 1]);
  if (fallbackEnv && process.env[fallbackEnv]) return path.resolve(process.env[fallbackEnv]);
  return defaultRel ? path.resolve(process.cwd(), '..', defaultRel) : null;
}

const SOURCE_DIR = getArg('--source-dir', 'SOURCE_DATA_DIR', '机场品牌信息');
const SPEEDTEST_DIR = getArg('--speedtest-dir', 'SPEEDTEST_DIR', '机场测速实测资料包_2026-08-11_发布整理版_V2');
const GSY_DIR = getArg('--gsy-dir', 'GSY_DIR', '光速云测试图解锁图');

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');
const INTERNAL_DIR = path.join(DATA_DIR, 'internal');
const EVIDENCE_DIR = path.join(ROOT, 'docs', 'public', 'evidence');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(INTERNAL_DIR, { recursive: true });
fs.mkdirSync(EVIDENCE_DIR, { recursive: true });

function readTxt(name) {
  const files = fs.readdirSync(SOURCE_DIR);
  const match = files.find((f) => f.includes(name) && f.endsWith('.txt'));
  if (!match) throw new Error(`Missing source file matching: ${name}`);
  return { filename: match, text: fs.readFileSync(path.join(SOURCE_DIR, match), 'utf8') };
}

function getImageDim(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  const out = execSync(`sips -g pixelWidth -g pixelHeight "${filePath}"`, { encoding: 'utf8' });
  const w = Number((out.match(/pixelWidth:\s*(\d+)/) || [])[1] || 0);
  const h = Number((out.match(/pixelHeight:\s*(\d+)/) || [])[1] || 0);
  return { width: w, height: h };
}

// ---------------------------------------------------------------------------
// 1. Copy & Catalog All 24 Evidence Screenshots (Zero pixel modification)
// ---------------------------------------------------------------------------
const BRAND_SLUG_MAP = {
  '光速云': 'guangsuyun',
  '暮光加速': 'twilight',
  '飞猫云': 'flycat',
  '微风网络': 'breezenet',
  '微风': 'breezenet',
  '大佬云': 'dalaoyun',
  '星岛梦': 'xingdaomeng',
  '极连云': 'jilianyun',
  '速界': 'speedworld',
  '隐形人': 'invisible',
  'U1S1': 'u1s1',
  '唯兔云': 'weitu',
  '光年梯': 'guangnianti',
  '快狸': 'kuaili',
  '二猫云': 'ermaoyun',
  'Roxi': 'roxi',
  '小明 Cloud': 'xiaoming-cloud',
  '小明Cloud': 'xiaoming-cloud',
  '无忧链接': 'worryfree',
  'Firefly': 'firefly',
  '宇宙云': 'yuzoucloud',
  '灵猫网络': 'civetnet',
  '一翻云': 'yifanyun',
  'SOGO云': 'sogoyun',
  '可信云': 'kexinyun',
  '闪跃': 'flashleap',
  '全球云': 'globalcloud',
  '闪电鼠': 'shandianshu',
  '云界线': 'yunjiexian',
  '榴莲云': 'liulianyun',
  '神行加速': 'shenxing',
  '环球梯': 'huanqiuti',
  '梯子云': 'tiziyun',
  '灵动云': 'lingdongcloud',
  '浪网': 'wavenet',
  '边缘节点': 'edgenova'
};

const evidenceList = [];
const manifestRaw = JSON.parse(fs.readFileSync(path.join(SPEEDTEST_DIR, 'speedtest-manifest.json'), 'utf8'));
for (const asset of manifestRaw.assets) {
  const slug = BRAND_SLUG_MAP[asset.brand] || 'unknown';
  const ext = path.extname(asset.file).toLowerCase();
  const destName = `${slug}-speedtest-2026-08-11${ext}`;
  const srcPath = path.join(SPEEDTEST_DIR, asset.file);
  const destPath = path.join(EVIDENCE_DIR, destName);
  fs.copyFileSync(srcPath, destPath);
  const dim = getImageDim(destPath);
  evidenceList.push({
    evidenceId: `ev-${slug}-2026-08-11`,
    brandName: asset.brand,
    brandSlug: slug,
    category: 'speedtest-batch-2026-08-11',
    publicPath: `/evidence/${destName}`,
    originalFilename: asset.file,
    width: dim.width,
    height: dim.height,
    testedAt: asset.testedAt,
    displayDate: asset.testedAt.slice(0, 10),
    displayDateTime: asset.testedAt.replace('T', ' ').replace('+08:00', ' CST'),
    protocolDisplayed: asset.protocolDisplayed,
    toolFamily: asset.toolFamily,
    dataStatus: '实测截图支持',
    reviewStatus: '待人工复核',
    dateConfidence: asset.dateConfidence,
    reviewNote: asset.reviewNote || null,
    caption: `测试时间：${asset.testedAt.replace('T', ' ').replace('+08:00', '（CST）')}。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。`,
    alt: `${asset.brand} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。`,
    limitations: [
      '单日快照，不同品牌测试时间不一致',
      '非统一对照测试环境，不构成严格横向性能排名',
      '不能单独证明 AI 或流媒体解锁能力与长期稳定性',
      '未提供原始机器可读 CSV/JSON 明细'
    ]
  });
}

// 5 Guangsusyun 2026-08-19 images
const gsyShots = [
  {
    src: 'photo_2026-08-19_12-13-01.jpg',
    dest: 'guangsuyun-speed-unlock-telecom-2026-08-19.jpg',
    testedAt: '2026-08-19T12:13:01+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-长沙电信@2Gbps, 线程=6)',
    summary: '62/62 节点 Shadowsocks 测速与 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁快照（长沙电信 2Gbps 后端）。',
    caption: '用户提供截图（2026-08-19，长沙电信@2Gbps 6线程）：记录 62/62 节点 Shadowsocks 速度及部分流媒体/AI 检测结果，仅代表该次环境快照。',
    alt: '光速云 2026-08-19 长沙电信环境下 62 节点测速与 AI 流媒体解锁测试截图'
  },
  {
    src: 'photo_2026-08-19_12-13-50.jpg',
    dest: 'guangsuyun-speed-unlock-cmcc-2026-08-19.jpg',
    testedAt: '2026-08-19T12:13:50+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-广西移动@2Gbps, 线程=6)',
    summary: '62/62 节点 Shadowsocks 测速与解锁快照（广西移动 2Gbps 后端），如实保留德国01低速结果。',
    caption: '用户提供截图（2026-08-19，广西移动@2Gbps 6线程）：记录 62/62 节点测速与解锁状态，部分欧洲节点速率较低，仅反映当次测量。',
    alt: '光速云 2026-08-19 广西移动环境下 62 节点测速与解锁测试截图'
  },
  {
    src: 'photo_2026-08-19_12-13-58.jpg',
    dest: 'guangsuyun-speed-unlock-unicom-2026-08-19.jpg',
    testedAt: '2026-08-19T12:13:58+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (河北联通@2Gbps, 线程=6)',
    summary: '62/62 节点 Shadowsocks 测速与解锁快照（河北联通 2Gbps 后端）。',
    caption: '用户提供截图（2026-08-19，河北联通@2Gbps 6线程）：记录 62/62 节点测速与解锁情况，不同运营商节点延迟与速率存在差异。',
    alt: '光速云 2026-08-19 河北联通环境下 62 节点测速与解锁测试截图'
  },
  {
    src: 'photo_2026-08-19_12-18-40.jpg',
    dest: 'guangsuyun-streaming-vless-2026-08-19.jpg',
    testedAt: '2026-08-19T12:18:40+08:00',
    protocolDisplayed: 'VLESS + AnyTLS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)',
    summary: '70/70 节点（60×VLESS + 10×AnyTLS）基础流媒体（YouTube/Netflix/Disney+/Bilibili/TikTok/DAZN/Abema/Bahamut）及 OpenAI、Steam 货币区域检测快照。',
    caption: '用户提供截图（2026-08-19，珠海联通 9Gbps 单线程）：记录 70/70 节点 VLESS/AnyTLS 多平台解锁与局部失败项，仅反映当次测试。',
    alt: '光速云 2026-08-19 VLESS 与 AnyTLS 节点流媒体及 OpenAI 解锁测试截图'
  },
  {
    src: 'photo_2026-08-19_12-20-10.jpg',
    dest: 'guangsuyun-speed-vless-2026-08-19.jpg',
    testedAt: '2026-08-19T12:20:10+08:00',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)',
    summary: '70 节点中 VLESS 订阅单线程吞吐与 UDP NAT 类型测试快照，包含 FullCone 节点与美国02 1.60KB 低速样本。',
    caption: '用户提供截图（2026-08-19，珠海联通 9Gbps 单线程）：展示 VLESS 节点速度分布与 UDP 类型，保留美国02低速记录，不代表长期表现。',
    alt: '光速云 2026-08-19 珠海联通单线程 VLESS 订阅测速与 UDP 类型截图'
  }
];

for (const s of gsyShots) {
  const srcPath = path.join(GSY_DIR, s.src);
  const destPath = path.join(EVIDENCE_DIR, s.dest);
  fs.copyFileSync(srcPath, destPath);
  const dim = getImageDim(destPath);
  evidenceList.push({
    evidenceId: `ev-${s.dest.replace(/\.jpg$/, '')}`,
    brandName: '光速云',
    brandSlug: 'guangsuyun',
    category: 'guangsuyun-supplemental-2026-08-19',
    publicPath: `/evidence/${s.dest}`,
    originalFilename: s.src,
    width: dim.width,
    height: dim.height,
    testedAt: s.testedAt,
    displayDate: '2026-08-19',
    displayDateTime: s.testedAt.replace('T', ' ').replace('+08:00', ' CST'),
    protocolDisplayed: s.protocolDisplayed,
    toolFamily: s.toolFamily,
    dataStatus: '实测截图支持',
    reviewStatus: '待人工复核',
    dateConfidence: 'file-mtime-and-operator-batch',
    reviewNote: s.summary,
    caption: s.caption,
    alt: s.alt,
    limitations: [
      '用户提供专项测试截图，非全站同步横向实验',
      '多运营商与不同线程数不可直接跨图比较均值',
      '部分地区及部分 AI 平台存在当次失败项，实际解锁随时间动态变化'
    ]
  });
}

// 3 Unlisted screenshots in speedtest folder
const unlistedShots = [
  {
    src: '微风-节点测速实测.png',
    dest: 'unlisted-weifeng-speed-2026-07-19.png',
    brandName: '微风网络',
    brandSlug: 'breezenet',
    testedAt: '2026-07-19T18:38:20+08:00',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '用户提供实测截图 / 待补充批次复核（测试时间：2026-07-19 18:38:20 CST）：50/50 节点 VLESS 测速，保留台湾02（0.00B）及日本05（8.00KB）异常样本。',
    alt: '微风网络 2026-07-19 用户提供 50 节点 VLESS 测速截图（待补充批次复核）'
  },
  {
    src: '无忧链接.jpg',
    dest: 'unlisted-wuyoulianjie-speed-2026-07-18.jpg',
    brandName: '无忧链接',
    brandSlug: 'worryfree',
    testedAt: '2026-07-18T21:40:48+08:00',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '用户提供实测截图 / 待补充批次复核（测试时间：2026-07-18 21:40:48 CST）：50/50 节点 VLESS 测速，含新加坡SIN-02（17.59KB）低速样本。',
    alt: '无忧链接 2026-07-18 用户提供 50 节点 VLESS 测速截图（待补充批次复核）'
  },
  {
    src: '无忧链接2.jpg',
    dest: 'unlisted-wuyoulianjie-unlock-2026-07-18.jpg',
    brandName: '无忧链接',
    brandSlug: 'worryfree',
    testedAt: '2026-07-18T21:47:23+08:00',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '用户提供实测截图 / 待补充批次复核（测试时间：2026-07-18 21:47:23 CST）：50/50 节点御三家流媒体检测，香港HKG-01 显示 YouTube 送中(CN)。',
    alt: '无忧链接 2026-07-18 用户提供御三家流媒体解锁测试截图（待补充批次复核）'
  }
];

for (const u of unlistedShots) {
  const srcPath = path.join(SPEEDTEST_DIR, u.src);
  const destPath = path.join(EVIDENCE_DIR, u.dest);
  fs.copyFileSync(srcPath, destPath);
  const dim = getImageDim(destPath);
  evidenceList.push({
    evidenceId: `ev-${u.dest.replace(/\.(png|jpg)$/, '')}`,
    brandName: u.brandName,
    brandSlug: u.brandSlug,
    category: 'unlisted-user-supplied',
    publicPath: `/evidence/${u.dest}`,
    originalFilename: u.src,
    width: dim.width,
    height: dim.height,
    testedAt: u.testedAt,
    displayDate: u.testedAt.slice(0, 10),
    displayDateTime: u.testedAt.replace('T', ' ').replace('+08:00', ' CST'),
    protocolDisplayed: u.protocolDisplayed,
    toolFamily: u.toolFamily,
    dataStatus: '实测截图支持',
    reviewStatus: '待补充批次复核',
    dateConfidence: 'visible-in-image-unlisted',
    reviewNote: '该图未列入 2026-08-11 批次 manifest，属于 2026-07 月份用户提供实测记录，已按待补充批次复核规范归档。',
    caption: u.caption,
    alt: u.alt,
    limitations: [
      '未登记于 2026-08-11 整理包 manifest，属于早先批次截图',
      '单次实验性测试快照，仅供事实留档参考',
      '不能作为长期稳定性或当前可用性的证明'
    ]
  });
}

// ---------------------------------------------------------------------------
// 2. Parse Brands (34 brands + 231 raw price rows + 204 Q&As + 816 Keywords)
// ---------------------------------------------------------------------------
const brandDoc = readTxt('推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2');
const gsyDoc = readTxt('主推光速云品牌信息');
const brandLines = brandDoc.text.split(/\r?\n/);

// Extract brand index table (lines 42-75)
const indexEntries = [];
for (const line of brandLines) {
  const m = line.match(/^\|\s*(\d{2})\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*`(\/brands\/[^`]+\/)`\s*\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|/);
  if (m) {
    const slug = m[4].replace(/^\/brands\//, '').replace(/\/$/, '');
    indexEntries.push({
      displayOrder: Number(m[1]),
      name: m[2].trim(),
      tierLabel: m[3].trim(),
      canonicalUrl: m[4].trim(),
      slug,
      originalArchiveIndex: Number(m[5]),
      researchDirection: m[6].trim()
    });
  }
}

// Split brand sections ## 01｜ ... ## 34｜
const sectionStarts = [];
brandLines.forEach((line, i) => {
  const m = line.match(/^##\s+(\d{2})｜(.+?)\s*·\s*(.+)$/);
  if (m) {
    sectionStarts.push({ idx: Number(m[1]), name: m[2].trim(), role: m[3].trim(), lineIdx: i });
  }
});

const rawPriceRows = [];
const brands = [];
const allKeywords = [];
const allQa = [];
const affiliateLinks = [];
const dataConflicts = [];

const HISTORICAL_SLUGS = new Set(['yuzoucloud', 'lingdongcloud', 'wavenet', 'edgenova']);

function extractBullet(block, label) {
  const re = new RegExp(`^-\\s*\\*\\*${label}：\\*\\*\\s*(.+)$`, 'm');
  const m = block.match(re);
  return m ? m[1].trim() : '';
}

function cleanMdCode(s) {
  return s ? s.replace(/^`|`$/g, '').trim() : '';
}

function parsePriceTableRows(blockText, brandId, brandSlug, brandName, baseLineOffset) {
  const lines = blockText.split(/\r?\n/);
  const rows = [];
  let inTable = false;
  let headers = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (l.startsWith('|') && l.endsWith('|')) {
      const cells = l.slice(1, -1).split('|').map((c) => c.trim());
      if (!inTable) {
        if (cells.some((c) => c.includes('价格') || c.includes('套餐') || c.includes('流量'))) {
          headers = cells;
          inTable = true;
        }
        continue;
      }
      if (cells.every((c) => /^[-:]+$/.test(c))) continue;
      if (l.includes('¥')) {
        rows.push({
          rawRowId: `${brandSlug}-raw-${rows.length + 1}`,
          brandId,
          brandSlug,
          brandName,
          sourceLine: baseLineOffset + i + 1,
          headers,
          cells,
          rawMarkdown: l
        });
      }
    } else {
      inTable = false;
      headers = [];
    }
  }
  return rows;
}

// Parse formal brand area price lines exactly as V2.2 defines (before Appendix A)
const appendixAIdx = brandLines.findIndex((l) => l.startsWith('## 附录 A'));
for (let i = 0; i < appendixAIdx; i++) {
  const l = brandLines[i];
  if (l.trim().startsWith('|') && l.includes('¥')) {
    rawPriceRows.push({ lineNumber: i + 1, raw: l.trim() });
  }
}

for (let s = 0; s < sectionStarts.length; s++) {
  const cur = sectionStarts[s];
  const nextLine = s + 1 < sectionStarts.length ? sectionStarts[s + 1].lineIdx : appendixAIdx;
  const chunkLines = brandLines.slice(cur.lineIdx, nextLine);
  const chunk = chunkLines.join('\n');

  const metaEntry = indexEntries.find((e) => e.displayOrder === cur.idx) || {};
  const slug = metaEntry.slug || BRAND_SLUG_MAP[cur.name] || `brand-${cur.idx}`;
  const brandId = `brand-${slug}`;

  const entityLine = chunkLines.find((l) => l.includes('实体 ID：')) || '';
  const origArchiveLine = (entityLine.match(/原始档案：\*\*\s*([^|]+)/) || [])[1]?.trim() || '';

  const secA = (chunk.match(/### A\.[\s\S]*?(?=### B\.)/) || [''])[0];
  const secB = (chunk.match(/### B\.[\s\S]*?(?=### C\.)/) || [''])[0];
  const secC = (chunk.match(/### C\.[\s\S]*?(?=### D\.)/) || [''])[0];
  const secD = (chunk.match(/### D\.[\s\S]*?(?=### E\.)/) || [''])[0];
  const secE = (chunk.match(/### E\.[\s\S]*?(?=### F\.)/) || [''])[0];
  const secF = (chunk.match(/### F\.[\s\S]*?(?=### G\.)/) || [''])[0];
  const secG = (chunk.match(/### G\.[\s\S]*?(?=### H\.)/) || [''])[0];
  const secH = (chunk.match(/### H\.[\s\S]*$/) || [''])[0];

  const seoTitle = extractBullet(secA, 'Title 候选').replace('{{SITE_NAME}}', '机场盟');
  const h1 = extractBullet(secA, 'H1 候选');
  const metaDescription = extractBullet(secA, 'Meta Description 候选');
  const infoGap = extractBullet(secA, '信息增量');
  const searchIntent = extractBullet(secA, '核心搜索意图');

  const answerFirstParagraphs = secB
    .replace(/### B\.[^\n]*\n/, '')
    .trim()
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Extract C facts table
  const geoFacts = [];
  for (const l of secC.split(/\r?\n/)) {
    const m = l.match(/^\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);
    if (m) {
      geoFacts.push({
        factId: m[1].trim(),
        relation: m[2].trim(),
        value: m[3].trim(),
        status: m[4].trim()
      });
    }
  }

  // Extract D keywords (table rows in ### D. 关键词矩阵与搜索意图)
  const brandKeywords = [];
  for (const l of secD.split(/\r?\n/)) {
    const m = l.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*`?([^|`]+)`?\s*\|/);
    if (m && m[1].trim() !== '搜索意图' && !m[1].includes('---')) {
      const kws = m[2].split(/[、,，;；]/).map((s) => s.trim()).filter(Boolean);
      brandKeywords.push(...kws);
    }
  }
  brandKeywords.forEach((kw) => {
    allKeywords.push({
      keyword: kw,
      queryDate: '2026-12-14',
      language: 'zh-CN',
      region: 'CN',
      searchIntent: searchIntent || '品牌研究与评测',
      serpType: 'Organic / AEO',
      priority: cur.idx <= 15 ? 'P1' : 'P2',
      entityIds: [brandId],
      topicCluster: '机场品牌研究',
      canonicalUrl: `/brands/${slug}/`,
      contentType: cur.idx === 1 ? 'S级旗舰深评' : cur.idx <= 15 ? 'A级重点评测' : 'B级品牌档案',
      informationGap: infoGap,
      internalLinks: ['/brands/', '/matrix/', '/pricing/', '/compare/'],
      conversionPath: `/brands/${slug}/ -> 权益对照 -> 官方/推广入口`,
      source: brandDoc.filename,
      searchVolume: null,
      status: '已映射'
    });
  });

  // Extract F Q&As
  const qaMatches = [...secF.matchAll(/\*\*Q(\d+)\.\s*([^\n]+)\*\*\s*\n([^\n]+)/g)];
  const brandQa = qaMatches.map((m) => ({
    qaId: `${slug}-qa-${m[1]}`,
    entityId: brandId,
    brandName: cur.name,
    canonicalUrl: `/brands/${slug}/`,
    question: m[2].trim(),
    answer: m[3].trim()
  }));
  allQa.push(...brandQa);

  // Extract URLs from H & C
  const urlsInSecH = [...new Set((secH.match(/https?:\/\/[^\s`'">)]+/g) || []))];
  const entryFact = geoFacts.find((f) => f.relation.includes('入口') || f.factId.endsWith('-entry'));
  let primaryAffiliateUrl = '';
  if (cur.name === '光速云') {
    primaryAffiliateUrl = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y';
  } else if (cur.name === 'Roxi') {
    primaryAffiliateUrl = 'https://www.roxi123.us/leon';
  } else if (cur.name === '快狸') {
    primaryAffiliateUrl = 'https://work.kuailicloud.cc/#/?code=AiqyM8oG';
  } else if (urlsInSecH.length > 0) {
    primaryAffiliateUrl = urlsInSecH[0];
  } else if (entryFact && entryFact.value.includes('http')) {
    const u = entryFact.value.match(/https?:\/\/[^\s`'">)]+/);
    if (u) primaryAffiliateUrl = u[0];
  }

  // Extract coupons from H/C
  const couponMatches = [...secH.matchAll(/优惠码[：:]\s*`?([A-Za-z0-9_-]+)`?/g)].map((m) => m[1]);
  const coupon = cur.name === '光速云' ? 'AMM' : couponMatches[0] || '';

  // Parse raw price tables inside section H
  const brandPriceRows = parsePriceTableRows(secH, brandId, slug, cur.name, cur.lineIdx);

  // Evidence attachments for this brand
  const brandEvidence = evidenceList.filter((e) => e.brandSlug === slug);

  // Parse key network/protocol/client clues cleanly
  const networkFact = geoFacts.find((f) => f.factId.endsWith('-network'))?.value || '';
  const clientFact = geoFacts.find((f) => f.factId.endsWith('-client'))?.value || '';
  const limitFact = geoFacts.find((f) => f.factId.endsWith('-limits'))?.value || '';
  const compareFact = geoFacts.find((f) => f.factId.endsWith('-compare'))?.value || '';
  const offerFact = geoFacts.find((f) => f.factId.endsWith('-offer'))?.value || '';
  const perfFact = geoFacts.find((f) => f.factId.endsWith('-performance'))?.value || '';

  const protocols = [];
  if (/VLESS/i.test(chunk)) protocols.push('VLESS');
  if (/Trojan/i.test(chunk)) protocols.push('Trojan');
  if (/Shadowsocks|\bSS\b/i.test(chunk)) protocols.push('Shadowsocks');
  if (/VMess/i.test(chunk)) protocols.push('VMess');
  if (/Hysteria/i.test(chunk)) protocols.push('Hysteria 2');
  if (/AnyTLS/i.test(chunk) || brandEvidence.some((e) => e.protocolDisplayed.includes('AnyTLS'))) protocols.push('AnyTLS');

  const routes = [];
  if (/IEPL/i.test(chunk)) routes.push('IEPL');
  if (/IPLC/i.test(chunk)) routes.push('IPLC');
  if (/BGP/i.test(chunk)) routes.push('BGP');
  if (/中转/.test(chunk)) routes.push('中转线路');
  if (/直连/.test(chunk)) routes.push('直连线路');

  const isCommercial = cur.idx <= 15;
  const isHistorical = HISTORICAL_SLUGS.has(slug);

  const brandObj = {
    brandId,
    displayOrder: cur.idx,
    slug,
    name: cur.name,
    tier: cur.idx === 1 ? 'flagship' : isCommercial ? 'commercial' : 'directory',
    tierLabelZh: cur.idx === 1 ? '第一主推' : isCommercial ? '重点商业推荐' : isHistorical ? '历史档案收录' : '普通收录',
    isCommercialRecommended: isCommercial,
    isHistorical,
    canonicalUrl: `/brands/${slug}/`,
    originalArchiveRef: origArchiveLine,
    archiveSourceFile: brandDoc.filename,
    seoTitle,
    h1,
    metaDescription,
    researchDirection: metaEntry.researchDirection || infoGap,
    answerFirst: answerFirstParagraphs,
    protocols,
    routes,
    networkSummary: networkFact,
    clientSummary: clientFact,
    limitationsSummary: limitFact,
    compareTargetsText: compareFact,
    offerSummary: offerFact,
    performanceNote: perfFact,
    coupon,
    couponsCandidate: [...new Set(couponMatches)],
    primaryAffiliateUrl,
    allCandidateUrls: urlsInSecH,
    affiliateStatus: primaryAffiliateUrl
      ? (slug === 'guangsuyun' || slug === 'roxi' || slug === 'kuaili' ? '已核对原文入口' : '原文候选入口待独立核验')
      : '暂无公开直链',
    geoFacts,
    priceNoteBullets: secE.replace(/### E\.[^\n]*\n/, '').trim().split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim()),
    rawPriceRows: brandPriceRows,
    qa: brandQa,
    keywords: brandKeywords,
    evidenceIds: brandEvidence.map((e) => e.evidenceId),
    secHNotes: secH,
    editorialLevel: cur.idx === 1 ? 'S' : isCommercial ? 'A' : 'B',
    thesis: extractBullet(secG, '文章独立论点'),
    targetAudience: extractBullet(secG, '推荐读者'),
    cautionAudience: extractBullet(secG, '不宜直接推荐的情况'),
    updatedAt: '2026-12-14'
  };

  brands.push(brandObj);

  if (primaryAffiliateUrl || urlsInSecH.length > 0) {
    affiliateLinks.push({
      brandId,
      slug,
      name: cur.name,
      displayOrder: cur.idx,
      isCommercialRecommended: isCommercial,
      primaryUrl: primaryAffiliateUrl || null,
      candidateUrls: urlsInSecH,
      coupon: coupon || null,
      relAttr: 'nofollow sponsored noopener',
      targetAttr: '_blank',
      disclosure: '含推广或来源登记链接，通过该入口注册可能为本站带来佣金；页面排序与客观事实口径不受商业关系影响。',
      verificationStatus: primaryAffiliateUrl ? '原文保留待外网复核' : '未提供有效直链'
    });
  }
}

// Parse structured plans across all 231 raw price rows + Guangsusyun 7 dedicated plans
const plans = [];
for (const b of brands) {
  if (b.slug === 'guangsuyun') {
    const gsyPlans = [
      {
        planId: 'guangsuyun-jisuban',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '极速版',
        billingCycle: '月付',
        billingCategory: 'monthly',
        price: 25,
        currency: 'CNY',
        monthlyEquivalent: 25,
        trafficAmountGb: 168,
        trafficUnit: 'GB',
        trafficCycle: '每月重置',
        isOneTime: false,
        multiplier: '全节点 1×',
        deviceLimit: '不限设备（多端同时在线）',
        nominalBandwidth: '单节点最高 2.5Gbps（标称规格）',
        routeInfo: '资料列全球 IPLC / IEPL',
        discountNote: '半年9折 / 年付8折 / 两年75折 / 三年7折（适用条件待核）',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: 1,
        conditions: '新人优惠码 AMM 适用范围以实际购买页面为准'
      },
      {
        planId: 'guangsuyun-liuguangban',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '流光版',
        billingCycle: '月付',
        billingCategory: 'monthly',
        price: 34,
        currency: 'CNY',
        monthlyEquivalent: 34,
        trafficAmountGb: 268,
        trafficUnit: 'GB',
        trafficCycle: '每月重置',
        isOneTime: false,
        multiplier: '资料待分档细核',
        deviceLimit: '以具体购买页面为准',
        nominalBandwidth: '标称参考品牌资料',
        routeInfo: '资料列 IEPL / 企业级内网专线',
        discountNote: '按品牌常规周期规则核验',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: null,
        conditions: '属于完整七档月付梯队，首页精简区未展开'
      },
      {
        planId: 'guangsuyun-liangziban',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '量子版',
        billingCycle: '月付',
        billingCategory: 'monthly',
        price: 68,
        currency: 'CNY',
        monthlyEquivalent: 68,
        trafficAmountGb: 568,
        trafficUnit: 'GB',
        trafficCycle: '每月重置',
        isOneTime: false,
        multiplier: '资料待分档细核',
        deviceLimit: '以具体购买页面为准',
        nominalBandwidth: '标称参考品牌资料',
        routeInfo: '资料列 IEPL / 企业级内网专线',
        discountNote: '按品牌常规周期规则核验',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: 2,
        conditions: '面向高月度流量需求，首页固定代表套餐第 2 档'
      },
      {
        planId: 'guangsuyun-wujieban',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '无界版',
        billingCycle: '月付',
        billingCategory: 'monthly',
        price: 138,
        currency: 'CNY',
        monthlyEquivalent: 138,
        trafficAmountGb: 900,
        trafficUnit: 'GB',
        trafficCycle: '每月重置',
        isOneTime: false,
        multiplier: '资料待分档细核',
        deviceLimit: '以具体购买页面为准',
        nominalBandwidth: '标称参考品牌资料',
        routeInfo: '资料列 IEPL / 企业级内网专线',
        discountNote: '按品牌常规周期规则核验',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: null,
        conditions: '900GB/月大流量月付档，仅在品牌完整页展示'
      },
      {
        planId: 'guangsuyun-dingzhitaocan',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '定制套餐',
        billingCycle: '月付',
        billingCategory: 'monthly',
        price: 680,
        currency: 'CNY',
        monthlyEquivalent: 680,
        trafficAmountGb: 500,
        trafficUnit: 'GB',
        trafficCycle: '每月重置',
        isOneTime: false,
        multiplier: '独享原生 IP / 独立带宽（单独部署）',
        deviceLimit: '不限客户端数量（多端同时在线）',
        nominalBandwidth: '单节点最高 2.5Gbps（独立部署按需核对）',
        routeInfo: '全 IPLC 专线接入（按需独立部署，线下确认需求）',
        discountNote: '半年9折 / 年付8折 / 两年75折 / 三年7折',
        saleStatus: '用户提供资料（按需定制）',
        verificationStatus: '有条件支持',
        homepageFixedSlot: null,
        conditions: '独享原生 IP 与独立带宽仅限该定制档位，严禁外推至普通套餐'
      },
      {
        planId: 'guangsuyun-qingliangban',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '轻量版',
        billingCycle: '年付',
        billingCategory: 'annual',
        price: 99,
        currency: 'CNY',
        monthlyEquivalent: 8.25,
        trafficAmountGb: 69,
        trafficUnit: 'GB',
        trafficCycle: '每月重置（年付实付 99 元）',
        isOneTime: false,
        multiplier: '资料待分档细核',
        deviceLimit: '不限设备',
        nominalBandwidth: '未单列独立速率上限',
        routeInfo: '原生稳定节点资料',
        discountNote: '原资料明确注明：不打折',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: 3,
        conditions: '实际一次性支付 99 元/年，8.25 元/月仅为折算口径，非按月扣费'
      },
      {
        planId: 'guangsuyun-snooker-147',
        brandId: b.brandId,
        brandSlug: b.slug,
        brandName: b.name,
        planName: '致敬斯诺克147永久套餐',
        billingCycle: '一次性付费',
        billingCategory: 'one-time',
        price: 147,
        currency: 'CNY',
        monthlyEquivalent: null,
        trafficAmountGb: 247,
        trafficUnit: 'GB',
        trafficCycle: '一次性总量（原文：不过期）',
        isOneTime: true,
        multiplier: '资料待分档细核',
        deviceLimit: '不限设备',
        nominalBandwidth: '单节点最高 2.5Gbps（标称规格）',
        routeInfo: '原生稳定节点资料',
        discountNote: '原资料明确注明：不打折',
        saleStatus: '用户提供资料（在售未独立核验）',
        verificationStatus: '可靠资料支持',
        homepageFixedSlot: 4,
        conditions: '247GB 为一次性总流量池，不是每月重置，也不等于无限流量或永久运营担保'
      }
    ];
    plans.push(...gsyPlans);
    continue;
  }

  for (const r of b.rawPriceRows) {
    const cells = r.cells;
    const joined = cells.join(' | ');
    const priceMatch = joined.match(/¥\s*([0-9]+(?:\.[0-9]+)?)/);
    const price = priceMatch ? Number(priceMatch[1]) : null;
    const gbMatch = joined.match(/([0-9]+(?:\.[0-9]+)?)\s*(GB|G|TB)/i);
    let trafficAmountGb = gbMatch ? Number(gbMatch[1]) : null;
    if (gbMatch && gbMatch[2].toUpperCase() === 'TB' && trafficAmountGb !== null) {
      trafficAmountGb = trafficAmountGb * 1000;
    }

    let billingCycle = '未知';
    let billingCategory = 'other';
    if (/一次性|永久|不限时/.test(joined)) {
      billingCycle = '一次性付费';
      billingCategory = 'one-time';
    } else if (/年付|365天|全年|1年/.test(joined)) {
      billingCycle = '年付';
      billingCategory = 'annual';
    } else if (/季付|季度|90天/.test(joined)) {
      billingCycle = '季付';
      billingCategory = 'quarterly';
    } else if (/半年/.test(joined)) {
      billingCycle = '半年付';
      billingCategory = 'semiannual';
    } else if (/月付|每月|月/.test(joined)) {
      billingCycle = '月付';
      billingCategory = 'monthly';
    }

    const isOneTime = billingCategory === 'one-time';
    let trafficCycle = '待核实';
    if (isOneTime) trafficCycle = '一次性总量';
    else if (/全年|365天|年总量/.test(joined) || (b.slug === 'xiaoming-cloud' && /365/.test(joined))) trafficCycle = '全年总流量';
    else if (/每月/.test(joined)) trafficCycle = '每月';
    else if (/季度/.test(joined)) trafficCycle = '每季';

    const monthlyEquivalent =
      price !== null && billingCategory === 'annual' && !/折合/.test(joined)
        ? Number((price / 12).toFixed(2))
        : billingCategory === 'monthly'
          ? price
          : null;

    plans.push({
      planId: r.rawRowId,
      brandId: b.brandId,
      brandSlug: b.slug,
      brandName: b.name,
      planName: cells[0] || `${b.name} 套餐`,
      billingCycle,
      billingCategory,
      price,
      currency: 'CNY',
      monthlyEquivalent,
      trafficAmountGb,
      trafficUnit: trafficAmountGb !== null ? 'GB' : null,
      trafficCycle,
      isOneTime,
      multiplier: '以具体条款为准',
      deviceLimit: '以品牌与具体档位资料为准',
      nominalBandwidth: '未单列或以原文为准',
      routeInfo: b.routes.join(' / ') || '资料未明示',
      discountNote: b.coupon ? `候选优惠码 ${b.coupon}` : '无记录',
      saleStatus: b.isHistorical ? '历史档案（不入现行在售榜）' : /限量|节假日|待核/.test(joined) ? '限量或待核实' : '用户提供资料（未独立核验）',
      verificationStatus: b.isHistorical ? '历史资料' : '资料不足',
      homepageFixedSlot: null,
      rawCells: cells,
      sourceLine: r.sourceLine,
      conditions: joined
    });
  }
}

// ---------------------------------------------------------------------------
// 3. Parse 28 Clients (V2.0)
// ---------------------------------------------------------------------------
const clientDoc = readTxt('通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0');
const clientBlocks = clientDoc.text.split(/================================================================\n(?=04\.\d{2}｜)/).slice(1);
const clients = [];

for (const blk of clientBlocks) {
  const lines = blk.split(/\r?\n/);
  const head = lines[0] || '';
  const nameFromHead = (head.match(/^04\.\d{2}｜(.+)$/) || [])[1]?.trim() || '';
  const getField = (prefix) => {
    const l = lines.find((x) => x.startsWith(prefix));
    return l ? l.slice(prefix.length).trim() : '';
  };
  const clientId = getField('客户端ID：');
  const aliases = getField('名称/别名：');
  const platformsRaw = getField('平台范围：');
  const officialEntry = getField('官方项目/产品入口：') || getField('官方项目/商店线索：');
  const archRaw = getField('独立研究方向：');
  const coreRaw = getField('功能事实与更新：');
  const formatRaw = getField('GEO实体关系：');
  const licenseRaw = getField('资料检查：');
  const maintenanceRaw = getField('资料检查：');
  const answerFirst = getField('Answer-First介绍：') || getField('Answer-First定位：');
  const limitations = getField('搜索意图：');
  const seoTitle = getField('SEO Title：') || getField('SEO Title候选：');
  const h1 = getField('H1：') || getField('H1候选：');
  const metaDesc = getField('Meta Description：') || getField('Meta Description候选：');
  const canonicalUrl = (getField('建议Canonical路径：') || getField('规范URL候选：')).replace(/（[^）]*）/g, '').trim();
  const kwLine = getField('搜索关键词（12组候选）：') || getField('候选关键词（12组）：');

  const kws = kwLine.split(/[；;、]/).map((s) => s.trim()).filter(Boolean);
  kws.forEach((kw) => {
    allKeywords.push({
      keyword: kw,
      queryDate: '2026-12-14',
      language: 'zh-CN',
      region: 'CN',
      searchIntent: '客户端兼容与安装研究',
      serpType: 'Organic / Software',
      priority: 'P2',
      entityIds: [`client-${clientId}`],
      topicCluster: '代理客户端知识库',
      canonicalUrl: canonicalUrl || '/clients/',
      contentType: '客户端专题档案',
      informationGap: '区分软件本体、内核、协议与机场订阅格式边界',
      internalLinks: ['/clients/', '/matrix/clients/', '/graph/'],
      conversionPath: '/clients/ -> /matrix/clients/ -> /brands/',
      source: clientDoc.filename,
      searchVolume: null,
      status: '已映射'
    });
  });

  const qMatches = [...blk.matchAll(/AEO问答[一二三\d]+：([^\n]+)\n答：([^\n]+)/g)];
  const qaItems = qMatches.map((m, idx) => ({
    qaId: `client-${clientId}-qa-${idx + 1}`,
    entityId: `client-${clientId}`,
    brandName: nameFromHead,
    canonicalUrl: canonicalUrl || '/clients/',
    question: m[1].trim(),
    answer: m[2].trim()
  }));
  allQa.push(...qaItems);

  const platforms = [];
  if (/Windows/i.test(platformsRaw)) platforms.push('Windows');
  if (/macOS/i.test(platformsRaw)) platforms.push('macOS');
  if (/Android/i.test(platformsRaw)) platforms.push('Android');
  if (/iOS|iPadOS/i.test(platformsRaw)) platforms.push('iOS/iPadOS');
  if (/Linux/i.test(platformsRaw)) platforms.push('Linux');
  if (/OpenWrt|ImmortalWrt/i.test(platformsRaw)) platforms.push('OpenWrt');

  const urls = [...new Set(officialEntry.match(/https?:\/\/[^\s；;，,]+/g) || [])];

  clients.push({
    clientId,
    entityId: `client-${clientId}`,
    name: nameFromHead,
    aliases,
    platformsRaw,
    platforms,
    officialUrls: urls,
    officialEntryRaw: officialEntry,
    architecture: archRaw,
    coresAndProtocols: coreRaw,
    formats: formatRaw,
    license: licenseRaw,
    maintenance: maintenanceRaw,
    answerFirst,
    limitations,
    seoTitle,
    h1,
    metaDesc,
    canonicalUrl,
    keywords: kws,
    qa: qaItems
  });
}

// ---------------------------------------------------------------------------
// 4. Parse 45 General AI Tools (V1.0)
// ---------------------------------------------------------------------------
const aiDoc = readTxt('通用AI工具大全与SEO_GEO_AEO知识库_V1.0');
const aiBlocks = aiDoc.text.split(/===== (?=AI-\d{3}｜)/).slice(1);
const aiTools = [];

for (const blk of aiBlocks) {
  const lines = blk.split(/\r?\n/);
  const head = lines[0].replace(/\s*=====$/, '').trim();
  const [code, name] = head.split('｜').map((s) => s.trim());
  const getVal = (p) => {
    const l = lines.find((x) => x.startsWith(p));
    return l ? l.slice(p.length).trim() : '';
  };
  const category = getVal('分类：');
  const entityId = getVal('实体ID：');
  const provider = getVal('提供方：');
  const entry = getVal('入口：');
  const statusRaw = getVal('状态：');
  const sourceUrl = getVal('来源：');
  const answerFirst = getVal('B｜Answer-First原创介绍') ? lines[lines.indexOf('B｜Answer-First原创介绍') + 1] || '' : '';
  const limits = getVal('实际限制：');
  const kwLine = getVal('关键词候选（12组）：');
  const kws = kwLine.split(/[、,，;；]/).map((s) => s.trim()).filter(Boolean);
  kws.forEach((kw) => {
    allKeywords.push({
      keyword: kw,
      queryDate: '2026-12-14',
      language: 'zh-CN',
      region: 'CN',
      searchIntent: 'AI工具研究与入口核对',
      serpType: 'Organic / Tool',
      priority: 'P3',
      entityIds: [entityId],
      topicCluster: '通用AI工具知识库',
      canonicalUrl: '/ai/',
      contentType: 'AI工具档案',
      informationGap: '独立核对官方入口、账户/地区条件及与网络环境的独立关系',
      internalLinks: ['/ai/', '/scenarios/'],
      conversionPath: '/ai/ -> /scenarios/',
      source: aiDoc.filename,
      searchVolume: null,
      status: '已映射'
    });
  });

  const qMatches = [...blk.matchAll(/Q(\d)：([^\n]+)\nA：([^\n]+)/g)];
  const qaItems = qMatches.map((m) => ({
    qaId: `${entityId}-qa-${m[1]}`,
    entityId,
    brandName: name,
    canonicalUrl: '/ai/',
    question: m[2].trim(),
    answer: m[3].trim()
  }));
  allQa.push(...qaItems);

  aiTools.push({
    code,
    entityId,
    name,
    category,
    provider,
    entry,
    status: statusRaw,
    sourceUrl,
    answerFirst: answerFirst.trim(),
    limitations: limits,
    keywords: kws,
    qa: qaItems
  });
}

// ---------------------------------------------------------------------------
// 5. Parse 48 Free Resources (V1.0)
// ---------------------------------------------------------------------------
const resDoc = readTxt('通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0');
const resBlocks = resDoc.text.split(/### (?=FR-\d{3}｜)/).slice(1);
const freeResources = [];

for (const blk of resBlocks) {
  const lines = blk.split(/\r?\n/);
  const head = lines[0].trim();
  const [code, name] = head.split('｜').map((s) => s.trim());
  const metaLine = lines.find((x) => x.startsWith('资源ID：')) || '';
  const resourceId = (metaLine.match(/资源ID：([^；;]+)/) || [])[1]?.trim() || code.toLowerCase();
  const provider = (metaLine.match(/提供方：([^；;]+)/) || [])[1]?.trim() || '';
  const category = (metaLine.match(/所属分类：([^；;]+)/) || [])[1]?.trim() || '';
  const platform = (metaLine.match(/访问平台：([^。]+)/) || [])[1]?.trim() || '';
  const getVal = (p) => {
    const l = lines.find((x) => x.startsWith(p));
    return l ? l.slice(p.length).trim() : '';
  };
  const officialEntry = getVal('官方入口：');
  const freeType = getVal('免费类型：').replace(/。$/, '');
  const answerFirst = getVal('Answer-First介绍：');
  const limits = getVal('使用条件与限制：');
  const kwLine = getVal('SEO候选词（不代表实际搜索量）：');
  const kws = kwLine.split(/[；;]/).map((s) => s.trim()).filter(Boolean);
  kws.forEach((kw) => {
    allKeywords.push({
      keyword: kw,
      queryDate: '2026-12-14',
      language: 'zh-CN',
      region: 'CN',
      searchIntent: '免费资源及工具条件核查',
      serpType: 'Organic / Resource',
      priority: 'P3',
      entityIds: [`res-${resourceId}`],
      topicCluster: '免费资源分享中心',
      canonicalUrl: '/resources/',
      contentType: '免费资源档案',
      informationGap: '区分永久免费公共服务、开源软件、基础免费版与限时试用',
      internalLinks: ['/resources/', '/network/'],
      conversionPath: '/resources/ -> /guides/',
      source: resDoc.filename,
      searchVolume: null,
      status: '已映射'
    });
  });

  const qMatches = [...blk.matchAll(/AEO Q(\d)：([^\n]+)\nA\d：([^\n]+)/g)];
  const qaItems = qMatches.map((m) => ({
    qaId: `res-${resourceId}-qa-${m[1]}`,
    entityId: `res-${resourceId}`,
    brandName: name,
    canonicalUrl: '/resources/',
    question: m[2].trim(),
    answer: m[3].trim()
  }));
  allQa.push(...qaItems);

  freeResources.push({
    code,
    entityId: `res-${resourceId}`,
    resourceId,
    name,
    provider,
    category,
    platform,
    officialEntry,
    freeType,
    answerFirst,
    limitations: limits,
    keywords: kws,
    qa: qaItems
  });
}

// ---------------------------------------------------------------------------
// 6. Parse 40 Short Drama Tools & 20 Topic Q&As (V1.0)
// ---------------------------------------------------------------------------
const sdDoc = readTxt('通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库 V1.0');
const sdBlocks = sdDoc.text.split(/================================================================\n(?=SD-\d{3}｜)/).slice(1);
const shortDramaTools = [];

for (const blk of sdBlocks) {
  const lines = blk.split(/\r?\n/);
  const head = lines[0].trim();
  const [code, name] = head.split('｜').map((s) => s.trim());
  const getVal = (p) => {
    const l = lines.find((x) => x.startsWith(p));
    return l ? l.slice(p.length).trim() : '';
  };
  const rawEntityId = getVal('实体ID：');
  const sdEntityId = rawEntityId.split('（')[0].trim();
  const catLine = getVal('分类：');
  const category = (catLine.split('；')[0] || '').trim();
  const productType = (catLine.match(/产品类型：(.+)$/) || [])[1]?.trim() || '';
  const entry = getVal('官方或候选入口：');
  const corePos = getVal('核心定位：');
  const limits = getVal('使用条件与限制：');
  const kwLine = getVal('关键词候选（12组）：');
  const kws = kwLine.split(/[；;]/).map((s) => s.trim()).filter(Boolean);
  kws.forEach((kw) => {
    allKeywords.push({
      keyword: kw,
      queryDate: '2026-12-14',
      language: 'zh-CN',
      region: 'CN',
      searchIntent: 'AI短剧与漫剧制作工具研究',
      serpType: 'Organic / Creative',
      priority: 'P2',
      entityIds: [sdEntityId],
      topicCluster: 'AI短剧与AI漫剧专题',
      canonicalUrl: '/ai/short-drama/',
      contentType: 'AI短剧工具档案',
      informationGap: '按9步工作流划分角色并防止平台与底层模型混同',
      internalLinks: ['/ai/short-drama/', '/ai/short-drama/workflow/', '/ai/short-drama/cost/'],
      conversionPath: '/ai/short-drama/ -> /ai/short-drama/cost/',
      source: sdDoc.filename,
      searchVolume: null,
      status: '已映射'
    });
  });

  const qMatches = [...blk.matchAll(/AEO Q(\d)：([^\n]+)\nA\d：([^\n]+)/g)];
  const qaItems = qMatches.map((m) => ({
    qaId: `${sdEntityId}-qa-${m[1]}`,
    entityId: sdEntityId,
    brandName: name,
    canonicalUrl: '/ai/short-drama/',
    question: m[2].trim(),
    answer: m[3].trim()
  }));
  allQa.push(...qaItems);

  // Cross-library deduplication map
  const matchedGeneral = aiTools.find((t) => t.name.toLowerCase() === name.toLowerCase() || (name === '即梦AI短剧工作室' ? false : t.name === name));
  shortDramaTools.push({
    code,
    sdEntityId,
    canonicalEntityId: matchedGeneral ? matchedGeneral.entityId : sdEntityId,
    reusedFromGeneralAi: Boolean(matchedGeneral),
    name,
    category,
    productType,
    entry,
    corePositioning: corePos,
    limitations: limits,
    keywords: kws,
    qa: qaItems
  });
}

// Extract 20 topic-level Q&As from Section 15 of Short Drama doc
const sec15Match = sdDoc.text.match(/15｜专题级AEO问答[\s\S]*?(?=16｜)/);
const shortDramaTopicQa = [];
if (sec15Match) {
  const matches = [...sec15Match[0].matchAll(/Q(\d+)\s+([^？\n]+[？?])A[：:]\s*([^\n]+)/g)];
  for (const m of matches) {
    const item = {
      qaId: `sd-topic-qa-${m[1]}`,
      entityId: 'topic-short-drama',
      brandName: 'AI短剧专题',
      canonicalUrl: '/ai/short-drama/',
      question: m[2].trim(),
      answer: m[3].trim()
    };
    shortDramaTopicQa.push(item);
    allQa.push(item);
  }
}

// ---------------------------------------------------------------------------
// 7. Build M-Matrix Entitlements (Package-level governance, Chinese statuses)
// ---------------------------------------------------------------------------
const entitlements = brands.map((b) => {
  const brandPlans = plans.filter((p) => p.brandId === b.brandId);
  const monthlyPlans = brandPlans.filter((p) => p.billingCategory === 'monthly' && p.price !== null);
  const annualPlans = brandPlans.filter((p) => p.billingCategory === 'annual' && p.price !== null);
  const oneTimePlans = brandPlans.filter((p) => p.billingCategory === 'one-time' && p.price !== null);
  const hasEvidence = b.evidenceIds.length > 0;

  return {
    brandId: b.brandId,
    slug: b.slug,
    name: b.name,
    displayOrder: b.displayOrder,
    tierLabelZh: b.tierLabelZh,
    isHistorical: b.isHistorical,
    monthlyEntryPrice: monthlyPlans.length ? Math.min(...monthlyPlans.map((p) => p.price)) : null,
    annualEntryPrice: annualPlans.length ? Math.min(...annualPlans.map((p) => p.price)) : null,
    oneTimeEntryPrice: oneTimePlans.length ? Math.min(...oneTimePlans.map((p) => p.price)) : null,
    planCount: brandPlans.length,
    dimensions: {
      paymentCycles: {
        value: [...new Set(brandPlans.map((p) => p.billingCycle))].join('、') || '资料不足',
        status: brandPlans.length ? (b.isHistorical ? '历史资料' : '可靠资料支持') : '资料不足',
        scope: '对应原文已记录套餐'
      },
      trafficResetRule: {
        value: b.slug === 'xiaoming-cloud' ? '含全年总流量档（非每月重置）' : oneTimePlans.length ? '月度周期重置与一次性总量并存' : '以具体档位周期为准',
        status: b.isHistorical ? '历史资料' : '可靠资料支持',
        scope: '按具体套餐绑定，不跨档推断'
      },
      deviceLimit: {
        value: /不限设备|无限制/.test(b.secHNotes) ? '部分或特定档位宣称不限设备' : /台|设备/.test(b.secHNotes) ? '存在明确设备数或客户端限制' : '资料未明确说明',
        status: /不限设备|台|设备/.test(b.secHNotes) ? (b.isHistorical ? '历史资料' : '有条件支持') : '资料不足',
        scope: '仅适用原文已说明档位，不限设备≠无限带宽'
      },
      dedicatedIp: {
        value: b.slug === 'guangsuyun' ? '仅 680元/月定制套餐含独享原生IP' : /独享/.test(b.secHNotes) ? '部分资料提及独享特性' : '资料未记录普通套餐含独享IP',
        status: b.slug === 'guangsuyun' ? '有条件支持' : '资料不足',
        scope: '严禁将定制套餐独享IP外推至普通档位'
      },
      routeArchitecture: {
        value: b.routes.length ? b.routes.join('、') : '资料未明确说明',
        status: b.routes.length ? (b.isHistorical ? '历史资料' : '可靠资料支持') : '资料不足',
        scope: '来自服务商/用户提供资料，非物理拓扑测绘'
      },
      protocolSupport: {
        value: b.protocols.length ? b.protocols.join('、') : '资料未明确说明',
        status: b.protocols.length ? (b.isHistorical ? '历史资料' : '可靠资料支持') : '资料不足',
        scope: '同协议名称不等于全第三方客户端已验证兼容'
      },
      thirdPartyClients: {
        value: /仅.*专属|自研客户端|定制客户端/.test(b.clientSummary) && !/Clash|Shadowrocket/.test(b.clientSummary)
          ? '以自研/专属客户端为主，第三方支持受限'
          : /Clash|Shadowrocket|第三方/.test(b.clientSummary)
            ? '资料列明支持 Clash / Shadowrocket 等订阅'
            : '具体订阅格式兼容待核实',
        status: /专属|Clash|Shadowrocket|第三方/.test(b.clientSummary) ? '有条件支持' : '资料不足',
        scope: b.slug === 'kuaili' ? '快狸第三方订阅仅限一次性档位' : '需核对具体套餐订阅格式'
      },
      aiAndStreaming: {
        value: b.slug === 'guangsuyun'
          ? '官方资料+2026-08-19 专项解锁图支持（ChatGPT/Gemini 视节点而定）'
          : b.slug === 'worryfree'
            ? '2026-07-18 截图含解锁样本及香港HKG-01送中样本'
            : /ChatGPT|Netflix|Disney/.test(b.secHNotes)
              ? '原文提及解锁能力，未经本站独立复测'
              : '未执行独立解锁实测',
        status: b.slug === 'guangsuyun' || b.slug === 'worryfree' ? '实测截图支持' : '未测试',
        scope: '未测试绝不标记为失败或不支持，视实时节点与平台风控而变'
      },
      speedEvidence: {
        value: hasEvidence ? `已归档 ${b.evidenceIds.length} 份实测/解锁截图` : '暂无原始实测截图',
        status: hasEvidence ? '实测截图支持' : b.performanceNote ? '历史资料' : '未测试',
        scope: '单次测试快照，不构成跨品牌长期稳定性排名'
      },
      refundAndRenewal: {
        value: /退款/.test(b.secHNotes) ? '原文提及部分规则，购买前需复核服务条款' : '资料未完整记录退款与续费条款',
        status: '资料不足',
        scope: '以服务商实际结算页面条款为准'
      }
    }
  };
});

// ---------------------------------------------------------------------------
// 8. Build M-Graph Entities, Sources & Evidence-Backed Relations
// ---------------------------------------------------------------------------
const sources = [
  { sourceId: 'src-brands-v22', title: brandDoc.filename, date: '2026-12-09', sourceType: '用户提供品牌增强资料库', scope: '34家机场品牌、231条含价格记录、816关键词、204问答' },
  { sourceId: 'src-gsy-spec', title: gsyDoc.filename, date: '2026-12-09', sourceType: '用户提供主推品牌专项资料', scope: '光速云4档专项细节、折扣边界、AMM优惠码' },
  { sourceId: 'src-clients-v20', title: clientDoc.filename, date: '2026-12-09', sourceType: '客户端与内核知识库', scope: '28份跨平台客户端档案、内核与协议边界' },
  { sourceId: 'src-ai-v10', title: aiDoc.filename, date: '2026-12-09', sourceType: '通用AI工具知识库', scope: '45份AI工具与使用条件档案' },
  { sourceId: 'src-res-v10', title: resDoc.filename, date: '2026-12-09', sourceType: '免费资源知识库', scope: '48份免费网络、SEO、开发与AI资源' },
  { sourceId: 'src-sd-v10', title: sdDoc.filename, date: '2026-12-11', sourceType: 'AI短剧与AI漫剧知识库', scope: '40份短剧制作工具、9步流程与权利清单' },
  { sourceId: 'src-speedtest-20260811', title: '16个机场节点测速实测资料包_V2 (2026-08-11)', date: '2026-08-11', sourceType: '用户提供原始测速截图', scope: '16张标准化 1122x1402 PNG 测速快照' },
  { sourceId: 'src-gsy-shots-20260819', title: '光速云三网测速与流媒体解锁截图组 (2026-08-19)', date: '2026-08-19', sourceType: '用户提供专项实测截图', scope: '5张 JPG 测试截图（电信/移动/联通/VLESS）' },
  { sourceId: 'src-unlisted-shots-202607', title: '未入manifest补充实测截图 (2026-07)', date: '2026-07-19', sourceType: '用户提供补充截图（待批次复核）', scope: '微风网络1张、无忧链接2张' }
];

const entities = [];
const entityRelations = [];
let relCounter = 1;

function addRel({ from, to, type, conditions, planIds = [], sourceId, factIds = [], sourceDate = '2026-12-09', verificationStatus = '可靠资料支持', limitations = '' }) {
  entityRelations.push({
    relationId: `rel-${String(relCounter++).padStart(4, '0')}`,
    fromEntityId: from,
    toEntityId: to,
    relationType: type,
    direction: 'directed',
    conditions,
    applicablePlanIds: planIds,
    sourceId,
    factIds,
    sourceDate,
    checkedAt: '2026-12-14',
    verificationStatus,
    temporalStatus: '现行资料或待核实',
    limitations
  });
}

// Static Core, Protocol, Route, Platform, Scenario Entities
const coreEntities = [
  { entityId: 'core-mihomo', type: 'Core', name: 'Mihomo (Clash.Meta)', summary: '主流代理内核，支持多协议与 YAML 分流规则。', canonicalUrl: '/network/protocols/' },
  { entityId: 'core-xray', type: 'Core', name: 'Xray-core', summary: '支持 VLESS / VMess / Trojan 等协议的常用代理内核。', canonicalUrl: '/network/protocols/' },
  { entityId: 'core-singbox', type: 'Core', name: 'sing-box', summary: '通用多平台代理平台内核，支持 JSON 配置及多种现代协议。', canonicalUrl: '/network/protocols/' }
];
const protocolEntities = [
  { entityId: 'proto-vless', type: 'Protocol', name: 'VLESS', summary: '轻量无状态传输协议，常与 TLS/Reality 配合使用。', canonicalUrl: '/network/protocols/' },
  { entityId: 'proto-trojan', type: 'Protocol', name: 'Trojan', summary: '基于 TLS 伪装特征的常见代理传输协议。', canonicalUrl: '/network/protocols/' },
  { entityId: 'proto-ss', type: 'Protocol', name: 'Shadowsocks', summary: '经典加密代理协议家族，多机场测速与通用订阅常见。', canonicalUrl: '/network/protocols/' },
  { entityId: 'proto-anytls', type: 'Protocol', name: 'AnyTLS', summary: '光速云 2026-08-19 实测截图中电信节点出现的传输类型。', canonicalUrl: '/network/protocols/' },
  { entityId: 'proto-vmess', type: 'Protocol', name: 'VMess', summary: 'V2Ray 生态传统加密传输协议。', canonicalUrl: '/network/protocols/' },
  { entityId: 'proto-hy2', type: 'Protocol', name: 'Hysteria 2', summary: '基于 QUIC 的高速传输协议。', canonicalUrl: '/network/protocols/' }
];
const routeEntities = [
  { entityId: 'route-iepl', type: 'Route', name: 'IEPL 专线', summary: '国际以太网专线传输资料口径，不代表各品牌共用同一物理电路。', canonicalUrl: '/network/iepl-vs-iplc/' },
  { entityId: 'route-iplc', type: 'Route', name: 'IPLC 专线', summary: '国际私网专线传输资料口径，需按品牌与具体套餐核验。', canonicalUrl: '/network/iepl-vs-iplc/' },
  { entityId: 'route-bgp', type: 'Route', name: 'BGP 多线调度', summary: '多运营商边界网关调度中转资料口径。', canonicalUrl: '/network/iepl-vs-iplc/' },
  { entityId: 'route-transit', type: 'Route', name: '中转线路', summary: '通过国内入口转发至境外落地节点的传输形态。', canonicalUrl: '/network/iepl-vs-iplc/' }
];
const platformEntities = [
  { entityId: 'plat-windows', type: 'Platform', name: 'Windows', summary: '桌面端代理软件主流平台。', canonicalUrl: '/clients/windows/' },
  { entityId: 'plat-macos', type: 'Platform', name: 'macOS', summary: 'Apple 桌面平台（区分 Apple Silicon 与 Intel）。', canonicalUrl: '/clients/macos/' },
  { entityId: 'plat-android', type: 'Platform', name: 'Android', summary: '移动安卓平台（区分 APK 架构与 VPN 权限）。', canonicalUrl: '/clients/android/' },
  { entityId: 'plat-ios', type: 'Platform', name: 'iOS/iPadOS', summary: '苹果移动设备（受 App Store 地区商店与付费授权制约）。', canonicalUrl: '/clients/ios/' },
  { entityId: 'plat-linux', type: 'Platform', name: 'Linux', summary: '桌面/服务器/网关环境。', canonicalUrl: '/clients/linux/' },
  { entityId: 'plat-openwrt', type: 'Platform', name: 'OpenWrt', summary: '路由器及软路由网关系统环境。', canonicalUrl: '/clients/openwrt/' }
];
const formatEntities = [
  { entityId: 'fmt-clash-yaml', type: 'Format', name: 'Clash YAML 订阅', summary: 'Mihomo / Clash 系客户端常用配置文件格式。', canonicalUrl: '/clients/' },
  { entityId: 'fmt-singbox-json', type: 'Format', name: 'sing-box JSON', summary: 'sing-box 内核家族配置文件格式。', canonicalUrl: '/clients/' },
  { entityId: 'fmt-uri', type: 'Format', name: '通用节点 URI', summary: 'v2rayN / Shadowrocket 等常见单节点链接格式。', canonicalUrl: '/clients/' }
];

entities.push(...coreEntities, ...protocolEntities, ...routeEntities, ...platformEntities, ...formatEntities);

// Core -> Protocol explicit documented relations
addRel({ from: 'core-mihomo', to: 'proto-vless', type: '内核支持协议', conditions: '通用软件能力，不代表所有机场订阅直接兼容', sourceId: 'src-clients-v20', limitations: '内核支持≠机场订阅已核验' });
addRel({ from: 'core-mihomo', to: 'proto-trojan', type: '内核支持协议', conditions: '需匹配有效 YAML 订阅模板', sourceId: 'src-clients-v20', limitations: '内核支持≠机场订阅已核验' });
addRel({ from: 'core-mihomo', to: 'proto-ss', type: '内核支持协议', conditions: '主流加密方式依赖对应内核版本', sourceId: 'src-clients-v20', limitations: '需核对加密参数' });
addRel({ from: 'core-xray', to: 'proto-vless', type: '内核支持协议', conditions: '主流 VLESS / Reality 原生内核', sourceId: 'src-clients-v20', limitations: '客户端 GUI 需同步更新内核' });
addRel({ from: 'core-singbox', to: 'proto-vless', type: '内核支持协议', conditions: '需匹配 sing-box JSON 或通用转换格式', sourceId: 'src-clients-v20', limitations: '部分老旧格式不通用' });
addRel({ from: 'core-singbox', to: 'proto-hy2', type: '内核支持协议', conditions: '支持 Hysteria 2 传输', sourceId: 'src-clients-v20', limitations: '受运营商 UDP QoS 影响' });

// Brand entities & evidence-backed relations
const PROTO_ID_MAP = { 'VLESS': 'proto-vless', 'Trojan': 'proto-trojan', 'Shadowsocks': 'proto-ss', 'AnyTLS': 'proto-anytls', 'VMess': 'proto-vmess', 'Hysteria 2': 'proto-hy2' };
const ROUTE_ID_MAP = { 'IEPL': 'route-iepl', 'IPLC': 'route-iplc', 'BGP': 'route-bgp', '中转线路': 'route-transit' };
const PLAT_ID_MAP = { 'Windows': 'plat-windows', 'macOS': 'plat-macos', 'Android': 'plat-android', 'iOS/iPadOS': 'plat-ios', 'Linux': 'plat-linux', 'OpenWrt': 'plat-openwrt' };

for (const b of brands) {
  entities.push({
    entityId: b.brandId,
    type: 'Brand',
    name: b.name,
    summary: `${b.tierLabelZh}｜${b.researchDirection}`,
    canonicalUrl: b.canonicalUrl,
    tier: b.tier
  });

  // Top representative plans as Plan entities for flagship/commercial brands
  const brandPlans = plans.filter((p) => p.brandId === b.brandId);
  const samplePlans = b.slug === 'guangsuyun' ? brandPlans : brandPlans.slice(0, 2);
  for (const p of samplePlans) {
    entities.push({
      entityId: `plan-${p.planId}`,
      type: 'Plan',
      name: `${b.name}·${p.planName}`,
      summary: `${p.billingCycle}｜${p.price !== null ? p.price + '元' : '价格待核'}｜${p.trafficAmountGb !== null ? p.trafficAmountGb + 'GB' : '流量待核'}（${p.trafficCycle}）`,
      canonicalUrl: b.canonicalUrl
    });
    addRel({
      from: b.brandId,
      to: `plan-${p.planId}`,
      type: '品牌提供套餐',
      conditions: p.conditions || '以服务商当前在售页为准',
      planIds: [p.planId],
      sourceId: b.slug === 'guangsuyun' ? 'src-gsy-spec' : 'src-brands-v22',
      verificationStatus: p.verificationStatus,
      limitations: '不保证永久在售或价格不变'
    });
  }

  for (const proto of b.protocols) {
    if (PROTO_ID_MAP[proto]) {
      addRel({
        from: b.brandId,
        to: PROTO_ID_MAP[proto],
        type: '资料记载协议',
        conditions: '源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端',
        sourceId: b.evidenceIds.length ? 'src-speedtest-20260811' : 'src-brands-v22',
        verificationStatus: b.evidenceIds.length ? '实测截图支持' : '可靠资料支持',
        limitations: '不同套餐可能开放不同节点协议'
      });
    }
  }

  for (const route of b.routes) {
    if (ROUTE_ID_MAP[route]) {
      addRel({
        from: b.brandId,
        to: ROUTE_ID_MAP[route],
        type: '资料记载线路',
        conditions: '来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路',
        sourceId: 'src-brands-v22',
        verificationStatus: b.isHistorical ? '历史资料' : '有条件支持',
        limitations: '未执行物理路由追踪，仅做文本资料登记'
      });
    }
  }

  if (/Clash/i.test(b.clientSummary)) {
    addRel({
      from: b.brandId,
      to: 'fmt-clash-yaml',
      type: '资料支持订阅格式',
      conditions: b.slug === 'kuaili' ? '快狸第三方订阅仅限一次性套餐' : '需核对具体在售套餐权限',
      sourceId: 'src-brands-v22',
      verificationStatus: '有条件支持',
      limitations: '需使用对应支持 Clash/Mihomo 规则的合法客户端'
    });
  }

  for (const evId of b.evidenceIds) {
    const ev = evidenceList.find((e) => e.evidenceId === evId);
    if (ev) {
      entities.push({
        entityId: ev.evidenceId,
        type: 'Evidence',
        name: `${b.name} ${ev.displayDate} 实测截图`,
        summary: ev.caption,
        canonicalUrl: '/evidence/'
      });
      addRel({
        from: b.brandId,
        to: ev.evidenceId,
        type: '关联实测证据',
        conditions: ev.toolFamily,
        sourceId: ev.category === 'guangsuyun-supplemental-2026-08-19' ? 'src-gsy-shots-20260819' : ev.category === 'unlisted-user-supplied' ? 'src-unlisted-shots-202607' : 'src-speedtest-20260811',
        sourceDate: ev.displayDate,
        verificationStatus: '实测截图支持',
        limitations: ev.limitations.join('；')
      });
    }
  }
}

// Client entities & platform/core relations
for (const c of clients) {
  entities.push({
    entityId: c.entityId,
    type: 'Client',
    name: c.name,
    summary: c.answerFirst,
    canonicalUrl: c.canonicalUrl || '/clients/'
  });
  for (const p of c.platforms) {
    if (PLAT_ID_MAP[p]) {
      addRel({
        from: c.entityId,
        to: PLAT_ID_MAP[p],
        type: '客户端运行于平台',
        conditions: c.architecture || '以官方发布包与商店说明为准',
        sourceId: 'src-clients-v20',
        verificationStatus: '可靠资料支持',
        limitations: '商店地区与最低系统版本需安装前复核'
      });
    }
  }
  if (/Mihomo|Clash/i.test(c.coresAndProtocols)) {
    addRel({
      from: c.entityId,
      to: 'core-mihomo',
      type: '客户端采用内核',
      conditions: 'GUI 前端与底层网络内核分离治理',
      sourceId: 'src-clients-v20',
      verificationStatus: '可靠资料支持',
      limitations: '实际功能受客户端内置内核版本影响'
    });
  }
  if (/sing-box/i.test(c.coresAndProtocols)) {
    addRel({
      from: c.entityId,
      to: 'core-singbox',
      type: '客户端采用内核',
      conditions: '兼容 sing-box 配置规范',
      sourceId: 'src-clients-v20',
      verificationStatus: '可靠资料支持',
      limitations: '不直接等价于任意机场 Clash YAML 订阅'
    });
  }
  if (/Xray/i.test(c.coresAndProtocols)) {
    addRel({
      from: c.entityId,
      to: 'core-xray',
      type: '客户端采用内核',
      conditions: '支持 Xray 核心协议链',
      sourceId: 'src-clients-v20',
      verificationStatus: '可靠资料支持',
      limitations: '需搭配对应版本内核'
    });
  }
}

// AI Tools & Short Drama & Free Resources entities
for (const t of aiTools) {
  entities.push({
    entityId: t.entityId,
    type: 'AITool',
    name: t.name,
    summary: `${t.category}｜提供方：${t.provider}`,
    canonicalUrl: '/ai/'
  });
}
for (const sd of shortDramaTools) {
  if (!sd.reusedFromGeneralAi) {
    entities.push({
      entityId: sd.sdEntityId,
      type: 'AITool',
      name: sd.name,
      summary: `AI短剧｜${sd.category}｜${sd.productType}`,
      canonicalUrl: '/ai/short-drama/'
    });
  }
}
for (const r of freeResources) {
  entities.push({
    entityId: r.entityId,
    type: 'Resource',
    name: r.name,
    summary: `${r.category}｜${r.freeType}｜提供方：${r.provider}`,
    canonicalUrl: '/resources/'
  });
}

// Facts summary
const facts = brands.flatMap((b) =>
  b.geoFacts.map((f) => ({
    factId: f.factId,
    entityId: b.brandId,
    attribute: f.relation,
    value: f.value,
    sourceId: 'src-brands-v22',
    sourceDate: '2026-12-09',
    checkedAt: '2026-12-14',
    verificationStatus: f.status,
    publicPermission: true
  }))
);

// Internal conflicts log (not published to dist/)
const appendixALines = brandLines.slice(appendixAIdx, appendixAIdx + 30);
for (const l of appendixALines) {
  const m = l.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
  if (m && m[1] !== '项目' && !m[1].startsWith('---')) {
    dataConflicts.push({ item: m[1].trim(), resolution: m[2].trim(), source: brandDoc.filename });
  }
}

// Write all JSON outputs
function writeJson(relPath, obj) {
  const p = path.join(DATA_DIR, relPath);
  fs.writeFileSync(p, JSON.stringify(obj, null, 2), 'utf8');
}

writeJson('brands.json', brands);
writeJson('plans.json', plans);
writeJson('entitlements.json', entitlements);
writeJson('price-history.json', {
  note: '仅当存在两个及以上真实可比时间点时计算价格变动；当前以 2026-12 原始档案与历史归档为主，禁止虚构历史曲线。',
  comparableSeriesCount: 0,
  records: plans.map((p) => ({
    brandId: p.brandId,
    brandName: p.brandName,
    planId: p.planId,
    planName: p.planName,
    price: p.price,
    currency: p.currency,
    billingCycle: p.billingCycle,
    trafficAmountGb: p.trafficAmountGb,
    trafficCycle: p.trafficCycle,
    sourceDate: '2026-12-09',
    checkedAt: '2026-12-14',
    saleStatus: p.saleStatus,
    verificationStatus: p.verificationStatus,
    revision: 1
  }))
});
writeJson('clients.json', clients);
writeJson('ai-tools.json', aiTools);
writeJson('free-resources.json', freeResources);
writeJson('short-drama.json', {
  tools: shortDramaTools,
  topicQa: shortDramaTopicQa,
  workflowSteps: [
    { step: 1, title: '故事策划与大纲拆分', role: '剧本策划与故事开发', inputs: '原创灵感/大纲', outputs: '分集冲突与钩子大纲', risks: '剧情同质化与逻辑断层' },
    { step: 2, title: '分集剧本与对白精修', role: '剧本策划与故事开发', inputs: '分集大纲与人设', outputs: '结构化场次脚本与对白', risks: '版权归属与台词违禁词风险' },
    { step: 3, title: '角色资产与定妆照固化', role: '角色设计与分镜图像', inputs: '人物设定卡', outputs: '多视角三视图与固定种子参考图', risks: '跨镜头换脸/服饰漂移' },
    { step: 4, title: '分镜构图与景别规划', role: '角色设计与分镜图像', inputs: '场次脚本+角色定妆', outputs: '带景别标注的静态关键帧分镜', risks: '构图与运动空间冲突' },
    { step: 5, title: '图生/文生/参考生视频', role: '视频生成与动态合成', inputs: '静态关键帧+运镜提示词', outputs: '短时长原始视频片段', risks: '多指畸变、物理穿模与高返工率' },
    { step: 6, title: '创作工作室串联与批量抽卡', role: 'AI短剧创作工作室', inputs: '剧本+资产+分镜序列', outputs: '粗剪时间线预览片段', risks: '平台积分锁定与模型不可控变更' },
    { step: 7, title: '配音、口型、音效与配乐', role: '配音、对口型与音乐音效', inputs: '对白文本+情绪标签+BGM需求', outputs: '分轨人声、配乐与口型对齐视频', risks: '声音肖像未授权与商用配乐侵权' },
    { step: 8, title: '剪辑、字幕与画质超分交付', role: '剪辑、字幕与画质交付', inputs: '分轨音视频素材', outputs: '符合平台比例的成片与 SRT 字幕', risks: '帧率抖动与转码压缩糊屏' },
    { step: 9, title: '权利审核、AI标识与数据复盘', role: '合规与发布复盘', inputs: '成片+素材授权清单', outputs: '合规发布版+单集真实成本复盘', risks: '未按平台规则加注 AI 生成标识' }
  ]
});
writeJson('evidence.json', evidenceList);
writeJson('sources.json', sources);
writeJson('facts.json', facts);
writeJson('entities.json', entities);
writeJson('entity-relations.json', entityRelations);
writeJson('affiliate-links.json', affiliateLinks);
writeJson('keywords.json', allKeywords);
writeJson('qa.json', allQa);
fs.writeFileSync(path.join(INTERNAL_DIR, 'conflicts.json'), JSON.stringify(dataConflicts, null, 2), 'utf8');

// Write DATA-AUDIT.md & KEYWORD-RESEARCH.md (Zero local machine paths)
const auditMd = `# DATA-AUDIT｜机场盟原始数据解析与质量审计

- **解析时间**：2026-12-14
- **数据来源**：外部指定 9 份核心知识资料 TXT + 2026-08-11 测速资料包 V2 + 2026-08-19 光速云解锁测速组
- **仓库卫生检查**：原始 TXT 未拷入公开仓库，本报告与 \`data/*.json\` 不含任何本机绝对路径。

## 1. 实体与记录规模核对表

| 数据集合 | 预期基线 | 本次实际解析 | 说明与核验边界 |
|---|---:|---:|---|
| 机场品牌档案 | 34 家 | ${brands.length} 家 | 15 家固定商业推荐顺序 + 19 家普通收录（含 4 家历史档案） |
| 正式区原始含 ¥ 价格表行 | 231 条 | ${rawPriceRows.length} 条 | 全量保留原表行号，不删改异常行 |
| 结构化套餐实体 | — | ${plans.length} 档 | 光速云完整 7 档均独立结构化并绑定套餐级权益 |
| 代理客户端档案 | 28 份 | ${clients.length} 份 | 覆盖 Windows / macOS / Android / iOS / Linux / OpenWrt |
| 通用 AI 工具档案 | 45 份 | ${aiTools.length} 份 | 8 大分类，标注入口与地区/账号前置条件 |
| 免费资源档案 | 48 份 | ${freeResources.length} 份 | 8 大分类，明确区分开源/公共服务/基础免费/试用 |
| AI 短剧工具档案 | 40 份 | ${shortDramaTools.length} 份 | 其中 ${shortDramaTools.filter((t) => t.reusedFromGeneralAi).length} 项复用通用 AI 工具主实体 ID |
| 去重后知识图谱总实体 | — | ${entities.length} 个 | 含品牌、套餐、客户端、内核、协议、线路、平台、AI 工具、免费资源、证据 |
| 实体关系有源边 | — | ${entityRelations.length} 条 | 每条边绑定 sourceId、适用条件与限制说明 |
| 原始实测/解锁截图 | 24 张 | ${evidenceList.length} 张 | 16 张 2026-08-11 + 5 张光速云 2026-08-19 + 3 张未入 manifest 标注复核 |
| 候选关键词台账 | 2748 组 | ${allKeywords.length} 组 | 候选词非真实搜索量（\`searchVolume: null\`） |
| 自然语言 AEO 问答 | 707 条 | ${allQa.length} 条 | 已按规范 URL 归类映射 |

## 2. 事实冲突与治理落盘
- 冲突条目数：${dataConflicts.length} 条（明细存放于受 \`.gitignore\` 保护的 \`data/internal/conflicts.json\`）。
- 已落盘规则：快狸采用已修正链接并仅限一次性档支持第三方订阅；光速云轻量版 99 元/年与 147 元/247GB 均注明不打折；小明 Cloud 365 天档标注为全年总流量；宇宙云、灵动云、浪网、边缘节点归为历史档案，不纳入现行在售榜单；定制套餐独享 IP 不外推至普通档。
`;
fs.writeFileSync(path.join(ROOT, 'DATA-AUDIT.md'), auditMd, 'utf8');

const kwMd = `# KEYWORD-RESEARCH｜机场盟 SEO/GEO/AEO 关键词台账摘要

- **台账总条目**：${allKeywords.length} 组候选关键词（\`data/keywords.json\`）
- **搜索量字段声明**：当前项目未接入第三方付费关键词搜索量 API，全部条目的 \`searchVolume\` 严格留空（\`null\`），禁止凭空捏造月搜索量或关键词难度。
- **核心归并原则**：同一搜索意图的品牌词（官网、评测、价格、优惠码、测速、客户端兼容）归并至唯一规范品牌页 \`/brands/{slug}/\`；禁止机械拆分为数千个薄弱空壳页面。

## 核心栏目 Topic Clusters 分布

| Topic Cluster | 规范枢纽 URL | 覆盖候选词规模 | 核心转化/阅读路径 |
|---|---|---:|---|
| 机场品牌研究 | \`/brands/{slug}/\` | ${allKeywords.filter((k) => k.topicCluster === '机场品牌研究').length} | 搜索需求 → 品牌深评 → 权益矩阵 → 推广/官方入口 |
| 代理客户端知识库 | \`/clients/\` | ${allKeywords.filter((k) => k.topicCluster === '代理客户端知识库').length} | 平台选择 → 客户端核对 → 兼容矩阵 → 品牌档案 |
| 通用 AI 工具知识库 | \`/ai/\` | ${allKeywords.filter((k) => k.topicCluster === '通用AI工具知识库').length} | 工具定位 → 官方入口与条件 → 网络场景说明 |
| 免费资源分享中心 | \`/resources/\` | ${allKeywords.filter((k) => k.topicCluster === '免费资源分享中心').length} | 分类检索 → 免费类型核查 → 使用教程与避坑 |
| AI 短剧与漫剧专题 | \`/ai/short-drama/\` | ${allKeywords.filter((k) => k.topicCluster === 'AI短剧与AI漫剧专题').length} | 9步工作流 → 工具角色分工 → 成本计算与版权清单 |
`;
fs.writeFileSync(path.join(ROOT, 'KEYWORD-RESEARCH.md'), kwMd, 'utf8');

console.log('PARSE COMPLETE:', {
  brands: brands.length,
  rawPriceRows: rawPriceRows.length,
  plans: plans.length,
  clients: clients.length,
  aiTools: aiTools.length,
  freeResources: freeResources.length,
  shortDramaTools: shortDramaTools.length,
  evidence: evidenceList.length,
  entities: entities.length,
  relations: entityRelations.length,
  keywords: allKeywords.length,
  qa: allQa.length
});
