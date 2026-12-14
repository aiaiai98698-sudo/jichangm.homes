---
title: "代理客户端中心（M-Connect）｜28份软件档案与6平台兼容指南"
description: "完整收录 Windows、macOS、Android、iOS/iPadOS、Linux 及 OpenWrt 共 28 份主流代理客户端档案与官方入口，深度剖析 GUI 客户端、底层网络内核（Mihomo/sing-box/Xray）、传输协议与机场订阅格式四层解耦架构，提供分流模式、安全验真与排障决策指南。"
h1: "M-Connect 代理客户端中心：28 份跨平台软件档案与兼容查询"
shortTitle: "客户端中心"
schemaType: "CollectionPage"
categoryBadge: "M-Connect 客户端库"
handcrafted: true
wordCount: 11107
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "安装代理客户端后就能直接科学上网吗，客户端软件包含节点流量吗？"
    a: "不能。客户端软件与机场节点订阅服务属于两类完全独立的实体。无论是开源免费的 Clash Verge Rev、v2rayNG，还是 App Store 付费购买的 Shadowrocket、Surge 5，软件本身仅提供本地路由调度与协议握手能力，均不包含任何服务器节点或流量额度；用户仍需另行配置合法合规的机场订阅或自建节点参数。"
  - q: "为什么同一个机场的 VLESS 协议节点，在部分客户端可以连接而另一部分客户端导入报错？"
    a: "因为「协议名称相同」并不等同于「订阅格式与内核传输参数完全兼容」。例如旧版 Clash（原仓库已归档）不支持 VLESS、Reality 与 Hysteria 2，必须切换为基于 Mihomo 内核或 sing-box 内核的新一代客户端；此外，部分机场下发的订阅链接包含专属字段或加密格式，也要求客户端版本保持在最新维护分支。"
  - q: "Clash YAML、sing-box JSON 和通用 Base64/URI 订阅格式之间有什么本质区别？"
    a: "Clash YAML 是基于文本规则集与策略组的配置描述格式，适合在 Mihomo、Stash 等客户端中进行策略组测速与精细规则覆写；sing-box JSON 则面向全协议统一路由架构，配合编译后的二进制 .srs 规则集可大幅降低移动端与路由器的内存占用；通用 Base64/URI 仅携带节点连接信息，不含高级分流规则，常用于 v2rayN、v2rayNG 等节点管理型客户端。"
  - q: "系统代理（System Proxy）、TUN 虚拟网卡与透明网关（TProxy）三种模式该如何选择？"
    a: "系统代理仅通过操作系统代理设置接管遵循 HTTP/SOCKS 环境变量的浏览器及桌面软件，配置最轻量且不影响局域网设备；TUN 模式通过创建虚拟网卡在三层网络层接管全部 TCP/UDP 流量，适合终端命令行、游戏与不读取系统代理的应用；透明代理（如 OpenWrt 下的 TProxy）运行在路由器或 Linux 网关上，可无感覆盖同一局域网下的电视、主机与物联网设备。"
  - q: "如果选择的机场服务商明确表示「仅限专属客户端、不提供订阅链接」，还能使用本中心收录的第三方客户端吗？"
    a: "通常无法使用。根据机场盟第三方客户端兼容矩阵记录，Firefly、灵猫网络、闪跃、全球云等品牌明确注明采用专属客户端且不提供标准订阅链接，快狸也仅对特定一次性档位开放第三方订阅。若您必须在 OpenWrt 软路由、Linux 无头服务器或 Apple TV 上使用，购买套餐前务必确认该品牌支持标准 Clash YAML 或 sing-box 订阅导出。"
  - q: "跨平台五端全覆盖的 Hiddify、Karing 和 Clash Mi 该如何区分选型？"
    a: "三者均覆盖 Windows、macOS、Android、iOS/iPadOS 与 Linux 五大平台，但技术路线不同：Hiddify 围绕 sing-box 与多协议快速导入设计，开箱即用程度高；Karing 同属 sing-box 生态，强调多订阅合并与 Clash/sing-box 混合路由规则；Clash Mi 则直接基于 Mihomo 内核与标准 YAML 配置，适合习惯传统 Clash 规则体系与覆写语法的跨端用户。"
  - q: "为什么官方档案特别警告不要从第三方下载站或未经核验的 Google Play 同名应用安装客户端？"
    a: "在开源代理工具生态中，存在大量伪造官方仓库、打包恶意木马或劫持商店同名包名的供应链风险。例如 NekoBox for Android 原项目已在 2026-11-21 归档且曾出现同名 Google Play 版本被第三方控制的警告，OneClick 与 sing-box 也均存在同类高仿应用。下载前必须核对本页面收录的官方 GitHub 仓库路径、App Store 应用 ID 与发布者签名。"
  - q: "在苹果 iOS 与 macOS 设备上购买或使用客户端时，有哪些最容易踩坑的授权差异？"
    a: "第一，App Store 付费软件按区域与设备生态授权，例如 Surge 5（iOS）与应用内购授权并不会自动解锁独立分发的 Surge Mac 桌面版；第二，Mac 版 Surge 并不在 Mac App Store 分发而需从开发者官网核对；第三，iOS 的 NetworkExtension 隧道扩展存在约 50MB 内存上限，导入超大文本规则集极易导致断流重启。"
  - q: "在 GitHub 上看到 FlClash 或 Mihomo Party 出现仓库跳转或更名提示，是否意味着软件停更或换了假作者？"
    a: "不一定，但必须严格核验官方跳转目标。根据本库档案核查，FlClash 原仓库 chen08209/FlClash 访问后会跳转至 concord-net/FlClash；而原 Mihomo Party 已更名为 Clash Party 并通过 mihomo-party-org/clash-party 发布。迁移或升级前应备份本地配置文件并核对 Release 资产签名，切勿轻信搜索引擎广告中的第三方镜像站。"
  - q: "OpenWrt 软路由插件 OpenClash、PassWall2、Nikki 与 HomeProxy 可以直接混装在同一台路由器上吗？"
    a: "强烈不建议同时启用多个透明代理插件。多个插件会竞争劫持防火墙规则（nftables/iptables）与上游 DNS 端口（如 dnsmasq 53 端口），极易导致断网或路由死循环。同时应严格核对固件条件：例如 Nikki 要求 OpenWrt 24.10 及以上与 firewall4，而 HomeProxy 明确面向 ImmortalWrt 的 ARM64/AMD64 设备。"
---

# M-Connect 代理客户端中心：28 份跨平台软件档案与兼容查询

<strong>核心结论（Answer-First）：</strong> 本站客户端中心（M-Connect）完整收录覆盖 <strong>Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt</strong> 六大平台的 <strong>28 份代理客户端软件档案</strong>。在技术架构上，决定代理链路能否正常工作的并非单一软件名称，而是「<strong>GUI 交互壳 × 网络内核（Mihomo / sing-box / Xray / v2fly） × 传输协议 × 机场订阅下发格式</strong>」四层因素的精确匹配。所有客户端软件（无论开源免费或商店付费）均<strong>不包含任何服务器节点或机场流量</strong>；用户在选型时，必须先确认目标机场是否开放第三方订阅（参考 <a href="/matrix/clients/">第三方客户端兼容专题</a>），再依据自身操作系统、CPU 架构与规则需求匹配对应软件，并严格通过官方仓库或应用商店原始 ID 安装，拒绝任何来历不明的第三方镜像或修改版。

<strong>实体治理声明：</strong> 「机场盟」中的「盟」指代公开知识关联与标准口径对齐，而非任何商业联盟。客户端软件是运行在您本地设备上的配置与连接工具，与机场节点订阅服务属于两类完全独立的实体。软件免费开源或付费授权均<strong>不包含节点流量</strong>；同理，两个客户端使用相同协议名称也<strong>不自动保证</strong>与某家机场订阅格式兼容。本站仅链接至官方仓库或应用商店线索，绝不提供任何破解版或第三方来历不明的安装包。

<CompatibilityMatrix />

## 六大操作系统平台入口

请根据您当前需要部署的网络终端与硬件环境，进入对应的操作系统平台专题页，查看该平台下全部适配客户端的架构差异、权限配置、防火墙规则与排障指南：

<div class="mosaic-grid-3">
  <a href="/clients/windows/" class="mosaic-panel" style="display:block;"><strong>Windows 客户端（10 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing 等与 Wintun/服务模式指南</span></a>
  <a href="/clients/macos/" class="mosaic-panel" style="display:block;"><strong>macOS 客户端（11 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">Surge Mac、sing-box (SFM)、Clash Verge Rev 等与 Apple Silicon 权限排查</span></a>
  <a href="/clients/android/" class="mosaic-panel" style="display:block;"><strong>Android 客户端（8 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">v2rayNG、Clash Meta for Android、FlClash 等与 APK ABI/分应用代理</span></a>
  <a href="/clients/ios/" class="mosaic-panel" style="display:block;"><strong>iOS / iPadOS 客户端（11 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">Shadowrocket、Stash、Quantumult X、Surge 5、sing-box (SFI) 与外区商店条件</span></a>
  <a href="/clients/linux/" class="mosaic-panel" style="display:block;"><strong>Linux 客户端（10 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">v2rayA、sing-box Desktop、Clash Verge Rev 与 systemd/TUN/TProxy 部署</span></a>
  <a href="/clients/openwrt/" class="mosaic-panel" style="display:block;"><strong>OpenWrt 软路由（4 款）</strong><br/><span class="mosaic-muted" style="font-size:13px;">OpenClash、PassWall2、Nikki、HomeProxy 与 fw4/ImmortalWrt 兼容指南</span></a>
</div>

## 一、四层技术解耦模型：GUI 软件、底层内核、协议与订阅格式

新手在配置网络工具时最常犯的错误，是将「客户端界面软件」「底层网络内核」「代理传输协议」和「机场订阅链接」混为一谈。事实上，现代代理基础设施已经高度模块化，理解以下四层解耦模型，能够直接解决 90% 以上的“导入失败”“节点超时”或“换了软件不能用”的困惑。

### 1. 第一层：GUI 交互壳与平台封装（控制面）

您日常点击图标打开的 Clash Verge Rev、FlClash、v2rayN、Stash 或 OpenClash，本质上属于<strong>图形控制面（GUI）或 LuCI Web 管理面</strong>。它们负责的任务包括：定期从机场服务器拉取订阅文本、解析剩余流量与到期时间响应头（<code>Subscription-Userinfo</code>）、提供策略组延迟测速界面、修改操作系统代理设置或调用系统级虚拟网卡权限、以及将用户的分流偏好（例如“国内直连、特定域名走代理”）写入配置文件。单就 GUI 而言，并不直接参与加密数据的封装与发送。

### 2. 第二层：核心引擎（数据面 Core）

真正监听本地端口（如 <code>127.0.0.1:7890</code> 或 <code>10808</code>）、解析 DNS 请求、匹配路由规则树并与远程代理服务器进行 TLS 握手和数据包加密传输的，是后台运行的核心二进制程序。当前全平台主流生态主要收敛为四大内核家族：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>内核家族</th>
  <th>核心定位与演进背景</th>
  <th>典型搭载客户端（以本库档案为准）</th>
  <th>主要配置格式与规则特性</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Mihomo（原 Clash.Meta）</strong></td>
  <td>承接已归档原版 Clash 生态的开源增强内核，补齐了 VLESS、Reality、Hysteria 2、TUIC 与 AnyTLS 等现代协议支持</td>
  <td>Clash Verge Rev、FlClash、Clash Mi、Clash Party、Clash Meta for Android、OpenClash、Nikki</td>
  <td>使用可读性强的 Clash YAML 格式，支持 <code>rule-providers</code>、<code>MRS</code> 二进制规则集、<code>Fake-IP</code> 与多级策略组</td>
</tr>
<tr>
  <td><strong>sing-box</strong></td>
  <td>新一代统一通用代理平台内核，采用单一 Go 代码库原生支持全协议栈、TUN、DNS 路由与极低内存占用</td>
  <td>sing-box 官方全端（SFI/SFM/SFA/Desktop）、Hiddify、Karing、HomeProxy、v2rayN（可选核心）、PassWall2（可选核心）</td>
  <td>原生使用结构严谨的 sing-box JSON 配置，配合编译后的 <code>.srs</code> 二进制规则集，在 iOS 与低内存路由器上具备显著优势</td>
</tr>
<tr>
  <td><strong>Xray-core / v2fly</strong></td>
  <td>专注 VLESS、VMess、Trojan、Shadowsocks 与 XTLS Vision / Reality 流控协议的高性能基础内核</td>
  <td>v2rayN、v2rayNG、v2rayA、PassWall2（可选核心）、Hiddify（多核心支持）</td>
  <td>原生使用 Xray JSON 配置，桌面与移动端多搭配 Base64 / 通用 URI 节点列表导入后在本地自动生成路由文件</td>
</tr>
<tr>
  <td><strong>独立闭源商业内核</strong></td>
  <td>由 iOS/macOS 商业工具团队独立研发的网络栈，强项在于 HTTP/HTTPS 请求重写、MitM 解密调试与脚本自动化</td>
  <td>Surge 5、Surge Mac、Quantumult X、Shadowrocket、Stash（自研 Clash 协议兼容引擎）</td>
  <td>各自拥有专用 INI/CONF 配置格式（如 Surge <code>.conf</code>、圈X <code>.conf</code>），其中 Stash 专为兼容 Clash YAML 风格配置而设计</td>
</tr>
</tbody>
</table>
</div>

### 3. 第三层：传输协议与传输层参数

如 <a href="/network/protocols/">主流代理协议技术详解</a> 所述，机场套餐档案中常标注 <code>VLESS</code>、<code>Trojan</code>、<code>Shadowsocks</code>、<code>VMess</code>、<code>Hysteria 2</code> 或 <code>AnyTLS</code>。但“同名协议”背后还隐藏着极其关键的传输层参数差异：例如同为 VLESS，节点可能采用 <code>TCP + TLS</code>、<code>WebSocket + TLS</code>、<code>gRPC</code>、<code>XTLS-Vision + Reality</code> 等不同组合，且需要校验 <code>uTLS</code> 指纹（如 Chrome/Safari 指纹模拟）、<code>flow</code> 流控字段以及 <code>ALPN</code>。如果客户端内嵌的内核版本过于陈旧（例如某些停止更新超过两年的老旧安装包），即使订阅里写着支持的协议名称，握手阶段依然会报错。

### 4. 第四层：机场订阅下发格式与 UA 协商机制

当您在客户端中粘贴一条机场提供的标准订阅链接并点击更新时，客户端会向机场面板发送 HTTP GET 请求，并在请求头中附带自己的 <code>User-Agent（UA）</code> 标识（例如 <code>clash-verge/v2.x</code>、<code>Mihomo</code>、<code>Shadowrocket</code> 或 <code>sing-box</code>）。成熟的服务端订阅转换接口会根据识别到的 UA 动态下发对应格式：若无法识别 UA，则可能回退为仅包含节点 Base64 字符串的纯文本，或提示需要使用订阅转换工具（注意：使用在线第三方订阅转换会暴露您的节点密钥与订阅令牌，敏感场景应优先使用机场原生下发格式或本地自建转换服务）。

## 二、28 份代理客户端全景档案对照表

下表依据本站 <code>data/clients.json</code> 汇总全部 <strong>28 款客户端</strong> 的平台覆盖、内核与技术焦点、比较参照及官方项目/商店入口。点击任意「官方入口」将前往项目官方仓库或 Apple App Store 原始产品页，本站绝不提供未经核实的第三方镜像。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>序</th>
  <th>客户端名称</th>
  <th>覆盖平台</th>
  <th>核心技术主题与架构特征</th>
  <th>同类对比参照</th>
  <th>官方入口</th>
</tr>
</thead>
<tbody>
<tr><td>#01</td><td><strong>Clash Verge Rev</strong></td><td>Windows / macOS / Linux</td><td>Mihomo、Clash YAML、系统代理与 TUN 服务模式</td><td>Clash Party、FlClash</td><td><a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#02</td><td><strong>v2rayN</strong></td><td>Windows / macOS / Linux</td><td>支持 Xray、sing-box 等多核心切换与节点管理</td><td>Clash Verge Rev、Hiddify</td><td><a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#03</td><td><strong>FlClash</strong></td><td>Windows / macOS / Android / Linux</td><td>基于 ClashMeta 的跨平台规则管理与统一界面（由原仓库跳转至现仓库）</td><td>Clash Verge Rev、Clash Meta for Android</td><td><a href="https://github.com/concord-net/FlClash" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#04</td><td><strong>Clash Nyanpasu</strong></td><td>Windows / macOS / Linux</td><td>桌面端多内核管理、配置增强与链式迁移</td><td>Clash Verge Rev、Clash Party</td><td><a href="https://github.com/LibNyanpasu/clash-nyanpasu" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#05</td><td><strong>Hiddify</strong></td><td>Windows / macOS / Android / iOS/iPadOS / Linux</td><td>五端覆盖、sing-box 与 Xray 多协议及一键配置导入</td><td>Karing、v2rayNG</td><td><a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#06</td><td><strong>Karing</strong></td><td>Windows / macOS / Android / iOS/iPadOS / Linux</td><td>sing-box 系跨平台客户端、多订阅合并与 Clash/sing-box 混合规则</td><td>Hiddify、Clash Mi</td><td><a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#07</td><td><strong>Clash Mi</strong></td><td>Windows / macOS / Android / iOS/iPadOS / Linux</td><td>覆盖五类系统的原生 Mihomo 内核与 Clash YAML 配置客户端</td><td>Karing、FlClash</td><td><a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#08</td><td><strong>Clash Party</strong></td><td>Windows / macOS / Linux</td><td>原名 Mihomo Party，主打简洁配置、节点覆写与便捷迁移</td><td>Clash Verge Rev、Clash Nyanpasu</td><td><a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#09</td><td><strong>v2rayNG</strong></td><td>Android</td><td>Android 经典节点管理客户端，支持 Xray 与 v2fly 核心（勿与桌面 v2rayN 混同）</td><td>Clash Meta for Android、Hiddify</td><td><a href="https://github.com/2dust/v2rayNG" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#10</td><td><strong>Clash Meta for Android</strong></td><td>Android</td><td>Android 规则隧道应用（包名 <code>com.github.metacubex.clash.meta</code>）</td><td>FlClash、v2rayNG</td><td><a href="https://github.com/MetaCubeX/ClashMetaForAndroid" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#11</td><td><strong>NekoBox for Android</strong></td><td>Android</td><td>历史客户端档案：原项目已于 2026-11-21 归档，存在 Play 商店同名包风险警告</td><td>v2rayNG、Hiddify、FlClash</td><td><a href="https://github.com/MatsuriDayo/NekoBoxForAndroid" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#12</td><td><strong>sing-box for Android</strong></td><td>Android</td><td>SFA 官方图形客户端与原生 sing-box JSON 配置</td><td>Hiddify、Karing</td><td><a href="https://sing-box.sagernet.org/clients/" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#13</td><td><strong>Shadowrocket</strong></td><td>iOS/iPadOS</td><td>俗称“小火箭”，Apple 外区商店规则代理工具，支持主流 URI 与订阅</td><td>Stash、Quantumult X</td><td><a href="https://apps.apple.com/us/app/shadowrocket/id932747118" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#14</td><td><strong>Stash</strong></td><td>iOS/iPadOS</td><td>面向苹果生态的 Clash 风格 YAML 规则、策略组与配置覆写客户端</td><td>Shadowrocket、Quantumult X</td><td><a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#15</td><td><strong>Quantumult X</strong></td><td>iOS/iPadOS</td><td>俗称“圈X”，具备高级分流规则、HTTP 请求重写、MitM 与 JS 脚本能力</td><td>Stash、Surge 5</td><td><a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#16</td><td><strong>Surge 5</strong></td><td>iOS/iPadOS</td><td>专业级移动端网络诊断、抓包调试与规则网关工具（含应用内购授权）</td><td>Quantumult X、Surge Mac</td><td><a href="https://apps.apple.com/us/app/surge-5/id1442620678" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#17</td><td><strong>sing-box for iOS</strong></td><td>iOS/iPadOS</td><td>官方 SFI 客户端，分发状态与商店名称须从 Apple 官方客户端文档核复</td><td>Hiddify、Karing</td><td><a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#18</td><td><strong>Streisand</strong></td><td>iOS/iPadOS</td><td>支持 VLESS、VMess、Trojan、Hysteria 等多协议的 iOS 免费客户端</td><td>Shadowrocket、Hiddify</td><td><a href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#19</td><td><strong>Potatso</strong></td><td>iOS/iPadOS</td><td>早期经典客户端，现商店资料标注兼容 Mihomo(Clash) 并含订阅或买断内购</td><td>Shadowrocket、Stash</td><td><a href="https://apps.apple.com/us/app/potatso/id1239860606" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#20</td><td><strong>OneClick</strong></td><td>iOS/iPadOS</td><td>轻量级 Shadowsocks/Trojan/VMess 客户端，需按产品 ID 核对开发者身份</td><td>Streisand、Shadowrocket</td><td><a href="https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#21</td><td><strong>Surge Mac</strong></td><td>macOS</td><td>专业级桌面网络调试与增强网关，官网独立分发，非 Mac App Store 上架</td><td>Surge 5、Clash Verge Rev</td><td><a href="https://nssurge.com/support/mac/release-notes/" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#22</td><td><strong>sing-box for macOS</strong></td><td>macOS</td><td>官方 SFM 客户端，提供 Apple 原生配置体验与独立分发包</td><td>Clash Verge Rev、sing-box for Desktop</td><td><a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#23</td><td><strong>v2rayA</strong></td><td>Linux / Windows / macOS</td><td>Web 管理界面客户端，适合无桌面环境的 Linux 主机与部分透明代理网关</td><td>v2rayN、OpenClash</td><td><a href="https://github.com/v2rayA/v2rayA" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#24</td><td><strong>sing-box for Desktop</strong></td><td>Linux / Windows</td><td>官方目录列出的桌面图形客户端，须注意与 CLI 命令行内核区分</td><td>SFA、SFM、v2rayN</td><td><a href="https://sing-box.sagernet.org/clients/" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#25</td><td><strong>OpenClash</strong></td><td>OpenWrt</td><td>面向 OpenWrt 路由器的 Clash/Mihomo 规则代理与透明网关插件</td><td>Nikki、PassWall2</td><td><a href="https://github.com/vernesong/OpenClash" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#26</td><td><strong>PassWall2</strong></td><td>OpenWrt</td><td>基于 LuCI 的多核心（Xray/sing-box）访问控制与路由分流插件</td><td>OpenClash、HomeProxy</td><td><a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#27</td><td><strong>Nikki</strong></td><td>OpenWrt</td><td>轻量级 Mihomo 透明代理插件，官方要求 OpenWrt ≥ 24.10 及 firewall4</td><td>OpenClash、PassWall2</td><td><a href="https://github.com/nikkinikki-org/OpenWrt-nikki" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
<tr><td>#28</td><td><strong>HomeProxy</strong></td><td>OpenWrt / ImmortalWrt</td><td>基于 sing-box 的路由代理插件，明确面向 ImmortalWrt 的 ARM64/AMD64 设备</td><td>PassWall2、Nikki</td><td><a href="https://github.com/immortalwrt/homeproxy" target="_blank" rel="noopener noreferrer">官方入口</a></td></tr>
</tbody>
</table>
</div>

## 三、客户端选型决策树：按设备生态与使用场景精确匹配

面对 28 款功能各异的客户端，盲目追求“热门”或同时安装多款工具只会导致端口冲突和配置混乱。您可以按照以下四步决策路径快速锁定最适合的软件组合：

### 1. 第一步：前置排除「闭源专属客户端」机场限制

在挑选第三方客户端之前，请先确认您计划使用的机场是否允许导出标准订阅链接。根据本站 <a href="/matrix/clients/">第三方客户端兼容专题</a> 的核查记录：
- <strong>明确支持或主要兼容第三方订阅的品牌：</strong> 例如 <a href="/brands/guangsuyun/">光速云</a>（资料记录支持自研客户端及 Clash、Shadowrocket 等订阅）、<a href="/brands/xingdaomeng/">星岛梦</a>、<a href="/brands/xiaoming-cloud/">小明 Cloud</a>、<a href="/brands/kexinyun/">可信云</a> 等；但仍需注意核对具体套餐档位（如 <a href="/brands/kuaili/">快狸</a> 资料注明第三方订阅仅限一次性档位，当前月/年付档位不可默认通用；<a href="/brands/flycat/">飞猫云</a> 存在口径冲突，正文提示不默认兼容 Clash）。
- <strong>明确限定专属客户端、不提供标准订阅的品牌：</strong> 如 <a href="/brands/firefly/">Firefly</a>、<a href="/brands/lingdongcloud/">灵猫网络</a>、<a href="/brands/flashleap/">闪跃</a>、<a href="/brands/globalcloud/">全球云</a> 与 <a href="/brands/sogoyun/">SOGO 云</a>。这类服务商通常在软件内封装私有登录接口，无法导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由。

### 2. 第二步：按平台与技术偏好选择控制面软件

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>使用场景与用户画像</th>
  <th>核心诉求</th>
  <th>优先考虑方案（以官方仓库/商店为准）</th>
  <th>避坑要点与替代路径</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>桌面主力（Windows / macOS）追求稳定规则分流</strong></td>
  <td>Clash YAML 开箱即用、TUN 全局接管终端与软件、定时更新订阅</td>
  <td><a href="/clients/windows/">Clash Verge Rev</a> / <a href="/clients/windows/">Clash Party</a> / <a href="/clients/macos/">Surge Mac</a>（付费专业级）</td>
  <td>Windows 启用 TUN 需安装服务模式；macOS 下 Surge Mac 不在 App Store 分发</td>
</tr>
<tr>
  <td><strong>多协议开发者与节点调试（桌面 / 安卓）</strong></td>
  <td>快速导入单条 VLESS/Reality/Hysteria 2 分享链接、自由切换 Xray/sing-box 内核</td>
  <td><a href="/clients/windows/">v2rayN</a>（桌面）/ <a href="/clients/android/">v2rayNG</a>（安卓）</td>
  <td>注意区分 v2rayN 与 v2rayNG；单节点分享链接默认不自带国内分流大规则集，需手动开启绕过大陆规则</td>
</tr>
<tr>
  <td><strong>多端跨平台统一体验（五端全覆盖）</strong></td>
  <td>希望在手机、平板与电脑上保持接近的操作逻辑或导入相同订阅链接</td>
  <td><a href="/clients/ios/">Hiddify</a> / <a href="/clients/ios/">Karing</a> / <a href="/clients/ios/">Clash Mi</a>（均覆盖五大系统）</td>
  <td>五端界面统一不代表可一键云同步完整运行环境，iOS 端仍需核对商店地区可用性</td>
</tr>
<tr>
  <td><strong>苹果移动生态（iPhone / iPad）</strong></td>
  <td>外区商店直接下载、后台低耗电、支持规则分流或高级脚本重写</td>
  <td><a href="/clients/ios/">Shadowrocket</a>（通用高性价比）/ <a href="/clients/ios/">Stash</a>（Clash 生态）/ <a href="/clients/ios/">Quantumult X</a> / <a href="/clients/ios/">Surge 5</a></td>
  <td>必须自备非中国大陆区 Apple ID；谨慎为来历不明的脚本开启 HTTPS MitM 解密</td>
</tr>
<tr>
  <td><strong>Linux 无头服务器 / Docker 宿主机</strong></td>
  <td>无图形桌面环境、需通过局域网浏览器远程管理或开启透明网关</td>
  <td><a href="/clients/linux/">v2rayA</a> / <a href="/clients/linux/">sing-box 核心服务</a></td>
  <td>需正确配置 <code>systemd</code>、<code>CAP_NET_ADMIN</code> 权限及防止与 <code>systemd-resolved</code> 53 端口冲突</td>
</tr>
<tr>
  <td><strong>家庭 OpenWrt 软路由全屋网关</strong></td>
  <td>让 Apple TV、PS5、智能家居无感接入代理且不影响国内直连带宽</td>
  <td><a href="/clients/openwrt/">OpenClash</a> / <a href="/clients/openwrt/">PassWall2</a> / <a href="/clients/openwrt/">Nikki</a> / <a href="/clients/openwrt/">HomeProxy</a></td>
  <td>严格核对 <code>fw4 (nftables)</code> 与 <code>fw3 (iptables)</code> 固件差异，操作前必做系统配置备份</td>
</tr>
</tbody>
</table>
</div>

## 四、底层转发模式深度对比：系统代理、TUN 与透明代理

很多用户在开启客户端后依然发现“浏览器能打开网页，但终端 <code>curl</code>、<code>git</code>、Docker 或游戏客户端依然超时/直连”，这通常是混淆了三种流量接管机制的边界：

### 1. 系统代理（HTTP / SOCKS5 System Proxy）

系统代理是在操作系统网络设置中写入一个本地监听地址（例如 <code>127.0.0.1:7890</code>）。客户端并不会去拦截网卡底层的数据包，而是<strong>等待应用程序主动查询并遵循系统代理设置</strong>。现代主流浏览器（Chrome、Edge、Safari、Firefox 默认或选项开启）会遵守系统代理，但绝大多数命令行工具、游戏反作弊程序、UWP 应用以及部分桌面客户端默认忽略系统代理。它的优点是零特权要求、不创建虚拟网卡、对局域网直连和内网 VPN 干扰极小。

### 2. TUN 虚拟网卡模式（Virtual Network Interface）

TUN 模式通过系统驱动（Windows 下的 Wintun、macOS/iOS 下的 <code>utun</code> / <code>NEPacketTunnelProvider</code>、Android 下的 <code>VpnService</code>、Linux 下的 <code>/dev/net/tun</code>）在操作系统内创建一块虚拟三层网卡，并将默认路由指向该网卡。所有离开本机的 IPv4/IPv6 数据包（包括不走系统代理的 TCP 与 UDP 流量）都会被虚拟网卡捕获并交由 Mihomo 或 sing-box 核心进行 DNS 嗅探（Fake-IP 或 Sniffing）和规则路由。它是游戏加速、终端开发与流媒体客户端的标配，但在桌面端需要管理员/Root 权限或安装后台服务，且可能与公司内网 VPN（如 Cisco AnyConnect、GlobalProtect）或双网卡虚拟机产生路由表冲突。

### 3. 透明代理（TPROXY / REDIRECT 网关模式）

主要运行在 Linux 网关或 OpenWrt 软路由上，利用内核防火墙的 <code>nftables</code> 或 <code>iptables</code> 将流经路由器 <code>PREROUTING</code> 与 <code>OUTPUT</code> 链的数据包直接重定向至本地核心端口。与在每台终端上运行客户端相比，透明代理实现了“局域网零客户端部署”，但对路由器 CPU 的加密算力（AES-NI / ARMv8 Crypto 指令集）、内存容错以及 DNS 防泄漏（<code>dnsmasq</code> 上游转发与 IPv6 劫持）要求最高。

## 五、供应链安全与防踩坑核验清单

由于网络代理客户端需要接管全设备流量甚至涉及本地 CA 证书信任，下载到被篡改的恶意安装包比“节点连不上”危险得多。在安装或升级任何客户端前，请逐项核对以下五条安全守则：

1. <strong>仅从原始仓库与官方商店 ID 下载：</strong> 在搜索引擎中直接搜索软件名极易命中高仿钓鱼站（尤其是带有推广标签的中文镜像下载站）。请务必核对本页表格中的官方 GitHub 仓库路径或 Apple App Store <code>idXXXXXXXXXX</code> 数字编号。
2. <strong>警惕历史归档与劫持警告：</strong> 根据本库核查，<strong>NekoBox for Android</strong> 原 GitHub 项目（<code>MatsuriDayo/NekoBoxForAndroid</code>）已于 <code>2026-11-21</code> 归档，且原资料明确记录了其 Google Play 商店同名应用曾被第三方控制的严重警告，不应再作为新用户的首选下载目标。
3. <strong>核实项目迁移与更名资产：</strong> 当遇到 <code>FlClash</code>（原 <code>chen08209/FlClash</code> 跳转至 <code>concord-net/FlClash</code>）或 <code>Clash Party</code>（原名 <code>Mihomo Party</code>，现仓库 <code>mihomo-party-org/clash-party</code>）等项目迁移时，切勿从论坛网盘下载历史打包文件，而应直接检查迁移后官方 Release 页面的哈希值（SHA-256）与提交记录。
4. <strong>拒绝来源不明的共享 Apple ID 登录 iCloud：</strong> 在使用外区 App Store 下载 Shadowrocket、Stash、Quantumult X 或 Surge 5 时，即便临时使用他人账号也绝不可在「设置 → iCloud」中登录，仅限在「App Store」商店内临时切换下载，更稳妥的做法是自行注册外区 Apple ID 并通过正规礼品卡购买正版授权，避免设备被远程锁定。
5. <strong>审慎对待 HTTPS MitM 与第三方覆写脚本：</strong> 在 iOS/macOS 客户端（如 Quantumult X、Surge、Stash）中启用 MitM（中间人解密）或导入网传远程脚本时，意味着该脚本将能读取对应域名下的明文请求与 Cookie。务必仅对确有必要且来源可信的脚本开启精确的 <code>hostname</code> 范围，切勿盲目填写通配符 <code>&#42;</code>。

## 六、Fake-IP 与 Redir-Host DNS 解析机制核心差异

在使用 Clash YAML（Mihomo）或 sing-box TUN 模式时，「DNS 污染」与「局域网解析异常」往往源于 <code>Fake-IP</code> 与 <code>Redir-Host</code> 两种 DNS 模式的误用：

1. <strong>Fake-IP 模式（虚拟 IP 映射）：</strong> 客户端向浏览器或系统返回保留网段（如 <code>198.18.0.0/16</code>）的虚假 IP，并在本地建立「Fake-IP ↔ 真实域名」映射表；数据包进入 TUN 网卡后，核心无需等待远程 DNS 解析即可直接依据域名匹配分流规则，并发起远端代理解析。该模式响应速度快且能彻底避免本地 DNS 泄漏，但在部分依赖真实 IP 判断的内网工具、P2P 下载器或 Docker 容器中可能出现识别异常，需要通过 <code>fake-ip-filter</code> 将内网域名、NTP 时间服务器及特定系统检测域名排除。
2. <strong>Redir-Host / 真实 IP 模式：</strong> 客户端先通过配置的加密上游 DNS（如 DoH/DoT）或本地分流 DNS 获取真实目标 IP，再执行基于 IP（如 <code>GEOIP,CN</code>）与域名嗅探的路由判断。该模式兼容全部局域网与容器网络环境，但对上游 DNS 延迟、并发连接数及防污染配置（如国内直连域名与境外代理域名的分流 DNS 列表）要求更高。

## 七、标准排障流程（从订阅到连接成功）

当您导入机场订阅后遇到“全部超时”“部分网站打不开”或“开启后本地网络全部断开”时，请按以下自底向上的顺序定位问题，切忌盲目修改多处参数：

1. <strong>第一步：确认软件权益与订阅格式匹配。</strong> 检查所购机场套餐是否包含第三方订阅权限（排除专属端限定品牌与限定档位），并确认导入的是对应核心支持的格式（例如 Mihomo 系应使用 Clash YAML，sing-box 系应使用 sing-box JSON 或兼容规则模式），同时在客户端中检查订阅是否拉取到了真实节点而非“套餐已过期/流量已耗尽”的提示节点。
2. <strong>第二步：校准设备系统时间（极高频隐患）。</strong> VLESS、Trojan、VMess 与 TLS 握手均对客户端本地时钟精度高度敏感（通常容差不超过 30–90 秒）。若虚拟机、老旧手机或刚刷完固件的 OpenWrt 路由器系统时间偏差过大，全部节点都会显示超时或 TLS 握手失败。
3. <strong>第三步：隔离 DNS 与代理模式冲突。</strong> 若仅在开启 TUN 模式后断网，先关闭系统自带的“安全 DNS / DoH / Private DNS / iCloud 专用代理”，确认没有多个代理软件（或杀毒软件/公司 VPN）同时抢占本地监听端口（如 7890、7897、10808）或虚拟网卡路由。
4. <strong>第四步：核对单节点协议与本地内核版本。</strong> 若机场最近新增了 <code>VLESS + Reality</code>、<code>Hysteria 2</code> 或 <code>AnyTLS</code> 节点（例如光速云档案中标注支持 VLESS 与 AnyTLS），而您的客户端仍停留在数年前的旧版本，请前往官方仓库核对当前最新稳定版并完成升级。更多交叉排查方法请参阅 <a href="/diagnostics/">连接与兼容性排障中心</a>。

## 常见问题与深度核验（AEO）

### 安装代理客户端后就能直接科学上网吗，客户端软件包含节点流量吗？

不能。客户端软件与机场节点订阅服务属于两类完全独立的实体。无论是开源免费的 Clash Verge Rev、v2rayNG，还是 App Store 付费购买的 Shadowrocket、Surge 5，软件本身仅提供本地路由调度与协议握手能力，均不包含任何服务器节点或流量额度；用户仍需另行配置合法合规的机场订阅或自建节点参数。

### 为什么同一个机场的 VLESS 协议节点，在部分客户端可以连接而另一部分客户端导入报错？

因为「协议名称相同」并不等同于「订阅格式与内核传输参数完全兼容」。例如旧版 Clash（原仓库已归档）不支持 VLESS、Reality 与 Hysteria 2，必须切换为基于 Mihomo 内核或 sing-box 内核的新一代客户端；此外，部分机场下发的订阅链接包含专属字段或加密格式，也要求客户端版本保持在最新维护分支。

### Clash YAML、sing-box JSON 和通用 Base64/URI 订阅格式之间有什么本质区别？

Clash YAML 是基于文本规则集与策略组的配置描述格式，适合在 Mihomo、Stash 等客户端中进行策略组测速与精细规则覆写；sing-box JSON 则面向全协议统一路由架构，配合编译后的二进制 .srs 规则集可大幅降低移动端与路由器的内存占用；通用 Base64/URI 仅携带节点连接信息，不含高级分流规则，常用于 v2rayN、v2rayNG 等节点管理型客户端。

### 系统代理（System Proxy）、TUN 虚拟网卡与透明网关（TProxy）三种模式该如何选择？

系统代理仅通过操作系统代理设置接管遵循 HTTP/SOCKS 环境变量的浏览器及桌面软件，配置最轻量且不影响局域网设备；TUN 模式通过创建虚拟网卡在三层网络层接管全部 TCP/UDP 流量，适合终端命令行、游戏与不读取系统代理的应用；透明代理（如 OpenWrt 下的 TProxy）运行在路由器或 Linux 网关上，可无感覆盖同一局域网下的电视、主机与物联网设备。

### 如果选择的机场服务商明确表示「仅限专属客户端、不提供订阅链接」，还能使用本中心收录的第三方客户端吗？

通常无法使用。根据机场盟第三方客户端兼容矩阵记录，Firefly、灵猫网络、闪跃、全球云等品牌明确注明采用专属客户端且不提供标准订阅链接，快狸也仅对特定一次性档位开放第三方订阅。若您必须在 OpenWrt 软路由、Linux 无头服务器或 Apple TV 上使用，购买套餐前务必确认该品牌支持标准 Clash YAML 或 sing-box 订阅导出。

### 跨平台五端全覆盖的 Hiddify、Karing 和 Clash Mi 该如何区分选型？

三者均覆盖 Windows、macOS、Android、iOS/iPadOS 与 Linux 五大平台，但技术路线不同：Hiddify 围绕 sing-box 与多协议快速导入设计，开箱即用程度高；Karing 同属 sing-box 生态，强调多订阅合并与 Clash/sing-box 混合路由规则；Clash Mi 则直接基于 Mihomo 内核与标准 YAML 配置，适合习惯传统 Clash 规则体系与覆写语法的跨端用户。

### 为什么官方档案特别警告不要从第三方下载站或未经核验的 Google Play 同名应用安装客户端？

在开源代理工具生态中，存在大量伪造官方仓库、打包恶意木马或劫持商店同名包名的供应链风险。例如 NekoBox for Android 原项目已在 2026-11-21 归档且曾出现同名 Google Play 版本被第三方控制的警告，OneClick 与 sing-box 也均存在同类高仿应用。下载前必须核对本页面收录的官方 GitHub 仓库路径、App Store 应用 ID 与发布者签名。

### 在苹果 iOS 与 macOS 设备上购买或使用客户端时，有哪些最容易踩坑的授权差异？

第一，App Store 付费软件按区域与设备生态授权，例如 Surge 5（iOS）与应用内购授权并不会自动解锁独立分发的 Surge Mac 桌面版；第二，Mac 版 Surge 并不在 Mac App Store 分发而需从开发者官网核对；第三，iOS 的 NetworkExtension 隧道扩展存在约 50MB 内存上限，导入超大文本规则集极易导致断流重启。

### 在 GitHub 上看到 FlClash 或 Mihomo Party 出现仓库跳转或更名提示，是否意味着软件停更或换了假作者？

不一定，但必须严格核验官方跳转目标。根据本库档案核查，FlClash 原仓库 chen08209/FlClash 访问后会跳转至 concord-net/FlClash；而原 Mihomo Party 已更名为 Clash Party 并通过 mihomo-party-org/clash-party 发布。迁移或升级前应备份本地配置文件并核对 Release 资产签名，切勿轻信搜索引擎广告中的第三方镜像站。

### OpenWrt 软路由插件 OpenClash、PassWall2、Nikki 与 HomeProxy 可以直接混装在同一台路由器上吗？

强烈不建议同时启用多个透明代理插件。多个插件会竞争劫持防火墙规则（nftables/iptables）与上游 DNS 端口（如 dnsmasq 53 端口），极易导致断网或路由死循环。同时应严格核对固件条件：例如 Nikki 要求 OpenWrt 24.10 及以上与 firewall4，而 HomeProxy 明确面向 ImmortalWrt 的 ARM64/AMD64 设备。
