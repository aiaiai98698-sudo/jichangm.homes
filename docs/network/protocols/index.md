---
title: "代理协议详解｜VLESS/Reality、Trojan、Shadowsocks、Hysteria 2与AnyTLS"
description: "深度拆解 VLESS/Reality、Trojan、Shadowsocks、VMess、Hysteria 2 与 AnyTLS 六大代理协议的加密模型、传输层机制与抗审查能力，结合 34 家品牌与 28 款客户端资料论证为何协议同名不等于订阅兼容。"
h1: "主流代理协议技术详解与客户端订阅兼容边界"
shortTitle: "协议技术详解"
schemaType: "TechArticle"
categoryBadge: "协议百科"
handcrafted: true
wordCount: 10781
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "机场和客户端都写了支持 VLESS，为什么把订阅导入客户端后依然可能报错或无法使用？"
    a: "因为「协议名称一致」只是五维兼容方程中的一个变量。真正决定能否导入并连通的还包括：底层传输方式（TCP/WS/gRPC/HTTPUpgrade）、安全层扩展（TLS/XTLS-Vision/REALITY）、内核版本号是否跟上新特性（如 AnyTLS 或 Reality shortId）、机场后台下发的订阅序列化格式（Clash YAML / sing-box JSON / URI），以及该套餐是否开放第三方订阅权限。"
  - q: "VLESS 协议没有内置数据加密，这是否意味着使用 VLESS 传输数据不安全？"
    a: "不是。VLESS 的设计哲学是去掉类似 VMess 的重复应用层加密开销（零冗余加密头），将机密性与完整性彻底交给外层的 TLS 1.3、XTLS 或 REALITY 协议保证，从而消除「TLS-in-TLS」双重加密导致的 CPU 损耗与特征指纹。在 IEPL/IPLC 专线内网场景下，服务商有时会直接使用承载于专线内的精简封装，此时安全性依赖内网通道隔离与外层传输配置。"
  - q: "REALITY 相比传统 TLS 代理最大的工程突破是什么，配置上有什么强依赖？"
    a: "传统 TLS 代理需要节点服务器持有真实域名与合规证书，如果被主动探测可能暴露自签或异常网站指纹；REALITY 允许服务器在握手失败或遇非法探测时，直接「借用」知名大站（如苹果、微软或大型 CDN 站点）的真实 TLS 证书与指纹进行无差别回落响应。但客户端必须内置支持 uTLS 指纹伪造的较新版本 Xray-core、Mihomo 或 sing-box，否则无法完成密钥协商。"
  - q: "为什么在 2026-08-11 批次的 16 份测速图中，14 家品牌在测速机器人界面显示为 Shadowsocks，而品牌文字档案里却大量写着 VLESS？"
    a: "这体现了底层多协议共存与测速工具下发口径的差异。许多机场在 Clash YAML 订阅模板或早期自动化测速端（如 MAI-TEST-BOT 2.0.0-dev）对接的测试节点池主要采用兼容性极广的 Shadowsocks 节点组，而新架构或 VLESS 专项订阅（如 2026-08-19 光速云 70 节点与快狸、宇宙云 A11-32 测速）则运行在支持 VLESS/AnyTLS 的新内核测速端上。切勿把单个测速界面显示的协议当作该品牌唯一的全部节点协议。"
  - q: "AnyTLS 是什么协议？在机场盟哪份证据中出现过，哪些客户端才能正常使用？"
    a: "AnyTLS 是一种专门用于缓解 TLS-in-TLS 特征识别并优化空闲连接池复用效率的现代代理传输协议，在本站收录的光速云 2026-08-19 珠海联通 9Gbps 解锁快照（70/70 节点中含 60 个 VLESS 与 10 个 AnyTLS）中已有真实记录。由于出现时间较晚，只有更新至较新版本的 Mihomo（Clash.Meta）内核或 sing-box（1.12+）内核的客户端（如新版 Clash Verge Rev、FlClash、Hiddify、Karing）才能正常解析，老旧客户端会直接跳过或报错。"
  - q: "Hysteria 2 基于 QUIC/UDP 传输，为什么在弱网丢包环境下速度极快，但在校园网或公司内网却可能完全连不上？"
    a: "Hysteria 2 放弃了传统 TCP 拥塞退避算法，改用基于 UDP 的 QUIC 与 Brutal 激进发包率控制，能在 10% 至 20% 丢包率的公网直连环境下强行维持高单线程吞吐（例如一翻云资料提及该协议）。然而国内部分运营商在晚高峰会对持续大流量 UDP 实施严格 QoS 限速或阻断，且大量高校校园网与企业防火墙默认屏蔽非 443 端口的大量 UDP 数据包。"
  - q: "Trojan 协议（例如唯兔云、闪跃、全球云资料记载）在 2026 年是否已经过时？"
    a: "没有过时，但定位已发生变化。Trojan 通过 56 字节密钥哈希验证并将自身伪装成标准 HTTPS Web 服务（非法访问自动回落至伪装 Nginx 网页），在合规端口 443 上具备极高稳健性且几乎所有现代及经典代理客户端都原生支持。不过在纯高并发多路复用及抗 TLS-in-TLS 嵌套特征方面，新兴生态已逐步向 VLESS Reality 与 AnyTLS 演进。"
  - q: "Shadowsocks 和 Shadowsocks-2022（SS-2022）有什么区别，旧客户端还能连接吗？"
    a: "传统 Shadowsocks AEAD（如 aes-128-gcm、chacha20-ietf-poly1305）在极端审查下存在防重放窗口与首包熵值特征短板；SS-2022 引入了基于 Blake3 的预共享密钥派生与强时间戳防重放校验。由于加密框架完全重构，老旧的原生 Shadowsocks 独立客户端与多年未升级的 Clash 原版客户端无法连接 SS-2022 节点，必须使用 Mihomo、sing-box 或新版 Xray-core。"
  - q: "为什么同一家机场，购买「一次性套餐」能导入 Clash YAML 订阅，而「普通月付」或某些品牌却只能用官方专属客户端？"
    a: "订阅开放策略属于服务商的商业与风控权限控制，而非技术协议限制。例如全站资料记载快狸的第三方 Clash 订阅仅限一次性套餐，而飞猫云、大佬云、极连云、速界、光年梯等在资料中明确以自研专属客户端为主，通过客户端内嵌接口下发动态路由配置而不暴露标准 YAML 链接。"
  - q: "如果想要在 Windows、macOS、iPhone 与 OpenWrt 软路由之间无缝通用一套订阅，应该选择哪种协议与客户端组合？"
    a: "在确认机场套餐明确开放第三方 Clash YAML 或 sing-box JSON 订阅的前提下，最稳健的跨平台策略是：服务端提供 VLESS（或 Trojan / AEAD SS）主流节点，桌面端使用内置 Mihomo 内核的 Clash Verge Rev / FlClash 或多内核的 Karing，iOS 端使用 Shadowrocket / Stash / Karing，软路由使用 OpenClash（Mihomo）或 PassWall2（sing-box/Xray）。"
---

# 主流代理协议技术详解与客户端订阅兼容边界

<strong>核心结论（Answer-First）：</strong> 代理协议（VLESS、Trojan、Shadowsocks、VMess、Hysteria 2、AnyTLS）处于网络技术栈的应用封装与传输控制层。根据机场盟对 <code>data/brands.json</code> 全站 <strong>34 家品牌档案</strong>的统计，在已披露协议的品牌中，<strong>VLESS 出现 22 次</strong>（稳居第一），<strong>Trojan 出现 4 次</strong>（唯兔云、闪跃、全球云及历史档案灵动云），<strong>Shadowsocks 资料标注 2 次</strong>（一翻云、全球云，但在 2026-08-11 与 2026-08-19 实测快照中共有 17 张截图实际展示运行于 Shadowsocks 节点池），<strong>Hysteria 2 出现 1 次</strong>（一翻云），<strong>AnyTLS 出现 1 次</strong>（光速云 2026-08-19 VLESS/AnyTLS 混跑快照）。然而在工程实践中，<strong>「品牌支持某协议」＋「客户端内核支持某协议」绝对不能直接推导出「订阅已验证兼容」</strong>——两者之间还隔着<strong>传输层参数、TLS 指纹规范、订阅序列化格式（YAML/JSON/URI）、内核发行版代数与品牌套餐权限边界</strong>五道技术关卡。

<SvgCharts />

## 一、六大主流代理协议底层工程解剖与演化脉络

每一代代理协议的诞生，都是「加解密 CPU 开销、传输延迟、防火墙特征对抗、以及客户端生态通用性」四者之间重新权衡的结果。下表从密码学认证、传输载体、嵌套加密特征及抗丢包机制五个工程维度，对比当前机场生态中的全部六类协议实体：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>协议名称</th>
<th>底层传输与载体</th>
<th>身份鉴权与加密机制</th>
<th>核心工程优势</th>
<th>主要技术短板与兼容性陷阱</th>
<th>本站收录关联品牌与证据样本</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>VLESS</strong><br>（含 XTLS Vision / REALITY）</td>
<td>TCP / WebSocket / gRPC / HTTPUpgrade / mKCP</td>
<td>32 字节 UUID 轻量无状态认证；自身不重复加密负载，依赖外层 TLS 1.3 或 REALITY 加密</td>
<td>去掉冗余应用层加解密，CPU 负载低；配合 Vision 与 REALITY 可精准消除 TLS-in-TLS 特征与证书暴露风险</td>
<td>子变体与传输组合繁多；若服务端启用 REALITY 或 Vision，而客户端内置内核过旧（如原版 Clash 或停更客户端），会直接报错或无法解析节点</td>
<td><strong>22 家品牌资料提及</strong>（含光速云、微风网络、大佬云、极连云、速界、光年梯、快狸、二猫云、小明 Cloud、一翻云等），并在 5 张实测截图直接回显</td>
</tr>
<tr>
<td><strong>Trojan</strong></td>
<td>纯 TCP ＋ 标准 TLS 1.3</td>
<td>将密码经 SHA224 哈希为 56 字节十六进制串写入首包；外层与正常 HTTPS 网站完全同构</td>
<td>服务端配伪装 Web 回落站点，可抵御主动 HTTP/HTTPS 探测；几乎所有代际的主流客户端均可无痛导入</td>
<td>仅面向 TCP 生态，在高丢包公网直连环境下仍受制于传统 TCP 拥塞退避；多路复用（mux）场景下处理嵌套 TLS 需依赖特定内核优化</td>
<td><strong>4 家品牌资料提及</strong>（唯兔云、闪跃、全球云，及历史档案灵动云）</td>
</tr>
<tr>
<td><strong>Shadowsocks</strong><br>（AEAD / SS-2022）</td>
<td>TCP ＋ UDP 并行承载</td>
<td>对称 AEAD 加密（<code>aes-128-gcm</code>、<code>chacha20-ietf-poly1305</code>）或 SS-2022（Blake3 密钥派生＋时间戳防重放）</td>
<td>协议头极短（零 TLS 握手额外 RTT），在 IEPL/IPLC 等安全封闭专线隧道内部署时效率极高，吞吐损耗最小</td>
<td>裸跑在公网直连极易因高熵无特征字节流触发阻断（故几乎必须搭配中转/专线或外层插件）；SS-2022 不兼容老旧传统客户端</td>
<td>一翻云、全球云文字档案提及；同时在 <strong>2026-08-11（14 图）与 2026-08-19 光速云三网图（3 图）</strong>中作为主力实测节点呈现</td>
</tr>
<tr>
<td><strong>VMess</strong></td>
<td>TCP / WS / gRPC / HTTP/2</td>
<td>UUID ＋ 基于时间戳动态衍生密钥；现代版本强制 AEAD（<code>alterId=0</code>）</td>
<td>V2Ray 生态早期最成熟的商业化协议，计费与用户管理接口完善</td>
<td>传统版本曾要求系统时间误差严格小于 90 秒（否则直接鉴权失败）；与 VLESS 相比协议头更重、性能略逊，2025–2026 年主流机场大多已迁移至 VLESS/Trojan</td>
<td>作为 <code>data/entities.json</code> 核心协议实体保留，主要用于兼容老旧存量客户端及历史节点</td>
</tr>
<tr>
<td><strong>Hysteria 2</strong></td>
<td>基于 UDP 的魔改 <strong>QUIC</strong></td>
<td>伪装 HTTP/3 服务器（Masquerading）＋ 自定义密码鉴权 ＋ 可选 Salamander 混淆；内建 <strong>Brutal</strong> 拥塞控制</td>
<td>不依赖保守丢包降速逻辑，按用户申报上行/下行带宽强制发包补偿丢包，在高延迟、高丢包的跨洋直连链路上单线程速度远超 TCP</td>
<td>高度依赖运营商 UDP 通畅度；部分省份晚高峰、高校校园网或企业出口路由器会限制持续 UDP 吞吐，导致速度暴跌甚至断连</td>
<td><strong>一翻云</strong>品牌档案明确记载采用（配合 IEPL 与 VLESS-Reality 形成互补）</td>
</tr>
<tr>
<td><strong>AnyTLS</strong></td>
<td>TCP ＋ 现代 TLS 填充与连接池控制</td>
<td>基于 TLS 的自定义轻量会话认证＋动态 Padding 长度混淆与空闲会话池保活</td>
<td>专门应对「套娃 TLS-in-TLS」的字节长度/包序列统计特征，并减少新建连接首包握手延迟</td>
<td>属于较新一代传输协议，截至 2026 年仅在较新版本的 <strong>Mihomo</strong> 与 <strong>sing-box（1.12+）</strong> 生态中被正式吸纳，旧客户端普遍不识别</td>
<td><strong>光速云</strong> 2026-08-19 珠海联通 9Gbps 实测快照（70/70 节点中含 <strong>60×VLESS ＋ 10×AnyTLS</strong>）直接验证存在</td>
</tr>
</tbody>
</table>
</div>

### 深度透视：为何同一家机场会同时混用 Shadowsocks、VLESS 与 AnyTLS？

在阅读 <a href="/evidence/">M-Evidence 事实证据中心</a> 的 24 份截图时，细心的研究者往往会发现一个耐人寻味的现象：光速云在品牌文字资料中主推 <strong>VLESS</strong>，在 2026-08-11 批次的 <code>MAI-TEST-BOT</code> 快照与 2026-08-19 长沙电信/广西移动/河北联通 62 节点快照中显示 <strong>Shadowsocks</strong>，而在同一天（2026-08-19）的珠海联通 9Gbps 快照中则显示 <strong>60×VLESS ＋ 10×AnyTLS（共 70 节点）</strong>。

这并不是数据矛盾，而是真实商用机场在生产环境中的<strong>「多订阅下发与协议分层策略」</strong>：
<ul>
  <li><strong>入口兼容层保留 Shadowsocks：</strong>对于依赖传统 Clash 极简客户端、部分老旧路由插件或对专线内部低开销有需求的用户群，机场往往保留一套全兼容的 Shadowsocks AEAD 节点池（依托前端 IEPL 专线提供传输抗阻断保护，无需再套一层繁重的 TLS）。</li>
  <li><strong>主力通用层部署 VLESS / Trojan：</strong>兼顾现代 Xray-core、Mihomo 与 sing-box 生态，方便统一在第三方客户端中控制路由分流与落地验证。</li>
  <li><strong>前沿抗特征层试点 AnyTLS / Hysteria 2：</strong>在特定地区（如光速云的 10 个 AnyTLS 节点或一翻云的 Hysteria 2 节点）引入新协议作为抗波动备份或前沿特性补充，避免全部节点暴露在单一协议特征下。</li>
</ul>

## 二、为什么「协议名称相同」≠「客户端订阅已验证兼容」？五维兼容方程拆解

很多新手用户买完机场后会产生困惑：「你的网站图谱里明明写着 A 机场使用 VLESS，也写着 B 客户端内核支持 VLESS，为什么我把 A 的订阅地址贴进 B 客户端时，要么提示订阅解析失败、要么导入后节点列表是空的、要么连上之后根本没有网？」

原因在于：<strong>协议名称只是完整连通性链条五维方程中的第一个变量</strong>。一个节点想要在用户的终端软件上成功导入并跑通，必须同时满足以下全部五个条件：

<div class="mosaic-panel" style="margin: 16px 0; border-left: 3px solid var(--mosaic-amber);">
<strong>客户端真实兼容五维条件：</strong><br>
<code>真兼容 = (1) 套餐开放第三方订阅权限 ∧ (2) 订阅序列化格式匹配 ∧ (3) 底层内核代数支持子协议 ∧ (4) 传输层/TLS 指纹参数合法 ∧ (5) 系统架构与运行权限就绪</code>
</div>

### 条件 1：套餐与品牌的第三方订阅开放策略（商业边界）

并非所有机场都允许用户复制一段标准链接导入任意软件。根据 <a href="/matrix/clients/">跨品牌客户端兼容矩阵</a> 核验的事实：
<ul>
  <li><strong>仅限自研客户端：</strong>例如资料记载飞猫云不默认兼容 Clash，大佬云、极连云、速界、光年梯、闪电鼠、云界线、榴莲云、神行加速、环球梯等品牌档案均以自研专属客户端为主，官方未开放标准第三方 YAML/JSON 订阅导出。</li>
  <li><strong>按套餐周期限制第三方订阅：</strong>在 <code>data/entity-relations.json</code> 的 <code>rel-0066</code> 边中明确记录，快狸的 Clash YAML 第三方订阅<strong>仅限一次性套餐</strong>开放；如果只看品牌名称或协议名称（VLESS）而忽略这一适用条件，买了月付档的用户依然无法直接导入 Clash。</li>
</ul>

### 条件 2：订阅序列化格式与 User-Agent 识别（格式边界）

机场后台并不是把协议直接丢给客户端，而是通过订阅接口（Subscription Endpoint）根据请求头的 <code>User-Agent</code> 动态渲染出不同格式的文本文件：
<ul>
  <li><strong>Clash YAML 格式：</strong>专供 Mihomo / Clash 系软件（Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party、Stash、OpenClash）读取，包含 <code>proxies:</code>、<code>proxy-groups:</code> 与 <code>rules:</code> 结构。</li>
  <li><strong>sing-box JSON 格式：</strong>专供 Hiddify、Karing、sing-box 原生端及 PassWall2/HomeProxy 使用，采用强类型 JSON 对象（<code>outbounds</code> / <code>route</code> / <code>dns</code>）。</li>
  <li><strong>Base64 通用 URI 格式：</strong>将每行一条的 <code>vless://...</code>、<code>trojan://...</code>、<code>ss://...</code> 编码后下发给 v2rayN、v2rayNG 或 Shadowrocket。</li>
</ul>
<strong>高发失败场景：</strong>如果机场后端的订阅转换模块没有针对新近出现的客户端识别其 <code>User-Agent</code>，或者只输出了旧版 Clash（non-Meta）不认识 <code>vless</code> 与 <code>anytls</code> 字段的 YAML 模板，即使客户端本身内置了最新的 Mihomo 内核，导入时也会因为服务器没下发对应节点或语法校验不通过而显示空白节点。

### 条件 3：GUI 版本 vs 内置内核（Core）版本代差

以 Android 与 macOS/iOS 生态为例，前端界面软件与核心转发库往往由不同团队维护。许多用户在网上下载了 2023 年打包的「XX 客户端绿色版」，虽然界面上写着支持 VLESS，但内置的 Xray-core 或 Mihomo 内核停留在两年之前，既不认识 VLESS 中的 <code>flow: xtls-rprx-vision</code> 和 <code>reality-opts</code>，更无法解析 2025–2026 年才普及的 <code>type: anytls</code> 节点。这就是为什么排查兼容性时，必须打开软件「内核版本（Core Version）」界面确认具体编译日期，而不能只看软件名字。

### 条件 4：传输层与伪装指纹参数（Transport &amp; uTLS）

以使用最广的 VLESS 为例，服务端至少可以组合出十余种传输变体：<code>VLESS+TCP+TLS</code>、<code>VLESS+TCP+Reality</code>、<code>VLESS+WS+TLS</code>、<code>VLESS+gRPC+TLS</code>、<code>VLESS+HTTPUpgrade</code>、<code>VLESS+XHTTP</code>。如果机场下发的 URI 或 YAML 中指定了 <code>client-fingerprint: chrome</code>（uTLS 指纹）或特殊的 <code>alpn</code> / <code>spiderX</code> 参数，而某个精简版移动端 App 未编译对应指纹库，就会在 TLS 握手第一毫秒直接断开连接，表现为节点延迟显示超时（Timeout）。

### 条件 5：客户端所在平台的权限与架构限制

在 <a href="/clients/ios/">iOS/iPadOS</a> 生态中，Shadowrocket、Stash、Quantumult X 与 Surge 均需通过非中国大陆区 Apple ID 付费购买（且不同软件对 Hysteria 2 与 AnyTLS 的更新节奏不同）；在 <a href="/clients/openwrt/">OpenWrt 软路由</a> 环境中，路由器 Flash 空间（例如仅 16MB/32MB 的老旧硬路由）可能根本装不下同时包含 Mihomo 与 sing-box 二进制文件的固件包，导致协议层面支持却无法在设备上部署。

## 三、三大主流内核 × 六大协议 × 28 款客户端适配对照矩阵

基于 <code>data/clients.json</code> 与 <code>data/entity-relations.json</code> 中的 <code>客户端采用内核</code> 与 <code>内核支持协议</code> 有源关系，以下汇总三大底层引擎在主流客户端中的协议支持与配置规范边界：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>底层转发内核</th>
<th>代表关联客户端（源自 28 份档案）</th>
<th>原生协议覆盖范围</th>
<th>首选配置序列化格式</th>
<th>典型工程注意事项</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Mihomo (Clash.Meta)</strong></td>
<td>Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party、Clash Mi、Clash Meta for Android、Karing（双核）、Potatso（资料关联）、OpenClash</td>
<td>VLESS（含 Vision / Reality）、Trojan、Shadowsocks（含 2022）、VMess、Hysteria 2、AnyTLS（新版内核）</td>
<td><strong>Clash YAML</strong>（配合 <code>.mrs</code> 规则集）</td>
<td>是目前国内机场第三方订阅适配度最高的生态；务必开启或确认软件内切换至最新 Mihomo Alpha/Release 内核以支持 AnyTLS 与最新传输参数</td>
</tr>
<tr>
<td><strong>Xray-core</strong></td>
<td>v2rayN（可选多核）、v2rayNG、Hiddify（部分路径）、v2rayA、PassWall2（路由）</td>
<td>VLESS（Vision / Reality / XHTTP 参考标准）、Trojan、Shadowsocks（含 2022）、VMess</td>
<td><strong>Xray JSON</strong> 或 <strong>通用单节点 URI</strong></td>
<td>Xray-core 本身<strong>原生不支持 Hysteria 2 与 AnyTLS</strong>（v2rayN/PassWall2 之所以能用 Hysteria 2，是通过在后台自动调度 sing-box 或独立核心进程实现的）</td>
</tr>
<tr>
<td><strong>sing-box</strong></td>
<td>Hiddify、Karing、sing-box for Android、NekoBox for Android、v2rayN（支持切换）、PassWall2、HomeProxy</td>
<td>VLESS（含 Reality）、Trojan、Shadowsocks（含 2022）、VMess、Hysteria 2、AnyTLS（1.12+ 原生支持）</td>
<td><strong>sing-box JSON</strong>（配合 <code>.srs</code> 规则集）</td>
<td>内存占用控制极佳，适合移动端与软路由统一规则编排；但大部分机场后台默认只输出 Clash YAML，导入 sing-box 系客户端时常需依赖支持格式转换的客户端（如 Karing / Hiddify）或安全自建转换模板</td>
</tr>
</tbody>
</table>
</div>

## 四、深入底层：TLS-in-TLS 特征对抗与三大配置格式解剖

理解「为什么旧客户端连不上新节点」以及「为什么同协议格式不通用」，必须深入到数据包指纹与配置文件语法两个层面。

### 1. 为什么传统「代理里套 TLS」容易暴露，而 Vision、REALITY 与 AnyTLS 能缓解？

早期常见配置是用户在浏览器访问一个 HTTPS 网站（内层 TLS 握手），代理客户端再把这段加密流量套进 Trojan 或 VLESS+TLS 的外层加密管道（外层 TLS 握手），形成俗称的 <strong>TLS-in-TLS（套娃 TLS）</strong>。在深度包检测（DPI）特征分析下，内层 TLS 握手产生固定大小的控制帧包长分布（例如 ClientHello 固定约 517 字节、ServerHello 与证书链连续突发传输），即便经过外层 TLS 加密，数据包长度与方向序列依然透出明显规律；同时如果在握手后出现短暂空闲再突然转发数据，也容易与普通浏览器访问单页应用区分开来。

<ul>
  <li><strong>XTLS-RPRX-Vision 的解法（流控去套娃）：</strong>在建立连接初期进行随机长度 Padding 填充混淆握手包长；一旦探测到内层已经是标准 TLS 1.3 加密流且完成握手，Vision 直接触发底层 <strong>Splice（零拷贝直通）</strong>，停止外层的二次重复加解密，既省掉服务器与手机端大量 CPU 运算，又让流量包长特征退化为原生单层 TLS。</li>
  <li><strong>REALITY 的解法（无自签证书借壳）：</strong>传统 TLS 节点需要自己购买域名并申请 Let's Encrypt 证书，防火墙主动探测时通过查看冷门域名的 Web 响应或证书签发频率即可批量识别。REALITY 允许节点在面对非授权客户端探测时，直接透明转发真实目标大站（例如 Apple、Microsoft 或大型 CDN 站点）的握手包，外网探测者看到的就是一座货真价实的大型企业官网，彻底消除「机场域名」暴露面。</li>
  <li><strong>AnyTLS 的解法（动态填充与会话池优化）：</strong>针对部分无法使用 Vision 或受限于多路复用的场景，AnyTLS（光速云 2026-08-19 实测图中出现 10 个节点）在传输层引入自适应字节填充与高效连接池复用，显著压低了高频短连接的握手延迟与特征可识别度。</li>
</ul>

### 2. 三大主流订阅序列化格式结构差异对照

哪怕机场与客户端都支持 VLESS Reality，下发配置文件的「语法方言」不同也会导致无法直接导入。以下对比 Clash YAML、sing-box JSON 与通用 URI 三种格式的关键字段映射：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>配置要素</th>
<th>Clash YAML（Mihomo 系）</th>
<th>sing-box JSON（sing-box 系）</th>
<th>通用节点 URI（v2rayN / Shadowrocket）</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>节点声明方式</strong></td>
<td>YAML 缩进对象：<code>proxies:</code> 列表下的 <code>type: vless</code> / <code>type: anytls</code></td>
<td>JSON 强类型数组：<code>outbounds</code> 内的 <code>"type": "vless"</code> / <code>"anytls"</code></td>
<td>单行链接：<code>vless://uuid@host:port?参数#节点名</code>（多节点需 Base64 整体编码）</td>
</tr>
<tr>
<td><strong>Reality 关键字段</strong></td>
<td>嵌套对象 <code>reality-opts:</code> 下包含 <code>public-key</code> 与 <code>short-id</code>，外加 <code>servername</code> 与 <code>client-fingerprint</code></td>
<td>嵌套对象 <code>"tls": &#123; "enabled": true, "utls": &#123;...&#125;, "reality": &#123; "enabled": true, "public_key": "...", "short_id": "..." &#125; &#125;</code></td>
<td>URL Query 参数：<code>security=reality&amp;pbk=...&amp;sid=...&amp;sni=...&amp;fp=chrome</code></td>
</tr>
<tr>
<td><strong>分流规则载体</strong></td>
<td>支持传统规则列表或极低内存占用的 <code>.mrs</code> 二进制规则集</td>
<td>使用 <code>route.rules</code> 配合 <code>.srs</code> 二进制规则集（旧版 <code>geosite.db</code> 已逐步淘汰）</td>
<td>本身不含分流规则，需依赖前端客户端（如 v2rayN/Shadowrocket）额外配置路由模板</td>
</tr>
<tr>
<td><strong>典型不兼容诱因</strong></td>
<td>旧版 Clash 原版内核不认 <code>type: vless</code>、<code>reality-opts</code> 与 <code>type: anytls</code></td>
<td>sing-box 1.11 与 1.12 之间对入站嗅探（sniff）及 DNS 出站字段发生过语法废弃升级</td>
<td>部分机场后端针对旧版客户端隐藏 Reality 参数或缺少 <code>type=tcp&amp;flow=xtls-rprx-vision</code> 标记</td>
</tr>
</tbody>
</table>
</div>

## 五、特定网络环境下的协议选择决策指南

不要盲目追逐听起来「最新、最复杂」的协议，不同网络物理环境对协议的友好程度存在巨大差异：

<ul>
  <li><strong>场景一：标准家庭光纤宽带（电信/联通/移动）＋ IEPL/IPLC 专线机场</strong><br><strong>推荐优先：</strong><code>VLESS（TLS/TCP）</code>、<code>Trojan</code> 或专线封装内的 <code>Shadowsocks AEAD</code>、<code>AnyTLS</code>。<br><strong>工程原因：</strong>由于专线已经帮你绕开了公网跨国拥塞与高丢包，此时最需要的是<strong>极低延迟、低 CPU 功耗与稳定 TCP 长连接</strong>，而不应该在专线上强行使用高发包冗余的 UDP 协议。</li>
  <li><strong>场景二：海外直连链路或晚高峰公网丢包率较高（&gt; 5%）的环境</strong><br><strong>推荐优先：</strong><code>Hysteria 2</code>（如一翻云配置）或 <code>VLESS ＋ REALITY ＋ XTLS-Vision</code>。<br><strong>工程原因：</strong>公网直连或普通中转在晚高峰容易出现包丢失与主动特征识别，Hysteria 2 的 Brutal 机制能克服 TCP 遇到丢包就降速的缺陷；REALITY 则提供最强的 TLS 指纹伪装。</li>
  <li><strong>场景三：高校校园网、大型公司内网或严格防火墙办公网络</strong><br><strong>推荐优先：</strong>走标准 <strong>443 端口的 TCP 类协议</strong>（<code>Trojan</code>、<code>VLESS+TLS/Reality</code>、<code>AnyTLS</code> 或 <code>WebSocket+TLS</code>）。<br><strong>工程原因：</strong>企业与校园网关经常对非 80/443 端口及大流量 UDP 实施激进封锁或限速，Hysteria 2 往往完全连不上，而伪装成标准 HTTPS 443 流量的 TCP 协议存活率最高。</li>
  <li><strong>场景四：OpenWrt 软路由或低性能 ARM 嵌入式设备全屋代理</strong><br><strong>推荐优先：</strong>硬件支持 AES-NI/ARMv8 加密指令集下使用 <code>Shadowsocks AEAD / Trojan / VLESS</code>（避免在老旧路由器上跑软件模拟的 ChaCha20 或高频 UDP 重组）。</li>
</ul>

## 六、协议参数排障与订阅导入失败自查清单

当你把机场订阅导入客户端却出现「节点全红超时」或「订阅更新报错」时，请按以下顺序逐项排查：

<ol>
  <li><strong>核对套餐第三方订阅权限：</strong>确认所购品牌及当前套餐档位是否真的开放了 Clash / sing-box / URI 第三方订阅（如快狸仅一次性套餐开放 Clash 订阅；部分纯自研客户端品牌仅支持官网 App 登录）。</li>
  <li><strong>核查本地系统时间误差：</strong>如果使用 VMess 或部分强时间校验的 TLS/SS-2022 节点，本地电脑或路由器时间偏差超过 60–90 秒会导致 100% 握手失败，先开启系统自动 NTP 校时。</li>
  <li><strong>检验客户端内核版本号：</strong>若订阅中含有 <code>AnyTLS</code>（如光速云部分节点）、<code>Hysteria 2</code> 或 <code>REALITY</code> 节点，确保软件内核已更新至最近半年发布的 Mihomo 或 sing-box 稳定版，必要时在客户端设置中手动更新 Core 二进制。</li>
  <li><strong>检查订阅拉取时的代理回环问题：</strong>首次拉取订阅时，部分机场面板域名需要直接访问或带特定 User-Agent，若软件之前已开启「系统代理」指向一个失效端口，会导致拉取订阅自身请求超时。</li>
  <li><strong>比对节点真实支持列表：</strong>不要以单个节点的失败推翻全订阅——结合 <a href="/evidence/">证据中心</a> 中的经验，单节点可能正在重启维护，尝试切换同地区其他编号节点或不同协议分组验证。</li>
</ol>

### 硬件指令集与加密套件性能开销参考（路由器与移动终端续航优化）

在电脑与旗舰手机上，不同代理协议的加解密算力差异往往不易察觉；但在 <a href="/clients/openwrt/">OpenWrt 软路由</a>、树莓派或中低端嵌入式 ARM 网关上，选错加密套件可能导致 CPU 单核占满、温度飙升甚至跑不满百兆宽带：
<ul>
  <li><strong>AES-128-GCM / AES-256-GCM（依赖 AES-NI / ARMv8 Crypto 指令集）：</strong>在具备硬件 AES 加速的现代 Intel/AMD x86 处理器与支持 Crypto 扩展的 ARM64 路由器上，硬件流水线吞吐极高且几乎不耗 CPU；但在缺乏 AES 指令集的廉价老旧路由器芯片（如部分 MIPS 或入门 ARMv7）上，性能会大幅落后。</li>
  <li><strong>ChaCha20-IETF-Poly1305（软件纯算力友好）：</strong>专为缺乏专用 AES 硬件指令集的移动设备或低端路由器设计，依靠纯整数位运算即可跑出极佳能效比，因此在早期 Android 设备与部分嵌入式设备中常作为优选密码学套件。</li>
  <li><strong>VLESS ＋ XTLS-Vision 零拷贝优化：</strong>当内层已经是标准 HTTPS（TLS 1.3）流量时，Vision 在完成初始包长混淆后直接放行内核态直通（Splice），省去代理层二次对称加密的 CPU 周期，在 OpenWrt 与高并发服务端上具备显著的能效与散热优势。</li>
</ul>

### 订阅拉取 User-Agent 机制与多端参数隔离技巧

在实际使用中，同一条机场订阅链接之所以在 Clash Verge Rev 里能拉出完整 YAML、放进浏览器打开却是一串加密乱码或 Base64，是因为机场面板依赖 HTTP 请求头中的 <code>User-Agent</code>（如 <code>clash-verge</code>、<code>mihomo</code>、<code>sing-box</code>、<code>Shadowrocket</code>、<code>v2rayN</code>）来判断应该渲染哪一套模板。部分机场如果未适配新近客户端的 User-Agent，就会回落到老旧的 Clash 原版模板从而丢失 <code>VLESS</code>、<code>Reality</code> 或 <code>AnyTLS</code> 节点。此时在支持自定义 UA 的客户端（如 Karing、Clash Verge Rev 或订阅转换服务）中显式指定 <code>clash.meta</code> 或 <code>mihomo</code> 请求头，往往能立刻解决「节点数量变少或新协议缺失」的问题。

## 常见问题与深度核验（AEO）

### 机场和客户端都写了支持 VLESS，为什么把订阅导入客户端后依然可能报错或无法使用？

因为「协议名称一致」只是五维兼容方程中的一个变量。真正决定能否导入并连通的还包括：底层传输方式（TCP/WS/gRPC/HTTPUpgrade）、安全层扩展（TLS/XTLS-Vision/REALITY）、内核版本号是否跟上新特性（如 AnyTLS 或 Reality shortId）、机场后台下发的订阅序列化格式（Clash YAML / sing-box JSON / URI），以及该套餐是否开放第三方订阅权限。

### VLESS 协议没有内置数据加密，这是否意味着使用 VLESS 传输数据不安全？

不是。VLESS 的设计哲学是去掉类似 VMess 的重复应用层加密开销（零冗余加密头），将机密性与完整性彻底交给外层的 TLS 1.3、XTLS 或 REALITY 协议保证，从而消除「TLS-in-TLS」双重加密导致的 CPU 损耗与特征指纹。在 IEPL/IPLC 专线内网场景下，服务商有时会直接使用承载于专线内的精简封装，此时安全性依赖内网通道隔离与外层传输配置。

### REALITY 相比传统 TLS 代理最大的工程突破是什么，配置上有什么强依赖？

传统 TLS 代理需要节点服务器持有真实域名与合规证书，如果被主动探测可能暴露自签或异常网站指纹；REALITY 允许服务器在握手失败或遇非法探测时，直接「借用」知名大站（如苹果、微软或大型 CDN 站点）的真实 TLS 证书与指纹进行无差别回落响应。但客户端必须内置支持 uTLS 指纹伪造的较新版本 Xray-core、Mihomo 或 sing-box，否则无法完成密钥协商。

### 为什么在 2026-08-11 批次的 16 份测速图中，14 家品牌在测速机器人界面显示为 Shadowsocks，而品牌文字档案里却大量写着 VLESS？

这体现了底层多协议共存与测速工具下发口径的差异。许多机场在 Clash YAML 订阅模板或早期自动化测速端（如 MAI-TEST-BOT 2.0.0-dev）对接的测试节点池主要采用兼容性极广的 Shadowsocks 节点组，而新架构或 VLESS 专项订阅（如 2026-08-19 光速云 70 节点与快狸、宇宙云 A11-32 测速）则运行在支持 VLESS/AnyTLS 的新内核测速端上。切勿把单个测速界面显示的协议当作该品牌唯一的全部节点协议。

### AnyTLS 是什么协议？在机场盟哪份证据中出现过，哪些客户端才能正常使用？

AnyTLS 是一种专门用于缓解 TLS-in-TLS 特征识别并优化空闲连接池复用效率的现代代理传输协议，在本站收录的光速云 2026-08-19 珠海联通 9Gbps 解锁快照（70/70 节点中含 60 个 VLESS 与 10 个 AnyTLS）中已有真实记录。由于出现时间较晚，只有更新至较新版本的 Mihomo（Clash.Meta）内核或 sing-box（1.12+）内核的客户端（如新版 Clash Verge Rev、FlClash、Hiddify、Karing）才能正常解析，老旧客户端会直接跳过或报错。

### Hysteria 2 基于 QUIC/UDP 传输，为什么在弱网丢包环境下速度极快，但在校园网或公司内网却可能完全连不上？

Hysteria 2 放弃了传统 TCP 拥塞退避算法，改用基于 UDP 的 QUIC 与 Brutal 激进发包率控制，能在 10% 至 20% 丢包率的公网直连环境下强行维持高单线程吞吐（例如一翻云资料提及该协议）。然而国内部分运营商在晚高峰会对持续大流量 UDP 实施严格 QoS 限速或阻断，且大量高校校园网与企业防火墙默认屏蔽非 443 端口的大量 UDP 数据包。

### Trojan 协议（例如唯兔云、闪跃、全球云资料记载）在 2026 年是否已经过时？

没有过时，但定位已发生变化。Trojan 通过 56 字节密钥哈希验证并将自身伪装成标准 HTTPS Web 服务（非法访问自动回落至伪装 Nginx 网页），在合规端口 443 上具备极高稳健性且几乎所有现代及经典代理客户端都原生支持。不过在纯高并发多路复用及抗 TLS-in-TLS 嵌套特征方面，新兴生态已逐步向 VLESS Reality 与 AnyTLS 演进。

### Shadowsocks 和 Shadowsocks-2022（SS-2022）有什么区别，旧客户端还能连接吗？

传统 Shadowsocks AEAD（如 aes-128-gcm、chacha20-ietf-poly1305）在极端审查下存在防重放窗口与首包熵值特征短板；SS-2022 引入了基于 Blake3 的预共享密钥派生与强时间戳防重放校验。由于加密框架完全重构，老旧的原生 Shadowsocks 独立客户端与多年未升级的 Clash 原版客户端无法连接 SS-2022 节点，必须使用 Mihomo、sing-box 或新版 Xray-core。

### 为什么同一家机场，购买「一次性套餐」能导入 Clash YAML 订阅，而「普通月付」或某些品牌却只能用官方专属客户端？

订阅开放策略属于服务商的商业与风控权限控制，而非技术协议限制。例如全站资料记载快狸的第三方 Clash 订阅仅限一次性套餐，而飞猫云、大佬云、极连云、速界、光年梯等在资料中明确以自研专属客户端为主，通过客户端内嵌接口下发动态路由配置而不暴露标准 YAML 链接。

### 如果想要在 Windows、macOS、iPhone 与 OpenWrt 软路由之间无缝通用一套订阅，应该选择哪种协议与客户端组合？

在确认机场套餐明确开放第三方 Clash YAML 或 sing-box JSON 订阅的前提下，最稳健的跨平台策略是：服务端提供 VLESS（或 Trojan / AEAD SS）主流节点，桌面端使用内置 Mihomo 内核的 Clash Verge Rev / FlClash 或多内核的 Karing，iOS 端使用 Shadowrocket / Stash / Karing，软路由使用 OpenClash（Mihomo）或 PassWall2（sing-box/Xray）。
