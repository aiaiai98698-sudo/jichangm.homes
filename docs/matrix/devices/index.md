---
title: "设备数量限制与同时在线条件对照"
description: "深度梳理 34 家品牌档案关于多设备、同时在线 IP 审计、不限客户端与独立带宽的口径差异，辨析「不限设备 ≠ 无限带宽」与 OpenWrt 软路由 vs 多端部署的工程实务。"
h1: "设备数量限制与同时在线条件对照（M-Matrix 专项）"
shortTitle: "设备数量限制与同时在线条件对照"
schemaType: "CollectionPage"
categoryBadge: "M-Matrix 专项"
handcrafted: true
wordCount: 10877
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "「不限设备」套餐是否意味着我可以无限分享订阅链接给几十个人同时下载？"
    a: "不是。在 M-Matrix 中明确标注「不限设备 ≠ 无限带宽」。服务商通常仍通过月度/一次性总流量池、单节点带宽上限（如部分档位标称最高 2.5Gbps）以及后台异常多地 IP 并发风控来约束滥用。把个人订阅公开分享给多人多地高频下载，仍可能触发封号或限速。"
  - q: "为什么光速云部分档位写了不限设备，但流光版、量子版和无界版仍要求以购买页面为准？"
    a: "本站严格执行套餐级绑定原则。在 <code>data/plans.json</code> 中，光速云的极速版（25 元/月）、轻量版（99 元/年）、147 元一次性套餐及 680 元/月定制套餐在原始资料中明确记录了不限设备或不限客户端数量，而流光版、量子版、无界版在拆表时未单列该字段，因此不自动跨档外推。"
  - q: "Roxi 的免费 1 台、VIP 3 台与 SVIP 5 台同时在线限制在后台是如何被统计的？"
    a: "对于未强制绑定专属客户端的品牌，面板后台主要通过节点端定期上报的「在线源公网 IP 数（alive_ip）」来判定同时在线数；如果品牌同时使用专属客户端，则会结合登录会话 Token 强制踢出早先登录的设备。当同一台手机从 Wi-Fi 切换至 5G 或开启 IPv4/IPv6 双栈时，短时间内可能被计数为 2 个 IP。"
  - q: "我只有两台电脑和一部手机，为什么偶尔还会触发「超出设备数量限制」报错？"
    a: "最常见的原因有三类：第一，电脑或手机同时挂着代理且频繁在 4G/5G 基站间漫游，导致旧公网 IP 会话尚未在 60–180 秒心跳超时窗口内释放；第二，本地宽带开启了 IPv6 导致同一台电脑同时以 IPv4 和 IPv6 两个地址连接节点；第三，开启了客户端的「并发测速 / 自动测延迟」功能，短时间打向几十个节点形成虚假并发。"
  - q: "在 OpenWrt 软路由上运行 OpenClash 或 HomeProxy 能绕开 3 台或 5 台同时在线限制吗？"
    a: "从 IP 计数原理上看，路由器作为家庭网关将局域网内 10–20 台手机、电视与电脑的出口流量汇聚为「1 个家庭宽带公网 IP」后去握手机场节点，在按 IP 计数的面板上通常只记为 1 台设备在线；但前提是该品牌允许导出第三方订阅链接（Clash YAML 或 sing-box），且不能违反服务商针对转发与流量的条款。"
  - q: "哪些品牌的专属客户端限制会直接导致我无法在软路由或第三方端复用设备？"
    a: "如果品牌不提供通用订阅链接、仅允许官方客户端账号密码登录（例如 Firefly、灵猫网络、闪跃、全球云在详表中均注明专属客户端且不提供订阅链接，SOGO 云正文亦注明不提供订阅，飞猫云不默认兼容 Clash），则无法直接将订阅导入 OpenWrt 的 OpenClash、PassWall2、Nikki 或 HomeProxy，只能受限于官方软件支持的操作系统与设备会话上限。"
  - q: "同时在线设备数与「独享原生 IP」之间有什么关联，普通多设备档位会给每个设备发独立 IP 吗？"
    a: "没有任何自动关联。在全部 34 家品牌中，30 家未记录普通套餐含独享 IP，仅光速云的 680 元/月定制套餐明确记录含「独享原生 IP / 独立带宽（单独部署）」。其余所有 15–180 元/月的多设备或不限设备档位，全部连接至服务商的共享节点池出口 IP，所有并发用户共用同一批落地 IP。"
  - q: "「不限设备」的 10 家品牌和「资料未明确说明」的 9 家品牌，在购前风险上哪个更需要警惕？"
    a: "「资料未明确说明」的 9 家品牌（如大佬云、光年梯、可信云、闪电鼠、云界线等）盲区更大。因为它们不仅缺乏设备上限记录，多数也缺少完整套餐价目表，下单前无法事先确认到底支持 1 台、3 台还是不限设备；而「部分或特定档位宣称不限设备」的 10 家品牌至少有原文记录作为参考起点，但仍需对照具体档位。"
  - q: "手机端和电脑端同时开启代理且需要共享同一套订阅时，怎样设置最不容易触发风控？"
    a: "建议三项实操习惯：第一，同一局域网下的多台设备优先走同一条宽带出口或路由器统一代理，避免一台走手机热点、一台走宽带；第二，关闭客户端的「后台高频率自动全节点测速」或将测速间隔拉长，避免瞬间并发握手；第三，不要将订阅链接同步填写在多个云端服务器脚本与家用客户端上。"
  - q: "企业团队或工作室多人共用一个机场账号，买「不限设备」套餐合适还是拆买多账号/定制套餐合适？"
    a: "建议拆买独立账号或直接沟通定制套餐。工作室多成员往往处于不同物理网络或高频访问同一批敏感平台（如 ChatGPT Team、TikTok 矩阵、GitHub 或 SaaS 后台），共用单账号不仅极易因异地多 IP 并发触发风控，更会因为出口 IP 混用导致 AI 账号连带封禁或验证风暴。"
---

# 设备数量限制与同时在线条件对照（M-Matrix 专项）

## 一、核心结论与口径声明（Answer-First）

<strong>核心结论：</strong> 梳理各品牌档案关于多设备、不限客户端与独立带宽的口径差异，关键在于区分「登录端数量上限」「后台源 IP 并发数」与「共享带宽上限」三个独立概念。根据 <code>data/entitlements.json</code> 统计，全部 <strong>34 家</strong>收录品牌在设备与同时在线维度上明确分化为三大阵营：<strong>15 家</strong>存在明确设备数或客户端限制（其中 13 家为现行有条件支持，2 家为历史资料）、<strong>10 家</strong>仅在部分或特定档位宣称不限设备（9 家现行有条件支持，1 家历史资料），以及 <strong>9 家</strong>资料未明确说明（资料不足）。

<strong>不可突破的两条铁律：</strong> 第一，<strong>不限设备 ≠ 无限带宽，也不等于可无限制多人共享</strong>——任何套餐仍受总流量池、单节点物理网卡吞吐（如部分档位标称最高 2.5Gbps）与异地 IP 滥用风控约束；第二，<strong>仅适用原文已说明档位，严禁跨档外推</strong>——例如 Roxi 明确区分免费 1 台、VIP 3 台、SVIP 5 台同时在线，而光速云的极速版、轻量版、147 元永久与 680 元定制档宣称不限设备，但流光版、量子版与无界版均以实际购买页面为准。同时，全站仅光速云 680 元/月定制套餐明确包含独享原生 IP，其余多设备套餐均为共享出口 IP。

## 二、全站 34 品牌设备数量与同时在线条件全景表

下表完整保留自 <code>data/entitlements.json</code>，汇总 34 家品牌在「设备限制（deviceLimit）」维度的资料记录详情、状态口径及适用范围说明：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>序</th><th>品牌</th><th>资料记录详情</th><th>状态口径</th><th>适用范围与限制</th></tr></thead>
<tbody>
<tr><td>#01</td><td><a href="/brands/guangsuyun/">光速云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#02</td><td><a href="/brands/twilight/">暮光加速</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#03</td><td><a href="/brands/flycat/">飞猫云</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#04</td><td><a href="/brands/breezenet/">微风网络</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#05</td><td><a href="/brands/dalaoyun/">大佬云</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#06</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#07</td><td><a href="/brands/jilianyun/">极连云</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#08</td><td><a href="/brands/speedworld/">速界</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#09</td><td><a href="/brands/invisible/">隐形人</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#10</td><td><a href="/brands/u1s1/">U1S1</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#11</td><td><a href="/brands/weitu/">唯兔云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#12</td><td><a href="/brands/guangnianti/">光年梯</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#13</td><td><a href="/brands/kuaili/">快狸</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#14</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#15</td><td><a href="/brands/roxi/">Roxi</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#16</td><td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#17</td><td><a href="/brands/worryfree/">无忧链接</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#18</td><td><a href="/brands/firefly/">Firefly</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#19</td><td><a href="/brands/yuzoucloud/">宇宙云</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">历史资料</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#20</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#21</td><td><a href="/brands/yifanyun/">一翻云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#22</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#23</td><td><a href="/brands/kexinyun/">可信云</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#24</td><td><a href="/brands/flashleap/">闪跃</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#25</td><td><a href="/brands/globalcloud/">全球云</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#26</td><td><a href="/brands/shandianshu/">闪电鼠</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#27</td><td><a href="/brands/yunjiexian/">云界线</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#28</td><td><a href="/brands/liulianyun/">榴莲云</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#29</td><td><a href="/brands/shenxing/">神行加速</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#30</td><td><a href="/brands/huanqiuti/">环球梯</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#31</td><td><a href="/brands/tiziyun/">梯子云</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">有条件支持</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#32</td><td><a href="/brands/lingdongcloud/">灵动云</a></td><td>部分或特定档位宣称不限设备</td><td><span class="mosaic-badge">历史资料</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#33</td><td><a href="/brands/wavenet/">浪网</a></td><td>存在明确设备数或客户端限制</td><td><span class="mosaic-badge">历史资料</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
<tr><td>#34</td><td><a href="/brands/edgenova/">边缘节点</a></td><td>资料未明确说明</td><td><span class="mosaic-badge">资料不足</span></td><td>仅适用原文已说明档位，不限设备≠无限带宽</td></tr>
</tbody>
</table>
</div>

## 三、三大设备权限阵营深度对比与具体档位口径

结合 <code>data/brands.json</code> 与 <code>data/plans.json</code> 的底层记录，我们可以将这 34 家品牌的真实设备策略拆解为三个特征鲜明的阵营：

### 3.1 阵营一：特定档位宣称「不限设备」品牌（10 家）

包含 <strong>光速云、星岛梦、U1S1、唯兔云、二猫云、无忧链接、灵猫网络、一翻云、SOGO云</strong>（9 家现行有条件支持）以及 <strong>灵动云</strong>（1 家历史资料）。但需要注意，「不限设备」在各家的具体覆盖范围与配套条件并不一致：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>品牌</th>
<th>宣称不限设备的已知条件</th>
<th>必须核对的隐性约束</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="/brands/guangsuyun/">光速云</a></td>
<td>极速版（25 元/月）、轻量版（99 元/年）、147 永久套餐均记「不限设备」；680 元定制套餐记「不限客户端数量（多端同时在线）」</td>
<td>流光版、量子版、无界版在拆分表记为「以具体购买页面为准」；且 2.5Gbps 仅是部分套餐标称规格</td>
</tr>
<tr>
<td><a href="/brands/xingdaomeng/">星岛梦</a></td>
<td>品牌介绍资料称支持不限设备同时在线</td>
<td>实际同时在线并发策略及第三方订阅兼容性与具体套餐绑定，未默认承诺全档位无条件不限</td>
</tr>
<tr>
<td><a href="/brands/u1s1/">U1S1</a></td>
<td>品牌资料称不限设备同时连接</td>
<td>具体客户端兼容软件清单及协议未在原文明确列出，不排除高并发流量风控</td>
</tr>
<tr>
<td><a href="/brands/weitu/">唯兔云</a></td>
<td>品牌资料称不限设备</td>
<td>限时限量档（14.9 元月付、79.9 元年付）受限时规则约束，且客户端兼容名单未完整公布</td>
</tr>
<tr>
<td><a href="/brands/ermaoyun/">二猫云</a></td>
<td>特定资料提及不限设备</td>
<td>客户端采用定制客户端为主，第三方通用订阅范围未明确，多端安装受自研客户端平台版本制约</td>
</tr>
<tr>
<td><a href="/brands/worryfree/">无忧链接</a></td>
<td>部分资料记录支持不限设备</td>
<td>存在详细正文（专属客户端）与旧汇总（Clash/Shadowrocket 订阅）的口径冲突，购前需确认导入方式</td>
</tr>
<tr>
<td><a href="/brands/civetnet/">灵猫网络</a></td>
<td>部分资料宣称不限设备</td>
<td><strong>强约束：</strong> 详表注明采用专属客户端登录且不提供订阅链接，无法随意配置到软路由或小火箭</td>
</tr>
<tr>
<td><a href="/brands/yifanyun/">一翻云</a></td>
<td>品牌资料宣称不限设备</td>
<td>具体订阅格式及客户端支持名单未给出，2Gbps 带宽与 0 丢包属服务商宣传口径</td>
</tr>
<tr>
<td><a href="/brands/sogoyun/">SOGO云</a></td>
<td>部分或特定档位宣称不限设备</td>
<td>资料列四大系统与主流软路由，但详细正文明确注明不提供订阅，客户端实际部署形态需下单前确认</td>
</tr>
</tbody>
</table>
</div>

### 3.2 阵营二：存在明确设备数或客户端限制品牌（15 家）

这一阵营覆盖 <strong>暮光加速、飞猫云、微风网络、极连云、速界、隐形人、快狸、Roxi、小明 Cloud、Firefly、闪跃、全球云、梯子云</strong>（13 家现行）以及 <strong>宇宙云、浪网</strong>（2 家历史资料）。「限制」主要通过数值上限（如 1/3/5 台）或专属客户端会话锁定两种手段落地，下表逐一列出全部 15 家品牌的限制细则：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>品牌</th>
<th>设备或客户端限制记录</th>
<th>登录 / 订阅形态线索</th>
<th>多端部署风险与对策</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="/brands/twilight/">暮光加速</a></td>
<td>存在明确设备数或客户端限制（宣传多设备同时在线，具体档位上限待核）</td>
<td>覆盖五大系统，第三方订阅范围需核对</td>
<td>下单前在用户中心核实对应档位允许的在线设备数</td>
</tr>
<tr>
<td><a href="/brands/flycat/">飞猫云</a></td>
<td>存在明确客户端与并发限制</td>
<td>专属客户端下载登录；不默认兼容 Clash</td>
<td>仅限在官方支持的桌面/移动客户端安装，难以挂载 OpenWrt</td>
</tr>
<tr>
<td><a href="/brands/breezenet/">微风网络</a></td>
<td>存在明确设备数或客户端限制</td>
<td>原清单未统一明确第三方客户端名单</td>
<td>需在购后控制面板查看在线 IP 上限与协议支持情况</td>
</tr>
<tr>
<td><a href="/brands/jilianyun/">极连云</a></td>
<td>存在明确设备数或客户端限制</td>
<td>以自研/专属客户端为主，第三方支持受限</td>
<td>缺乏完整价表，需确认专属端可同时登录的会话上限</td>
</tr>
<tr>
<td><a href="/brands/speedworld/">速界</a></td>
<td>存在明确设备数或客户端限制</td>
<td>以自研/专属客户端为主，第三方支持受限</td>
<td>缺乏完整价表，多台电脑手机同时使用前先确认踢线策略</td>
</tr>
<tr>
<td><a href="/brands/invisible/">隐形人</a></td>
<td>存在明确设备数或客户端限制</td>
<td>具体订阅格式兼容待核实</td>
<td>不同价位档位设备限额可能不同，勿将高阶档限额套用到 109 元年付档</td>
</tr>
<tr>
<td><a href="/brands/kuaili/">快狸</a></td>
<td>存在明确设备数或客户端限制</td>
<td>自研客户端为主；Clash/Shadowrocket 仅限一次性档位</td>
<td>月付/年付用户无法通过软路由第三方导入来规避多端限制</td>
</tr>
<tr>
<td><a href="/brands/roxi/">Roxi</a></td>
<td><strong>明确分级：</strong>免费 1 台、VIP 3 台、SVIP 5 台同时在线</td>
<td>客户端与订阅格式未完整披露</td>
<td>3 台设备以上必须选 SVIP（5 台）或改用支持路由器导入的方案</td>
</tr>
<tr>
<td><a href="/brands/xiaoming-cloud/">小明 Cloud</a></td>
<td>存在明确设备数或客户端限制</td>
<td>资料列 Clash / Shadowrocket 第三方订阅</td>
<td>若支持标准订阅且按 IP 计数，家庭多设备可通过软路由收敛为单 IP</td>
</tr>
<tr>
<td><a href="/brands/firefly/">Firefly</a></td>
<td>存在明确客户端限制</td>
<td>详表注明专属客户端且不提供订阅链接（外围宣传口径存在差异）</td>
<td>无法按通用订阅接入第三方路由器，需以结算页实际会话数为准</td>
</tr>
<tr>
<td><a href="/brands/flashleap/">闪跃</a></td>
<td>存在明确客户端限制</td>
<td>专属客户端登录，不提供订阅链接</td>
<td>多设备使用受官方客户端平台覆盖度及账号会话锁约束</td>
</tr>
<tr>
<td><a href="/brands/globalcloud/">全球云</a></td>
<td>存在明确客户端限制</td>
<td>专属客户端，无订阅链接</td>
<td>无法部署于 OpenClash/Nikki，仅能在官方客户端覆盖终端登录</td>
</tr>
<tr>
<td><a href="/brands/tiziyun/">梯子云</a></td>
<td>存在明确设备数或客户端限制</td>
<td>全平台自研客户端与部分通用订阅线索待核</td>
<td>缺乏完整价表，使用前核对具体档位设备数</td>
</tr>
<tr>
<td><a href="/brands/yuzoucloud/">宇宙云</a></td>
<td>历史资料记录存在设备或客户端限制</td>
<td>使用方式未提供（历史档案收录）</td>
<td>无现行价表与客户端说明，不作为当前多端部署选项</td>
</tr>
<tr>
<td><a href="/brands/wavenet/">浪网</a></td>
<td>历史资料记录存在设备或客户端限制</td>
<td>客户端与订阅未提供（历史档案收录）</td>
<td>29 档历史价表仅供参考，不可视作现行设备条件</td>
</tr>
</tbody>
</table>
</div>

### 3.3 阵营三：资料未明确说明（9 家）

包括 <strong>大佬云、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯</strong> 以及历史归档的 <strong>边缘节点</strong>。这 9 家品牌恰好集中在「无完整价目表」的普通收录梯队中。其核心风险在于双重不确定性：首先，在未注册并进入服务商后台前，无法确认设备数限制到底是 2 台、3 台、5 台还是不限设备；其次，其中除可信云（资料列第三方客户端支持）与边缘节点（历史资料）外，其余 7 家均标注「以自研/专属客户端为主，第三方支持受限」，一旦官方端对同时在线设备采取硬件指纹单设备或双设备互斥踢线策略，用户既无法挂载软路由汇聚 IP，也难以通过升级到高阶套餐来无条件解除限制。因此，对于设备数明确超过 3 台、或打算部署在网关路由器上的读者，面对「资料不足」的条目切勿臆测其「一定不限设备」，必须先通过品牌入口查看注册后用户中心面板的「设备限制」与「套餐说明」栏目。

## 四、后台「并发与 IP 审计」的三种技术实现原理

很多读者疑惑：我并没有把订阅发给别人，为什么有时候开 2 台设备也被踢线，有时候开 5 台却风平浪静？这完全取决于机场后台采用了哪种并发审计模型。目前行业内主要有三种计数与拦截机制：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>后台审计机制</th>
<th>主要搭载面板 / 客户端形态</th>
<th>判定依据与计费心跳窗口</th>
<th>最容易误触发的日常操作</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>1. 节点源 IP 计数法</strong><br>（alive_ip 聚合）</td>
<td>Xboard / V2Board / SSPanel + 第三方通用客户端（Clash / Shadowrocket / sing-box）</td>
<td>每台境外落地节点每 60 秒向面板汇报一次当前活跃连接的客户端公网 IP；面板去重统计活跃 IP 总数是否超过限制（如 3 个）</td>
<td>同一局域网设备开启 IPv4+IPv6 双栈（占 2 个 IP）；手机在 Wi-Fi 与 5G 间切换导致旧 IP 尚未过期；同时连着公司宽带电脑和手机热点</td>
</tr>
<tr>
<td><strong>2. 登录令牌与设备指纹锁</strong><br>（Session Token / Device ID）</td>
<td>自研专属客户端（如飞猫云、Firefly、闪跃、灵猫网络、全球云等专属端）</td>
<td>客户端登录时生成硬件指纹与会话 Token，服务端实时维持在线列表；超出数量时直接顶掉最早登录的设备</td>
<td>在两台电脑、一台平板与一台手机上分别登录官方 App，或者重装系统/升级客户端导致设备指纹变化占用了额外名额</td>
</tr>
<tr>
<td><strong>3. 连接速率与并发 TCP 门限</strong><br>（Connection &amp; Bandwidth Shaping）</td>
<td>部分宣称「不限设备」的套餐（如光速云、星岛梦、U1S1 等特定档位）</td>
<td>不统计具体设备数或宽容较高 IP 数，但在节点内核层限制单账号最大 TCP 并发连接数、并发端口速度（如限速或公平调度）</td>
<td>使用 BT/PT、P2P 下载器或 Aria2 开 64 线程拉取大文件；或者 Clash 开启全分组每隔几分钟自动并发延迟测试（URL-Test）</td>
</tr>
</tbody>
</table>
</div>

### 4.1 为什么「IPv6 双栈」与「移动基站漫游」会吞掉设备名额？

在「源 IP 计数法」面板中，有一个极其隐蔽的细节：<strong>一台物理设备并不永远等于 1 个 IP 地址</strong>。如果您的家庭宽带和手机蜂窝网络同时分配了公网 IPv4 和 IPv6 地址，而您的代理客户端解析了同时带有 A 记录和 AAAA 记录的机场入口域名，系统可能会用 IPv4 连接香港节点、同时用 IPv6 连接日本或美国节点（例如分流规则把 Google 走香港、ChatGPT 走美国）。在后台心跳统计表里，这台手机在 60 秒内就贡献了 <strong>2 个不同的源 IP</strong>。如果您的套餐限额恰好是 3 台设备（如 Roxi VIP），两台双栈设备同时跑分流就已经占满甚至超出了 3 IP 限制！

### 4.2 系统代理（System Proxy）vs TUN 虚拟网卡模式对并发计数的影响

桌面端（Windows / macOS / Linux）在开启 Clash Verge Rev、FlClash、v2rayN 或 Karing 时，通常会提供「系统代理」和「TUN 虚拟网卡模式」两种接管方式。就后台「同时在线设备数」而言，两者本身都通过同一个本地客户端进程对外建立加密连接，不会仅因为切换为 TUN 就翻倍设备计数；但两者对<strong>并发连接数（TCP/UDP Concurrency）</strong>与<strong>本地宽带回环</strong>的影响截然不同：

<ul>
<li><strong>TUN 模式的全进程流量捕获特性：</strong> 开启 TUN 模式后，除了浏览器以外的后台程序（Steam、Windows Update、Docker、云盘同步、终端 <code>git</code> 与 <code>curl</code>、乃至高频 UDP 游戏通信）都会全部进入虚拟网卡。若未在规则中做好直连分流，瞬间并发连接数可能飙升至数百条，更容易触发「不限设备但限并发连接数」套餐的后台拥塞控制或临时熔断。</li>
<li><strong>多网卡叠加导致的源 IP 漂移：</strong> 部分笔记本电脑同时插着网线（公司内网出口）并连着手机热点/Wi-Fi，在 TUN 模式下如果操作系统路由表发生波动或启用了多路径转发，不同连接可能从两张物理网卡发出，从而被机场节点统计为 2 个不同的在线源 IP。遇到此类情况时，建议禁用多余网卡或绑定出站网卡接口（<code>interface-name</code>）。</li>
</ul>

## 五、路由器集中代理（OpenWrt）vs 多端独立客户端深度对比

当家中同时拥有电脑、手机、平板、电视盒子、游戏机（Switch / PS5）或智能音箱时，用户通常面临两条部署路线：<strong>路线 A（每台设备独立安装客户端）</strong> vs <strong>路线 B（OpenWrt 软路由网关集中代理）</strong>。两者在设备限制与适用场景上存在显著对抗性：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>评估维度</th>
<th>路线 A：多端独立客户端部署</th>
<th>路线 B：OpenWrt 软路由统一接管</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>对「设备数限制」的消耗</strong></td>
<td>每台联网设备若处于不同网络（如 5G + 家宽 + 公司网）即占用 1 个独立 IP 或 1 个客户端登录名额；易触及 3 台上限</td>
<td>家庭内网所有 10–30 台终端经路由器 NAT 汇聚后，对外仅表现为一个家庭宽带公网 IP，在 IP 计数面板下仅算 <strong>1 台设备</strong></td>
</tr>
<tr>
<td><strong>对品牌客户端政策的兼容性</strong></td>
<td>兼容所有品牌——既可用 Clash/Shadowrocket，也可在各端分别登录服务商自研专属 App</td>
<td><strong>硬性门槛高：</strong> 必须依赖可导出 Clash YAML、sing-box 或标准节点链接的品牌（搭配 OpenClash / PassWall2 / Nikki / HomeProxy）。专属客户端无订阅的品牌（如 Firefly、灵猫、闪跃、全球云、SOGO 云正文提示）无法直接上路由</td>
</tr>
<tr>
<td><strong>移动外出场景覆盖</strong></td>
<td>全覆盖，离开家门后手机、笔记本依然保持独立加密通道</td>
<td>仅覆盖局域网内设备；外出后仍需在手机/笔记本上独立开启客户端（此时家里路由 + 外出手机合计占用 2 个 IP）</td>
</tr>
<tr>
<td><strong>排障与带宽瓶颈</strong></td>
<td>单端故障不影响其他设备；移动端性能充裕，可轻松跑满千兆或高加密协议（AnyTLS / Reality）</td>
<td>受限于路由器 CPU 单核解密性能（低端 MIPS/ARM 路由器跑 VLESS+TLS 可能卡在 100–200Mbps），且配置错误会导致全家断网</td>
</tr>
<tr>
<td><strong>适合的典型品牌组合</strong></td>
<td>单人 1–3 台设备使用 Roxi VIP，或外出高频用户使用光速云/暮光加速多端装机</td>
<td>多设备家庭用户使用支持第三方订阅的品牌（如光速云、星岛梦、小明 Cloud），搭配 OpenWrt 的 Nikki / HomeProxy</td>
</tr>
</tbody>
</table>
</div>

### 5.1 软路由环境下特别需要注意的「SOGO 云与飞猫云」口径核对

在筛选适合 OpenWrt 部署的品牌时，切勿只看宣传页上的「支持软路由」字样，必须交叉核对 <a href="/matrix/clients/">第三方客户端矩阵</a> 的具体说明：

<ul>
<li><strong>SOGO 云的口径差异：</strong> 摘要信息中曾列出四大系统及主流软路由，但详细正文明确注明「不提供订阅」，采用自研客户端登录。如果您的软路由无法安装服务商专属二进制包且拿不到通用 Clash/sing-box 订阅链接，就无法按常规 OpenClash 方式挂载。</li>
<li><strong>快狸的档位限制：</strong> 快狸在档案中明确注明 Clash 与 Shadowrocket 第三方订阅<strong>仅限一次性档位</strong>，且目前档案无对应一次性价表；月付（15–180 元）与年付（120 元）用户均以自研客户端为主，不适合直接规划为软路由主力。</li>
<li><strong>飞猫云与无忧链接的注意事项：</strong> 飞猫云明确提示「不默认兼容 Clash」，无忧链接则存在详细正文（专属客户端）与旧汇总（第三方订阅）的口径冲突。在投入时间刷写 OpenWrt 固件（OpenClash / Nikki / HomeProxy）前，务必在测试月确认能否稳定拉取标准订阅配置文件。</li>
</ul>

### 5.2 五类真实家庭与工作室设备拓扑选型方案

面对「限 3–5 台设备」「部分档位不限设备」以及「仅限专属客户端」三种不同约束，以下五类真实拓扑可直接套用：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>应用场景</th>
<th>并发设备与网络特征</th>
<th>推荐客户端部署架构</th>
<th>重点核验的矩阵维度</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>单人双端日常</strong><br>（1 台电脑 + 1 部手机）</td>
<td>共 2 个活跃端，偶尔家宽与 5G 并存</td>
<td>各自安装通用端（Clash Verge Rev + Shadowrocket）或专属客户端</td>
<td>Roxi VIP（3 台）及以上、微风网络、光速云极速/轻量版均足以容纳</td>
</tr>
<tr>
<td><strong>苹果全家桶 + 电视盒子</strong><br>（Mac + iPhone + iPad + Apple TV）</td>
<td>共 4 台以上设备，Apple TV 需独立接管或网关转发</td>
<td>若品牌支持通用订阅：使用 Stash / Surge / Shadowrocket 同步或 OpenWrt 网关；若仅支持专属端：Apple TV 难以直接安装</td>
<td>优先核查 <a href="/matrix/clients/">第三方客户端列表</a> 中标明支持 Clash/Shadowrocket 的品牌</td>
</tr>
<tr>
<td><strong>三口之家多终端</strong><br>（6–15 台手机、平板、电脑、主机）</td>
<td>局域网内设备多，但出口宽带只有 1 条</td>
<td>在 OpenWrt 软路由运行 Nikki 或 HomeProxy 统一转发，外出手机单开 1 端（总计仅占 2 个源 IP）</td>
<td>必须避开不提供订阅链接的专属客户端品牌；核查路由 CPU 对 VLESS 解密的吞吐能力</td>
</tr>
<tr>
<td><strong>高频异地出差双持</strong><br>（双手机双卡 + 随身笔记本）</td>
<td>基站漫游切换频繁，短时源 IP 易跳变至 3–4 个</td>
<td>优先选择「部分档位宣称不限设备」的品牌，或购买 5 台以上并发档（如 Roxi SVIP）并关闭 IPv6 分流</td>
<td>关闭自动后台测速间隔，防止漫游切换窗口残留旧会话</td>
</tr>
<tr>
<td><strong>跨境团队 / AI 短剧工作室</strong><br>（3–10 人协同工作）</td>
<td>多人异地或同网高频请求 ChatGPT、Midjourney、TikTok、GitHub</td>
<td>严禁多人混用一个常规共享账号；应按人头拆买独立订阅，或直接对接独享原生 IP 定制方案</td>
<td>核查光速云 680 元/月定制套餐或独立落地服务器方案，避免共享 IP 触发连带验证</td>
</tr>
</tbody>
</table>
</div>

### 5.3 降低虚假并发与防踢线工程配置建议

无论您使用的是支持 3–5 台的限额套餐，还是宣称不限设备的弹性套餐，调整以下四项客户端内核参数都能显著降低后台异常并发告警概率：

<ul>
<li><strong>拉长自动测速间隔：</strong> 在 Clash / Mihomo（如 Clash Verge Rev、FlClash、OpenClash）的 <code>proxy-groups</code> 中，将 <code>url-test</code> 的 <code>interval</code> 从默认的 <code>300</code> 秒调高至 <code>1800</code> 或 <code>3600</code> 秒，避免每隔 5 分钟由多台设备同时向全量 50+ 个节点并发握手探测，大幅降低服务器连接数瞬间峰值。</li>
<li><strong>禁用非必要的 IPv6 出口分流：</strong> 在客户端或软路由配置中保持 <code>ipv6: false</code>（除非您明确需要访问纯 IPv6 资源），防止同一台终端通过 IPv4 和 IPv6 两个源地址同时连接同一批机场节点而消耗 2 个在线 IP 配额。</li>
<li><strong>统一局域网出口 DNS 与规则模式：</strong> 优先使用 <code>Rule</code>（规则分流）而非 <code>Global</code>（全局代理），将国内直连流量（微信、网盘、视频站、系统大补丁）留在本地宽带，避免大文件 P2P 与下载线程长期占满节点并发连接上限。</li>
<li><strong>避免单机同时运行双代理客户端：</strong> 切勿在电脑已经开启系统代理/TUN 的情况下，又在虚拟机、Docker 或浏览器插件中重复挂载另一条同一机场的节点，这不仅造成回环降速，也会在多出口情况下产生双倍并发会话。</li>
</ul>

## 六、带宽争用与「独享 IP」边界的工程真相

很多用户被「不限设备」「2.5Gbps 峰值」「独享体验」等营销词汇吸引，却在实际多设备并发时遭遇卡顿或平台封号。这背后涉及两个必须厘清的底层边界：

### 6.1 「不限设备 ≠ 无限带宽」的物理瓶颈

一台落地节点的出口带宽是有限的（常见为 1Gbps–10Gbps 共享端口，光速云部分档位标称单节点最高 2.5Gbps，一翻云宣传 2Gbps，全球云标称 2Gbps+）。首先，<strong>节点端口带宽由同一时刻连在该节点上的所有付费用户共同分摊</strong>；其次，即便您家里有 10 台设备通过不限设备套餐同时连入，您本地的家庭宽带上行/下行总带宽（例如 300Mbps 或 1000Mbps）以及国内 BGP 入口机房的单用户 QoS 队列限制，决定了您所有设备共享同一个总吞吐上限。多台设备同时拉满 4K 视频或系统更新，只会互相抢占同一条隧道的排队队列并引发高延迟抖动（Bufferbloat）。

### 6.2 全站 34 家品牌的「独享原生 IP」边界（严禁外推）

设备数限制解决的是「能不能连上」，而独享 IP 决定的是「连上之后是否受其他陌生用户行为连累」。在 <code>data/entitlements.json</code> 的 <code>dedicatedIp</code> 维度统计中，事实边界极其严格：

<ul>
<li><strong>仅 1 家明确记录含独享原生 IP 套餐：</strong> <strong>光速云</strong> 仅在 <strong>680 元/月定制套餐</strong>（500GB/月，单独部署，不限客户端数量）中明确记录含「独享原生 IP / 独立带宽」；包括 25 元极速版、34 元流光版、68 元量子版、138 元无界版、99 元轻量版与 147 元永久套餐在内的全部常规档位，均不可外推享有独享 IP。</li>
<li><strong>3 家部分提及独享特性（资料不足）：</strong> <strong>暮光加速</strong>（设有 600 元/月独享私人定制节点）、<strong>全球云</strong>（设有 680 元/月独享私人专线节点）与 <strong>Roxi</strong> 在部分资料中提及独享特性，但缺少独立细则说明，无法直接等价为标准套餐默认权益。</li>
<li><strong>30 家未记录普通套餐含独享 IP：</strong> 包括飞猫云、微风网络、星岛梦、隐形人（虽有 680 元王者定制版但未记录独享原生 IP 细则）等在内的其余 30 家品牌，均无普通套餐提供独享 IP 的记录。</li>
</ul>

这意味着，只要您使用的是 15–180 元/月的普通套餐，无论支持 3 台设备还是不限设备，您所有的设备都是通过<strong>共享出口 IP</strong> 访问外部世界。详情可延伸阅读 <a href="/network/native-vs-dedicated-ip/">原生 IP 与独享 IP 区别专题</a>。

## 七、多设备并发排障与购前核查清单

如果您在使用多设备过程中遇到频繁断流、节点报错或风控踢线，可按以下清单逐项排查：

<ol>
<li><strong>核对当前真实生效的档位上限：</strong> 检查购买页条款是写明「不限设备」，还是如 Roxi 那样明确限制 1/3/5 台。不要把他人宣传的「某旗舰档不限设备」套用到自己买的入门年付小包上。</li>
<li><strong>排查 Clash / Shadowrocket 自动后台测速：</strong> 将客户端内的「URL-Test 自动测速周期」从默认的 300 秒改为 1800 秒或仅手动测速，防止多台设备每隔 5 分钟同时向所有几十个节点发起 HTTPS 握手。</li>
<li><strong>关闭或规避非必要的 IPv6 双栈分流：</strong> 若在限制 3 台设备的机场频繁被踢，尝试在客户端设置中关闭 IPv6 代理或只保留 IPv4 出口，避免单机双栈占用 2 个 IP 计数名额。</li>
<li><strong>确认多地点设备分离策略：</strong> 如果公司电脑与家里软路由都需要长连，确保在计算设备限额时将「家宽 IP + 公司 IP + 手机 5G IP」算作 3 个不同源 IP。</li>
<li><strong>验证客户端登录方式是否支持路由：</strong> 购买前先在 <a href="/matrix/clients/">第三方客户端矩阵</a> 确认目标品牌提供标准订阅链接，避免买了仅限专属 App 登录的品牌却发现无法配置到 OpenWrt 或 Apple TV。</li>
<li><strong>多人工作室坚持账号隔离：</strong> 工作室或团队多成员不要共用一个「不限设备」的常规共享套餐，应拆分独立订阅或咨询专门的定制独享方案（如 600–680 元/月级别独立部署档位），以防连带触发目标平台风控。</li>
</ol>

## 常见问题与深度核验（AEO）

### 「不限设备」套餐是否意味着我可以无限分享订阅链接给几十个人同时下载？

不是。在 M-Matrix 中明确标注「不限设备 ≠ 无限带宽」。服务商通常仍通过月度/一次性总流量池、单节点带宽上限（如部分档位标称最高 2.5Gbps）以及后台异常多地 IP 并发风控来约束滥用。把个人订阅公开分享给多人多地高频下载，仍可能触发封号或限速。

### 为什么光速云部分档位写了不限设备，但流光版、量子版和无界版仍要求以购买页面为准？

本站严格执行套餐级绑定原则。在 <code>data/plans.json</code> 中，光速云的极速版（25 元/月）、轻量版（99 元/年）、147 元一次性套餐及 680 元/月定制套餐在原始资料中明确记录了不限设备或不限客户端数量，而流光版、量子版、无界版在拆表时未单列该字段，因此不自动跨档外推。

### Roxi 的免费 1 台、VIP 3 台与 SVIP 5 台同时在线限制在后台是如何被统计的？

对于未强制绑定专属客户端的品牌，面板后台主要通过节点端定期上报的「在线源公网 IP 数（alive_ip）」来判定同时在线数；如果品牌同时使用专属客户端，则会结合登录会话 Token 强制踢出早先登录的设备。当同一台手机从 Wi-Fi 切换至 5G 或开启 IPv4/IPv6 双栈时，短时间内可能被计数为 2 个 IP。

### 我只有两台电脑和一部手机，为什么偶尔还会触发「超出设备数量限制」报错？

最常见的原因有三类：第一，电脑或手机同时挂着代理且频繁在 4G/5G 基站间漫游，导致旧公网 IP 会话尚未在 60–180 秒心跳超时窗口内释放；第二，本地宽带开启了 IPv6 导致同一台电脑同时以 IPv4 和 IPv6 两个地址连接节点；第三，开启了客户端的「并发测速 / 自动测延迟」功能，短时间打向几十个节点形成虚假并发。

### 在 OpenWrt 软路由上运行 OpenClash 或 HomeProxy 能绕开 3 台或 5 台同时在线限制吗？

从 IP 计数原理上看，路由器作为家庭网关将局域网内 10–20 台手机、电视与电脑的出口流量汇聚为「1 个家庭宽带公网 IP」后去握手机场节点，在按 IP 计数的面板上通常只记为 1 台设备在线；但前提是该品牌允许导出第三方订阅链接（Clash YAML 或 sing-box），且不能违反服务商针对转发与流量的条款。

### 哪些品牌的专属客户端限制会直接导致我无法在软路由或第三方端复用设备？

如果品牌不提供通用订阅链接、仅允许官方客户端账号密码登录（例如 Firefly、灵猫网络、闪跃、全球云在详表中均注明专属客户端且不提供订阅链接，SOGO 云正文亦注明不提供订阅，飞猫云不默认兼容 Clash），则无法直接将订阅导入 OpenWrt 的 OpenClash、PassWall2、Nikki 或 HomeProxy，只能受限于官方软件支持的操作系统与设备会话上限。

### 同时在线设备数与「独享原生 IP」之间有什么关联，普通多设备档位会给每个设备发独立 IP 吗？

没有任何自动关联。在全部 34 家品牌中，30 家未记录普通套餐含独享 IP，仅光速云的 680 元/月定制套餐明确记录含「独享原生 IP / 独立带宽（单独部署）」。其余所有 15–180 元/月的多设备或不限设备档位，全部连接至服务商的共享节点池出口 IP，所有并发用户共用同一批落地 IP。

### 「不限设备」的 10 家品牌和「资料未明确说明」的 9 家品牌，在购前风险上哪个更需要警惕？

「资料未明确说明」的 9 家品牌（如大佬云、光年梯、可信云、闪电鼠、云界线等）盲区更大。因为它们不仅缺乏设备上限记录，多数也缺少完整套餐价目表，下单前无法事先确认到底支持 1 台、3 台还是不限设备；而「部分或特定档位宣称不限设备」的 10 家品牌至少有原文记录作为参考起点，但仍需对照具体档位。

### 手机端和电脑端同时开启代理且需要共享同一套订阅时，怎样设置最不容易触发风控？

建议三项实操习惯：第一，同一局域网下的多台设备优先走同一条宽带出口或路由器统一代理，避免一台走手机热点、一台走宽带；第二，关闭客户端的「后台高频率自动全节点测速」或将测速间隔拉长，避免瞬间并发握手；第三，不要将订阅链接同步填写在多个云端服务器脚本与家用客户端上。

### 企业团队或工作室多人共用一个机场账号，买「不限设备」套餐合适还是拆买多账号/定制套餐合适？

建议拆买独立账号或直接沟通定制套餐。工作室多成员往往处于不同物理网络或高频访问同一批敏感平台（如 ChatGPT Team、TikTok 矩阵、GitHub 或 SaaS 后台），共用单账号不仅极易因异地多 IP 并发触发风控，更会因为出口 IP 混用导致 AI 账号连带封禁或验证风暴。
