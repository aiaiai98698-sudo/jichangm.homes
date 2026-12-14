---
title: "网络技术百科（M-Knowledge）｜线路、协议、内核、DNS、TUN与指标口径"
description: "机场盟 M-Knowledge 网络技术百科：系统拆解代理客户端前端、网络内核（Mihomo/Xray/sing-box）、传输协议、TLS/Reality、系统代理与 TUN、DNS 防泄漏分流规则、线路架构及核心性能指标口径。"
h1: "M-Knowledge 网络技术百科：代理全栈架构、线路协议与指标口径体系"
shortTitle: "网络技术百科"
schemaType: "CollectionPage"
categoryBadge: "M-Knowledge 技术百科"
handcrafted: true
wordCount: 10583
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "Clash Verge Rev、v2rayN、Shadowrocket 这些软件名称是代理协议还是图形界面前端？"
    a: "它们都是图形界面（GUI）客户端，而不是传输协议本身。真正负责加密封装、握手与规则分流的是底层网络内核，例如 Mihomo（Clash.Meta）、Xray-core 与 sing-box。同一款 GUI 如果内置了过旧的内核版本，即使名称一致，也可能无法解析 Reality、Hysteria 2 或 AnyTLS 等较新的节点参数。"
  - q: "为什么开启了系统代理，终端命令行、Docker 或部分桌面游戏依然走直连而不走代理？"
    a: "系统代理本质上只是在操作系统网络设置中写入一个本地 HTTP 或 SOCKS5 监听端口地址，只有主动读取系统代理环境变量或系统配置的应用程序才会将流量送入该端口。大量 CLI 工具、编译器包管理器、游戏客户端及底层系统服务默认忽略系统代理；此时必须切换至基于虚拟网卡的 TUN 模式，在 IP 层接管全系统出站流量。"
  - q: "延迟测试里的 ICMP Ping、TCP RTT、TLS RTT 与 HTTPS URL-Test 有什么本质区别？"
    a: "ICMP Ping 仅测试到达入口服务器三层 IP 的回声响应，极易在 BGP 中转入口上显示极低假象；TCP RTT 度量三次握手耗时；TLS RTT 包含加密握手往返，但仍未穿透至境外目标源站；HTTPS URL-Test（例如访问 generate_204）才包含从本地经过专线、落地机直至真实目标网站的完整首包延迟，最贴近浏览网页的真实体感。"
  - q: "套餐标注的 2.5Gbps 或测速节点上的 9Gbps 带宽，为什么到个人设备上达不到这个速度？"
    a: "服务商资料中标称的 2.5Gbps 通常是单台入口或出口服务器的物理网卡或上行端口理论上限，而 9Gbps 常见于专业测速机房（如珠海联通测速后端）的本地接入带宽。个人用户的实际速率同时受限于家庭宽带签约带宽、路由器转发性能、单线程 TCP 窗口与丢包率约束，以及高峰期同节点多用户的并发共享竞争。"
  - q: "什么是流量倍率（例如 1×、2×、0.5×）？为什么实际消耗与套餐总流量有时对不上？"
    a: "流量倍率是机场计费系统对不同节点消耗配额施加的乘数规则。例如 1× 倍率下下载 10GB 文件扣除 10GB 配额；若某稀缺原生 IP 或特定专线节点标注 2× 倍率，下载 10GB 就会按 20GB 扣除。相反，0.5× 或低倍率节点常用于大流量冷备或历史节点分流。购买前必须核实倍率规则与重置周期。"
  - q: "为什么普通共享节点显示支持 ChatGPT 或 Gemini，实际使用时仍可能触发验证或降智？"
    a: "节点可用性取决于出口 IP 的 ASN 类型、历史滥用评分、并发请求密度以及目标风控策略的动态调整。多人共享节点在高并发下极易因同一出口 IP 触发 Cloudflare 质询或 OpenAI 频率限制，甚至出现部分地区节点可访问而另一部分失败的情况（如光速云 2026-08-19 解锁快照亦提示视节点而定）。高隔离要求需评估独立原生 IP 定制方案。"
  - q: "DNS 泄漏是如何发生的？Fake-IP 模式和 Redir-Host 模式应该如何选择？"
    a: "当设备在系统层面直接向国内运营商默认 DNS（如 114.114.114.114 或 ISP 分配地址）解析境外域名时，就会暴露访问意图并拿到污染或非最优 CDN 地址，形成 DNS 泄漏。Redir-Host 直接返回真实 IP 或上游 DNS 结果，兼容性好；Fake-IP 则为域名分配 198.18.0.0/16 保留段虚拟 IP，省去本地首轮 DNS 等待从而显著降低延迟，但可能污染本地系统 DNS 缓存或与企业内网 VPN 冲突。"
  - q: "在同一份客户端配置文件中，为什么把节点地区写成香港却在 Google 搜索时跳转到中国内地界面？"
    a: "这种现象称为 IP 送中。它与客户端内核或传输协议无关，而是该境外落地服务器所持有的公网 IP 地址段被 Google 等地理定位数据库判定归属于中国大陆（CN）。在本站归档的 2026-07-18 无忧链接实测截图中，香港 HKG-01 节点就保留了 YouTube 送中(CN) 的真实异常样本。"
  - q: "IEPL、IPLC、BGP 中转与直连线路之间是什么关系，BGP 和专线是互斥的吗？"
    a: "并非互斥。BGP 多线调度主要优化用户本地电信、联通、移动宽带接入国内入口机房的第一跳互联质量；而 IEPL 与 IPLC 解决的是国内入口机房到境外落地机房之间的跨境传输通道稳定性。直连线路则省略国内入口机房，由本地宽带直接穿越公网国际出口访问海外服务器，成本低但在晚高峰极易受到公网拥塞与丢包影响。"
  - q: "学习代理网络技术时，如何配合机场盟的图谱、矩阵与证据中心进行交叉核验？"
    a: "建议遵循四步核验路径：先在网络技术百科厘清内核、协议、线路与 IP 层级边界；再通过实体关系图谱（M-Graph）确认目标品牌、套餐、内核与证据之间的有源关联；随后在跨品牌权益矩阵核对价格周期与限制条件；最后到事实证据中心与性能研究面板查看原始测速快照的时间戳、线程数与局限披露。"
---

# M-Knowledge 网络技术百科：代理全栈架构、线路协议与指标口径体系

<strong>执行摘要（Answer-First）：</strong> 现代跨境网络代理并非单一软件或一条线路就能概括的黑盒，而是一个由<strong>图形客户端前端、底层转发内核、代理应用协议、传输加密层、流量接管方式（系统代理/TUN）、DNS 与分流规则、跨境物理/逻辑路由、以及境外出口 IP 属性</strong>共同构成的八层技术栈。在购买、配置或排障时，绝大多数认知误区（例如把 GUI 名称当协议、把两家品牌同标 IEPL 当成共用物理光缆、把单一测速图峰值当成全天带宽、或把 680 元定制独享 IP 误推给 25 元/99 元普通套餐）均源于混淆了这些正交层级。本百科为机场盟（M-Knowledge）技术集群的总纲枢纽，串联全站 <strong>34 家品牌档案、28 款客户端资料、276 个图谱实体与 24 份原始实测截图</strong>的技术口径，帮助读者建立可复现、可证伪的工程化评估框架。

## 核心技术专题入口与全站枢纽导航

为避免在同一页面过度堆砌单一维度的底层细节，本百科将高密度工程专题拆分为六个独立深度文档，建议按实际排障或选购阶段跳转研读：

<ul>
  <li><strong>线路工程架构：</strong><a href="/network/iepl-vs-iplc/">IEPL 与 IPLC 有哪些实际区别？资料口径与物理网络独立性详解</a>（OSI 分层、四段延迟分解、MTR 一跳现象与跨品牌独立性论证）</li>
  <li><strong>协议与订阅兼容：</strong><a href="/network/protocols/">主流代理协议技术详解与客户端订阅兼容边界</a>（VLESS/Reality、Trojan、Shadowsocks、VMess、Hysteria 2、AnyTLS 原理与 <a href="/clients/">28 款客户端</a>适配矩阵）</li>
  <li><strong>出口 IP 与风控：</strong><a href="/network/native-vs-dedicated-ip/">原生 IP、住宅 IP 与独享 IP 是否相同？风控与套餐级边界解析</a>（ASN 评分、IPv4/IPv6 泄漏、送中样本与光速云 680 元定制档位隔离规则）</li>
  <li><strong>知识图谱工程：</strong><a href="/graph/">M-Graph 网络实体知识关系图谱</a>（276 个实体与 216 条有源关系、反幻觉推理规则与无 JS 静态清单）</li>
  <li><strong>原始实测档案：</strong><a href="/evidence/">M-Evidence 事实证据中心</a>（2026-08-11 16 品牌快照、2026-08-19 光速云三网与 VLESS/AnyTLS 5 图、2026-07 3 张待复核补充截图）</li>
  <li><strong>测速方法论：</strong><a href="/benchmark/">网络性能研究面板：实测方法论与环境变量对照</a>（变量控制、TLS RTT vs HTTPS Ping、1 线程 vs 32 线程、UDP NAT 与晚高峰衰减公式）</li>
</ul>

## 一、代理网络八层全栈架构全景模型

当用户在浏览器输入一个海外域名或发起一次 API 调用时，数据包在离开终端设备并最终抵达目标服务器之前，必须依次经过本地拦截、内核路由、协议封装、跨境电路与落地出口等八个独立环节。任何一个环节的参数失配或资源瓶颈，都会直接表现为打不开网页、高延迟或视频卡顿。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>层级编号</th>
<th>架构层级</th>
<th>核心职责</th>
<th>典型代表实体（源自全站资料库）</th>
<th>常见认知误区</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Layer 1</strong></td>
<td>图形交互前端（GUI）</td>
<td>订阅拉取、节点列表展示、测速触发、系统托盘与开机自启管理</td>
<td><a href="/clients/windows/">Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Clash Party</a>；<a href="/clients/ios/">Shadowrocket、Stash、Quantumult X、Surge</a>；<a href="/clients/android/">Hiddify、Karing、Clash Mi、v2rayNG</a></td>
<td>误以为 GUI 软件名就是协议名；忽略 GUI 只是外壳，真正决定支持能力的是内置内核版本</td>
</tr>
<tr>
<td><strong>Layer 2</strong></td>
<td>底层代理内核（Core）</td>
<td>执行加密解密、协议解析、路由规则匹配、本地 DNS 服务器及 TUN 虚拟网卡调度</td>
<td><strong>Mihomo (Clash.Meta)</strong>、<strong>Xray-core</strong>、<strong>sing-box</strong></td>
<td>以为支持同一个协议的内核之间配置文件完全通用；实际 Clash YAML 与 sing-box JSON 语法不互通</td>
</tr>
<tr>
<td><strong>Layer 3</strong></td>
<td>流量接管机制（Interception）</td>
<td>决定操作系统中哪些进程的流量会被重定向进代理内核</td>
<td>系统代理（HTTP/SOCKS5）、<strong>TUN 虚拟网卡</strong>、Linux/OpenWrt TProxy 与 Redirect</td>
<td>开了系统代理就以为电脑全流量都会走代理，忽略终端、游戏及部分桌面进程绕过现象</td>
</tr>
<tr>
<td><strong>Layer 4</strong></td>
<td>本地 DNS 与分流规则（DNS &amp; Routing）</td>
<td>域名解析防污染、GeoIP/GeoSite/Rule-Set 匹配、决定直连（DIRECT）或代理（PROXY）</td>
<td>Fake-IP（198.18.0.0/16）、Redir-Host、DoH/DoT/DoQ、<code>.mrs</code> / <code>.srs</code> 二进制规则集</td>
<td>所有域名全部远程解析导致国内网站绕远路，或本地明文 53 端口解析造成 DNS 泄漏</td>
</tr>
<tr>
<td><strong>Layer 5</strong></td>
<td>应用代理协议（Proxy Protocol）</td>
<td>多用户 UUID/密码鉴权、流量计费识别、数据帧封装与防特征检测</td>
<td><strong>VLESS</strong>、<strong>Trojan</strong>、<strong>Shadowsocks</strong>、<strong>VMess</strong>、<strong>Hysteria 2</strong>、<strong>AnyTLS</strong></td>
<td>看到机场与客户端都写着 VLESS 就断言 100% 兼容，忽视传输方式、TLS 指纹与订阅模板约束</td>
</tr>
<tr>
<td><strong>Layer 6</strong></td>
<td>传输安全与复用层（Transport）</td>
<td>底层字节流或数据包传输通道构建、握手伪装、多路复用与拥塞控制</td>
<td>TCP + TLS 1.3、XTLS Vision、REALITY（uTLS）、WebSocket、gRPC、HTTPUpgrade、QUIC</td>
<td>忽略传输层细节，例如将 gRPC 或 Reality 节点导入仅支持旧版 WS 的老客户端内核</td>
</tr>
<tr>
<td><strong>Layer 7</strong></td>
<td>跨境传输线路（Route / Transit）</td>
<td>将流量从国内运营商接入点送达境外落地服务器机房</td>
<td><strong>IEPL 专线</strong>、<strong>IPLC 专线</strong>、<strong>BGP 多线调度</strong>、中转线路、公网直连线路</td>
<td>误把「同标 IEPL」理解成多品牌共用一条光缆；或把专线等同于永久不拥堵的物理承诺</td>
</tr>
<tr>
<td><strong>Layer 8</strong></td>
<td>境外落地与出口 IP（Egress IP）</td>
<td>代表用户向目标站点（AI/流媒体/银行）发起最终真实 TCP/UDP 连接</td>
<td>原生 IP、住宅/家宽 IP、数据中心机房 IP、高价定制独享 IP（如光速云 680 元/月档）</td>
<td>混淆原生与独享概念；误把普通共享月付套餐当成独享干净 IP</td>
</tr>
</tbody>
</table>
</div>

## 二、图形界面（GUI）与底层网络内核（Core）的分离治理

在早期的代理工具时代，界面与协议解析往往耦合在同一个二进制文件中；但从 2023 年以后，跨平台桌面端与移动端全面转向「<strong>前端 GUI ＋ 可替换底层内核（Core）</strong>」的分离架构。根据机场盟收录的 <a href="/clients/">28 份客户端档案</a> 与 <a href="/graph/">M-Graph 实体关系图谱</a>，当前全部主流第三方生态围绕三大网络内核运转：

### 1. Mihomo（Clash.Meta）内核生态

<strong>Mihomo</strong> 是原 Clash 内核停止维护后社区接棒演进的现代主力内核，全面支持 <strong>VLESS（含 Vision 与 Reality）、Trojan、Shadowsocks（含 2022 规范）、VMess、Hysteria 2 及新近版本加入的 AnyTLS</strong>，并采用声明式 <strong>Clash YAML</strong> 配置规范与高性能 <code>.mrs</code> 二进制规则集。采用该内核的代表客户端包括 Windows/macOS/Linux 端的 <strong>Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party</strong>，跨五平台的 <strong>Clash Mi、Karing（双内核模式）</strong>，Android 端的 <strong>Clash Meta for Android</strong>，以及 <a href="/clients/openwrt/">OpenWrt 软路由</a> 中的 <strong>OpenClash</strong>。在品牌侧，全站有明确的第三方订阅适配记录显示，光速云（需核对在售套餐权限）、快狸（仅限一次性套餐）、小明 Cloud 等在资料中明确涉及 Clash YAML 订阅。

### 2. Xray-core 内核生态

<strong>Xray-core</strong> 源于 V2Ray 生态并成为 <strong>VLESS、XTLS-RPRX-Vision 与 REALITY</strong> 协议标准的定义者与参考实现。它擅长极低开销的 TCP/TLS 零拷贝转发与复杂的分流路由配置，配置格式以 JSON 或通用单节点 URI（<code>vless://</code>、<code>trojan://</code>、<code>vmess://</code>）为主。代表前端包括桌面端 <strong>v2rayN</strong>、Android 端 <strong>v2rayNG</strong>、Linux 网关 <strong>v2rayA</strong>，以及路由端的 <strong>PassWall2</strong>。需要特别注意的是，Xray-core 本身并不原生解析 Clash YAML 订阅；若用户在 v2rayNG 中直接粘贴机场的 Clash 专用订阅链接，通常会因为格式不识别或缺少正确的 User-Agent 转换参数而导入失败。

### 3. sing-box 内核生态

<strong>sing-box</strong> 被定位为通用代理平台引擎，采用统一的强类型 JSON 配置模型，原生覆盖 TUN 虚拟网卡、DNS 分流规则集（<code>.srs</code>）、Hysteria 2、VLESS Reality、ShadowTLS 以及最新版的 AnyTLS 等现代特性。由于其跨平台内存控制优秀且同时支持入站与出站路由编排，<strong>Hiddify、Karing、sing-box for Android、NekoBox for Android、PassWall2 与 HomeProxy</strong> 均以 sing-box 作为核心驱动引擎。对于需要同时聚合多个品牌订阅、并在手机与软路由之间保持规则一致性的进阶用户，sing-box 生态具备很强的架构一致性，但前提是机场提供了兼容转换或用户通过订阅转换工具生成合法的 sing-box JSON。

### 4. 自研专属客户端 vs 第三方通用客户端的权衡

在全站 34 家机场品牌中，并非全部开放第三方 YAML/URI 订阅。根据 <a href="/matrix/clients/">跨品牌客户端兼容矩阵</a> 的事实核验，部分品牌（如飞猫云明确不默认兼容 Clash、快狸将第三方订阅限定在一次性套餐、以及大佬云、极连云、速界、光年梯、闪电鼠等资料显示以自研专属客户端为主）将订阅参数直接封装在官方客户端内。自研客户端的优势在于降低了新手配置 DNS、TUN 与规则集的出错率，并能动态下发隐藏入口域名；但局限在于无法在 OpenWrt 软路由、Linux 无头服务器或个人习惯的第三方工具（如 Surge、Shadowrocket）中自由迁移，且受制于官方客户端覆盖的操作系统版本。

## 三、流量接管方式深度对比：系统代理 vs TUN 虚拟网卡 vs 网关透明代理

许多用户在购买机场并完成订阅导入后，常遇到「浏览器能打开 Google，但终端 <code>curl</code> 超时、Git 克隆卡死、Docker 拉取镜像失败、或 AI 桌面端（如 Claude Desktop / Cursor / Antigravity）提示无法连接」的问题。这通常不是节点本身失效，而是流量接管层（Layer 3）的边界所致。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>接管模式</th>
<th>工作 OSI 层级</th>
<th>接管原理</th>
<th>TCP / UDP 覆盖能力</th>
<th>典型适用与盲区分析</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>系统代理（System Proxy）</strong></td>
<td>应用层（Layer 7）</td>
<td>修改操作系统设置（Windows 注册表 WinINET、macOS Network Preferences、GNOME/KDE gsettings），暴露本地 <code>127.0.0.1:7890</code> 等 HTTP/SOCKS5 端口</td>
<td>仅接管主动读取系统代理配置的 TCP 应用；原生不支持普通无代理意识的 UDP 流量</td>
<td><strong>优势：</strong>不触碰系统路由表，权限要求低，几乎不产生额外虚拟网卡开销。<br><strong>盲区：</strong>Terminal/PowerShell（除非显式设置 <code>HTTP_PROXY</code>）、UWP 应用（需 Loopback 豁免）、多数游戏、Go/Rust CLI 工具与部分 Electron 后台进程会直接走默认网关绕过。</td>
</tr>
<tr>
<td><strong>TUN 模式（虚拟网卡）</strong></td>
<td>网络层（Layer 3）</td>
<td>在操作系统中创建一块虚拟 TUN 网络接口（如 <code>utun</code> / <code>wintun</code>），改写系统默认路由表（如 <code>0.0.0.0/1</code> 与 <code>128.0.0.0/1</code>），拦截所有出站 IP 数据包送入代理内核重组</td>
<td>完整接管系统内绝大部分 TCP、UDP 与 ICMP（视内核实现）出站流量</td>
<td><strong>优势：</strong>无需为终端、IDE、AI 桌面客户端逐一配置代理环境变量，完美支持需要 UDP 的游戏、语音与 QUIC 应用。<br><strong>盲区：</strong>在 Windows/Linux 需管理员/root 权限（或授权 Service 服务）；若电脑同时连接公司内网 VPN（如 OpenConnect/WireGuard），容易发生路由表冲突或回环死锁。</td>
</tr>
<tr>
<td><strong>TProxy / Redirect（软路由透明代理）</strong></td>
<td>内核网络层（Netfilter / nftables）</td>
<td>运行在 <a href="/clients/openwrt/">OpenWrt</a> 或 Linux 网关的防火墙层，利用 <code>iptables</code> / <code>nftables</code> 将局域网内其他设备发出的流量无感重定向至 Mihomo 或 sing-box</td>
<td>Redirect 仅支持 TCP；TProxy 可同时透明接管局域网设备的 TCP 与 UDP</td>
<td><strong>优势：</strong>电视盒子、游戏主机（PS5/Switch）、Apple TV 等无法安装代理 App 的设备无需任何配置即可全局或分流使用。<br><strong>盲区：</strong>对路由器 CPU 单核性能与内存要求较高，且必须妥善处理局域网 DNS 劫持与 IPv6 防泄漏，否则会出现跨设备断流。</td>
</tr>
</tbody>
</table>
</div>

## 四、DNS 解析机制与分流规则引擎：防止泄漏、绕路与缓存污染

代理链路上约 40% 的「打开网页慢」问题，其实并非发生在数据传输阶段，而是卡在<strong>首包前的 DNS 解析阶段</strong>。DNS 系统的核心设计目标必须在三个相互冲突的指标间取得平衡：<strong>零隐私泄漏</strong>（境外域名绝不发往国内运营商 DNS）、<strong>最优 CDN 就近调度</strong>（国内域名必须拿到国内 CDN IP、境外域名必须让境外落地服务器去解析或返回当地 CDN IP），以及<strong>极低首包耗时</strong>。

### 1. Redir-Host 与 Fake-IP 的底层机制差异

在 <strong>Redir-Host</strong> 模式下，客户端收到应用发起的域名请求后，代理内核必须先阻塞等待远程安全 DNS（如 DoH / DoT）或本地直连 DNS 返回真实的 IP 地址，随后依据域名和返回的 IP 判断走 <code>DIRECT</code> 还是 <code>PROXY</code>。这种方式的优点是操作系统与浏览器拿到的都是真实 IP，对少数校验连接真实目标 IP 的专业软件友好；缺点是每次访问冷门域名都要先经历一轮完整的 DNS 往返，叠加握手时间。

在 <strong>Fake-IP</strong> 模式下（Mihomo 与 sing-box 均提供完善支持），当设备向代理内核查询一个未被规则直接放行的域名时，内核会<strong>瞬间（&lt; 1ms）返回一个来自保留测试网段（<code>198.18.0.0/16</code>）的虚假 IP</strong>，同时在内部哈希表中记录「<code>198.18.x.y</code> ↔ 真实域名」的映射关系。应用立即向该虚假 IP 发起 TCP 连接，代理内核截取后直接把<strong>原始域名字符串</strong>打包进 VLESS 或 Trojan 请求头发送给境外节点，由境外服务器在落地机房当地完成真实 DNS 解析并就近访问 CDN。这不仅消除了本地 DNS 等待耗时，还彻底杜绝了境外域名在本地被运营商污染的风险。

### 2. Fake-IP 的工程副作用与规避清单

Fake-IP 并非毫无代价，在以下四种场景中必须通过 <code>fake-ip-filter</code> 白名单或切换模式加以控制：
<ul>
  <li><strong>局域网与内网域名访问：</strong>将 <code>&#42;.local</code>、<code>&#42;.lan</code>、<code>&#42;.corp</code> 及路由器管理域名加入过滤名单，防止设备把内网服务解析成 <code>198.18.x.x</code> 导致无法连接打印机或 NAS。</li>
  <li><strong>NTP 时间同步与 STUN 探测：</strong><code>time.&#42;.com</code>、<code>pool.ntp.org</code> 及部分游戏联机 STUN 服务器依赖真实 UDP 源地址返回，建议放入 <code>fake-ip-filter</code> 直连真实解析，避免节点测速或证书校验因系统时间偏移失败。</li>
  <li><strong>关闭代理后的残留缓存：</strong>由于系统或浏览器会缓存 <code>198.18.0.0/16</code> 的解析结果，断开代理后数分钟内部分网页可能报无法连接；规范的客户端退出流程应自动刷新系统 DNS 缓存。</li>
  <li><strong>国内分流域名命中原则：</strong>建议配置基于 <code>geosite:cn</code> 与国内运营商 DoH（如 <code>223.5.5.5</code> / <code>119.29.29.29</code>）的 <code>nameserver-policy</code>，确保国内访问始终拿到本地运营商最近节点，避免出现淘宝、B站或微信走代理或被解析到海外 CDN 的绕路现象。</li>
</ul>

## 五、网络核心性能与计费指标全景词典（口径与数学边界）

在阅读 <a href="/evidence/">24 份实测截图</a>、各机场官网文案以及客户端测速面板时，不同工具展示的字段含义往往大相径庭。下表按工程定义逐一厘清全部高频指标与误读陷阱：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>指标名称</th>
<th>技术定义与计算方法</th>
<th>工具常见展示形式</th>
<th>常见误读与真实边界</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>ICMP Ping / TCP Ping</strong></td>
<td>本地到代理入口服务器 IP 的往返时间（ICMP Echo 或 TCP SYN-ACK）</td>
<td>部分面板测速或节点列表初步连通性数字</td>
<td>在 IEPL/BGP 中转架构下，它只度量「你家到国内深圳/上海入口机房」的延迟，完全不包含跨海到达香港、日本、美国落地机的真实耗时，切忌当作端到端体验指标。</td>
</tr>
<tr>
<td><strong>TLS RTT / 握手延迟</strong></td>
<td>客户端完成 TCP＋TLS 1.3 加密握手或节点链路首次往返所耗时间</td>
<td>测速机器人快照中的连接耗时列</td>
<td>比 ICMP Ping 更真实，但如果代理节点复用了预热长连接或握手终止在入口端，依然可能低于真实穿透到海外源站的时间。</td>
</tr>
<tr>
<td><strong>HTTPS 延迟（URL-Test）</strong></td>
<td>通过代理隧道向目标测试站点（如 <code>cp.cloudflare.com</code> 或 <code>gstatic.com/generate_204</code>）发起完整 HTTP/HTTPS 请求拿到响应码耗时</td>
<td>Clash / sing-box / Shadowrocket 节点列表右侧毫秒数字（如 145ms）</td>
<td><strong>最贴近日常打开网页首屏感知</strong>。注意不同客户端测速地址与并发上限不同，跨软件的毫秒数值不能直接拿来绝对对比。</td>
</tr>
<tr>
<td><strong>单线程速度 vs 32 线程速度</strong></td>
<td>同时开启 1 条 TCP 流下载与同时建立 32 条并行 TCP 流下载的总吞吐率</td>
<td>光速云 2026-08-19 VLESS 图标注「单线程」；2026-08-11 快狸/宇宙云图与 2026-07 补充图使用 <code>A11-32</code>「32线程」；三网图使用「线程=6」</td>
<td><strong>核心坑点：</strong>单线程暴露单条 TCP 流在长距离高延迟下的 BBR/Cubic 窗口上限，最真实反映 4K 单流播放与大文件单链接下载；32 线程可叠加拉满共享大带宽管道，数据往往极其亮眼，但两者绝对不能跨图直接比较。</td>
</tr>
<tr>
<td><strong>平均速度 vs 最高速度（Peak）</strong></td>
<td>测试窗口（通常 5–10 秒）内总字节数除以时间 vs 采样周期内瞬时最大吞吐</td>
<td>MIAOSU / MAI-TEST-BOT 图表中的数值列与柱状波形条</td>
<td>若「最高速度」达到 500Mbps 而「平均速度」仅 80Mbps，且波形呈现前 2 秒飙升、后 6 秒断崖下跌，说明节点存在突发缓存限速或 QoS 惩罚机制，长视频极易卡顿。</td>
</tr>
<tr>
<td><strong>标称端口带宽（如 2.5Gbps / 9Gbps）</strong></td>
<td>服务器物理网卡速率或机房接入端口理论峰值上限</td>
<td>品牌介绍中的「最高 2.5Gbps」或测速后端标记 <code>@2Gbps</code> / <code>9Gbps</code></td>
<td>服务器侧 2.5Gbps 端口由该节点全部在线用户共享，而非单用户独享承诺；9Gbps 则是珠海联通测速后端机器自身的上行能力标签。</td>
</tr>
<tr>
<td><strong>流量倍率（Multiplier）</strong></td>
<td>实际消耗套餐配额 ＝ 原始传输流量 × 节点倍率系数</td>
<td>节点名称后缀如 <code>[1x]</code>、<code>[2x]</code>、<code>[0.5x]</code> 或品牌规则表</td>
<td>部分机场虽标注单价便宜，但主力 IEPL 或稀缺地区节点设为 2× 甚至 5× 倍率，实际可用有效流量会直接腰斩；核对预算时必须按实际常用节点倍率折算。</td>
</tr>
<tr>
<td><strong>UDP NAT 类型</strong></td>
<td>客户端经由代理落地机向 STUN 服务器探测到的 UDP 端口映射行为分类</td>
<td><code>FullCone</code>（NAT1）、<code>RestrictedCone</code>（NAT2）、<code>PortRestricted</code>（NAT3）、<code>Symmetric</code>（NAT4）、<code>Unknown</code></td>
<td>游戏联机、P2P 与 WebRTC 视频通话依赖 <code>FullCone</code>；<code>Unknown</code> 仅代表当次测速脚本未能在超时窗口内探测出明确类型，并不等同于完全阻断 UDP。</td>
</tr>
</tbody>
</table>
</div>

## 六、八大高发反直觉技术误区与现场排障逻辑

结合机场盟整理的用户反馈与 24 份实测样本中的异常记录，以下八类误区是导致新手用户「买了套餐却用不好」的最主要原因：

1. <strong>误区一：「同一个机场，为什么 Windows 很快但 iPhone 很慢或连不上？」</strong> — 桌面端往往运行最新 Clash Verge Rev / v2rayN（内置新版本 Mihomo 或 Xray-core），而移动端如果使用了多年未更新的旧版代理 App 或不支持 Reality/AnyTLS 的旧客户端，会导致回退到低效节点或握手超时。
2. <strong>误区二：「节点延迟只有 25ms，看 4K 视频却一直转圈缓冲」</strong> — 25ms 往往是深圳/广州地区到香港节点的近距离 RTT，但 4K 流媒体吞吐受制于单线程传输窗口与瞬间丢包率。只要晚高峰出现 1.5% 的跨网微丢包，传统 TCP 拥塞算法就会把单流吞吐腰斩至几 Mbps。
3. <strong>误区三：「买了某品牌最便宜的 99 元年付或 25 元月付，就以为能用上它宣传的 680 元独享原生 IP」</strong> — 独享原生 IP 与独立带宽在任何正规架构中都具备高昂的 IPv4 租赁与 ASN 维护成本，必须严格隔离到对应定制档位（如光速云仅 680 元/月定制套餐含独享原生 IP）。普通共享节点即便使用原生 IP 段，也会因数百人并发访问同一目标平台而共享风控额度。
4. <strong>误区四：「两家机场都宣传自己是 IEPL 专线，速度应该差不多」</strong> — IEPL 只是链路层封装形态的统称。甲品牌可能采购深圳移动入口配 10Gbps 低超售端口，乙品牌可能采购边缘机房廉价入口并塞入数倍并发用户。更详尽的物理隔离分析见 <a href="/network/iepl-vs-iplc/">IEPL 与 IPLC 对比专页</a>。
5. <strong>误区五：「订阅链接导入成功且测速有数字，但打开 AI 工具提示所在地区不支持或要求反复验证」</strong> — 客户端测速一般只检查到 Google/Cloudflare 的 HTTP 204 连通性，完全不检验目标 AI 平台的 ASN 声誉与地理定位数据库。在 2026-08-19 光速云解锁图与 2026-07-18 无忧链接解锁图中均可观察到，节点通畅与 ChatGPT/Gemini/YouTube 是否送中或解锁之间不存在必然绑定。
6. <strong>误区六：「打开全局模式（Global）一定比规则模式（Rule）更稳更快」</strong> — 全局模式会把微信、支付宝、国内网盘与国内视频网站流量全部送去境外绕一圈再回来，不仅白白消耗宝贵配额（尤其是 147 元 247GB 这类一次性总额套餐），还会触发国内风控异常登录提醒，甚至因为境外节点回国内带宽拥塞导致国内网站打不开。
7. <strong>误区七：「在测速图里看到某节点显示 0.00B 或 1.60KB，就断定整个品牌跑路或完全不可用」</strong> — 任何多节点机场（尤其是 50 至 70 个节点的综合订阅）在单次自动化批测中，都可能因为个别落地机恰好重启维护、上游临时拔线或单线程探测超时而出现 0B 样本（例如本站如实保留的光速云 2026-08-19 美国 02 1.60KB 样本、广西移动图德国 01 低速样本、微风网络 2026-07 台湾 02 0.00B 样本）。评估节点池应看整体可用率（如 68/70 有效）与主力亚太节点表现，而非拿单节点故障等价于全站失效。
8. <strong>误区八：「开启了 IPv6 就能提升代理网速」</strong> — 绝大多数家庭宽带虽然分配了原生公网 IPv6，但大量中转机场的国内入口或境外节点并未完整打通 IPv6 隧道。如果客户端没有正确接管或屏蔽 IPv6 出站，浏览器优先请求目标网站的 AAAA 记录时，IPv6 数据包会直接绕过代理发往国内运营商，不仅导致代理失效，还会把真实地理 IPv6 地址暴露给 AI 与流媒体风控系统。

## 七、用户自助架构排查与购前技术审计清单

无论是准备首次选购订阅，还是正在排查现有网络卡顿问题，建议按以下五个步骤逐层缩小故障域，避免盲目更换品牌或重装系统：

<ul>
  <li><strong>第一步（核验客户端与内核版本）：</strong>打开客户端设置页确认底层内核为 Mihomo、Xray-core 或 sing-box 的较新发行版（支持 VLESS Reality、Hysteria 2 与 AnyTLS），检查机场后台下发的订阅类型是否与客户端原生匹配；具体设备选型可参考 <a href="/clients/">28 款客户端中心</a>。</li>
  <li><strong>第二步（验证接管边界与 IPv6 状态）：</strong>确认浏览器与命令行/AI 客户端是否被正确接管；对于需要覆盖 CLI 或桌面应用的场景开启 TUN 模式，并在排查 AI 风控或网页异常时先临时关闭本地 IPv6 或在内核配置中设置 <code>ipv6: false</code> 对照验证。</li>
  <li><strong>第三步（校验 DNS 策略与规则集）：</strong>在代理日志中观察访问目标域名时究竟命中了 <code>DIRECT</code>、<code>PROXY</code> 还是 <code>REJECT</code>，确认国内常用域名走直连且境外域名由远程节点完成解析，无明文 53 端口泄漏。</li>
  <li><strong>第四步（拆分延迟与吞吐测试时段）：</strong>切勿只在凌晨或工作日上午测速，务必在晚高峰 20:30–22:30 使用本地真实宽带进行单线程下载与 4K 流媒体拖拽测试，观察是否有明显的波形衰减与高丢包。</li>
  <li><strong>第五步（核对套餐权益与账期真实口径）：</strong>购买前回到 <a href="/matrix/">跨品牌权益矩阵</a> 与 <a href="/portfolio/">套餐组合研究台</a>，核对 99 元/年（按年一次实付、每月 69GB 额度）与 147 元一次性（247GB 总量而非每月重置）等计费边界，并优先以最低周期月付验证本地宽带相容性。</li>
</ul>

## 常见问题与深度核验（AEO）

### Clash Verge Rev、v2rayN、Shadowrocket 这些软件名称是代理协议还是图形界面前端？

它们都是图形界面（GUI）客户端，而不是传输协议本身。真正负责加密封装、握手与规则分流的是底层网络内核，例如 Mihomo（Clash.Meta）、Xray-core 与 sing-box。同一款 GUI 如果内置了过旧的内核版本，即使名称一致，也可能无法解析 Reality、Hysteria 2 或 AnyTLS 等较新的节点参数。

### 为什么开启了系统代理，终端命令行、Docker 或部分桌面游戏依然走直连而不走代理？

系统代理本质上只是在操作系统网络设置中写入一个本地 HTTP 或 SOCKS5 监听端口地址，只有主动读取系统代理环境变量或系统配置的应用程序才会将流量送入该端口。大量 CLI 工具、编译器包管理器、游戏客户端及底层系统服务默认忽略系统代理；此时必须切换至基于虚拟网卡的 TUN 模式，在 IP 层接管全系统出站流量。

### 延迟测试里的 ICMP Ping、TCP RTT、TLS RTT 与 HTTPS URL-Test 有什么本质区别？

ICMP Ping 仅测试到达入口服务器三层 IP 的回声响应，极易在 BGP 中转入口上显示极低假象；TCP RTT 度量三次握手耗时；TLS RTT 包含加密握手往返，但仍未穿透至境外目标源站；HTTPS URL-Test（例如访问 generate_204）才包含从本地经过专线、落地机直至真实目标网站的完整首包延迟，最贴近浏览网页的真实体感。

### 套餐标注的 2.5Gbps 或测速节点上的 9Gbps 带宽，为什么到个人设备上达不到这个速度？

服务商资料中标称的 2.5Gbps 通常是单台入口或出口服务器的物理网卡或上行端口理论上限，而 9Gbps 常见于专业测速机房（如珠海联通测速后端）的本地接入带宽。个人用户的实际速率同时受限于家庭宽带签约带宽、路由器转发性能、单线程 TCP 窗口与丢包率约束，以及高峰期同节点多用户的并发共享竞争。

### 什么是流量倍率（例如 1×、2×、0.5×）？为什么实际消耗与套餐总流量有时对不上？

流量倍率是机场计费系统对不同节点消耗配额施加的乘数规则。例如 1× 倍率下下载 10GB 文件扣除 10GB 配额；若某稀缺原生 IP 或特定专线节点标注 2× 倍率，下载 10GB 就会按 20GB 扣除。相反，0.5× 或低倍率节点常用于大流量冷备或历史节点分流。购买前必须核实倍率规则与重置周期。

### 为什么普通共享节点显示支持 ChatGPT 或 Gemini，实际使用时仍可能触发验证或降智？

节点可用性取决于出口 IP 的 ASN 类型、历史滥用评分、并发请求密度以及目标风控策略的动态调整。多人共享节点在高并发下极易因同一出口 IP 触发 Cloudflare 质询或 OpenAI 频率限制，甚至出现部分地区节点可访问而另一部分失败的情况（如光速云 2026-08-19 解锁快照亦提示视节点而定）。高隔离要求需评估独立原生 IP 定制方案。

### DNS 泄漏是如何发生的？Fake-IP 模式和 Redir-Host 模式应该如何选择？

当设备在系统层面直接向国内运营商默认 DNS（如 114.114.114.114 或 ISP 分配地址）解析境外域名时，就会暴露访问意图并拿到污染或非最优 CDN 地址，形成 DNS 泄漏。Redir-Host 直接返回真实 IP 或上游 DNS 结果，兼容性好；Fake-IP 则为域名分配 198.18.0.0/16 保留段虚拟 IP，省去本地首轮 DNS 等待从而显著降低延迟，但可能污染本地系统 DNS 缓存或与企业内网 VPN 冲突。

### 在同一份客户端配置文件中，为什么把节点地区写成香港却在 Google 搜索时跳转到中国内地界面？

这种现象称为 IP 送中。它与客户端内核或传输协议无关，而是该境外落地服务器所持有的公网 IP 地址段被 Google 等地理定位数据库判定归属于中国大陆（CN）。在本站归档的 2026-07-18 无忧链接实测截图中，香港 HKG-01 节点就保留了 YouTube 送中(CN) 的真实异常样本。

### IEPL、IPLC、BGP 中转与直连线路之间是什么关系，BGP 和专线是互斥的吗？

并非互斥。BGP 多线调度主要优化用户本地电信、联通、移动宽带接入国内入口机房的第一跳互联质量；而 IEPL 与 IPLC 解决的是国内入口机房到境外落地机房之间的跨境传输通道稳定性。直连线路则省略国内入口机房，由本地宽带直接穿越公网国际出口访问海外服务器，成本低但在晚高峰极易受到公网拥塞与丢包影响。

### 学习代理网络技术时，如何配合机场盟的图谱、矩阵与证据中心进行交叉核验？

建议遵循四步核验路径：先在网络技术百科厘清内核、协议、线路与 IP 层级边界；再通过实体关系图谱（M-Graph）确认目标品牌、套餐、内核与证据之间的有源关联；随后在跨品牌权益矩阵核对价格周期与限制条件；最后到事实证据中心与性能研究面板查看原始测速快照的时间戳、线程数与局限披露。
