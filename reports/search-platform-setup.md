# 搜索引擎站长平台接入与 IndexNow 操作指南（V6.0）

> **重要原则**：以下配置与提交命令**仅在正式部署上线且完成线上 HTTPS、404 与 `robots.txt` 实测后执行**。站点当前阶段为 `awaiting-deployment`，未执行任何平台登录或外部提交；严禁向任何平台提交预览域名、草稿或虚假验证码。

---

## 一、零占位符环境变量验证钩子（已在 `docs/.vitepress/config.ts` 就绪）

在生产构建环境注入以下环境变量即可自动向全站 `<head>` 输出对应 `<meta>` 标签；**未设置时不输出任何空值或占位符**：

| 平台 | 环境变量名 | 输出 HTML Meta 标签 | 备注 |
|---|---|---|---|
| Google Search Console | `SITE_VERIFY_GOOGLE` | `<meta name="google-site-verification" content="..." />` | 适用于网址前缀验证；域名属性验证请改用 DNS TXT |
| Bing Webmaster Tools | `SITE_VERIFY_BING` | `<meta name="msvalidate.01" content="..." />` | 支持同时验证后提交 `sitemap.xml` 与开启 IndexNow |
| 百度搜索资源平台 | `SITE_VERIFY_BAIDU` | `<meta name="baidu-site-verification" content="..." />` | 若平台提供文件验证，请将官方 `.html` 文件放入 `docs/public/` |
| 神马站长平台 | `SITE_VERIFY_SHENMA` | `<meta name="shenma-site-verification" content="..." />` | 仅在神马官方平台实际签发该字段时配置，不自行捏造 |

---

## 二、四大搜索引擎与 UC/夸克接入清单（人工操作路径）

### 1. Google Search Console（GSC）
- **官方入口**：`https://search.google.com/search-console`
- **人工操作步骤**：
  1. 添加「网域（Domain）」资源 `jichangm.homes`（通过 DNS TXT 验证）或「网址前缀」资源 `https://jichangm.homes/`（配置 `SITE_VERIFY_GOOGLE` 重新构建部署后点击验证）。
  2. 验证通过后进入左侧「站点地图（Sitemaps）」，提交：`sitemap.xml`（完整地址 `https://jichangm.homes/sitemap.xml`）。
  3. 使用「网址检查」抽检首页 `/`、`/recommend/`、`/brands/guangsuyun/` 的抓取与呈现状态。
  4. **禁止行为**：不要滥用针对特定职位/直播的 Indexing API 批量提交普通图文研究页；不要假定 IndexNow 会通知 Google。

### 2. Bing Webmaster Tools & IndexNow
- **官方入口**：`https://www.bing.com/webmasters`
- **人工操作步骤**：
  1. 添加站点 `https://jichangm.homes/`（支持从已验证 GSC 直接导入，或配置 `SITE_VERIFY_BING` 验证）。
  2. 在「Sitemaps」中提交 `https://jichangm.homes/sitemap.xml`。
  3. **IndexNow 部署与安全操作**：
     - 在官网或 Bing 生成一个随机 32 位十六进制 `KEY`，将内容仅为该 `KEY` 的文本文件保存至 `docs/public/<KEY>.txt` 并随生产包上线至 `https://jichangm.homes/<KEY>.txt`。
     - 先运行安全干跑预演（零外网请求）：
       ```bash
       npm run indexnow
       ```
     - 仅在上线后有真实新增/更新页面时，指定变更队列手动提交：
       ```bash
       INDEXNOW_KEY="<真实KEY>" node scripts/indexnow.mjs --submit --urls "https://jichangm.homes/,https://jichangm.homes/brands/guangsuyun/"
       ```

### 3. 百度搜索资源平台
- **官方入口**：`https://ziyuan.baidu.com/`
- **人工操作步骤**：添加主域 `https://jichangm.homes` → 按平台当期可用的「HTML 标签（`SITE_VERIFY_BAIDU`）」或「文件验证（放入 `docs/public/`）」或「CNAME 解析」完成验证 → 根据当前账号获批配额提交 Sitemap 或普通收录链接。

### 4. 神马站长平台 / UC / 夸克
- **官方入口**：`https://zhanzhang.sm.cn/`（接入前需在线复核平台当期公告入口与可用能力）
- **人工操作步骤**：确认站点认证（若签发 meta code 则注入 `SITE_VERIFY_SHENMA`），按当前平台实际开放的提交通道递交规范 URL 与 `sitemap.xml`；不预设 UC/夸克与神马共用完全一致的提交入口或必定收录。

---

## 三、平台生命周期观察口径（严禁混为一谈）

所有搜索引擎接入后，必须严格按以下 8 阶段追踪真实数据与证据：**所有权验证 → Sitemap/URL 提交 → 平台接收 → URL 发现 → 爬虫抓取 → 网页索引 → 搜索排名 → AI 引用**。HTTP 200 与 Sitemap 提交成功仅代表前 3 步，绝不等于已索引或已获排名。
