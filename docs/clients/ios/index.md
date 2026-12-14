---
title: "iOS / iPadOS 苹果代理客户端与外区商店指南（2026 购买、内存限制与脚本安全）"
description: "完整收录适用于 iOS/iPadOS 平台的 11 款代理客户端官方商店 ID 与仓库入口（Shadowrocket、Stash、Quantumult X、Surge 5、sing-box for iOS、Streisand、Potatso、OneClick、Hiddify、Karing、Clash Mi），深度解析外区 App Store 账号安全、NEPacketTunnelProvider 50MB 内存红线、MitM 重写安全审计及 Clash/sing-box 配置兼容差异。"
h1: "iOS / iPadOS 苹果代理客户端与商店条件"
shortTitle: "iOS/iPadOS 客户端"
schemaType: "CollectionPage"
categoryBadge: "iOS/iPadOS 平台专题"
handcrafted: true
wordCount: 10563
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "自动选择节点是否保证最快？"
    a: "不保证。iOS 端的延迟测速受蜂窝网络、Wi-Fi 切换与单次探测目标影响，一次测得的低延迟结果不代表长期下载带宽或 AI/流媒体稳定解锁。"
  - q: "Hiddify官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 hiddify/hiddify-app。iOS 用户在搜索商店版本时应通过官方仓库提供的关联商店链接核验开发者身份，避免下载第三方同名山寨应用。"
  - q: "Hiddify能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限（排除仅限专属客户端的品牌或特定限定档位）以及 Hiddify 当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时应保留未知状态。"
  - q: "支持Clash规则是否意味着所有Clash YAML都能直接使用？"
    a: "不是。规则支持、配置解析与节点协议兼容性须分别核对，例如 Stash 或 Karing 对 Clash 规则与覆写语法的支持边界不同，不能以其中一项支持推断全部 Clash YAML 都能原样运行。"
  - q: "Karing官方下载入口在哪里？"
    a: "本次核对的项目页为 GitHub 官方仓库 KaringX/karing。iOS 端获取渠道同样应由官方仓库页面跳转核对对应的外区 App Store 产品页，安装前确认发布者信息。"
  - q: "Karing能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及 Karing 当前版本支持的格式和协议，无法直接导入闭源专属客户端机场的加密登录接口。"
  - q: "购买小火箭（Shadowrocket）后还需要另外购买机场吗，为什么中国大陆区 App Store 搜不到？"
    a: "需要另外取得合法合规的网络服务或自建服务器配置。Shadowrocket 仅是本地网络代理工具，软件买断费用与机场流量订阅费用相互独立且不包含任何节点；此外，由于苹果商店区域合规策略，本页收录的 11 款苹果端客户端均未在中国大陆区 App Store 上架，需要切换至美区、港区或日区等非大陆区 Apple ID 下载。"
  - q: "可以用网上分享的「免费共享外区 Apple ID」登录手机下载小火箭或 Quantumult X 吗？"
    a: "存在极高安全风险，强烈不建议。若不慎在「设置 → Apple 账户（iCloud）」中登录来源不明的共享账号，对方可通过「查找我的 iPhone」远程锁定设备甚至抹除全部个人数据；即便仅在 App Store 商店内切换，也存在账号频繁被锁、无法正常更新应用的问题。稳妥方案是自行注册外区 Apple ID 并通过正规礼品卡购买正版授权。"
  - q: "为什么 iPhone 上开启代理软件后过一会儿 VPN 图标自己消失断流，重新打开却又连上了？"
    a: "这是触发了苹果 iOS 系统对 NetworkExtension（NEPacketTunnelProvider）施加的约 50MB 严格内存上限（Jetsam 机制）。当您导入了包含数万条纯文本规则集（RULE-SET）、超大 GeoIP/GeoSite 文本库或开启了过多复杂正则的 MitM 脚本时，后台隧道扩展一旦超过 50MB 内存配额就会被系统强行静默杀掉。解决办法是精简规则集、启用二进制规则格式（如 .srs 或 metadb）并关闭无用重写脚本。"
  - q: "在 Quantumult X、Surge 5 或 Stash 中开启「HTTPS 解密（MitM）」和安装描述文件安全吗？"
    a: "MitM 功能需要用户在 iOS 系统设置中信任软件本地生成的 CA 根证书。只要证书仅保存在您自己手机本地、且仅对可信的特定域名开启解密，风险处于可控范围；但切忌盲目导入网传的、来源不明的远程重写脚本或将 hostname 设为通配符 *，因为恶意脚本可在本地读取明文请求头与会话 Cookie。"
---

# iOS / iPadOS 苹果代理客户端与商店条件

<strong>核心结论（Answer-First）：</strong> 本页完整收录适用于 <strong>iOS / iPadOS</strong> 环境的 <strong>11 份</strong> 代理客户端档案，覆盖 <strong>外区商店商业经典工具</strong>（Shadowrocket、Stash、Quantumult X、Surge 5、Potatso）、<strong>免费或轻量化多协议工具</strong>（Streisand、OneClick、sing-box for iOS [SFI]）以及 <strong>跨五端开源生态</strong>（Hiddify、Karing、Clash Mi）。在苹果移动生态下选型与排障，必须彻底掌握四项平台铁律：<strong>① 区域商店门槛与账号隔离</strong>（全部产品均需非中国大陆区 Apple ID 获取，严禁将他人共享 ID 登录系统 iCloud）；<strong>② 授权体系完全独立</strong>（买软件不送机场流量，且 iOS 版 Surge 5 授权不自动覆盖 Mac 版）；<strong>③ 50MB 内存天花板（Jetsam）</strong>（<code>NEPacketTunnelProvider</code> 扩展严禁堆砌海量文本规则）；<strong>④ MitM 证书与同名仿冒风险审计</strong>（OneClick、SFI 等须严格核对商店产品 ID 与官方分发文档）。

## 一、iOS / iPadOS 11 款代理客户端全景对比矩阵

在苹果 App Store 生态中，部分客户端采用一次性买断，部分采用应用内购订阅制，还有部分则完全免费。下表依据 <code>data/clients.json</code> 整理全部 11 款客户端的核心定位、配置格式与商店核验标识：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>客户端名称</th>
  <th>常见别名 / 生态</th>
  <th>核心配置与能力定位</th>
  <th>商店付费 / 分发模式（以当前地区商店为准）</th>
  <th>重点核查事项</th>
  <th>官方入口</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Shadowrocket</strong></td>
  <td>小火箭</td>
  <td>通用 URI / 订阅导入、多协议、基础模块与分流</td>
  <td>外区 App Store 一次性付费买断</td>
  <td>仅含工具不含节点；警惕大陆区搜索出来的同名高仿应用</td>
  <td><a href="https://apps.apple.com/us/app/shadowrocket/id932747118" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Stash</strong></td>
  <td>Stash（Clash 风格）</td>
  <td>原生兼容 Clash 风格 YAML、策略组、覆写与脚本</td>
  <td>外区 App Store 一次性付费买断（另含 Apple TV 支持以商店为准）</td>
  <td>兼容 Clash 风格不等于 100% 兼容 Mihomo 全部冷门字段</td>
  <td><a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Quantumult X</strong></td>
  <td>圈X / QX</td>
  <td>高级分流规则、HTTP 请求重写、MitM、JS 脚本与 DNS</td>
  <td>外区 App Store 一次性付费买断</td>
  <td>使用专用 <code>.conf</code> 配置格式，非直接原生 Clash YAML；脚本须审慎审核</td>
  <td><a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Surge 5</strong></td>
  <td>Surge iOS</td>
  <td>专业级移动端网络诊断、抓包、规则与按需隧道</td>
  <td>外区商店下载 + 应用内购买（按地区与授权档位核对）</td>
  <td>iOS 授权不会自动获得 Surge Mac 授权；使用专属配置格式</td>
  <td><a href="https://apps.apple.com/us/app/surge-5/id1442620678" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>sing-box for iOS</strong></td>
  <td>SFI</td>
  <td>官方 sing-box 原生 JSON 与 <code>.srs</code> 二进制规则集</td>
  <td>免费（App Store 名称与分发渠道须从 Apple 官方文档复核）</td>
  <td>内存控制优异，但强依赖原生 sing-box 配置格式与官方分发状态</td>
  <td><a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Streisand</strong></td>
  <td>Streisand</td>
  <td>支持 VLESS、VMess、Trojan、Hysteria 等多协议节点</td>
  <td>外区 App Store 免费下载（具体版本内购/条件以商店为准）</td>
  <td>免费多协议替代选项；须逐项确认 Hysteria vs Hysteria 2 版本参数</td>
  <td><a href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Potatso</strong></td>
  <td>土豆丝（历史经典）</td>
  <td>商店资料已标注兼容 Mihomo(Clash) 协议体系</td>
  <td>外区 App Store 下载（商店列出月订阅、年订阅或一次性购买）</td>
  <td>已非早年仅支持旧版 Shadowsocks 的形态，付费条款需按地区重新核对</td>
  <td><a href="https://apps.apple.com/us/app/potatso/id1239860606" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>OneClick</strong></td>
  <td>OneClick</td>
  <td>轻量客户端，列出 Shadowsocks、Trojan、VMess 与订阅</td>
  <td>外区 App Store 下载（以当前产品页为准）</td>
  <td>务必核对精确 App Store ID <code>1545555197</code> 与开发者身份，防范同名山寨</td>
  <td><a href="https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Hiddify</strong></td>
  <td>Hiddify App</td>
  <td>基于 sing-box/Xray 的多协议一键导入客户端</td>
  <td>开源项目（通过官方仓库指引跳转对应商店或 TestFlight 核对）</td>
  <td>适合新手跨五端统一界面，注意自动节点选择不保证长期最优</td>
  <td><a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Karing</strong></td>
  <td>Karing</td>
  <td>sing-box 生态、多订阅合并与 Clash/sing-box 路由规则</td>
  <td>开源/免费项目（按官方仓库关联商店渠道核对）</td>
  <td>擅长多机场组合管理；支持 Clash 规则不等于全部 YAML 原样兼容</td>
  <td><a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
<tr>
  <td><strong>Clash Mi</strong></td>
  <td>Clash Mi</td>
  <td>跨五端覆盖的原生 Mihomo 内核与 YAML 配置端</td>
  <td>按官方仓库关联商店渠道核对</td>
  <td>适合习惯直接在 iOS 端复用 Mihomo Clash YAML 订阅的用户</td>
  <td><a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">官方入口</a></td>
</tr>
</tbody>
</table>
</div>

## 二、iOS / iPadOS 11 款客户端逐项深度档案

### 1. Shadowrocket（小火箭）
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/shadowrocket/id932747118" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 932747118）</a>
- <strong>研究焦点：</strong> Apple 设备规则代理、订阅及购买条件
- <strong>支持平台：</strong> iOS/iPadOS（原资料）；其他 Apple 设备以商店为准
- <strong>功能核对：</strong> App Store 产品页已核对；软件仅是网络工具，不附送机场服务或节点。
- <strong>iOS 实操要点：</strong> Shadowrocket 在中文互联网中几乎是 iOS 代理工具的代名词，也是大多数机场（如 <a href="/brands/guangsuyun/">光速云</a>、<a href="/brands/xingdaomeng/">星岛梦</a> 等明确开放第三方订阅的档案）最优先兼容测试的客户端。它支持极其丰富的单节点 URI 与通用订阅格式，操作门槛低且内存控制较为稳定。新手常见误区有两种：第一，在中国大陆区商店搜索“Shadowrocket”或“小火箭”下载到的付费山寨软件均为假冒产品；第二，导入机场订阅后需在「全局路由」中选择「配置（Config）」而非直接「代理（Proxy）」，否则国内 App 也会强行绕远路。

### 2. Stash
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 1596063349）</a>
- <strong>研究焦点：</strong> Clash 风格规则、策略组与覆写
- <strong>支持平台：</strong> iOS/iPadOS（原资料）；Apple TV 等以商店为准
- <strong>功能核对：</strong> App Store 产品页已核对；具体协议、覆写及平台支持参考对应版本。
- <strong>iOS 实操要点：</strong> 如果您的电脑端与路由器端已经深度使用 Clash Verge Rev / OpenClash 并沉淀了一套完整的 Clash YAML 订阅与覆写规则，那么 Stash 是 iPhone/iPad 上最自然的生态延续。它允许直接导入标准 Clash YAML、展示可视化策略组切换卡片，并提供高级覆写（Override）与 HTTP 改写能力。但必须明确：Stash 兼容 Clash 风格配置并不代表与最新 Mihomo 的所有冷门实验字段 100% 等同，遇到最新协议（如特定实验传输参数）时需以当前版本更新日志为准。

### 3. Quantumult X（圈X）
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 1443988620）</a>
- <strong>研究焦点：</strong> 规则、请求重写、脚本与 DNS
- <strong>支持平台：</strong> iOS/iPadOS（原资料）；其他 Apple 设备以商店为准
- <strong>功能核对：</strong> App Store 产品页已核对；原资料记录高级规则、重写、脚本功能。
- <strong>iOS 实操要点：</strong> 圈X 拥有极其成熟的社区规则与脚本生态，在流媒体检测、去广告重写与定时任务签到方面可玩性极高。需要提醒的是：Quantumult X 使用专属的 <code>.conf</code> 配置语法，不能直接把通用 Clash YAML 不经转换原封不动导入；同时在启用 MitM（HTTPS 解密）和引用社区第三方脚本时，务必审查脚本内容与域名白名单范围。

### 4. Surge 5
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/surge-5/id1442620678" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 1442620678）</a>
- <strong>研究焦点：</strong> 移动端网络诊断、规则与授权
- <strong>支持平台：</strong> iOS/iPadOS
- <strong>功能核对：</strong> App Store 产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。
- <strong>iOS 实操要点：</strong> Surge 5 是 iOS 上面向专业开发者与极客的顶级网络调试工具，内置极其强大的请求抓包检查器、Ponte 内网穿透（如在外面安全连接家中 Mac）、Wi-Fi 与蜂窝双环境策略切换以及极高稳定性的后台守护表现。购买前须清楚：Surge 5 的授权属于 iOS/iPadOS 平台内购，不会自动解锁官网独立分发的 Surge Mac 桌面版；对于仅用于日常浏览网页的普通用户，Shadowrocket 或免费跨端工具往往性价比更高。

### 5. sing-box for iOS（SFI）
- <strong>官方项目/商店入口：</strong> <a href="https://sing-box.sagernet.org/clients/apple/" target="_blank" rel="noopener noreferrer">官方入口（sing-box Apple 文档）</a>
- <strong>研究焦点：</strong> Apple 官方客户端、配置及分发状态
- <strong>支持平台：</strong> iOS/iPadOS
- <strong>功能核对：</strong> 官方 Apple 平台文档确认 <code>SFI/SFM/SFT</code> 命名体系；App Store 名称与分发渠道可能随区域或审核状态变化，实际入口须从该文档页面点击复核。
- <strong>iOS 实操要点：</strong> 在 iOS 严格的 50MB 扩展内存红线下，SFI 依托原生 Go 编译内核与二进制 <code>.srs</code> 规则集展现出极佳的省电与抗杀后台表现。不过，由于 SFI 主要面向原生 sing-box JSON 配置文件，使用前需确认机场是否直接提供 sing-box 订阅导出。

### 6. Streisand
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 6450534064）</a>
- <strong>研究焦点：</strong> 多协议节点及 Apple 端版本条件
- <strong>支持平台：</strong> iOS/iPadOS
- <strong>功能核对：</strong> App Store 产品页已核对；原资料列举 VLESS、VMess、Trojan 及 Hysteria 等，具体版本支持需确认。
- <strong>iOS 实操要点：</strong> Streisand 是目前外区 App Store 中备受关注的免费多协议客户端之一，适合不想花费美元买断 Shadowrocket 的用户用于基础代理连接。若机场使用 Hysteria 2 等新版本协议，需核对商店当前版本更新说明是否已跟进对应协议家族版本（Hysteria 1 与 Hysteria 2 协议并不兼容）。

### 7. Potatso
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/potatso/id1239860606" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 1239860606）</a>
- <strong>研究焦点：</strong> 协议兼容、产品变化及软件付费
- <strong>支持平台：</strong> iOS/iPadOS（原资料）
- <strong>功能核对：</strong> 本次商店资料称其兼容 Mihomo（Clash），并列出月订阅、年订阅或一次性购买；原旧协议描述仅作历史资料参考。
- <strong>iOS 实操要点：</strong> 许多早期中文教程仍认为 Potatso 只能用老旧的 Shadowsocks 协议，这已不符合当前商店说明；但在付费前建议在 App Store 应用内购列表中核对当前地区对应的订阅周期与买断价格，再与其他买断制软件综合对比。

### 8. OneClick
- <strong>官方项目/商店入口：</strong> <a href="https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197" target="_blank" rel="noopener noreferrer">官方入口（App Store ID: 1545555197）</a>
- <strong>研究焦点：</strong> 轻量客户端与软件身份辨别
- <strong>支持平台：</strong> iOS/iPadOS（原资料）；其他 Apple 设备以商店为准
- <strong>功能核对：</strong> 商店资料列出 Shadowsocks、Trojan、VMess 等；原资料还记录订阅链接能力，须按版本核对。
- <strong>iOS 实操要点：</strong> “OneClick”是一个极易在 App Store 产生重名混淆的通用词汇。下载时绝对不能仅凭搜索关键词下载第一条结果，必须核对精确链接编号 <code>id1545555197</code> 与开发者名称，且确认其支持的协议涵盖您所购机场的节点类型。

### 9. Hiddify / 10. Karing / 11. Clash Mi（跨五端生态 iOS 版）
- <strong>官方入口：</strong> <a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">Hiddify 官方仓库</a> ｜ <a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">Karing 官方仓库</a> ｜ <a href="https://github.com/KaringX/clashmi" target="_blank" rel="noopener noreferrer">Clash Mi 官方仓库</a>
- <strong>功能与定位差异：</strong> 三者均横跨桌面与移动端五类系统。在 iOS 上获取这三款软件时，务必通过各自官方 GitHub 仓库主页提供的外区 App Store 跳转链接或 TestFlight 指引下载，切忌在商店里直接搜索同名应用误装假冒包。其中 <strong>Hiddify</strong> 侧重极简一键导入与预设路由；<strong>Karing</strong> 侧重多机场订阅融合与 sing-box 生态；<strong>Clash Mi</strong> 则适合需要跨设备一致运行 Mihomo YAML 配置的用户。

## 三、外区 App Store 账号安全与授权避坑指南

在中国大陆区 App Store 中，上述 11 款客户端（以及任何合规第三方代理软件）均不可见，因此获取外区账号是所有 iOS/iPadOS 用户的第一道门槛。务必遵守以下三条账号安全底线：

1. <strong>绝对禁止在系统「设置 → iCloud」中登录他人共享账号：</strong> 无论教程或卖家如何保证“绝对安全”，一旦您将外区共享 Apple ID 登录进系统级 iCloud，账号所有者即可通过“查找（Find My）”功能对您的 iPhone/iPad 执行远程锁机（激活锁变砖）并勒索钱财。如果必须临时使用独立账号下载软件，<strong>仅限打开蓝色「App Store」图标，点击右上角头像退出登录并在商店内切换</strong>，下载完毕后立即切回自己的主账号。
2. <strong>最稳妥的长期方案是自行注册外区 Apple ID：</strong> 自行使用全新邮箱注册一个美区、港区或新加坡区 Apple ID（地址可选免税州，避免购买付费软件时被加收消费税），并通过正规渠道购买对应区域面额的 Apple Gift Card 充值兑换。自注册账号可永久免费接收版本更新（需注意：若日后忘记密码且长期不用，可能触发安全验证，务必妥善保存密保与绑定手机号）。
3. <strong>理清软件授权边界（买断 vs 订阅 vs 跨端）：</strong> 例如 Shadowrocket、Stash、Quantumult X 均为外区商店一次性买断，但不能与 Surge Mac 或其他安卓付费软件通用；Potatso 提供订阅与一次性买断选项；Surge 5 则包含不同高级功能内购档位。购买任何软件前，请先确认您准备搭配的机场支持导出标准第三方订阅（参考 <a href="/matrix/clients/">第三方客户端兼容专题</a>，排除如 Firefly、灵猫网络、闪跃、全球云等仅限专属端的服务商），否则买了正版软件也会因机场无订阅而无法导入。

## 四、iOS 致命底层限制：NEPacketTunnelProvider 50MB 内存红线与优化

很多 iPhone 用户经常遇到一个极其诡异的问题：“在客厅连得好好的，刷了半小时网页或打开一个大流媒体 App，右上角 VPN 图标突然消失断网，等几秒又自动重连或者干脆彻底断开”。这几乎从不是机场节点问题，而是触碰了苹果 iOS 系统底层对网络扩展（<code>NEPacketTunnelProvider</code>）设下的 <strong>50MB 物理内存硬限制（Jetsam Limit）</strong>：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>内存暴涨常见诱因</th>
  <th>后台占用变化机制</th>
  <th>实战瘦身与防杀后台方案</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>导入数万条纯文本 <code>RULE-SET</code> / <code>DOMAIN-KEYWORD</code></strong></td>
  <td>每条文本规则与正则匹配树都需要常驻扩展进程内存，极易直接吃掉 35–60MB RAM</td>
  <td>精简第三方超大型分流列表；在 sing-box/SFI/Karing 中优先使用二进制编译规则 <code>.srs</code>，在 Mihomo/Stash 中开启 <code>MRS</code> 二进制规则与轻量 GeoData</td>
</tr>
<tr>
  <td><strong>开启过重的多站点 MitM 解密与复杂 JS 重写</strong></td>
  <td>HTTPS 证书动态签发、Response Body 缓存与 JS 引擎上下文会瞬时推高内存峰值</td>
  <td>日常仅保留真正需要用到的几条精确 <code>hostname</code> 重写规则，关闭全局闲置的去广告或脚本模块</td>
</tr>
<tr>
  <td><strong>高并发网页/P2P 连接打满连接池</strong></td>
  <td>大量并发 DNS 与未及时关闭的半开 UDP 会话在内存不足时触发系统 Jetsam 强杀</td>
  <td>不要在手机开启 P2P 下载；切换至蜂窝网络与 Wi-Fi 交替环境时确保启用合理的连接超时回收</td>
</tr>
</tbody>
</table>
</div>

## 五、iOS 客户端能力分级选型与 MitM 安全审计

根据您对 iPhone 的实际使用深度，可将 11 款客户端划分为四个清晰梯队：

1. <strong>梯队一：通用订阅与日常高性价比之选（Shadowrocket / Streisand / OneClick）。</strong> 适合绝大多数只希望“复制机场订阅链接 → 一键测速连接 → 稳定使用 AI 工具或观看流媒体”的用户。其中 Shadowrocket 生态最成熟，Streisand 为免费多协议替代选项。
2. <strong>梯队二：多端开源与 sing-box 轻量流派（sing-box [SFI] / Karing / Hiddify / Clash Mi）。</strong> 适合同时拥有 Windows/Mac/Android 设备、希望保持近似配置逻辑，或在 iOS 上追求极低内存占用的用户；尤其多机场用户可重点考察 Karing 的多订阅融合能力。
3. <strong>梯队三：Clash 规则深度用户（Stash / Clash Mi）。</strong> 如果您家中已经有 OpenWrt（OpenClash/Nikki）或桌面端的 Clash Verge Rev，习惯自己维护 YAML 策略组、<code>proxy-providers</code> 与规则覆写，Stash 能带来最贴近桌面 Clash 体验的原生 iOS/iPadOS 交互。
4. <strong>梯队四：开发调试、HTTP 重写与脚本极客（Quantumult X / Surge 5）。</strong> 仅推荐确实有抓包调试、HTTP Header/Body 修改、自动化脚本需求或重度网络排障诉求的用户。<strong>安全提醒：</strong> 启用 MitM 时，客户端会要求您安装并手动进入「设置 → 通用 → 关于本机 → 证书信任设置」完全信任根证书。请务必记住：您信任的只是本机客户端为自己生成的私有 CA，切勿安装任何来源不明的第三方描述文件，也不要从未经审计的野站复制含混淆代码的远程重写脚本。

### iOS 端常见环境冲突快速排查

- <strong>iCloud 专用代理（Private Relay）冲突：</strong> 在 iPhone「设置 → Apple 账户 → iCloud → 专用代理」开启状态下，Safari 可能会绕过客户端或造成页面加载停滞，使用规则代理时建议关闭系统专用代理。
- <strong>按需连接（On-Demand）与 Wi-Fi/蜂窝切换卡死：</strong> 在 Shadowrocket、Surge 5 或 Stash 中开启「按需连接」后，若在地铁进出站或 Wi-Fi 切换至 5G 时出现“状态栏仍有 VPN 但网页打不开”，请手动断开重启一次隧道，或在配置中检查是否设置了合理的网络切换重连与跳过本地局域网 IP 段（<code>192.168.0.0/16</code>）。
- <strong>Apple TV（tvOS）大屏使用前提：</strong> 若打算在 Apple TV 上使用 Stash 或 sing-box（SFT），须先确认所用机场支持标准第三方订阅，再通过同一外区 Apple ID 在电视端 App Store 下载对应 tvOS 版本并通过局域网扫描二维码导入配置；若机场属于仅限专属端品牌，Apple TV 将完全无法使用。

## 六、iOS 客户端能力深度横向对比与实操排障矩阵

为了帮助苹果用户在购买外区商店软件前看清不同生态的能力边界，下表将 11 款软件在配置格式、脚本重写、iCloud 同步与硬件衍生支持维度的差异做了进一步拆解：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
  <th>客户端名称</th>
  <th>Clash YAML 原生兼容</th>
  <th>sing-box JSON 原生兼容</th>
  <th>HTTP 重写 / JS 脚本 / MitM</th>
  <th>多设备配置同步特征</th>
  <th>主要适合人群</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Shadowrocket</strong></td>
  <td>部分导入（偏向节点与专用 conf 规则）</td>
  <td>仅基础节点导入（非原生完整 JSON 引擎）</td>
  <td>支持模块（Module）与基础 HTTPS 解密</td>
  <td>支持 iCloud 备份/还原与局域网互传</td>
  <td>追求稳定、高性价比与广泛机场兼容的通用 iOS 用户</td>
</tr>
<tr>
  <td><strong>Stash</strong></td>
  <td>高兼容（针对 Clash 风格策略组与覆写优化）</td>
  <td>非原生 sing-box JSON 引擎</td>
  <td>支持 HTTP 改写、脚本与 MitM</td>
  <td>支持 iCloud 同步（含 iPadOS / tvOS 对应版以商店为准）</td>
  <td>桌面与软路由已用 Clash YAML、希望 iOS 无缝衔接的用户</td>
</tr>
<tr>
  <td><strong>Quantumult X</strong></td>
  <td>不支持直接原样导入（使用专属 <code>.conf</code>）</td>
  <td>不支持</td>
  <td>极强（社区重写、签到脚本与 MitM 生态极其庞大）</td>
  <td>支持 iCloud 同步配置文件与资源脚本</td>
  <td>重度社区规则/脚本玩家及需要精细 HTTP 调试的用户</td>
</tr>
<tr>
  <td><strong>Surge 5</strong></td>
  <td>不支持直接原样导入（使用专属 <code>.conf</code>）</td>
  <td>不支持</td>
  <td>极强（专业抓包、Body 改写、Ponte 内网穿透）</td>
  <td>支持 iCloud Drive 与 Surge Mac 配置文件互通部分段落</td>
  <td>开发工程师、网络调试人员与高阶 Surge 生态用户</td>
</tr>
<tr>
  <td><strong>sing-box (SFI)</strong></td>
  <td>不支持（须为 sing-box JSON）</td>
  <td>100% 原生完整支持</td>
  <td>无（专注纯粹高速路由转发）</td>
  <td>支持导出配置与跨 Apple 端（SFI/SFM/SFT）对齐</td>
  <td>使用纯 sing-box 机场订阅、追求极致低内存与省电用户</td>
</tr>
<tr>
  <td><strong>Streisand / OneClick</strong></td>
  <td>仅有限基础支持或须转换节点列表</td>
  <td>不支持完整 JSON（主要面向单节点/URI）</td>
  <td>无或极基础</td>
  <td>轻量本地配置为主</td>
  <td>临时应急或不想支付商店买断费用的基础连接用户</td>
</tr>
<tr>
  <td><strong>Potatso</strong></td>
  <td>商店最新资料标注兼容 Mihomo（Clash）</td>
  <td>按最新商店版本说明核对</td>
  <td>基础规则管理为主</td>
  <td>按当前商店发行版本核对</td>
  <td>早年老用户回访或评估其当前订阅/买断付费条件的用户</td>
</tr>
<tr>
  <td><strong>Hiddify / Karing / Clash Mi</strong></td>
  <td>Karing 支持 Clash 规则，Clash Mi 原生 Mihomo YAML</td>
  <td>Hiddify / Karing 原生基于 sing-box 生态</td>
  <td>专注跨端路由与多订阅管理，无重型抓包脚本</td>
  <td>全五端一致配置体验，适合手动导出/二维码迁移</td>
  <td>跨 Windows/Android/iOS 多设备协同及多机场订阅用户</td>
</tr>
</tbody>
</table>
</div>

### iOS 常见操作报错与环境排障清单

1. <strong>点击机场「一键导入小火箭/Stash」无反应或跳转失败：</strong> 部分内置浏览器（如微信内打开、或某些隐私浏览器）会拦截 <code>shadowrocket://</code>、<code>stash://</code> 等自定义 URL Scheme。请勿反复点击按钮，直接复制机场提供的订阅 URL 链接，切回客户端手动点击右上角「+」粘贴并拉取即可。
2. <strong>误关蜂窝网络权限导致出门 5G 彻底断网：</strong> iOS 国行版本首次启动联网软件时会弹出“是否允许该应用使用无线局域网与蜂窝数据”提示。若误点了“仅 WLAN”或“不允许”，即便系统打开了 VPN 开关也无法在户外 5G 下拉取订阅或握手。排查路径：打开手机「设置 → 蜂窝网络（或找到对应 App 单独设置）」，确保允许其使用<strong>无线局域网与蜂窝数据</strong>。
3. <strong>订阅链接拉取回来只有“流量/到期提示”或空白：</strong> 首先登录机场网站确认套餐未到期、未超过最大在线设备数或未用尽流量；其次核对所选机场是否支持该客户端（参考 <a href="/matrix/clients/">第三方客户端兼容专题</a>，确认排除如 <a href="/brands/firefly/">Firefly</a>、<a href="/brands/lingdongcloud/">灵猫网络</a>、<a href="/brands/flashleap/">闪跃</a>、<a href="/brands/globalcloud/">全球云</a> 等不提供订阅链接的品牌，以及 <a href="/brands/kuaili/">快狸</a> 常规周期档位的限制）；若是 <a href="/brands/guangsuyun/">光速云</a> 等支持 Shadowrocket/Clash 订阅的品牌，出现个别新协议无法连接时需确保您的客户端已在 App Store 更新至最新版本。
4. <strong>App Store 换区更新软件提示“此项目已不再提供”或“账户已禁用”：</strong> 当使用他人分享的临时账号下载后，后续每次更新软件都必须登录原购买该软件的 Apple ID 才能升级。如果原共享账号被封或失效，软件将无法增量更新，只能卸载后用自己注册的独立外区账号重新购买安装（卸载前务必先在软件内导出配置文件与订阅地址，防止节点丢失）。

## 七、iPadOS 分屏、热点共享限制与新机配置 5 步检查清单

### 1. iPhone 个人热点为何无法自动代理连上来的设备？

与 Android 类似，iPhone 开启「个人热点」后，连上该热点的笔记本电脑或另一台手机默认走蜂窝直连出口，并不会穿过 iPhone 本机运行中的 <code>NEPacketTunnelProvider</code> 虚拟网卡。若确有临时共享需求，可在 Shadowrocket（设置 → 代理 → 代理共享）或 Stash/Surge 中开启「允许局域网访问（Allow LAN）」，记录代理端口与 iPhone 热点网关 IP（通常为 <code>172.20.10.1</code>），并在连入热点的电脑浏览器或网络代理设置中手动填写该 HTTP 代理地址与端口。使用完毕后请及时关闭局域网共享开关，以免在公共 Wi-Fi 环境下暴露本地代理端口。

### 2. iPadOS 大屏协同与 Apple Silicon Mac 兼容运行提醒

配备 M 系列或 A 系列芯片的 iPad 在使用 Shadowrocket、Stash、Quantumult X 或 Surge 5 时，同样受限于 iOS/iPadOS 统一的 50MB 扩展内存上限，并不会因为 iPad 拥有 8GB/16GB 机身内存而放宽 NetworkExtension 配额；因此 iPad 端依然需要做好二进制规则集瘦身。另外，虽然搭载 M1–M4 芯片的 MacBook 在理论上可运行部分未禁用跨平台分发的 iOS 应用，但官方与本站均强烈建议在 macOS 上安装专为桌面端构建的原生版本（见 <a href="/clients/macos/">macOS 客户端专题</a>），因为 iOS 版在桌面端无法替代 Mac 原生系统级扩展与终端路由能力。

### 3. iOS 客户端安装前 5 步合规与稳态核验清单

1. <strong>核对商店唯一 ID 与开发者身份：</strong> 拒绝任何在中国大陆区商店搜到的同名应用；下载 OneClick、Streisand 或 sing-box（SFI）前务必对照本页官方链接中的数字 ID 或 Apple 客户端官方文档。
2. <strong>坚守外区账号登录边界：</strong> 仅在蓝色 App Store 内切换外区账户，绝不在手机「设置 → Apple 账户」登录任何非个人独享账户。
3. <strong>先查机场订阅开放状态再买付费 App：</strong> 前往 <a href="/matrix/clients/">第三方客户端兼容专题</a> 确认所用机场开放标准订阅，以免花钱买了 Shadowrocket 或 Stash 后却发现服务商仅限自家专属端登录。
4. <strong>精简规则严控 50MB Jetsam 内存线：</strong> 尽量避免堆叠超过 2 万条以上的纯文本分流规则与全局重型去广告重写，优先启用二进制规则格式。
5. <strong>校准系统时间并排除系统专用代理冲突：</strong> 开启自动设置日期时间（防止 TLS/VLESS/Trojan 握手超时），并在排查 Safari 无法访问外网时优先检查是否同时开启了 iCloud 专用代理或系统级企业描述文件 VPN；若切到 5G 移动网络出现部分网站半通状态，还可在客户端中检查 IPv6 开关状态。

## 常见问题与深度核验（AEO）

### 自动选择节点是否保证最快？

不保证。iOS 端的延迟测速受蜂窝网络、Wi-Fi 切换与单次探测目标影响，一次测得的低延迟结果不代表长期下载带宽或 AI/流媒体稳定解锁。

### Hiddify官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="noopener noreferrer">hiddify/hiddify-app</a>。iOS 用户在搜索商店版本时应通过官方仓库提供的关联商店链接核验开发者身份，避免下载第三方同名山寨应用。

### Hiddify能使用所有机场套餐吗？

不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限（排除仅限专属客户端的品牌或特定限定档位）以及 Hiddify 当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时应保留未知状态。

### 支持Clash规则是否意味着所有Clash YAML都能直接使用？

不是。规则支持、配置解析与节点协议兼容性须分别核对，例如 Stash 或 Karing 对 Clash 规则与覆写语法的支持边界不同，不能以其中一项支持推断全部 Clash YAML 都能原样运行。

### Karing官方下载入口在哪里？

本次核对的项目页为 GitHub 官方仓库 <a href="https://github.com/KaringX/karing" target="_blank" rel="noopener noreferrer">KaringX/karing</a>。iOS 端获取渠道同样应由官方仓库页面跳转核对对应的外区 App Store 产品页，安装前确认发布者信息。

### Karing能使用所有机场套餐吗？

不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及 Karing 当前版本支持的格式和协议，无法直接导入闭源专属客户端机场的加密登录接口。

### 购买小火箭（Shadowrocket）后还需要另外购买机场吗，为什么中国大陆区 App Store 搜不到？

需要另外取得合法合规的网络服务或自建服务器配置。Shadowrocket 仅是本地网络代理工具，软件买断费用与机场流量订阅费用相互独立且不包含任何节点；此外，由于苹果商店区域合规策略，本页收录的 11 款苹果端客户端均未在中国大陆区 App Store 上架，需要切换至美区、港区或日区等非大陆区 Apple ID 下载。

### 可以用网上分享的「免费共享外区 Apple ID」登录手机下载小火箭或 Quantumult X 吗？

存在极高安全风险，强烈不建议。若不慎在「设置 → Apple 账户（iCloud）」中登录来源不明的共享账号，对方可通过「查找我的 iPhone」远程锁定设备甚至抹除全部个人数据；即便仅在 App Store 商店内切换，也存在账号频繁被锁、无法正常更新应用的问题。稳妥方案是自行注册外区 Apple ID 并通过正规礼品卡购买正版授权。

### 为什么 iPhone 上开启代理软件后过一会儿 VPN 图标自己消失断流，重新打开却又连上了？

这是触发了苹果 iOS 系统对 NetworkExtension（NEPacketTunnelProvider）施加的约 50MB 严格内存上限（Jetsam 机制）。当您导入了包含数万条纯文本规则集（RULE-SET）、超大 GeoIP/GeoSite 文本库或开启了过多复杂正则的 MitM 脚本时，后台隧道扩展一旦超过 50MB 内存配额就会被系统强行静默杀掉。解决办法是精简规则集、启用二进制规则格式（如 .srs 或 metadb）并关闭无用重写脚本。

### 在 Quantumult X、Surge 5 或 Stash 中开启「HTTPS 解密（MitM）」和安装描述文件安全吗？

MitM 功能需要用户在 iOS 系统设置中信任软件本地生成的 CA 根证书。只要证书仅保存在您自己手机本地、且仅对可信的特定域名开启解密，风险处于可控范围；但切忌盲目导入网传的、来源不明的远程重写脚本或将 hostname 设为通配符 *，因为恶意脚本可在本地读取明文请求头与会话 Cookie。
