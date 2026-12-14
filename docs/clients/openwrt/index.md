---
title: "OpenWrt 软路由插件与内核指南（2026 fw4/nftables、ImmortalWrt 与回滚 SOP）"
description: "完整收录适用于 OpenWrt 与 ImmortalWrt 软路由环境的 4 款代理插件官方仓库（OpenClash、PassWall2、Nikki、HomeProxy），深度剖析 firewall4 (nftables) 与 fw3 (iptables) 兼容边界、CPU 架构与 AES-NI 算力评估、Flash/RAM 存储预警、dnsmasq 防泄漏及防变砖备份回滚标准流程。"
h1: "OpenWrt 软路由插件与内核指南"
shortTitle: "OpenWrt 客户端"
schemaType: "CollectionPage"
categoryBadge: "OpenWrt 平台专题"
handcrafted: true
wordCount: 10557
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "为什么路由器能安装插件却可能无法正常联网？"
    a: "在 OpenWrt 软路由中，LuCI 插件界面、底层核心（Mihomo/Xray/sing-box）、设备 CPU 架构、固件防火墙代际（fw4 nftables 与 fw3 iptables）以及 dnsmasq 上游 DNS 转发共同决定联网状态。任何一项依赖包缺失、防火墙链冲突或系统时间未同步都会导致全屋断网，应依据插件日志与系统 logread 逐层定位，切忌盲目修改基础网络接口或删除默认防火墙规则。"
  - q: "OpenClash官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 vernesong/OpenClash。OpenWrt 用户必须先核实本地固件的防火墙类型（fw4 或 fw3）、CPU 架构与依赖包（如 dnsmasq-full、kmod-tun、kmod-nft-tproxy 等），安装前核实发布者及文件完整性；本站不提供未经核实的第三方整合固件或镜像。"
  - q: "OpenClash能使用所有机场套餐吗？"
    a: "不能保证。软路由插件重度依赖机场提供无加密的标准 Clash YAML 或兼容订阅导出；若所购品牌属于仅限自研客户端且不提供订阅链接的服务商（如部分封闭客户端品牌），或特定套餐档位限制第三方订阅，OpenClash 均无法导入使用。"
  - q: "PassWall2与PassWall是同一个安装包吗？"
    a: "不应混同。PassWall 与 PassWall2 是两个不同的项目与插件包名（luci-app-passwall 与 luci-app-passwall2），两者在路由规则配置逻辑、默认依赖组件与底层内核侧重点上存在显著差异，安装前须分别阅读官方文档并做好配置备份与恢复方案。"
  - q: "PassWall2官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 Openwrt-Passwall/openwrt-passwall2。用户应严格匹配路由器 CPU 架构对应的 ipk 或 apk 安装包，安装前核实发布者及依赖条件。"
  - q: "PassWall2能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否提供标准第三方订阅（例如支持通用 URI、Xray 或 sing-box 节点列表）、具体套餐权限以及 PassWall2 内搭配的 Xray/sing-box 核心版本支持情况。"
  - q: "OpenWrt 23.05可以直接使用当前Nikki吗？"
    a: "不能按当前版本直接承诺兼容。根据本次核查 Nikki 官方项目 README 说明，当前版本明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且必须搭载 firewall4（nftables）；老旧版本固件须单独核实历史兼容版本或改用其他匹配插件。"
  - q: "所有OpenWrt路由器都支持HomeProxy吗？"
    a: "不能保证。根据 HomeProxy 官方仓库说明，该项目明确面向 ImmortalWrt 固件分支及 ARM64 / AMD64 架构设备，底层依托 sing-box 内核与 nftables；切勿将其描述为兼容全部官方原版 OpenWrt 或老旧 MIPS 低配硬路由。"
  - q: "可以在同一台软路由上同时安装并启用 OpenClash、PassWall2 和 Nikki 吗？"
    a: "强烈不建议同时启用。多个透明代理插件会同时向系统 nftables/iptables 防火墙写入劫持链并争抢 dnsmasq 上游 DNS 转发端口，极易引发流量死循环、CPU 100% 占满以及局域网全部设备无法解析域名；如需切换方案，务必先在 LuCI 中彻底停用并关闭旧插件开机自启，再测试新插件。"
  - q: "在路由器上安装代理插件前为什么必须先检查剩余 Flash 空间、内存和硬件 AES 加速？"
    a: "不少百元家用硬路由（如 16MB/32MB Flash 与 128MB 内存的旧设备）在安装完整 Mihomo/sing-box 核心以及 GeoIP/GeoSite 规则数据库后会直接耗尽 overlay 分区空间，导致配置无法保存甚至重启变砖；此外缺乏 AES-NI 或 ARMv8 Crypto 指令集的弱性能 CPU 在跑透明代理高并发 TLS 加密时极易跑满单核成为全屋千兆宽带的瓶颈。"
---

# OpenWrt 软路由插件与内核指南

<strong>核心结论（Answer-First）：</strong> 本页完整收录适用于 <strong>OpenWrt / ImmortalWrt</strong> 软路由环境的 <strong>4 份</strong> 主流代理插件档案：<strong>OpenClash</strong>、<strong>PassWall2</strong>、<strong>Nikki</strong> 与 <strong>HomeProxy</strong>。软路由插件与桌面端或手机端 App 有着本质区别——它直接接管整个家庭或办公局域网的 <code>nftables/iptables</code> 防火墙链路与 <code>dnsmasq</code> 解析出口，一旦配置失当就会造成全屋设备断网甚至失去路由器 SSH 管理权限。因此部署前必须严格把关四项硬性条件：<strong>① 固件分支与防火墙代际匹配</strong>（区分 <code>OpenWrt</code> 官方版与 <code>ImmortalWrt</code>，核对 <code>fw4/nftables</code> 与 <code>fw3/iptables</code>，其中 Nikki 要求 OpenWrt ≥ 24.10，HomeProxy 明确面向 ImmortalWrt ARM64/AMD64）；<strong>② 硬件规格下限</strong>（<code>overlay</code> 可用空间、RAM 内存与 CPU AES 硬件加密加速）；<strong>③ 严禁多插件并发冲突</strong>；<strong>④ 机场第三方订阅前置核验</strong>（闭源专属客户端机场完全无法挂载至软路由）。

## 一、OpenWrt 4 款软路由插件架构与固件前置门槛矩阵

在选择软路由插件前，切忌只看“界面好看”或“别人推荐”。以下表格依据 <code>data/clients.json</code> 与官方仓库声明整理了四款插件的核心引擎、固件硬要求及架构边界：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>插件名称</th>
  <th>底层核心生态</th>
  <th>固件与防火墙前置要求（严禁越界推断）</th>
  <th>支持配置 / 订阅格式</th>
  <th>核心研究焦点与适用场景</th>
  <th>官方入口</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>OpenClash</strong></td>
  <td>Mihomo（Clash.Meta）</td>
  <td>OpenWrt（支持 fw3/fw4 对应依赖，须安装 <code>dnsmasq-full</code> 等核心组件）</td>
  <td>Clash YAML / <code>rule-providers</code> / 覆写脚本</td>
  <td>功能生态极其成熟、策略组可视化完善，但内存与 Flash 占用相对较高，适合中高端软路由</td>
  <td><a href="https://github.com/vernesong/OpenClash" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>PassWall2</strong></td>
  <td>Xray / sing-box 多核心</td>
  <td>OpenWrt LuCI 环境（须区分独立包名，勿与旧版 PassWall 混同）</td>
  <td>通用节点 URI / Base64 / 订阅链接 / Xray&sing-box 规则</td>
  <td>侧重多核心灵活切换、精细局域网设备访问控制列表（ACL）与分流规则定制</td>
  <td><a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Nikki</strong></td>
  <td>Mihomo（透明代理原生设计）</td>
  <td><strong>官方 README 明确要求：OpenWrt ≥ 24.10、Linux 内核 ≥ 5.13、<code>firewall4</code></strong></td>
  <td>Clash YAML / <code>MRS</code> 二进制规则 / 覆写</td>
  <td>原生围绕现代 <code>fw4 (nftables)</code> 构建，结构简洁轻量，但对固件版本下限要求极其严格</td>
  <td><a href="https://github.com/nikkinikki-org/OpenWrt-nikki" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>HomeProxy</strong></td>
  <td>sing-box 路由核心</td>
  <td><strong>明确面向 ImmortalWrt 分支与 ARM64 / AMD64 架构</strong>（不承诺适配全部原版 OpenWrt）</td>
  <td>通用订阅转换 / sing-box 原生路由 / <code>.srs</code> 规则集</td>
  <td>深度绑定 ImmortalWrt LuCI 体系与 sing-box 原生 <code>.srs</code> 规则集，资源占用控制优秀</td>
  <td><a href="https://github.com/immortalwrt/homeproxy" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
</tbody>
</table>
</div>

## 二、OpenWrt 4 款插件逐项深度档案

### 1. OpenClash
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/vernesong/OpenClash" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 路由器规则代理与依赖核查
- <strong>支持平台：</strong> OpenWrt
- <strong>功能核对：</strong> 项目说明为 OpenWrt 的 Clash 客户端；原资料记录 Mihomo/Clash 规则代理及透明代理。
- <strong>软路由实操要点：</strong> OpenClash 是国内认知度最高的软路由代理插件，能够直接接入支持 Clash YAML 订阅的机场，并在路由器端展示 Yacd / Metacubexd Web 控制面板供全家手机扫码或浏览器切节点。但新手最容易忽略其<strong>重型依赖门槛</strong>：除插件本身 <code>luci-app-openclash</code> 外，还必须确保系统替换安装了完整的 <code>dnsmasq-full</code>（卸载精简版 <code>dnsmasq</code> 时操作不当极易导致重启断网），并正确下载匹配 CPU 架构的 Mihomo 内核二进制文件以及 GeoIP/GeoSite 数据库（占用空间较大）。若您的设备仅有 16MB Flash，强行安装往往会在解压核心时导致 <code>No space left on device</code>。

### 2. PassWall2
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> LuCI、多核心及访问控制
- <strong>支持平台：</strong> OpenWrt
- <strong>功能核对：</strong> 项目说明为 OpenWrt LuCI 代理应用；原资料记录 Xray、sing-box 及访问控制。
- <strong>软路由实操要点：</strong> 必须明确 <strong>PassWall2 与早期 PassWall 是两个完全独立的软件包</strong>，切忌将旧版 PassWall 的教程配置路径直接套用到 PassWall2 上。PassWall2 非常擅长“按局域网内网 IP/MAC 设备做差异化访问控制”（例如仅让家中的 Apple TV 与开发工作站走代理，而让家人的手机与监控摄像头纯直连不经过任何代理核心），并允许同时按节点协议需求分别指派 Xray 或 sing-box 核心执行。若您持有的机场同时提供通用节点 URI 与 Clash 订阅，PassWall2 也能很好地承接节点列表型订阅。

### 3. Nikki
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/nikkinikki-org/OpenWrt-nikki" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> Mihomo 透明代理与固件前置条件
- <strong>支持平台：</strong> OpenWrt
- <strong>功能核对：</strong> 本次项目 README 明确列出运行前提为：<strong>OpenWrt 不低于 24.10、Linux 内核不低于 5.13 及 <code>firewall4</code></strong>。
- <strong>软路由实操要点：</strong> 随着 OpenWrt 全面转向基于 <code>nftables</code> 的新一代防火墙架构，Nikki（以及同类原生面向 fw4 的插件）抛弃了老旧的 iptables 兼容层包袱，在配置透明代理（TProxy 与 TUN）、与最新 Mihomo 内核协同以及路由规则整洁度上更具现代感。但请务必记住红线：<strong>不要在 OpenWrt 21.02、22.03 或 23.05 等旧固件上强行安装当前版本的 Nikki</strong>，安装前应通过 SSH 执行 <code>cat /etc/openwrt_release</code> 与 <code>uname -r</code> 核对系统与内核版本号。

### 4. HomeProxy
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/immortalwrt/homeproxy" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> sing-box 路由代理、固件与架构
- <strong>支持平台：</strong> OpenWrt/ImmortalWrt 环境（具体固件需核实）
- <strong>功能核对：</strong> 项目说明明确面向 <strong>ImmortalWrt</strong> 分支，并限定主要支持 <strong>ARM64 / AMD64</strong> 架构；不能将其描述为适配全部 OpenWrt 设备。
- <strong>软路由实操要点：</strong> HomeProxy 是直接由 ImmortalWrt 上游维护的原生 LuCI <code>sing-box</code> 代理界面，深度利用了 sing-box 编译后的二进制 <code>.srs</code> 规则集，内存消耗比传统纯文本规则方案显著降低。如果您使用的是 x86_64（N100/J4125 等软路由工控机）或 ARM64（如树莓派 4/5、NanoPi R4S/R5S/R6S）刷写的 ImmortalWrt 最新固件，HomeProxy 往往具备良好的原厂软件源兼容性；但若是第三方魔改原版 OpenWrt 或老旧架构固件，需提前核实软件源依赖是否缺失。

## 三、固件代际（fw4 vs fw3）、软件源与架构选型硬指标

在给路由器安装任何插件之前，请通过 SSH（如终端 <code>ssh root@192.168.1.1</code>）执行四条只读诊断命令，摸清路由器的真实硬件家底：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>检查维度</th>
  <th>SSH 核查命令</th>
  <th>健康安全门槛建议</th>
  <th>不达标时的典型故障表现</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>1. 固件分支与版本</strong></td>
  <td><code>cat /etc/openwrt_release</code></td>
  <td>确认 <code>DISTRIB_ID</code>（OpenWrt 还是 ImmortalWrt）及主版本号（如 24.10 / 23.05）</td>
  <td>在 23.05 强装新版 Nikki 报错缺失包；在原版老 OpenWrt 强装 HomeProxy 缺失原生依赖</td>
</tr>
<tr>
  <td><strong>2. 防火墙代际</strong></td>
  <td><code>which fw4 fw3</code></td>
  <td>OpenWrt ≥ 22.03 默认采用 <code>fw4 (nftables)</code>；21.02 及更早为 <code>fw3 (iptables)</code></td>
  <td>混装旧版 iptables 插件脚本导致端口转发失效、NAT 异常或规则注入完全不生效</td>
</tr>
<tr>
  <td><strong>3. CPU 架构与包格式</strong></td>
  <td><code>uname -m</code> 与 <code>opkg print-architecture</code>（24.10+ 逐渐向 apk 过渡）</td>
  <td><code>x86_64</code>、<code>aarch64_cortex-a53/a72</code>（ARM64）、<code>mipsel_24kc</code> 须精确一对一匹配</td>
  <td>下载错核心架构（如给 ARM 盒子下载了 amd64 核心）导致核心进程报错 <code>Exec format error</code></td>
</tr>
<tr>
  <td><strong>4. 闪存与可用内存</strong></td>
  <td><code>df -h /overlay</code> 与 <code>free -m</code></td>
  <td>建议剩余可用 <code>/overlay</code> ≥ 64MB（理想 ≥ 128MB），物理内存 RAM ≥ 256MB（推荐 ≥ 512MB）</td>
  <td>加载大型规则库触发内存 OOM 死机重启，或覆盖安装写入失败导致路由器系统配置损坏</td>
</tr>
</tbody>
</table>
</div>

### 硬件加密指令集（AES-NI / ARMv8 Crypto）为什么决定软路由实际上限？

在家庭 500M–1000M 宽带环境下，很多用户疑惑：“为什么我在机场测速用电脑能跑满 500Mbps，换成百元硬路由跑 OpenClash 却连 100Mbps 都不到？”答案几乎都在 CPU 加密算力上。现代代理协议（TLS 1.3、AES-GCM、ChaCha20-Poly1305、Reality、Hysteria 2）全部需要高强度对称与非对称加密运算：
- <strong>x86_64 软路由（如 Intel N100、N5105、J4125）：</strong> 均具备完整的硬件级 <strong>AES-NI</strong> 指令集加速与充沛内存（4GB–16GB），可轻松支撑千兆级并发代理转发与复杂规则匹配。
- <strong>中高端 ARM64 硬路由 / 小钢炮（如 RK3568、RK3588、高通 IPQ60xx/80xx、联发科 MT7981/7986）：</strong> 多数配备 ARMv8 Crypto 扩展或较高主频多核，配合轻量化的 sing-box（HomeProxy）或精简规则的 Nikki/OpenClash，可胜任百兆至准千兆日常使用。
- <strong>老旧单核/双核 MIPS 路由器（如 MT7621 / 8–16MB 闪存设备）：</strong> 无硬件 AES 加速且内存极小，仅勉强适合低带宽或极简节点转发，若强行加载数万条 Clash 规则集与 Fake-IP 缓存，极易导致路由管理页面卡死断网。

## 四、透明代理模式、dnsmasq 防泄漏与 IPv6 治理

在软路由上启用透明代理时，「DNS 污染」「国内外分流失灵」和「IPv6 泄露」是最耗费精力的三个隐形问题：

### 1. Fake-IP 与 Redir-Host（真实 IP）模式抉择

- <strong>Fake-IP 模式（OpenClash / Nikki 常用）：</strong> 路由器向局域网内的手机与电脑返回 <code>198.18.0.0/16</code> 保留网段 IP，彻底消除本地 DNS 泄露风险并降低首包解析延迟。<strong>避坑提醒：</strong> 家里若有 NAS 内网穿透、PT 下载器（需要真实 Tracker IP）、米家智能家居或游戏机 NAT 类型检测（PS5/Switch/Xbox），务必将对应域名或游戏主机 MAC/IP 加入 Fake-IP 过滤/绕过列表（<code>fake-ip-filter</code>），否则游戏联机检测与部分智能家电会因拿到假 IP 而无法通信。
- <strong>Redir-Host / 真实 IP 分流模式（PassWall2 / HomeProxy / 兼容场景）：</strong> 内核先向国内 DoH（如阿里/腾讯公共加密 DNS）解析国内域名、向远端代理隧道解析境外域名，再将真实 IP 下发给局域网设备。该模式对 NAS、游戏机 NAT 与内网服务兼容性最好，但必须配置严谨的分流规则防止境外域名走本地明文 53 端口被污染。

### 2. `dnsmasq` 上游与防火墙劫持关键核查

在 OpenWrt 中，客户端设备默认把 DNS 请求发向路由器的 <code>dnsmasq</code>（监听端口 53）。常见透明代理工作链为：<code>局域网设备 → dnsmasq(53) → 转发至代理核心内置 DNS(如 7874/7913) → 按域名分流解析</code>。如果出现“路由器本身能 ping 通外网但手机浏览器打不开网页”，十有八九是 <code>dnsmasq</code> 缓存未清空或没有把上游正确转发给代理插件，同时还需检查是否开启了「DNS 重定向（劫持局域网设备私自写死的 8.8.8.8 / 114.114.114.114 请求）」，避免电视盒子或某些 App 硬编码 DNS 绕过分流。

### 3. 家庭宽带原生 IPv6 泄漏与双栈异常排查

三大运营商目前普遍向家庭光猫下发了原生 IPv6 前缀。如果您的机场节点仅支持 IPv4 出站、而您的 OpenWrt 路由器又开启了 IPv6 LAN 分发（<code>odhcpd</code>），局域网设备在访问支持双栈的境外站点时可能会直接通过本地原生 IPv6 尝试直连，导致“网页转圈半分钟才回退 IPv4”或“流媒体平台检测到国内原生 IPv6 地址而锁区”。解决思路有两种：若机场明确提供完整的 IPv6 双栈节点，在插件中按文档同步开启 IPv6 代理转发与 DNSv6 过滤；若机场节点以 IPv4 为主，则在插件设置中关闭或过滤 IPv6 AAAA 记录返回（禁止代理域名返回 IPv6），避免半通故障。

## 五、防变砖标准操作流程（SOP）：备份、测试与一键回滚

在软路由上操作防火墙与核心升级，“有备无患”比任何排障技巧都重要。强烈建议在每次安装、升级或大幅修改代理插件前严格执行以下五步 SOP：

1. <strong>第一步：全量导出配置备份文件（<code>sysupgrade</code> tar.gz）。</strong> 登录 OpenWrt LuCI 网页管理后台 → 进入「系统（System） → 备份与升级（Backup / Flash Firmware）」→ 点击「生成备份（Generate archive）」，将包含全套网卡、PPPoE 拨号、Wi-Fi 与防火墙设置的 <code>.tar.gz</code> 压缩包下载保存到本地电脑桌面上。
2. <strong>第二步：确保留有物理直连管理后门。</strong> 切勿通过远程异地访问路由器公网管理口去调试代理插件！务必在家里使用网线或局域网 Wi-Fi 直连路由器，并记住路由器的管理后台 IP（如 <code>192.168.1.1</code> 或旁路由 IP）与 SSH 账号密码；若电脑提前记录了光猫直连方式，极端断网时也能直接插光猫恢复电脑上网。
3. <strong>第三步：关闭开机自启再首次测试（防重启死循环）。</strong> 第一次在插件中启用透明代理时，先<strong>不要勾选“开机自启动”</strong>或先用较低风险的模式启动测试。万一规则写错导致路由器卡死断网，直接拔电重启路由器即可自动回到未开代理的干净网络状态，避免重启后再次陷入死循环变砖。
4. <strong>第四步：核对机场第三方订阅开放权限。</strong> 在软路由插件上粘贴订阅前，先通过 <a href="/matrix/clients/">第三方客户端兼容专题</a> 确认所用服务商确实支持标准订阅输出（例如 <a href="/brands/guangsuyun/">光速云</a>、<a href="/brands/xingdaomeng/">星岛梦</a> 等明确开放 Clash/Shadowrocket 订阅的档案），避开仅限桌面/手机专属 App 登录的品牌（如 <a href="/brands/firefly/">Firefly</a>、<a href="/brands/lingdongcloud/">灵猫网络</a>、<a href="/brands/flashleap/">闪跃</a>、<a href="/brands/globalcloud/">全球云</a>）以及限定档位限制（如 <a href="/brands/kuaili/">快狸</a> 周期档）。
5. <strong>第五步：出现异常时的标准定位与回滚动作。</strong>
   - <strong>排查日志三板斧：</strong> ① 查看插件运行页面自带的「运行日志（Logs）」确认核心是否报错配置语法错误或下载 GeoData 超时；② SSH 登录查看系统日志 <code>logread -e clash</code> / <code>logread | tail -n 50</code>；③ 若采用 fw4，运行 <code>nft list tables</code> 检查是否同时存在多个代理表冲突。
   - <strong>快速恢复：</strong> 停用并禁用插件开机自启 → 在「网络 → DHCP/DNS」确认上游服务器无残留无效转发端口 → 必要时在「系统 → 备份与升级」上传第一步保存的 <code>.tar.gz</code> 备份包恢复出厂网络状态（或按硬件说明进入 OpenWrt Failsafe 安全模式使用 <code>firstboot</code> 重置）。

## 六、OpenWrt 主路由 vs 旁路由（单臂网关）部署架构对比

在实际家庭组网中，OpenWrt 代理插件往往有两种物理接线形态：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>部署架构</th>
  <th>网络拓扑接线方式</th>
  <th>核心优势</th>
  <th>常见陷阱与维护提醒</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>主路由模式（PPPoE 拨号直连）</strong></td>
  <td>光猫（桥接）→ OpenWrt 软路由（拨号 + 代理插件）→ 无线 AP / 交换机</td>
  <td>性能路径最短、无二次 NAT 损耗、全屋设备自动继承无需手动改网关</td>
  <td>一旦调试代理失误导致 <code>dnsmasq</code> 或防火墙崩溃，全家网络会立即中断；强烈要求做好备份与高稳定硬件供电</td>
</tr>
<tr>
  <td><strong>旁路由模式（单臂网关）</strong></td>
  <td>光猫 / 硬路由主路由正常拨号上网，OpenWrt 单网口接入主路由 LAN 口并关闭自身 DHCP 服务</td>
  <td><strong>高安全性隔离</strong>：只有手动把网关与 DNS 指向旁路由的设备（如电脑、Apple TV）才走代理；家人手机默认走主路由零影响，旁路由折腾崩了也不影响全家上网</td>
  <td>主路由 DHCP 若直接把网关指向旁路由，依然会变成全屋依赖；部分单臂旁路由架构须注意关闭主路由端不匹配的硬件流加速或处理非对称路由（ICMP 重定向 / MASQUERADE 伪装）</td>
</tr>
</tbody>
</table>
</div>

### 旁路由模式下防非对称路由与端口丢包要点

在单臂旁路由架构中，若主路由为传统硬路由（如华为/小米/华硕）且开启了「硬件 NAT 加速 / SFE / Flow Offloading」，数据包从手机发往旁路由后，回程可能因路径不一致而被主路由防火墙丢弃（表现为网页偶发加载一半卡死、微信图片发不出或游戏掉线）。标准处理方法有二：一是在旁路由的「防火墙 → 自定义规则」或接口设置中对 LAN 口开启适当的动态伪装（IP Masquerading，具体按所用插件与固件防火墙配置）；二是在 OpenWrt「网络 → 防火墙」检查「软件流量分载（Software Flow Offloading）」与透明代理（特别是 TProxy）的兼容性——部分固件版本开启流量分载后会绕过防火墙的 `nftables` 策略标记，导致透明代理分流彻底失效，遇到“开启代理后依然全部直连”时，应第一时间关闭流量分载与硬件加速对比测试。

## 七、OpenWrt 依赖安装实战、`dnsmasq-full` 切换防断网与硬件存储优化

在干净的原版 OpenWrt 或 ImmortalWrt 固件上手工部署 OpenClash、PassWall2 或 Nikki 时，新手最容易在“安装依赖阶段”把路由器搞断网。以下四条工程细节能帮您一次性避开常见陷阱：

1. <strong>替换 <code>dnsmasq</code> 为 <code>dnsmasq-full</code> 的防断网顺序：</strong> OpenClash 与部分复杂规则分流强依赖支持 <code>ipset/nftset</code> 的 <code>dnsmasq-full</code>。切忌一上来就执行 <code>opkg remove dnsmasq</code> 后再尝试 <code>opkg install dnsmasq-full</code>——一旦卸载了基础 <code>dnsmasq</code>，路由器本地 DNS 解析会立刻瘫痪，紧接着的 <code>opkg install</code> 就会因无法解析软件源域名而失败卡死！<strong>正确顺序是：</strong> 先执行 <code>opkg update</code> 并用 <code>opkg download dnsmasq-full</code> 将离线包下载到路由器 <code>/tmp</code> 目录（或确保路由器自身 <code>/etc/resolv.conf</code> 暂时保留上级可达 IP），随后再卸载精简版并从本地安装已下载的 <code>dnsmasq-full</code> 包。
2. <strong>区分 <code>opkg</code>（23.05 及更早）与 <code>apk</code>（OpenWrt 24.10+）包管理器：</strong> 自 OpenWrt 24.10 起上游逐步引入了更现代的 <code>apk</code> 包管理体系（注意下载文件后缀从传统 <code>.ipk</code> 变为 <code>.apk</code>），例如 Nikki 明确面向 OpenWrt ≥ 24.10，安装前务必看清插件 Release 页面提供的是 <code>.ipk</code> 还是 <code>.apk</code> 资产包，不可混用安装命令。
3. <strong>手动补齐核心二进制文件与可执行权限：</strong> 若路由器网络环境直连 GitHub 下载核心速度过慢，在 LuCI 界面点选“在线下载核心”常会超时失败，导致插件处于“已安装界面但核心未就绪”的报错状态。您可先在电脑端前往对应官方核心仓库核实 CPU 架构并下载压缩包，通过 SCP 上传至插件指定路径（例如 OpenClash 的 Mihomo 内核常置于 <code>/etc/openclash/core/clash_meta</code>），最后务必在 SSH 中赋予可执行权限（<code>chmod +x</code>），并在插件配置页确认版本号识别成功。
4. <strong>将大型 GeoData 规则缓存移入内存 <code>/tmp</code> 保护 Flash 寿命：</strong> 路由器内部 SPI Flash / eMMC 擦写寿命远不如 SSD，且很多路由器 <code>/overlay</code> 仅剩数十 MB。如果开启了每日自动更新体积庞大的 <code>GeoSite.dat</code>、<code>GeoIP.dat</code> 或数万条外部 <code>rule-providers</code>，不仅极易撑爆闪存导致配置丢失，还会加速闪存损耗。在 OpenWrt 内存充裕（如 ≥ 512MB RAM）的情况下，可优先采用体积更小的二进制规则集（<code>.srs</code> / <code>MRS</code>）并按插件文档将高频更新的临时缓存规则指向 <code>/tmp</code> 目录（注意重启后会从订阅重新拉取，或者定期按需更新）。

## 八、OpenWrt 常见复杂场景实战：游戏主机 NAT、NAS 内网穿透与异地组网共存

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>家庭进阶场景</th>
  <th>常见冲突现象</th>
  <th>标准路由与规则治理方案</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>PS5 / Switch / Xbox 游戏机联机</strong></td>
  <td>启用 Fake-IP 全局代理后，主机网络测试变成 NAT Type D/Strict 或延迟反而升高</td>
  <td>在 PassWall2 访问控制或 OpenClash/Nikki 绕过名单中，按游戏主机内网固定 IP 设置仅代理登录商店域名、或对联机 UDP/STUN 端口走特定低延迟专线与直连策略，并在 Fake-IP 过滤列表中放行主机联网检测域名</td>
</tr>
<tr>
  <td><strong>家庭 NAS（PT 下载 / 影音刮削 / DDNS）</strong></td>
  <td>NAS 开启代理后，BT/PT 下载偷跑了宝贵的机场月付流量，或本地 DDNS 绑定到了海外节点 IP</td>
  <td>必须把 PT 下载端口与国内直连 Tracker、DDNS 检测域名（如 <code>ipip.net</code> / <code>dnspod</code>）加入直连规则（<code>DIRECT</code>），并将 <strong>TMDB / IMDB 刮削域名</strong>精准加入代理规则组，既省流量又不影响海报墙刮削</td>
</tr>
<tr>
  <td><strong>路由器同时运行 Tailscale / WireGuard 异地组网</strong></td>
  <td>代理透明网关劫持了组网虚拟网段（如 <code>100.64.0.0/10</code>），导致外网出差连回家里 NAS 失败</td>
  <td>在所有软路由代理插件的「绕过局域网 / 自定义直连 CIDR」中，务必显式添加 Tailscale/ZeroTier/WireGuard 虚拟子网网段与 UDP 握手端口，确保内网组网数据包不被送往机场节点</td>
</tr>
<tr>
  <td><strong>OpenWrt 固件升级（Sysupgrade）保留与重建</strong></td>
  <td>升级新版 OpenWrt 固件保留配置后，原先手工安装的代理插件全部消失或报错内核不匹配</td>
  <td>官方 <code>sysupgrade</code> 默认仅保留 <code>/etc</code> 配置文件而不保留后期 <code>opkg</code> 安装的第三方插件包；升级前先导出配置备份，刷入新固件后按新固件内核/fw4 重新安装对应版本插件再导入配置，切勿跨大版本强行恢复二进制核心</td>
</tr>
</tbody>
</table>
</div>

## 九、OpenWrt 硬件与固件快速选型推荐及时间/证书排障

### 1. 按路由器硬件与固件环境直接对号入座

如果您已经明确手中设备属于以下四类常见配置之一，可按照对应的边界条件筛选唯一最适合的插件（记住切勿同时启用多款透明代理）：
- <strong>x86_64 软路由工控机（N100 / J4125 / 4GB+ RAM）或高性能 ARM64 盒（NanoPi R5S/R6S）：</strong> 若使用 <strong>OpenWrt 官方版 23.05/24.10+</strong> 且机场主打 Clash YAML 订阅，<strong>OpenClash</strong> 或 <strong>Nikki</strong>（需满足 OpenWrt ≥ 24.10 与 fw4）均具备充沛的算力冗余；若刷入的是 <strong>ImmortalWrt</strong> 分支且偏好低内存开销与 sing-box 现代协议栈，<strong>HomeProxy</strong> 是高度契合原厂体系的选择。
- <strong>中端联发科 MT7981 / MT7986 硬路由（128MB Flash / 256–512MB RAM）：</strong> 建议严格控制规则集体积（启用二进制 <code>.srs</code> 或精简规则），优先考虑资源占用相对节制的 <strong>Nikki</strong>（满足 24.10+ 前提）、<strong>HomeProxy</strong>（ImmortalWrt ARM64 环境）或仅加载轻量节点列表的 <strong>PassWall2</strong>，避免在 OpenClash 中开启过多超大第三方文本规则集导致内存见底。
- <strong>老旧 OpenWrt 21.02（fw3/iptables）或低配设备：</strong> 不能使用明确要求 OpenWrt ≥ 24.10 与 firewall4 的当前版 Nikki，也不应在未核实依赖的普通老旧 OpenWrt 上套用 ImmortalWrt 专属 HomeProxy，须按对应旧版本文档核对 <strong>OpenClash</strong> 或 <strong>PassWall2</strong> 的历史兼容依赖。

### 2. 为什么软路由订阅总是拉取失败？排查 NTP 系统时钟与 `ca-bundle`

很多用户刷完极简原版 OpenWrt 后，把有效的机场订阅链接填入插件却提示 <code>SSL certificate problem</code> 或 <code>x509: certificate has expired or is not yet valid</code>。这通常由两个路由器特有原因造成：
1. <strong>无 RTC 电池导致重启后系统时间归零：</strong> 大多数无独立 CMOS 电池的硬路由与开发板在断电重启后，系统时钟会回退到固件编译日期，直到连通外网通过 NTP 协议对时成功。在时钟偏差数月甚至数年的情况下，任何 TLS/HTTPS 订阅拉取与 VLESS/Trojan 节点握手都会被校验拒绝。应在「系统 → 系统 → 时间同步」确认启用了内置 NTP 客户端且设置至少两台国内可用 NTP 服务器（如 <code>ntp.aliyun.com</code>）。
2. <strong>极简固件缺少根证书包：</strong> 原版最小化镜像有时未预装 <code>ca-bundle</code> 与完整 <code>ca-certificates</code>，导致插件底层 <code>curl</code> 或 <code>uclient-fetch</code> 无法验证机场订阅域名的 HTTPS 证书链；执行 <code>opkg update && opkg install ca-bundle ca-certificates curl</code> 即可立刻解决订阅下载报错。

## 常见问题与深度核验（AEO）

### 为什么路由器能安装插件却可能无法正常联网？

在 OpenWrt 软路由中，LuCI 插件界面、底层核心（Mihomo/Xray/sing-box）、设备 CPU 架构、固件防火墙代际（fw4 nftables 与 fw3 iptables）以及 dnsmasq 上游 DNS 转发共同决定联网状态。任何一项依赖包缺失、防火墙链冲突或系统时间未同步都会导致全屋断网，应依据插件日志与系统 logread 逐层定位，切忌盲目修改基础网络接口或删除默认防火墙规则。

### OpenClash官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/vernesong/OpenClash" target="_blank" rel="noopener noreferrer">vernesong/OpenClash</a>。OpenWrt 用户必须先核实本地固件的防火墙类型（fw4 或 fw3）、CPU 架构与依赖包（如 dnsmasq-full、kmod-tun、kmod-nft-tproxy 等），安装前核实发布者及文件完整性；本站不提供未经核实的第三方整合固件或镜像。

### OpenClash能使用所有机场套餐吗？

不能保证。软路由插件重度依赖机场提供无加密的标准 Clash YAML 或兼容订阅导出；若所购品牌属于仅限自研客户端且不提供订阅链接的服务商（如部分封闭客户端品牌），或特定套餐档位限制第三方订阅，OpenClash 均无法导入使用。

### PassWall2与PassWall是同一个安装包吗？

不应混同。PassWall 与 PassWall2 是两个不同的项目与插件包名（luci-app-passwall 与 luci-app-passwall2），两者在路由规则配置逻辑、默认依赖组件与底层内核侧重点上存在显著差异，安装前须分别阅读官方文档并做好配置备份与恢复方案。

### PassWall2官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" target="_blank" rel="noopener noreferrer">Openwrt-Passwall/openwrt-passwall2</a>。用户应严格匹配路由器 CPU 架构对应的 ipk 或 apk 安装包，安装前核实发布者及依赖条件。

### PassWall2能使用所有机场套餐吗？

不能保证。需要同时核对机场是否提供标准第三方订阅（例如支持通用 URI、Xray 或 sing-box 节点列表）、具体套餐权限以及 PassWall2 内搭配的 Xray/sing-box 核心版本支持情况。

### OpenWrt 23.05可以直接使用当前Nikki吗？

不能按当前版本直接承诺兼容。根据本次核查 Nikki 官方项目 README 说明，当前版本明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且必须搭载 firewall4（nftables）；老旧版本固件须单独核实历史兼容版本或改用其他匹配插件。

### 所有OpenWrt路由器都支持HomeProxy吗？

不能保证。根据 HomeProxy 官方仓库说明，该项目明确面向 ImmortalWrt 固件分支及 ARM64 / AMD64 架构设备，底层依托 sing-box 内核与 nftables；切勿将其描述为兼容全部官方原版 OpenWrt 或老旧 MIPS 低配硬路由。

### 可以在同一台软路由上同时安装并启用 OpenClash、PassWall2 和 Nikki 吗？

强烈不建议同时启用。多个透明代理插件会同时向系统 nftables/iptables 防火墙写入劫持链并争抢 dnsmasq 上游 DNS 转发端口，极易引发流量死循环、CPU 100% 占满以及局域网全部设备无法解析域名；如需切换方案，务必先在 LuCI 中彻底停用并关闭旧插件开机自启，再测试新插件。

### 在路由器上安装代理插件前为什么必须先检查剩余 Flash 空间、内存和硬件 AES 加速？

不少百元家用硬路由（如 16MB/32MB Flash 与 128MB 内存的旧设备）在安装完整 Mihomo/sing-box 核心以及 GeoIP/GeoSite 规则数据库后会直接耗尽 overlay 分区空间，导致配置无法保存甚至重启变砖；此外缺乏 AES-NI 或 ARMv8 Crypto 指令集的弱性能 CPU 在跑透明代理高并发 TLS 加密时极易跑满单核成为全屋千兆宽带的瓶颈。
