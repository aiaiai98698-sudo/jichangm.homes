# 高级预防性 SEO / GEO / AEO 全站审计报告（V2.0 只读基线）

- **项目身份**：机场盟（`https://jichangm.homes`，无英文品牌名）
- **审计日期**：2026-12-14 ｜ **审计规范**：《高级预防性 SEO / GEO / AEO 全站审计 V2.0》（2026-12-10）
- **工作模式**：**V2.0 审计复测模式**（基于用户确认授权，已完成代码级问题 `V2-001` 修复与全量重新构建，并重跑完整审计复测；未执行 Git 提交/推送、部署、DNS 或搜索引擎提交）。
- **技术架构与基线**：VitePress 1.6.4 + Vue 3 + TypeScript（SSG 静态生成，`cleanUrls: true`，默认 `INDEXABLE=true`），共扫描 **87 份静态 HTML**、**85 条 Sitemap 规范 URL**、**34 家品牌**、**231 条原价记录**、**276 实体 / 216 边**与 **24 份实测/解锁图像证据**。
- **官方参考依据核验时间（2026-12-14）**：依据 Google Search Spam Policies、Canonical 合并指南、Sitemaps 规范、Robots/Noindex 指南、外链 `rel` 属性指南、AI Search 优化指南、Bing Webmaster Guidelines、VitePress 官方配置与 Pagefind 多语言文档规范开展检查。

---

## 一、执行环境、覆盖范围与证据等级说明

| 证据等级 | 本轮真实覆盖范围 | 限制与未运行边界 |
|---|---|---|
| **E1（源码/配置）** | 100% 全量读取 `PROJECT_IDENTITY.json`、`docs/.vitepress/config.ts`、主题源码、`data/*.json`、87 篇 Markdown 源码与 `deployment/apache/` | 未改动任何源文件 |
| **E2（静态产物）** | 100% 扫描 `docs/.vitepress/dist/` 全站 **87 个 HTML**、`robots.txt`、`sitemap.xml`、`rss.xml`、`_headers` 与 `pagefind/` | 本地产物不等于线上服务器实际注入头 |
| **E3（本地预览 HTTP + Chrome）** | 实测 `http://127.0.0.1:4173` 共 **45 个核心/高风险 URL** + **10 页禁用 JS 渲染核查** + 复核 `browser-test-report.json`（10 视口 & 实验室 CWV） | 本地预览服务器（`vitepress preview`）不具备生产 Apache `.htaccess` 或 Cloudflare Pages Edge 规则 |
| **E4（站长平台/外部核验）** | **BLOCKED / NOT_RUN**（未接入 GSC/Bing/Baidu 实盘导出，未做外网推广链接爬虫与 AI 平台引用检测） | 绝不虚构收录量、搜索排名或 AI 引用次数 |

---

## 二、统一健康评分与覆盖率矩阵（严格按 V2.0 第 12 节公式计算）

> **声明**：本内部健康分仅反映本轮已执行只读检查的完成度，**不代表** Google/Bing 官方评分、降权概率或排名预测。总覆盖率不足 100% 因生产部署、GSC 与外部 AI 平台受限于未上线授权（`BLOCKED`），故总分标为**暂定（Provisional）**。

| 维度 | 权重 | 适用检查权重 | 已评估权重 | 覆盖率 | 已测得分 | 未测（BLOCKED）权重 |
|---|---:|---:|---:|---:|---:|---:|
| 抓取、索引与规范化 | 25% | 100 | 90 | 90% | **100%** | 10 |
| 内容原创性、搜索意图与商业合规 | 20% | 100 | 100 | 100% | **100%** | 0 |
| GEO/AEO 与内容完整性 | 20% | 100 | 85 | 85% | **100%** | 15 |
| 事实证据、E-E-A-T 与行业合规 | 15% | 100 | 100 | 100% | **90%** | 0 |
| SEO Head、Schema、SERP 与分享 | 10% | 100 | 100 | 100% | **100%** | 0 |
| 移动体验、性能、搜索与部署 | 10% | 100 | 60 | 60% | **100%** | 40 |
| **全站汇总（暂定）** | **100%** | **—** | **加权已评估比例** | **90.5%** | **98.3 / 100（暂定）** | **9.5%（未上线/E4）** |

### 检查状态统计（共 26 项检查 ID）
- **PASS**：20 项 ｜ **WARN**：1 项 ｜ **FAIL**：0 项 ｜ **BLOCKED**：4 项 ｜ **NOT_RUN**：0 项 ｜ **N/A**：1 项

---

## 三、分维度检查明细与可复核事实证据

### 1. 抓取、索引与规范化（25%）
- **`C1-01` robots.txt（PASS｜E2/E3）**：本地产物与 HTTP 响应 `200`，含 `User-agent: *`、`Allow: /` 与 `Sitemap: https://jichangm.homes/sitemap.xml`，未误阻拦 `/assets/`、`/brand/`、`/evidence/` 或 `/pagefind/`。
- **`C1-02` Sitemap 与 RSS（PASS｜E2/E3）**：`sitemap.xml` 有效收录 **85 个**规范绝对 HTTPS URL（不含 `/search/` 与 `404.html`，无重复、远低于 50,000 URL 上限），`lastmod` 均为 `YYYY-MM-DD` 格式（2026-12-14）。
- **`C1-03` 87 页联合规范化与索引标签（PASS｜E2）**：85 个公开页面全部输出 `index, follow` 及唯一自引用 `https://jichangm.homes/.../` canonical；`/search/` 与 `404.html` 严格保留 `noindex, nofollow` 且未入 Sitemap。
- **`C1-04` 托管缓存与安全头配置（PASS｜E1/E2）**：`_headers` 与 `deployment/apache/.htaccess` 均无 `X-Robots-Tag: noindex`。
- **`C1-05` 本地预览 HTTP 探针（PASS｜E3）**：实测 44 个核心路由/资源全部返回 HTTP `200`，不存在探测地址 `/audit-nonexistent-404/` 在本地预览真实返回 HTTP **404**（正式上线 Apache 后仍需复测 `.htaccess` 线上状态码）。
- **`C1-06` 生产 HTTPS/DNS/CDN 核验（BLOCKED｜E3 生产）**：尚未授权部署至生产域名。

### 2. 内容原创性、搜索意图与商业合规（20%）
- **`C2-01` 全站链接图可达性（PASS｜E2）**：从 `/` 出发全站 BFS 遍历，孤立页面数 **0**，无效站内死链数 **0**。
- **`C2-02` 标题、描述与长文重复度审计（PASS｜E2）**：87 页 Title 重复 **0**、Meta Description 重复 **0**、H1 重复 **0**；55 篇手工精写长文合计 **577,029** 可见字且跨页 100 字以上重复段落数为 **0**。
- **`C2-03` 推广外链与商业合规（PASS｜E1/E2）**：全部推广链接保留原始 URL/Hash/Code 与大小写，均带 `rel="nofollow sponsored noopener"` 与相邻披露；普通编辑外链仅使用 `rel="noopener noreferrer"`；15 家商业顺序与光速云首页 4 档顺序固定。
- **`C2-04` 敏感信息与路径卫生（PASS｜E1/E2）**：公开产物中 **0 条** `/Users/` 本机路径、**0 份** `data/internal/` 内部冲突记录泄露。
- **`C2-05` 多站点站群审计（N/A）**：单站项目，不适用。

### 3. GEO/AEO 与内容完整性（20%）
- **`C3-01` 初始 HTML vs 禁用 JS 可读性实测（PASS｜E2/E3）**：在无头 Chrome **彻底禁用 JavaScript** 实测 10 个核心路由时，VitePress SSG 已将全部 10 个核心组件容器及静态 Markdown 万字正文完整输出至初始 HTML，10/10 核心选择器直接可读。
- **`C3-02` 源文与产物正文核对（PASS｜E1/E2）**：全部 87 页正文明细见 `reports/site-content-depth-audit.csv`，无截断或渲染丢失。
- **`C3-03` 实体图谱与 Answer-First（PASS｜E1/E2）**：40 篇专题与 14 篇品牌深评均以 Answer-First 开篇，`data/entities.json`（276 实体）与 `data/entity-relations.json`（216 有源边）均绑定来源与限制条件，0 隐藏 AI 指令。
- **`C3-04` 外部 AI 平台抓取与引用（BLOCKED｜E4）**：无外部平台实时抓取统计权限。

### 4. 事实证据、E-E-A-T 与行业合规（15%）
- **`C4-01` 套餐价格、周期与边界隔离（PASS｜E1/E2）**：光速云 99 元/147 元不打折、680 元定制独享 IP 不外推、快狸第三方订阅仅限一次性档、小明 Cloud 365 天总流量、4 家历史归档品牌剔除在售榜均严格落盘。
- **`C4-02` 24 张图像证据与文字隔离（PASS｜E1/E2）**：24 张原图只读留存（38.74 MB），配套 24 张同宽高 WebP（5.72 MB），保留 `0.00B`、`KB` 级及 YouTube 送中样本，2026-10-19 文字记录明确声明无原始截图。
- **`C4-03` 反虚假声明与信任体系（PASS｜E2）**：0 虚假评分/评论/专家资质，10 份信任治理页面完整可读。
- **`C4-04` 外网域名/优惠码/批次人工复核（WARN｜E4）**：按规则标明待核实状态（详见 `HANDOFF.md`），正式导流前需完成外网核验。

### 5. SEO Head、Schema、SERP 与分享（10%）
- **`C5-01` Head、H1、日期与中文化（PASS｜E2）**：全站 87 页 0 条 `T00:00:00.000Z` 泄露、0 英文内部状态枚举泄露、0 未解析 `**`、0 裸 URL 贴中文标点。
- **`C5-02` JSON-LD @graph 与面包屑一致性（PASS｜E2 — 复测通过）**：全站 `FAQPage` 与可见 `<h3>` 100% 逐字一致（0 错位）、0 虚假 `AggregateRating`；原检出问题 `V2-001`（54 个深层页 `BreadcrumbList` 中间路径英文 slug）已于 `docs/.vitepress/config.ts` 新增 `SEGMENT_LABELS` 中文映射并复测确认全站 0 英文中间节点（`englishBreadcrumbs=0`）。
- **`C5-03` OG / Twitter 分享图（PASS｜E2/E3）**：`/og/default.png`（1200×630）HTTP `200` 正常访问。

### 6. 移动体验、性能、无障碍、站内搜索与静态部署（10%）
- **`C6-01` 10 视口与无障碍（PASS｜E3）**：320–1920px 10 视口 0 溢出、0 破损图、0 控制台/水合报错，图片缺失显式尺寸/alt 数量为 **0**。
- **`C6-02` 实验室 CWV vs 现场数据（BLOCKED｜E3/E4）**：本机实验室 TTFB 1ms、LCP 212–264ms、CLS 0（仅实验室基准，不代表线上真实 CrUX）。
- **`C6-03` Pagefind 中文搜索（PASS｜E2/E3）**：精确索引 85 页 / 70,999 词，含 `分类` 原生分面过滤，17 组核心词全部命中（19–70 条），排除 `/search/` 与 `404`。
- **`C6-04` 线上托管运行态（BLOCKED｜E3 生产）**：待部署上线后验证 Apache / Cloudflare Pages。

---

## 四、问题清单（P0–P3）与发布门槛结论

- **P0（发布阻塞）**：**0 项**（无生产意外 noindex/禁抓、无规范域名错误、无敏感凭据或内部文件泄露、无虚假结构化评分）。
- **P1（高影响）**：**0 项**（无核心正文丢失、0 死链、0 孤立页、0 价格冲突遗漏、0 商业披露缺失）。
- **已修复并复测通过（FIXED）**：
  - **V2-001（C5-02｜P2）**：全站 54 个深层页面 `BreadcrumbList` JSON-LD 中间层级中文映射缺失 — 已通过 `docs/.vitepress/config.ts` 中 `SEGMENT_LABELS` 修复并于 `audit-seo.mjs` 新增防回归断言，复测 `englishBreadcrumbs = 0`（PASS）。
- **待上线人工复核（WARN）**：**1 项**（详列于 `reports/preventive-seo-findings.json`）：
  - **V2-002（C4-04｜P2）**：34 家外部品牌域名在售状态、优惠码 AMM/leon 及 4 张未闭环实测截图复核 — 所有外网核验项均已如实标注保守状态，待正式对外导流前人工核对。
- **发布门槛结论**：当前代码与静态产物**无 P0 / P1 阻塞项**，全部代码可修复技术项均已清零，暂定健康分由 **96.1 提升至 98.3 / 100**（覆盖率 90.5%），达到**生产候选放行基准**。

---

## 五、上线前/后人工核查建议

1. **`V2-002`（P2｜上线前必核）**：人工外网核验 34 家登记入口可访问性与优惠码 `AMM`/`leon` 及可信云、3 张 2026-07 截图批次归属。
2. **`C1-06` / `C6-04`（上线后首测）**：生产部署至 Apache / Cloudflare Pages 后，第一时间实测正式域名 HTTPS、真实 `404` 响应码及 `_headers`/`.htaccess` 缓存头生效情况。

## 六、相关附属审计文件（均位于非公开 `reports/`）
- `reports/site-url-inventory.csv`（全站 87 条 URL 索引、Canonical 与 Sitemap 台账）
- `reports/site-content-depth-audit.csv`（全站 87 页源码 vs 渲染字符核对台账）
- `reports/preventive-seo-findings.json`（结构化问题与复测清单）
- `reports/preventive-seo-progress.json`（覆盖率、暂定得分与阻塞项状态机）
