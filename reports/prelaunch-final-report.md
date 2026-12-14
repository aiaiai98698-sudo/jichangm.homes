# 上线前搜索引擎 SEO / GEO / AEO 基础设施初始化最终交付报告（V6.0）

- **交付日期**：2026-12-14 ｜ **进度状态机**：`awaiting-deployment`（见 `reports/prelaunch-seo-progress.json`）
- **项目定位**：严格遵守 V35.0 总控、全局上线默认规范与 V6.0 技术实施规范，不修改已验收正文内容与商业顺位，仅产出非公开审计与验证交付物。

---

## 【网站】基础身份与技术栈
- **正式主域名**：`https://jichangm.homes`（依据 `PROJECT_IDENTITY.json` 与用户授权明确）
- **框架与构建**：VitePress 1.6.4 + Vue 3 + TypeScript（SSG 静态生成，`cleanUrls: true`，`lang: zh-CN`）
- **包管理器与命令**：`npm`（`Node >= 20`，`.node-version` 锁定 `22`）；构建命令 `npm run build`（含 `build-ui-lite.mjs` → `vitepress build docs` → `postbuild.mjs`），输出目录 `docs/.vitepress/dist/`。
- **双平台部署配置**：首选 Apache（`deployment/apache/.htaccess`、`deployment/apache/vhost-example.conf`）；备用 Cloudflare Pages 零配置（`.node-version`、`docs/public/_headers`、`docs/public/robots.txt`）。
- **当前环境**：本地构建与本地静态预览通过（`http://127.0.0.1:4173/`）；线上生产域名尚未授权部署。

## 【URL】规范化、路由与历史保护
- 全站共生成 **87 份静态 HTML**（含 1 个 `/`、84 个规范目录路由 `/.../` 与 1 个 `/404.html` 及 1 个功能页 `/search/`）。
- **规范化**：85 个公开索引页全部输出唯一自引用绝对 HTTPS `canonical`（统一尾斜杠 `/`）；`/search/` 与 `404.html` 固定 `noindex, nofollow` 且不输出自引用索引 canonical。
- **历史资产保护**：全部 34 家机场品牌规范 slug（如 `/brands/guangsuyun/`、`/brands/twilight/`、`/brands/roxi/` 等）100% 沿用 V2.2 台账定型，4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点）保留完整档案但标明不入现行在售榜。

## 【SEO Head】元数据、OG 与结构化数据
- **Head 检查（87/87 PASS）**：每页具备唯一 `<title>`、独立 `<meta name="description">`、唯一主 `<h1>`、`<meta name="viewport">`、正确 `robots` 指令及零占位符环境变量验证钩子（`SITE_VERIFY_GOOGLE`/`BING`/`BAIDU`/`SHENMA`）。
- **OG / Twitter Card**：全站接入真实 `1200×630` PNG 分享图（`https://jichangm.homes/og/default.png`）与 `twitter:card: summary_large_image`。
- **JSON-LD `@graph`**：每页注入 `#organization` + `#website` + 语义页面类型（`Article`/`TechArticle`/`CollectionPage`/`WebApplication`/`WebPage`）+ 全中文 `BreadcrumbList`（`V2-001` 已修复复测 `englishBreadcrumbs: 0`）+ 逐字同步可见 `<h3>` 的 `FAQPage`（0 错位），0 虚假 `AggregateRating`。

## 【Sitemap】XML / HTML 网站地图与 RSS
- **XML Sitemap**：`docs/.vitepress/dist/sitemap.xml` 收录 **85 个**允许索引的规范绝对 URL，每条均采用页级真实 `dateModified`（`YYYY-MM-DD`），自动排除 `/search/` 与 `404.html`。
- **HTML 网站地图**：`/sitemap/` 提供用户可读的分组导航入口（含全部 34 家品牌档案、交互工程与信任政策页）。
- **RSS 订阅源**：`docs/.vitepress/dist/rss.xml` 合法生成 RSS 2.0，使用真实绝对 URL 与规范日期。

## 【Robots/抓取】抓取策略与本地多爬虫模拟探测
- **本地规则（`INDEXABLE=true` 默认态）**：`robots.txt` 输出 `User-agent: *`、`Allow: /` 与 `Sitemap: https://jichangm.homes/sitemap.xml`；传 `INDEXABLE=false` 可一键切回全站 `Disallow: /` + `noindex, nofollow`。`_headers` 与 `.htaccess` 均严禁 `X-Robots-Tag: noindex`。
- **多 UA 本地探针（`npm run audit:prelaunch` Gate D PASS）**：使用标准浏览器与 4 组模拟 UA（`Googlebot`、`bingbot`、`Baiduspider`、`YisouSpider`）实测 `/`、`/recommend/`、`/brands/guangsuyun/`、`/robots.txt`、`/sitemap.xml`、`/rss.xml`、`/og/default.png`、`/pagefind/pagefind.js` 全部返回 HTTP `200`，不存在路径 `/prelaunch-404-probe/` 全部返回 HTTP `404`（共 45 次探测 100% 通过；注：本地模拟不能代替上线后官方爬虫在真实 CDN/WAF 下的访问验证）。

## 【内容】分级正文完整性与保护（Gate A PASS）
- **55 篇 `handcrafted: true` 精写保护页面（合计 577,029 可见字符）**：
  - 40 篇一级/二级专题集群：全部 ≥ 10,511 字（总计 441,925 字，均长 11,048 字，最大 14,644 字）；
  - 14 家重点商业品牌 A 级深评：全部 ≥ 6,365 字（第 02–15 位）；
  - 门户首页（`/`）：4,270 字；
  - 其余 19 家普通收录品牌与 11 份信任政策页均保持完整结构与独立信息，**0 跨页模板重复段落**，**待修复队列 `repairNeededCount = 0`**（见 `reports/content-repair-queue.json`）。
- **防误覆盖机制**：`scripts/generate-content.mjs` 已内置 `handcrafted: true` 保护锁。

## 【内链】站内图谱与商业合规（Gate C PASS）
- 全站 87 页 BFS 可达性测试：**0 孤立页**、**0 死链**；全部商业推广链接保留原始域名/Hash/代码并严格配置 `target="_blank" rel="nofollow sponsored noopener"` 与邻近佣金披露；普通外链配置 `rel="noopener noreferrer"`；15 家商业顺序与光速云首页 4 档固定展示顺序锁定不变。

## 【构建】构建、媒体、搜索与性能验收
- **构建命令**：`npm run verify`（退出码 `0`）：VitePress 构建耗时 `7.30s`，**0 条 `> 500 kB` chunk 告警**。
- **媒体资产**：24 张原图（38.74 MB 只读留存）+ 24 张 WebP 展示图（5.72 MB，减负 85%）+ 原生 `<dialog>` 灯箱；全部 `<img>` 与核心 `<svg>` 具备显式 `width` & `height`。
- **Pagefind 中文全文检索**：`data-pagefind-body` 精确索引 **85 个公开页面 / 70,999 词条 / 1 个原生分面筛选（`分类`）**，17 组核心中文查询全部命中（19–70 条）。
- **10 视口 Playwright 与实验室 CWV**：320px–1920px 全部 10 组视口 **0 横向溢出**、**0 破损图**、**0 控制台/水合报错**、**6 项交互测试全过**；本地实验室指标 TTFB `1ms`、LCP `212–264ms`、CLS `0`（非真实用户现场数据）。

## 【搜索平台】准备状态
- **Google / Bing / 百度 / 神马**：技术准备（环境变量验证钩子、Sitemap、Robots、中文 Schema、IndexNow `--dry-run` 脚本）已全部就绪；平台所有权验证与真实提交状态均严格标记为 **`NOT_RUN`**，详见 `reports/search-platform-setup.md`。

## 【发布门槛】分环境独立结论（绝不混淆）

| 验证维度 | 状态 | 说明 |
|---|---|---|
| 本地预览与静态构建（`localPreviewPass`） | **PASS** | `npm run verify` 与 `npm run audit:prelaunch` 全四重门禁 PASS，仅余 0 P0 / 0 P1 / 1 人工待核项 `V2-002` |
| 生产候选产物（`productionCandidatePass`） | **PASS** | 默认 `INDEXABLE=true`，具备规范域名、Sitemap、Robots、`_headers` 与 `.htaccess` |
| 线上真实生产环境（`onlineVerified`） | **BLOCKED** | 尚未获授权部署至生产域名，上线后须立即核验 HTTPS、真实 404 与缓存头 |
| 搜索引擎站长平台（`platformVerified`） | **NOT_RUN** | 须在 `onlineVerified` 完成后另行获取授权并执行验证与提交 |

## 【需要用户人工完成】上线与平台接管清单

1. **上线前人工核验（`V2-002`）**：外网打开并核实 34 家品牌登记入口当前可访问性、光速云 `AMM` 与 Roxi `leon` 折扣实时有效范围，以及可信云与 3 张 2026-07 截图批次归属。
2. **正式部署（二选一）**：
   - **Apache**：上传 `docs/.vitepress/dist/` 至生产 `DocumentRoot`，启用 `deployment/apache/.htaccess`（验证 `AllowOverride All`、`mod_rewrite`、`mod_headers`、`mod_deflate`）。
   - **Cloudflare Pages**：绑定仓库并设置构建命令 `npm run build`、输出目录 `docs/.vitepress/dist`；或通过 `npx wrangler pages deploy docs/.vitepress/dist` 推送（如需注入站长验证 token，提前配置 `SITE_VERIFY_GOOGLE` 等环境变量）。
3. **上线后首检命令（请用户在部署完成后于终端验证）**：
   ```bash
   curl -I https://jichangm.homes/
   curl -I https://jichangm.homes/robots.txt
   curl -I https://jichangm.homes/sitemap.xml
   curl -I https://jichangm.homes/prelaunch-404-probe/
   ```
   确认前 3 项返回 `200`（且 `sitemap.xml` 为 `application/xml`、无 `X-Robots-Tag: noindex`），第 4 项真实返回 `404`。
4. **站长平台验证与提交**：按 `reports/search-platform-setup.md` 完成 Google / Bing / 百度 / 神马所有权验证并提交 `https://jichangm.homes/sitemap.xml`，再视需配置 `docs/public/<INDEXNOW_KEY>.txt` 后运行 IndexNow 增量提交。
