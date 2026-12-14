---
title: "macOS 代理客户端大全（Apple Silicon 与 Intel 架构实战指南）"
description: "完整收录适用于 macOS 平台的 11 款代理客户端档案与官方入口（Clash Verge Rev、Surge Mac、sing-box for macOS、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Clash Party、v2rayA），深度剖析 Apple Silicon arm64 与 Intel x86_64 安装包差异、Surge Mac 增强模式、NetworkExtension 权限、DNS 冲突与终端/Docker 穿透配置。"
h1: "macOS 代理客户端大全（Apple Silicon 与 Intel）"
shortTitle: "macOS 客户端"
schemaType: "CollectionPage"
categoryBadge: "macOS 平台专题"
handcrafted: true
wordCount: 10689
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "开启系统代理是否就等于开启TUN？"
    a: "不是。macOS 系统代理通过 networksetup 修改 Wi-Fi 或以太网接口的 HTTP/HTTPS/SOCKS 代理配置，仅影响遵守系统网络设置的应用（如 Safari、Chrome）；TUN 模式（或 Surge Mac 增强模式）会创建 utun 虚拟网卡并接管底层路由，能够代理终端命令行、Docker 容器与非系统代理应用，具体权限与行为取决于软件与 macOS 版本。"
  - q: "Clash Verge Rev官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 clash-verge-rev/clash-verge-rev。Mac 用户请根据处理器选择对应的 dmg 安装包：M1/M2/M3/M4 系列 Apple Silicon 芯片选择 aarch64 或 arm64 版本，旧款 Intel Mac 选择 x64 或 x86_64 版本，不要依赖第三方搬运站。"
  - q: "Clash Verge Rev能使用所有机场套餐吗？"
    a: "不能保证。软件与机场订阅属于独立服务实体，需同时核对机场是否提供第三方 Clash YAML 订阅（排除专属客户端限定品牌）、具体套餐权限及当前 Mihomo 内核支持的协议参数。"
  - q: "为什么同一节点换核心后可能无法连接？"
    a: "在 v2rayN 或 Clash Nyanpasu 等支持切换核心的 Mac 客户端中，Xray、sing-box 与 Mihomo 对 VLESS Reality、Hysteria 2 与 AnyTLS 等协议的参数解析与默认 TLS 指纹存在差异，换核后须核对节点协议字段及内核版本要求。"
  - q: "v2rayN官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 2dust/v2rayN。macOS 版本与 Windows/Linux 共用同一官方仓库 Release 入口，下载时需认准 macos-arm64 或 macos-64 标识并结合所选核心（Xray/sing-box）核对权限。"
  - q: "v2rayN能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否支持第三方节点订阅导出及协议兼容边界；若机场仅下发特定客户端专属 YAML 或封闭登录包，v2rayN 无法直接按默认格式解析。"
  - q: "Surge Mac 可以在 Mac App Store 搜到并直接购买吗，买过 iOS 版 Surge 5 可以免费用 Mac 版吗？"
    a: "不可以。Surge 官方网站购买 FAQ 已明确说明 Surge Mac 并非通过 Mac App Store 分发，必须前往官网下载独立 DMG 安装包与核对授权；同时 Surge 5（iOS）与 Surge Mac 属于不同平台与不同授权体系，购买 iOS 版并不自动赠送或解锁 Mac 桌面授权。"
  - q: "Apple Silicon（M1/M2/M3/M4）Mac 下载错了 Intel x86_64 安装包虽然能通过 Rosetta 2 打开，为什么还是不建议这样用？"
    a: "通过 Rosetta 2 转译运行 x86_64 代理内核会持续产生额外的 CPU 指令转译开销，高吞吐下载时耗电明显增加且影响笔记本续航；此外部分内置的虚拟网卡授权助手与系统扩展在架构不匹配时可能引发权限校验异常，因此 Apple Silicon 芯片务必优先安装原生 arm64/aarch64 构建。"
  - q: "在 macOS 上打开 GitHub 下载的开源代理软件提示「已损坏，无法打开」或「无法验证开发者」怎么办？"
    a: "这是因为多数开源软件未向苹果支付年费进行公证（Notarization），触发了 macOS Gatekeeper 的 com.apple.quarantine 隔离属性。在确认安装包来自本页核对的官方 GitHub Release 并校验哈希一致后，可在「系统设置 → 隐私与安全性」底部点击「仍要打开」，或在终端使用 xattr 命令清除官方应用包的隔离标记。"
  - q: "为什么在 Mac 上开启 TUN 或增强模式后，AirDrop 隔空投送、iPhone 镜像或局域网打印机突然失灵，或者与 iCloud 专用代理冲突？"
    a: "第一，若将全部流量强制走远端代理而未在配置中放行局域网网段（192.168.0.0/16、10.0.0.0/8）与 *.local mDNS 组播域名，会导致 Bonjour/AirDrop 发现失败；第二，macOS 系统自带的 iCloud Private Relay（专用代理）会拦截并加密 Safari 与部分系统 DNS 流量，与本地 TUN 代理并发时极易引起 DNS 冲突或网页白屏，建议关闭系统专用代理或将规则对齐。"
---

# macOS 代理客户端大全（Apple Silicon 与 Intel）

<strong>核心结论（Answer-First）：</strong> 本页完整收录适用于 <strong>macOS</strong> 环境的 <strong>11 份</strong> 客户端软件档案，覆盖 <strong>Mihomo 开源生态</strong>（Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、Clash Party）、<strong>Apple 原生商业与官方生态</strong>（Surge Mac、sing-box for macOS [SFM]）、<strong>五端跨平台生态</strong>（Hiddify、Karing）以及 <strong>多核心节点与 Web 管理工具</strong>（v2rayN、v2rayA）。在 macOS 上部署代理软件，必须重点把关四大平台专有技术点：<strong>① 芯片架构匹配</strong>（Apple Silicon 原生 <code>arm64/aarch64</code> vs Intel <code>x86_64</code>）；<strong>② 分发与授权渠道差异</strong>（Surge Mac 仅官网独立分发而不在 Mac App Store 上架，且与 iOS 版授权分离）；<strong>③ 系统级接管权限</strong>（Surge 增强模式 <code>utun</code>、Clash Helper 服务提权 vs SFM <code>NEPacketTunnelProvider</code> 网络扩展）；<strong>④ macOS 生态兼容保护</strong>（关闭 iCloud Private Relay 冲突、保留 <code>&#42;.local</code> AirDrop/Bonjour 服务以及终端/Homebrew/OrbStack 穿透）。请记住：所有软件均不自带节点流量，须配合合法机场的兼容订阅使用。

## 一、macOS 11 款代理客户端全景对比矩阵

在 macOS 上同时安装多款代理客户端不会自动提升速度，反而极易造成菜单栏常驻 Helper 冲突、<code>utun</code> 路由抢占或系统网络代理设置相互覆盖。请先通过下表确定唯一主力客户端方案：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>客户端名称</th>
  <th>底层架构 / 核心</th>
  <th>Apple Silicon / Intel 架构说明</th>
  <th>分发方式与授权属性</th>
  <th>核心研究焦点与 Mac 场景定位</th>
  <th>官方入口</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Clash Verge Rev</strong></td>
  <td>Mihomo（Clash.Meta）</td>
  <td>提供独立 <code>aarch64</code> 与 <code>x64</code> DMG</td>
  <td>开源免费（GitHub Release）</td>
  <td>Tauri 轻量原生外壳，支持系统代理与 TUN Helper 后台服务，Mac 桌面热门主力</td>
  <td><a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Surge Mac</strong></td>
  <td>Surge 自研闭源核心</td>
  <td>原生支持 Apple Silicon 与 Intel</td>
  <td>官网独立商业授权（非 Mac App Store）</td>
  <td>专业级桌面网络调试、HTTP 抓包重写、Enhanced Mode 虚拟网卡与局域网网关</td>
  <td><a href="https://nssurge.com/support/mac/release-notes/" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>sing-box for macOS</strong></td>
  <td>sing-box（官方 SFM）</td>
  <td>独立安装包与芯片架构以官方 Apple 文档为准</td>
  <td>官方独立/商店分发（按官方 Apple 文档核实）</td>
  <td>遵循 Apple NetworkExtension 规范的原生配置体验，适合标准 sing-box JSON</td>
  <td><a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>v2rayN</strong></td>
  <td>Xray / sing-box 等多核心</td>
  <td>区分 <code>macos-arm64</code> 与 <code>macos-64</code></td>
  <td>开源免费（GitHub Release）</td>
  <td>支持桌面端多核心切换与单节点 URI 管理，适合开发者灵活调试不同传输层参数</td>
  <td><a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>FlClash</strong></td>
  <td>ClashMeta（Mihomo）</td>
  <td>按当前仓库 <code>concord-net/FlClash</code> 核实 DMG</td>
  <td>开源免费（GitHub Release）</td>
  <td>Flutter 构建的四端一致界面，适合跨 macOS、Windows 与 Android 的用户</td>
  <td><a href="https://github.com/concord-net/FlClash" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Clash Nyanpasu</strong></td>
  <td>Mihomo / 多内核</td>
  <td>提供 Apple Silicon 与 Intel 对应发布资产</td>
  <td>开源免费（GitHub Release）</td>
  <td>强调桌面端配置增强、多核心版本管理与不同分支间的配置迁移体验</td>
  <td><a href="https://github.com/LibNyanpasu/clash-nyanpasu" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Hiddify</strong></td>
  <td>sing-box / Xray 多协议</td>
  <td>支持 macOS 通用或分架构打包</td>
  <td>开源免费（GitHub Release）</td>
  <td>五端覆盖，导入配置步骤极简，内置多地区预设路由规则</td>
  <td><a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Karing</strong></td>
  <td>sing-box 生态</td>
  <td>支持 Apple Silicon 与 Intel</td>
  <td>免费下载（按项目 Release / 商店渠道核对）</td>
  <td>支持多订阅合并路由、同时兼容 Clash 规则与 sing-box 规则语法</td>
  <td><a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Clash Mi</strong></td>
  <td>Mihomo</td>
  <td>覆盖五大系统，Mac 包按发布页核实</td>
  <td>免费下载（按项目官方渠道核对）</td>
  <td>与 Karing 同属 KaringX 体系，但聚焦标准 Mihomo 与 Clash YAML 配置</td>
  <td><a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Clash Party</strong></td>
  <td>Mihomo（原 Mihomo Party）</td>
  <td>macOS 安装包须按发行版页面核对架构</td>
  <td>开源免费（GitHub Release）</td>
  <td>原 Mihomo Party 更名项目，提供图形化配置覆写与简洁的规则调试界面</td>
  <td><a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>v2rayA</strong></td>
  <td>Xray 系核心</td>
  <td>支持 macOS 服务部署与 Homebrew/二进制运行</td>
  <td>开源免费（GitHub Release）</td>
  <td>无桌面弹窗依赖的 Web 管理客户端，适合在 Mac mini 家庭服务器上后台运行</td>
  <td><a href="https://github.com/v2rayA/v2rayA" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
</tbody>
</table>
</div>

## 二、macOS 11 款客户端逐项档案详解

### 1. Clash Verge Rev
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> Mihomo、Clash YAML、系统代理与 TUN
- <strong>支持平台：</strong> Windows、macOS、Linux
- <strong>功能核对：</strong> 桌面图形客户端，原资料记录 Mihomo、规则及 TUN；依托 Tauri 框架在 macOS 上保持较低的常驻内存占用，避免 Electron 应用在 8GB/16GB 内存 MacBook Air 上长期后台驻留造成的内存压力。
- <strong>macOS 实操要点：</strong> 务必区分 M 系列芯片的 <code>aarch64.dmg</code> 与 Intel 芯片的 <code>x64.dmg</code>。开启 TUN 模式时，需按照提示输入管理员密码授权安装本地服务组件，授权后软件可通过 <code>utun</code> 接管终端 <code>brew</code>、<code>git</code> 与各类桌面软件流量。

### 2. Surge Mac
- <strong>官方项目/商店入口：</strong> <a href="https://nssurge.com/support/mac/release-notes/" target="_blank" rel="noopener noreferrer">官方入口（Surge 官方发布说明）</a>
- <strong>研究焦点：</strong> 桌面网络调试、授权及版本迁移
- <strong>支持平台：</strong> macOS
- <strong>功能核对：</strong> 官方网站提供 Mac 版本发布说明，官方购买 FAQ 明确 Mac 版并非 Mac App Store 分发。Surge Mac 与 iOS 端 Surge 5 属于相互独立的软件授权产品，购买 iOS 版不会自动获得 Mac 授权。
- <strong>macOS 实操要点：</strong> Surge Mac 定位为高阶网络调试与专业代理网关工具，除常规策略组路由外，其标志性的 <strong>Enhanced Mode（增强模式）</strong> 会在 macOS 内核拉起虚拟网卡并可开启 <strong>Gateway Mode（局域网网关/DHCP 接管）</strong>，无需软路由即可让同一局域网下的 Apple TV、PlayStation 或测试机通过 Mac 走代理。同时支持精细的 HTTPS 解密抓包、Header/Body 请求重写与本地 DNS 映射，适合全栈工程师、移动开发调试人员以及预算充足的重度 Apple 生态用户。注意：Surge 使用专属 <code>.conf</code> 配置格式，部分仅下发 Clash YAML 的机场需要确认是否提供 Surge 专属订阅链接或通过合规转换导入。

### 3. sing-box for macOS
- <strong>官方项目/商店入口：</strong> <a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口（sing-box Apple 客户端文档）</a>
- <strong>研究焦点：</strong> Apple 原生配置与独立安装包
- <strong>支持平台：</strong> macOS
- <strong>功能核对：</strong> 官方 Apple 平台文档列出 <code>SFM</code>（sing-box for macOS），具体安装方式（App Store 渠道与独立签名分发包差异）与 CPU 架构以官方文档和发布资产为准。
- <strong>macOS 实操要点：</strong> 官方明确提醒需要区分图形客户端 SFM（依赖 Apple <code>NetworkExtension</code> 体系或独立权限）与 Homebrew 安装的 <code>sing-box</code> 命令行核心程序。两者虽然共用相同的底层 JSON 配置结构，但 SFM 在系统中注册为原生 VPN/网络扩展配置项，可在 macOS 菜单栏状态切换与「系统设置 → VPN」中集中管理，而命令行核心适合作为无界面后台守护进程使用。

### 4. v2rayN
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 多核心、节点管理与配置格式
- <strong>支持平台：</strong> Windows、macOS、Linux
- <strong>功能核对：</strong> 项目说明支持 Xray、sing-box 等核心及三大桌面平台；具体协议按选用核心与版本核对。
- <strong>macOS 实操要点：</strong> v2rayN 近年已正式提供跨平台桌面构建，支持将 macOS 上常见的单条 VLESS/Reality/Trojan 节点链接快速导入并切换不同底层核心测试连接性。首次在 macOS 上运行时需注意按系统安全提示放行核心二进制文件的执行权限，否则会出现“GUI 启动成功但无法监听本地端口”的现象。

### 5. FlClash
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/concord-net/FlClash" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 跨平台规则管理与 Clash 配置
- <strong>支持平台：</strong> Windows、Android、macOS、Linux
- <strong>功能核对：</strong> 原仓库 <code>chen08209/FlClash</code> 本次访问跳转至 <code>concord-net/FlClash</code>；项目基于 ClashMeta。
- <strong>macOS 实操要点：</strong> 界面风格高度现代化且四端完全统一，适合习惯在 MacBook 与 Android 手机之间切换、希望以同一操作习惯管理 Clash YAML 订阅的用户。

### 6. Clash Nyanpasu
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/LibNyanpasu/clash-nyanpasu" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 桌面配置增强、内核与迁移
- <strong>支持平台：</strong> Windows、macOS、Linux
- <strong>功能核对：</strong> 原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。
- <strong>macOS 实操要点：</strong> 适合需要在 macOS 上频繁对比 Mihomo 与其他分支内核行为、或精细管理多个配置合并策略的桌面高级用户。迁移前请备份原客户端订阅地址，分步核对应用偏好与覆写脚本是否一致。

### 7. Hiddify
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 跨平台多协议及配置导入
- <strong>支持平台：</strong> Windows、Android、iOS/iPadOS、macOS、Linux
- <strong>功能核对：</strong> 项目资料列出 sing-box、Xray 及多种协议支持；具体功能以平台发行版为准。
- <strong>macOS 实操要点：</strong> 适合极简主义 Mac 新手用户，支持一键从剪贴板导入各类机场订阅并在 macOS 上快速开启“系统代理”或“VPN 隧道模式”。自动测速选择逻辑受网络瞬时波动影响，发现 AI 工具或流媒体解锁受限时建议手动切换到对应地区节点。

### 8. Karing
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 多订阅、路由规则与 sing-box 生态
- <strong>支持平台：</strong> Windows、Android、iOS/iPadOS、macOS、Linux
- <strong>功能核对：</strong> 项目说明支持 Clash/sing-box 路由规则；原资料将其列为 sing-box 系跨平台客户端。
- <strong>macOS 实操要点：</strong> 既可以通过外区 Mac App Store（若当前地区上架）也可以通过官方 GitHub 下载，擅长将多家机场套餐（例如主力月付＋备用年付或一次性流量包）合并到同一路由表中管理，适合多机场用户。

### 9. Clash Mi
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 跨平台 Mihomo 与 YAML 配置
- <strong>支持平台：</strong> Windows、Android、iOS/iPadOS、macOS、Linux
- <strong>功能核对：</strong> 项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。
- <strong>macOS 实操要点：</strong> 如果您主要依赖机场下发的原汁原味 Clash YAML 规则集且同时拥有 iPhone/iPad/Mac，Clash Mi 提供了基于 Mihomo 内核的跨五端一致性体验。

### 10. Clash Party
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> 项目更名、配置迁移及覆写
- <strong>支持平台：</strong> Windows（原资料）；macOS、Linux 安装包需按发行版核对
- <strong>功能核对：</strong> 本次核验项目已使用 Clash Party 名称（原名 Mihomo Party），官方发布页仍可见发布记录，旧名称保留为别名。
- <strong>macOS 实操要点：</strong> 在 Apple Silicon 与 Intel Mac 上下载前请核对当前 Release 资产列表中的对应架构文件，更新版本时直接从官方仓库覆盖安装并提前备份配置目录。

### 11. v2rayA
- <strong>官方项目/商店入口：</strong> <a href="https://github.com/v2rayA/v2rayA" target="_blank" rel="noopener noreferrer">官方入口（GitHub）</a>
- <strong>研究焦点：</strong> Web 管理、Linux 主机及透明代理
- <strong>支持平台：</strong> Linux、部分路由与网关（原资料）；项目亦列 Windows、macOS
- <strong>功能核对：</strong> 项目说明为 Web 客户端，涉及 Xray 系核心及 Linux、Windows、macOS；各平台透明代理能力需按文档确认。
- <strong>macOS 实操要点：</strong> 若您使用一台 24 小时开机的 Mac mini 作为家庭影音与开发服务器，在后台启动 v2rayA 并通过局域网浏览器访问其 Web 面板（默认 2017 端口）是极为轻量的远程控制方式；需注意 macOS 并非 Linux 内核，其透明代理实现机制与 Linux <code>TPROXY</code> 不同，应按官方文档核对仅开启局部端口代理还是系统代理。

## 三、Apple Silicon（arm64）与 Intel（x86_64）架构与安全签名指南

macOS 从 Intel 全面过渡到 Apple Silicon（M1/M2/M3/M4）后，代理软件选型与安装时的架构核验变得至关重要：

1. <strong>查看本机架构方法：</strong> 点击屏幕左上角苹果菜单「关于本机」，显示 Apple M1/M2/M3/M4 芯片即为 <strong>Apple Silicon（<code>arm64</code> / <code>aarch64</code>）</strong>；显示 Intel Core i5/i7/i9 即为 <strong>Intel（<code>x86_64</code> / <code>x64</code>）</strong>。也可在终端执行 <code>uname -m</code>，返回 <code>arm64</code> 或 <code>x86_64</code>。
2. <strong>为什么必须首选原生 arm64 包：</strong> 代理核心需要持续对全部网络流量执行 AES-GCM / ChaCha20-Poly1305 加解密与高频规则正则匹配。若在 M 系列芯片上错误运行了通过 Rosetta 2 转译的 <code>x86_64</code> 版本，不仅会产生 15%–30% 的额外功耗浪费，还会导致内核进程与后台提权 Helper 之间通信异常，甚至在 macOS 大版本更新后出现网络扩展无法注册的问题。
3. <strong>安全处理 Gatekeeper「无法验证开发者」提示：</strong> 除了经过 Apple 公证（Notarized）的 Surge Mac 与 App Store 发行应用外，大多数 GitHub 开源桌面客户端（如 Clash Verge Rev、v2rayN、FlClash、Clash Party）首次从浏览器下载打开时，系统会附加 <code>com.apple.quarantine</code> 隔离标签并弹窗阻止运行。正确操作流程为：
   - 先在官方 GitHub Release 页面核对下载的 <code>.dmg</code> 文件 SHA-256 校验值（终端运行 <code>shasum -a 256 ~/Downloads/安装包名.dmg</code>）。
   - 确认官方来源无误后，拖入「应用程序（Applications）」文件夹；首次打不开时打开「系统设置 → 隐私与安全性」，向下滚动点击「仍要打开」；或在终端针对该已核实的应用执行 <code>xattr -rd com.apple.quarantine /Applications/应用名.app</code> 解除隔离。切勿因为嫌麻烦而全局禁用 macOS SIP 系统完整性保护或运行任何未知来源的破解脚本。

## 四、macOS 流量接管对比：系统代理、Surge 增强模式、TUN 与 SFM

macOS 在系统底层权限控制上比 Windows 更严格，尤其是 macOS Sequoia（15.x）及后续版本进一步收紧了网络扩展与后台启动项权限：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>接管机制</th>
  <th>典型代表客户端</th>
  <th>底层系统接口</th>
  <th>终端 / Docker 穿透能力</th>
  <th>对 macOS 原生特性（AirDrop/专用代理）影响</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>系统代理（System Proxy）</strong></td>
  <td>全平台所有客户端均支持</td>
  <td>调用 <code>networksetup -setwebproxy</code> / <code>setsocksfirewallproxy</code></td>
  <td>不支持直接穿透，需在终端手动注入 <code>http_proxy</code> 环境变量</td>
  <td>影响最小，不影响 AirDrop/mDNS 与局域网设备发现</td>
</tr>
<tr>
  <td><strong>TUN 虚拟网卡 + 服务模式</strong></td>
  <td>Clash Verge Rev、Clash Party、v2rayN</td>
  <td>安装独立提权 Helper 守护进程，创建 <code>utun</code> 网卡并调整路由表</td>
  <td>原生穿透终端 <code>curl/git/brew</code> 与大多数虚拟机/Docker 出口</td>
  <td>需在配置中保留内网 IP 段与 <code>&#42;.local</code> 域名跳过 Fake-IP</td>
</tr>
<tr>
  <td><strong>Surge 增强模式（Enhanced Mode）</strong></td>
  <td>Surge Mac</td>
  <td>自研 <code>utun</code> 虚拟网卡 + 本地 DNS 接管 + 可选局域网网关（DHCP）</td>
  <td>全系统无缝接管，且支持将 Mac 作为家庭局域网旁路网关</td>
  <td>内置对 Apple 服务、iCloud 与 Bonjour 局域网服务的精细排除规则</td>
</tr>
<tr>
  <td><strong>NetworkExtension 扩展</strong></td>
  <td>sing-box for macOS（SFM）</td>
  <td>Apple 官方沙箱化 <code>NEPacketTunnelProvider</code> 系统网络扩展</td>
  <td>系统级统一接管，可在「系统设置 → VPN」中统一开关</td>
  <td>受 macOS 网络扩展审批管理，需在「隐私与安全性」允许系统扩展加载</td>
</tr>
</tbody>
</table>
</div>

## 五、macOS 开发者终端、Homebrew、Docker 与常见冲突排查

对于使用 Mac 的软件工程师、AI 开发者与多设备苹果用户，以下是最高频的五个“隐形故障”及其标准排查命令：

1. <strong>系统代理残留在特定 Wi-Fi 配置文件中（断开后 Safari/Chrome 仍报错）：</strong> macOS 为每个网络接口（如 <code>Wi-Fi</code>、<code>USB 10/100/1000 LAN</code>、<code>Thunderbolt Bridge</code>）分别保存代理设置。若使用终端查看当前状态，可执行 <code>networksetup -getwebproxy "Wi-Fi"</code> 和 <code>networksetup -getsocksfirewallproxy "Wi-Fi"</code>。若异常退出导致代理未关闭，可打开「系统设置 → 网络 → Wi-Fi → 详细信息 → 代理」，手动关闭网页代理、安全网页代理与 SOCKS 代理开关。
2. <strong>iCloud 专用代理（Private Relay）与本地客户端冲突：</strong> 若订阅了 iCloud+ 并开启了系统自带的「iCloud 专用代理」，Safari 浏览器与部分系统后台服务会试图绕过本地代理规则或引发 DNS 解析循环，导致明明机场节点正常但 Safari 打不开海外网页。排查方法：前往「系统设置 → Apple 账户 → iCloud → 专用代理」临时关闭对比，或在对应代理客户端中检查相关域名放行策略。
3. <strong>排查 macOS 真实 DNS 解析链（<code>scutil --dns</code>）：</strong> 当出现“网页能打开但内网域名（如公司 GitLab）解析失败”或“DNS 泄漏”时，在终端执行 <code>scutil --dns</code> 可直观查看当前系统所有 <code>resolver</code> 的优先级与服务器地址。若发现 Fake-IP 网段（<code>198.18.0.0/16</code>）劫持了公司内网域名，请立即在 Mihomo 覆写的 <code>fake-ip-filter</code> 或 Surge 的 <code>skip-proxy</code> / <code>always-real-ip</code> 中添加公司内网后缀（如 <code>&#42;.corp.internal</code>）。
4. <strong>终端命令行（Homebrew / pip / npm / git）在未开 TUN 时的代理设置：</strong> 如果当前工作环境无法开启 TUN，仅开启了系统代理（以本地混合端口 <code>7897</code> 为例），可在 <code>~/.zshrc</code> 中定义快捷别名，例如：
   - <code>alias proxy="export all_proxy=socks5h://127.0.0.1:7897 HTTP_PROXY=socks5://127.0.0.1:7897 HTTPS_PROXY=socks5://127.0.0.1:7897"</code>
   - <code>alias unproxy="unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY"</code>
   需要加速 <code>brew install</code> 或 <code>git clone</code> 时在终端敲入 <code>proxy</code>，完成后敲入 <code>unproxy</code> 即可恢复直连，安全可控。
5. <strong>Docker Desktop / OrbStack 网络不走代理：</strong> 运行在 Mac 上的容器（尤其是 Docker Desktop 的独立 Linux VM）默认不会继承宿主机 <code>127.0.0.1</code> 系统代理。最稳定的方案是开启代理客户端的 <strong>TUN / 增强模式</strong>（特别是配合 OrbStack 时透明兼容极佳）；若仅使用系统代理，则需在客户端打开「允许局域网连接（Allow LAN）」，并在 Docker Desktop 的「Settings → Resources → Proxies」中填入宿主机代理地址 <code>host.docker.internal</code> 与对应端口 <code>7897</code>（配合协议前缀填写，如 <code>socks5://host.docker.internal:7897</code>），切忌填写 <code>127.0.0.1</code>。

## 六、macOS 局域网旁路网关与休眠断流深度治理

除了服务本机浏览器与开发终端外，许多拥有 Mac mini、Mac Studio 或常插电 MacBook Pro 的家庭用户，还会利用 Mac 充当局域网临时旁路网关，为同处一个 Wi-Fi 下的 Apple TV、PlayStation 5、Nintendo Switch 或未外区登录的移动设备提供代理转发。

### 1. 两种 Mac 局域网共享方案对比

1. <strong>基础方案（Allow LAN + 手动指定 HTTP/SOCKS 代理）：</strong> 在 Clash Verge Rev、v2rayN 或 Clash Party 中开启「允许局域网连接（Allow LAN）」，记录 Mac 在路由器上的局域网固定 IP（建议在主路由为 Mac 绑定 DHCP 静态保留 IP，例如 <code>192.168.1.50</code>）与混合端口（例如 <code>7897</code>）。随后在游戏机或手机 Wi-Fi 的 HTTP 代理栏填入该 IP 与端口即可。该方式无需 Mac 开启 TUN 或网关模式，但缺点是仅对支持填写 HTTP 代理的设备生效，且无法转发游戏联机所需的 UDP 流量。
2. <strong>进阶方案（Surge Mac 网关模式 / Enhanced Mode + 路由器指向）：</strong> Surge Mac 提供了专用的 <strong>DHCP / Gateway Mode（网关模式）</strong>。当 Mac 接入有线千兆网口并在 Surge 中启用网关模式与增强模式后，局域网设备只需将网关（Router）与 DNS 均手动指向 Mac 的局域网 IP，即可由 Surge 的 <code>utun</code> 统一接管 TCP、UDP 与 DNS 请求，实现近似软路由的无感分流。但务必注意：一旦这台 Mac 合盖休眠或关机，指向它的设备就会立即断网；长期作为网关使用时，应在「系统设置 → 电池 / 能源」中勾选「防止显示器关闭时自动进入睡眠」，或使用系统自带命令 <code>caffeinate -s</code> 保持网络唤醒。

### 2. macOS Sequoia / Sonoma 权限核查与端口诊断命令

在 macOS 最新大版本中，苹果对后台进程与系统网络扩展增加了更严格的弹窗确认：
- <strong>登录项与网络扩展权限：</strong> 若发现 Clash Verge Rev 服务模式反复安装失败或 SFM 无法拉起 VPN 隧道，请依次检查「系统设置 → 通用 → 登录项与扩展 → 允许在后台」是否已授权对应客户端 Helper，以及「系统设置 → 网络 → VPN 与过滤条件」中是否存在残留的旧版本网络扩展冲突。
- <strong>端口抢占快速排查：</strong> 当客户端提示端口被占用（如 <code>address already in use</code>）时，在终端执行 <code>lsof -nP -iTCP:7897 -sTCP:LISTEN</code>（将端口替换为实际配置端口），即可精确查出是哪个残留进程（例如上次异常退出的 <code>verge-mihomo</code> 或另一款软件）占用了端口，随后通过活动监视器或 <code>kill</code> 清理残留实例，避免盲目重启电脑。
- <strong>休眠唤醒后“假连接”恢复：</strong> MacBook 合盖休眠数小时后唤醒，Wi-Fi 物理网卡重新获取 DHCP 租约的过程中，部分持久长连接（如 WebSocket 或 QUIC）可能处于半开状态。若此时发现客户端界面显示已连接但网页转圈，建议先核对节点订阅是否已更新，其次切换一次「系统代理/TUN」开关或重新连接 Wi-Fi 即可强制核心重建连接池。

### 3. macOS 新机上手 5 步检查清单（Checklist）

在全新的 MacBook 或 Mac Studio 上部署任何客户端前，建议直接按以下顺序完成自检，可一次性规避 95% 的常见连接报错：
1. <strong>核对机场第三方订阅资格：</strong> 在 <a href="/matrix/clients/">第三方客户端兼容专题</a> 确认目标机场开放了 Clash YAML 或通用节点订阅（避开仅限专属端或特定限定档位），并确认套餐在有效期内。
2. <strong>匹配芯片架构下载官方构建：</strong> M 系列芯片认准 <code>arm64/aarch64</code>，Intel 芯片认准 <code>x64/x86_64</code>；Surge Mac 务必从官方发布页获取而非 Mac App Store。
3. <strong>完成首次公证放行与校验：</strong> 对照官方 Release 页面 SHA-256 校验值后移入「应用程序」，在「隐私与安全性」放行首次启动。
4. <strong>校准系统日期时间并关闭冲突代理：</strong> 确认「系统设置 → 通用 → 日期与时间」已开启自动设置（防止 TLS 握手报错），并临时关闭 iCloud 专用代理或旧有浏览器代理插件。
5. <strong>按场景选择运行模式：</strong> 仅浏览网页与轻量办公使用系统代理即可；涉及终端 <code>brew/git</code>、Docker 或全应用穿透时再开启 TUN / 增强模式，并确保配置中保留 <code>192.168.0.0/16</code>、<code>10.0.0.0/8</code> 等内网 IP 与 <code>&#42;.local</code> 直连。若使用 <a href="/brands/guangsuyun/">光速云</a> 等支持 Clash 与 Shadowrocket 订阅的服务商时，还应在更新订阅后确认新协议（如 VLESS 或 AnyTLS）已匹配最新版 Mihomo 或 sing-box 核心。

## 常见问题与深度核验（AEO）

### 开启系统代理是否就等于开启TUN？

不是。macOS 系统代理通过 networksetup 修改 Wi-Fi 或以太网接口的 HTTP/HTTPS/SOCKS 代理配置，仅影响遵守系统网络设置的应用（如 Safari、Chrome）；TUN 模式（或 Surge Mac 增强模式）会创建 utun 虚拟网卡并接管底层路由，能够代理终端命令行、Docker 容器与非系统代理应用，具体权限与行为取决于软件与 macOS 版本。

### Clash Verge Rev官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener noreferrer">clash-verge-rev/clash-verge-rev</a>。Mac 用户请根据处理器选择对应的 dmg 安装包：M1/M2/M3/M4 系列 Apple Silicon 芯片选择 aarch64 或 arm64 版本，旧款 Intel Mac 选择 x64 或 x86_64 版本，不要依赖第三方搬运站。

### Clash Verge Rev能使用所有机场套餐吗？

不能保证。软件与机场订阅属于独立服务实体，需同时核对机场是否提供第三方 Clash YAML 订阅（排除专属客户端限定品牌）、具体套餐权限及当前 Mihomo 内核支持的协议参数。

### 为什么同一节点换核心后可能无法连接？

在 v2rayN 或 Clash Nyanpasu 等支持切换核心的 Mac 客户端中，Xray、sing-box 与 Mihomo 对 VLESS Reality、Hysteria 2 与 AnyTLS 等协议的参数解析与默认 TLS 指纹存在差异，换核后须核对节点协议字段及内核版本要求。

### v2rayN官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener noreferrer">2dust/v2rayN</a>。macOS 版本与 Windows/Linux 共用同一官方仓库 Release 入口，下载时需认准 macos-arm64 或 macos-64 标识并结合所选核心（Xray/sing-box）核对权限。

### v2rayN能使用所有机场套餐吗？

不能保证。需要同时核对机场是否支持第三方节点订阅导出及协议兼容边界；若机场仅下发特定客户端专属 YAML 或封闭登录包，v2rayN 无法直接按默认格式解析。

### Surge Mac 可以在 Mac App Store 搜到并直接购买吗，买过 iOS 版 Surge 5 可以免费用 Mac 版吗？

不可以。Surge 官方网站购买 FAQ 已明确说明 Surge Mac 并非通过 Mac App Store 分发，必须前往官网下载独立 DMG 安装包与核对授权；同时 Surge 5（iOS）与 Surge Mac 属于不同平台与不同授权体系，购买 iOS 版并不自动赠送或解锁 Mac 桌面授权。

### Apple Silicon（M1/M2/M3/M4）Mac 下载错了 Intel x86_64 安装包虽然能通过 Rosetta 2 打开，为什么还是不建议这样用？

通过 Rosetta 2 转译运行 x86_64 代理内核会持续产生额外的 CPU 指令转译开销，高吞吐下载时耗电明显增加且影响笔记本续航；此外部分内置的虚拟网卡授权助手与系统扩展在架构不匹配时可能引发权限校验异常，因此 Apple Silicon 芯片务必优先安装原生 arm64/aarch64 构建。

### 在 macOS 上打开 GitHub 下载的开源代理软件提示「已损坏，无法打开」或「无法验证开发者」怎么办？

这是因为多数开源软件未向苹果支付年费进行公证（Notarization），触发了 macOS Gatekeeper 的 com.apple.quarantine 隔离属性。在确认安装包来自本页核对的官方 GitHub Release 并校验哈希一致后，可在「系统设置 → 隐私与安全性」底部点击「仍要打开」，或在终端使用 xattr 命令清除官方应用包的隔离标记。

### 为什么在 Mac 上开启 TUN 或增强模式后，AirDrop 隔空投送、iPhone 镜像或局域网打印机突然失灵，或者与 iCloud 专用代理冲突？

第一，若将全部流量强制走远端代理而未在配置中放行局域网网段（192.168.0.0/16、10.0.0.0/8）与 *.local mDNS 组播域名，会导致 Bonjour/AirDrop 发现失败；第二，macOS 系统自带的 iCloud Private Relay（专用代理）会拦截并加密 Safari 与部分系统 DNS 流量，与本地 TUN 代理并发时极易引起 DNS 冲突或网页白屏，建议关闭系统专用代理或将规则对齐。
