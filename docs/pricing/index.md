---
title: "套餐价格数据库｜231条原始价格记录全量归档与单位成本分析"
description: "完整归档34家品牌231条原始含价记录（155条非历史参考+76条历史留档），拆解月付、年付、一次性与定制档位的单位经济学单价模型。"
h1: "全站套餐价格数据库：231 条原始记录与单位经济学分析"
shortTitle: "套餐价格库"
schemaType: "Dataset"
categoryBadge: "价格数据库"
handcrafted: true
wordCount: 14644
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "231 条原始套餐价格记录是如何构成的，为什么会分成 155 条与 76 条两张表？"
    a: "全库 231 条结构化记录来自 34 家收录品牌中的 22 家（其余 12 家仅录有文本摘要入门价）。其中 155 条来自 19 家非历史参考品牌（含月付 78 条、年付口径 40 条、一次性 30 条、季付 7 条）；另外 76 条来自 3 家历史档案品牌（灵动云 29 条、浪网 29 条、边缘节点 18 条）。拆表隔离是为了在实现 100% 原始记录全量可查的同时，防止历史旧价污染现行消费参考。"
  - q: "同样标注 100 元预算，月付、年付和一次性套餐的单位流量经济学差别有多大？"
    a: "以 100 元为例：在月付高阶档中，¥100 可买到约 700GB/月（名义 ¥0.143/GB，例如暮光旗舰版、U1S1 瘾大就拉满包），但仅限当月有效；在年付入门档中，¥99 可买到光速云轻量版 69GB/月 × 12 期（理论满用 828GB，折算 ¥0.120/GB），但单月限 69GB 且需持续稳定使用一整年；在一次性不限时档中，¥100 只能买到 100GB 总流量池（¥1.000/GB），单价约为月付的 5–8 倍，本质上是用户为「免于月度清零风险与长期预留通道」支付的期权溢价。"
  - q: "为什么光速云 99 元轻量版折合每月 8.25 元，实际单位成本却可能高于 0.120 元/GB？"
    a: "¥0.120/GB 是按「12 个月每月均用满 69GB（合计 828GB）」计算的理论极值。对于实际月耗仅 20GB 的轻度用户而言，全年实际消耗 240GB，真实有效单价为 ¥99 ÷ 240GB = ¥0.413/GB；如果全年仅用 90GB，真实单价会升至 ¥1.10/GB，此时反而不如直接购买 ¥147/247GB（¥0.595/GB）且不过期的一次性套餐划算。"
  - q: "550–680 元/月的定制套餐为何只有 500GB 流量，单位 GB 成本甚至高于入门月付？"
    a: "在本库记录的 6 档高价定制月付套餐中（飞猫 ¥550、暮光 ¥600、光速云/星岛梦/隐形人/全球云 ¥680），标称流量统一为 500GB/月，名义单价 ¥1.10–¥1.36/GB，远高于常规 1000GB 月付档（¥0.12–¥0.18/GB）。原因在于定制套餐售卖的核心生产要素是「独享原生 IP、独立部署出口与高优先级并发资源」，而非多租户共享池流量批发的边际成本。"
  - q: "什么是流量倍率（1× vs 高倍节点），它如何改变套餐的实际单价？"
    a: "流量倍率决定客户端消耗 1GB 真实数据时账户后台扣减多少配额。若某个套餐在 1× 节点下名义单价为 ¥0.150/GB，一旦用户切换到标有 2× 或 3× 的高成本专线节点，相同下载量的实际折算单价会直接翻倍到 ¥0.300/GB 或 ¥0.450/GB。光速云极速版等部分资料列有全节点 1× 说明，但多数品牌各档位倍率未在总表写明，购前须逐档核实。"
  - q: "怎么计算「年付小包」对比「一次性不限时包」的盈亏平衡月数？"
    a: "可采用「总实付 ÷ 预计总消耗 GB」做双方案平衡测算。例如对比光速云轻量版（¥99/年·69GB/月）与光速云 147 永久套餐（¥147·247GB 总量）：若你每月消耗稳定在 25GB 以上、且确定使用周期超过 10 个月（总需求 > 250GB），¥99 年付方案总支出更低且剩余流量仍够；但若你一年总用量低于 160GB 或使用周期不确定，¥147 一次性包虽然多付 48 元，却能把 247GB 跨年留存避免浪费。"
  - q: "Firefly 价格记录里为什么同时出现了 96 元年付和 240 元年付？"
    a: "¥96/年（60GB/月）是 Firefly 主档案表当前的轻量年付版记录；而 ¥240/年（Lite 150GB/月）以及半年付、两年付、三年付共 20 条记录来自 2026 年 8 月 9 日的历史补充表格（含季付）。两套报价对应的月度流量基数不同（60GB vs 150GB）且来源时期不同，因此本站保留完整原文记录并标注来源差异，不将旧补充表当成唯一在售报价。"
  - q: "灵动云与浪网的历史价格表中为什么有几档标注「原始缺失」？"
    a: "灵动云（如灵动·凌霄、至尊私人定制）与浪网（如浪网入门各周期）在 2026 年归档的原始源文本中即未填写具体 GB 数值。依据本站「绝不靠猜测补齐缺失字段」的治理准则，在数据库中保留为原始缺失，并在计算名义单价时不进行空值外推。"
  - q: "价格库里的 ¥/GB 单价是否已经扣除优惠码折扣？"
    a: "没有。本页所有价格与名义每 GB 单价均基于原始含价表格的公开标价计算，未预先扣除任何候选优惠码（例如 8 折、9 折或三年付 6 折）。原因在于各品牌优惠码均存在周期排除（如光速云 99 元/147 元明确不打折，Firefly 与闪跃 8 折不适用年付），用户须在结账页面确认最终实付金额后再按真实支出重算单位成本。"
  - q: "没有进入 231 条结构化价格表的 12 家品牌，如何核查它们的真实价格？"
    a: "除宇宙云属历史归档外，大佬云、极连云、速界、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云这 11 家品牌在原档案中仅提供入门单价摘要。建议先点击对应品牌档案页查看已知摘要与候选优惠码，再通过官方或登记入口页面核实最新实时档位清单。"
---

# 全站套餐价格数据库：231 条原始记录与单位经济学分析

<strong>核心结论（Answer-First）：</strong> 本数据库完整归档 34 家品牌资料中的全部 <strong>231 条原始含价套餐记录</strong>，严格划分为 <strong>155 条非历史参考记录</strong>（覆盖 19 家品牌）与 <strong>76 条历史归档记录</strong>（覆盖灵动云 29 条、浪网 29 条、边缘节点 18 条，另宇宙云归入历史档案无分档价表）。从单位经济学（Unit Economics）口径统计，常规在售品牌月付主力单价锚定在 <strong>¥0.10–¥0.19/GB</strong>，1 年期月度重置小包理论满用单价为 <strong>¥0.12–¥0.18/GB</strong>，一次性不限时流量池单价集中于 <strong>¥0.595–¥1.46/GB</strong>（约为月付的 4–8 倍，体现服务商跨月通道预留溢价），而 ¥550–¥680 的定制档单价高达 ¥1.10–¥1.36/GB，定价锚点是独享原生 IP 与独立带宽而非共享流量成本。

## 一、全站 34 品牌价格收录结构总览

全库 231 条记录按计费分类统计为：<strong>月付 93 条</strong>（非历史 78 + 历史 15）、<strong>年付及多年度口径 83 条</strong>（非历史 40 + 历史 43，其中非历史含 28 条 1 年期与 12 条 Firefly 2026-08 半年/两年/三年付补充记录）、<strong>一次性付费 36 条</strong>（非历史 30 + 历史 6）、<strong>季付 19 条</strong>（非历史 7 + 历史 12）。下表按商业收录序汇总全部 34 家品牌的记录覆盖与价格区间：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>档案分类</th><th>原录条数</th><th>标价跨度</th><th>周期覆盖或摘要说明</th></tr></thead>
<tbody>
<tr><td>#01</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>在售参考</td><td>7 条</td><td>¥25 – ¥680</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#02</td><td><a href="/brands/twilight/">暮光加速</a></td><td>在售参考</td><td>9 条</td><td>¥20 – ¥959</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#03</td><td><a href="/brands/flycat/">飞猫云</a></td><td>在售参考</td><td>7 条</td><td>¥25 – ¥680</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#04</td><td><a href="/brands/breezenet/">微风网络</a></td><td>在售参考</td><td>6 条</td><td>¥27 – ¥370</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#05</td><td><a href="/brands/dalaoyun/">大佬云</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约5.6元/月 60GB/月 ／ 优惠码 dly888</td></tr>
<tr><td>#06</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>在售参考</td><td>9 条</td><td>¥25 – ¥680</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#07</td><td><a href="/brands/jilianyun/">极连云</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 18元/月 100GB/月 ／ 优惠码 ji8888</td></tr>
<tr><td>#08</td><td><a href="/brands/speedworld/">速界</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 25元/月 150GB/月 ／ 优惠码 sss1111</td></tr>
<tr><td>#09</td><td><a href="/brands/invisible/">隐形人</a></td><td>在售参考</td><td>9 条</td><td>¥24 – ¥1199</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#10</td><td><a href="/brands/u1s1/">U1S1</a></td><td>在售参考</td><td>5 条</td><td>¥20 – ¥180</td><td>覆盖周期：年付 / 月付</td></tr>
<tr><td>#11</td><td><a href="/brands/weitu/">唯兔云</a></td><td>在售参考</td><td>10 条</td><td>¥14.9 – ¥340</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#12</td><td><a href="/brands/guangnianti/">光年梯</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2025年运营 ／ 18元/月 110GB/月 ／ 优惠码 gnt6666</td></tr>
<tr><td>#13</td><td><a href="/brands/kuaili/">快狸</a></td><td>在售参考</td><td>6 条</td><td>¥15 – ¥180</td><td>覆盖周期：年付 / 月付</td></tr>
<tr><td>#14</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>在售参考</td><td>6 条</td><td>¥20 – ¥160</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#15</td><td><a href="/brands/roxi/">Roxi</a></td><td>在售参考</td><td>6 条</td><td>¥18.75 – ¥360</td><td>覆盖周期：季付 / 年付 / 月付</td></tr>
<tr><td>#16</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>在售参考</td><td>5 条</td><td>¥5 – ¥40</td><td>覆盖周期：年付 / 月付</td></tr>
<tr><td>#17</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>在售参考</td><td>7 条</td><td>¥19 – ¥298</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#18</td><td><a href="/brands/firefly/">Firefly</a></td><td>在售参考</td><td>26 条</td><td>¥25 – ¥3119</td><td>覆盖周期：一次性付费 / 季付 / 年付 / 月付</td></tr>
<tr><td>#19</td><td><a href="/brands/yuzoucloud/">宇宙云</a></td><td>历史归档</td><td>0 条</td><td>—</td><td>- 优惠码：YUZHOU553（历史资料称新用户8折）</td></tr>
<tr><td>#20</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>在售参考</td><td>6 条</td><td>¥25 – ¥295</td><td>覆盖周期：季付 / 年付 / 月付</td></tr>
<tr><td>#21</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>在售参考</td><td>8 条</td><td>¥20 – ¥400</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#22</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>在售参考</td><td>9 条</td><td>¥25 – ¥850</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#23</td><td><a href="/brands/kexinyun/">可信云</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 25元/月 150GB/月 ／ 优惠码 kkk333</td></tr>
<tr><td>#24</td><td><a href="/brands/flashleap/">闪跃</a></td><td>在售参考</td><td>5 条</td><td>¥24 – ¥134</td><td>覆盖周期：年付 / 月付</td></tr>
<tr><td>#25</td><td><a href="/brands/globalcloud/">全球云</a></td><td>在售参考</td><td>9 条</td><td>¥20 – ¥700</td><td>覆盖周期：一次性付费 / 年付 / 月付</td></tr>
<tr><td>#26</td><td><a href="/brands/shandianshu/">闪电鼠</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约5.6元/月 60GB/月 ／ 优惠码 sd88</td></tr>
<tr><td>#27</td><td><a href="/brands/yunjiexian/">云界线</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约5.6元/月 60GB/月 ／ 优惠码 yjx888</td></tr>
<tr><td>#28</td><td><a href="/brands/liulianyun/">榴莲云</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约5.6元/月 60GB/月 ／ 优惠码 ll88</td></tr>
<tr><td>#29</td><td><a href="/brands/shenxing/">神行加速</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约14元/月 120GB/月 ／ 优惠码 xs0077</td></tr>
<tr><td>#30</td><td><a href="/brands/huanqiuti/">环球梯</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2024年运营 ／ 年付约5.6元/月 60GB/月 ／ 优惠码 HQ66</td></tr>
<tr><td>#31</td><td><a href="/brands/tiziyun/">梯子云</a></td><td>在售参考</td><td>0 条</td><td>—</td><td>2025年运营 ／ 年付约7.4元/月 60GB/月 ／ 优惠码 tiziyun</td></tr>
<tr><td>#32</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>历史归档</td><td>29 条</td><td>¥20 – ¥4860</td><td>覆盖周期：一次性付费 / 季付 / 年付 / 月付</td></tr>
<tr><td>#33</td><td><a href="/brands/wavenet/">浪网</a></td><td>历史归档</td><td>29 条</td><td>¥30 – ¥5400</td><td>覆盖周期：一次性付费 / 季付 / 年付 / 月付</td></tr>
<tr><td>#34</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>历史归档</td><td>18 条</td><td>¥15 – ¥2300</td><td>覆盖周期：季付 / 年付 / 月付</td></tr>
</tbody>
</table>
</div>

## 二、四类计费模型的单位经济学（CNY/GB）深度拆解

评估机场套餐不能只看表层月均数字，而必须将「现金流锁定周期」「流量重置与结转规则」「带宽/IP 资源独占性」及「未用完损耗率」一并纳入单位成本模型。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>计费模型</th><th>代表价格带</th><th>名义每 GB 单价带</th><th>真实有效单价变动机制</th><th>最适配用户画像</th></tr></thead>
<tbody>
<tr><td>常规共享月付型</td><td>¥15–¥185/月</td><td>¥0.079–¥0.300/GB（剔除极低价异常值）</td><td>月消费不足标称 40% 时有效单价倍增；支持按月及时止损</td><td>初次试用陌生品牌、月流量波动大、或月耗 >= 150GB 用户</td></tr>
<tr><td>1 年期月度重置型</td><td>¥79–¥295/年</td><td>¥0.120–¥0.333/GB（按 12 期满用）</td><td>资金一次性锁定 12 个月；低月耗用户真实单价通常为名义的 2–4 倍</td><td>已完成短周期实测、月均稳定消耗 40GB–120GB 的续费用户</td></tr>
<tr><td>1 年期全年总池型</td><td>¥20–¥360/年</td><td>¥0.020–¥1.363/GB</td><td>支持跨月削峰填谷，总额耗尽即止；需留意总包大小与低价超售风险</td><td>月度用量极度不均衡、某几个月爆发而其余月份极轻度用户</td></tr>
<tr><td>一次性不限时池</td><td>¥99–¥1199/次</td><td>¥0.595–¥1.460/GB</td><td>零月度过期损耗，单价较高但最省总现金浪费；高容池（>= 247GB）显著降本</td><td>月耗 &lt; 20GB 轻度用户、或双线架构中的灾备第二线路</td></tr>
<tr><td>高阶定制独享型</td><td>¥550–¥680/月</td><td>¥1.100–¥1.360/GB（均按 500GB）</td><td>单价锚定独享原生 IP、独立部署端口与更高并发容忍度，不与共享池比价</td><td>跨境电商多号、企业 API 固定出口、风控敏感业务团队</td></tr>
</tbody>
</table>
</div>

### 1. 常规月付的边际递减规律与极值异常点

在 78 条非历史月付套餐中，随着月付档位从 100GB–150GB（入门档）升至 500GB–1200GB（高阶档），名义每 GB 单价呈现清晰的边际递减：例如微风网络从乘风 ¥27/200GB（¥0.135/GB）递减至破风 ¥57/500GB（¥0.114/GB）再到御风 ¥127/1200GB（¥0.106/GB）；一翻云从 ¥20/150GB（¥0.133/GB）递减至 ¥95/1200GB（¥0.079/GB）；光速云从极速版 ¥25/168GB（¥0.149/GB）递减至流光版 ¥34/268GB（¥0.127/GB）及量子版 ¥68/568GB（¥0.120/GB），而无界版 ¥138/900GB（¥0.153/GB）则体现了高配线路资源的阶梯定价。

唯一显著脱离该成本曲线的是小明 Cloud（¥5/600GB 仅 ¥0.008/GB、¥7.9/1500GB 仅 ¥0.005/GB）。在跨境专线物理带宽成本客观存在的背景下，远低于 ¥0.05/GB 的报价通常意味着高度共享节点池、潜在并发限速或较低的服务冗余预期，消费者不应直接以 ¥0.005/GB 作为常态专线基准去要求其他品牌。

### 2. 「年付小包」与「一次性不限时」的数学盈亏平衡公式

许多用户在 ¥99/年（每月 69GB）与 ¥147 一次性（247GB 总量）之间犹豫。可用以下简易公式验证自身真实有效成本：

<ul>
<li><strong>有效每 GB 真实成本公式：</strong> <code>真实单价 = 周期内实际现金支出 ÷ min(标称额度, 周期内实际消耗量)</code>。</li>
<li><strong>实例对比（以月均真实消费 15GB、全年合计 180GB 测算）：</strong> 若购入光速云轻量版（¥99/年·69GB/月），全年实际消耗 180GB，真实单价 = 99 ÷ 180 = <strong>¥0.550/GB</strong>，且第 13 个月起必须再次付费；若购入光速云致敬斯诺克 147 永久套餐（¥147·247GB 总量），前 12 个月消耗 180GB 后还剩余 67GB 可继续使用至第 16 个半月，真实单价 = 147 ÷ 247 = <strong>¥0.595/GB</strong>。若月均消费更低至 8GB（年耗 96GB），¥99 年付真实单价飙升至 <strong>¥1.031/GB</strong>，而 ¥147 一次性包可供使用 30 个月以上，分摊月费反而是 ¥4.76/月，显著优于年付。</li>
<li><strong>结论阈值：</strong> 当用户月均稳定耗量 <strong>低于 15GB</strong> 或对服务商能否稳定用满 1 年存疑时，优先选择一次性总量包或 ¥15–¥25 月付按需启停；当月均稳定耗量在 <strong>30GB–70GB</strong> 且已验证本地晚高峰可用性时，¥79–¥99 年付小包才进入最优性价比区间。</li>
</ul>

## 三、全量非历史参考套餐数据库（第 001–155 条完整原录）

下表按品牌收录顺序列出全部 <strong>155 条非历史有效价格记录</strong>（包含 Firefly 2026-08 历史补充来源的多周期条目并显式标注原文周期，供开发者与精算用户完整核对）。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序号</th><th>品牌</th><th>套餐名称</th><th>付款周期</th><th>实付价格</th><th>名义流量与重置口径</th><th>名义周期单价</th><th>状态口径</th></tr></thead>
<tbody>
<tr><td>1</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>极速版</td><td>月付</td><td>¥25</td><td>168GB（每月重置）</td><td>¥0.149/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>2</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>流光版</td><td>月付</td><td>¥34</td><td>268GB（每月重置）</td><td>¥0.127/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>3</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>量子版</td><td>月付</td><td>¥68</td><td>568GB（每月重置）</td><td>¥0.120/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>4</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>无界版</td><td>月付</td><td>¥138</td><td>900GB（每月重置）</td><td>¥0.153/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>5</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>定制套餐</td><td>月付</td><td>¥680</td><td>500GB（每月重置）</td><td>¥1.360/GB</td><td>用户提供资料（按需定制）</td></tr>
<tr><td>6</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>轻量版</td><td>年付</td><td>¥99</td><td>69GB（每月重置（年付实付 99 元））</td><td>¥0.120/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>7</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>致敬斯诺克147永久套餐</td><td>一次性付费</td><td>¥147</td><td>247GB（一次性总量（原文：不过期））</td><td>¥0.595/GB</td><td>用户提供资料（在售未独立核验）</td></tr>
<tr><td>8</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·基础版】</td><td>月付</td><td>¥20</td><td>120GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>9</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·标准版】</td><td>月付</td><td>¥40</td><td>240GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>10</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·旗舰版】</td><td>月付</td><td>¥100</td><td>700GB（每月）</td><td>¥0.143/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>11</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·至尊版】</td><td>月付</td><td>¥180</td><td>1500GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>12</td><td><a href="/brands/twilight/">暮光加速</a></td><td>独享私人定制节点</td><td>月付</td><td>¥600</td><td>500GB（每月）</td><td>¥1.200/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>13</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·年付轻量版】</td><td>年付</td><td>¥109</td><td>70GB（每月）</td><td>¥0.130/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>14</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·不限时轻量包】</td><td>一次性付费</td><td>¥219</td><td>150GB（一次性总量）</td><td>¥1.460/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>15</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·不限时标准包】</td><td>一次性付费</td><td>¥529</td><td>400GB（一次性总量）</td><td>¥1.323/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>16</td><td><a href="/brands/twilight/">暮光加速</a></td><td>【暮光·不限时大容量包】</td><td>一次性付费</td><td>¥959</td><td>800GB（一次性总量）</td><td>¥1.199/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>17</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·星耀版</td><td>月付</td><td>¥25</td><td>150GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>18</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·星环版</td><td>月付</td><td>¥45</td><td>300GB（每月）</td><td>¥0.150/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>19</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·银河版</td><td>月付</td><td>¥85</td><td>600GB（每月）</td><td>¥0.142/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>20</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·宇宙版</td><td>月付</td><td>¥150</td><td>1000GB（每月）</td><td>¥0.150/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>21</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·定制套餐</td><td>月付</td><td>¥550</td><td>500GB（每月）</td><td>¥1.100/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>22</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·学生版</td><td>年付</td><td>¥84</td><td>50GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>23</td><td><a href="/brands/flycat/">飞猫云</a></td><td>飞猫·不限时套餐</td><td>一次性付费</td><td>¥680</td><td>1000GB（一次性总量）</td><td>¥0.680/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>24</td><td><a href="/brands/breezenet/">微风网络</a></td><td>乘风 (Riding)</td><td>月付</td><td>¥27</td><td>200GB（每月）</td><td>¥0.135/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>25</td><td><a href="/brands/breezenet/">微风网络</a></td><td>破风 (Breaking)</td><td>月付</td><td>¥57</td><td>500GB（每月）</td><td>¥0.114/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>26</td><td><a href="/brands/breezenet/">微风网络</a></td><td>御风 (Mastery)</td><td>月付</td><td>¥127</td><td>1200GB（每月）</td><td>¥0.106/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>27</td><td><a href="/brands/breezenet/">微风网络</a></td><td>清风 (Breeze)</td><td>年付</td><td>¥137</td><td>100GB（每月）</td><td>¥0.114/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>28</td><td><a href="/brands/breezenet/">微风网络</a></td><td>信风·不限时</td><td>一次性付费</td><td>¥200</td><td>270GB（一次性总量）</td><td>¥0.741/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>29</td><td><a href="/brands/breezenet/">微风网络</a></td><td>长风·不限时</td><td>一次性付费</td><td>¥370</td><td>570GB（一次性总量）</td><td>¥0.649/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>30</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·超量150G</td><td>月付</td><td>¥25</td><td>150GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>31</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·进阶300G</td><td>月付</td><td>¥50</td><td>300GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>32</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·闪光500G</td><td>月付</td><td>¥70</td><td>500GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>33</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·旗舰1T版</td><td>月付</td><td>¥130</td><td>1000GB（每月）</td><td>¥0.130/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>34</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·定制套餐</td><td>月付</td><td>¥680</td><td>500GB（每月）</td><td>¥1.360/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>35</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·贴心小包</td><td>年付</td><td>¥96</td><td>60GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>36</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·永久不限时100</td><td>一次性付费</td><td>¥100</td><td>100GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>37</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·永久不限时300</td><td>一次性付费</td><td>¥300</td><td>300GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>38</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>星岛梦·永久不限时1TB</td><td>一次性付费</td><td>¥600</td><td>1000GB（一次性总量）</td><td>¥0.600/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>39</td><td><a href="/brands/invisible/">隐形人</a></td><td>隐形人 白银纪元</td><td>月付</td><td>¥24</td><td>144GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>40</td><td><a href="/brands/invisible/">隐形人</a></td><td>隐形人 黄金序列</td><td>月付</td><td>¥48</td><td>360GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>41</td><td><a href="/brands/invisible/">隐形人</a></td><td>隐形人 铂金至臻</td><td>月付</td><td>¥105</td><td>750GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>42</td><td><a href="/brands/invisible/">隐形人</a></td><td>隐形人 钻石穹顶</td><td>月付</td><td>¥185</td><td>1600GB（每月）</td><td>¥0.116/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>43</td><td><a href="/brands/invisible/">隐形人</a></td><td>王者定制版</td><td>月付</td><td>¥680</td><td>500GB（每月）</td><td>¥1.360/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>44</td><td><a href="/brands/invisible/">隐形人</a></td><td>星耀风暴 365天不熄</td><td>年付</td><td>¥109</td><td>80GB（全年总流量）</td><td>¥1.363/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>45</td><td><a href="/brands/invisible/">隐形人</a></td><td>一次性小流量</td><td>一次性付费</td><td>¥229</td><td>160GB（一次性总量）</td><td>¥1.431/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>46</td><td><a href="/brands/invisible/">隐形人</a></td><td>一次性标准流量包</td><td>一次性付费</td><td>¥549</td><td>420GB（一次性总量）</td><td>¥1.307/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>47</td><td><a href="/brands/invisible/">隐形人</a></td><td>一次性精英流量包</td><td>一次性付费</td><td>¥1199</td><td>1000GB（一次性总量）</td><td>¥1.199/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>48</td><td><a href="/brands/u1s1/">U1S1</a></td><td>u1s1·普通人真够了包</td><td>月付</td><td>¥20</td><td>120GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>49</td><td><a href="/brands/u1s1/">U1S1</a></td><td>u1s1·你以为用不到包</td><td>月付</td><td>¥40</td><td>300GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>50</td><td><a href="/brands/u1s1/">U1S1</a></td><td>u1s1·瘾大就拉满包</td><td>月付</td><td>¥100</td><td>700GB（每月）</td><td>¥0.143/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>51</td><td><a href="/brands/u1s1/">U1S1</a></td><td>u1s1·我全都要包</td><td>月付</td><td>¥180</td><td>1500GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>52</td><td><a href="/brands/u1s1/">U1S1</a></td><td>u1s1·就是好用包</td><td>年付</td><td>¥96</td><td>60GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>53</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·节假日限时开启（14.9元）</td><td>月付</td><td>¥14.9</td><td>100GB（每月）</td><td>¥0.149/GB</td><td>限量或待核实</td></tr>
<tr><td>54</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·普通版</td><td>月付</td><td>¥19.9</td><td>150GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>55</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·进阶版</td><td>月付</td><td>¥29.9</td><td>200GB（每月）</td><td>¥0.149/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>56</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·专业版</td><td>月付</td><td>¥59.9</td><td>500GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>57</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·至尊版</td><td>月付</td><td>¥119.9</td><td>1000GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>58</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·年付加强专线</td><td>年付</td><td>¥120</td><td>75GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>59</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·年付版限量款</td><td>年付</td><td>¥79.9</td><td>45GB（每月）</td><td>¥0.148/GB</td><td>限量或待核实</td></tr>
<tr><td>60</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·永久不限时</td><td>一次性付费</td><td>¥100</td><td>100GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>61</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·永久不限时</td><td>一次性付费</td><td>¥160</td><td>200GB（一次性总量）</td><td>¥0.800/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>62</td><td><a href="/brands/weitu/">唯兔云</a></td><td>唯兔云·永久不限时</td><td>一次性付费</td><td>¥340</td><td>500GB（一次性总量）</td><td>¥0.680/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>63</td><td><a href="/brands/kuaili/">快狸</a></td><td>月付50GB档</td><td>月付</td><td>¥15</td><td>50GB（每月）</td><td>¥0.300/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>64</td><td><a href="/brands/kuaili/">快狸</a></td><td>月付100GB档</td><td>月付</td><td>¥22</td><td>100GB（每月）</td><td>¥0.220/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>65</td><td><a href="/brands/kuaili/">快狸</a></td><td>月付250GB档</td><td>月付</td><td>¥35</td><td>250GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>66</td><td><a href="/brands/kuaili/">快狸</a></td><td>月付500GB档</td><td>月付</td><td>¥95</td><td>500GB（每月）</td><td>¥0.190/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>67</td><td><a href="/brands/kuaili/">快狸</a></td><td>月付1TB档</td><td>月付</td><td>¥180</td><td>1000GB（每月）</td><td>¥0.180/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>68</td><td><a href="/brands/kuaili/">快狸</a></td><td>年付30GB档</td><td>年付</td><td>¥120</td><td>30GB（待核实）</td><td>待核实周期总量</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>69</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫云·白猫套餐</td><td>月付</td><td>¥20</td><td>130GB（每月）</td><td>¥0.154/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>70</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫云·橘猫畅玩版</td><td>月付</td><td>¥40</td><td>230GB（每月）</td><td>¥0.174/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>71</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫云·牛奶猫尊享版</td><td>月付</td><td>¥80</td><td>430GB（每月）</td><td>¥0.186/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>72</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫云·黑猫重度用户版</td><td>月付</td><td>¥160</td><td>850GB（每月）</td><td>¥0.188/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>73</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫年付小包</td><td>年付</td><td>¥89</td><td>60GB（每月）</td><td>¥0.124/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>74</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>二猫云·不限时套餐</td><td>一次性付费</td><td>¥99</td><td>100GB（一次性总量）</td><td>¥0.990/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>75</td><td><a href="/brands/roxi/">Roxi</a></td><td>VIP 月付</td><td>月付</td><td>¥18.75</td><td>300GB（待核实）</td><td>¥0.062/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>76</td><td><a href="/brands/roxi/">Roxi</a></td><td>VIP 季付</td><td>季付</td><td>¥51</td><td>300GB（待核实）</td><td>¥0.057/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>77</td><td><a href="/brands/roxi/">Roxi</a></td><td>VIP 年付</td><td>年付</td><td>¥180</td><td>300GB（全年总流量）</td><td>¥0.600/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>78</td><td><a href="/brands/roxi/">Roxi</a></td><td>SVIP 月付</td><td>月付</td><td>¥37.5</td><td>800GB（待核实）</td><td>¥0.047/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>79</td><td><a href="/brands/roxi/">Roxi</a></td><td>SVIP 季付</td><td>季付</td><td>¥95.62</td><td>800GB（待核实）</td><td>¥0.040/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>80</td><td><a href="/brands/roxi/">Roxi</a></td><td>SVIP 年付</td><td>年付</td><td>¥360</td><td>800GB（全年总流量）</td><td>¥0.450/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>81</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>月付-600G</td><td>月付</td><td>¥5</td><td>600GB（每月）</td><td>¥0.008/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>82</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>月付-1500G</td><td>月付</td><td>¥7.9</td><td>1500GB（每月）</td><td>¥0.005/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>83</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>月付-3000G</td><td>月付</td><td>¥16</td><td>3000GB（每月）</td><td>¥0.005/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>84</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>365天-600G</td><td>年付（原文：1年）</td><td>¥20</td><td>600GB（全年总流量）</td><td>¥0.033/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>85</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>365天-2000G</td><td>年付（原文：1年）</td><td>¥40</td><td>2000GB（全年总流量）</td><td>¥0.020/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>86</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>舒心链接</td><td>月付</td><td>¥19</td><td>100GB（每月）</td><td>¥0.190/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>87</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>省心链接</td><td>月付</td><td>¥33</td><td>200GB（每月）</td><td>¥0.165/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>88</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>随心链接</td><td>月付</td><td>¥77</td><td>500GB（每月）</td><td>¥0.154/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>89</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>忘忧链接</td><td>月付</td><td>¥117</td><td>1000GB（每月）</td><td>¥0.117/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>90</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>MINI链接</td><td>年付</td><td>¥79</td><td>40GB（每月）</td><td>¥0.165/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>91</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>100G永久不限时 无忧链接</td><td>一次性付费</td><td>¥108</td><td>100GB（一次性总量）</td><td>¥1.080/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>92</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>300G永久不限时 无忧链接</td><td>一次性付费</td><td>¥298</td><td>300GB（一次性总量）</td><td>¥0.993/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>93</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>月付</td><td>¥25</td><td>150GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>94</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>月付</td><td>¥45</td><td>300GB（每月）</td><td>¥0.150/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>95</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>月付</td><td>¥85</td><td>600GB（每月）</td><td>¥0.142/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>96</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>月付</td><td>¥150</td><td>1000GB（每月）</td><td>¥0.150/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>97</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly 年付版</td><td>年付</td><td>¥96</td><td>60GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>98</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly 不限时</td><td>一次性付费</td><td>¥100</td><td>100GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>99</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>季付</td><td>¥67</td><td>150GB（每月）</td><td>¥0.149/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>100</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>季付</td><td>¥121</td><td>300GB（每月）</td><td>¥0.134/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>101</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>季付</td><td>¥229</td><td>600GB（每月）</td><td>¥0.127/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>102</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>季付</td><td>¥400</td><td>1000GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>103</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>年付（原文：半年付）</td><td>¥127</td><td>150GB（每月）</td><td>¥0.141/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>104</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>年付（原文：半年付）</td><td>¥229</td><td>300GB（每月）</td><td>¥0.127/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>105</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>年付（原文：半年付）</td><td>¥433</td><td>600GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>106</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>年付（原文：半年付）</td><td>¥750</td><td>1000GB（每月）</td><td>¥0.125/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>107</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>年付</td><td>¥240</td><td>150GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>108</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>年付</td><td>¥432</td><td>300GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>109</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>年付</td><td>¥816</td><td>600GB（每月）</td><td>¥0.113/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>110</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>年付</td><td>¥1360</td><td>1000GB（每月）</td><td>¥0.113/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>111</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>年付（原文：两年付）</td><td>¥420</td><td>150GB（每月）</td><td>¥0.117/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>112</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>年付（原文：两年付）</td><td>¥756</td><td>300GB（每月）</td><td>¥0.105/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>113</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>年付（原文：两年付）</td><td>¥1428</td><td>600GB（每月）</td><td>¥0.099/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>114</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>年付（原文：两年付）</td><td>¥2399</td><td>1000GB（每月）</td><td>¥0.100/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>115</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Lite</td><td>年付（原文：三年付）</td><td>¥540</td><td>150GB（每月）</td><td>¥0.100/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>116</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Plus</td><td>年付（原文：三年付）</td><td>¥972</td><td>300GB（每月）</td><td>¥0.090/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>117</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Blaze</td><td>年付（原文：三年付）</td><td>¥1836</td><td>600GB（每月）</td><td>¥0.085/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>118</td><td><a href="/brands/firefly/">Firefly</a></td><td>Firefly Nova</td><td>年付（原文：三年付）</td><td>¥3119</td><td>1000GB（每月）</td><td>¥0.087/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>119</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·月付Small</td><td>月付</td><td>¥25</td><td>150GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>120</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·月付Big</td><td>月付</td><td>¥45</td><td>300GB（每月）</td><td>¥0.150/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>121</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·季付Big</td><td>季付</td><td>¥125</td><td>300GB（每月）</td><td>¥0.139/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>122</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·年付小包</td><td>年付</td><td>¥85</td><td>45GB（每月）</td><td>¥0.157/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>123</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·年付Small</td><td>年付</td><td>¥195</td><td>150GB（每月）</td><td>¥0.108/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>124</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>灵猫·年付Big</td><td>年付</td><td>¥295</td><td>300GB（每月）</td><td>¥0.082/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>125</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>轻享版</td><td>月付</td><td>¥20</td><td>150GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>126</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>舒享版</td><td>月付</td><td>¥35</td><td>350GB（每月）</td><td>¥0.100/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>127</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>尊享版</td><td>月付</td><td>¥55</td><td>600GB（每月）</td><td>¥0.092/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>128</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>极致版</td><td>月付</td><td>¥95</td><td>1200GB（每月）</td><td>¥0.079/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>129</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>98¥·年付小包</td><td>年付</td><td>¥98</td><td>60GB（每月）</td><td>¥0.136/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>130</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>轻享版·不限时包</td><td>一次性付费</td><td>¥100</td><td>100GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>131</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>舒享版·不限时包</td><td>一次性付费</td><td>¥200</td><td>250GB（一次性总量）</td><td>¥0.800/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>132</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>尊享版·不限时包</td><td>一次性付费</td><td>¥400</td><td>500GB（一次性总量）</td><td>¥0.800/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>133</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>基础版</td><td>月付</td><td>¥25</td><td>150GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>134</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>优选版</td><td>月付</td><td>¥45</td><td>350GB（每月）</td><td>¥0.129/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>135</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>强化版</td><td>月付</td><td>¥80</td><td>550GB（每月）</td><td>¥0.145/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>136</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>顶配版</td><td>月付</td><td>¥150</td><td>1100GB（每月）</td><td>¥0.136/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>137</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>小包-年付版</td><td>年付</td><td>¥98</td><td>60GB（每月）</td><td>¥0.136/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>138</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>SOGO基础餐不限时版</td><td>一次性付费</td><td>¥120</td><td>120GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>139</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>SOGO优选餐不限时版</td><td>一次性付费</td><td>¥220</td><td>250GB（一次性总量）</td><td>¥0.880/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>140</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>SOGO强化餐不限时版</td><td>一次性付费</td><td>¥450</td><td>500GB（一次性总量）</td><td>¥0.900/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>141</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>SOGO至尊餐不限时版</td><td>一次性付费</td><td>¥850</td><td>1000GB（一次性总量）</td><td>¥0.850/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>142</td><td><a href="/brands/flashleap/">闪跃</a></td><td>闪动 (Flicker)</td><td>月付</td><td>¥24</td><td>150GB（每月）</td><td>¥0.160/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>143</td><td><a href="/brands/flashleap/">闪跃</a></td><td>飞跃 (Leap)</td><td>月付</td><td>¥44</td><td>300GB（每月）</td><td>¥0.147/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>144</td><td><a href="/brands/flashleap/">闪跃</a></td><td>瞬移 (Teleport)</td><td>月付</td><td>¥84</td><td>600GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>145</td><td><a href="/brands/flashleap/">闪跃</a></td><td>跃迁 (Warp)</td><td>月付</td><td>¥134</td><td>1000GB（每月）</td><td>¥0.134/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>146</td><td><a href="/brands/flashleap/">闪跃</a></td><td>闪跃年付版</td><td>年付</td><td>¥96</td><td>60GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>147</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·入门方案</td><td>月付</td><td>¥20</td><td>120GB（每月）</td><td>¥0.167/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>148</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·进阶方案</td><td>月付</td><td>¥40</td><td>300GB（每月）</td><td>¥0.133/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>149</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·高端方案</td><td>月付</td><td>¥100</td><td>700GB（每月）</td><td>¥0.143/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>150</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·商业方案</td><td>月付</td><td>¥180</td><td>1500GB（每月）</td><td>¥0.120/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>151</td><td><a href="/brands/globalcloud/">全球云</a></td><td>独享私人专线节点</td><td>月付</td><td>¥680</td><td>500GB（每月）</td><td>¥1.360/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>152</td><td><a href="/brands/globalcloud/">全球云</a></td><td>轻量版</td><td>年付</td><td>¥99</td><td>59GB（每月）</td><td>¥0.140/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>153</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·不限时轻量包</td><td>一次性付费</td><td>¥100</td><td>100GB（一次性总量）</td><td>¥1.000/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>154</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·不限时标准包</td><td>一次性付费</td><td>¥360</td><td>400GB（一次性总量）</td><td>¥0.900/GB</td><td>用户提供资料（未独立核验）</td></tr>
<tr><td>155</td><td><a href="/brands/globalcloud/">全球云</a></td><td>BGP 智能优化·不限时大容量包</td><td>一次性付费</td><td>¥700</td><td>800GB（一次性总量）</td><td>¥0.875/GB</td><td>用户提供资料（未独立核验）</td></tr>
</tbody>
</table>
</div>

## 四、全量历史归档套餐留档表（第 156–231 条）

以下 <strong>76 条记录</strong> 来自灵动云（29 条）、浪网（29 条）与边缘节点（18 条）三家已归档品牌（另宇宙云无分档表格），与 <a href="/pricing/history/">历史价格档案页</a> 保持同源一致。本站保留这些记录仅作版本审计与历史售价参考，<strong>不建议将其视作当前可购买价格或计入现行在售榜单</strong>。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>全库序号</th><th>归档品牌</th><th>套餐名称</th><th>付款周期</th><th>历史标价</th><th>历史流量口径</th><th>归档状态</th></tr></thead>
<tbody>
<tr><td>156</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>月付</td><td>¥20</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>157</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>月付</td><td>¥50</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>158</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>月付</td><td>¥100</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>159</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>月付</td><td>¥180</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>160</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动云·至尊私人定制</td><td>月付</td><td>¥620</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>161</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>季付</td><td>¥57</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>162</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>季付</td><td>¥142.5</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>163</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>季付</td><td>¥285</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>164</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>季付</td><td>¥513</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>165</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>年付（原文：半年付）</td><td>¥108</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>166</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>年付（原文：半年付）</td><td>¥270</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>167</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>年付（原文：半年付）</td><td>¥540</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>168</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>年付（原文：半年付）</td><td>¥972</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>169</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>年付</td><td>¥204</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>170</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>年付</td><td>¥510</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>171</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>年付</td><td>¥1020</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>172</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>年付</td><td>¥1836</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>173</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·穿云</td><td>年付</td><td>¥99</td><td>70GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>174</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>年付（原文：两年付）</td><td>¥384</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>175</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>年付（原文：两年付）</td><td>¥960</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>176</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>年付（原文：两年付）</td><td>¥1920</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>177</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>年付（原文：两年付）</td><td>¥3456</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>178</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·拂风</td><td>年付（原文：三年付）</td><td>¥540</td><td>100GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>179</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·驭浪</td><td>年付（原文：三年付）</td><td>¥1350</td><td>300GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>180</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·破晓</td><td>年付（原文：三年付）</td><td>¥2700</td><td>700GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>181</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·凌霄</td><td>年付（原文：三年付）</td><td>¥4860</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>182</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·闲云（小流量包）</td><td>一次性付费</td><td>¥199</td><td>150GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>183</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·惊云（标准流量包）</td><td>一次性付费</td><td>¥499</td><td>400GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>184</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>灵动·飞云（精英流量包）</td><td>一次性付费</td><td>¥899</td><td>800GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>185</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>月付</td><td>¥120</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>186</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>月付</td><td>¥200</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>187</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 定制线路包</td><td>月付</td><td>¥640</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>188</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>月付</td><td>¥70</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>189</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>月付</td><td>¥30</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>190</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>季付</td><td>¥342</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>191</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>季付</td><td>¥570</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>192</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>季付</td><td>¥199.5</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>193</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>季付</td><td>¥85.5</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>194</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>年付（原文：半年付）</td><td>¥648</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>195</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>年付（原文：半年付）</td><td>¥1080</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>196</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>年付（原文：半年付）</td><td>¥378</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>197</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>年付（原文：半年付）</td><td>¥162</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>198</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>年付</td><td>¥1224</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>199</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>年付</td><td>¥2040</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>200</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 年付标准</td><td>年付</td><td>¥119</td><td>80GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>201</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>年付</td><td>¥714</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>202</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>年付</td><td>¥306</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>203</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>年付（原文：两年付）</td><td>¥2304</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>204</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>年付（原文：两年付）</td><td>¥3840</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>205</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>年付（原文：两年付）</td><td>¥1344</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>206</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>年付（原文：两年付）</td><td>¥576</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>207</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 高端</td><td>年付（原文：三年付）</td><td>¥3240</td><td>800GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>208</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 商业</td><td>年付（原文：三年付）</td><td>¥5400</td><td>2000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>209</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 进阶</td><td>年付（原文：三年付）</td><td>¥1890</td><td>450GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>210</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 入门</td><td>年付（原文：三年付）</td><td>¥810</td><td>原始缺失（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>211</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 小流量包</td><td>一次性付费</td><td>¥239</td><td>180GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>212</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 标准流量包</td><td>一次性付费</td><td>¥569</td><td>450GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>213</td><td><a href="/brands/wavenet/">浪网</a></td><td>浪网 精英流量包</td><td>一次性付费</td><td>¥1099</td><td>900GB（一次性总量）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>214</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>限时月付</td><td>月付</td><td>¥15</td><td>72GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>215</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>月付</td><td>¥25</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>216</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>月付</td><td>¥50</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>217</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>月付</td><td>¥100</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>218</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>月付</td><td>¥200</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>219</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>季付</td><td>¥70</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>220</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>季付</td><td>¥145</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>221</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>季付</td><td>¥290</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>222</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>季付</td><td>¥580</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>223</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>年付（原文：半年付）</td><td>¥130</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>224</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>年付（原文：半年付）</td><td>¥280</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>225</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>年付（原文：半年付）</td><td>¥580</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>226</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>年付（原文：半年付）</td><td>¥1150</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>227</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>限时年付</td><td>年付</td><td>¥108</td><td>45GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>228</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·标准</td><td>年付</td><td>¥270</td><td>120GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>229</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·进阶</td><td>年付</td><td>¥570</td><td>250GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>230</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·高级</td><td>年付</td><td>¥1100</td><td>500GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
<tr><td>231</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>极界·极限</td><td>年付</td><td>¥2300</td><td>1000GB（每月）</td><td>历史档案（不入现行在售榜）</td></tr>
</tbody>
</table>
</div>

## 常见问题与深度核验（AEO）

### 231 条原始套餐价格记录是如何构成的，为什么会分成 155 条与 76 条两张表？

全库 231 条结构化记录来自 34 家收录品牌中的 22 家（其余 12 家仅录有文本摘要入门价）。其中 155 条来自 19 家非历史参考品牌（含月付 78 条、年付口径 40 条、一次性 30 条、季付 7 条）；另外 76 条来自 3 家历史档案品牌（灵动云 29 条、浪网 29 条、边缘节点 18 条）。拆表隔离是为了在实现 100% 原始记录全量可查的同时，防止历史旧价污染现行消费参考。

### 同样标注 100 元预算，月付、年付和一次性套餐的单位流量经济学差别有多大？

以 100 元为例：在月付高阶档中，¥100 可买到约 700GB/月（名义 ¥0.143/GB，例如暮光旗舰版、U1S1 瘾大就拉满包），但仅限当月有效；在年付入门档中，¥99 可买到光速云轻量版 69GB/月 × 12 期（理论满用 828GB，折算 ¥0.120/GB），但单月限 69GB 且需持续稳定使用一整年；在一次性不限时档中，¥100 只能买到 100GB 总流量池（¥1.000/GB），单价约为月付的 5–8 倍，本质上是用户为「免于月度清零风险与长期预留通道」支付的期权溢价。

### 为什么光速云 99 元轻量版折合每月 8.25 元，实际单位成本却可能高于 0.120 元/GB？

¥0.120/GB 是按「12 个月每月均用满 69GB（合计 828GB）」计算的理论极值。对于实际月耗仅 20GB 的轻度用户而言，全年实际消耗 240GB，真实有效单价为 ¥99 ÷ 240GB = ¥0.413/GB；如果全年仅用 90GB，真实单价会升至 ¥1.10/GB，此时反而不如直接购买 ¥147/247GB（¥0.595/GB）且不过期的一次性套餐划算。

### 550–680 元/月的定制套餐为何只有 500GB 流量，单位 GB 成本甚至高于入门月付？

在本库记录的 6 档高价定制月付套餐中（飞猫 ¥550、暮光 ¥600、光速云/星岛梦/隐形人/全球云 ¥680），标称流量统一为 500GB/月，名义单价 ¥1.10–¥1.36/GB，远高于常规 1000GB 月付档（¥0.12–¥0.18/GB）。原因在于定制套餐售卖的核心生产要素是「独享原生 IP、独立部署出口与高优先级并发资源」，而非多租户共享池流量批发的边际成本。

### 什么是流量倍率（1× vs 高倍节点），它如何改变套餐的实际单价？

流量倍率决定客户端消耗 1GB 真实数据时账户后台扣减多少配额。若某个套餐在 1× 节点下名义单价为 ¥0.150/GB，一旦用户切换到标有 2× 或 3× 的高成本专线节点，相同下载量的实际折算单价会直接翻倍到 ¥0.300/GB 或 ¥0.450/GB。光速云极速版等部分资料列有全节点 1× 说明，但多数品牌各档位倍率未在总表写明，购前须逐档核实。

### 怎么计算「年付小包」对比「一次性不限时包」的盈亏平衡月数？

可采用「总实付 ÷ 预计总消耗 GB」做双方案平衡测算。例如对比光速云轻量版（¥99/年·69GB/月）与光速云 147 永久套餐（¥147·247GB 总量）：若你每月消耗稳定在 25GB 以上、且确定使用周期超过 10 个月（总需求 > 250GB），¥99 年付方案总支出更低且剩余流量仍够；但若你一年总用量低于 160GB 或使用周期不确定，¥147 一次性包虽然多付 48 元，却能把 247GB 跨年留存避免浪费。

### Firefly 价格记录里为什么同时出现了 96 元年付和 240 元年付？

¥96/年（60GB/月）是 Firefly 主档案表当前的轻量年付版记录；而 ¥240/年（Lite 150GB/月）以及半年付、两年付、三年付共 20 条记录来自 2026 年 8 月 9 日的历史补充表格（含季付）。两套报价对应的月度流量基数不同（60GB vs 150GB）且来源时期不同，因此本站保留完整原文记录并标注来源差异，不将旧补充表当成唯一在售报价。

### 灵动云与浪网的历史价格表中为什么有几档标注「原始缺失」？

灵动云（如灵动·凌霄、至尊私人定制）与浪网（如浪网入门各周期）在 2026 年归档的原始源文本中即未填写具体 GB 数值。依据本站「绝不靠猜测补齐缺失字段」的治理准则，在数据库中保留为原始缺失，并在计算名义单价时不进行空值外推。

### 价格库里的 ¥/GB 单价是否已经扣除优惠码折扣？

没有。本页所有价格与名义每 GB 单价均基于原始含价表格的公开标价计算，未预先扣除任何候选优惠码（例如 8 折、9 折或三年付 6 折）。原因在于各品牌优惠码均存在周期排除（如光速云 99 元/147 元明确不打折，Firefly 与闪跃 8 折不适用年付），用户须在结账页面确认最终实付金额后再按真实支出重算单位成本。

### 没有进入 231 条结构化价格表的 12 家品牌，如何核查它们的真实价格？

除宇宙云属历史归档外，大佬云、极连云、速界、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云这 11 家品牌在原档案中仅提供入门单价摘要。建议先点击对应品牌档案页查看已知摘要与候选优惠码，再通过官方或登记入口页面核实最新实时档位清单。
