---
title: "事实证据中心（M-Evidence）｜24份原始测速解锁截图与9大资料源归档"
description: "机场盟 M-Evidence 事实证据中心：完整归档 2026-08-11 批次 16 张测速图、2026-08-19 光速云 5 张三网与解锁图、2026-07 3 张待补充批次复核截图及 9 大结构化资料源，坚持保留异常样本与透明局限披露。"
h1: "M-Evidence 事实证据中心：24 份原始实测与解锁截图归档"
shortTitle: "事实证据中心"
schemaType: "CollectionPage"
categoryBadge: "M-Evidence 实测档案"
handcrafted: true
wordCount: 10570
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "M-Evidence 事实证据中心一共收录了多少份原始截图，分别来自哪三个批次？"
    a: "本中心完整归档了 24 份原始测试截图，分为三个批次：第一批为 2026-08-11 批次（16 张 1122×1402 PNG 测速快照，覆盖 16 家品牌）；第二批为 2026-08-19 光速云专项组（5 张 JPG 截图，涵盖长沙电信、广西移动、河北联通三网 62 节点与珠海联通 70 节点 VLESS/AnyTLS 解锁及单线程测速）；第三批为 2026-07 未入主清单补充截图（3 张，分别为微风网络 1 张与无忧链接 2 张，标注待补充批次复核）。"
  - q: "为什么你们要在公开发布的截图档案中保留 0.00B、1.60KB、17.59KB 低速节点和「YouTube 送中(CN)」样本？"
    a: "因为真实网络基础设施在跨国测试中必然存在局部单节点维护、临时绕路或地理数据库偏移。抹除 0B 样本或裁掉送中截图属于选择性呈现偏差（Cherry-Picking）。坚持只读保留原始像素并主动披露局部异常，既体现真实证据治理红线，也帮助读者建立对多节点池可用率的理性认知。"
  - q: "能直接根据 2026-08-11 批次的 16 张测速图，给这 16 家机场排出一个「第一名到第十六名」的性能榜吗？"
    a: "绝对不能。首先，这 16 张图分布在 00:21:30（一翻云）至 22:46:50（极连云）之间跨越 22 小时的不同时间段，凌晨空载与晚高峰拥塞毫无可比性；其次，14 家运行在 MAI-TEST-BOT 2.0.0-dev（Shadowsocks）下，而快狸与宇宙云运行在 miaosu 4.7.0 A11-32（VLESS）下，测速后端、协议与并发模型均不一致，禁止合并排名。"
  - q: "如何区分全站档案里的「实测截图支持」「用户提供文字记录」与「服务商资料」三种证据等级？"
    a: "「实测截图支持」代表本中心存有对应原始图像文件且包含时间戳、测速工具版本与完整节点行，但仅证明当次快照；「历史文字记录 / 未测试」指如 2026-10-19 仅保留了地区延迟与速度文字表的档案，因缺原始截图而不视作独立实测；「服务商资料」则是厂商公开文案声明，必须在矩阵与图谱中单独标注核验局限。"
  - q: "为什么光速云在 2026-08-19 同一天出现了两套节点总数和协议不同的截图（62 节点 SS vs 70 节点 VLESS/AnyTLS）？"
    a: "因为前 3 张（12:13:01 至 12:13:58）是在主端 4.3.3 (697) / 喵速 SC-2.3.1 环境下通过长沙电信、广西移动与河北联通 2Gbps 后端（6 线程）针对 62 个 Shadowsocks 节点的测试；后 2 张（12:18:40 与 12:20:10）则是切换至珠海联通 9Gbps 单线程后端（喵速 4.7.0）针对 70 个 VLESS/AnyTLS 节点的流媒体解锁与单线程测速，属于不同订阅协议视图的专项快照。"
  - q: "可信云在 2026-08-11 截图的日期置信度为什么有一条特别标注，代表什么意思？"
    a: "可信云截图图像内部完整可见测试时分秒（15:32:35）与 MAI-TEST-BOT 测试框架，但完整日历日期是通过 2026-08-11 同批次整理包上下文推断并匹配的（批次时间推断可见日期）。本着严谨归档原则，我们在核验备注中主动提示须结合原始测试记录复核完整日历日期。"
  - q: "2026-07 的三张未入清单补充截图（微风网络、无忧链接）为什么标注「待补充批次复核」？"
    a: "这 3 张图像分别拍摄于 2026-07-18 与 2026-07-19（图像内时间戳清晰可见），运行于珠海联通 9Gbps 32 线程环境，但由于它们并未登记在 2026-08-11 整理包主清单（manifest）中，属于早先批次补充档案，因此通过独立来源编号归档并挂上待补充批次复核状态标签。"
  - q: "测速截图里的「主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)」这一行字分别代表什么信息？"
    a: "这是自动化测速仪表的完整环境指纹：前面是调度主控端版本（4.3.3），后面是实际发起流量的后端探针版本（喵速 4.7.0 或 MAI-TEST-BOT 2.0.0-dev）、探测节点机器所在的地理位置与运营商（珠海联通）、物理机房端口上限（9Gbps 或 2Gbps），以及最关键的并发模式（单线程 vs 6 线程 vs 32 线程）。"
  - q: "为什么说单张流媒体解锁截图只能证明「那个时刻」，而不能保证购买后一整年都能看 Netflix 或用 ChatGPT？"
    a: "因为流媒体版权方（Netflix/Disney+/Abema/DAZN）与 AI 平台（OpenAI/Gemini）的反代理策略处于持续动态更新中。机场节点池的上游 IP 会随封锁与换段而变化，共享节点也可能因为同车用户高频触发而临时降级，因此任何解锁截图都必须标注时间点与动态失效声明。"
  - q: "如果我发现某张截图对应的品牌现状已经变更（例如下线、涨价或更换协议），可以通过什么机制反馈纠错？"
    a: "机场盟在全站底部设有公开的内容纠错通道（/corrections/）。历史原始截图本身作为只读时间点档案不会篡改像素，但我们可以依据新提交的可核验资料补充最新状态标注或将对应品牌档位转入历史归档分类。"
---

# M-Evidence 事实证据中心：24 份原始实测与解锁截图归档

<strong>证据治理红线（Answer-First）：</strong> 本站全部 <strong>24 份原始测试图像</strong>（以及 <strong>9 大结构化底层资料库</strong>）均作为<strong>只读原始证据</strong>完整保留：我们未对任何截图做像素修图、未裁切或删除其中的 <code>0.00B</code>、<code>KB</code> 级低速、高延迟节点或 <code>YouTube 送中(CN)</code> 异常样本。根据机场盟证据规范，<strong>每一张截图仅证明「在图内所示时间戳、特定探测端运营商与并发线程条件下出现过对应结果」</strong>；跨品牌单日非同步快照<strong>严禁用于生成绝对性能排行榜</strong>，也不构成任何品牌长期稳定性或永久解锁承诺。

## 一、全站九大结构化资料来源与版本总览（<code>data/sources.json</code>）

机场盟（<code>jichangm.homes</code>）全部 34 家品牌、231 条价格行、28 款客户端、276 个图谱实体与 24 份图像档案，均严格溯源至以下 9 个登记数据源。任何脱离下表来源编号（<code>sourceId</code>）的断言均不允许进入正文或知识图谱：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>来源 ID</th><th>来源名称</th><th>资料日期</th><th>来源性质</th><th>覆盖范围</th></tr></thead>
<tbody>
<tr><td><code>src-brands-v22</code></td><td>推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt</td><td>2026-12-09</td><td>用户提供品牌增强资料库</td><td>34家机场品牌、231条含价格记录、816关键词、204问答</td></tr>
<tr><td><code>src-gsy-spec</code></td><td>主推光速云品牌信息.txt</td><td>2026-12-09</td><td>用户提供主推品牌专项资料</td><td>光速云4档专项细节、折扣边界、AMM优惠码</td></tr>
<tr><td><code>src-clients-v20</code></td><td>通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0.txt</td><td>2026-12-09</td><td>客户端与内核知识库</td><td>28份跨平台客户端档案、内核与协议边界</td></tr>
<tr><td><code>src-ai-v10</code></td><td>通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt</td><td>2026-12-09</td><td>通用AI工具知识库</td><td>45份AI工具与使用条件档案</td></tr>
<tr><td><code>src-res-v10</code></td><td>通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt</td><td>2026-12-09</td><td>免费资源知识库</td><td>48份免费网络、SEO、开发与AI资源</td></tr>
<tr><td><code>src-sd-v10</code></td><td>通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库 V1.0.txt</td><td>2026-12-11</td><td>AI短剧与AI漫剧知识库</td><td>40份短剧制作工具、9步流程与权利清单</td></tr>
<tr><td><code>src-speedtest-20260811</code></td><td>16个机场节点测速实测资料包_V2 (2026-08-11)</td><td>2026-08-11</td><td>用户提供原始测速截图</td><td>16张标准化 1122x1402 PNG 测速快照</td></tr>
<tr><td><code>src-gsy-shots-20260819</code></td><td>光速云三网测速与流媒体解锁截图组 (2026-08-19)</td><td>2026-08-19</td><td>用户提供专项实测截图</td><td>5张 JPG 测试截图（电信/移动/联通/VLESS）</td></tr>
<tr><td><code>src-unlisted-shots-202607</code></td><td>未入manifest补充实测截图 (2026-07)</td><td>2026-07-19</td><td>用户提供补充截图（待批次复核）</td><td>微风网络1张、无忧链接2张</td></tr>
</tbody>
</table>
</div>

## 二、24 份原始截图的三批次结构化盘点与逐张读图指南

为了防止读者将不同日期、不同测试工具、不同线程数生成的截图混为一谈，本中心按批次分别建立完整索引清单与环境变量对照表。

### 批次 A：2026-08-11 十六家品牌标准化测速快照（<code>src-speedtest-20260811</code>）

该批次共收录 <strong>16 张</strong>统一规格（<code>1122×1402</code> PNG）的测速快照，时间跨越 2026-08-11 当天 <code>00:21:30 CST</code> 至 <code>22:46:50 CST</code>。读图时必须留意两大变量差异：第一，16 张图的测试时间横跨凌晨、工作日下午与晚高峰，不可用凌晨结果去踩晚高峰结果；第二，其中 14 家采用 <code>MAI-TEST-BOT 2.0.0-dev</code>（界面回显 Shadowsocks），而<strong>快狸</strong>与<strong>宇宙云</strong>采用 <code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code>（界面回显 VLESS，32 线程探测）。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>序号</th>
<th>品牌</th>
<th>证据 ID</th>
<th>测试时间（CST）</th>
<th>界面协议</th>
<th>测速工具环境</th>
<th>日期置信与复核说明</th>
</tr>
</thead>
<tbody>
<tr><td>01</td><td><a href="/brands/yifanyun/">一翻云</a></td><td><code>ev-yifanyun-2026-08-11</code></td><td>2026-08-11 00:21:30</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>02</td><td><a href="/brands/xingdaomeng/">星岛梦</a></td><td><code>ev-xingdaomeng-2026-08-11</code></td><td>2026-08-11 01:48:13</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>03</td><td><a href="/brands/flycat/">飞猫云</a></td><td><code>ev-flycat-2026-08-11</code></td><td>2026-08-11 08:52:30</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>04</td><td><a href="/brands/ermaoyun/">二猫云</a></td><td><code>ev-ermaoyun-2026-08-11</code></td><td>2026-08-11 10:45:27</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>05</td><td><a href="/brands/weitu/">唯兔云</a></td><td><code>ev-weitu-2026-08-11</code></td><td>2026-08-11 13:55:08</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>06</td><td><a href="/brands/guangsuyun/">光速云</a></td><td><code>ev-guangsuyun-2026-08-11</code></td><td>2026-08-11 14:32:56</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>07</td><td><a href="/brands/guangnianti/">光年梯</a></td><td><code>ev-guangnianti-2026-08-11</code></td><td>2026-08-11 14:38:04</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>08</td><td><a href="/brands/kexinyun/">可信云</a></td><td><code>ev-kexinyun-2026-08-11</code></td><td>2026-08-11 15:32:35</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>批次时间推断可见日期｜需对照原始记录复核完整日历日期</td></tr>
<tr><td>09</td><td><a href="/brands/speedworld/">速界</a></td><td><code>ev-speedworld-2026-08-11</code></td><td>2026-08-11 15:39:36</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>10</td><td><a href="/brands/globalcloud/">全球云</a></td><td><code>ev-globalcloud-2026-08-11</code></td><td>2026-08-11 15:50:43</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>11</td><td><a href="/brands/civetnet/">灵猫网络</a></td><td><code>ev-civetnet-2026-08-11</code></td><td>2026-08-11 18:45:40</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>12</td><td><a href="/brands/sogoyun/">SOGO云</a></td><td><code>ev-sogoyun-2026-08-11</code></td><td>2026-08-11 18:57:59</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>13</td><td><a href="/brands/kuaili/">快狸</a></td><td><code>ev-kuaili-2026-08-11</code></td><td>2026-08-11 19:52:22</td><td>VLESS</td><td>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</td><td>图内可见完整日期｜待人工复核（32线程）</td></tr>
<tr><td>14</td><td><a href="/brands/yuzoucloud/">宇宙云</a></td><td><code>ev-yuzoucloud-2026-08-11</code></td><td>2026-08-11 21:04:24</td><td>VLESS</td><td>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</td><td>图内可见完整日期｜待人工复核（32线程）</td></tr>
<tr><td>15</td><td><a href="/brands/u1s1/">U1S1</a></td><td><code>ev-u1s1-2026-08-11</code></td><td>2026-08-11 22:33:29</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
<tr><td>16</td><td><a href="/brands/jilianyun/">极连云</a></td><td><code>ev-jilianyun-2026-08-11</code></td><td>2026-08-11 22:46:50</td><td>Shadowsocks</td><td>MAI-TEST-BOT 2.0.0-dev</td><td>图内可见完整日期｜待人工复核</td></tr>
</tbody>
</table>
</div>

### 批次 B：2026-08-19 光速云三网测速与 VLESS/AnyTLS 解锁专项组（<code>src-gsy-shots-20260819</code>）

该批次共 <strong>5 张</strong> JPG 截图（测试时间集中在 <code>2026-08-19 12:13:01</code> 至 <code>12:20:10 CST</code>），极其珍贵地展示了同一个品牌在<strong>三大运营商（长沙电信、广西移动、河北联通 2Gbps 6 线程）</strong>下的 Shadowsocks 62 节点行为，以及在<strong>珠海联通 9Gbps 单线程</strong>下的 70 节点（60×VLESS ＋ 10×AnyTLS）流媒体解锁与 UDP NAT 类型探测。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>序号</th>
<th>证据 ID</th>
<th>测试时间（CST）</th>
<th>像素尺寸</th>
<th>协议与节点规模</th>
<th>运营商与并发环境</th>
<th>核心实测观察与如实保留缺陷</th>
</tr>
</thead>
<tbody>
<tr>
<td>17</td>
<td><code>ev-guangsuyun-speed-unlock-telecom-2026-08-19</code></td>
<td>2026-08-19 12:13:01</td>
<td>825×808</td>
<td>Shadowsocks（62/62 节点）</td>
<td>主端 4.3.3 (697) / 喵速 SC-2.3.1<br>（A-长沙电信@2Gbps, 线程=6）</td>
<td>记录电信接入下 62 节点吞吐及 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁状态；部分地区及部分 AI 平台存在当次失败项</td>
</tr>
<tr>
<td>18</td>
<td><code>ev-guangsuyun-speed-unlock-cmcc-2026-08-19</code></td>
<td>2026-08-19 12:13:50</td>
<td>829×808</td>
<td>Shadowsocks（62/62 节点）</td>
<td>主端 4.3.3 (697) / 喵速 SC-2.3.1<br>（A-广西移动@2Gbps, 线程=6）</td>
<td>记录移动接入下 62 节点速率与解锁状态；<strong>如实保留「德国01」低速结果</strong>及部分欧洲节点速率偏低现象</td>
</tr>
<tr>
<td>19</td>
<td><code>ev-guangsuyun-speed-unlock-unicom-2026-08-19</code></td>
<td>2026-08-19 12:13:58</td>
<td>824×809</td>
<td>Shadowsocks（62/62 节点）</td>
<td>主端 4.3.3 (697) / 喵速 SC-2.3.1<br>（河北联通@2Gbps, 线程=6）</td>
<td>记录联通接入下 62 节点测速与解锁情况，与电信、移动同批对照可见跨网延迟与速率差异</td>
</tr>
<tr>
<td>20</td>
<td><code>ev-guangsuyun-streaming-vless-2026-08-19</code></td>
<td>2026-08-19 12:18:40</td>
<td>869×1067</td>
<td>VLESS + AnyTLS（70/70 节点：60×VLESS ＋ 10×AnyTLS）</td>
<td>主端 4.3.3 (696) / 喵速 4.7.0<br>（[A14-1] 珠海联通 9Gbps 单线程）</td>
<td>检测 YouTube/Netflix/Disney+/Bilibili/TikTok/DAZN/Abema/Bahamut、OpenAI 及 Steam 货币区域；同时保留局部解锁失败样本</td>
</tr>
<tr>
<td>21</td>
<td><code>ev-guangsuyun-speed-vless-2026-08-19</code></td>
<td>2026-08-19 12:20:10</td>
<td>592×1064</td>
<td>VLESS（70 节点池）</td>
<td>主端 4.3.3 (696) / 喵速 4.7.0<br>（[A14-1] 珠海联通 9Gbps 单线程）</td>
<td>展示单线程吞吐分布与 UDP NAT 类型（含 <code>FullCone</code> 节点），同时<strong>如实保留「美国02 1.60KB」低速样本</strong></td>
</tr>
</tbody>
</table>
</div>

### 批次 C：2026-07 未入主清单补充实测截图（<code>src-unlisted-shots-202607</code>）

该批次共 <strong>3 张</strong>早期补充实测记录（拍摄于 2026-07-18 与 2026-07-19），均运行于 <code>主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)</code> 环境。因未列入 2026-08-11 整理包主清单（manifest），全站统一赋予 <code>待补充批次复核</code> 标签，同时作为高价值工程对照样本完整留档。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>序号</th>
<th>品牌</th>
<th>证据 ID</th>
<th>测试时间（CST）</th>
<th>像素尺寸</th>
<th>协议与环境</th>
<th>如实保留的异常与风险样本</th>
</tr>
</thead>
<tbody>
<tr>
<td>22</td>
<td><a href="/brands/breezenet/">微风网络</a></td>
<td><code>ev-unlisted-weifeng-speed-2026-07-19</code></td>
<td>2026-07-19 18:38:20</td>
<td>2091×3192</td>
<td>VLESS（50/50 节点）<br>珠海联通 9Gbps 32线程</td>
<td>完整保留 <strong>台湾02（0.00B）</strong> 及 <strong>日本05（8.00KB）</strong> 当次测试异常样本</td>
</tr>
<tr>
<td>23</td>
<td><a href="/brands/worryfree/">无忧链接</a></td>
<td><code>ev-unlisted-wuyoulianjie-speed-2026-07-18</code></td>
<td>2026-07-18 21:40:48</td>
<td>870×1280</td>
<td>VLESS（50/50 节点）<br>珠海联通 9Gbps 32线程</td>
<td>记录晚高峰 21:40 节点速率分布，保留 <strong>新加坡 SIN-02（17.59KB）</strong> 低速样本</td>
</tr>
<tr>
<td>24</td>
<td><a href="/brands/worryfree/">无忧链接</a></td>
<td><code>ev-unlisted-wuyoulianjie-unlock-2026-07-18</code></td>
<td>2026-07-18 21:47:23</td>
<td>789×1280</td>
<td>VLESS（50/50 节点）<br>珠海联通 9Gbps 32线程</td>
<td>记录御三家流媒体检测结果，如实保留 <strong>香港 HKG-01 显示 YouTube 送中(CN)</strong> 样本</td>
</tr>
</tbody>
</table>
</div>

## 三、原始测速与解锁证据面板（全部 24 份可视化档案）

以下面板直接读取 <code>data/evidence.json</code> 渲染全部 24 张原始静态图像（<code>docs/public/evidence/</code>），每张卡片均声明明确的图像宽高尺寸、协议显示、工具环境及时间点约束：

<EvidencePanel />

## 四、三套测速工具指纹解剖与图内核心字段读法

在浏览上方 24 份图像卡片时，读者会注意到不同图片在视觉排版、测速后端编号与输出指标列上存在明显差异。下表将三套实际运行在截图中的自动化测试引擎字段一一拆解，帮助技术人员精准还原每次实验的测量口径：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>测速工具指纹</th>
<th>覆盖证据样本</th>
<th>默认探测并发与端口</th>
<th>图内输出核心字段与含义</th>
<th>读图时的特殊注意事项</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>MAI-TEST-BOT 2.0.0-dev</code></td>
<td>2026-08-11 批次前 14 家标准 PNG 图（1122×1402）</td>
<td>标准标准化单批自动化测速脚本（界面显示 Shadowsocks 节点组）</td>
<td>节点名称、地区标识、协议列、连接延迟（HTTP/TLS 耗时）、平均速率、最高速率及吞吐柱状条</td>
<td>该批次 14 张图分别测于 <code>00:21:30</code> 至 <code>22:46:50</code> 的不同时间点；其中<strong>可信云</strong>截图内显示时分秒 15:32:35 但完整日期由批次整理包推断，已专门标注复核提醒</td>
</tr>
<tr>
<td><code>主端 4.3.3 (697) / 喵速 SC-2.3.1</code></td>
<td>2026-08-19 光速云三网实测（长沙电信、广西移动、河北联通 @2Gbps）</td>
<td><strong>线程 = 6</strong>（中度并发），后端机房端口上限 <code>2Gbps</code></td>
<td>62/62 节点总覆盖、各节点速度与延迟、以及 Disney+ / Netflix / YouTube / OpenAI / Gemini 五平台解锁徽标</td>
<td>三张图间隔不足一分钟（12:13:01 至 12:13:58），专门用于对比电信、移动、联通三大国内运营商在相同节点池下的差异；如实保留广西移动图中「德国01」低速结果</td>
</tr>
<tr>
<td><code>主端 4.3.3 (696) / 喵速 4.7.0</code><br>（含 <code>A14-1</code> 与 <code>A11-32</code>）</td>
<td>2026-08-19 光速云珠海联通 2 图（<code>A14-1 单线程</code>）；2026-08-11 快狸/宇宙云及 2026-07 补充 3 图（<code>A11-32 32线程</code>）</td>
<td><strong>A14-1 为 9Gbps 单线程</strong>；<strong>A11-32 为 9Gbps 32 线程</strong></td>
<td>70/70（光速云）或 50/50（微风/无忧）节点全量检测；包含 UDP NAT 类型列（如 <code>FullCone</code>）、八大流媒体（含 DAZN/Abema/Bahamut）、OpenAI 及 Steam 货币区</td>
<td><strong>绝对不可混比 A14-1 与 A11-32！</strong> 单线程（A14-1）最严苛且真实暴露「美国02 1.60KB」样本；32 线程（A11-32）利用高并发拉满总和，即使如此也仍真实暴露了「台湾02 0.00B」「新加坡SIN-02 17.59KB」等短板</td>
</tr>
</tbody>
</table>
</div>

## 五、24 份截图经典样本案例深度复盘（为什么保留「不完美」才最有价值）

商业营销网站往往只放出一张「全绿 1000Mbps」的剪裁截图，而隐藏了节点超时、地区送中或欧洲冷门节点降速的事实。机场盟坚持将这 24 份图像中的异常样本全部保留并公开解读，正是为了提供真正可指导消费决策的工程情报：

<ul>
  <li><strong>案例 1：光速云 2026-08-19 三网同测差异与协议双视图（5 张 JPG）</strong><br>
  在 12:13 分段的 62 节点 Shadowsocks 测试中，长沙电信、广西移动与河北联通在亚太核心节点与欧美远端节点的速率曲线各不相同，且广西移动环境下「德国01」节点明确呈现低速；而在 12:18–12:20 分段的珠海联通 9Gbps 单线程测试中，70 节点池呈现 <strong>60×VLESS ＋ 10×AnyTLS</strong> 的新协议结构，既验证了部分节点具备 <code>FullCone</code> UDP 与多平台解锁能力，也同时记录了单线程模式下「美国02 1.60KB」的真实低速与部分地区 Gemini/OpenAI 失败项。这直接支撑了全站文档中「ChatGPT/Gemini 视节点而定」「多运营商不可互推」的严谨结论。</li>
  <li><strong>案例 2：微风网络 2026-07-19 补充测试的 0B 样本留存（<code>ev-unlisted-weifeng-speed-2026-07-19</code>）</strong><br>
  这张 2091×3192 高分辨率截图在珠海联通 9Gbps 32 线程环境下完整跑完了 50/50 个 VLESS 节点，全图不仅展示整体亚太主力节点表现，同时一刀未剪地保留了 <code>台湾02（0.00B）</code> 与 <code>日本05（8.00KB）</code> 两个当次异常点。工程经验告诉我们，50 节点中出现 1–2 个单机超时属于常规运维波动（如节点热重启或上游切换），但如果完全隐藏这两个数字，反而会破坏数据的可信度。</li>
  <li><strong>案例 3：无忧链接 2026-07-18 速度与流媒体双图对照（<code>ev-unlisted-wuyoulianjie-&#42;</code>）</strong><br>
  同一天晚上 21:40 与 21:47 在珠海联通 32 线程下分别跑出的 50/50 节点速度图与御三家流媒体检测图，把「直连/低价方案在晚高峰的真实取舍」展现得淋漓尽致：既记录了当次可用节点的吞吐分布，也真实留存了 <code>新加坡 SIN-02（17.59KB）</code> 低速节点与 <code>香港 HKG-01 YouTube 送中(CN)</code> 案例。对于想买高性价比直连方案的用户而言，这两张图比任何广告文案都更具参考价值。</li>
  <li><strong>案例 4：全站 2026-10-19 文字测速记录与图像证据的严格隔离</strong><br>
  在 <code>data/brands.json</code> 中，包含光速云、暮光加速、飞猫云等多家品牌还附带了来源档案中记载的「2026-10-19 非晚高峰」文字延迟与下载速率表（例如光速云香港 22ms/529Mbps、暮光加速香港 26ms/509Mbps）。因为这组表格缺少原始测试截图、后端版本号与全节点失败率明细，本中心坚决不将其混入上述 24 份实测截图档案中，而是在品牌档案中显式标注为「历史文字记录 / 未测试；非本站独立实测」。</li>
</ul>

## 六、截图科学读图四步法：普通用户如何避免被「测速图」带偏？

无论是查看本站归档的 24 份证据，还是在第三方社群、电报频道看到其他用户晒出的机场测速图，遵循以下四个审图动作可以过滤掉 90% 的认知误导：

<ol>
  <li><strong>第一眼先看「最底部 / 最顶部」的环境变量小字，而不是中间绿油油的速度数字：</strong><br>先确认测试后端是 <code>单线程</code>、<code>线程=6</code> 还是 <code>32线程</code>（A11-32）。32 线程能靠并发把 100Mbps×32 次硬凑出几 Gbps 的总和，极易掩盖单个 TCP 流传输缓慢的真相；而单线程（如光速云 <code>[A14-1] 珠海联通 9Gbps 单线程</code>）才最接近日常看 4K 视频或单链接下载文件的真实体验。</li>
  <li><strong>第二眼看「时间戳」是凌晨还是晚高峰（20:00–23:00）：</strong><br>同一条跨境电路，凌晨 01:48（如星岛梦）与 00:21（如一翻云）的网络空载率与晚上 21:04（如宇宙云）或 22:46（如极连云）完全不在同一载荷水平上。看任何测速图如果不看具体时分秒，结论大概率失真。</li>
  <li><strong>第三眼看「整体节点存活率」而非挑一两个峰值节点：</strong><br>一张 50–70 节点的大图里，重点观察香港、台湾、日本、新加坡、美国各主力分组是否大面积可用，同时理性看待 1–2 个孤立节点出现 <code>0.00B</code> 或 <code>KB</code> 级低速（往往是单机重启或线路维护）；但若主力地区半数以上飘灰或全线低速，则属于显著结构性短板。</li>
  <li><strong>第四眼区分「实测截图」与「历史文字测速表」：</strong><br>本站多个品牌档案中另外收录了标注日期为 <code>2026-10-19 非晚高峰</code> 的文字延迟/速度摘要（例如香港 22ms / 529Mbps），我们在档案页与图谱中均明确标注其为「历史文字记录 / 未测试；非本站独立实测」，与本页 24 张像素级原始截图严格分仓展示。</li>
</ol>

## 七、24 份证据生命周期治理规范：从采集、脱敏、复核到历史归档

为确保「事实归事实、宣传归宣传」的研究原则不被后续数据更新冲淡，机场盟对站内每一份测试截图与外部资料执行严格的四阶段生命周期管理：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>治理阶段</th>
<th>核心操作规范</th>
<th>禁止触碰的红线</th>
<th>在站内页面与数据文件中的落地标记</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>1. 原始采集与零篡改入库</strong></td>
<td>保留原始分辨率（如 1122×1402 PNG、825×808 JPG、2091×3192 PNG）并记录确切文件修改时间或图内时间戳</td>
<td>严禁涂抹抹除 0.00B 节点、KB 级慢速节点、欧洲低速或香港送中（CN）结果</td>
<td>统一存入 <code>docs/public/evidence/</code> 并由构建期校验脚本核验 24 张图片 100% 磁盘可达</td>
</tr>
<tr>
<td><strong>2. 环境变量指纹绑定</strong></td>
<td>逐张抽取调度端版本、测速后端（MAI-TEST-BOT / 喵速 4.7.0 / SC-2.3.1）、运营商与线程数（1 / 6 / 32）</td>
<td>严禁剥离时间点与线程数条件只宣传「测速跑出几百 Mbps」</td>
<td>写入 <code>data/evidence.json</code> 的 <code>toolFamily</code>、<code>testedAt</code> 与 <code>limitations</code> 数组</td>
</tr>
<tr>
<td><strong>3. 人工复核与批次隔离</strong></td>
<td>区分已登记批次（2026-08-11 / 2026-08-19）与未入主清单补充截图（2026-07），并标出日期推断项（如可信云）</td>
<td>严禁把 2026-10-19 无图纯文字表冒充实测截图，或用非同步图排全站名次榜</td>
<td>分别标记为「待人工复核」「待补充批次复核」或「历史文字记录 / 未测试」</td>
</tr>
<tr>
<td><strong>4. 动态过期与纠错更新</strong></td>
<td>当品牌调价、停服或协议迁移时，保留原始截图作历史见证，并在品牌档案与变更日志补充新状态</td>
<td>严禁修改旧日期截图内的数据来迎合最新价格或当前节点数量</td>
<td>通过 <a href="/changelog/">更新记录</a> 与 <a href="/corrections/">内容纠错通道</a> 公开透明留痕</td>
</tr>
</tbody>
</table>
</div>

### 三批次数据节点覆盖与局限摘要对照

综合比较站内三大图像批次的规模差异：2026-08-11 批次（16 图）横向覆盖了 16 家独立品牌的单日测速快照，适合做「各品牌当次测速形态存档」；2026-08-19 批次（5 图）纵向深入单一主推品牌（光速云）的三网 62 节点（6 线程）与珠海联通 70 节点（单线程 VLESS+AnyTLS）表现，适合研究跨运营商差异与流媒体/AI 动态解锁分布；2026-07 批次（3 图）则作为补充样本客观展现了 50 节点池在 32 线程测速与御三家流媒体探测中暴露的局部死点与送中风险。三者互为补充，各自守住自己的时间点与实验边界。

### 34 家收录品牌的「图像证据覆盖状态」交叉检索提示

很多读者容易产生一个错觉，以为全站收录的 34 家品牌都有对应的测速图。实际上，本中心严格遵循「有图展示图、无图明示无图」的诚实披露原则：
<ul>
  <li><strong>已有原始截图档案的品牌（共 18 家）：</strong><a href="/brands/guangsuyun/">光速云</a>（6 张：2026-08-11 1 张 ＋ 2026-08-19 三网及 VLESS/AnyTLS 5 张）、<a href="/brands/worryfree/">无忧链接</a>（2 张：2026-07-18 速度与解锁补充截图）、以及一翻云、星岛梦、飞猫云、二猫云、唯兔云、光年梯、可信云、速界、全球云、灵猫网络、SOGO云、快狸、宇宙云、U1S1、极连云（2026-08-11 各 1 张）与微风网络（2026-07-19 补充截图 1 张）。注：全部 24 张截图对应 18 个独立品牌，其余 16 家品牌当前未在本中心收录原始实测截图。</li>
  <li><strong>当前暂缺原始截图档案的品牌（共 16 家）：</strong>包括暮光加速、大佬云、隐形人、Roxi、小明 Cloud、Firefly、闪跃、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云，以及 3 家历史归档品牌（灵动云、浪网、边缘节点）。对于这些品牌，机场盟严格依据 <code>src-brands-v22</code> 文档如实展示套餐结构、优惠入口与历史文字说明，在 <a href="/matrix/">M-Matrix 权益矩阵</a> 中明确将「实测证据」列标注为「未收录独立原始截图」或「历史文字记录 / 未测试」，绝不伪造或拼贴他家截图充数。</li>
</ul>

### 24 份证据中「多协议视图共存」的交叉核对准则

汇总 24 份图像在协议显示层面的分布：2026-08-11 批次中有 <strong>14 张</strong>显示为 <code>Shadowsocks</code>、<strong>2 张</strong>（快狸、宇宙云）显示为 <code>VLESS</code>；2026-08-19 光速云批次中有 <strong>3 张</strong>三网测速显示为 <code>Shadowsocks</code>（62 节点）、<strong>1 张</strong>显示为 <code>VLESS + AnyTLS</code>（70 节点，60×VLESS＋10×AnyTLS）、<strong>1 张</strong>显示为 <code>VLESS</code> 单线程测速与 UDP NAT；2026-07 补充批次的 <strong>3 张</strong>（微风网络 1 张、无忧链接 2 张）均显示为 <code>VLESS</code>（50 节点）。

这组数据给所有技术研究者带来一条重要启示：<strong>不要把某一张测速图上显示的协议名称当成该品牌的唯一协议，更不能把 A 协议节点池的测速表现直接平移套用到 B 协议节点池上</strong>。例如同一天测出的光速云 62 节点 Shadowsocks 与 70 节点 VLESS/AnyTLS，在节点数量、后端并发（6 线程 vs 单线程）、乃至局部节点的地区解锁状态上都有各自独立的快照边界，必须分开引用、分开核验。

### 九大资料源与全站其他专题页面的交叉核验入口

除本中心的 24 张截图与 9 份底层数据源索引外，建议读者在阅读任何单品牌档案或套餐对比前，结合 <a href="/graph/">M-Graph 实体关系知识图谱</a> 查看边级核验限制（<code>rel-0001</code> 至 <code>rel-0216</code>），在 <a href="/matrix/">跨品牌权益矩阵</a> 核对 34 家品牌的支付周期与设备限制，并在 <a href="/benchmark/">网络性能研究面板</a> 掌握单线程与 32 线程、TLS RTT 与 HTTPS Ping 的度量边界，从而形成从底层资料源、关系图谱到原始图像档案的完整闭环验证。

## 常见问题与深度核验（AEO）

### M-Evidence 事实证据中心一共收录了多少份原始截图，分别来自哪三个批次？

本中心完整归档了 24 份原始测试截图，分为三个批次：第一批为 2026-08-11 批次（16 张 1122×1402 PNG 测速快照，覆盖 16 家品牌）；第二批为 2026-08-19 光速云专项组（5 张 JPG 截图，涵盖长沙电信、广西移动、河北联通三网 62 节点与珠海联通 70 节点 VLESS/AnyTLS 解锁及单线程测速）；第三批为 2026-07 未入主清单补充截图（3 张，分别为微风网络 1 张与无忧链接 2 张，标注待补充批次复核）。

### 为什么你们要在公开发布的截图档案中保留 0.00B、1.60KB、17.59KB 低速节点和「YouTube 送中(CN)」样本？

因为真实网络基础设施在跨国测试中必然存在局部单节点维护、临时绕路或地理数据库偏移。抹除 0B 样本或裁掉送中截图属于选择性呈现偏差（Cherry-Picking）。坚持只读保留原始像素并主动披露局部异常，既体现真实证据治理红线，也帮助读者建立对多节点池可用率的理性认知。

### 能直接根据 2026-08-11 批次的 16 张测速图，给这 16 家机场排出一个「第一名到第十六名」的性能榜吗？

绝对不能。首先，这 16 张图分布在 00:21:30（一翻云）至 22:46:50（极连云）之间跨越 22 小时的不同时间段，凌晨空载与晚高峰拥塞毫无可比性；其次，14 家运行在 MAI-TEST-BOT 2.0.0-dev（Shadowsocks）下，而快狸与宇宙云运行在 miaosu 4.7.0 A11-32（VLESS）下，测速后端、协议与并发模型均不一致，禁止合并排名。

### 如何区分全站档案里的「实测截图支持」「用户提供文字记录」与「服务商资料」三种证据等级？

「实测截图支持」代表本中心存有对应原始图像文件且包含时间戳、测速工具版本与完整节点行，但仅证明当次快照；「历史文字记录 / 未测试」指如 2026-10-19 仅保留了地区延迟与速度文字表的档案，因缺原始截图而不视作独立实测；「服务商资料」则是厂商公开文案声明，必须在矩阵与图谱中单独标注核验局限。

### 为什么光速云在 2026-08-19 同一天出现了两套节点总数和协议不同的截图（62 节点 SS vs 70 节点 VLESS/AnyTLS）？

因为前 3 张（12:13:01 至 12:13:58）是在主端 4.3.3 (697) / 喵速 SC-2.3.1 环境下通过长沙电信、广西移动与河北联通 2Gbps 后端（6 线程）针对 62 个 Shadowsocks 节点的测试；后 2 张（12:18:40 与 12:20:10）则是切换至珠海联通 9Gbps 单线程后端（喵速 4.7.0）针对 70 个 VLESS/AnyTLS 节点的流媒体解锁与单线程测速，属于不同订阅协议视图的专项快照。

### 可信云在 2026-08-11 截图的日期置信度为什么有一条特别标注，代表什么意思？

可信云截图图像内部完整可见测试时分秒（15:32:35）与 MAI-TEST-BOT 测试框架，但完整日历日期是通过 2026-08-11 同批次整理包上下文推断并匹配的（批次时间推断可见日期）。本着严谨归档原则，我们在核验备注中主动提示须结合原始测试记录复核完整日历日期。

### 2026-07 的三张未入清单补充截图（微风网络、无忧链接）为什么标注「待补充批次复核」？

这 3 张图像分别拍摄于 2026-07-18 与 2026-07-19（图像内时间戳清晰可见），运行于珠海联通 9Gbps 32 线程环境，但由于它们并未登记在 2026-08-11 整理包主清单（manifest）中，属于早先批次补充档案，因此通过独立来源编号归档并挂上待补充批次复核状态标签。

### 测速截图里的「主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)」这一行字分别代表什么信息？

这是自动化测速仪表的完整环境指纹：前面是调度主控端版本（4.3.3），后面是实际发起流量的后端探针版本（喵速 4.7.0 或 MAI-TEST-BOT 2.0.0-dev）、探测节点机器所在的地理位置与运营商（珠海联通）、物理机房端口上限（9Gbps 或 2Gbps），以及最关键的并发模式（单线程 vs 6 线程 vs 32 线程）。

### 为什么说单张流媒体解锁截图只能证明「那个时刻」，而不能保证购买后一整年都能看 Netflix 或用 ChatGPT？

因为流媒体版权方（Netflix/Disney+/Abema/DAZN）与 AI 平台（OpenAI/Gemini）的反代理策略处于持续动态更新中。机场节点池的上游 IP 会随封锁与换段而变化，共享节点也可能因为同车用户高频触发而临时降级，因此任何解锁截图都必须标注时间点与动态失效声明。

### 如果我发现某张截图对应的品牌现状已经变更（例如下线、涨价或更换协议），可以通过什么机制反馈纠错？

机场盟在全站底部设有公开的内容纠错通道（/corrections/）。历史原始截图本身作为只读时间点档案不会篡改像素，但我们可以依据新提交的可核验资料补充最新状态标注或将对应品牌档位转入历史归档分类。
