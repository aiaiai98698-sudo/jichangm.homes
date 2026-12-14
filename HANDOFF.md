# HANDOFF｜交付说明、授权边界与上线前待核实项

## 1. 交付产物与构建形态
- 静态生产构建产物：`docs/.vitepress/dist/`（当前保持默认 `INDEXABLE=true` 可索引状态）。
- Apache 首选参考配置：`deployment/apache/.htaccess`、`deployment/apache/vhost-example.conf`。
- Cloudflare Pages 零配置：`.node-version`（`22`）、`package.json`（`"engines": { "node": ">=20" }`）、`docs/public/_headers`、`docs/public/robots.txt`。
- IndexNow 预演脚本：`scripts/indexnow.mjs`（默认 `--dry-run`）。

## 2. 严格遵守的未执行操作（需用户进一步授权）
- 未执行任何 `git commit`、`git push` 或分支合并操作。
- 未部署至线上服务器或 Cloudflare Pages 生产环境。
- 未修改任何域名 DNS 解析记录。
- 未向 Google Search Console、Bing Webmaster Tools 或 IndexNow 发送真实外网提交请求。
- 未消费付费 API、未购买任何机场套餐、未登录第三方私人账户。

## 3. 正式上线前建议人工复核事项
1. 外网核验 34 家机场品牌注册域名、现行价格与优惠码 `AMM` / `leon` 的实时有效性。
2. 人工复核 `可信云-节点测速实测.png` 原始批次完整日期，以及 3 张未列入 manifest 的 2026-07 补充截图归属记录。
3. 上线后将真实 `SITE_VERIFY_*` 站长验证环境变量与 `INDEXNOW_KEY` 注入生产构建或手动提交 `https://jichangm.homes/sitemap.xml`。
