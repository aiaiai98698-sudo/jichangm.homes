---
title: "网络故障诊断手册｜节点全部超时、时钟偏差TLS失败、订阅报错、TUN权限与AI 403排查"
description: "系统化五层网络故障诊断决策树：覆盖全部节点超时、本地时钟误差超 60 秒导致 TLS/VMess 握手失败、订阅导入格式不匹配、Windows/macOS/Android/Linux TUN 权限冲突、DNS 污染与 Split-DNS 死循环，以及 AI 平台 403 与 Cloudflare 无限人机验证排查。"
h1: "网络故障诊断手册：五层隔离决策树与六大高频故障排查 SOP"
shortTitle: "故障诊断"
schemaType: "TechArticle"
categoryBadge: "故障排查"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
ogType: "article"
handcrafted: true
wordCount: 10751
faq:
  - q: "为什么手机或电脑突然显示所有机场节点全部超时（timeout）？"
    a: "全部节点同时超时的首要排查点不是机场跑路，而是本地设备状态。应按顺序检查：系统时钟误差是否超过 60 秒导致 TLS/VMess 握手被拒、本地物理宽带或校园网认证是否断线、套餐月度流量是否已耗尽或订阅过期、是否同时运行了多个 VPN 导致虚拟网卡冲突，以及防火墙是否拦截了代理内核进程。"
  - q: "系统时间快慢几十秒或几分钟为什么会导致所有代理节点无法连接？"
    a: "现代加密传输协议（尤其是 VMess AEAD 动态认证与 TLS 证书有效期校对）对通信双方系统时间存在严格窗口限制。一旦本地设备时钟与标准 UTC 时间误差超过 60–90 秒，服务器或客户端的防重放校验与证书有效性判断就会直接拒绝握手，表现为大面积连接超时或 EOF 断开。"
  - q: "更新或导入机场订阅链接时提示格式错误、YAML 解析失败或节点数为 0 怎么办？"
    a: "常见原因包括：将仅适配 sing-box 的 JSON 订阅直接导入传统 Clash/Mihomo 客户端；老旧内核不支持订阅中新增的 VLESS Reality、Hysteria 2 或 AnyTLS 字段；所购品牌或套餐根本不开放第三方订阅（如隐形人、灵猫网络、闪跃、全球云、SOGO云等专属端品牌，或快狸限一次性套餐的规则）；以及订阅域名在当前直连网络下被 DNS 干扰。"
  - q: "Windows 或 macOS 开启 TUN 模式后依然无法接管终端，甚至报错权限不足是什么原因？"
    a: "TUN 虚拟网卡必须在操作系统内核网络层创建接口（Windows 下为 Wintun 驱动，macOS 下为 utun 设备），普通桌面用户权限无法完成挂载。在 Clash Verge Rev 等客户端中必须安装并启用 Service Mode 后台服务或以管理员权限授权 Helper；同时要排查是否与企业 VPN、Docker 或 WSL2 发生虚拟路由与网段冲突。"
  - q: "为什么浏览器可以打开 Google，但终端 git、curl、Claude Code 或游戏依然无法联网？"
    a: "因为您可能仅开启了「系统代理（System Proxy）」，而未开启 TUN 虚拟网卡模式或未在终端配置代理环境变量。系统代理只写入操作系统的 HTTP/SOCKS 端口配置，多数命令行工具、底层开发框架、Docker 与游戏进程默认直接发起裸 TCP/UDP 连接，完全忽略系统代理设置。"
  - q: "开启 Fake-IP 模式后在终端 ping 海外域名返回 198.18.x.x 是网络中毒或故障吗？"
    a: "不是故障，这是 Fake-IP 机制的正常表现。Mihomo 或 sing-box 内核故意从 RFC 保留基准测试段 198.18.0.0/15 分配虚拟映射地址，用以记录域名与连接的对应关系并在远端节点执行真实解析。但如果局域网设备、时间同步服务器（NTP）或企业软件依赖真实 IP，则需通过 fake-ip-filter 将其排除。"
  - q: "什么是 Split-DNS 死循环，为什么配置完加密 DNS 后反而全网断流？"
    a: "当您在配置文件中把用于解析机场服务器自身域名的 DNS（例如 proxy-server-nameserver）错误地指向了需要走代理隧道才能访问的海外 DoH 服务器时，系统就会陷入「连接节点需要先解析节点域名，而解析域名又必须先连上节点」的死锁闭环。必须将节点域名解析交给纯 IP 引导 DNS 或直连国内 DoH。"
  - q: "打开 ChatGPT、Claude 或 Gemini 遇到 HTTP 403、地区不支持或 Cloudflare 无限人机验证怎么排查？"
    a: "首先区分拦截层级：香港节点在实测中常出现 OpenAI 仅 APP 可用而网页端受限，需切换到日本或美国低风控节点；其次避免在客户端启用高频自动测速切换节点，防止会话中途 IP 跨越国境触发风控；最后排查浏览器 WebRTC 泄漏、本地 IPv6 穿透泄漏以及时区与语言指纹是否一致。"
  - q: "Android 手机开启 v2rayNG 或 Clash Meta for Android 后锁屏几分钟就断网该如何解决？"
    a: "Android 系统为节省电量会在锁屏或后台运行一段时间后强制休眠甚至回收 VpnService 进程。应当在手机系统设置中将对应客户端的电池优化策略设为「无限制 / 允许后台高耗电运行」，并在多任务界面加锁保护，同时避免与系统自带的「私人 DNS」或厂商安全管家冲突。"
  - q: "出现日志报错 x509 certificate signed by unknown authority 或 TLS handshake timeout 该查哪里？"
    a: "x509 未知证书机构通常说明本地网络存在中间人劫持（例如校园网/酒店 Wi-Fi 未完成认证登录弹窗重定向、企业审计网关注入自签证书，或老旧设备根证书过期）；而 TLS handshake timeout 则多指向节点域名解析错误、本地端口阻断、SNI 干扰或远端节点临时离线。"
---

# 网络故障诊断手册：五层隔离决策树与六大高频故障排查 SOP

<div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
  <span class="mosaic-badge mosaic-badge-amber">故障排查 · 决策树手册</span>
  <span class="mosaic-badge">覆盖架构：5 层隔离 × 6 大根因</span>
  <span class="mosaic-badge">核对日期：2026-12-14</span>
</div>

## 一、核心结论与五层故障隔离总框架（Answer-First）

遇到网络代理连不上、网页转圈或终端报错时，新手最常犯的错误是「一看到超时就反复删订阅重装软件」或者「未经排查直接断定机场跑路」。根据网络协议栈从下到上的因果顺序，<strong>90% 以上的连接异常都可以在不联系客服的前提下，通过「五层隔离模型」在 5 分钟内精确定位到具体层</strong>：物理与本机层（时钟/物理网/额度）→ 客户端权限与驱动层（Service Mode/TUN/端口冲突）→ 订阅与内核协议层（YAML/JSON 格式/旧内核）→ DNS 与分流规则层（Fake-IP/死循环/IPv6 泄漏）→ 远端节点与目标平台风控层（403/Turnstile/送中）。

本手册遵循低风险排障原则：任何排查都不建议您关闭系统防火墙或安装未经核验的第三方「网络修复器」，每一步操作均可无损回退。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>隔离层级</th><th>代表性报错信号</th><th>优先核查对象</th><th>禁止盲目采取的无效动作</th></tr></thead>
<tbody>
<tr><td><strong>L1：物理宽带、时钟与配额层</strong></td><td>全节点延迟测试全部 <code>timeout</code> / <code>-1ms</code>；面板提示流量耗尽或到期</td><td>系统 UTC 时钟偏差（是否 &gt;60s）、物理直连上网、酒店/校园网认证、订阅剩余流量</td><td>盲目重置订阅链接或频繁更换客户端</td></tr>
<tr><td><strong>L2：客户端权限与接口冲突层</strong></td><td>TUN 按钮点不动、报错 <code>create tun failed</code>；关闭软件后电脑彻底断网</td><td>Windows Service Mode / Wintun、macOS Helper、多款 VPN 共存抢占端口或路由表</td><td>强行删除系统网卡驱动或卸载系统更新</td></tr>
<tr><td><strong>L3：订阅与内核格式兼容层</strong></td><td>导入订阅弹出 <code>parse error</code>、<code>unsupported protocol</code> 或列表空白</td><td>核对 YAML vs JSON、老旧内核是否支持 VLESS/AnyTLS/Hysteria 2、品牌是否开放第三方订阅</td><td>把隐私订阅 URL 发到陌生在线转换网站</td></tr>
<tr><td><strong>L4：DNS 与规则分流层</strong></td><td>节点绿灯但网页打不开、Ping 返回 <code>198.18.x.x</code> 疑惑、国内网速变慢</td><td><code>proxy-server-nameserver</code> 环路、浏览器内置 DoH、<code>fake-ip-filter</code> 白名单、IPv6 泄漏</td><td>直接把整个路由模式长期改成 Global 全局模式</td></tr>
<tr><td><strong>L5：远端节点与目标风控层</strong></td><td>特定网站报 <code>403</code> / Cloudflare 无限转圈 / YouTube 显示 CN</td><td>香港节点触发 AI 网页端限制、高频自动切换出口 IP、WebRTC 与时区指纹不一致</td><td>一遇到 403 就反复注销重登同一风控账号</td></tr>
</tbody>
</table>
</div>

## 二、决策树 1：所有节点全部显示超时（Timeout / -1ms）

当您点击「延迟测试」发现列表里几十个节点全部显示超时、红字或 <code>-1ms</code> 时，请严格按照以下 6 步线性决策树从上往下逐一排除，<strong>不要跳步</strong>：

1. <strong>节点 1A：立即关闭代理软件，测试本地物理网络是否连通</strong>。在系统代理与 TUN 全关的状态下，打开浏览器访问任意国内合规门户或搜索引擎。如果直连都打不开，说明故障出在路由器掉线、宽带欠费，或您正处于需要网页弹窗登录认证的校园网 / 酒店公共 Wi-Fi（未认证前所有外部流量会被重定向至认证门户，引发 <code>x509</code> 证书错误或超时）。
2. <strong>节点 1B：检查本地设备系统时钟是否偏移超过 60 秒</strong>。这是笔记本合盖休眠唤醒、双系统（Windows + Linux）切换或树莓派/软路由断电重启后最高发的隐形杀手。若偏差超过 60 秒，请直接跳至下方「决策树 2」同步时间。
3. <strong>节点 1C：登录机场用户面板核对账户配额、到期时间与设备数</strong>。检查面板顶部进度条：若剩余流量归零、套餐已过期，或者同时在线 IP 数超过部分品牌的并发上限（如 Roxi 免费档限 1 台、VIP 限 3 台），服务端会主动拒绝后续握手。若此时在客户端点「更新订阅」，可能会看到一个提示「套餐已过期/流量已用尽」的伪节点。
4. <strong>节点 1D：排查多软件竞争与残留环境变量</strong>。检查任务栏与后台进程，确认没有同时打开两款代理软件（例如同时开着 v2rayN 与 Clash Verge Rev，或开着公司 WireGuard/Tailscale/Cisco AnyConnect）。在终端执行 <code>env | grep -i proxy</code>（macOS/Linux）或检查 Windows「设置 → 网络和 Internet → 代理」，确认没有旧软件异常退出后遗留的死端口（如指向已关闭的 <code>127.0.0.1:10809</code>）。
5. <strong>节点 1E：检查本地安全软件或防火墙拦截了内核可执行文件</strong>。Windows Defender、火绒、360 或 macOS Little Snitch / LuLu 有时会在客户端更新核心（<code>mihomo.exe</code> / <code>xray.exe</code> / <code>sing-box</code>）后拦截其出站权限，表现为主界面能打开，但核心无法发起任何 TCP/UDP 握手。
6. <strong>节点 1F：切换测试模式与核对内核协议支持度</strong>。如果个别节点超时而部分节点正常，可能只是特定线路在当前运营商（电信/移动/联通）晚高峰出现局部波动或入口域名变更；若全部节点都采用 <code>VLESS Reality</code>、<code>Hysteria 2</code> 或 <code>AnyTLS</code> 而您使用的仍是两年前的老旧版 Clash 核心，也会表现为全军覆没——请先点击「更新订阅」拉取最新节点入口，并核对客户端内核版本。

## 三、决策树 2：系统时钟误差 >60 秒引发的 TLS 与 AEAD 握手失败

### 1. 为什么几十秒的时差就能让代理彻底罢工？

绝大多数用户很难把「电脑右下角时间慢了 3 分钟」和「代理节点全部连不上」联系在一起。在底层密码学机制上，目前主流机场协议（包含 VLESS+TLS、Trojan、AnyTLS 以及基于 AEAD 时间戳防重放校验的 VMess）以及订阅链接自身的 HTTPS 通信，都强依赖两端对齐的 UTC 时间戳：
- <strong>VMess AEAD 窗口限制</strong>：服务器与客户端生成动态认证头时以当前 UTC 秒数为盐值，容忍窗口通常只有 <strong>±90 秒</strong>（部分严格服务端配置为 ±60 秒）。只要超过阈值，服务器直接丢弃数据包，客户端日志表现为 <code>EOF</code> 或 <code>i/o timeout</code>。
- <strong>TLS / Reality 证书有效期校验</strong>：当本地时间错回出厂年份（例如主板电池耗尽回到 1970 年或 2020 年）时，客户端会认为目标服务器在 2026 年签发的 TLS 证书「尚未生效（NotBefore）」，从而中止 HTTPS 订阅拉取与 TLS 隧道建立。

### 2. 四大平台强制对时指令（复制即可校验）

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>操作系统</th><th>检查与强制对时方法</th><th>特别注意事项</th></tr></thead>
<tbody>
<tr><td><strong>Windows 10 / 11</strong></td><td>右键任务栏时间 →「调整日期和时间」→ 开启「自动设置时间」并点击「立即同步」。<br/>或以管理员打开 PowerShell 执行：<br/><code>w32tm /resync /force</code></td><td>若双系统安装 Ubuntu 与 Windows 切换后时间差 8 小时，需检查硬件时钟 UTC 设置冲突；确保「时区」设为 <code>(UTC+08:00) 北京，重庆...</code></td></tr>
<tr><td><strong>macOS</strong></td><td>打开「系统设置 → 通用 → 日期与时间」，开启「自动设置日期与时间」。<br/>终端验证与同步：<br/><code>sudo sntp -sS time.apple.com</code></td><td>确保未在代理开启且缺少 <code>fake-ip-filter</code> 的情况下阻断了 UDP 123 NTP 端口</td></tr>
<tr><td><strong>Linux (Ubuntu/Debian)</strong></td><td>执行 <code>timedatectl status</code> 检查 <code>System clock synchronized: yes</code>；<br/>若未同步执行：<code>sudo timedatectl set-ntp true</code></td><td>WSL2 子系统在主机休眠唤醒后极易出现时钟停滞漂移，可执行 <code>sudo hwclock -s</code> 重新与宿主机同步</td></tr>
<tr><td><strong>OpenWrt 软路由</strong></td><td>进入 LuCI「系统 → 系统 → 时间同步」，点击「与浏览器同步」并启用 NTP 客户端；<br/>SSH 执行：<code>ntpd -q -p ntp.aliyun.com</code></td><td>许多无独立硬件时钟（RTC）的硬路由每次断电重启都会回到固件编译时间，建议保留多条纯国内 IP 或常规 NTP 服务器</td></tr>
</tbody>
</table>
</div>

## 四、决策树 3：订阅导入失败、格式解析错误与节点列表为空

点击「导入订阅」或「更新配置」后弹出红色报错弹窗，通常对应五种完全不同的根因，切忌一味尝试「在线订阅转换」：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>报错现象 / 日志特征</th><th>核心根因判断</th><th>低风险解决步骤</th></tr></thead>
<tbody>
<tr><td><code>invalid yaml</code> / <code>unmarshal errors</code> / <code>cannot unmarshal !!str into map</code></td><td>订阅返回内容不是 Clash YAML，而是一段 HTML 登录页（被防火墙或面板认证拦截）或 Base64/sing-box JSON 纯文本</td><td>用浏览器无痕窗口（或临时直连测试）试着打开该订阅链接（<strong>注意勿截图外传</strong>）：如果返回网页登录框说明订阅域名变更或 Token 失效；如果返回 JSON 说明格式给错，需要匹配支持该格式的客户端（如 Hiddify / Karing / sing-box）</td></tr>
<tr><td><code>unsupported proxy type: vless / hysteria2 / anytls</code></td><td>订阅中包含新协议（如光速云实测中记录的 VLESS/AnyTLS，一翻云记录的 Hysteria 2），但本地客户端仍使用停更的老旧原版 Clash 内核</td><td>从 <a href="/clients/">官方客户端中心</a> 升级至基于 Mihomo 内核的 Clash Verge Rev、FlClash、Clash Party，或使用支持多协议的 v2rayN / Hiddify / Shadowrocket 最新版</td></tr>
<tr><td>后台压根找不到订阅链接按钮，只有软件下载包</td><td>该品牌当前档位属于「专属客户端交付、不开放第三方订阅」或限定特定高阶套餐才开放订阅</td><td>对照 <a href="/matrix/clients/">M-Matrix 客户端矩阵</a>：隐形人、灵猫网络、闪跃、全球云、SOGO云正文均注明不提供通用订阅；快狸注明 Clash/Shadowrocket 仅限一次性套餐；勿把自研端安装包的账号密码当成订阅 URL 填入 Clash</td></tr>
<tr><td><code>fetch failed</code> / <code>connection reset by peer</code> / 更新超时</td><td>订阅域名本身在当前本地宽带下遭遇 DNS 污染或连接重置</td><td>1. 登录机场公告页核对最新的「备用订阅域名」；<br/>2. 若手头已有任意可用节点能连上外网，先在客户端开启「通过代理更新订阅（Proxy Update）」拉取新配置；<br/>3. 核对本地是否开启了错误的全局系统代理导致未联网时自我死锁</td></tr>
<tr><td>导入成功且面板有节点，但客户端列表显示 <code>0 个节点</code></td><td>客户端内置或手动配置了错误的节点过滤正则表达式（Filter / Exclude），把所有节点名都过滤掉了；或被机场仅保留的「到期提醒文本节点」遮蔽</td><td>检查客户端订阅设置里的「节点过滤（Filter）」是否误填；检查节点名称是否与正则匹配；核查机场服务状态公告</td></tr>
</tbody>
</table>
</div>

### 关于 User-Agent 识别的小技巧

很多机场订阅服务端会根据 HTTP 请求头中的 <code>User-Agent</code> 自动决定下发哪一种配置格式：收到 <code>clash-verge</code> 或 <code>Mihomo</code> 时返回 Clash YAML，收到 <code>Shadowrocket</code> 时返回 Base64 节点串，而直接用普通 Chrome 浏览器访问时，部分面板为了防爬虫可能返回空白页或提示页面。若在客户端内自定义 UA 拉取失败，可检查订阅设置中的「User-Agent」栏位是否被改成了空白或非标准字符串（通常保持客户端默认 UA 或设为 <code>clash.meta</code> 即可）。

## 五、决策树 4：TUN 模式权限报错与虚拟网卡路由冲突

TUN 模式虽然能一举接管终端、Docker 和桌面会议软件的全部流量，但它也是四大操作系统权限冲突的重灾区。不同平台排查路径截然不同：

### 1. Windows 平台（Wintun 与 Service Mode 排查）

- <strong>症状 A：点击 TUN 开关自动弹回关闭，或报错 <code>Start service failed / Access denied</code></strong>。原因：Clash Verge Rev、Clash Party 或 FlClash 未能成功安装 Windows 后台服务。解决：点击客户端设置中「Service Mode（服务模式）」旁的「安装 / Install」按钮，在弹出的 UAC 管理员确认框点击「是」；若安装失败，先彻底退出客户端，右键桌面图标选择「以管理员身份运行」安装服务后再切回普通启动。
- <strong>症状 B：开启 TUN 后，WSL2 子系统或 Docker 容器突然无法访问外网或宿主机</strong>。原因：Clash/Mihomo 默认的 Fake-IP 网段 <code>198.18.0.1/16</code> 或 TUN 网卡跃点数（Metric）抢占了 WSL2 虚拟交换机路由。解决：在客户端 TUN 设置中确认开启「自动路由（Auto Route）」的同时，在 <code>route-exclude-address</code> 中排除局域网和 WSL 网段（如 <code>172.16.0.0/12</code>），并在 Windows Defender 防火墙放行 <code>vEthernet (WSL)</code> 与 TUN 接口转发。

### 2. macOS 平台（Helper 授权与企业 VPN 互斥）

- <strong>症状 A：弹窗反复要求输入开机密码安装 Helper，输入后依然报错</strong>。原因：系统「隐私与安全性」或「登录项与后台扩展」禁止了第三方工具的后台助手，或者软件并非拖入 <code>/Applications</code>（应用程序）文件夹直接从挂载的 `.dmg` 镜像里运行！解决：务必先把应用拖入「应用程序」目录后再运行，并前往「系统设置 → 通用 → 登录项与扩展」确认对应客户端后台项目处于开启状态。
- <strong>症状 B：一开 TUN，公司 WireGuard / Tailscale / Cisco AnyConnect 就掉线</strong>。原因：macOS 下多个基于 <code>utun</code> 的网络扩展会互相覆盖默认路由表（<code>default</code>）。解决：不要同时启用两款软件的全局虚拟网卡；需要连内网时，关闭个人机场 TUN 改用仅浏览器系统代理，或按路由排除企业网段。

### 3. Android 与 Linux 平台

- <strong>Android <code>VpnService</code> 冲突与杀后台</strong>：Android 系统原生同一时间<strong>仅允许一个应用激活 <code>VpnService</code></strong>。如果您开启了任何手机自带的「网络加速/安全中心 VPN」或广告屏蔽软件（如 AdGuard 本地 VPN 模式），再点开 v2rayNG 或 Clash Meta for Android 会立即把前一个挤掉，甚至因为互斥导致全部断网。此外，国产定制 ROM（MIUI/HyperOS、ColorOS、OriginOS）必须把客户端设为「无限制耗电 + 允许自启动 + 后台锁卡」。
- <strong>Linux <code>CAP_NET_ADMIN</code> 权限与防火墙冲突</strong>：在 Ubuntu/Debian/Arch 桌面或无头网关运行 Mihomo / sing-box / v2rayA 时，普通用户无权创建 <code>tun0</code> 设备。可通过 systemd 服务运行，或为二进制文件赋予网络管理能力：<code>sudo setcap cap_net_admin,cap_net_bind_service=+ep /path/to/mihomo</code>。同时确认系统底层是 <code>nftables</code> 还是 <code>iptables-legacy</code>，避免路由表规则写入无效接口。

## 六、决策树 5：DNS 污染、Split-DNS 死循环与 IPv6 泄漏诊断

DNS 问题是最隐蔽的「伪连通」杀手——客户端明明显示延迟 30ms，网页却报 <code>ERR_NAME_NOT_RESOLVED</code>、<code>DNS_PROBE_FINISHED_NXDOMAIN</code>，或者打开海外网站慢如蜗牛而国内网站全部走成了香港绕路。

### 1. 五步自检您的本地 DNS 是否存在泄漏或死循环

1. <strong>第一步（排查 Split-DNS 死锁）</strong>：打开您的生效配置（YAML/JSON），核对 <code>dns.proxy-server-nameserver</code>。如果该字段没有显式配置，或者配置成了只有翻墙才能连上的 <code>8.8.8.8</code> / <code>1.1.1.1</code>，而您的节点地址又是一个域名而非纯 IP，客户端启动时就会陷入死循环。<strong>修正准则：<code>default-nameserver</code> 必须填写纯 IP（如国内公共 DNS IP），<code>proxy-server-nameserver</code> 必须确保在无代理状态下也可直连解析。</strong>
2. <strong>第二步（检查浏览器内置「安全 DNS / DoH」抢跑）</strong>：打开 Chrome / Edge「设置 → 隐私与安全 → 安全」，查看「使用安全 DNS」是否处于开启状态。许多浏览器开启此项后，会绕过操作系统的 DNS 端口直接用加密连接请求内置 DoH 提供商，导致 Clash/sing-box 根本收不到域名字符串，所有基于域名的分流规则（<code>DOMAIN-SUFFIX</code>）瞬间退化成纯 IP 匹配甚至大面积误判！<strong>建议交由代理客户端统一接管 DNS 时关闭浏览器内置 DoH。</strong>
3. <strong>第三步（区分 <code>198.18.x.x</code> 假 IP 与真实污染 IP）</strong>：在终端执行 <code>nslookup google.com</code>。如果客户端运行在 <code>fake-ip</code> 模式且返回 <code>198.18.x.x</code>，这是<strong>正常接管信号</strong>；如果您关闭了代理或切到 <code>redir-host</code> 模式，而 <code>nslookup</code> 返回诸如 Facebook/Twitter 的无效保留 IP 或明显与真实归属不符的 IP，则说明本地 DNS 缓存尚未刷新或客户端 DNS 劫持未生效（可执行 <code>ipconfig /flushdns</code> 或 macOS <code>sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder</code> 清理缓存后重测）。
4. <strong>第四步（核查 <code>fake-ip-filter</code> 是否遗漏关键直连域）</strong>：如果开启 Fake-IP 后出现「微信/QQ 网页扫码登录失败」「网银插件报错」「Windows 右下角网络图标显示无 Internet 连接（小地球）」或「在线游戏语音连不上」，几乎 100% 是 <code>fake-ip-filter</code> 缺失了 <code>&#42;.msftconnecttest.com</code>、<code>localhost.ptlogin2.qq.com</code>、<code>time.&#42;.com</code> 或 <code>stun.&#42;.&#42;</code> 导致系统拿到了假 IP 无法完成本地校验。
5. <strong>第五步（堵死双栈宽带的 IPv6 泄漏漏洞）</strong>：如今国内家庭宽带与手机 5G 普遍分配了真实公网 IPv6 地址，但绝大多数机场节点仅转发 IPv4 或在客户端未开启 IPv6 TUN 拦截。此时访问同时拥有 A 记录与 AAAA 记录的海外网站（如 Google、YouTube、Cloudflare），浏览器可能优先用本地真实 IPv6 直连或发送 IPv6 DNS 查询，直接导致连接被阻断或地区检测暴露为本地真实位置。排查方法：若不需要通过代理访问纯 IPv6 目标，在客户端 YAML/配置中明确设置 <code>ipv6: false</code>，并在系统或路由器侧禁止未受控的 IPv6 DNS 泄漏。

## 七、决策树 6：AI 平台 403、地区不受支持与 Cloudflare 无限人机验证

即使网络连通性、DNS 与 TUN 全部正常，AI 工具与高风控流媒体依然经常弹出冰冷的拦截页面。下面用决策树精准区分四类高发风控报错：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>具体报错表现</th><th>风控触发机制拆解</th><th>可实操的规避与解决步骤</th></tr></thead>
<tbody>
<tr><td><strong>OpenAI 网页报地区限制 / 仅 APP 可用</strong></td><td>以 <a href="/evidence/">2026-08-19 光速云专项解锁截图</a> 为例，许多机场香港节点在检测中明确显示「仅 APP(HK)」，无法打开 ChatGPT 网页版或触发策略拦截</td><td>不要使用香港、澳门或俄罗斯节点访问 ChatGPT / Claude 网页端；在分流规则中单独建立 <code>AI-Tools</code> 组并手动固定为实测网页端可用的美国、日本或新加坡非受限节点</td></tr>
<tr><td><strong>Cloudflare Turnstile 无限旋转 / 打钩后重复刷新</strong></td><td>1. 当前出口节点 IP 所在 ASN 已被 Cloudflare 标记为高风险自动化流量；<br/>2. 浏览器指纹（时区 UTC+8、语言 <code>zh-CN</code> 与美国 IP 冲突）或开启了激进防指纹插件拦截了验证脚本；<br/>3. 同一秒内客户端自动切了另一个出口 IP</td><td>1. <strong>关闭自动测速组，手动锁定单一节点</strong>；<br/>2. 换用无痕窗口或干净 Chrome Profile，关闭拦截 JS/Canvas 的过激扩展；<br/>3. 检查是否开启了会修改 HTTP Header 的第三方重写脚本（如部分 Quantumult X/Surge 未知脚本）</td></tr>
<tr><td><strong>HTTP 403 Forbidden / <code>You have been blocked</code></strong></td><td>账号自身被风控封禁，或该共享出口 IP 近期因多人并发滥用 API 被 WAF 临时拉黑</td><td>先切换至同机场另一个冷门地区节点（例如从热门日本 01 切至日本 05 或美国节点）验证是否为单 IP 封禁；若切换多个干净地区依然 403，且手机 App 同账号也报异常，则应核查账号本身合规状态，切勿不断重试刺激风控升级</td></tr>
<tr><td><strong>HTTP 429 Too Many Requests / Rate Limit</strong></td><td>共享出口 IP 下有大量他人脚本正在高频调用同一无状态接口，或您自身的 API Key 触及并发/额度上限</td><td>若是无状态网页或匿名查询触发 429，更换负载较低的节点或登录个人付费账号；若是 Codex CLI / Claude Code / API 调用触发，需前往对应开发者控制台核对 RPM/TPM 速率上限与账户余额</td></tr>
</tbody>
</table>
</div>

### 实操红线：警惕 WebRTC 真实内网与公网 IP 泄漏

部分网页风控系统（包括部分流媒体检测页、海外支付风控页与 AI 身份校验）会调用浏览器的 WebRTC 接口探测真实网络路径。在仅开「系统代理」的模式下，浏览器的 WebRTC UDP 流量可能绕过 HTTP 代理端口直接探出本地宽带信息。高风控业务建议在浏览器安装官方开源 WebRTC 控制扩展（设为仅使用代理路由或禁用非代理 UDP 候选地址），或者在运行高安全需求网页时启用规范配置了 UDP 转发的 TUN 模式。

## 八、OpenWrt 软路由与多协议内核专项排障（扩展决策树）

家庭或工作室网关用户使用 <a href="/clients/openwrt/">OpenClash、PassWall2、Nikki 或 HomeProxy</a> 时，排障难度显著高于普通桌面客户端，核心集中在固件防火墙内核、依赖组件与路由器资源瓶颈三个层面：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>软路由故障特征</th><th>高频底层根因</th><th>精准定位与修复策略</th></tr></thead>
<tbody>
<tr><td><strong>路由器本身能通，但局域网设备全断流或仅国内通</strong></td><td><code>dnsmasq</code> 与代理内核（Mihomo/sing-box）抢占 53 端口，或 <code>firewall4 (nftables)</code> 下未正确安装 <code>kmod-nft-tproxy</code> / <code>kmod-tun</code> 内核模块</td><td>进入插件「运行状态/日志」，核对核心版本与必需内核模块是否显示「已安装」；确认 OpenClash 模式下「Dnsmasq 转发」指向正确的核心 DNS 监听端口（如 <code>7874</code>）且未出现端口重绑定报错</td></tr>
<tr><td><strong>运行几小时后内核自动退出或网页卡死</strong></td><td>小内存硬路由（如 128MB/256MB RAM）加载了全量 <code>GeoSite.dat</code> / <code>GeoIP.dat</code> 与大型分流规则集引发内存溢出（OOM）</td><td>在插件设置中切换为体积更小的 <code>geosite-lite</code> 或仅保留 <code>mrs</code> 二进制精简规则集，关闭非必要的本地流量日志记录与 Geo 自动高频更新任务</td></tr>
<tr><td><strong>同一节点在 v2rayN 选 Xray 核心可用，换到 sing-box 核心报错</strong></td><td>不同核心对同一协议的扩展传输参数（例如 VLESS Reality 的 <code>fingerprint</code>、<code>spiderX</code>、TLS ALPN 顺序或 AnyTLS 新特性）默认解析严格度不同</td><td>依照 <a href="/clients/">M-Connect 客户端档案</a> 说明，不能假定不同核心对所有参数 100% 无差异兼容，应分别核对核心版本说明并在客户端逐条比对传输层字段</td></tr>
<tr><td><strong>Hysteria 2 节点白天极快但晚高峰频繁断流或降速到几百 KB</strong></td><td>Hysteria 2 基于 QUIC（UDP）传输，部分地区家用宽带运营商在晚高峰会对高并发大流量 UDP 实施激进 QoS 限速或端口丢包</td><td>属于物理传输层 UDP 限制，非客户端软件故障；应切换为基于 TCP/TLS 的 IEPL/IPLC 节点（如 VLESS+TLS、Trojan 或 AnyTLS）作为晚高峰主力备份</td></tr>
</tbody>
</table>
</div>

## 九、高频错误日志速查字典与一键自救清单

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>日志关键词片段</th><th>一句话直译</th><th>首要检查目标</th></tr></thead>
<tbody>
<tr><td><code>i/o timeout</code> / <code>dial tcp ... timeout</code></td><td>拨号连接目标节点超时无响应</td><td>查本地断网、查节点端口/域名失效、查系统防火墙放行</td></tr>
<tr><td><code>unexpected EOF</code> / <code>connection reset by peer</code></td><td>握手阶段被对端或中间网络强行重置中断</td><td>查本地系统时钟偏差（&gt;60s）、查协议参数/UUID 是否在更新订阅前被服务端更换</td></tr>
<tr><td><code>x509: certificate signed by unknown authority</code></td><td>TLS 证书签发机构不受系统信任</td><td>查酒店/校园网认证拦截、查企业 HTTPS 审计代理、查本地时间年份错误</td></tr>
<tr><td><code>proxy-server-nameserver</code> 报错或 DNS 超时</td><td>找不到用于解析机场节点域名本身的上游 DNS</td><td>把引导 DNS（<code>default-nameserver</code>）改为直连可达的纯 IP DNS</td></tr>
<tr><td><code>no such host</code></td><td>域名压根无法解析成 IP</td><td>检查节点域名是否停用（更新订阅），或本地宽带 DNS 故障</td></tr>
<tr><td><code>operation not permitted</code> (TUN)</td><td>操作系统拒绝程序接管虚拟网卡接口</td><td>Windows 安装 Service Mode；macOS 拖入应用程序并授权 Helper；Android 允许 VpnService</td></tr>
</tbody>
</table>
</div>

<div class="mosaic-panel" style="margin: 16px 0;">
<strong>排障后的延伸核对：</strong>
<a href="/guides/">回看新手教程：核对 SHA-256、规则分流与 Fake-IP 标准配置</a> ｜
<a href="/intel/">如果怀疑节点停运或面板打不开：用风险情报清单区分单域名干扰与停服征兆</a> ｜
<a href="/clients/">前往 M-Connect 核对客户端最新官方发布页</a> ｜
<a href="/scenarios/">核对 AI 工具与流媒体场景前置条件</a>
</div>

## 常见问题与深度核验（AEO）

### 为什么手机或电脑突然显示所有机场节点全部超时（timeout）？

全部节点同时超时的首要排查点不是机场跑路，而是本地设备状态。应按顺序检查：系统时钟误差是否超过 60 秒导致 TLS/VMess 握手被拒、本地物理宽带或校园网认证是否断线、套餐月度流量是否已耗尽或订阅过期、是否同时运行了多个 VPN 导致虚拟网卡冲突，以及防火墙是否拦截了代理内核进程。

### 系统时间快慢几十秒或几分钟为什么会导致所有代理节点无法连接？

现代加密传输协议（尤其是 VMess AEAD 动态认证与 TLS 证书有效期校对）对通信双方系统时间存在严格窗口限制。一旦本地设备时钟与标准 UTC 时间误差超过 60–90 秒，服务器或客户端的防重放校验与证书有效性判断就会直接拒绝握手，表现为大面积连接超时或 EOF 断开。

### 更新或导入机场订阅链接时提示格式错误、YAML 解析失败或节点数为 0 怎么办？

常见原因包括：将仅适配 sing-box 的 JSON 订阅直接导入传统 Clash/Mihomo 客户端；老旧内核不支持订阅中新增的 VLESS Reality、Hysteria 2 或 AnyTLS 字段；所购品牌或套餐根本不开放第三方订阅（如隐形人、灵猫网络、闪跃、全球云、SOGO云等专属端品牌，或快狸限一次性套餐的规则）；以及订阅域名在当前直连网络下被 DNS 干扰。

### Windows 或 macOS 开启 TUN 模式后依然无法接管终端，甚至报错权限不足是什么原因？

TUN 虚拟网卡必须在操作系统内核网络层创建接口（Windows 下为 Wintun 驱动，macOS 下为 utun 设备），普通桌面用户权限无法完成挂载。在 Clash Verge Rev 等客户端中必须安装并启用 Service Mode 后台服务或以管理员权限授权 Helper；同时要排查是否与企业 VPN、Docker 或 WSL2 发生虚拟路由与网段冲突。

### 为什么浏览器可以打开 Google，但终端 git、curl、Claude Code 或游戏依然无法联网？

因为您可能仅开启了「系统代理（System Proxy）」，而未开启 TUN 虚拟网卡模式或未在终端配置代理环境变量。系统代理只写入操作系统的 HTTP/SOCKS 端口配置，多数命令行工具、底层开发框架、Docker 与游戏进程默认直接发起裸 TCP/UDP 连接，完全忽略系统代理设置。

### 开启 Fake-IP 模式后在终端 ping 海外域名返回 198.18.x.x 是网络中毒或故障吗？

不是故障，这是 Fake-IP 机制的正常表现。Mihomo 或 sing-box 内核故意从 RFC 保留基准测试段 198.18.0.0/15 分配虚拟映射地址，用以记录域名与连接的对应关系并在远端节点执行真实解析。但如果局域网设备、时间同步服务器（NTP）或企业软件依赖真实 IP，则需通过 fake-ip-filter 将其排除。

### 什么是 Split-DNS 死循环，为什么配置完加密 DNS 后反而全网断流？

当您在配置文件中把用于解析机场服务器自身域名的 DNS（例如 proxy-server-nameserver）错误地指向了需要走代理隧道才能访问的海外 DoH 服务器时，系统就会陷入「连接节点需要先解析节点域名，而解析域名又必须先连上节点」的死锁闭环。必须将节点域名解析交给纯 IP 引导 DNS 或直连国内 DoH。

### 打开 ChatGPT、Claude 或 Gemini 遇到 HTTP 403、地区不支持或 Cloudflare 无限人机验证怎么排查？

首先区分拦截层级：香港节点在实测中常出现 OpenAI 仅 APP 可用而网页端受限，需切换到日本或美国低风控节点；其次避免在客户端启用高频自动测速切换节点，防止会话中途 IP 跨越国境触发风控；最后排查浏览器 WebRTC 泄漏、本地 IPv6 穿透泄漏以及时区与语言指纹是否一致。

### Android 手机开启 v2rayNG 或 Clash Meta for Android 后锁屏几分钟就断网该如何解决？

Android 系统为节省电量会在锁屏或后台运行一段时间后强制休眠甚至回收 VpnService 进程。应当在手机系统设置中将对应客户端的电池优化策略设为「无限制 / 允许后台高耗电运行」，并在多任务界面加锁保护，同时避免与系统自带的「私人 DNS」或厂商安全管家冲突。

### 出现日志报错 x509 certificate signed by unknown authority 或 TLS handshake timeout 该查哪里？

x509 未知证书机构通常说明本地网络存在中间人劫持（例如校园网/酒店 Wi-Fi 未完成认证登录弹窗重定向、企业审计网关注入自签证书，或老旧设备根证书过期）；而 TLS handshake timeout 则多指向节点域名解析错误、本地端口阻断、SNI 干扰或远端节点临时离线。
