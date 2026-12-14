---
title: "机场历史价格与归档记录｜历史套餐留档与V2.2冲突治理说明"
description: "完整保留宇宙云、灵动云（29条）、浪网（29条）、边缘节点（18条）共76条历史归档套餐记录，深度披露V2.2原始资料18项冲突治理规则与「双时间点价格变动」审计规范，绝不将单切片记录虚构为涨跌曲线。"
h1: "历史价格档案：归档品牌、V2.2冲突治理与双时间点规则"
shortTitle: "历史价格档案"
schemaType: "Dataset"
categoryBadge: "历史价格与冲突治理"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
handcrafted: true
wordCount: 10670
faq:
  - q: "为什么机场盟目前不展示各品牌历史价格涨跌折线图？"
    a: "依据本站「双时间点规则」，只有同一品牌、同一套餐在两个及以上真实可比时间点均保留独立可核验快照时，才允许计算价格涨跌幅。当前 price-history.json 中可比时间序列数量（comparableSeriesCount）为 0，主体为 2026-12 切片与历史留档，因此严禁虚构涨跌曲线。"
  - q: "被列入历史档案的宇宙云、灵动云、浪网和边缘节点，是否代表这四家品牌已经跑路或永久停运？"
    a: "不代表。历史档案仅表示原始清单标注其为「历史档案、现行状态未确认」，缺少当期独立测速、在售确认或可用客户端证据，因此不得纳入现行在售榜与消费预算对比。机场盟从不无凭据地认定任何品牌跑路或停运。"
  - q: "为什么宇宙云在 76 条历史价格明细表里没有套餐行，却被列为四大历史档案品牌之一？"
    a: "宇宙云（原档案第 16 号）在原始 V2.2 清单中仅记录了品牌级历史信息（VLESS、60+节点、三网优化及新客 8 折码 YUZHOU553），并未附带任何含人民币价格的详细套餐表，也没有当期客户端与测试记录，因此其套餐行数量为 0，在品牌总览表中独立留档。"
  - q: "灵动云和浪网历史表中为什么会有「原始缺失（每月）」以及「¥540」「¥3240」等高额年付记录？"
    a: "这是因为原表部分条目（如浪网入门档、灵动云至尊私人定制）缺失了流量额度数字，程序解析时严格置空并标注「原始缺失」，绝不把「每月」字样误当流量。而高额记录（如灵动·破晓三年付 ¥2700、浪网商业三年付 ¥5400）在结构化入库时将半年付、两年付、三年付统一归类在年付大类下，原价完全保留未删改。"
  - q: "如何理解 V2.2 冲突治理中「旧摘要与详细价格表冲突」的处理原则？"
    a: "当品牌顶部旧版文字摘要与下文详细价格表不一致时（如微风网络旧摘要 vs 详细 137元/年 100GB/月与 27元/月 200GB；隐形人旧 100GB vs 详细 24元/月 144GB；灵猫网络旧 19元 vs 详细 25元/月 150GB），均以结构化详细价格表作为现行优先参考，旧摘要保留为历史痕迹但不删除。"
  - q: "唯兔云 14.9 元月付与 79.9 元年付为什么不能当作长期在售基准价格？"
    a: "V2.2 冲突治理规则明确将唯兔云 14.9 元/月（节假日限时开启）与 79.9 元/年（年付版限量款）界定为限时限量档位。将其混入长期在售基准价会导致未来续费预算严重低估，日常消费测算应以 19.9 元/月普通版及 120 元/年加强专线为准。"
  - q: "为什么小明 Cloud 的 365 天 600GB/2000GB 与隐形人 80GB 年付在历史冲突审计中被重点标记？"
    a: "因为跨品牌比价中最容易发生的错误是把「365 天全年总流量」写成「每月流量」。V2.2 审计已强制锁定规则：小明 Cloud 365天-600G（¥20）和 365天-2000G（¥40）均为全年总流量，折合月均仅 50GB 与 166.7GB，绝非每月 600GB 或 2000GB。"
  - q: "原资料中部分测速表标题写着「亲测」或「独立实测」，为什么在本站只标注为历史文字记录？"
    a: "依据事实证据治理标准，文字声称「亲测」或「独立验证」不等于仓库已存档可核验的原始截图与完整测试环境。未经原始截图支撑的 2026-10-19 文字测速表统一规范化为历史文字记录，不能冒充本站独立实测结论或性能排名。"
  - q: "如果同一品牌的「季付优惠价」和「常规月付价」同时存在，能用来算降价幅度吗？"
    a: "不能。周期折扣（例如半年付、年付优惠）或节假日限时促销属于不同计费维度或不同促销条件下的定价，与同一标准套餐跨时间点的市场调价是两回事。只有同一标准套餐在两个独立时间点上可比，才能计入价格变化。"
  - q: "普通读者如何利用这份历史价格与冲突治理档案避坑？"
    a: "第一，核对目标品牌是否属于四大历史档案，避免按未确认旧价格下单；第二，对照 18 项冲突清单核查优惠码限制（如光速云 99/147 不打折、Firefly 年付版不适用 firefly 码）与客户端限制（如快狸第三方订阅仅限一次性）；第三，对仅给近似折算月价的品牌不盲目反推年付实付额。"
---

# 历史价格档案：归档品牌、V2.2冲突治理与双时间点规则

<strong>口径声明（Answer-First）：</strong> 本页依据 <code>data/price-history.json</code> 与 <code>DATA-AUDIT.md</code> 发布，核心原则是<strong>「双时间点规则（Two-Timepoint Rule）」</strong>：只有在存在两个及以上<strong>真实可比时间点</strong>的独立快照时，机场盟才会计算价格变化幅度并生成时间序列；当前全站主干数据为 2026-12 归档切片，<code>comparableSeriesCount = 0</code>，因此<strong>严禁生成虚构历史价格折线图</strong>。与此同时，本页完整保留了原清单中标注为「历史档案、现行状态未确认」的 4 家品牌——<strong>宇宙云（0 条价表）、灵动云（29 条）、浪网（29 条）、边缘节点（18 条）共计 76 条原始含价格套餐记录</strong>，并全面公开 V2.2 增强资料库的 18 项事实冲突治理落盘规范。

---

## 一、双时间点规则（Two-Timepoint Rule）与禁止虚构趋势边界

在互联网比价与评测网站中，最常见的伪造数据手法之一，就是把某一天抓取到的单次价格表，加上「原价划线」或「历史曲线」，渲染出「近期降价 30%」或「连续三年稳定不涨价」的视觉假象。

为了从数据结构源头上杜绝这一误导，机场盟在 <code>data/price-history.json</code> 中强制执行<strong>双时间点规则</strong>：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr><th>审计字段</th><th>当前档案现状</th><th>允许计算价格变动的前置条件（须同时满足 6 项）</th></tr>
</thead>
<tbody>
<tr>
<td><strong>可比时间序列计数</strong><br /><code>comparableSeriesCount</code></td>
<td><strong>0 组</strong></td>
<td>必须存在至少两个独立采样日期（<code>T1 &lt; T2</code>，且各自拥有可复核的原始归档来源）。</td>
</tr>
<tr>
<td><strong>同一主实体锁定</strong></td>
<td>已按 <code>brandId + planId</code> 唯一编号</td>
<td><code>T1</code> 与 <code>T2</code> 必须指向完全相同的品牌与同规格套餐（不得拿 A 套餐旧摘要对比 B 套餐详表）。</td>
</tr>
<tr>
<td><strong>计费周期与货币对齐</strong></td>
<td>均为 <code>CNY</code>，含月/季/年/一次性</td>
<td>必须同为标准月付对比标准月付，严禁把「月付原价」与「年付折合月均」算作降价。</td>
</tr>
<tr>
<td><strong>流量口径与重置规则对齐</strong></td>
<td>已区分每月重置 / 全年总流量 / 一次性</td>
<td>若价格未变但流量从 150GB 缩减至 100GB，属于变相涨价（单 GB 成本上升 50%），不可只看标价不变。</td>
</tr>
<tr>
<td><strong>促销态与常规态剥离</strong></td>
<td>已隔离节假日限量款与优惠码候选</td>
<td>节假日限时价（如唯兔云 ¥14.9）与常规价（¥19.9）不属于长期价格趋势变动。</td>
</tr>
<tr>
<td><strong>多版本同日切片处理</strong></td>
<td><code>sourceDate: 2026-12-09</code><br /><code>checkedAt: 2026-12-14</code></td>
<td>同一 V2.2 增强文档内既含旧摘要又含新详表的冲突，属于「同批次文档内部冲突治理」，不计入跨时间涨跌曲线。</td>
</tr>
</tbody>
</table>
</div>

### 1.1 为什么说「同文档内的历史记录」不等于可比时间点？

部分读者可能会疑惑：比如在 <a href="/brands/firefly/">Firefly</a> 档案中同时存在「2026-08-09 历史多周期价格表（Lite 年付 ¥240）」与「现行摘要表（年付版 ¥96 / 60GB）」，这算不算两个时间点？

答案是<strong>不算同规格可比时间点</strong>！原因有二：第一，Lite 年付（¥240）对应的流量是 <strong>150GB/月</strong>，而 Firefly 年付版（¥96）对应的流量是 <strong>60GB/月</strong>，两者是完全不同的两档套餐，不存在从 ¥240 降价到 ¥96 的关系；第二，2026-08-09 属于单方历史文字片段，缺少对应日期的完整运营环境验证。因此，将其老老实实标注为「历史多周期留档」而非画成降价曲线，才是严谨的数据治理态度。

---

## 二、四大历史档案品牌综述（宇宙云 / 灵动云 / 浪网 / 边缘节点）

在全站 34 家收录品牌中，以下 4 家在原始 V2.2 清单中明确属于「历史档案、现行状态未确认」范畴。它们均保留完整 <a href="/brands/">品牌独立档案页</a> 供溯源查证，但已被系统性排除出 <a href="/ranking/">现行分类榜单</a> 与 <a href="/portfolio/">M-Portfolio 套餐选单</a>：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr><th>归档品牌</th><th>原档案编号与行号</th><th>含价记录数</th><th>原始线路/优惠记录摘要</th><th>归档原因与合规声明</th></tr>
</thead>
<tbody>
<tr>
<td><a href="/brands/yuzoucloud/">宇宙云</a><br /><code>yuzoucloud</code></td>
<td>第 16 号<br />（原文件第 809–848 行）</td>
<td><strong>0 条</strong></td>
<td>历史资料列 VLESS、60+ 节点及三网优化；历史优惠码 <code>YUZHOU553</code>（新用户 8 折）。</td>
<td>无当前价表、无实测截图、无客户端说明。<strong>严禁无依据认定停运</strong>，仅标注为历史档案留存。</td>
</tr>
<tr>
<td><a href="/brands/lingdongcloud/">灵动云</a><br /><code>lingdongcloud</code></td>
<td>第 31 号<br />（原文件第 1379–1443 行）</td>
<td><strong>29 条</strong></td>
<td>2025 年开业资料；历史资料混提 IEPL/VLESS 与 Trojan；无优惠码记录；2026-07-20/21 第三方摘要缺完整证据。</td>
<td>旧链接与旧价格均不视为当前在售；个别原表行缺失流量额度，入库时严格置空并标注原始缺失。</td>
</tr>
<tr>
<td><a href="/brands/wavenet/">浪网</a><br /><code>wavenet</code></td>
<td>第 32 号<br />（原文件第 1444–1505 行）</td>
<td><strong>29 条</strong></td>
<td>包含入门、进阶、高端、商业、年付标准（¥119/80GB）、定制线路包（¥640/500GB）及 3 档一次性包；客户端与协议未提供。</td>
<td>全系列「浪网 入门」档均缺失流量额度列；无独立测量或当前在售证据，不入现行在售榜。</td>
</tr>
<tr>
<td><a href="/brands/edgenova/">边缘节点</a><br /><code>edgenova</code></td>
<td>第 33 号<br />（原文件第 1506–1543 行）</td>
<td><strong>18 条</strong></td>
<td>历史资料列高速直连/IPLC 及多线路自动分配；历史优惠码 <code>TH888</code>（8 折）；含限时月付 ¥15/72GB 与限时年付 ¥108/45GB。</td>
<td>具体客户端、协议、设备条件未给出；<code>TH888</code> 属历史记录，限时档不默认在售，无现行测试。</td>
</tr>
</tbody>
</table>
</div>

### 2.1 四大历史档案品牌的决策证据缺口诊断

之所以不能把这 4 家品牌放进常规选购推荐或消费预算模型，并不是因为主观偏见，而是因为以下五项核心采购决策要素存在严重缺口：
1. <strong>现行在售确认缺失：</strong> 四家品牌当前官网实时结算页均未经过独立在售验证，历史优惠码（如宇宙云 <code>YUZHOU553</code>、边缘节点 <code>TH888</code>）无法确认当前是否仍能触发。
2. <strong>客户端与订阅边界空白：</strong> 宇宙云、灵动云、浪网与边缘节点均未完整提供当期可用客户端清单，亦未确认是否开放 Clash / Shadowrocket 第三方订阅。
3. <strong>设备并发与倍率规则未知：</strong> 除个别历史档案粗略提及节点外，四家均未披露单账号同时在线设备数及高倍率流媒体扣费规则。
4. <strong>流量额度字段不完整：</strong> 灵动云与浪网存在原始表格流量缺失行（见下文第四章字段映射审计），若强行按猜测值入库会直接破坏全站单 GB 成本测算的可信度。
5. <strong>零原始实测截图支撑：</strong> 在 <a href="/evidence/">M-Evidence 实测档案库</a> 收录的 24 份原始截图中，没有任何一张来自这 4 家历史档案品牌。

---

## 三、76 条历史归档套餐明细全表（完整保留 `data/plans.json` 归档记录）

下表完整保留 <code>data/plans.json</code> 中灵动云（29 条）、浪网（29 条）与边缘节点（18 条）共计 <strong>76 条</strong>历史归档套餐记录（宇宙云因原文件无含 `¥` 表格行，已在上节品牌级档案中完整单列）：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>归档品牌</th><th>套餐名称</th><th>历史标价</th><th>历史流量口径</th><th>归档原因</th></tr></thead>
<tbody>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥20</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥50</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥100</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥180</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动云·至尊私人定制</td><td>¥620</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥57</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥142.5</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥285</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥513</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥108</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥270</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥540</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥972</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥204</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥510</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥1020</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥1836</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·穿云</td><td>¥99</td><td>70GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥384</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥960</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥1920</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥3456</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>¥540</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>¥1350</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>¥2700</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>¥4860</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·闲云（小流量包）</td><td>¥199</td><td>150GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·惊云（标准流量包）</td><td>¥499</td><td>400GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·飞云（精英流量包）</td><td>¥899</td><td>800GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥120</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥200</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 定制线路包</td><td>¥640</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥70</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥30</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥342</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥570</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥199.5</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥85.5</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥648</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥1080</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥378</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥162</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥1224</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥2040</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 年付标准</td><td>¥119</td><td>80GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥714</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥306</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥2304</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥3840</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥1344</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥576</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>¥3240</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>¥5400</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>¥1890</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>¥810</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 小流量包</td><td>¥239</td><td>180GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 标准流量包</td><td>¥569</td><td>450GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 精英流量包</td><td>¥1099</td><td>900GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>限时月付</td><td>¥15</td><td>72GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>¥25</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>¥50</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>¥100</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>¥200</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>¥70</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>¥145</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>¥290</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>¥580</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>¥130</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>¥280</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>¥580</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>¥1150</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>限时年付</td><td>¥108</td><td>45GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>¥270</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>¥570</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>¥1100</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>¥2300</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
</tbody>
</table>
</div>

---

## 四、原始文本（`rawPriceRows`）与结构化入库（`plans.json`）字段映射审计

细心的研究者在阅读上面 76 行明细表时会立刻发现两个特殊现象：第一，为什么灵动云、浪网同一个套餐名（如「灵动·拂风」）会出现 ¥20、¥57、¥108、¥204、¥384、¥540 六个不同价格？第二，为什么「灵动·凌霄」和「浪网 入门」会显示「原始缺失（每月）」？

以下对照原始解析审计记录（<code>data/brands.json</code> 中的 <code>rawPriceRows</code>）给出完整透明解释：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr><th>品牌与原始条目</th><th>原始价格表真实周期与额度</th><th>入库结构化表现</th><th>技术解释与审计留痕</th></tr>
</thead>
<tbody>
<tr>
<td><strong>灵动·拂风 / 驭浪 / 破晓 / 凌霄</strong></td>
<td>原始文本包含 6 个周期：<br />月付（¥20–¥180）、季付（¥57–¥513）、<strong>半年付（¥108–¥972）</strong>、年付（¥204–¥1836）、<strong>两年付（¥384–¥3456）</strong>、<strong>三年付（¥540–¥4860）</strong></td>
<td>在 <code>plans.json</code> 中，半年付、两年付、三年付统一映射进长周期（<code>annual</code>）大类，<strong>原始标价完全保留</strong>。</td>
<td>避免在计算年均时粗暴篡改原价；如需区分半年付、两年付或三年付真实时长，请以对应品牌页原始表格列为准（灵动云年付穿云为 ¥99/70GB）。</td>
</tr>
<tr>
<td><strong>灵动·凌霄（全周期 6 行）</strong></td>
<td>原始表格流量单元格写作 <code>1.5T/月</code></td>
<td>解析器仅对标准 <code>GB</code> 与部分 <code>1.0TB</code> 做自动换算，历史档案中的 <code>1.5T/月</code> 暂标记为「原始缺失（待人工复核）」</td>
<td>严格遵守「不把非标准化字符串静默脑补成数值」的防错机制，真实原文 <code>1.5T/月</code> 完整保留在灵动云品牌档案页的原始表中。</td>
</tr>
<tr>
<td><strong>灵动云·至尊私人定制（¥620）</strong></td>
<td>原始行仅 4 列：<code>[灵动云·至尊私人定制 | 月付 | ¥620 | 每月]</code>，<strong>缺少流量数值列</strong></td>
<td>流量额度置为 <code>null</code>（展示「原始缺失（每月）」）</td>
<td>依据 V2.2 冲突第 15 条规则：严禁程序在列数不齐时错位读取「每月」当作流量额度。</td>
</tr>
<tr>
<td><strong>浪网·入门（全周期 6 行）</strong></td>
<td>月付（¥30）单元格为空字符串 <code>""</code>；季付（¥85.5）、半年付（¥162）、年付（¥306）、两年付（¥576）、三年付（¥810）原始行均缺少流量列</td>
<td>全 6 行均置空标记「原始缺失（每月）」</td>
<td>浪网另有「年付标准 ¥119/80GB」「进阶 450GB」「高端 800GB」「商业 2000GB」「定制线路包 ¥640/500GB」及 3 档一次性包流量列完整。</td>
</tr>
<tr>
<td><strong>边缘节点·极界系列</strong></td>
<td>月付（¥25–¥200）、季付（¥70–¥580）、<strong>半年付（¥130–¥1150）</strong>、年付（¥270–¥2300），外加限时月付 ¥15 与限时年付 ¥108</td>
<td>半年付映射入长周期分类，全部 18 条价格与流量（45G/72G/120G/250G/500G/1000G）完整入库</td>
<td>注意限时月付与限时年付在冲突规则中明确标注「不默认在售」。</td>
</tr>
</tbody>
</table>
</div>

### 4.1 历史高价长周期与「定制线路包」结构规律拆解（仅作档案分析）

观察灵动云、浪网与边缘节点这三份完整多周期历史矩阵，可以从定价数学上还原出早期多周期机场套餐的典型阶梯结构（<strong>再次重申：以下规律仅针对已封存的历史文本，绝不代表三家品牌现行可购价格或当前运营情况</strong>）：

1. <strong>灵动云与浪网的对称多周期折率：</strong> 以灵动·拂风（月付 ¥20、100GB/月）为例，季付 ¥57 = `20 × 3 × 0.95`（95 折），半年付 ¥108 = `20 × 6 × 0.90`（90 折），年付 ¥204 = `20 × 12 × 0.85`（85 折），两年付 ¥384 = `20 × 24 × 0.80`（80 折），三年付 ¥540 = `20 × 36 × 0.75`（75 折）。浪网的进阶（¥70）、高端（¥120）、商业（¥200）几乎遵循完全一致的 `0.95 → 0.90 → 0.85 → 0.80 → 0.75` 递增折扣系数。
2. <strong>独立的「百元引流年付」与「定制线」分离：</strong> 灵动云在正统 85 折年付体系（拂风 ¥204/年 100GB）之外，单列了一档「灵动·穿云 ¥99/年（70GB/月）」；浪网在入门 ¥306/年之外单列了「浪网 年付标准 ¥119/年（80GB/月）」；边缘节点则单列了「限时年付 ¥108/年（45GB/月）」。这种「常规档按月付×12×85 折、另外单开一档百元低容量年付小包」的结构，与当下现行品牌的设计如出一辙。
3. <strong>历史高单价定制包定位：</strong> 灵动云·至尊私人定制（¥620/月、流量列缺失）与浪网·定制线路包（¥640/月、500GB/月）均处于 600 元级区间，与现行品牌（如光速云 ¥680/月 500GB、暮光 ¥600/月 500GB、星岛梦 ¥680/月 500GB）处在同一个高净值定制价格带。

---

## 五、V2.2 原始资料 18 项冲突审计与治理落盘全鉴

在整合 <code>推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt</code> 及相关专项资料时，编辑与数据解析工程团队共梳理并落盘解决 <strong>18 项跨章节口径冲突</strong>（对应 <code>DATA-AUDIT.md</code> 审计报告）。以下是全站统一执行的治理准则，供开发者与深度用户复核：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr><th>序号</th><th>冲突对象 / 模块</th><th>原始资料冲突点</th><th>本站落盘裁决规则</th></tr>
</thead>
<tbody>
<tr>
<td><strong>01</strong></td>
<td>商业推荐展示总数</td>
<td>原标题曾写作「第一主推＋12家重点推荐」，但实际顶部商业推荐清单共 15 家品牌。</td>
<td>修正为「第一主推（第 01 位光速云）＋ 14 家重点商业推荐（第 02–15 位）」，与 15 家实体列表严格一致。</td>
</tr>
<tr>
<td><strong>02</strong></td>
<td>原档案序号与排序</td>
<td>确保商业精选序列与普通收录不发生混淆或动态篡改排序。</td>
<td>第 01–15 位按原顶部名单固定排列，其余 19 家维持原相对顺序，保留原档案编号与本地行号索引。</td>
</tr>
<tr>
<td><strong>03</strong></td>
<td>原始价格与入口链接</td>
<td>部分品牌存在错误重复前缀链接或双候选入口。</td>
<td>231 条含 <code>¥</code> 表格行逐条保留；全部原始入口留痕，但前台严禁直接启用错误链接或历史链接。</td>
</tr>
<tr>
<td><strong>04</strong></td>
<td><a href="/brands/kuaili/">快狸</a> 链接与订阅边界</td>
<td>原文含重复双 HTTPS 拼写错误，且第三方订阅条件与年付流量重置期容易被误读。</td>
<td>采用已修正标准链接；明确<strong>第三方订阅（Clash / Shadowrocket）仅限一次性套餐</strong>（当前无对应一次性价表）；年付 30GB 档重置周期标为「待核实」。</td>
</tr>
<tr>
<td><strong>05</strong></td>
<td><a href="/brands/breezenet/">微风网络</a> 价格优先级</td>
<td>品牌顶部旧摘要与下文详细价格表数据存在出入。</td>
<td>以详细价格表（<strong>¥137/年 100GB/月、¥27/月 200GB</strong>）为现行优先依据，旧摘要仅作历史留档。</td>
</tr>
<tr>
<td><strong>06</strong></td>
<td><a href="/brands/invisible/">隐形人</a> 月付入门规格</td>
<td>旧摘要提及 100GB，与详细价格表数值不同。</td>
<td>以详细价格表 <strong>¥24/月 144GB</strong> 优先；两个候选优惠码保留供核对；星耀风暴 365 天 80GB 锁定为全年总流量。</td>
</tr>
<tr>
<td><strong>07</strong></td>
<td><a href="/brands/weitu/">唯兔云</a> 节假日限量档</td>
<td>¥14.9/月与 ¥79.9/年价格极具吸引力，易被当成常态低价。</td>
<td>明确标注节假日 14.9 元与 79.9 元限量款<strong>不能视为长期在售</strong>，长期预算应参考 ¥19.9/月普通版与 ¥120/年加强专线。</td>
</tr>
<tr>
<td><strong>08</strong></td>
<td><a href="/brands/xiaoming-cloud/">小明 Cloud</a> 365 天口径</td>
<td>「365天-600G」「365天-2000G」极易被错误写成每月 600GB/2000GB。</td>
<td>强制锁定为<strong>全年总流量</strong>（折合月均 50GB 与 166.7GB），严禁写成每月额度。</td>
</tr>
<tr>
<td><strong>09</strong></td>
<td><a href="/brands/u1s1/">U1S1</a> 一次性旧记录</td>
<td>旧摘要中提到 1000GB 一次性套餐，但详细价格表缺失该档位。</td>
<td>无详表对应的旧 1000GB 一次性档<strong>不得视为当前在售</strong>，不入一次性比价主表。</td>
</tr>
<tr>
<td><strong>10</strong></td>
<td><a href="/brands/worryfree/">无忧链接</a> 客户端冲突</td>
<td>旧汇总称支持第三方订阅，详细正文却写专属客户端。</td>
<td>存在图文冲突时<strong>不自动确认 Clash/Shadowrocket 兼容</strong>，统一标注需核对，避免购买后无法导入第三方软件。</td>
</tr>
<tr>
<td><strong>11</strong></td>
<td><a href="/brands/firefly/">Firefly</a> 周期与折扣</td>
<td>括号备注「按月购买」与 ¥96 年付详细表冲突，且含 2026-08-09 历史多周期价格表与双推广入口。</td>
<td>以实际年付口径（¥96/年 60GB/月）核算；2026-08-09 多周期表保留为历史参考；<code>firefly</code> 八折明确不适用年付版。</td>
</tr>
<tr>
<td><strong>12</strong></td>
<td><a href="/brands/civetnet/">灵猫网络</a> 价格差异</td>
<td>旧摘要出现 19 元月付，与详细价格表 25 元 150GB 不符。</td>
<td>以详细表 ¥25/月 Small（150GB/月）为准，旧 19 元摘要保留为历史痕迹。</td>
</tr>
<tr>
<td><strong>13</strong></td>
<td>低价年付缺表品牌推算禁令</td>
<td>大佬云、闪电鼠、云界线、榴莲云、环球梯、神行加速、梯子云仅记录近似折算月价（如约 5.6 元/月），缺正式含价表。</td>
<td><strong>严禁自行乘以 12 反推实付总价</strong>，此类品牌在 <code>plans.json</code> 中保持 0 条结构化价表记录，不虚假凑数。</td>
</tr>
<tr>
<td><strong>14</strong></td>
<td>四大历史档案品牌隔离</td>
<td>宇宙云、灵动云、浪网、边缘节点缺少当期在售或测试依据。</td>
<td>全部归为历史档案，保留所有原始记录供查证，但<strong>不纳入现行价格榜与在售推荐</strong>。</td>
</tr>
<tr>
<td><strong>15</strong></td>
<td>灵动云与浪网缺失列保护</td>
<td>个别表格行缺少流量数字或列数不齐。</td>
<td>程序解析时将缺失流量置空（<code>null</code>）并标注人工复核，严禁把「每月」字样当成数值。</td>
</tr>
<tr>
<td><strong>16</strong></td>
<td><a href="/brands/roxi/">Roxi</a> 地址与条款冲突</td>
<td>文件开头已给注册地址与 2026 运营记载，末尾缺失列表却写「未获取」。</td>
<td>两处均如实保留；可引用已提供地址、运营记载及用户反馈邀请码 <code>leon</code>，但现行归属、年付原价、折扣、48 小时退款完整条款与兼容性未核验，<strong>禁止自行推算原价</strong>。</td>
</tr>
<tr>
<td><strong>17</strong></td>
<td>「亲测/独立实测」措辞清洗</td>
<td>原资料部分测速、AI 及流媒体表标题带有「亲测」「独立验证」等字样，但未附带原始测试截图。</td>
<td>标题规范化为「历史测速资料」，正文保留原文字记录，明确标注「无本站独立原始证据，不作实测排名依据」。全站仅有 2026-08-11（16 张）与 2026-08-19（光速云 5 张）原始截图可标「实测截图支持」。</td>
</tr>
<tr>
<td><strong>18</strong></td>
<td>SEO / GEO 结构化映射</td>
<td>保证每品牌长尾问答与实体关系可溯源。</td>
<td>所有品牌独立绑定标题、H1、描述、实体三元组、候选词台账（标注非真实搜索量）与自然语言问答，并规范内链至 <a href="/graph/">M-Graph</a>。</td>
</tr>
</tbody>
</table>
</div>

### 5.1 全站 231 条原始含价行 vs 现行可比参考行的完整对账账本

为了确保审计透明度，下表给出全站 <code>231 条</code> 原始含价记录在「现行参考」、「历史多周期补充」与「四大历史档案」之间的精确数学对账（全部数字可由 <code>data/plans.json</code> 与 <code>DATA-AUDIT.md</code> 直接复核）：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr><th>记录分区分类</th><th>涉及品牌数量</th><th>包含记录行数</th><th>结构化状态与前台展示去向</th></tr>
</thead>
<tbody>
<tr>
<td><strong>现行在售参考核心行（不含 Firefly 历史多周期）</strong></td>
<td>19 家有详表在售参考品牌</td>
<td><strong>135 条</strong></td>
<td>进入 <a href="/pricing/">套餐价格数据库</a>、<a href="/ranking/">多维客观榜单</a> 与 <a href="/portfolio/">M-Portfolio 预算选单</a>（含光速云 7 档、暮光 9 档、飞猫 7 档、微风 6 档、星岛梦 9 档、隐形人 9 档等，另含 Firefly 现行 6 档）。</td>
</tr>
<tr>
<td><strong>Firefly 2026-08-09 历史多周期补充行</strong></td>
<td>1 家（Firefly 交叉留档）</td>
<td><strong>20 条</strong></td>
<td>对应 Lite/Plus/Blaze/Nova 的季付、半年付、年付、两年付、三年付历史价格行，在价格库中完整保留原始行号，但在年付预算分析中严格标明属于「历史多周期档案」。</td>
</tr>
<tr>
<td><strong>四大历史档案品牌明细行</strong></td>
<td>4 家（宇宙云 0 + 灵动云 29 + 浪网 29 + 边缘节点 18）</td>
<td><strong>76 条</strong></td>
<td><strong>全部保留在本页第三章明细表中</strong>，明确隔离于现行在售榜与预算计算器之外，供历史溯源与字段映射查证。</td>
</tr>
<tr>
<td><strong>缺详表仅摘要折算品牌（不虚构价表行）</strong></td>
<td>11 家（大佬云、极连云、速界、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云）</td>
<td><strong>0 条</strong></td>
<td>严格遵守 V2.2 冲突第 13 条规则，不拿「约 5.6 元/月」等近似摘要反推或虚构 <code>plans.json</code> 价格行，全站汇总精确为 <code>135 + 20 + 76 = 231 条</code>。</td>
</tr>
</tbody>
</table>
</div>

---

## 六、实操方法论：如何建立真正可审计的价格监测台账？

如果您是长期追踪机场市场变动的研究者、团队网络采购负责人，或希望在未来建立个人消费台账，请务必避免用「截图一张当前页就以为掌握历史」的粗糙做法。参考机场盟工程规范，一份合格的跨时间价格审计台账应当包含以下 6 个强制字段：

1. <strong>独立采样时间戳（<code>observedAt</code>）：</strong> 精确到 <code>YYYY-MM-DD</code>，如 <code>2026-12-09</code>，并且保存当时结算页面的完整静态快照或原文归档。
2. <strong>品牌与套餐唯一标识符（<code>brandId + planId</code>）：</strong> 防止商家把「极速版」改名或拆档后混淆比较（例如光速云极速版 ¥25/168GB 必须只和过去的极速版比较，不能和流光版 ¥34/268GB 或轻量版 ¥99/69GB 交叉比较）。
3. <strong>税后/通道实付净额与币种（<code>netPrice + currency</code>）：</strong> 区分原价与使用特定限时优惠码后的首单折后价；严禁把首单 8 折与过去原价并列画成降价。
4. <strong>单位流量成本归一化指标（<code>pricePerGb = price / totalPeriodGb</code>）：</strong> 很多服务商不涨价格，而是暗中把月付 200GB 下调至 150GB，或把常见节点倍率从 1× 调高至 1.5×。只有同时追踪 <code>¥/GB</code>，才能识别「缩量隐性涨价」。
5. <strong>权益变动标记（<code>entitlementDelta</code>）：</strong> 同步比对设备限制数、是否保留 Clash/Shadowrocket 第三方订阅支持、以及定制档独享 IP 边界是否发生变更。
6. <strong>促销态隔离标记（<code>isPromotional</code>）：</strong> 像唯兔云 ¥14.9 节假日限量款或边缘节点限时档，必须打上促销态标签，永远不进入主线价格曲线的基线采样中。

### 6.1 从「历史档案」迁回「现行在售」的五步复核准入门槛

若未来宇宙云、灵动云、浪网或边缘节点任意一家完成了最新在售核验并提交更新资料，本站亦绝不直接覆盖抹除历史数据，而是严格执行以下五步迁移流程：
1. <strong>入口与主体核验：</strong> 核实最新有效官网/控制台登录地址、当前主体说明及优惠码实际结算条款，确认不再依赖失效旧链接。
2. <strong>全量在售结算价采样：</strong> 抓取结算页真实标价、流量重置规则（每月重置 vs 全年总流量 vs 一次性）与原缺失字段补齐情况。
3. <strong>客户端与协议实证：</strong> 明确当前实际支持的自研客户端与第三方订阅格式，清除旧档案中的自相矛盾描述（如 VLESS 与 Trojan 混提问题）。
4. <strong>历史数据转置为 <code>T1</code> 基线：</strong> 将本页当前保留的 2026 年历史归档记录锁定为第一可比时间点 <code>T1</code>，新核验记录标记为 <code>T2</code>，仅对「同名同规格同周期」套餐首次开放涨跌幅计算（<code>comparableSeriesCount &gt; 0</code>）。
5. <strong>更新日志公开披露：</strong> 在 <a href="/changelog/">全站更新记录</a> 与 <a href="/corrections/">勘误与更正记录</a> 中同步公示变更日期、原始依据与前后字段对照。

如需查看当下全部 34 家品牌的现行去重价格与原始行全貌，请访问 <a href="/pricing/">套餐价格数据库（231 条全量归档）</a>；如需评估当期真实消费现金流，请前往 <a href="/portfolio/">M-Portfolio 方案组合预算工作台</a>。

---

## 常见问题与深度核验（AEO）

### 为什么机场盟目前不展示各品牌历史价格涨跌折线图？

依据本站「双时间点规则」，只有同一品牌、同一套餐在两个及以上真实可比时间点均保留独立可核验快照时，才允许计算价格涨跌幅。当前 price-history.json 中可比时间序列数量（comparableSeriesCount）为 0，主体为 2026-12 切片与历史留档，因此严禁虚构涨跌曲线。

### 被列入历史档案的宇宙云、灵动云、浪网和边缘节点，是否代表这四家品牌已经跑路或永久停运？

不代表。历史档案仅表示原始清单标注其为「历史档案、现行状态未确认」，缺少当期独立测速、在售确认或可用客户端证据，因此不得纳入现行在售榜与消费预算对比。机场盟从不无凭据地认定任何品牌跑路或停运。

### 为什么宇宙云在 76 条历史价格明细表里没有套餐行，却被列为四大历史档案品牌之一？

宇宙云（原档案第 16 号）在原始 V2.2 清单中仅记录了品牌级历史信息（VLESS、60+节点、三网优化及新客 8 折码 YUZHOU553），并未附带任何含人民币价格的详细套餐表，也没有当期客户端与测试记录，因此其套餐行数量为 0，在品牌总览表中独立留档。

### 灵动云和浪网历史表中为什么会有「原始缺失（每月）」以及「¥540」「¥3240」等高额年付记录？

这是因为原表部分条目（如浪网入门档、灵动云至尊私人定制）缺失了流量额度数字，程序解析时严格置空并标注「原始缺失」，绝不把「每月」字样误当流量。而高额记录（如灵动·破晓三年付 ¥2700、浪网商业三年付 ¥5400）在结构化入库时将半年付、两年付、三年付统一归类在年付大类下，原价完全保留未删改。

### 如何理解 V2.2 冲突治理中「旧摘要与详细价格表冲突」的处理原则？

当品牌顶部旧版文字摘要与下文详细价格表不一致时（如微风网络旧摘要 vs 详细 137元/年 100GB/月与 27元/月 200GB；隐形人旧 100GB vs 详细 24元/月 144GB；灵猫网络旧 19元 vs 详细 25元/月 150GB），均以结构化详细价格表作为现行优先参考，旧摘要保留为历史痕迹但不删除。

### 唯兔云 14.9 元月付与 79.9 元年付为什么不能当作长期在售基准价格？

V2.2 冲突治理规则明确将唯兔云 14.9 元/月（节假日限时开启）与 79.9 元/年（年付版限量款）界定为限时限量档位。将其混入长期在售基准价会导致未来续费预算严重低估，日常消费测算应以 19.9 元/月普通版及 120 元/年加强专线为准。

### 为什么小明 Cloud 的 365 天 600GB/2000GB 与隐形人 80GB 年付在历史冲突审计中被重点标记？

因为跨品牌比价中最容易发生的错误是把「365 天全年总流量」写成「每月流量」。V2.2 审计已强制锁定规则：小明 Cloud 365天-600G（¥20）和 365天-2000G（¥40）均为全年总流量，折合月均仅 50GB 与 166.7GB，绝非每月 600GB 或 2000GB。

### 原资料中部分测速表标题写着「亲测」或「独立实测」，为什么在本站只标注为历史文字记录？

依据事实证据治理标准，文字声称「亲测」或「独立验证」不等于仓库已存档可核验的原始截图与完整测试环境。未经原始截图支撑的 2026-10-19 文字测速表统一规范化为历史文字记录，不能冒充本站独立实测结论或性能排名。

### 如果同一品牌的「季付优惠价」和「常规月付价」同时存在，能用来算降价幅度吗？

不能。周期折扣（例如半年付、年付优惠）或节假日限时促销属于不同计费维度或不同促销条件下的定价，与同一标准套餐跨时间点的市场调价是两回事。只有同一标准套餐在两个独立时间点上可比，才能计入价格变化。

### 普通读者如何利用这份历史价格与冲突治理档案避坑？

第一，核对目标品牌是否属于四大历史档案，避免按未确认旧价格下单；第二，对照 18 项冲突清单核查优惠码限制（如光速云 99/147 不打折、Firefly 年付版不适用 firefly 码）与客户端限制（如快狸第三方订阅仅限一次性）；第三，对仅给近似折算月价的品牌不盲目反推年付实付额。
