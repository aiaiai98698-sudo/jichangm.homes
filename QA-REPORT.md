# QA-REPORT｜机场盟全站工程质量与浏览器真机验收报告

## 1. 全链路校验结果（`npm run verify` PASS）
- **静态构建与资源分包**：`build` 耗时 `6.64s`，**0 条 Vite `> 500 kB` chunk 告警**（经 `ui-brands-lite.json` 15 KB / `ui-plans-lite.json` 110 KB 裁剪及重型交互组件 `defineAsyncComponent` 异步拆包）。
- **媒体优化与证据完整性（`verify:data` PASS）**：24 张原始 PNG/JPG（38.74 MB）原样只读保留，配套生成 24 张 WebP 展示图（5.72 MB，缩减 85%）；生成 `1200×630` OG PNG（`71,132` bytes）。
- **深度内容厚度与查重（`verify:depth` PASS）**：全部 **55 篇手工精写页**总可见字符 **577,029 字**（40 篇一级/二级 ≥ 10,511 字 + 14 家商业精选品牌 A 级深评 ≥ 6,365 字 + 首页 4,270 字），0 跨页模板重复段落。
- **SEO 与 Pagefind 分面（`audit:seo` PASS）**：87 页 **0 问题**；`data-pagefind-body` 精确索引 85 页 / **70,999 词** + `分类` 分面筛选，17 组必测查询命中 19–70 条。

## 2. 10 视口真机验收与本地实验室 Core Web Vitals（`verify:browser` PASS）
- **10 组视口（`320px–1920px`）**：0 横向溢出、0 破损图片、0 控制台/水合报错。
- **6 项真实交互（6/6 PASS）**：M-Graph 切换焦点、M-Matrix 仅看差异、M-Portfolio 预算汇总、AI 短剧成本计算器、Pagefind 全文搜索、`EvidencePanel` 批次筛选与原生 `<dialog>` 原图灯箱打开关闭。
- **本地实验室 Core Web Vitals 实测基线**（注：以下为本机静态服务器实验室测量数据，**不替代**正式上线后基于真实用户流量的现场 CrUX / GSC 报告）：

| 页面路由 | TTFB (ms) | 实验室 LCP (ms) | 实验室 CLS |
|---|---:|---:|---:|
| `/`（首页） | 1 | 212 | 0 |
| `/recommend/`（万字专题+粘性TOC） | 1 | 216 | 0 |
| `/brands/guangsuyun/`（旗舰深评） | 1 | 264 | 0 |
| `/evidence/`（24图WebP+灯箱） | 1 | 252 | 0 |
| `/graph/`（实体关系图谱） | 1 | 260 | 0 |
