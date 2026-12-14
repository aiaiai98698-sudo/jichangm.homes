<div align="center">
  <img src="docs/public/brand/logo.svg" alt="机场盟 Logo" width="192" height="36" />
  <h1>机场盟 · jichangm.homes</h1>
  <p><strong>汇聚网络知识，连接更多选择。</strong></p>
  <p>中文机场推荐与多品牌网络服务研究门户（Mosaic Network · 网络矩阵编辑风）</p>

  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6-314D86?style=flat-square" alt="VitePress 1.6" />
    <img src="https://img.shields.io/badge/Vue-3.5-263B64?style=flat-square" alt="Vue 3.5" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-314D86?style=flat-square" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Node-%3E%3D20_(v22)-263550?style=flat-square" alt="Node 22" />
    <img src="https://img.shields.io/badge/Pagefind-zh--cn_(71k_words)-314D86?style=flat-square" alt="Pagefind zh-cn" />
    <img src="https://img.shields.io/badge/Indexable-true-D48754?style=flat-square" alt="Indexable: true" />
    <img src="https://img.shields.io/badge/Handcrafted_Guides-55-263B64?style=flat-square" alt="55 Handcrafted Guides" />
    <img src="https://img.shields.io/badge/Viewports-10_Verified-314D86?style=flat-square" alt="10 Viewports Verified" />
    <img src="https://img.shields.io/badge/Prelaunch_SEO_V6.0-PASS-263550?style=flat-square" alt="Prelaunch SEO V6.0 PASS" />
  </p>

  <p>
    <a href="#核心定位与视觉基因">核心定位</a> ·
    <a href="#九大原创工程体系">九大原创工程</a> ·
    <a href="#核实数据与内容规模">核实规模</a> ·
    <a href="#仓库目录结构">目录结构</a> ·
    <a href="#本地开发构建与验收命令">本地与验收命令</a> ·
    <a href="#质量审计与实验室性能基线">质量与性能基线</a> ·
    <a href="#生产部署与公网索引上线">部署上线</a>
  </p>
</div>

---

## 核心定位与视觉基因

- **正式域名**：[jichangm.homes](https://jichangm.homes)
- **品牌定位**：中文机场推荐与多品牌网络服务研究门户，基于统一结构化数据底座构建「搜索需求 → 品牌发现 → 知识关系 → 权益比较 → 深度评测 → 消费研究 → 自主决策」完整路径。
- **「盟」边界声明**：「盟」指品牌档案、套餐权益、代理客户端、线路协议、实测证据、AI 工具与免费资源之间的结构化信息连接，**不代表本站与收录品牌存在真实商业联盟、官方合作、认证或担保关系**；商业推荐与编辑研究严格分离。
- **视觉系统（Mosaic Network · 网络矩阵编辑风）**：拒绝默认文档模板与全站千篇一律卡片，通过精确网格、可控轻量 SVG 矩阵与多态研究视图呈现信息：

| Design Token | 色值 | 工程语义 |
|---|---|---|
| 主背景 `--mosaic-bg` | `#F9FAFC` | 全局编辑阅读底色与网格衬底 |
| 内容纯白 `--mosaic-surface` | `#FFFFFF` | 文章容器、矩阵表格与详情卡片 |
| 联合主蓝 `--mosaic-primary` | `#314D86` | 品牌主识别、导航高亮与核心交互 |
| 旗舰深蓝 `--mosaic-flagship` | `#263B64` | 首页旗舰展示区与权威摘要面板 |
| 深墨蓝 `--mosaic-ink` | `#263550` | 标题层级、实体节点与对比锚点 |
| 琥珀铜 `--mosaic-accent` | `#D48754` | 品牌视觉强调与结构提示（不代表评级认证） |
| 专业报告暗底 `--mosaic-report-bg` | `#101827` | 性能证据面板与深色研究报告视图 |

---

## 九大原创工程体系

| 工程代号 | 模块定位 | 规范路由 | 已实现核心能力 |
|---|---|---|---|
| **M-Alliance** | 多品牌档案与固定商业精选 | `/brands/` · `/recommend/` | 收录 34 家机场品牌（固定 15 家商业推荐顺序 + 19 家普通收录含 4 份历史档案），光速云（首页固定 4 档代表套餐 + 完整页 7 档套餐）保持第一主推地位，14 家商业精选全部升级 A 级深评 |
| **M-Graph** | 实体知识关系图谱 | `/graph/` | 数据驱动的 276 实体与 216 条有源关系边（严格区分品牌技术记载与已验证兼容/物理共享），支持按实体类型/关系筛选、证据溯源面板与纯静态 HTML 兜底阅读 |
| **M-Matrix** | 跨品牌套餐权益对照矩阵 | `/matrix/` | 覆盖套餐价格、设备并发、客户端支持、线路、协议与 AI/流媒体条件，明确区分未知/未测试与不支持，并严格绑定套餐级权益边界 |
| **M-Portfolio** | 网络方案组合与预算研究 | `/portfolio/` · `/compare/` | 纯本地计算实际初始付款、月付年化预算、年付折合月价及一次性流量单价（不同周期与不同账户流量分开统计，不重复计入，状态仅存 `localStorage`） |
| **M-Review** | 全品牌原创深度评测体系 | `/brands/{slug}/` | 全站 34 品牌独立页面 + 对比专题，包含真实价格、周期、协议、限制说明、FAQ 与合规 `nofollow sponsored noopener` 商业披露 |
| **M-Connect** | 客户端、内核与协议关联 | `/clients/` · `/network/` | 覆盖 6 大平台（Windows / macOS / Android / iOS / Linux / OpenWrt）28 款代理客户端档案与核心/协议/订阅格式多维筛选 |
| **M-Evidence** | 性能证据与实测图片资产 | `/evidence/` · `/benchmark/` | 原生 WebP `<picture>` 展示 + `<dialog>` 无损原图灯箱，区分历史文字测速与已归档测速解锁批次图片，动态叠加站点水印 |
| **M-Knowledge** | 网络技术百科、故障与风险 | `/network/` · `/guides/` · `/diagnostics/` · `/intel/` | IEPL/IPLC/BGP、协议原理、分流与 DNS 故障诊断、长期订阅与虚假测速风险指南（Answer-First 结构） |
| **M-Creator** | AI 工具、AI 短剧与免费资源 | `/ai/` · `/ai/short-drama/` · `/resources/` | 45 款通用 AI 工具、40 款短剧/漫剧工具、9 步制作工作流、单集返工预算计算器及 48 份免费资源合规档案 |

---

## 核实数据与内容规模

> 以下全部数据均经构建脚本、内容深度校验及搜索引擎上线前审计实际核实，未使用占位估数：

| 数据与内容资产维度 | 实际核实规模 | 对应数据文件 / 校验脚本 / 路由入口 |
|---|---:|---|
| 静态 HTML 构建产物 | **87** 页（`sitemap.xml` 收录 **85** 个规范 URL；`404.html` 与 `/search/` 标记 `noindex, nofollow` 并排除） | `docs/.vitepress/dist/` |
| 精写长文专题与重点深评 | **55** 篇（**40** 篇一级/二级万字专题 ≥ 10,511 字、均长 11,048 字 + **14** 家商业品牌 A 级深评 ≥ 6,365 字 + 首页导读 4,270 字，总计 **577,029** 可见字） | `scripts/verify-content-depth.mjs` |
| 机场品牌独立档案 | **34** 家（15 家固定商业推荐 + 19 家普通收录，含 4 份历史停更档案） | `data/brands.json` · `/brands/` |
| 原始含价套餐记录 | **231** 条（区分在售核验态与历史价格记录） | `data/plans.json` · `/pricing/` |
| 代理客户端档案 | **28** 份（覆盖 6 大操作系统平台） | `data/clients.json` · `/clients/` |
| AI 工具 / 短剧 / 免费资源 | **45** 款通用 AI / **40** 款 AI 短剧工具 / **48** 份免费资源 | `/ai/` · `/ai/short-drama/` · `/resources/` |
| 知识图谱规模 | **276** 去重实体 · **216** 条有源关系边 · **2,748** 候选关键词（`searchVolume: null`）· **707** 条问答 | `data/entities.json` · `/graph/` |
| 实测与解锁证据图像 | **24** 张原图（`38.74 MB` 无损留存）+ **24** 张等分辨率 WebP（`5.72 MB`，体积减少 85%）+ 原图灯箱 | `docs/public/evidence/` · `/evidence/` |
| 社交分享封面图 | `1200×630` 矢量 SVG + PNG（统一注入 `og:image` 与 `twitter:card`） | `docs/public/og/default.png` |
| Pagefind 中文全文检索 | **85** 个公开主体页 · **70,999** 词条 · `分类` 原生分面过滤 · 17 组核心查询 19–70 命中 | `docs/.vitepress/dist/pagefind/` |

---

## 仓库目录结构

```text
.
├── .gitignore                  # 排除 node_modules、构建产物 dist/cache、.env 与 data/internal/
├── .node-version               # 固定为 22，适配 Cloudflare Pages 零配置自动识别 Node 22
├── PROJECT_IDENTITY.json       # 全站统一身份（域名、主推品牌、固定商业顺序、indexable 默认态）
├── package.json                # Node >= 20 引擎约束与全部构建/审计/验真脚本入口
├── data/                       # 统一结构化 JSON 底座与轻量视图裁片（ui-brands-lite / ui-plans-lite）
├── deployment/apache/          # Apache 生产部署配置（.htaccess 与 vhost-example.conf）
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts           # VitePress 配置、动态 indexable 切换、JSON-LD（含中文 BreadcrumbList）
│   │   └── theme/              # Mosaic 原创主题、CSS Tokens、异步交互组件与响应式双 TOC 布局
│   ├── public/                 # robots.txt、_headers、品牌 SVG 套件、OG PNG 与 24 组双版本证据图
│   ├── recommend/              # 机场推荐与分类体系入口
│   ├── brands/                 # 34 家机场品牌档案与光速云旗舰深评
│   ├── matrix/                 # 跨品牌权益对比矩阵专题
│   ├── portfolio/              # 网络方案组合预算研究
│   ├── clients/                # 28 款代理客户端中心与平台兼容指南
│   ├── network/                # 线路协议百科、图谱（/graph/）、实测证据（/evidence/）
│   ├── guides/                 # 新手教程、故障诊断（/diagnostics/）与风险情报（/intel/）
│   └── ai/                     # AI 工具库、AI 短剧专题与免费资源（/resources/）
├── reports/                    # 全站深度校验、预防性 SEO V2.0、上线前 V6.0 与浏览器验收报告
└── scripts/                    # 数据解析、轻量裁片、媒体 WebP 化、深度校验、SEO/上线前审计与 IndexNow
```

---

## 本地开发、构建与验收命令

> 环境要求：**Node.js >= 20**（推荐使用 `.node-version` 指定的 **Node 22**）。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新开发预览
npm run dev

# 3. 生产级静态构建（轻量裁片 + VitePress SSG + 真实 lastmod Sitemap/RSS/_headers + Pagefind zh-cn）
npm run build

# 4. 启动构建产物本地预览
npm run preview

# 5. 一键全链路验收（build + 数据校验 + 万字深度校验 + SEO 审计 + 10 视口浏览器实测）
npm run verify

# 6. 上线前搜索引擎基础设施 V6.0 四门禁审计（robots / headers / canonical / JSON-LD / 45 爬虫模拟）
npm run audit:prelaunch

# 7. 若新增测速/解锁原图，通过本地 Chromium 生成等尺寸 WebP 展示版与 1200x630 OG PNG
npm run optimize:media

# 8. IndexNow 提交工具（默认安全 --dry-run，不发送外部网络请求）
npm run indexnow

# 9. 如需临时构建禁止收录的测试预演版本
INDEXABLE=false npm run build
```

---

## 质量审计与实验室性能基线

- **结构化数据与深度校验**：`npm run verify:data` 与 `npm run verify:depth` 全量通过（0 缺失品牌/套餐字段、0 未解析 Markdown `**` 残留、0 同页重复 `<h2>`、全站 0 机器绝对路径泄露）。
- **SEO / GEO / AEO 审计**：`npm run audit:seo` 0 错误通过（全站 `FAQPage` JSON-LD 与可见 DOM 逐字同步，`BreadcrumbList` 节点全中文化，不虚构 `AggregateRating`）；`npm run audit:prelaunch` 四门禁（A 基础设施、B 索引/Canonical/Meta、C 结构化数据/内链/死链、D 45 次多搜索引擎与 AI 爬虫 UA 模拟探测）全部 `PASS`。
- **真实浏览器 10 视口验收（`npm run verify:browser`）**：覆盖 `320px`、`375px`、`390px`、`430px`、`768px`、`820px`、`1024px`、`1280px`、`1440px`、`1920px`，结果均为 `0` 横向溢出、`0` 破损图片、`0` 控制台与页面异常，核心交互（M-Graph、M-Matrix、M-Portfolio、M-Connect、Pagefind 中文搜索、短剧成本计算器）6/6 实测通过。
- **本地实验室 Core Web Vitals 观察值**（仅代表本地静态预览服务测得数据，非公网真实用户 CrUX 现场数据）：
  - **TTFB**：约 `1 ms`
  - **LCP**：`212 ms – 264 ms`
  - **CLS**：`0`
  - **JS 分包治理**：最大客户端 chunk 远低于 `500 kB` 阈值（重型交互组件已按需异步加载）。

---

## 生产部署与公网索引上线

仓库默认启用生产级公网索引配置（遵循 `process.env.INDEXABLE !== 'false'`）：
- `docs/public/robots.txt` 默认输出 `Allow: /` 与 `Sitemap: https://jichangm.homes/sitemap.xml`。
- `docs/public/_headers` 输出全站安全响应头与分级缓存策略（含 `/robots.txt`、`sitemap.xml`、`/assets/*`、`/evidence/*`），**不含任何 `X-Robots-Tag: noindex`**。
- `404.html` 与 `/search/` 页固定输出 `noindex, nofollow`，避免搜索结果页与错页污染索引。

### 方式一：Cloudflare Pages（零配置直连推荐）

仓库已内置 `.node-version`（`22`）、`package.json` `"engines": { "node": ">=20" }` 与 `docs/public/_headers`，直接在 Cloudflare Dashboard 绑定本仓库即可自动构建上线：

1. 登录 Cloudflare Pages → **Create application** → **Connect to Git**，选择本仓库（`main` 分支）。
2. 构建配置填写：
   - **Framework preset**：`VitePress`（或 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`docs/.vitepress/dist`
   - **Node version**：自动读取 `.node-version`（`22`），无需手动配置环境变量。
3. （可选）站长验证码与 IndexNow 零占位环境变量钩子（未设置时不输出无效标签）：
   - `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA`
   - `INDEXNOW_KEY`
4. 在 **Custom domains** 绑定正式域名 `jichangm.homes` 并启用 HTTPS。

### 方式二：Apache 静态服务器部署

1. 在构建机或 CI 执行 `npm ci && npm run build`。
2. 将 `docs/.vitepress/dist/` 全量上传至站点 `DocumentRoot`。
3. 参考 `deployment/apache/vhost-example.conf` 与 `deployment/apache/.htaccess` 启用 HTTPS 规范跳转、目录式 Clean URLs、正确 404 状态码、Gzip/Brotli 压缩及缓存头。

### 大体积媒体仓库推送 GitHub（标准缓冲参数）

由于 `docs/public/evidence/` 包含高清无损测试留存原图与 WebP 展示图，向 GitHub 推送时请保持 HTTPS 缓冲与 HTTP/1.1 参数：

```bash
git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push -u origin main
```

### 上线后公网验证与站长提交

```bash
# 1. 验证正式域名与索引控制头（确认返回 HTTP 200 且无 X-Robots-Tag: noindex）
curl -sI https://jichangm.homes/
curl -sI https://jichangm.homes/robots.txt
curl -sI https://jichangm.homes/sitemap.xml

# 2. 确认全站公网可访问后，如需使用 IndexNow 推送最新 URL（需配置与公网托管一致的 INDEXNOW_KEY）
INDEXNOW_KEY=<your-key> node scripts/indexnow.mjs --submit
```

---

## 商业披露与联系反馈

- **商业链接披露**：站内推广入口严格保留原始参数并标注 `rel="nofollow sponsored noopener"` 及明显披露说明，通过链接注册可能为本站带来佣金，但不改变客观参数口径与已知限制披露。
- **联系与纠错**：Telegram `@XXFF555333`（[t.me/XXFF555333](https://t.me/XXFF555333)），或访问站内 `/corrections/` 与 `/disclosure/` 页面。
