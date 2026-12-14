export interface NavChild {
  text: string;
  link: string;
}

export interface NavGroup {
  text: string;
  link: string;
  items: NavChild[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    text: '机场推荐',
    link: '/recommend/',
    items: [
      { text: '综合机场推荐', link: '/recommend/' },
      { text: '分类排行榜', link: '/ranking/' },
      { text: '套餐价格库', link: '/pricing/' },
      { text: '优惠与注册入口', link: '/offers/' }
    ]
  },
  {
    text: '品牌联盟库',
    link: '/brands/',
    items: [
      { text: '全部 34 家品牌档案', link: '/brands/' },
      { text: '光速云旗舰深评', link: '/brands/guangsuyun/' },
      { text: '品牌横向比较', link: '/compare/' }
    ]
  },
  {
    text: '权益矩阵',
    link: '/matrix/',
    items: [
      { text: '跨品牌权益总矩阵', link: '/matrix/' },
      { text: '套餐周期与重置规则', link: '/matrix/plans/' },
      { text: '设备与在线条件', link: '/matrix/devices/' },
      { text: '客户端与格式兼容', link: '/matrix/clients/' },
      { text: '线路与协议资料', link: '/matrix/routes/' }
    ]
  },
  {
    text: '方案研究',
    link: '/portfolio/',
    items: [
      { text: '套餐组合与预算台', link: '/portfolio/' },
      { text: '年度消费预算研究', link: '/portfolio/annual-budget/' },
      { text: '一次性流量成本研究', link: '/portfolio/one-time/' },
      { text: '历史价格档案', link: '/pricing/history/' }
    ]
  },
  {
    text: '客户端中心',
    link: '/clients/',
    items: [
      { text: '28 份客户端总览', link: '/clients/' },
      { text: 'Windows 客户端', link: '/clients/windows/' },
      { text: 'macOS 客户端', link: '/clients/macos/' },
      { text: 'Android 客户端', link: '/clients/android/' },
      { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
      { text: 'Linux 客户端', link: '/clients/linux/' },
      { text: 'OpenWrt 软路由', link: '/clients/openwrt/' }
    ]
  },
  {
    text: '技术与图谱',
    link: '/network/',
    items: [
      { text: '网络技术百科', link: '/network/' },
      { text: '实体关系知识图谱', link: '/graph/' },
      { text: 'IEPL 与 IPLC 对比', link: '/network/iepl-vs-iplc/' },
      { text: '协议技术详解', link: '/network/protocols/' },
      { text: '原生IP与独享IP', link: '/network/native-vs-dedicated-ip/' },
      { text: '事实证据中心', link: '/evidence/' },
      { text: '性能研究面板', link: '/benchmark/' }
    ]
  },
  {
    text: '教程与风险',
    link: '/guides/',
    items: [
      { text: '新手订阅与配置指南', link: '/guides/' },
      { text: '多场景网络条件', link: '/scenarios/' },
      { text: '网络故障诊断', link: '/diagnostics/' },
      { text: '风险情报与避坑', link: '/intel/' }
    ]
  },
  {
    text: 'AI与资源',
    link: '/ai/',
    items: [
      { text: '45 款通用 AI 工具库', link: '/ai/' },
      { text: 'AI 短剧与漫剧专题', link: '/ai/short-drama/' },
      { text: '短剧 9 步制作流', link: '/ai/short-drama/workflow/' },
      { text: '短剧成本计算器', link: '/ai/short-drama/cost/' },
      { text: '版权与合规清单', link: '/ai/short-drama/rights/' },
      { text: '48 份免费资源中心', link: '/resources/' }
    ]
  }
];

export const FOOTER_TRUST_LINKS: NavChild[] = [
  { text: '研究方法', link: '/methodology/' },
  { text: '事实证据中心', link: '/evidence/' },
  { text: '编辑原则', link: '/editorial-policy/' },
  { text: '商业推广说明', link: '/disclosure/' },
  { text: '内容纠错', link: '/corrections/' },
  { text: '联系方式', link: '/contact/' }
];

export const FOOTER_BOTTOM_SEVEN: NavChild[] = [
  { text: '关于我们', link: '/about/' },
  { text: '隐私政策', link: '/privacy/' },
  { text: '服务条款', link: '/terms/' },
  { text: '免责声明', link: '/disclaimer/' },
  { text: '内容纠错', link: '/corrections/' },
  { text: '更新记录', link: '/changelog/' },
  { text: 'Sitemap', link: '/sitemap/' }
];
