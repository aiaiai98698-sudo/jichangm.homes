---
title: "网络实体知识关系图谱（M-Graph）｜276实体与216有源边工程白皮书"
description: "机场盟第一核心工程 M-Graph：由 data/entities.json 276 个去重实体与 data/entity-relations.json 216 条有源关系驱动的知识图谱，详述本体结构、反幻觉推理规则与无JS静态核验清单。"
h1: "M-Graph 网络实体知识关系图谱"
shortTitle: "实体关系图谱"
schemaType: "WebApplication"
categoryBadge: "M-Graph 第一核心工程"
handcrafted: true
wordCount: 11135
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faq:
  - q: "M-Graph 知识图谱包含多少个实体与多少条关系边，是否允许无来源的关联连线？"
    a: "当前版本的 M-Graph 严格基于 data/entities.json 中的 276 个去重实体与 data/entity-relations.json 中的 216 条有向有源关系边构建。每一条关系都强制绑定唯一的 sourceId、适用条件、核验状态与边界限制字段；任何缺乏原始档案或实测截图支撑的猜想关系均严禁写入图谱。"
  - q: "机场盟（M-Graph）中的「盟」代表收录的 34 家机场属于商业联盟或共用基础设施吗？"
    a: "绝对不是。「盟」在本站仅指结构化的网络知识连接（Knowledge Graph），用来把品牌、套餐、协议、客户端、内核与原始证据放置在同一个可追溯坐标系中。各收录品牌均为独立运营主体，彼此间不存在商业联盟关系，更不代表共用同一条物理专线或机房。"
  - q: "为什么图谱中既有「光速云 → 资料记载协议 → VLESS」，又有「Mihomo → 内核支持协议 → VLESS」，却不自动连出「光速云兼容全部 Mihomo 客户端」？"
    a: "这是 M-Graph 的第一条反幻觉推理禁令。协议名称一致只是必要条件而非充分条件：客户端能否成功导入节点，还取决于传输层参数（如 Reality/AnyTLS/WS）、订阅序列化格式（Clash YAML / sing-box JSON / URI）以及套餐权限是否开放第三方订阅（例如快狸的第三方订阅仅限一次性套餐）。因此，图谱拒绝无条件传递闭合。"
  - q: "如何理解关系边上的五种核验状态：可靠资料支持、实测截图支持、有条件支持、资料不足与历史资料？"
    a: "「可靠资料支持」指由完整品牌档案或客户端官方文档核对确认（96 条）；「实测截图支持」指存在对应批次测速或解锁截图直接佐证（41 条）；「有条件支持」指仅在特定套餐、订阅或口径前提下成立（34 条）；「资料不足」指原始价格或条件待核实（36 条）；「历史资料」指归档于过去时间段的旧快照（9 条）。"
  - q: "光速云的 680 元定制套餐独享原生 IP 为什么在图谱中标注「有条件支持」并强调严禁外推？"
    a: "在 rel-0011 边中，applicablePlanIds 明确限定为 guangsuyun-dingzhitaocan（680 元/月定制套餐）。普通用户购买的 25 元/月极速版、99 元/年轻量版或 147 元一次性套餐属于共享节点池，若通过图谱把定制档位属性外推到整个品牌节点，就会产生严重选购误导。"
  - q: "为什么 M-Graph 里没有任何「性能排名」或「推荐指数第一」的关系边？"
    a: "因为本站归档的 2026-08-11（16 家品牌分布于 00:21 至 22:46）与 2026-08-19、2026-07 截图均属于非同步单日快照，测试时间、运营商和线程数并不一致。在科学方法论下，非对照实验不能生成横向名次边，图谱仅以「关联实测证据」指向原始截图。"
  - q: "当某家机场的「资料记载线路」显示「资料不足」或未建边时，是否说明它一定是低质量公网直连？"
    a: "不是。在 M-Graph 的开放世界假设（Open-World Assumption）下，缺失关系边仅表示当前原始文档尚未披露或未经核实（例如 5 家品牌在矩阵中线路字段待核实），绝对不能把「未知」逻辑等价为「不支持」或「低端直连」。"
  - q: "在禁用 JavaScript 的搜索引擎爬虫或纯文本终端环境下，能否完整读取 M-Graph 的核心关系数据？"
    a: "可以。本页在交互式 SVG 画布组件之外，同时输出了由结构化数据源生成的静态 HTML 核心实体关系清单、11 类实体分布表、8 类关系分布表与来源追溯表，确保无 JavaScript 环境下依然具备完整的三元组可读性与可引用性。"
  - q: "图谱中的「待补充批次复核」证据边（例如微风网络、无忧链接的 2026-07 截图）是如何处理的？"
    a: "虽然 2026-07 的 3 张补充截图未进入 2026-08-11 主清单 manifest，但图谱遵循事实留档原则，通过 src-unlisted-shots-202607 来源将其纳入关联实测证据并标注待补充批次复核，完整保留其中的 0.00B、KB 低速与 YouTube 送中样本。"
  - q: "开发者或研究人员在引用 M-Graph 三元组结论时，必须同时附带哪些字段才算合规？"
    a: "任何基于 M-Graph 的二次引用均应同步保留起点实体、关系类型、终点实体、核验状态（verificationStatus）、适用条件（conditions）及边界限制（limitations）六个字段；剥离适用条件与限制只摘录两点连线会导致事实失真。"
---

# M-Graph 网络实体知识关系图谱

<strong>执行摘要与图谱原则（Answer-First）：</strong> 本图谱为机场盟第一核心工程（<strong>M-Graph</strong>），完全由结构化实体文件（<code>data/entities.json</code>，共 <strong>276 个</strong>去重实体）与有源关系边文件（<code>data/entity-relations.json</code>，共 <strong>216 条</strong>有向关系）驱动，覆盖 <strong>34 家机场品牌、49 档代表套餐、28 款代理客户端、3 大底层内核、6 类协议、6 大操作系统、4 种线路架构、3 种订阅格式、24 份原始实测截图、71 个 AI 工具实体以及 48 份免费资源</strong>。每一条连线均强制绑定唯一资料来源（<code>sourceId</code>）、资料日期（<code>sourceDate</code>）、核验状态（<code>verificationStatus</code>）与适用限制（<code>limitations</code>）；<strong>无来源的猜想、未经实测的跨品牌排名以及非法的跨套餐属性外推，在架构层面一概禁止生成连线</strong>。

<EntityGraph />

## 一、M-Graph 本体架构（Ontology）：11 类节点与 8 类有向关系全貌

传统的「机场评测博客」往往采用非结构化长文本，把价格、协议、客户端兼容性、广告口径与个人感受混写在同一段落中，导致搜索引擎和读者极易把某一款高价定制套餐的独享特性套用到入门年付套餐上，或者把软件内核理论支持误当成某家机场的现成兼容承诺。M-Graph 通过严格的属性图（Property Graph）数据建模，将网络服务研究拆解为互不混杂的 <strong>11 种实体类型（276 节点）</strong> 与 <strong>8 种有向关系边（216 条边）</strong>。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>实体类型（Entity Type）</th>
<th>中文语义角色</th>
<th>节点数量</th>
<th>核心覆盖对象与代表实例</th>
<th>典型跳转目标</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Brand</code></td>
<td>网络订阅服务品牌</td>
<td><strong>34</strong></td>
<td>光速云、暮光加速、飞猫云、微风网络、大佬云、Roxi、小明 Cloud 等全部收录品牌（含 3 家历史档案）</td>
<td><a href="/brands/">全部品牌档案库</a></td>
</tr>
<tr>
<td><code>Plan</code></td>
<td>具体计费套餐档位</td>
<td><strong>49</strong></td>
<td>例如光速云 7 档（极速版 25 元、轻量版 99 元/年、147 元一次性、680 元定制等）及主流对比档位</td>
<td><a href="/pricing/">套餐价格库</a></td>
</tr>
<tr>
<td><code>Client</code></td>
<td>跨平台代理客户端 GUI</td>
<td><strong>28</strong></td>
<td>Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing、Shadowrocket、OpenClash 等</td>
<td><a href="/clients/">28 份客户端中心</a></td>
</tr>
<tr>
<td><code>Core</code></td>
<td>底层网络转发引擎</td>
<td><strong>3</strong></td>
<td><code>Mihomo (Clash.Meta)</code>、<code>Xray-core</code>、<code>sing-box</code></td>
<td><a href="/network/">网络技术百科</a></td>
</tr>
<tr>
<td><code>Protocol</code></td>
<td>应用代理与传输协议</td>
<td><strong>6</strong></td>
<td><code>VLESS</code>、<code>Trojan</code>、<code>Shadowsocks</code>、<code>AnyTLS</code>、<code>VMess</code>、<code>Hysteria 2</code></td>
<td><a href="/network/protocols/">协议技术详解</a></td>
</tr>
<tr>
<td><code>Platform</code></td>
<td>客户端运行操作系统</td>
<td><strong>6</strong></td>
<td><code>Windows</code>、<code>macOS</code>、<code>Android</code>、<code>iOS/iPadOS</code>、<code>Linux</code>、<code>OpenWrt</code></td>
<td><a href="/clients/">按平台选型入口</a></td>
</tr>
<tr>
<td><code>Route</code></td>
<td>跨境传输线路架构</td>
<td><strong>4</strong></td>
<td><code>IEPL 专线</code>、<code>IPLC 专线</code>、<code>BGP 多线调度</code>、<code>中转线路</code></td>
<td><a href="/network/iepl-vs-iplc/">IEPL 与 IPLC 对比</a></td>
</tr>
<tr>
<td><code>Format</code></td>
<td>订阅配置序列化格式</td>
<td><strong>3</strong></td>
<td><code>Clash YAML 订阅</code>、<code>sing-box JSON</code>、<code>通用节点 URI</code></td>
<td><a href="/matrix/clients/">客户端与格式矩阵</a></td>
</tr>
<tr>
<td><code>Evidence</code></td>
<td>原始测速与解锁截图</td>
<td><strong>24</strong></td>
<td>2026-08-11 批次（16 图）、2026-08-19 光速云（5 图）、2026-07 待复核补充（3 图）</td>
<td><a href="/evidence/">M-Evidence 证据中心</a></td>
</tr>
<tr>
<td><code>AITool</code></td>
<td>通用与短剧 AI 工具</td>
<td><strong>71</strong></td>
<td>45 款通用 AI 工具档案与短剧生产链路关联工具节点</td>
<td><a href="/ai/">AI 工具库与短剧专题</a></td>
</tr>
<tr>
<td><code>Resource</code></td>
<td>免费网络与开发资源</td>
<td><strong>48</strong></td>
<td>48 份开源网络工具、SEO、开发与效率学习资源实体</td>
<td><a href="/resources/">免费资源中心</a></td>
</tr>
</tbody>
</table>
</div>

### 8 类有向关系边与 6 大资料源分布矩阵

在 <code>data/entity-relations.json</code> 中，每一条边都是带有方向性、来源锚点与限制约束的四元组拓展对象（<code>fromEntityId</code> → <code>relationType</code> → <code>toEntityId</code> ｜ <code>sourceId</code> ＋ <code>conditions</code> ＋ <code>limitations</code>）。全站 216 条关系边的分布与验证结构如下：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>关系类型（relationType）</th>
<th>边数量</th>
<th>起点 → 终点模式</th>
<th>主导来源（sourceId）</th>
<th>治理约束重点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>客户端运行于平台</strong></td>
<td><strong>54</strong></td>
<td><code>Client</code> → <code>Platform</code></td>
<td><code>src-clients-v20</code></td>
<td>区分桌面架构、移动商店地区与发行版包格式，不以宣传口径替代实际安装要求</td>
</tr>
<tr>
<td><strong>品牌提供套餐</strong></td>
<td><strong>49</strong></td>
<td><code>Brand</code> → <code>Plan</code></td>
<td><code>src-brands-v22</code>、<code>src-gsy-spec</code></td>
<td>严格隔离年付折算与月付扣费、一次性总额与月重置、定制档与普通档</td>
</tr>
<tr>
<td><strong>资料记载线路</strong></td>
<td><strong>33</strong></td>
<td><code>Brand</code> → <code>Route</code></td>
<td><code>src-brands-v22</code></td>
<td>来自服务商或用户资料，不构成物理层拓扑测绘；同名专线绝不共用电路</td>
</tr>
<tr>
<td><strong>资料记载协议</strong></td>
<td><strong>30</strong></td>
<td><code>Brand</code> → <code>Protocol</code></td>
<td><code>src-brands-v22</code>、<code>src-speedtest-20260811</code></td>
<td>源于品牌文档或测速图回显，不自动推导该品牌对所有第三方客户端开放订阅</td>
</tr>
<tr>
<td><strong>关联实测证据</strong></td>
<td><strong>24</strong></td>
<td><code>Brand</code> → <code>Evidence</code></td>
<td><code>src-speedtest-20260811</code> (16)、<code>src-gsy-shots-20260819</code> (5)、<code>src-unlisted-shots-202607</code> (3)</td>
<td>仅证明图内时间点与测试环境结果，禁止把单日快照外推成长期稳定性或全站排名</td>
</tr>
<tr>
<td><strong>客户端采用内核</strong></td>
<td><strong>17</strong></td>
<td><code>Client</code> → <code>Core</code></td>
<td><code>src-clients-v20</code></td>
<td>明确 GUI 与转发引擎分离关系；同一 GUI 随内核升级会产生协议支持代差</td>
</tr>
<tr>
<td><strong>内核支持协议</strong></td>
<td><strong>6</strong></td>
<td><code>Core</code> → <code>Protocol</code></td>
<td><code>src-clients-v20</code></td>
<td>仅代表软件引擎具备解析能力，需叠加传输参数与合法订阅格式方可执行</td>
</tr>
<tr>
<td><strong>资料支持订阅格式</strong></td>
<td><strong>3</strong></td>
<td><code>Brand</code> → <code>Format</code></td>
<td><code>src-brands-v22</code></td>
<td>明确标注限定条件（例如快狸 Clash YAML 仅限一次性套餐），未明示者保持未建边</td>
</tr>
</tbody>
</table>
</div>

从核验状态（<code>verificationStatus</code>）与资料来源（<code>sourceId</code>）交叉审计可见：全部 216 条关系边中，<strong>96 条</strong>为「可靠资料支持」、<strong>41 条</strong>为「实测截图支持」、<strong>36 条</strong>为「资料不足」、<strong>34 条</strong>为「有条件支持」、<strong>9 条</strong>为「历史资料」；来源侧分布为 <code>src-brands-v22</code>（91 条）、<code>src-clients-v20</code>（77 条）、<code>src-speedtest-20260811</code>（33 条）、<code>src-gsy-spec</code>（7 条）、<code>src-gsy-shots-20260819</code>（5 条）及 <code>src-unlisted-shots-202607</code>（3 条），在脚本 <code>scripts/verify-data.mjs</code> 中逐构建周期强制执行 0 孤立引用（0 broken refs）与 0 无源边（0 unsourced edges）校验。

## 二、M-Graph 五大反幻觉（Anti-Hallucination）图谱推理规则

无论是人类研究员阅读知识图谱，还是大语言模型（LLM）基于本图谱进行检索增强生成（RAG）问答，如果直接对图谱做简单的「两跳路径传递推理」，就会制造出严重的技术幻觉。因此，M-Graph 在架构设计之初即制定了以下五条不可逾越的推理红线：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>禁令编号</th>
<th>典型错误推理路径（禁止）</th>
<th>真实工程阻断点</th>
<th>M-Graph 图谱中的隔离实现方式</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>规则 1：协议≠订阅兼容</strong></td>
<td><code>品牌 A</code> → <code>VLESS</code> ← <code>内核 K</code> ← <code>客户端 C</code> ⇒ 推出「A 完美兼容 C」</td>
<td>协议名相同不等于订阅格式兼容；部分机场强制自研客户端，或仅一次性套餐开放 YAML（如快狸），且 Reality/AnyTLS 依赖特定传输参数</td>
<td>仅保留 <code>Brand→Protocol</code>、<code>Core→Protocol</code>、<code>Client→Core</code> 与极少数的 <code>Brand→Format</code> 有条件边，禁止合并生成「全量兼容」边</td>
</tr>
<tr>
<td><strong>规则 2：同标专线≠物理共享</strong></td>
<td><code>品牌 A</code> → <code>IEPL 专线</code> ← <code>品牌 B</code> ⇒ 推出「A 与 B 共用光缆，速度一样」</td>
<td>「盟」只是知识连接，不是商业设施联盟；各品牌独立采购国内入口、带宽配额、并发超售比与境外落地</td>
<td>在每一条 <code>资料记载线路</code> 边的 <code>conditions</code> 中强制写入「多个品牌同标 IEPL/IPLC 不代表共用物理线路」</td>
</tr>
<tr>
<td><strong>规则 3：定制套餐≠全品牌权益</strong></td>
<td><code>品牌</code> → <code>定制套餐(680元)</code> 含独享原生 IP ⇒ 推出「该品牌 99 元年付也独享 IP」</td>
<td>680 元定制档与 25 元/99 元/147 元常规档使用完全隔离的出口 IP 与带宽配额池</td>
<td>使用 <code>applicablePlanIds: ["guangsuyun-dingzhitaocan"]</code> 精确绑定套餐 ID，并在 <code>conditions</code> 注明「严禁外推至普通套餐」</td>
</tr>
<tr>
<td><strong>规则 4：未建边≠不支持（开放世界假设）</strong></td>
<td>图谱中未检索到 <code>品牌 X</code> → <code>Clash YAML</code> ⇒ 推出「X 不支持 Clash」</td>
<td>未建边可能只是原始文档未披露该字段（资料未明确说明），而非官方封禁或技术不支持</td>
<td>对于缺口资料采用 <code>资料不足</code> 状态或保留空白，配合 <a href="/matrix/">M-Matrix</a> 遵循「未知≠不支持」原则</td>
</tr>
<tr>
<td><strong>规则 5：单次快照≠长期排名</strong></td>
<td><code>品牌 A</code> → <code>2026-08-11 截图</code>（数字高于 B 的截图） ⇒ 推出「A 性能排名第一」</td>
<td>16 份截图分布于 00:21 至 22:46 不同时段，且混合了 MAI-TEST-BOT 与 miaosu 4.7.0 (A11-32) 两种测速环境</td>
<td>图谱只建 <code>Brand → Evidence</code> 关联，彻底删除任何 <code>rank</code> 或 <code>score</code> 边，并将 2026-07 截图标记 <code>待补充批次复核</code></td>
</tr>
</tbody>
</table>
</div>

## 三、交互式图谱与无 JavaScript 静态回退的协同阅读指南

在页面上方挂载的 <code>&lt;EntityGraph /&gt;</code> 组件提供了实时交互探索能力，同时针对桌面宽屏与移动端窄屏做了双模式适配，并确保在无 JS 环境下依然保有完整的机器可读表：

<ul>
  <li><strong>桌面端一阶邻域探索：</strong>在顶部搜索框输入品牌（如「光速云」「快狸」）、客户端（如「Clash Verge Rev」「Karing」）、内核（如「Mihomo」「sing-box」）或协议（如「VLESS」「AnyTLS」），点击候选标签即可将中心焦点切换至对应节点。点击任意连线或右侧关系列表项，右侧面板会立即高亮展示该条关系的 <code>relationId</code>、<code>verificationStatus</code>、<code>conditions</code>、<code>sourceId</code> 原始档案名与 <code>limitations</code> 边界声明。</li>
  <li><strong>移动端默认列表模式：</strong>针对 320px–768px 手机屏幕，组件默认优先展示可展开的「当前焦点关系清单」，避免小屏幕下 SVG 连线文字拥挤难辨，同时保留一键切换「交互式 SVG 图谱视图」的开关。</li>
  <li><strong>跨模块联动验证路线：</strong>当你在图谱中点击 <code>光速云</code> 的「打开档案页面」时，会跳转至 <a href="/brands/guangsuyun/">光速云旗舰深评页</a>；若点击「关联实测证据」指向的截图，可在 <a href="/evidence/">事实证据中心</a> 查看原始分辨率图像；若要对比多品牌结构化维度，可转入 <a href="/matrix/">跨品牌权益矩阵</a> 与 <a href="/compare/">品牌横向比较工具</a>。</li>
</ul>

## 四、M-Graph 五维检索与多跳核验实战手册

在实际选型或 AI 辅助决策过程中，单看一个孤立页面很难发现隐藏条件。借助 M-Graph 的多跳结构化关系，读者可以按以下四条典型核验路径完成跨实体交叉验证（所有路径均严格遵循上文反幻觉规则，不越界传递）：

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead>
<tr>
<th>核验场景</th>
<th>M-Graph 规范检索路径</th>
<th>重点拦截的隐藏边界条件</th>
<th>结论输出示例（严格受限口径）</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>1. 套餐真实计费核验</strong></td>
<td><code>Brand</code> → <code>品牌提供套餐</code> → <code>Plan</code>（检查 <code>conditions</code> 与 <code>applicablePlanIds</code>）</td>
<td>年付折算月价误写为按月付费；一次性总量误写为每月重置；定制独享 IP 外推至入门档</td>
<td>光速云轻量版（<code>rel-0012</code>）实付 99 元/年、每月 69GB；147 元套餐（<code>rel-0013</code>）为 247GB 一次性总量；680 元定制档（<code>rel-0011</code>）独享原生 IP 严禁外推</td>
</tr>
<tr>
<td><strong>2. 客户端与协议兼容核验</strong></td>
<td><code>Brand</code> → <code>资料支持订阅格式</code> → <code>Format</code> ∥ <code>Client</code> → <code>客户端采用内核</code> → <code>Core</code> → <code>内核支持协议</code></td>
<td>跳过 <code>Format</code> 与套餐权限直接从「双方都有 VLESS」推导兼容</td>
<td>快狸虽有 VLESS（<code>rel-0065</code>），但 Clash YAML（<code>rel-0066</code>）仅限一次性套餐；飞猫云虽有截图证据，但未建立 <code>Brand→Format</code> 通用订阅边</td>
</tr>
<tr>
<td><strong>3. 专线独立性审计</strong></td>
<td><code>Brand A</code> → <code>资料记载线路</code> → <code>IEPL 专线</code> ← <code>Brand B</code></td>
<td>把共同指向 <code>IEPL 专线</code> 节点误读为共享同一条物理海缆或具备相同晚高峰表现</td>
<td>全部 <code>rel-0016</code>/<code>rel-0034</code>/<code>rel-0037</code> 等专线边均独立绑定各自品牌档案，并强制标注「同标不代表共用物理线路」</td>
</tr>
<tr>
<td><strong>4. 实测证据可信域界定</strong></td>
<td><code>Brand</code> → <code>关联实测证据</code> → <code>Evidence</code>（核查 <code>sourceId</code> 与工具环境）</td>
<td>把不同时段、不同线程数或历史补充批次截图混为一谈制造伪排名</td>
<td>2026-08-11（<code>MAI-TEST-BOT</code> vs <code>miaosu A11-32</code>）、2026-08-19（<code>电信/移动/联通 6线程</code> vs <code>珠海联通单线程</code>）及 2026-07 补充截图严格隔离</td>
</tr>
</tbody>
</table>
</div>

### 五大核验状态与六大来源分布细则

为便于技术人员与搜索评估系统快速理解 M-Graph 中 216 条关系边的可信度构成，下表完整披露当前全部有源边在五个核验等级与六个来源档案上的分布：

<ul>
  <li><strong>可靠资料支持（96 条）：</strong>涵盖 28 款客户端与三大内核的官方架构关联、光速云七档核心套餐规格、以及多品牌官方档案明确记载的基础协议声明。</li>
  <li><strong>实测截图支持（41 条）：</strong>直接由 2026-08-11（16 张）、2026-08-19（5 张）与 2026-07（3 张）共计 24 份原始图像佐证，涵盖「关联实测证据」及截图中实际回显的协议类型。</li>
  <li><strong>资料不足（36 条）：</strong>集中分布于部分品牌暂缺完整独立价格审计页的套餐记录，提醒读者在当前阶段需以购买页实时价格为准，不把空白当负面评分。</li>
  <li><strong>有条件支持（34 条）：</strong>集中于「资料记载线路（IEPL/IPLC/BGP）」「资料支持订阅格式」与光速云 680 元定制套餐等具备明确前置条件或物理独立性约束的关系边。</li>
  <li><strong>历史资料（9 条）：</strong>归档于已明确标注为历史快照的品牌档案，严禁混入现行可用性宣传。</li>
</ul>

## 五、核心静态实体关系清单（无 JavaScript 环境完整可读）

下表完整输出 <code>data/entity-relations.json</code> 前 80 条核心骨架关系（<code>rel-0001</code> 至 <code>rel-0080</code>），覆盖三大内核协议支持、光速云七档套餐与 2026-08-11/2026-08-19 实测证据、以及暮光加速、飞猫云、微风网络、大佬云、星岛梦、极连云、速界、隐形人、U1S1、唯兔云、光年梯、快狸、二猫云、Roxi、小明 Cloud 与无忧链接的核心图谱边；其余 136 条关系（主要为 28 款客户端的 <code>客户端采用内核</code>、<code>客户端运行于平台</code> 与其余品牌证据边）均可在上方交互式图谱中实时检索并导出查看。

<div class="mosaic-table-scroll">
<table class="mosaic-table">
<thead><tr><th>关系 ID</th><th>起点实体</th><th>关系类型</th><th>终点实体</th><th>核验状态</th><th>适用条件与限制</th></tr></thead>
<tbody>
<tr><td><code>rel-0001</code></td><td>Mihomo (Clash.Meta)</td><td>内核支持协议</td><td>VLESS</td><td>可靠资料支持</td><td>通用软件能力，不代表所有机场订阅直接兼容</td></tr>
<tr><td><code>rel-0002</code></td><td>Mihomo (Clash.Meta)</td><td>内核支持协议</td><td>Trojan</td><td>可靠资料支持</td><td>需匹配有效 YAML 订阅模板</td></tr>
<tr><td><code>rel-0003</code></td><td>Mihomo (Clash.Meta)</td><td>内核支持协议</td><td>Shadowsocks</td><td>可靠资料支持</td><td>主流加密方式依赖对应内核版本</td></tr>
<tr><td><code>rel-0004</code></td><td>Xray-core</td><td>内核支持协议</td><td>VLESS</td><td>可靠资料支持</td><td>主流 VLESS / Reality 原生内核</td></tr>
<tr><td><code>rel-0005</code></td><td>sing-box</td><td>内核支持协议</td><td>VLESS</td><td>可靠资料支持</td><td>需匹配 sing-box JSON 或通用转换格式</td></tr>
<tr><td><code>rel-0006</code></td><td>sing-box</td><td>内核支持协议</td><td>Hysteria 2</td><td>可靠资料支持</td><td>支持 Hysteria 2 传输</td></tr>
<tr><td><code>rel-0007</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·极速版</td><td>可靠资料支持</td><td>新人优惠码 AMM 适用范围以实际购买页面为准</td></tr>
<tr><td><code>rel-0008</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·流光版</td><td>可靠资料支持</td><td>属于完整七档月付梯队，首页精简区未展开</td></tr>
<tr><td><code>rel-0009</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·量子版</td><td>可靠资料支持</td><td>面向高月度流量需求，首页固定代表套餐第 2 档</td></tr>
<tr><td><code>rel-0010</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·无界版</td><td>可靠资料支持</td><td>900GB/月大流量月付档，仅在品牌完整页展示</td></tr>
<tr><td><code>rel-0011</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·定制套餐</td><td>有条件支持</td><td>独享原生 IP 与独立带宽仅限该定制档位，严禁外推至普通套餐</td></tr>
<tr><td><code>rel-0012</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·轻量版</td><td>可靠资料支持</td><td>实际一次性支付 99 元/年，8.25 元/月仅为折算口径，非按月扣费</td></tr>
<tr><td><code>rel-0013</code></td><td>光速云</td><td>品牌提供套餐</td><td>光速云·致敬斯诺克147永久套餐</td><td>可靠资料支持</td><td>247GB 为一次性总流量池，不是每月重置，也不等于无限流量或永久运营担保</td></tr>
<tr><td><code>rel-0014</code></td><td>光速云</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0015</code></td><td>光速云</td><td>资料记载协议</td><td>AnyTLS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0016</code></td><td>光速云</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0017</code></td><td>光速云</td><td>资料记载线路</td><td>IPLC 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0018</code></td><td>光速云</td><td>资料支持订阅格式</td><td>Clash YAML 订阅</td><td>有条件支持</td><td>需核对具体在售套餐权限</td></tr>
<tr><td><code>rel-0019</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0020</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-长沙电信@2Gbps, 线程=6)</td></tr>
<tr><td><code>rel-0021</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (697) / 喵速 SC-2.3.1 (A-广西移动@2Gbps, 线程=6)</td></tr>
<tr><td><code>rel-0022</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (697) / 喵速 SC-2.3.1 (河北联通@2Gbps, 线程=6)</td></tr>
<tr><td><code>rel-0023</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)</td></tr>
<tr><td><code>rel-0024</code></td><td>光速云</td><td>关联实测证据</td><td>光速云 2026-08-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)</td></tr>
<tr><td><code>rel-0025</code></td><td>暮光加速</td><td>品牌提供套餐</td><td>暮光加速·【暮光·基础版】</td><td>资料不足</td><td>【暮光·基础版】 | 月付 | ¥20 | 120GB | 每月</td></tr>
<tr><td><code>rel-0026</code></td><td>暮光加速</td><td>品牌提供套餐</td><td>暮光加速·【暮光·标准版】</td><td>资料不足</td><td>【暮光·标准版】 | 月付 | ¥40 | 240GB | 每月</td></tr>
<tr><td><code>rel-0027</code></td><td>暮光加速</td><td>资料记载线路</td><td>BGP 多线调度</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0028</code></td><td>飞猫云</td><td>品牌提供套餐</td><td>飞猫云·飞猫·星耀版</td><td>资料不足</td><td>飞猫·星耀版 | 月付 | ¥25 | 150GB | 每月</td></tr>
<tr><td><code>rel-0029</code></td><td>飞猫云</td><td>品牌提供套餐</td><td>飞猫云·飞猫·星环版</td><td>资料不足</td><td>飞猫·星环版 | 月付 | ¥45 | 300GB | 每月</td></tr>
<tr><td><code>rel-0030</code></td><td>飞猫云</td><td>关联实测证据</td><td>飞猫云 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0031</code></td><td>微风网络</td><td>品牌提供套餐</td><td>微风网络·乘风 (Riding)</td><td>资料不足</td><td>乘风 (Riding) | 月付 | ¥27 | 200GB | 每月</td></tr>
<tr><td><code>rel-0032</code></td><td>微风网络</td><td>品牌提供套餐</td><td>微风网络·破风 (Breaking)</td><td>资料不足</td><td>破风 (Breaking) | 月付 | ¥57 | 500GB | 每月</td></tr>
<tr><td><code>rel-0033</code></td><td>微风网络</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0034</code></td><td>微风网络</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0035</code></td><td>微风网络</td><td>关联实测证据</td><td>微风网络 2026-07-19 实测截图</td><td>实测截图支持</td><td>主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)</td></tr>
<tr><td><code>rel-0036</code></td><td>大佬云</td><td>资料记载协议</td><td>VLESS</td><td>可靠资料支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0037</code></td><td>大佬云</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0038</code></td><td>星岛梦</td><td>品牌提供套餐</td><td>星岛梦·星岛梦·超量150G</td><td>资料不足</td><td>星岛梦·超量150G | 月付 | ¥25 | 150GB | 每月</td></tr>
<tr><td><code>rel-0039</code></td><td>星岛梦</td><td>品牌提供套餐</td><td>星岛梦·星岛梦·进阶300G</td><td>资料不足</td><td>星岛梦·进阶300G | 月付 | ¥50 | 300GB | 每月</td></tr>
<tr><td><code>rel-0040</code></td><td>星岛梦</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0041</code></td><td>星岛梦</td><td>关联实测证据</td><td>星岛梦 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0042</code></td><td>极连云</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0043</code></td><td>极连云</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0044</code></td><td>极连云</td><td>关联实测证据</td><td>极连云 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0045</code></td><td>速界</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0046</code></td><td>速界</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0047</code></td><td>速界</td><td>关联实测证据</td><td>速界 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0048</code></td><td>隐形人</td><td>品牌提供套餐</td><td>隐形人·隐形人 白银纪元</td><td>资料不足</td><td>隐形人 白银纪元 | 月付 | ¥24 | 144GB | 每月</td></tr>
<tr><td><code>rel-0049</code></td><td>隐形人</td><td>品牌提供套餐</td><td>隐形人·隐形人 黄金序列</td><td>资料不足</td><td>隐形人 黄金序列 | 月付 | ¥48 | 360GB | 每月</td></tr>
<tr><td><code>rel-0050</code></td><td>隐形人</td><td>资料记载线路</td><td>IPLC 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0051</code></td><td>U1S1</td><td>品牌提供套餐</td><td>U1S1·u1s1·普通人真够了包</td><td>资料不足</td><td>u1s1·普通人真够了包 | 月付 | ¥20 | 120GB | 每月</td></tr>
<tr><td><code>rel-0052</code></td><td>U1S1</td><td>品牌提供套餐</td><td>U1S1·u1s1·你以为用不到包</td><td>资料不足</td><td>u1s1·你以为用不到包 | 月付 | ¥40 | 300GB | 每月</td></tr>
<tr><td><code>rel-0053</code></td><td>U1S1</td><td>资料记载线路</td><td>IPLC 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0054</code></td><td>U1S1</td><td>关联实测证据</td><td>U1S1 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0055</code></td><td>唯兔云</td><td>品牌提供套餐</td><td>唯兔云·唯兔云·节假日限时开启（14.9元）</td><td>资料不足</td><td>唯兔云·节假日限时开启（14.9元） | 月付 | ¥14.9 | 100GB | 每月</td></tr>
<tr><td><code>rel-0056</code></td><td>唯兔云</td><td>品牌提供套餐</td><td>唯兔云·唯兔云·普通版</td><td>资料不足</td><td>唯兔云·普通版 | 月付 | ¥19.90 | 150GB | 每月</td></tr>
<tr><td><code>rel-0057</code></td><td>唯兔云</td><td>资料记载协议</td><td>Trojan</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0058</code></td><td>唯兔云</td><td>资料记载线路</td><td>IPLC 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0059</code></td><td>唯兔云</td><td>关联实测证据</td><td>唯兔云 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0060</code></td><td>光年梯</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0061</code></td><td>光年梯</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0062</code></td><td>光年梯</td><td>关联实测证据</td><td>光年梯 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0063</code></td><td>快狸</td><td>品牌提供套餐</td><td>快狸·月付50GB档</td><td>资料不足</td><td>月付50GB档 | 月付 | ¥15 | 50GB | 每月</td></tr>
<tr><td><code>rel-0064</code></td><td>快狸</td><td>品牌提供套餐</td><td>快狸·月付100GB档</td><td>资料不足</td><td>月付100GB档 | 月付 | ¥22 | 100GB | 每月</td></tr>
<tr><td><code>rel-0065</code></td><td>快狸</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0066</code></td><td>快狸</td><td>资料支持订阅格式</td><td>Clash YAML 订阅</td><td>有条件支持</td><td>快狸第三方订阅仅限一次性套餐</td></tr>
<tr><td><code>rel-0067</code></td><td>快狸</td><td>关联实测证据</td><td>快狸 2026-08-11 实测截图</td><td>实测截图支持</td><td>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</td></tr>
<tr><td><code>rel-0068</code></td><td>二猫云</td><td>品牌提供套餐</td><td>二猫云·二猫云·白猫套餐</td><td>资料不足</td><td>二猫云·白猫套餐 | 月付 | ¥20 | 130GB | 每月</td></tr>
<tr><td><code>rel-0069</code></td><td>二猫云</td><td>品牌提供套餐</td><td>二猫云·二猫云·橘猫畅玩版</td><td>资料不足</td><td>二猫云·橘猫畅玩版 | 月付 | ¥40 | 230GB | 每月</td></tr>
<tr><td><code>rel-0070</code></td><td>二猫云</td><td>资料记载协议</td><td>VLESS</td><td>实测截图支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0071</code></td><td>二猫云</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0072</code></td><td>二猫云</td><td>关联实测证据</td><td>二猫云 2026-08-11 实测截图</td><td>实测截图支持</td><td>MAI-TEST-BOT 2.0.0-dev</td></tr>
<tr><td><code>rel-0073</code></td><td>Roxi</td><td>品牌提供套餐</td><td>Roxi·VIP 月付</td><td>资料不足</td><td>VIP 月付 | 月付 | ¥18.75 | 300GB | 30天</td></tr>
<tr><td><code>rel-0074</code></td><td>Roxi</td><td>品牌提供套餐</td><td>Roxi·VIP 季付</td><td>资料不足</td><td>VIP 季付 | 季付 | ¥51 | 300GB/月 | 90天</td></tr>
<tr><td><code>rel-0075</code></td><td>Roxi</td><td>资料记载线路</td><td>IEPL 专线</td><td>有条件支持</td><td>来自服务商或用户提供资料口径，多个品牌同标 IEPL/IPLC 不代表共用物理线路</td></tr>
<tr><td><code>rel-0076</code></td><td>小明 Cloud</td><td>品牌提供套餐</td><td>小明 Cloud·月付-600G</td><td>资料不足</td><td>月付-600G | 月付 | ¥5 | 600GB | 每月</td></tr>
<tr><td><code>rel-0077</code></td><td>小明 Cloud</td><td>品牌提供套餐</td><td>小明 Cloud·月付-1500G</td><td>资料不足</td><td>月付-1500G | 月付 | ¥7.9 | 1500GB | 每月</td></tr>
<tr><td><code>rel-0078</code></td><td>小明 Cloud</td><td>资料记载协议</td><td>VLESS</td><td>可靠资料支持</td><td>源自品牌档案或实测截图显示，不等于自动兼容全部该协议客户端</td></tr>
<tr><td><code>rel-0079</code></td><td>小明 Cloud</td><td>资料支持订阅格式</td><td>Clash YAML 订阅</td><td>有条件支持</td><td>需核对具体在售套餐权限</td></tr>
<tr><td><code>rel-0080</code></td><td>无忧链接</td><td>品牌提供套餐</td><td>无忧链接·舒心链接</td><td>资料不足</td><td>舒心链接 | 月付 | ¥19 | 100GB | 每月</td></tr>
</tbody>
</table>
</div>

## 常见问题与深度核验（AEO）

### M-Graph 知识图谱包含多少个实体与多少条关系边，是否允许无来源的关联连线？

当前版本的 M-Graph 严格基于 data/entities.json 中的 276 个去重实体与 data/entity-relations.json 中的 216 条有向有源关系边构建。每一条关系都强制绑定唯一的 sourceId、适用条件、核验状态与边界限制字段；任何缺乏原始档案或实测截图支撑的猜想关系均严禁写入图谱。

### 机场盟（M-Graph）中的「盟」代表收录的 34 家机场属于商业联盟或共用基础设施吗？

绝对不是。「盟」在本站仅指结构化的网络知识连接（Knowledge Graph），用来把品牌、套餐、协议、客户端、内核与原始证据放置在同一个可追溯坐标系中。各收录品牌均为独立运营主体，彼此间不存在商业联盟关系，更不代表共用同一条物理专线或机房。

### 为什么图谱中既有「光速云 → 资料记载协议 → VLESS」，又有「Mihomo → 内核支持协议 → VLESS」，却不自动连出「光速云兼容全部 Mihomo 客户端」？

这是 M-Graph 的第一条反幻觉推理禁令。协议名称一致只是必要条件而非充分条件：客户端能否成功导入节点，还取决于传输层参数（如 Reality/AnyTLS/WS）、订阅序列化格式（Clash YAML / sing-box JSON / URI）以及套餐权限是否开放第三方订阅（例如快狸的第三方订阅仅限一次性套餐）。因此，图谱拒绝无条件传递闭合。

### 如何理解关系边上的五种核验状态：可靠资料支持、实测截图支持、有条件支持、资料不足与历史资料？

「可靠资料支持」指由完整品牌档案或客户端官方文档核对确认（96 条）；「实测截图支持」指存在对应批次测速或解锁截图直接佐证（41 条）；「有条件支持」指仅在特定套餐、订阅或口径前提下成立（34 条）；「资料不足」指原始价格或条件待核实（36 条）；「历史资料」指归档于过去时间段的旧快照（9 条）。

### 光速云的 680 元定制套餐独享原生 IP 为什么在图谱中标注「有条件支持」并强调严禁外推？

在 rel-0011 边中，applicablePlanIds 明确限定为 guangsuyun-dingzhitaocan（680 元/月定制套餐）。普通用户购买的 25 元/月极速版、99 元/年轻量版或 147 元一次性套餐属于共享节点池，若通过图谱把定制档位属性外推到整个品牌节点，就会产生严重选购误导。

### 为什么 M-Graph 里没有任何「性能排名」或「推荐指数第一」的关系边？

因为本站归档的 2026-08-11（16 家品牌分布于 00:21 至 22:46）与 2026-08-19、2026-07 截图均属于非同步单日快照，测试时间、运营商和线程数并不一致。在科学方法论下，非对照实验不能生成横向名次边，图谱仅以「关联实测证据」指向原始截图。

### 当某家机场的「资料记载线路」显示「资料不足」或未建边时，是否说明它一定是低质量公网直连？

不是。在 M-Graph 的开放世界假设（Open-World Assumption）下，缺失关系边仅表示当前原始文档尚未披露或未经核实（例如 5 家品牌在矩阵中线路字段待核实），绝对不能把「未知」逻辑等价为「不支持」或「低端直连」。

### 在禁用 JavaScript 的搜索引擎爬虫或纯文本终端环境下，能否完整读取 M-Graph 的核心关系数据？

可以。本页在交互式 SVG 画布组件之外，同时输出了由结构化数据源生成的静态 HTML 核心实体关系清单、11 类实体分布表、8 类关系分布表与来源追溯表，确保无 JavaScript 环境下依然具备完整的三元组可读性与可引用性。

### 图谱中的「待补充批次复核」证据边（例如微风网络、无忧链接的 2026-07 截图）是如何处理的？

虽然 2026-07 的 3 张补充截图未进入 2026-08-11 主清单 manifest，但图谱遵循事实留档原则，通过 src-unlisted-shots-202607 来源将其纳入关联实测证据并标注待补充批次复核，完整保留其中的 0.00B、KB 低速与 YouTube 送中样本。

### 开发者或研究人员在引用 M-Graph 三元组结论时，必须同时附带哪些字段才算合规？

任何基于 M-Graph 的二次引用均应同步保留起点实体、关系类型、终点实体、核验状态（verificationStatus）、适用条件（conditions）及边界限制（limitations）六个字段；剥离适用条件与限制只摘录两点连线会导致事实失真。
