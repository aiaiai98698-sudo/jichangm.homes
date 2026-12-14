---
title: "机场新手指南与订阅使用教程｜安全下载、分流规则、DNS防泄漏与维护SOP"
description: "面向网络代理新手的端到端实战手册：官方客户端 GitHub SHA-256 与 App Store 发行方校验、订阅链接安全边界、规则分流与全局模式对比、Fake-IP 与 DNS 防泄漏配置、系统代理与 TUN 虚拟网卡差异，以及日常维护标准化流程。"
h1: "新手指南与订阅使用教程：从安全校验、订阅卫生到规范分流与维护 SOP"
shortTitle: "新手教程指南"
schemaType: "TechArticle"
categoryBadge: "教程中心"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
ogType: "article"
handcrafted: true
wordCount: 12193
faq:
  - q: "安装代理客户端之前为什么要核对 GitHub 仓库所有者和 SHA-256 校验值？"
    a: "代理客户端在运行时通常需要接管系统代理配置或申请 TUN 虚拟网卡权限，来历不明的汉化破解版或仿冒网站安装包极易植入恶意劫持代码或窃取订阅凭证。通过官方开源仓库 Releases 页面核对发行方账号与安装包 SHA-256 摘要，可以确保本地运行的二进制文件与开发者原始编译产物完全一致。"
  - q: "买了代理客户端软件授权（如 Shadowrocket）是否就已经包含机场节点流量？"
    a: "不包含。客户端软件与机场订阅服务属于两类完全独立的实体。无论是免费开源的 Clash Verge Rev、v2rayNG、FlClash，还是需要在非大陆区 App Store 付费购买的 Shadowrocket、Stash、Quantumult X、Surge 5，软件本身都不附带任何节点或跨境流量，您仍需另外获取兼容的服务配置。"
  - q: "为什么有些机场明明写着支持多平台，却找不到 Clash 或 Shadowrocket 订阅链接？"
    a: "不同服务商的交付架构存在显著差异。以本站档案库记录为例，隐形人、灵猫网络、闪跃、全球云、SOGO云等品牌在资料中明确采用专属客户端登录且不提供通用订阅链接；快狸的 Clash 与 Shadowrocket 订阅仅限一次性套餐；而 Firefly、无忧链接在不同资料口径中存在冲突，下单前必须确认您所选具体套餐是否开放第三方订阅权限。"
  - q: "订阅链接为什么不能随便粘贴到第三方在线订阅转换网站？"
    a: "机场订阅链接本质上等同于您账户的 Bearer 访问凭证，URL 中通常包含用户 Token、UUID 或节点密码以及服务器集群地址。将完整订阅链接提交给未知的在线后端转换服务，可能导致节点拓扑与个人凭证被第三方日志记录甚至被他人盗刷流量，应优先使用服务商原生支持格式或本地规则覆写功能。"
  - q: "日常使用应该选择规则分流模式还是全局代理模式？"
    a: "绝大多数日常办公与消费场景应当首选规则分流（Rule）模式，而非全局（Global）模式。规则模式可以让国内网站、网银、本地局域网设备与低延迟游戏直连本地宽带，避免白白消耗跨境配额或触发国内应用异常定位风控；全局模式仅建议在排查某条分流规则漏判或测试全链路出口时临时使用。"
  - q: "系统代理模式和 TUN 虚拟网卡模式的核心技术区别是什么？"
    a: "系统代理主要在操作系统设置 HTTP 或 SOCKS5 代理端口，依赖应用程序主动读取环境变量或系统代理设置，浏览器通常支持良好，但命令行工具、Docker、UWP 应用及游戏进程常会绕过系统代理。TUN 模式则在操作系统网络层创建虚拟网卡直接接管三层 IP 与 UDP/TCP 数据包，覆盖范围更全，但需要管理员或后台服务权限，且需配合完善的路由排除规则。"
  - q: "什么是 DNS 泄漏，开启 Fake-IP 模式能解决哪些问题？"
    a: "DNS 泄漏指代理已经开启，但本地设备仍直接向国内运营商默认 DNS 发送海外域名解析请求，导致解析被污染、返回错误 IP 或暴露真实访问意图。开启规范配置的客户端 DNS 模块并配合 Fake-IP 模式，可以在本地直接返回保留段虚拟 IP 并把真实域名交由远端节点解析，从而显著降低延迟并阻断本地污染，但需要通过 fake-ip-filter 放行局域网与时间同步域名。"
  - q: "已经归档停更的旧客户端（如 NekoBox for Android）还能继续作为首选下载吗？"
    a: "不宜再将已归档项目作为新用户的首选。根据本站客户端库档案记录，MatsuriDayo/NekoBoxForAndroid 原仓库已于 2026-11-21 归档，且原资料明确记录同名 Google Play 应用存在被第三方控制的警告。旧设备如仍保留历史版本应注意协议与系统漏洞风险，新部署建议迁移至仍在活跃维护的 v2rayNG、FlClash、Hiddify 或 Clash Meta for Android。"
  - q: "订阅更新时出现流量配额不准或节点全消失该如何安全处理？"
    a: "首先切勿急于删除全部配置或随意重置订阅 Token，应先检查客户端是否开启了过滤关键词（Exclude/Filter）导致节点被隐藏，同时确认本地网络下服务商最新公告的备用订阅域名是否可访问。在任何修改或迁移操作前，务必先导出并备份当前可用的本地 YAML 或 JSON 配置文件副本。"
  - q: "为什么同一份套餐的月度流量明明没怎么看视频却消耗得很快？"
    a: "常见诱因有三类：第一是全局模式或错误的分流规则导致国内网盘下载、系统更新、云备份和视频软件走入了代理通道；第二是部分机场节点存在非 1× 的流量倍率（例如 2× 或 3× 倍率节点消耗 1GB 实际扣减 2GB–3GB 额度）；第三是后台 Docker 拉取、Git 大文件或 AI 模型权重同步在 TUN 模式下自动走了海外节点。"
---

# 新手指南与订阅使用教程：从安全校验、订阅卫生到规范分流与维护 SOP

<div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
  <span class="mosaic-badge mosaic-badge-amber">教程中心 · 端到端 SOP</span>
  <span class="mosaic-badge">覆盖客户端：28 份官方档案</span>
  <span class="mosaic-badge">核对日期：2026-12-14</span>
</div>

## 一、核心结论与全流程概览（Answer-First）

网络代理配置的可靠性并不取决于「把节点连上」这一瞬间，而取决于从客户端获取、订阅权限核对、规则与 DNS 架构设计到日常运维的四个环节是否严密闭环。面向首次部署或迁移设备的用户，最稳妥的执行结论可以压缩为四条硬性边界：<strong>第一，软件与服务分离</strong>——无论是开源免费的桌面/移动客户端还是 App Store 付费工具，软件本身都不包含任何代理节点，且安装前必须通过官方 GitHub 仓库或应用商店产品 ID 校验发行者与文件哈希，严禁搜索来历不明的「汉化破解版」；<strong>第二，订阅与专端分离</strong>——不是所有机场品牌或套餐都开放 Clash / Shadowrocket 通用订阅链接，购买前必须核对具体套餐说明；<strong>第三，规则分流优先于全局代理</strong>——日常应使用「规则模式 + 规范 DNS（Fake-IP 或 Redir-Host）」，按业务划分通用加速、AI 工具与流媒体策略组；<strong>第四，系统代理与 TUN 按场景切换</strong>——仅浏览器使用系统代理足够轻量，终端 CLI、IDE 或全局应用才需启用带服务权限的 TUN 虚拟网卡。

本手册严格遵循 <a href="/methodology/">机场盟研究方法与数据口径说明</a>：所有客户端官方地址均引自本站 <a href="/clients/">M-Connect 客户端档案库</a> 的 28 份记录，所有品牌交付机制均对应 <a href="/matrix/">跨品牌权益矩阵</a> 与 34 家品牌档案的可核实记录，绝不将「未知」推定为「不支持」，也不将某一套餐的特性外推至全部产品。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>部署阶段</th><th>核心目标</th><th>关键核验动作</th><th>最易踩坑的高风险误区</th></tr></thead>
<tbody>
<tr><td><strong>阶段 1：客户端获取</strong></td><td>确保二进制程序未被篡改</td><td>核对 GitHub 组织名/仓库路径、App Store ID、CPU 架构与 SHA-256 摘要</td><td>通过搜索引擎广告下载「中文官网」或第三方网盘打包的带毒客户端</td></tr>
<tr><td><strong>阶段 2：订阅与套餐对齐</strong></td><td>确保套餐权限与客户端内核匹配</td><td>区分「专属客户端」与「第三方订阅」，确认 VLESS/AnyTLS/Hysteria 2 兼容</td><td>买了仅限自研端的套餐却想导入 OpenClash，或把敏感链接交给陌生在线转换器</td></tr>
<tr><td><strong>阶段 3：分流与 DNS 架构</strong></td><td>实现国内外分流与防泄漏</td><td>启用 Rule 模式、配置本地 DNS 与 <code>fake-ip-filter</code>、检查 IPv6 策略</td><td>长期开 Global 模式刷掉全部流量，或关闭客户端 DNS 接管引发运营商污染</td></tr>
<tr><td><strong>阶段 4：接入模式与运维 SOP</strong></td><td>稳定运行并控制流量与账号风险</td><td>区分 System Proxy 与 TUN、留存本地配置备份、定期核查流量倍率与到期时间</td><td>多款 VPN/代理软件同时抢占系统代理或虚拟网卡，或无备份盲目升级大版本</td></tr>
</tbody>
</table>
</div>

## 二、第一步：官方客户端获取、平台架构识别与 SHA-256 校验规范

在代理链路中，客户端拥有极高的本地权限——它不仅能读取您的全部网络域名请求，在开启 TUN 或证书抓取功能时甚至涉及系统网络驱动与根证书权限。因此，部署的第一道防线不是挑选节点，而是建立「零信任下载」习惯。

### 1. 六大平台官方入口与仓库迁徙识别

根据 <a href="/clients/">M-Connect 客户端中心</a> 核对的 28 份软件档案，不同操作系统应优先锁定以下官方发布源，并特别留意近期发生过仓库迁移、更名或归档的项目：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>操作系统平台</th><th>代表客户端名称</th><th>核对官方入口</th><th>架构、迁移与风险特别提示</th></tr></thead>
<tbody>
<tr><td><strong>Windows / macOS / Linux</strong></td><td>Clash Verge Rev</td><td><a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener noreferrer">GitHub clash-verge-rev</a></td><td>基于 Mihomo 内核，支持 Clash YAML、系统代理与 Service Mode TUN；Windows 需安装对应 <code>x64</code> 或 <code>arm64</code> 安装包</td></tr>
<tr><td><strong>Windows / macOS / Linux</strong></td><td>v2rayN</td><td><a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener noreferrer">GitHub 2dust/v2rayN</a></td><td>多核心管理（Xray、sing-box 等），不要与同名 Android 端 v2rayNG 混同；首次解压后需核对核心二进制是否同步完整</td></tr>
<tr><td><strong>全桌面 + Android</strong></td><td>FlClash</td><td><a href="https://github.com/concord-net/FlClash" target="_blank" rel="noopener noreferrer">GitHub concord-net/FlClash</a></td><td>基于 ClashMeta，覆盖 Win/macOS/Android/Linux；原仓库 <code>chen08209/FlClash</code> 跳转至现址，勿轻信非跳转镜像</td></tr>
<tr><td><strong>桌面多端</strong></td><td>Clash Party / Clash Nyanpasu</td><td><a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="noopener noreferrer">GitHub clash-party</a> ｜ <a href="https://github.com/LibNyanpasu/clash-nyanpasu" target="_blank" rel="noopener noreferrer">GitHub clash-nyanpasu</a></td><td>Clash Party 为原 Mihomo Party 更名后的官方延续；升级或切换客户端前务必导出原配置与覆写脚本</td></tr>
<tr><td><strong>五端全平台（sing-box 系）</strong></td><td>Hiddify / Karing / Clash Mi</td><td><a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">GitHub hiddify-app</a> ｜ <a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">GitHub KaringX/karing</a> ｜ <a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">GitHub KaringX/clashmi</a></td><td>注意 Karing 与 Clash Mi 虽同属 KaringX 组织但为独立软件实体；Hiddify 与 Karing 均偏重 sing-box 生态与多订阅整合</td></tr>
<tr><td><strong>Android</strong></td><td>v2rayNG / Clash Meta for Android</td><td><a href="https://github.com/2dust/v2rayNG" target="_blank" rel="noopener noreferrer">GitHub 2dust/v2rayNG</a> ｜ <a href="https://github.com/MetaCubeX/ClashMetaForAndroid" target="_blank" rel="noopener noreferrer">GitHub ClashMetaForAndroid</a></td><td>CMFA 官方包名为 <code>com.github.metacubex.clash.meta</code>，切勿与已停止维护的旧版 Clash for Android 混同；<strong>警告：NekoBox 原仓库已于 2026-11-21 归档且资料记录同名 Google Play 版曾有第三方控制风险，不再建议作首选</strong></td></tr>
<tr><td><strong>iOS / iPadOS</strong></td><td>Shadowrocket / Stash / Quantumult X / Surge 5 / Streisand</td><td><a href="https://apps.apple.com/us/app/shadowrocket/id932747118" target="_blank" rel="noopener noreferrer">Shadowrocket (id932747118)</a> ｜ <a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" target="_blank" rel="noopener noreferrer">Stash (id1596063349)</a> ｜ <a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" target="_blank" rel="noopener noreferrer">Quantumult X (id1443988620)</a> ｜ <a href="https://apps.apple.com/us/app/surge-5/id1442620678" target="_blank" rel="noopener noreferrer">Surge 5 (id1442620678)</a> ｜ <a href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener noreferrer">Streisand (id6450534064)</a></td><td>中国大陆区商店已下架相关工具，需使用合规非大陆区 Apple ID；安装时必须核对数字 ID 与开发者名称，警惕山寨同名付费 App；sing-box 官方 Apple 入口需从 <a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">sing-box Apple 文档</a> 复核</td></tr>
<tr><td><strong>macOS 独立分发</strong></td><td>Surge Mac / sing-box for macOS</td><td><a href="https://nssurge.com/support/mac/release-notes/" target="_blank" rel="noopener noreferrer">Surge Mac 官方发布说明</a></td><td>Surge Mac 官方购买 FAQ 明确其并非通过 Mac App Store 分发，且 iOS 版授权与 Mac 授权需分别核对，不能自动互通</td></tr>
<tr><td><strong>OpenWrt / Linux</strong></td><td>OpenClash / PassWall2 / Nikki / HomeProxy / v2rayA</td><td><a href="/clients/openwrt/">M-Connect OpenWrt 指南</a> ｜ <a href="/clients/linux/">M-Connect Linux 指南</a></td><td>OpenWrt 插件选型前必须先查路由器剩余 Flash 空间、CPU 指令集（如 <code>aarch64_cortex-a53</code>）及固件防火墙是 <code>iptables</code> 还是 <code>nftables (fw4)</code></td></tr>
</tbody>
</table>
</div>

### 2. GitHub Releases 安装包架构选择与 SHA-256 本地校验实操

很多新手打开 GitHub Releases 页面后，面对十几个 `.exe`、`.dmg`、`.apk`、`.AppImage` 文件往往不知所措。选错架构会导致「打不开」或「性能严重下降（例如在 Apple Silicon M1–M4 上跑 x64 转译版）」。请对照下述硬件规则选择：

1. <strong>Windows 设备</strong>：现代 Intel/AMD 笔记本与台式机全部选择 <code>x64</code>（或 <code>amd64</code>）；仅 Surface Pro X / 骁龙 X Elite 等高通处理器设备选择 <code>arm64</code>。安装包方面，<code>setup.exe</code> 或 <code>.msi</code> 适合固定主力机，<code>portable.zip</code> 适合免安装便携环境。
2. <strong>macOS 设备</strong>：点击屏幕左上角苹果菜单「关于本机」，搭载 M1/M2/M3/M4 系列芯片的设备务必下载 <code>aarch64.dmg</code> 或 <code>arm64.dmg</code>；仅早期 Intel 芯片 Mac 选择 <code>x64.dmg</code>；部分项目提供 <code>universal.dmg</code> 则两类芯片通用。
3. <strong>Android 设备</strong>：绝大部分近 5 年主流手机使用 <code>arm64-v8a.apk</code>；仅极老旧 32 位安卓机需 <code>armeabi-v7a.apk</code>，模拟器通常为 <code>x86_64.apk</code>；若拿不准可选 <code>universal.apk</code>（体积略大但兼容全部架构）。

下载完成后，请立即用系统自带命令行核对 Releases 页面公布的 <code>sha256</code> 校验值（切勿安装任何哈希不匹配的安装包）：

- <strong>Windows PowerShell</strong>：执行 <code>Get-FileHash .\安装包文件名.exe -Algorithm SHA256</code>，将输出的 64 位十六进制字符串与 GitHub Releases 中 <code>checksums.txt</code> 或 Release 说明中的对应值逐位比对。
- <strong>macOS 终端</strong>：执行 <code>shasum -a 256 ~/Downloads/安装包文件名.dmg</code>，比对终端回显哈希与官方发布页是否完全一致。
- <strong>Linux 终端</strong>：执行 <code>sha256sum ~/Downloads/安装包文件名.AppImage</code>，同时检查是否需要执行 <code>chmod +x</code> 赋予可执行权限。

### 3. Apple App Store 发行方身份校验三步法

对于 iOS / iPadOS 用户，绝大部分高仿恶意软件都藏在商店搜索结果的相似名称与买量广告中。打开 App Store 搜索 Shadowrocket、Stash、Quantumult X、Surge 5、Streisand 或 OneClick 时，必须执行三步验证：第一步，核对网页或本站记录的官方产品 ID（例如 Shadowrocket 为 <code>id932747118</code>、OneClick 为 <code>id1545555197</code>），直接通过官方链接跳转比手动输入关键词更安全；第二步，向下滑动至「信息」栏检查开发者名称与历史版本号连续性；第三步，牢记没有任何合法的代理客户端会附送「永久免费节点」，凡是商店简介宣称「买软件送高速无限机场」的同名应用，务必视为高风险陷阱并立刻退出。

## 三、第二步：套餐订阅权限核验与订阅链接安全卫生

拿到干净的客户端后，很多用户的下一步报错来自「根本没有拿到通用订阅链接」或「把链接交给第三方工具导致泄露」。这里必须先理解服务商交付形态的三大分类。

### 1. 专属客户端品牌 vs 第三方订阅品牌：下单前必查边界

在机场盟收录的 34 家品牌中，客户端交付并非千篇一律。结合 <a href="/matrix/clients/">M-Matrix 客户端兼容矩阵</a> 的真实记录，可以分为四类典型模式：

- <strong>自研端与第三方订阅并行（需核对具体套餐）</strong>：例如 <a href="/brands/guangsuyun/">光速云</a> 资料列明提供自研客户端及 Clash、Shadowrocket 订阅；<a href="/brands/xiaoming-cloud/">小明 Cloud</a> 资料列明支持 Clash、Shadowrocket 第三方订阅；<a href="/brands/kexinyun/">可信云</a> 资料列支持第三方客户端但未提供完整软件清单。
- <strong>明确采用专属客户端、不提供通用订阅链接</strong>：例如 <a href="/brands/invisible/">隐形人</a>（原文明确专属客户端，不提供订阅链接）、<a href="/brands/civetnet/">灵猫网络</a>（专属客户端登录，不提供订阅链接）、<a href="/brands/flashleap/">闪跃</a>（专属客户端登录，不提供订阅链接）、<a href="/brands/globalcloud/">全球云</a>（专属客户端，无订阅链接）、<a href="/brands/sogoyun/">SOGO云</a>（自研客户端，正文注明不提供订阅）。若您计划在 OpenWrt 软路由、Linux 无头服务器或 Apple TV 上使用 Clash/Stash 订阅，这类品牌就不适用您的拓扑结构。
- <strong>按具体套餐隔离订阅权限</strong>：例如 <a href="/brands/kuaili/">快狸</a> 在资料中明确记录自研客户端为主，<strong>Clash 与 Shadowrocket 订阅仅限一次性套餐开放</strong>（且当前档位资料中未提供对应一次性价格表）。绝对不能因为某品牌首页写着「支持 Clash」就默认最便宜的月付档也一定能导出订阅。
- <strong>资料口径存在冲突或待核验</strong>：例如 <a href="/brands/firefly/">Firefly</a> 正文注明专属客户端且无订阅，但其他宣传存在「不限客户端」说法；<a href="/brands/worryfree/">无忧链接</a> 详细正文为专属客户端而旧汇总出现第三方订阅说法。遇到此类冲突时，购买前应优先按最小月付试错或联系官方工单确认现行面板是否开放「一键复制 Clash/Mihomo 订阅」。

### 2. 订阅链接的安全属性与四大卫生红线

您的机场订阅地址（通常形如带有随机 Token、<code>token=</code> 或长路径哈希的 HTTPS URL）本质上是一把<strong>无需二次密码验证的通行钥匙</strong>。任何拿到这串 URL 的人都可以拉取您套餐内全部节点地址、加密密码/UUID、监听端口以及实时剩余流量与到期时间。因此，在导入与管理订阅时必须遵守四条安全红线：

1. <strong>严禁使用来历不明的公开「在线订阅转换」网站</strong>：当您需要把 V2Ray/Base64 节点列表转换成 Clash YAML 或 sing-box JSON 时，若把原始订阅 URL 填入第三方公共转换网页，该后端服务器会完整明文请求并缓存您的订阅内容。如果确实需要格式转换，应优先核实机场官方订阅链接是否自带参数（例如在原链接后拼接受官方支持的客户端标识参数，或让支持多格式的客户端如 Hiddify、Karing、Clash Verge Rev 原生识别），其次才考虑在本地 Docker 或个人私有服务端部署开源转换工具。
2. <strong>警惕浏览器自动翻译与公共剪切板</strong>：在面板复制订阅链接时，若浏览器开启了自动翻译插件，切勿复制被翻译软件篡改过大小写或空格的 URL；复制后尽量避免同步到多人共用的云剪切板或公开群聊窗口，截图求助时务必给订阅链接与个人节点列表打码。
3. <strong>理解 <code>Subscription-Userinfo</code> 响应头机制</strong>：合规的 Clash/Mihomo 订阅在拉取配置文件时，服务端会在 HTTP 响应头返回 <code>upload</code>（已用上行字节）、<code>download</code>（已用下行字节）、<code>total</code>（总配额字节）和 <code>expire</code>（到期 Unix 时间戳）。客户端界面显示的剩余流量条即由此计算。若发现面板显示与客户端显示存在微小偏差，通常是因为客户端尚未手动点击「更新订阅」，或服务商后台存在非 1× 倍率节点的统计延迟。
4. <strong>发现泄露后立刻重置订阅凭证</strong>：如果怀疑订阅曾误发给他人或填写进可疑网页，应立刻登录机场用户面板，找到「重置订阅链接 / Reset Subscription」按钮生成全新 Token，并把本地所有设备上的旧订阅链接逐一替换为新地址。

## 四、第三步：导入配置、规则分流（Rule）与三组分离策略模板

成功导入订阅后，客户端界面通常会出现「规则（Rule）」「全局（Global）」「直连（Direct）」三种核心出站模式。新手最常犯的错误就是图省事直接切换为「全局」，结果发现国内软件打不开、网银报错、下载国内安装包把每月 150GB 流量半天耗尽。

### 1. 规则模式 vs 全局模式 vs 直连模式深度对照

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>工作模式</th><th>底层路由逻辑</th><th>适用场景</th><th>主要风险与代价</th></tr></thead>
<tbody>
<tr><td><strong>规则模式（Rule）</strong></td><td>按域名（DOMAIN）、IP 段（IP-CIDR）与地理位置数据库（GeoIP / GeoSite / Rule-Set）逐条匹配后分发到对应策略组或 <code>DIRECT</code></td><td>日常 95% 以上的办公、网页浏览、AI 辅助与流媒体观看</td><td>极少数冷门海外新域名可能被误判为直连，需要补充单条自定义规则或切换至兜底策略组</td></tr>
<tr><td><strong>全局模式（Global）</strong></td><td>几乎所有经过代理端口或虚拟网卡的流量（除客户端内建保留私网外）全部强制送往选定的单一出口节点</td><td>仅用于临时排查某网站是否因规则漏判导致打不开，或纯海外环境单节点测速对照</td><td>国内视频/网盘/系统更新全走代理，导致高延迟卡顿、国内账号异地风控及流量额度飞速耗尽</td></tr>
<tr><td><strong>直连模式（Direct）</strong></td><td>所有流量直接走本地物理宽带网关，仅保留客户端本地抓包或日志观测（如启用），不经过远端节点</td><td>临时需要用本地真实宽带直连校园网、内网 ERP、国内网银或对比直连网速</td><td>完全失去跨境访问能力；若需彻底断开接管，仍建议直接关闭系统代理/TUN 开关</td></tr>
</tbody>
</table>
</div>

### 2. 结合实测证据的「三组分离策略模板」实战

仅仅开启「规则模式」还不够。本站归档的 <a href="/evidence/">24 份实测与解锁截图证据</a> 清晰揭示了一个反直觉事实：同一个机场订阅内，不同地区节点的功能可用性高度分化——例如在 2026-08-19 光速云 70 节点 VLESS/AnyTLS 专项快照中，香港节点延迟极低（历史文字仅 22ms）且吞吐充沛，但 OpenAI 检测多表现为「仅 APP(HK)」而网页端受限，部分台湾或新加坡节点甚至出现 YouTube 地区被识别为「送中（CN）」的样本（类似现象也在 2026-07-18 无忧链接 50 节点快照中出现过）。如果把所有海外流量都塞进单一的「自动测速（url-test）」组，客户端往往会因为香港节点 ping 值最低而把 ChatGPT、Gemini 和 YouTube 全部导向香港，引发网页风控或地区锁定。

因此，在 Clash Verge Rev、FlClash、Stash 或 OpenClash 中，最稳妥的工程实践是利用软件自带的「覆写（Script / Rules Override）」功能，建立<strong>三组分离分流策略</strong>：

1. <strong>高速通用组（Proxy / 优先港台新低延迟节点）</strong>：用于 GitHub、npm、PyPI、Google 搜索与常规海外技术文档。可设为 <code>url-test</code> 自动选优或手动固定低延迟亚太节点，追求最小往返时延与高吞吐。
2. <strong>AI 工具专用组（AI-Tools / 手动固定非受限美日新节点）</strong>：通过前置域名规则把 OpenAI、Claude、Gemini、Cursor、Perplexity 相关域名与 API 端点显式路由至该组。<strong>切忌在该组使用高频自动测速切换</strong>，因为 AI 平台极易对短时间内频繁跳变出口 IP 的会话触发 403 拦截或 Cloudflare 人机验证循环，应当手动钉选一个实测可用的美国或日本节点长期保持会话稳定。
3. <strong>流媒体与特定平台组（Streaming / 人工核验非送中节点）</strong>：将 Netflix、Disney+、YouTube、HBO Max 或动画疯（Bahamut）单独分组，固定至经过验证未触发送中（CN）且具备对应版权区解锁的节点。若希望查看 4K 视频却又担心扣费过多，可同时在此组避开高倍率节点（保持 1× 倍率优先）。

### 3. 避免破坏本地与内网环境的「直连兜底清单」

无论使用哪款客户端，都要确认本地私有网络段、学校或公司内网域名以及代理软件自身的更新域名处于直连或防环路列表：例如局域网段 <code>10.0.0.0/8</code>、<code>172.16.0.0/12</code>、<code>192.168.0.0/16</code>、<code>127.0.0.0/8</code> 以及局域网 mDNS 后缀 <code>&#42;.local</code>。若您在办公电脑同时连接企业内部 OA 或 NAS 存储，建议把内网域名显式添加在规则最顶部（Rule 匹配遵循自上而下「先命中先执行」原则）。

## 五、第四步：DNS 防泄漏与 Fake-IP vs Redir-Host 原理配置

即使客户端显示「已连接」且分流规则完美无缺，如果 DNS 配置存在漏洞，您的访问仍然可能出现「网页打不开」「Google 始终跳转本地化受限提示」或「隐私查询明文暴露给运营商 DNS」等问题。这一现象在网络排查中统称为 <strong>DNS 泄漏与污染</strong>。

### 1. DNS 泄漏是如何发生的？

在默认操作系统行为下，当浏览器准备访问一个海外域名时，系统会先向网卡配置的首选 DNS（通常是路由器转发的宽带运营商 114/运营商内网 DNS，或系统开启的外部明文 UDP 53 端口）发起查询。如果客户端仅开启了简单的 HTTP 系统代理而未妥善接管 DNS，或者在 TUN 模式下没有拦截 53 端口流量，就会出现两种灾难：其一，国内运营商 DNS 直接返回被污染的虚假 IP 或直接丢弃请求，导致海外站点握手超时；其二，即使域名最终成功连接了代理，您在本地发出的 UDP 53 查询报文已经明文穿过本地物理宽带。

### 2. Fake-IP 与 Redir-Host 两种主流架构对比

以 Mihomo（Clash Meta）与 sing-box 为代表的现代内核，主要提供 <code>fake-ip</code> 与 <code>redir-host</code> 两种增强 DNS 模式。两者的工作机理与适用边界差异极大：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>对比维度</th><th>Fake-IP 模式（推荐大多数桌面与移动场景）</th><th>Redir-Host 模式（适合特定调试或兼容老旧设备）</th></tr></thead>
<tbody>
<tr><td><strong>解析机制</strong></td><td>本地收到域名请求后，不等待远端真实 IP 返回，立即从保留地址段（如 <code>198.18.0.1/16</code>）分配一个虚假 IP 给系统，同时记录「假 IP ↔ 真实域名」映射表；代理内核接管流量后直接把<strong>域名</strong>发给远端节点在境外解析</td><td>本地必须先通过配置的上游 DNS（如 DoH/DoT 或代理隧道内 DNS）向真实服务器查询目标域名对应的真实 IP，再把真实 IP 返回给系统并依据 IP-CIDR 规则匹配</td></tr>
<tr><td><strong>延迟表现</strong></td><td><strong>极低</strong>，几乎省去一次完整本地往返 DNS 解析等待时间，网页首包响应明显更干脆</td><td>相对多出一次前置 DNS 查询往返，尤其海外 DNS 若未走代理或缓存未命中时会感到轻微停顿</td></tr>
<tr><td><strong>防污染与泄漏</strong></td><td>远端解析彻底绕开本地运营商污染；即使目标域名被本地干扰也能正常把域名送入节点隧道</td><td>必须严格搭配国内 DoH（<code>default-nameserver</code>/<code>nameserver</code>）与海外加密 DNS（<code>fallback</code>），配置不当极易产生污染或死循环</td></tr>
<tr><td><strong>常见副作用</strong></td><td>在终端执行 <code>ping</code> 海外域名时会看到返回 <code>198.18.x.x</code> 假地址（属正常现象而非故障）；部分依赖真实 IP 或 STUN 协议的软件（如游戏语音、时间同步 NTP、企业 VPN 拨号）如果不放行会失灵</td><td>需要路由器或本机维持更大的真实 DNS 状态表，某些软件内置硬编码 IP 直连时规则匹配复杂度较高</td></tr>
</tbody>
</table>
</div>

### 3. 防泄漏核心配置要点与必放行名单（fake-ip-filter）

在 Mihomo/Clash 配置中要彻底堵住 DNS 泄漏，需要同时照顾四项参数：

1. <strong>显式区分引导 DNS 与加密上游</strong>：使用纯 IP 填写 <code>default-nameserver</code>（用于仅在初始化阶段解析 DoH 域名，例如国内公共 DNS IP），在 <code>nameserver</code> 中配置国内低延迟 DoH 地址处理国内域名，在 <code>proxy-server-nameserver</code> 中单独指定用于解析机场节点自身域名的 DNS，防止「连节点之前先要把节点域名送去代理自身解析」引发的死循环。
2. <strong>开启规则联动解析（<code>respect-rules: true</code>）</strong>：确保非直连域名尽量通过远端代理出口进行解析，或由 <code>nameserver-policy</code> 按 <code>geosite:cn</code> 与非 CN 域名严格隔离解析通道。
3. <strong>维护完备的 <code>fake-ip-filter</code> 白名单</strong>：必须把以下几类域名排除在 Fake-IP 分配之外，改走真实解析：局域网及本机服务（<code>&#42;.lan</code>、<code>&#42;.local</code>）、网络时间同步（<code>time.&#42;.com</code>、<code>ntp.&#42;.com</code>，避免系统时间漂移引发 TLS 校验报错）、Windows 网络连通性探测（<code>&#42;.msftconnecttest.com</code>、<code>&#42;.msftncsi.com</code>）、游戏联机/语音（<code>stun.&#42;.&#42;</code>、<code>&#42;.nintendo.net</code>、<code>&#42;.playstation.net</code>）以及网银安全控件域名。
4. <strong>管住浏览器自带安全 DNS 与 IPv6 堆栈</strong>：Chrome、Edge 与 Firefox 默认或近期版本可能开启「使用安全 DNS（DoH）」。如果浏览器绕过系统本地 DNS 直接用内置 HTTPS 请求向某个外部 DoH 发包，不仅会让客户端的域名规则失效，还可能引发分流混乱——建议在使用客户端规则分流时关闭浏览器的独立 DoH，交由代理客户端统一接管。同时，若您的本地宽带开启了原生 IPv6 但机场节点并不支持 IPv6 转发，务必在客户端中关闭 IPv6 或开启 TUN 的 <code>dns-hijack</code> 并阻断漏出的 IPv6 DNS 请求，避免出现「IPv4 走代理、IPv6 裸奔泄漏真实本地地址」的隐蔽问题。

## 六、第五步：系统代理（System Proxy）vs TUN 虚拟网卡模式选型

在 Clash Verge Rev、Clash Party、FlClash、v2rayN 与 Hiddify 等桌面客户端主界面中，您几乎都会看到两个独立开关：「系统代理」与「TUN 模式（虚拟网卡）」。理解它们的底层边界，可以避免 80% 的「浏览器能上但终端/软件连不上」疑惑。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>技术指标</th><th>系统代理（System Proxy）</th><th>TUN 模式（Virtual NIC / 虚拟网卡）</th></tr></thead>
<tbody>
<tr><td><strong>操作系统层级</strong></td><td>应用层配置（写入 Windows Internet Settings 或 macOS Network Proxy 端口，如 <code>127.0.0.1:7897</code>）</td><td>网络层虚拟网卡驱动（Windows 下 Wintun，macOS 下 <code>utun</code>，Linux 下 <code>tun0</code>，Android 下 <code>VpnService</code>）</td></tr>
<tr><td><strong>权限需求</strong></td><td>普通用户权限即可启动，无需系统管理员弹窗授权</td><td>需要高权限（Windows 需安装 Service Mode 服务或管理员启动，macOS 需输入开机密码授权 Helper，Linux 需 <code>CAP_NET_ADMIN</code>）</td></tr>
<tr><td><strong>流量接管范围</strong></td><td>仅限主动读取系统代理设置的程序（主流浏览器、部分桌面 App）；不支持裸 TCP/UDP 通信的终端命令与多数游戏</td><td>接管设备发出的几乎全部 TCP、UDP 与 ICMP 流量，天然覆盖终端 CLI（<code>git</code>/<code>curl</code>/<code>npm</code>）、IDE 编码代理、Docker 容器与游戏进程</td></tr>
<tr><td><strong>系统资源与冲突风险</strong></td><td>开销极低，退出软件时自动清除注册表/系统代理设置（若异常崩溃可能残留端口设置，导致断网）</td><td>存在虚拟路由表修改，若同时运行企业 VPN（如 Cisco AnyConnect、WireGuard、Tailscale）或 WSL2 桥接网络，容易发生路由表与子网碰撞</td></tr>
<tr><td><strong>最佳使用策略</strong></td><td>日常仅使用浏览器查资料、轻度网页 AI 对话与流媒体播放时的首选默认开关</td><td>需要使用 Claude Code / Codex CLI / Cursor 终端、系统级 UDP 游戏、不遵循系统代理的桌面软件时按需开启</td></tr>
</tbody>
</table>
</div>

### 实操建议：不要同时打开两个代理软件的系统代理或 TUN

当您在一台电脑上同时安装了 v2rayN 与 Clash Verge Rev，或者同时挂着公司内网 VPN 时，务必确认同一时间只有一套软件处于接管状态。在开启 Clash Verge Rev 的 TUN 模式时，通常建议<strong>关闭同一软件内的「系统代理」开关或保持互斥</strong>（部分客户端会自动处理，但老版本或跨软件组合容易造成流量二次回环，表现就是网页无限转圈、CPU 占用飙升）。

## 七、第六步：订阅与客户端日常维护标准化操作流程（SOP）

一套稳定的网络环境，七分靠初次规范部署，三分靠日常运维卫生。按照以下周期性 SOP 执行维护，能最大程度避免「昨天还好好的今天突然全挂」以及「账单/流量超支」问题：

### 1. 初次上线 15 分钟验证闭环（Day-0 Checklist）

- <strong>第一步（时间校准）</strong>：确认系统时间误差在 ±10 秒以内（可在系统设置开启自动对时，避免超过 60 秒引发 VMess/TLS 握手直接失败）。
- <strong>第二步（基础连通与分流验证）</strong>：开启规则模式后，分别访问一个国内站点和一个海外目标站点，进入客户端「连接（Connections）」实时日志面板，确认国内站点命中 <code>DIRECT</code> 且目标远端地址为真实直连 IP，海外站点命中目标策略组。
- <strong>第三步（DNS 与 IP 归属核验）</strong>：在「连接」日志中查看海外域名是否触发了正确的域名规则，确认非预期流量未走 <code>MATCH/FINAL</code> 误入高倍率节点；测试多设备场景时，逐一核对是否触及部分品牌的在线设备数限制（如 Roxi VIP 限 3 台、SVIP 限 5 台含路由器）。

### 2. 每周与每月例行检查（Weekly / Monthly SOP）

1. <strong>每月核对账单重置日与流量结构</strong>：注意区分「自然月 1 号重置」与「按购买日每 30 天重置」，以及像 <a href="/brands/guangsuyun/">光速云 147 元致敬斯诺克永久套餐（247GB 一次性总量）</a> 或 <a href="/brands/twilight/">暮光加速不限时包</a> 这类不按月重置的总量池。若月度消耗接近上限，可通过 <a href="/portfolio/">M-Portfolio 组合预算工作台</a> 重新测算月付升档或补充一次性备用池的现金流效率。
2. <strong>警惕非 1× 倍率节点消耗</strong>：在切换至冷门地区、专享解锁节点或高成本专线节点前，留意节点名称中是否标注 <code>2x</code>、<code>3x</code> 或 <code>0.5x</code> 等倍率后缀。大文件下载、Docker 镜像拉取或 4K 视频挂机前，务必切回 1× 倍率节点或关闭代理。
3. <strong>更新订阅前与升级客户端前的本地备份原则</strong>：在升级 Clash Party、FlClash 或 OpenWrt 上的 OpenClash/Nikki 之前，先进入配置目录把正在稳定运行的 YAML 配置文件与自定义覆写脚本复制一份保存到桌面备份文件夹。遇到新版内核兼容性波动时，可立即回退旧版本内核并恢复配置。
4. <strong>长期不出差/停用时的安全下线</strong>：如果某台办公电脑长期闲置或移交他人，应先清除客户端内保存的全部机场订阅链接与节点配置，并取消「开机自启」与「后台服务（Service Mode）」，防止设备被他人占用或后台程序持续刷新无效流量。

## 八、站内工具联动与进阶排查入口

完成基础配置后，如果您需要根据具体使用人群挑选最匹配的硬件与套餐方案，或在实际使用中遇到了节点超时、TLS 报错与风控拦截，可直接进入以下关联枢纽：

<div class="mosaic-panel" style="margin: 16px 0;">
<strong>Cluster 7 与全站联动导航：</strong>
<a href="/scenarios/">查看 7 大场景使用研究手册（学生/OpenWrt/AI编程/短剧/4K流媒体）</a> ｜
<a href="/diagnostics/">进入系统化网络故障诊断决策树（超时/时钟/TUN/DNS/AI 403）</a> ｜
<a href="/intel/">阅读风险情报与防钓鱼避坑指南</a> ｜
<a href="/clients/">查询 28 份跨平台官方客户端档案</a> ｜
<a href="/matrix/">在 M-Matrix 对照 34 品牌订阅与设备权限</a> ｜
<a href="/evidence/">查阅 24 份实测与流媒体解锁截图样本</a>
</div>

## 常见问题与深度核验（AEO）

### 安装代理客户端之前为什么要核对 GitHub 仓库所有者和 SHA-256 校验值？

代理客户端在运行时通常需要接管系统代理配置或申请 TUN 虚拟网卡权限，来历不明的汉化破解版或仿冒网站安装包极易植入恶意劫持代码或窃取订阅凭证。通过官方开源仓库 Releases 页面核对发行方账号与安装包 SHA-256 摘要，可以确保本地运行的二进制文件与开发者原始编译产物完全一致。

### 买了代理客户端软件授权（如 Shadowrocket）是否就已经包含机场节点流量？

不包含。客户端软件与机场订阅服务属于两类完全独立的实体。无论是免费开源的 Clash Verge Rev、v2rayNG、FlClash，还是需要在非大陆区 App Store 付费购买的 Shadowrocket、Stash、Quantumult X、Surge 5，软件本身都不附带任何节点或跨境流量，您仍需另外获取兼容的服务配置。

### 为什么有些机场明明写着支持多平台，却找不到 Clash 或 Shadowrocket 订阅链接？

不同服务商的交付架构存在显著差异。以本站档案库记录为例，隐形人、灵猫网络、闪跃、全球云、SOGO云等品牌在资料中明确采用专属客户端登录且不提供通用订阅链接；快狸的 Clash 与 Shadowrocket 订阅仅限一次性套餐；而 Firefly、无忧链接在不同资料口径中存在冲突，下单前必须确认您所选具体套餐是否开放第三方订阅权限。

### 订阅链接为什么不能随便粘贴到第三方在线订阅转换网站？

机场订阅链接本质上等同于您账户的 Bearer 访问凭证，URL 中通常包含用户 Token、UUID 或节点密码以及服务器集群地址。将完整订阅链接提交给未知的在线后端转换服务，可能导致节点拓扑与个人凭证被第三方日志记录甚至被他人盗刷流量，应优先使用服务商原生支持格式或本地规则覆写功能。

### 日常使用应该选择规则分流模式还是全局代理模式？

绝大多数日常办公与消费场景应当首选规则分流（Rule）模式，而非全局（Global）模式。规则模式可以让国内网站、网银、本地局域网设备与低延迟游戏直连本地宽带，避免白白消耗跨境配额或触发国内应用异常定位风控；全局模式仅建议在排查某条分流规则漏判或测试全链路出口时临时使用。

### 系统代理模式和 TUN 虚拟网卡模式的核心技术区别是什么？

系统代理主要在操作系统设置 HTTP 或 SOCKS5 代理端口，依赖应用程序主动读取环境变量或系统代理设置，浏览器通常支持良好，但命令行工具、Docker、UWP 应用及游戏进程常会绕过系统代理。TUN 模式则在操作系统网络层创建虚拟网卡直接接管三层 IP 与 UDP/TCP 数据包，覆盖范围更全，但需要管理员或后台服务权限，且需配合完善的路由排除规则。

### 什么是 DNS 泄漏，开启 Fake-IP 模式能解决哪些问题？

DNS 泄漏指代理已经开启，但本地设备仍直接向国内运营商默认 DNS 发送海外域名解析请求，导致解析被污染、返回错误 IP 或暴露真实访问意图。开启规范配置的客户端 DNS 模块并配合 Fake-IP 模式，可以在本地直接返回保留段虚拟 IP 并把真实域名交由远端节点解析，从而显著降低延迟并阻断本地污染，但需要通过 fake-ip-filter 放行局域网与时间同步域名。

### 已经归档停更的旧客户端（如 NekoBox for Android）还能继续作为首选下载吗？

不宜再将已归档项目作为新用户的首选。根据本站客户端库档案记录，MatsuriDayo/NekoBoxForAndroid 原仓库已于 2026-11-21 归档，且原资料明确记录同名 Google Play 应用存在被第三方控制的警告。旧设备如仍保留历史版本应注意协议与系统漏洞风险，新部署建议迁移至仍在活跃维护的 v2rayNG、FlClash、Hiddify 或 Clash Meta for Android。

### 订阅更新时出现流量配额不准或节点全消失该如何安全处理？

首先切勿急于删除全部配置或随意重置订阅 Token，应先检查客户端是否开启了过滤关键词（Exclude/Filter）导致节点被隐藏，同时确认本地网络下服务商最新公告的备用订阅域名是否可访问。在任何修改或迁移操作前，务必先导出并备份当前可用的本地 YAML 或 JSON 配置文件副本。

### 为什么同一份套餐的月度流量明明没怎么看视频却消耗得很快？

常见诱因有三类：第一是全局模式或错误的分流规则导致国内网盘下载、系统更新、云备份和视频软件走入了代理通道；第二是部分机场节点存在非 1× 的流量倍率（例如 2× 或 3× 倍率节点消耗 1GB 实际扣减 2GB–3GB 额度）；第三是后台 Docker 拉取、Git 大文件或 AI 模型权重同步在 TUN 模式下自动走了海外节点。
