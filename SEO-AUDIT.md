# SEO-AUDIT｜全站技术 SEO、Schema 与 Pagefind 审计报告

## 1. 审计覆盖范围与索引策略
- **构建 HTML 总数**：87 页（其中公开索引页 85 页进入 `sitemap.xml`，`/search/` 与 `404.html` 始终标记 `noindex, nofollow`）。
- **一级/二级专题内容厚度（`npm run verify:depth` PASS）**：40 篇集群页面总可见字符 **441,925 字**（最小 10,511 字、均长 11,048 字、最大 14,644 字），0 跨页模板重复段落，每篇配置 10–11 条 FAQ 与同步目录 TOC。
- **动态索引策略（`process.env.INDEXABLE !== 'false'`）**：默认 `INDEXABLE=true` 输出 `Allow: /` + `Sitemap: https://jichangm.homes/sitemap.xml` 与 `index, follow`；切换 `INDEXABLE=false` 即全站切为 `noindex, nofollow` 与 `Disallow: /`。

## 2. 结构化数据与内容质量检查（87/87 PASS）
- **Title / Canonical / 单 H1 / 无重复 H2**：全部 87 页检查问题数 **0**。
- **`FAQPage` JSON-LD 逐字同步**：全部含问答结构的页面，`FAQPage.mainEntity` 问题文本与可见 `<h3>` 文本逐字对比 **错位数为 0**；严禁并确认 **0 处虚假 `AggregateRating`**。
- **排版与外链合规**：正文 **0 未解析 `**`**；**0 裸 URL 紧贴中文标点**；全部商业推广链接具备 `rel="nofollow sponsored noopener"`；普通外链具备 `rel="noopener noreferrer"`。
- **图片与资源合规**：全部 `<img>` 与核心 `<svg>` 具备显式 `width` 与 `height` 属性；**0 英文内部状态枚举词泄露**；**0 条 `T00:00:00.000Z` 原始时间戳**；**0 条本机 `/Users/` 路径**。

## 3. Pagefind 中文全文搜索实测结果（17/17 命中）
通过 Playwright 驱动无头 Chrome 在本地 HTTP 产物上调用 `/pagefind/pagefind.js` 实测（索引 **86 页、63,124 词**）：
- `光速云`：70 条 ｜ `暮光加速`：59 条 ｜ `Roxi`：28 条 ｜ `机场推荐`：45 条
- `机场套餐权益`：61 条 ｜ `机场品牌对比`：39 条 ｜ `机场客户端兼容`：67 条
- `99元年付`：22 条 ｜ `147元一次性`：24 条 ｜ `Clash`：64 条 ｜ `Shadowrocket`：33 条
- `IEPL`：57 条 ｜ `IPLC`：54 条 ｜ `VLESS`：63 条 ｜ `独享IP`：70 条
- `AI短剧`：22 条 ｜ `免费资源`：15 条
