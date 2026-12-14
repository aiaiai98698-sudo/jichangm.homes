---
title: "线路架构与协议资料对照矩阵"
description: "对比 34 家品牌档案记录的 IEPL、IPLC、BGP、中转与直连线路架构，以及 VLESS、Trojan、Shadowsocks、Hysteria 2、AnyTLS 协议分布，深度解析网络传输层与代理协议层的正交关系及物理线路独立性原则。"
h1: "线路架构与协议资料对照矩阵（M-Matrix 专项）"
shortTitle: "线路架构与协议资料对照矩阵"
schemaType: "CollectionPage"
categoryBadge: "M-Matrix 专项"
handcrafted: true
wordCount: 10646
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "资料里有 21 家品牌提及 IEPL、8 家提及 IPLC，它们之间是否共享同一条跨境物理专线？"
    a: "不共享。「机场盟」中的「盟」仅表示结构化知识连接，绝不代表各收录品牌属于同一商业联盟或共用同一套物理设施。各品牌属于独立运营主体，各自采购的国内 BGP 入口机房、跨境带宽配额、超售比例与境外落地机相互独立；且表中线路名称均来自服务商或用户提供资料，并非物理拓扑测绘。"
  - q: "IEPL 和 IPLC 在技术架构上有什么核心区别，为什么两者在机场介绍里经常混用？"
    a: "IPLC（国际专线租用电路）通常指工作在物理层或底层 TDM/SDH 通道的点对点固定带宽电路，隔离性极强但弹性调整慢、成本最高；IEPL（国际以太网专线）工作在数据链路层（Layer 2），基于以太网帧复用提供更灵活的带宽颗粒度与更低采购门槛。由于两者都绕开了拥堵的普通公网国际出口，很多品牌资料会混用或并列标注（如光速云同时涉及 IEPL 与部分套餐 IPLC）。"
  - q: "既然号称是 IEPL 或 IPLC 专线，为什么到了晚高峰依然可能出现丢包或降速？"
    a: "跨境专线只解决了「国内入口到境外落地」中间那段跨海传输的稳定性，但整条链路包含四个潜在瓶颈：本地宽带到国内机房的跨网互联拥堵、服务商采购专线总带宽不足导致的超售争抢、境外落地机器出口国际带宽拥塞（如晚高峰集中访问美国或日本源站），以及单台落地网卡或加密解密 CPU 瓶颈。"
  - q: "BGP 线路（例如暮光加速资料定位）和 IEPL 专线之间是什么关系，是互斥的吗？"
    a: "两者处于不同链路环节，并非互斥。BGP（边界网关协议）主要解决国内电信、联通、移动、广电等多家运营商用户接入国内中转入口机房时的「第一跳选路优化」，实现三网低延迟接入；随后入口机房再通过 IEPL 专线或公网中转把流量送往境外节点。SOGO 云（IEPL、BGP）与全球云（IEPL、IPLC、BGP、中转）均属于组合表述。"
  - q: "使用 IEPL/IPLC 专线时，为什么机场还要再套用 VLESS、Trojan 或 AnyTLS 等代理协议？"
    a: "专线（IEPL/IPLC）解决的是底层物理/链路层传输通道问题，而 VLESS、Trojan、Shadowsocks、Hysteria 2 与 AnyTLS 属于应用/代理传输层协议。代理协议负责多用户 UUID 身份鉴权、精准流量统计扣费、端口复用、防止端到端特征识别以及客户端多路传输控制，两者属于正交分层，缺一不可。"
  - q: "普通直连线路（如无忧链接资料记载）在哪些场景下明显受限，哪些场景下又能发挥作用？"
    a: "直连线路由用户本地宽带直接与海外落地服务器握手，不经过国内中转机房或跨境内网专线。它的优势是成本低（年付门槛常低于 80 元）且链路跳数少，但在晚高峰（20:00–23:30）极易受本地宽带国际出口（如电信 163 骨干网）高丢包和防火墙主动探测干扰影响；适合作为错峰备用或搭配 Hysteria 2 等抗丢包协议的轻度补充。"
  - q: "Hysteria 2、VLESS 和 AnyTLS 在不同线路环境下的技术侧重点有什么不同？"
    a: "VLESS 属于轻量无冗余加密头的现代代理协议，搭配 TLS/Reality 在 IEPL/IPLC 专线上延迟极低且 CPU 开销小（全站已有 20 余家品牌资料记载 VLESS）；AnyTLS（光速云资料记录）侧重优化传输层特征与连接复用，减少嵌套加密损耗；Hysteria 2（一翻云资料记录）则基于 QUIC/UDP 协议与 Brutal 拥塞控制，专门针对公网高丢包链路强化单线程吞吐，但在部分严格限制 UDP 的校园网或企业内网中可能被限速。"
  - q: "为什么用 traceroute 或 MTR 工具测 IEPL 线路时，中间几十跳国际路由往往全部隐藏不见？"
    a: "这是二层透传（Layer 2 Ethernet）的正常网络现象。IEPL 作为二层以太网专线，不会对数据包执行三层 IP 路由器的 TTL（生存时间）递减操作。因此执行 traceroute 时，数据包从国内 BGP 入口机房进入隧道后，在工具视图里下一跳就会直接跳到境外落地机的三层网关 IP，看起来像「一跳出国」，但这仍需结合多时段真实吞吐验证，不可单凭跳数少就断言零超售。"
  - q: "资料中记录「香港 HKG-01 送中样本」（如无忧链接）是什么意思，和线路架构有关吗？"
    a: "「送中」指境外服务器出口 IP 被 Google 等第三方 IP 地理定位库归类为中国大陆地区（CN），导致访问 Google 搜索跳转异常或无法正常解锁 Gemini、YouTube 特定地区服务。IP 地理归属属于「境外落地机 IP 广播与数据库声誉问题」，与前端走 IEPL、IPLC 还是直连线路没有必然因果关系。"
  - q: "有 5 家品牌在线路维度显示「资料未明确说明」、10 家在协议维度显示「资料未明确说明」，这是否意味着它们使用低质量直连？"
    a: "不是。在 M-Matrix 口径中，「资料不足」严格代表原始品牌档案与服务商公开页未披露该字段（例如飞猫云、快狸、小明 Cloud、宇宙云、灵猫网络未明确写明线路类型，暮光加速、飞猫云、星岛梦等 10 家未统一写明协议），绝不等于默认直连或低质量。对这些品牌应在购前通过最低月付档实测或向客服核实。"
---

# 线路架构与协议资料对照矩阵（M-Matrix 专项）

## 一、核心结论与口径声明（Answer-First）

<strong>核心结论：</strong> 机场服务的「线路架构（IEPL / IPLC / BGP / 中转 / 直连）」与「传输协议（VLESS / Trojan / Shadowsocks / Hysteria 2 / AnyTLS）」分属网络模型中完全正交的两个层级。根据 <code>data/entitlements.json</code> 对全部 <strong>34 家</strong>品牌的统计：在 <code>routeArchitecture</code> 维度上，有 <strong>21 家</strong>品牌提及 IEPL（其中 16 家现行单标 IEPL、2 家历史单标 IEPL、1 家 IEPL+IPLC、1 家 IEPL+BGP、1 家四架构并列），<strong>8 家</strong>提及 IPLC（含单标、混用及历史档案），<strong>1 家</strong>单标 BGP，<strong>1 家</strong>单标直连，另有 <strong>5 家</strong>资料未明确说明；在 <code>protocolSupport</code> 维度上，<strong>24 家</strong>记载了明确协议（其中 <strong>21 家</strong>包含 VLESS，另有 Trojan、Shadowsocks、Hysteria 2 与 AnyTLS），<strong>10 家</strong>资料不足。

<strong>物理独立性与证据边界铁律：</strong> 第一，<strong>全部线路与协议记录均来自服务商资料或用户提供资料，并非本站物理层拓扑测绘（Non-Topology Mapping）</strong>；第二，<strong>物理线路完全独立</strong>——记录 21 家品牌涉及 IEPL 绝不意味着它们共享同一条跨境物理光缆、共用同一个国内 BGP 入口或同属某商业联盟（机场盟中的「盟」仅表示结构化知识关联）；第三，<strong>线路名称不等于晚高峰零拥堵保证</strong>，实际体验取决于入口超售比、落地机上游国际出口质量及协议与本地宽带的适配度。

## 二、全站 34 品牌线路架构全景表

下表完整保留自 <code>data/entitlements.json</code>，汇总全部 34 家品牌在「线路架构（routeArchitecture）」维度的资料记录详情、状态口径与来源边界：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>资料记录详情</th><th>状态口径</th><th>适用范围与限制</th></tr></thead>
<tbody>
<tr><td>#01</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>IEPL、IPLC</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#02</td><td><a href="/brands/twilight/">暮光加速</a></td><td>BGP</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#03</td><td><a href="/brands/flycat/">飞猫云</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#04</td><td><a href="/brands/breezenet/">微风网络</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#05</td><td><a href="/brands/dalaoyun/">大佬云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#06</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#07</td><td><a href="/brands/jilianyun/">极连云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#08</td><td><a href="/brands/speedworld/">速界</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#09</td><td><a href="/brands/invisible/">隐形人</a></td><td>IPLC、直连线路</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#10</td><td><a href="/brands/u1s1/">U1S1</a></td><td>IPLC</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#11</td><td><a href="/brands/weitu/">唯兔云</a></td><td>IPLC</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#12</td><td><a href="/brands/guangnianti/">光年梯</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#13</td><td><a href="/brands/kuaili/">快狸</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#14</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#15</td><td><a href="/brands/roxi/">Roxi</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#16</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#17</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>直连线路</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#18</td><td><a href="/brands/firefly/">Firefly</a></td><td>IPLC</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#19</td><td><a href="/brands/yuzoucloud/">宇宙云</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#20</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#21</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#22</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>IEPL、BGP</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#23</td><td><a href="/brands/kexinyun/">可信云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#24</td><td><a href="/brands/flashleap/">闪跃</a></td><td>IPLC</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#25</td><td><a href="/brands/globalcloud/">全球云</a></td><td>IEPL、IPLC、BGP、中转线路</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#26</td><td><a href="/brands/shandianshu/">闪电鼠</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#27</td><td><a href="/brands/yunjiexian/">云界线</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#28</td><td><a href="/brands/liulianyun/">榴莲云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#29</td><td><a href="/brands/shenxing/">神行加速</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#30</td><td><a href="/brands/huanqiuti/">环球梯</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#31</td><td><a href="/brands/tiziyun/">梯子云</a></td><td>IEPL</td><td><span class="mosaic-badge">可靠资料支持</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#32</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>IEPL</td><td><span class="mosaic-badge">历史资料</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#33</td><td><a href="/brands/wavenet/">浪网</a></td><td>IEPL</td><td><span class="mosaic-badge">历史资料</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
<tr><td>#34</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>IPLC、直连线路</td><td><span class="mosaic-badge">历史资料</span></td><td>来自服务商/用户提供资料，非物理拓扑测绘</td></tr>
</tbody>
</table>
</div>

## 三、34 品牌「线路架构 × 代理协议」双维矩阵统计

将 <code>routeArchitecture</code>（线路架构）与 <code>protocolSupport</code>（资料记载协议）进行交叉透视，可以清楚看出全站 34 家品牌的技术选型聚簇情况，以及哪些品牌存在协议与线路组合上的独特性：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>线路架构组合</th>
<th>品牌数量</th>
<th>对应品牌列表</th>
<th>协议记载分布（protocolSupport）</th>
<th>选型与核验要点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>IEPL、IPLC（双专线描述）</strong></td>
<td>1 家</td>
<td><a href="/brands/guangsuyun/">光速云</a></td>
<td><strong>VLESS、AnyTLS</strong></td>
<td>常规档位列 IEPL 与企业级内网专线，680 元定制档记全 IPLC；香港/新加坡列 Gomami、美国列 DMIT、台湾/日本列 NEBURST 三网精品描述</td>
</tr>
<tr>
<td><strong>IEPL（单一记录）</strong></td>
<td>18 家<br>（16 现行 + 2 历史）</td>
<td>微风网络、大佬云、星岛梦、极连云、速界、光年梯、二猫云、Roxi、一翻云、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云；及历史档案：灵动云、浪网</td>
<td>13 家现行记 <strong>VLESS</strong>；<strong>一翻云</strong>记 VLESS、Shadowsocks、Hysteria 2；星岛梦、Roxi、浪网协议未明；灵动云记 VLESS、Trojan（历史）</td>
<td>18 家各自独立采购上游入口与落地，其中大佬云、闪电鼠等 11 家缺完整价表，不能因都写 IEPL 而互推价格或速度</td>
</tr>
<tr>
<td><strong>IPLC（单一记录）</strong></td>
<td>4 家</td>
<td><a href="/brands/u1s1/">U1S1</a>、<a href="/brands/weitu/">唯兔云</a>、<a href="/brands/firefly/">Firefly</a>、<a href="/brands/flashleap/">闪跃</a></td>
<td>唯兔云记 <strong>Trojan</strong>；Firefly 记 <strong>VLESS</strong>；闪跃记 <strong>VLESS、Trojan</strong>；U1S1 协议未明确</td>
<td>留意客户端前提：Firefly 与闪跃均限制专属客户端且不提供订阅链接</td>
</tr>
<tr>
<td><strong>IEPL、BGP 或 四混架构</strong></td>
<td>2 家</td>
<td><a href="/brands/sogoyun/">SOGO云</a>（IEPL、BGP）；<a href="/brands/globalcloud/">全球云</a>（IEPL、IPLC、BGP、中转线路）</td>
<td>SOGO云记 <strong>VLESS</strong>；全球云记 <strong>Trojan、Shadowsocks</strong></td>
<td>多架构并列代表不同节点池或不同套餐可能混用不同成本链路，实际分配以节点名称标签为准</td>
</tr>
<tr>
<td><strong>BGP（单一记录）</strong></td>
<td>1 家</td>
<td><a href="/brands/twilight/">暮光加速</a></td>
<td>资料未明确说明</td>
<td>品牌资料称 BGP 智能调度及专线级出口，同时在 109 元年付至 959 元一次性包间形成完整梯队</td>
</tr>
<tr>
<td><strong>IPLC、直连线路</strong></td>
<td>2 家<br>（1 现行 + 1 历史）</td>
<td><a href="/brands/invisible/">隐形人</a>；及历史档案：<a href="/brands/edgenova/">边缘节点</a></td>
<td>两家协议均未明确说明（资料不足）</td>
<td>「IPLC + 直连」混合配置通常意味着核心高倍或主流地区走 IPLC，部分冷门或低成本节点走直连，需在节点列表中区分</td>
</tr>
<tr>
<td><strong>直连线路（单一记录）</strong></td>
<td>1 家</td>
<td><a href="/brands/worryfree/">无忧链接</a></td>
<td>资料未明确说明</td>
<td>已归档 2 份 2026-07-18 截图（含解锁样本及香港 HKG-01 送中样本标注），年付 MINI 低至 79 元</td>
</tr>
<tr>
<td><strong>资料未明确说明</strong></td>
<td>5 家</td>
<td>飞猫云、快狸、小明 Cloud、宇宙云（历史）、灵猫网络</td>
<td>快狸、小明 Cloud、宇宙云记 <strong>VLESS</strong>；飞猫云、灵猫网络协议未明</td>
<td>「未明确说明」不代表一定是低质量直连，而是原始文案未标注传输路线类型，需小额实测验证</td>
</tr>
</tbody>
</table>
</div>

## 四、五大传输链路架构工程原理对比（IEPL / IPLC / BGP / 中转 / 直连）

为什么同样是跨越国境的数据包，直连线路在晚高峰可能丢包 30% 以上，而配置良好的 IEPL 或 IPLC 专线却能保持 1% 以下的抖动？这取决于数据包经过公网国际出口（GFW 与三大运营商国际骨干互联节点）的方式。延伸技术细节可参考 <a href="/network/iepl-vs-iplc/">IEPL 与 IPLC 深度对比百科</a>。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>传输架构类型</th>
<th>工作层级与过境物理路径</th>
<th>主要技术优势</th>
<th>真实运营限制与失效风险</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>IPLC</strong><br>（国际专线租用电路）</td>
<td><strong>Layer 1 物理/TDM 层：</strong> 本地宽带 → 国内 BGP 入口机房 → 点对点物理租用电路跨海 → 境外接地机房</td>
<td>物理层点对点独占或半独占，完全不经过公网国际出口拥塞点，抗晚高峰抖动与抗干扰能力理论上最强</td>
<td>物理电路采购极昂贵，弹性扩容周期长；若机场服务商按低带宽超售（如 100Mbps 电路塞入数千用户），晚高峰同样会因排队丢包而严重降速</td>
</tr>
<tr>
<td><strong>IEPL</strong><br>（国际以太网专线）</td>
<td><strong>Layer 2 数据链路层：</strong> 本地宽带 → 国内 BGP 入口机房 → 运营商二层 MPLS/以太网内网专线 → 境外机房</td>
<td>同样不经过拥堵的公网国际出口；基于以太网帧灵活切分带宽，性价比与扩容灵活性高于 IPLC，成为当前 18+ 家机场主流选择</td>
<td>二层透传隐藏中间路由跳数；若国内入口机器遭遇高并发 DDOS 攻击或运营商跨省端口限速，整批依赖该入口的节点会同步波动</td>
</tr>
<tr>
<td><strong>BGP 多线入口</strong><br>（Border Gateway Protocol）</td>
<td><strong>Layer 3 路由层选路机制：</strong> 自动为电信、联通、移动、教育网等用户分配最优第一跳接入机房</td>
<td>解决国内复杂的跨网绕路问题（如移动连电信单线机房延迟翻倍），本身常作为 IEPL 或中转架构的「前半程入口优化」</td>
<td>仅标明「BGP」而不写后半程过境方式时，无法单凭 BGP 三字判断跨境段究竟走的是内网专线还是公网 CN2/CMI 精品中转</td>
</tr>
<tr>
<td><strong>公网精品中转</strong><br>（Transit / CN2 GIA / 9929 / CMI）</td>
<td><strong>Layer 3 公网路由：</strong> 本地宽带 → 国内中转机（如广移/沪联通/BGP） → 运营商优化公网跨海 → 境外落地</td>
<td>成本显著低于 IPLC/IEPL，大流量套餐价格更具优势；配合三大运营商精品回国/出国线路（如 DMIT/Gomami 类三网优化落地）可获得较好平衡</td>
<td>依然经过公网出口路由表，在极端国际路由调整期或特定敏感时段可能出现短时阻断、阻滞或较高 UDP 丢包率</td>
</tr>
<tr>
<td><strong>直连线路</strong><br>（Direct）</td>
<td><strong>点对端直连：</strong> 本地终端宽带 → 公网国际骨干 → 直接与境外 VPS 落地机握手</td>
<td>架构极简、几乎无国内中转服务器租金成本，低门槛年付价格往往非常有竞争力（如无忧链接 79 元/年）</td>
<td>完全暴露在本地宽带国际出口（如电信 163、联通 4837 普通段）的晚高峰拥堵与主动探测之下，强依赖本地宽带运营商质量及抗丢包协议</td>
</tr>
</tbody>
</table>
</div>

### 4.1 为什么「同样写着 IEPL」，不同品牌甚至同品牌不同地区的体感差异巨大？

在 M-Matrix 中，有高达 21 家品牌的资料提及了 IEPL。很多新手容易产生一种误解：只要看到「IEPL」四个字，速度和延迟就应该差不多。实际上，决定一条 IEPL 链路真实体验的有四个决定性工程变量：

<ol>
<li><strong>国内入口的城市与运营商质量：</strong> 常见内网专线入口分布在深港（广州/深圳→香港，物理延迟通常 15–35ms）、沪日/苏日（上海/江苏→日本，延迟通常 35–60ms）以及京韩/辽韩等通道。如果您身处东北或西北地区，连接深圳深港入口仅国内段光缆往返就需要额外 40–50ms；若没有多地 BGP 就近入口，首跳延迟就会居高不下。</li>
<li><strong>跨境专线带宽的「超售比（Oversubscription）」：</strong> 企业级跨境专线成本按 Mbps 计费，而非按家庭宽带的廉价包月计算。一家 20 元/月提供 150GB 的机场和一家同样用 IEPL 但严格控流或超高定价的专线，购买的总 Mbps 带宽冗余池可能相差数倍。当晚间 21:00 大量用户同时看 4K 视频时，低冗余专线会迅速触及队列丢包阈值（RED/Tail Drop）。</li>
<li><strong>境外落地段（Landing PoP）的三网回程与目标互联：</strong> 从香港或新加坡专线出口出来之后，如果要访问美国的 ChatGPT 或欧洲的 GitHub 源站，数据包仍需经过落地机商的国际上游（例如光速云资料中特别列出的香港/新加坡 Gomami、美国 DMIT、台湾/日本 NEBURST 描述）。若落地机到目标 AI 服务器的国际海缆绕路，即便前端专线零丢包，访问远端依然缓慢。</li>
<li><strong>物理独立性与单点故障容灾：</strong> 21 家品牌互相独立采购上游资源，不存在「机场盟统一物理备份」。若某家品牌只依赖单一城域入口机房而无异地容灾入口（如深港断缆时无法自动切换沪日或广移备用中转），就会出现短暂全线不可用。</li>
</ol>

## 五、传输链路与五大代理协议的正交协同关系

既然有了 IEPL/IPLC 专线，为什么还要折腾 VLESS、Trojan、Shadowsocks、Hysteria 2 与 AnyTLS？在工程架构上，<strong>线路解决「车走哪条高速公路」，协议解决「车厢怎么封装、核验身份与控制车速」</strong>。延伸协议细节请见 <a href="/network/protocols/">网络代理协议百科专题</a>。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>代理协议名称</th>
<th>站内资料覆盖品牌</th>
<th>核心设计特征与工程优势</th>
<th>线路适配偏好与潜在限制</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>VLESS</strong></td>
<td>光速云、微风网络、大佬云、极连云、速界、光年梯、快狸、二猫云、小明 Cloud、Firefly、一翻云、SOGO云、可信云、闪跃、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、灵动云(历史)、宇宙云(历史)</td>
<td>去除了旧协议中冗余的动态双重加密开销，由外部 TLS（或 Reality / AnyTLS）负责传输加密，自身只做轻量 UUID 鉴权与流控，CPU 负载极低</td>
<td>在 IEPL/IPLC 专线和高吞吐落地上表现极佳；<strong>注意：</strong> 必须搭配 Mihomo、Xray 或 sing-box 现代内核客户端，已停更的旧版 Clash 无法解析</td>
</tr>
<tr>
<td><strong>Trojan</strong></td>
<td>唯兔云、闪跃、全球云、灵动云(历史)</td>
<td>完美模拟标准 HTTPS（443 端口）TLS 握手流量，抗主动探测能力成熟，几乎所有主流客户端与软路由内置默认兼容</td>
<td>兼容性极高，对客户端版本挑剔度最低；但在长距离高丢包直连链路上缺乏类似 QUIC 的激进拥塞恢复机制</td>
</tr>
<tr>
<td><strong>Shadowsocks (SS)</strong></td>
<td>一翻云、全球云</td>
<td>经典的轻量级 AEAD（如 AES-GCM / ChaCha20-Poly1305 / 2022 新规范）对称加密代理协议，协议头开销极小</td>
<td>在已经具备加密保护或封闭的 IEPL/IPLC 内网专线环境下效率极高；但若用于普通公网直连，传统 SS 在无强混淆情况下抗深度包检测（DPI）能力较弱</td>
</tr>
<tr>
<td><strong>Hysteria 2</strong></td>
<td>一翻云（VLESS、Shadowsocks、Hysteria 2）</td>
<td>基于 UDP/QUIC 协议族，内置可调带宽声明与 Brutal 激进发包拥塞控制算法，能够在 5%–15% 丢包下依然维持高带宽跑满</td>
<td><strong>克星与优势并存：</strong> 极度适合跨海直连或晚高峰高丢包链路；但在部分运营商对 UDP 进行 QoS 限速（如部分地区移动宽带或校园网/企业网拦截 UDP 443）时可能出现断流，需回退至 VLESS/TCP</td>
</tr>
<tr>
<td><strong>AnyTLS</strong></td>
<td>光速云（VLESS、AnyTLS）</td>
<td>针对「TLS 嵌套 TLS（TLS-in-TLS）」流量指纹特征与连接复用开销优化的新兴传输协议，兼顾握手隐蔽性与弱网稳定度</td>
<td>需要较新版本的客户端内核支持（如官方自研客户端、最新 sing-box 或最新 Mihomo 核心），购买前需确认本地主力端是否已升级</td>
</tr>
</tbody>
</table>
</div>

### 5.1 为什么「直连线路 + Hysteria 2」和「IEPL 专线 + VLESS」是两种典型架构哲学？

通过上表可以清晰看出两种主流工程组合的底层逻辑：
<ul>
<li><strong>高配低延迟哲学（IEPL/IPLC + VLESS / Trojan）：</strong> 因为中间过境段走的是低丢包内网专线，底层 TCP 本身几乎不丢包，因此不需要 Hysteria 2 这类激进重传的 UDP 协议去「硬扛」丢包，反而用轻量级、无多余冗余头的 VLESS 或标准 Trojan 跑 TCP 就能获得极低的延迟抖动（Jitter），并避开部分运营商对 UDP 端口的限制，非常契合 AI 实时语音、远程 SSH 开发与低延迟游戏加速。</li>
<li><strong>高丢包补偿哲学（公网中转/直连 + Hysteria 2）：</strong> 当链路必须穿过拥堵的公网国际出口时，传统 TCP 一旦发生 2% 丢包就会触发拥塞窗口减半，单线程速度瞬间暴跌；此时采用基于 QUIC 的 Hysteria 2 协议能强行维持目标发送速率。如一翻云同时提供 VLESS、Shadowsocks 与 Hysteria 2，就是让用户在不同宽带网络下拥有回退切换空间。</li>
</ul>

### 5.2 如何正确解读历史文字测速分布与 24 份实测截图的时间切片属性

在部分品牌档案（如光速云、暮光加速、飞猫云等）中附带有 2026-10-19 非晚高峰纯文字测速记录，同时全站 <a href="/evidence/">证据中心</a> 归档了 18 家品牌的 24 份原始实测与解锁截图。从网络物理规律来看，不同地区的延迟分布差异首先受光缆传输距离支配：香港节点通常落在 21–26ms 区间，台湾、新加坡与日本多集中在 40–60ms 区间，而跨越太平洋的美国西海岸节点由于光速往返物理极限，延迟普遍落在 140–180ms 区间、单线程吞吐受 TCP BDP（带宽延迟积）制约常显著低于近距离亚太节点。

需要牢记的是：第一，非晚高峰纯文字测速缺乏本地宽带基准、并发连接数与原始截图校验，本站统一归入「历史资料 / 未测试」口径；第二，即便是带时间戳的 24 份归档截图（例如光速云的 6 份电信/移动/联通三网测试与 2026-08-19 专项解锁图），也仅代表测试瞬间的单次样本切片，不能直接外推为 365 天全天候无拥堵担保，更不用于生成跨品牌「谁第一、谁最稳」的排行榜。

## 六、物理独立性验证、Traceroute 盲区与「送中 IP」辨析

在实际评估一家机场的线路真伪与落地品质时，技术用户常使用 <code>traceroute</code> / <code>BestTrace</code> / <code>MTR</code> 或 IP 地理库查询工具。然而，如果不了解以下三个底层限制，很容易得出完全错误的结论：

### 6.1 为什么看「延迟毫秒数」和「Traceroute 跳数」不能 100% 测绘物理线路？

<ul>
<li><strong>二层透传的「隐身跳数」现象：</strong> 真正的 IEPL 运行在二层以太网，数据包穿越深港或沪日过境段时不经三层路由递减 TTL，因此 <code>traceroute</code> 会显示从国内机房一跳直达香港/日本落地 IP；但与此同时，部分三层隧道封装（如 VXLAN / GRE / WireGuard over 精品中转）同样可以隐藏中间路由跳数！这也是为什么本站严格注明所有线路架构均为「来自服务商/用户提供资料，非物理拓扑测绘」。</li>
<li><strong>仅看 Ping 延迟的错觉：</strong> 广港普通移动公网直连在凌晨非高峰时段的延迟也可能只有 25ms，与深港 IEPL 几乎完全一致。真正能拉开差距的是 <strong>晚高峰 20:30–22:30 连续 30 分钟的丢包率、TCP 重传率与单线程下载曲线</strong>，而不是白天跑出来的单次测速截图（站内 24 份截图均明确定位为单次时间切片，不作长期排名）。</li>
</ul>

### 6.2 落地机「送中样本」与「原生 / 独享 IP」的解耦关系

在站内 <a href="/evidence/">证据中心</a> 归档的 24 份原始实测截图中，<strong>无忧链接（worryfree）2026-07-18 样本</strong>特别记录了「含解锁样本及香港 HKG-01 送中样本」。这为我们提供了一个绝佳的工程教材：

<ul>
<li><strong>什么是「送中」：</strong> 当某台香港或新加坡落地服务器的广播 IP 地址段此前被大量国内用户高频登录 Google 账号并携带 CN GPS/Wi-Fi 定位信息上报后，Google 地理位置数据库会将该 IP 段重新标记为中国大陆（CN）。此时虽然您的网络链路成功抵达了香港服务器，但打开 Google 会触发区域限制提示、YouTube 无法开启后台播放或 Gemini 直接报错不可用。</li>
<li><strong>它与线路架构无关：</strong> 无论是昂贵的 IPLC 专线还是低成本直连线路，只要末端落地机使用的是公共共享 IP 段且未配置干净的 DNS 解锁或原生静态 IP，都可能出现部分节点「送中」的现象；而正如我们在 <a href="/matrix/devices/">设备专题</a> 与 <a href="/network/native-vs-dedicated-ip/">原生 IP 与独享 IP 专题</a> 中所强调的，全站仅光速云 680 元/月定制套餐明确记录含「独享原生 IP」，其余常规套餐均依赖服务商动态维护共享落地 IP 池的洁净度。</li>
</ul>

### 6.3 购买后自我验证「三段式链路质量」的实操排障法

很多用户在发现某条节点卡顿时，直接下结论「某机场专线不行」，却忽略了故障可能发生在第一段或第三段。通过以下三步分段测试（可结合 <a href="/diagnostics/">连接故障诊断手册</a>），您可以精准定位问题归属：

<ol>
<li><strong>第一段（本地宽带 → 国内入口机房）：</strong> 从客户端节点配置或测速界面获取国内入口域名/IP（如深港/沪日入口），在本地终端使用 <code>ping</code> 或 <code>tcping</code> 连续观测晚高峰 20:30–22:30 期间的 TCP 握手延迟方差（Jitter）。如果入口域名本身都出现 5% 以上丢包或延迟暴涨至 150ms+，通常说明本地宽带跨网互联拥堵（例如北方移动用户连入了纯华南电信单线入口），此时应切换到标记为「移动入口 / BGP 入口」的同品牌其他分组节点，或核查品牌是否具备三网 BGP 优化。</li>
<li><strong>第二段（国内入口 → 境外落地机器）：</strong> 观察连接建立后的大文件单线程 HTTPS 下载速度曲线（而非多线程满跑测试）。如果第一段 TCP 握手极稳（稳定在 15–30ms、0 丢包），但单线程拉取境外测速文件速度剧烈锯齿波动或跌破 10Mbps，多半是跨境传输段（专线带宽池或公网中转通道）在晚高峰遭遇了超售排队，或本地客户端选用了被运营商限制的 UDP 传输协议。</li>
<li><strong>第三段（境外落地机器 → 目标 AI / 流媒体源站）：</strong> 当下载速度极快但 ChatGPT 报错、Claude 风控提示或 YouTube/Netflix 地区显示异常时，问题完全在第三段落地出口 IP 的地理库声誉与 ASN 属性（数据中心 IP vs 家宽/原生 IP）。此时不需要更换专线入口，只需在同机场节点池内切换同地区不同编号落地（如从 <code>HK-01</code> 切至 <code>SG-02</code> 或 <code>US-03</code>），或依据平台风控政策调整路由分流规则。</li>
</ol>

## 七、按网络需求选择线路与协议的决策矩阵

结合您的本地宽带运营商与核心用途，可参照下表快速筛选线路与协议组合：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>您的本地宽带与核心用途</th>
<th>优先考虑的线路架构特征</th>
<th>推荐匹配的代理协议</th>
<th>站内代表参考品牌与核验建议</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>跨省电信 / 校园网 / 公司内网</strong><br>（晚高峰易拥堵、常限速 UDP）</td>
<td>BGP 多线入口 + IEPL 或 IPLC 内网专线</td>
<td><strong>VLESS / Trojan</strong>（基于 TCP/TLS，避免纯 UDP 被网管拦截）</td>
<td>光速云（IEPL/IPLC、VLESS/AnyTLS）、微风网络（IEPL、VLESS）、星岛梦、唯兔云（IPLC、Trojan）</td>
</tr>
<tr>
<td><strong>AI 办公、远程开发与高频会议</strong><br>（对抖动极敏感，需低丢包低延迟）</td>
<td>IEPL / IPLC 专线 + 明确三网优化落地</td>
<td><strong>VLESS / AnyTLS / Trojan</strong>，配合规则分流锁定纯净落地</td>
<td>光速云（6 份三网及 2026-08-19 解锁图支持）、暮光加速（BGP 调度）、Roxi（IEPL）</td>
</tr>
<tr>
<td><strong>预算极敏感 / 备用兜底</strong><br>（错峰使用，不追求晚高峰满速）</td>
<td>直连线路或未标专线的超高性价比档位</td>
<td>支持抗丢包协议（如 Hysteria 2）或标准 VLESS</td>
<td>无忧链接（直连、79 元/年起，注意香港送中样本）、小明 Cloud（VLESS、缺截图建议小额验证）</td>
</tr>
<tr>
<td><strong>高丢包移动/长城宽带等二级宽带</strong><br>（TCP 单线程易断崖跌速）</td>
<td>多地 BGP 入口 + 支持专线或抗丢包回退</td>
<td><strong>Hysteria 2</strong> 或 VLESS 备选</td>
<td>一翻云（同时列明 IEPL 及 VLESS / Shadowsocks / Hysteria 2，可按网络环境切换）</td>
</tr>
</tbody>
</table>
</div>

## 八、线路与协议购前核查自查清单

<ol>
<li><strong>严守「独立性原则」：</strong> 不要因为两家品牌都标注「IEPL」和「VLESS」，就认为它们共用相同服务器或具备相同的晚高峰承载力。</li>
<li><strong>先看协议与客户端内核是否对齐：</strong> 若目标品牌使用 VLESS、AnyTLS 或 Hysteria 2，先确认您手机/电脑/路由器的客户端已升级至最新 Mihomo 或 sing-box 内核，并确认该品牌是否开放第三方订阅（避开快狸常规档、Firefly、灵猫网络、闪跃、全球云等订阅限制坑）。</li>
<li><strong>验证「本地运营商 × 晚高峰」组合：</strong> 在 20:30–22:30 期间实测您本地宽带（电信/联通/移动）连入目标品牌香港、日本、新加坡、美国节点的真实单线程测速与丢包，不迷信非晚高峰历史文字测速（如 2026-10-19 样本）。</li>
<li><strong>检查 AI 与流媒体实时解锁节点范围：</strong> 明白「送中样本」和风控波动随时可能发生在任意共享落地 IP 上，如对固定洁净 IP 有强商务依赖，须单独评估定制独享方案（如光速云 680 元/月定制套餐）。</li>
<li><strong>核对地区节点数量与三网精品落地标注：</strong> 查看具体品牌详情页的地区与节点分布（例如光速云档案列明香港 20、台湾 5、日本 10、新加坡 10、美国 10、马来西亚 2 等多地区节点，并标明香港/新加坡 Gomami、美国 DMIT、台湾/日本 NEBURST 描述），确认主力工作区域具备足够多的冗余节点编号以应对单节点临时维护或风控切出，不将单一地区的单个节点视为全天候零故障保证。</li>
</ol>

## 常见问题与深度核验（AEO）

### 资料里有 21 家品牌提及 IEPL、8 家提及 IPLC，它们之间是否共享同一条跨境物理专线？

不共享。「机场盟」中的「盟」仅表示结构化知识连接，绝不代表各收录品牌属于同一商业联盟或共用同一套物理设施。各品牌属于独立运营主体，各自采购的国内 BGP 入口机房、跨境带宽配额、超售比例与境外落地机相互独立；且表中线路名称均来自服务商或用户提供资料，并非物理拓扑测绘。

### IEPL 和 IPLC 在技术架构上有什么核心区别，为什么两者在机场介绍里经常混用？

IPLC（国际专线租用电路）通常指工作在物理层或底层 TDM/SDH 通道的点对点固定带宽电路，隔离性极强但弹性调整慢、成本最高；IEPL（国际以太网专线）工作在数据链路层（Layer 2），基于以太网帧复用提供更灵活的带宽颗粒度与更低采购门槛。由于两者都绕开了拥堵的普通公网国际出口，很多品牌资料会混用或并列标注（如光速云同时涉及 IEPL 与部分套餐 IPLC）。

### 既然号称是 IEPL 或 IPLC 专线，为什么到了晚高峰依然可能出现丢包或降速？

跨境专线只解决了「国内入口到境外落地」中间那段跨海传输的稳定性，但整条链路包含四个潜在瓶颈：本地宽带到国内机房的跨网互联拥堵、服务商采购专线总带宽不足导致的超售争抢、境外落地机器出口国际带宽拥塞（如晚高峰集中访问美国或日本源站），以及单台落地网卡或加密解密 CPU 瓶颈。

### BGP 线路（例如暮光加速资料定位）和 IEPL 专线之间是什么关系，是互斥的吗？

两者处于不同链路环节，并非互斥。BGP（边界网关协议）主要解决国内电信、联通、移动、广电等多家运营商用户接入国内中转入口机房时的「第一跳选路优化」，实现三网低延迟接入；随后入口机房再通过 IEPL 专线或公网中转把流量送往境外节点。SOGO 云（IEPL、BGP）与全球云（IEPL、IPLC、BGP、中转）均属于组合表述。

### 使用 IEPL/IPLC 专线时，为什么机场还要再套用 VLESS、Trojan 或 AnyTLS 等代理协议？

专线（IEPL/IPLC）解决的是底层物理/链路层传输通道问题，而 VLESS、Trojan、Shadowsocks、Hysteria 2 与 AnyTLS 属于应用/代理传输层协议。代理协议负责多用户 UUID 身份鉴权、精准流量统计扣费、端口复用、防止端到端特征识别以及客户端多路传输控制，两者属于正交分层，缺一不可。

### 普通直连线路（如无忧链接资料记载）在哪些场景下明显受限，哪些场景下又能发挥作用？

直连线路由用户本地宽带直接与海外落地服务器握手，不经过国内中转机房或跨境内网专线。它的优势是成本低（年付门槛常低于 80 元）且链路跳数少，但在晚高峰（20:00–23:30）极易受本地宽带国际出口（如电信 163 骨干网）高丢包和防火墙主动探测干扰影响；适合作为错峰备用或搭配 Hysteria 2 等抗丢包协议的轻度补充。

### Hysteria 2、VLESS 和 AnyTLS 在不同线路环境下的技术侧重点有什么不同？

VLESS 属于轻量无冗余加密头的现代代理协议，搭配 TLS/Reality 在 IEPL/IPLC 专线上延迟极低且 CPU 开销小（全站已有 20 余家品牌资料记载 VLESS）；AnyTLS（光速云资料记录）侧重优化传输层特征与连接复用，减少嵌套加密损耗；Hysteria 2（一翻云资料记录）则基于 QUIC/UDP 协议与 Brutal 拥塞控制，专门针对公网高丢包链路强化单线程吞吐，但在部分严格限制 UDP 的校园网或企业内网中可能被限速。

### 为什么用 traceroute 或 MTR 工具测 IEPL 线路时，中间几十跳国际路由往往全部隐藏不见？

这是二层透传（Layer 2 Ethernet）的正常网络现象。IEPL 作为二层以太网专线，不会对数据包执行三层 IP 路由器的 TTL（生存时间）递减操作。因此执行 traceroute 时，数据包从国内 BGP 入口机房进入隧道后，在工具视图里下一跳就会直接跳到境外落地机的三层网关 IP，看起来像「一跳出国」，但这仍需结合多时段真实吞吐验证，不可单凭跳数少就断言零超售。

### 资料中记录「香港 HKG-01 送中样本」（如无忧链接）是什么意思，和线路架构有关吗？

「送中」指境外服务器出口 IP 被 Google 等第三方 IP 地理定位库归类为中国大陆地区（CN），导致访问 Google 搜索跳转异常或无法正常解锁 Gemini、YouTube 特定地区服务。IP 地理归属属于「境外落地机 IP 广播与数据库声誉问题」，与前端走 IEPL、IPLC 还是直连线路没有必然因果关系。

### 有 5 家品牌在线路维度显示「资料未明确说明」、10 家在协议维度显示「资料未明确说明」，这是否意味着它们使用低质量直连？

不是。在 M-Matrix 口径中，「资料不足」严格代表原始品牌档案与服务商公开页未披露该字段（例如飞猫云、快狸、小明 Cloud、宇宙云、灵猫网络未明确写明线路类型，暮光加速、飞猫云、星岛梦等 10 家未统一写明协议），绝不等于默认直连或低质量。对这些品牌应在购前通过最低月付档实测或向客服核实。
