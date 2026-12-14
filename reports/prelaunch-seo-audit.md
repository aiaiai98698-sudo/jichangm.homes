# 上线前搜索引擎 SEO/GEO/AEO 基础设施基线与审计承接（V6.0）

- **项目**：机场盟（`https://jichangm.homes`）
- **基线日期**：2026-12-14 ｜ **当前状态机阶段**：`awaiting-deployment`
- **承接关系**：完整继承 V2.0《高级预防性 SEO / GEO / AEO 全站审计》（`reports/Preventive_SEO_Audit_Report.md`）基线，未重造任何已验收的 55 篇手工精写正文（合计 577,029 可见字）或数据资产。

## 一、核心技术基线对比（初始化前后与复测状态）

| 检查项目 | 初期状态 | V6.0 当前确认状态 | 证据文件 / 脚本 |
|---|---|---|---|
| 主域名与规范化 | 单一配置 `https://jichangm.homes` | 85 公开页自引用绝对 HTTPS Canonical + `cleanUrls: true` | `docs/.vitepress/config.ts` |
| 索引与 Sitemap | 支持 `INDEXABLE` 环境变量 | `sitemap.xml` 收录 85 规范页（真实 `lastmod`），排除 `/search/` 与 `404` | `scripts/postbuild.mjs` |
| Schema 与面包屑 | `V2-001` 深层英文段提示 | **已修复并复测 PASS**（54 个深层页面包屑已全部中文化，`FAQPage` 0 错位） | `reports/preventive-seo-findings.json` |
| 分级正文保护 | 1,622 字均长初期模板 | 40 篇一级/二级 ≥10k + 14 商业品牌 ≥6k + 首页 4,270 字，全部 `handcrafted: true` | `reports/content-repair-queue.json` |
| 媒体与首屏性能 | 38.74 MB PNG/JPG + 500kB chunk 告警 | 24 张 WebP 展示图（5.72 MB，-85%）+ 灯箱 + 异步拆包 **0 chunk 告警** | `scripts/optimize-media.mjs` |
| 站内全文检索 | 全文扫 `body` 无分面 | Pagefind `data-pagefind-body` 精确索引 85 页 / 70,999 词 / `分类` 分面过滤 | `SearchDialog.vue` / `PageSearchBox.vue` |
| 社交分享封面 | `.svg` 预览不兼容微信/Telegram | 已渲染 `1200×630` PNG（`og:image` & `twitter:card`） | `docs/public/og/default.png` |
| 外网事实与线上状态 | `V2-002` 待核实 / 未上线 | 保守标记待人工核对与 `BLOCKED`（待正式部署后实测） | `HANDOFF.md` / `prelaunch-seo-progress.json` |
