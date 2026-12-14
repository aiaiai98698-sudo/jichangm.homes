# ARCHITECTURE｜机场盟全站工程架构

## 1. 目录结构
- `PROJECT_IDENTITY.json`：全局身份、域名、推广顺序、部署与资产单一事实来源
- `data/`：从外部原始档案解析生成的结构化 JSON 数据底座（`brands.json`、`plans.json`、`entitlements.json`、`price-history.json`、`clients.json`、`ai-tools.json`、`free-resources.json`、`short-drama.json`、`entities.json`、`entity-relations.json`、`evidence.json`、`sources.json`、`facts.json`、`affiliate-links.json`、`keywords.json`、`qa.json`）
- `data/internal/`：内部冲突与未公开审计记录（由 `.gitignore` 排除，绝不进入 `dist/`）
- `docs/.vitepress/config.ts`：VitePress 核心配置（`cleanUrls: true`、动态 `INDEXABLE`、按页面语义注入 JSON-LD & Canonical & OG）
- `docs/.vitepress/theme/`：原创 Mosaic Network 主题（`styles/tokens.css`、`styles/mosaic.css`、`layouts/MosaicLayout.vue` 与核心交互组件）
- `docs/public/`：静态公开资产（`brand/`、`og/`、`evidence/`、`robots.txt`、`_headers`）
- `docs/`：全站 Markdown 规范页面集群
- `scripts/`：解析器、内容生成器、构建后处理（Sitemap/RSS/Pagefind/`_headers`）、数据与 SEO 审计、10 视口 Playwright 验收与 `--dry-run` IndexNow 工具
- `deployment/apache/`：首选 Apache 静态部署参考配置（`.htaccess` & `vhost-example.conf`）
- `reports/`：浏览器验收与审计产物

## 2. 技术栈与渲染原则
- **静态优先 + 局部水合**：核心知识、价格表、权益矩阵表、实体关系列表、FAQ 全部在构建期生成静态 HTML；交互式 SVG 图谱、矩阵筛选器、组合计算器、Pagefind 搜索采用 SSR 安全组件按需交互。
- **索引默认策略**：遵循全局上线规范 `process.env.INDEXABLE !== 'false'`，默认产出生产可索引站；传入 `INDEXABLE=false` 即时切换全站 `noindex, nofollow`。`/search/` 与 `404.html` 始终输出 `noindex, nofollow` 并从 `sitemap.xml` 排除。
