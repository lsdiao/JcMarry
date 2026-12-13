/* ============================================================
   演示数据（门店：苏州园区红星美凯龙精品馆）
   价格、积分、订单均为演示值
   ============================================================ */
window.DATA = {
  unread: 3,

  store: {
    name: 'Sealy丝涟床垫(苏州园区红星美凯龙精品馆)',
    short: '苏州园区红星美凯龙精品馆',
    addr: '苏州工业园区扬清路 1 号 红星美凯龙 F3',
    tel: '15195692022',
    hours: '10:00 - 20:00',
    lat: 31.3157, lng: 120.7235,
    scenes: ['入口处大门', '大门', '展厅 1', '展厅 2']
  },

  brand: { name: '丝涟', tagline: 'SEALY', slogan: '百年承托 · 一夜好眠' },

  advisor: {
    name: '高政',
    initial: '高',
    title: '睡眠顾问',
    phone: '15195692022',
    store: '苏州园区红星美凯龙精品馆',
    qr: true
  },

  member: {
    name: '李女士',
    initial: '李',
    phone: '138****6688',
    cardNo: 'SL 8800 2026',
    points: 3860,
    level: '金卡会员',
    levelKey: 'gold',
    openid: 'oX7fL5aBcDeFgHiJkLmNoPqRsTu',
    joined: '2026-03-18',
    bind: true,
    birthday: '1988-06-12'
  },

  quick: [
    { key: 'box', label: '全部产品', target: 'm-plist' },
    { key: 'cal', label: '预约到店', target: 'm-asbook' },
    { key: 'gift', label: '积分兑换', target: 'm-points' },
    { key: 'store', label: '门店导航', target: 'm-store' }
  ],

  promos: [
    { title: '到店试睡 · 送寝具深度清洁', sub: '本月到店体验任意床垫，赠深度除螨清洁一次', quotaText: '限前 30 名', wide: true, img: 'assets/sealy/case1.jpg' },
    { title: '金卡专享 8.8 折', sub: '全场床垫与床架，会员日叠加使用', quotaText: '每月 18 日', img: '' },
    { title: '以旧换新 · 最高抵 3000', sub: '旧床垫不限品牌，上门回收', quotaText: '长期有效', img: 'assets/sealy/case2.jpg' }
  ],

  cases: [
    { title: '园区湖东 · 主卧整案', sub: '珞容 + 电动床底', img: 'assets/sealy/case1.jpg', loc: '苏州工业园区 · 湖东' },
    { title: '姑苏区 · 次卧改造', sub: '帝珏 + 实木床架', img: 'assets/sealy/case2.jpg', loc: '苏州市姑苏区' },
    { title: '吴中区 · 亲子房', sub: '卓云 + 护脊薄垫', img: 'assets/sealy/case3.jpg', loc: '苏州市吴中区' }
  ],

  orders: [
    { no: 'SL20261208001', date: '2026-12-08 15:22', status: '待安装', tone: 'warn', title: '珞容 · 1.8m × 2.0m', amount: 23800, qty: 1, img: 'assets/products/p01.jpg', store: '苏州园区红星美凯龙精品馆' },
    { no: 'SL20261210002', date: '2026-12-10 11:04', status: '待发货', tone: 'warn', title: '护腰枕 × 2', amount: 798, qty: 2, img: 'assets/products/p12.jpg', store: '苏州园区红星美凯龙精品馆' },
    { no: 'SL20261120007', date: '2026-11-20 16:40', status: '已完成', tone: 'ok', title: '帝珏 · 1.5m × 2.0m', amount: 19800, qty: 1, img: 'assets/products/p02.jpg', store: '苏州园区红星美凯龙精品馆' }
  ],

  appointments: [
    { id: 'AP1', type: '到店试睡', date: '2026-12-15', time: '14:00 - 15:00', people: 2, status: '待到店', store: '苏州园区红星美凯龙精品馆', item: '珞容 / 帝珏 对比试睡' },
    { id: 'AP2', type: '配送安装', date: '2026-12-18', time: '10:30 - 12:00', people: 1, status: '待上门', store: '苏州园区红星美凯龙精品馆', item: '珞容 1.8m × 2.0m' }
  ],

  pointsLogs: [
    { t: '2026-12-10 11:04', title: '购买护腰枕 × 2', delta: 80, type: '购物积分' },
    { t: '2026-12-08 15:22', title: '购买珞容床垫', delta: 2380, type: '购物积分' },
    { t: '2026-12-01 09:00', title: '生日月双倍积分', delta: 500, type: '活动奖励' },
    { t: '2026-11-28 14:12', title: '兑换 护颈记忆枕', delta: -800, type: '积分兑换' },
    { t: '2026-11-20 16:40', title: '购买帝珏床垫', delta: 1980, type: '购物积分' },
    { t: '2026-11-02 10:05', title: '邀请好友注册', delta: 200, type: '分享有礼' }
  ],

  gifts: [
    { id: 'g1', name: '护颈记忆枕', pts: 800, stock: 24, img: 'assets/products/p12.jpg' },
    { id: 'g2', name: '丝涟抱枕毯', pts: 1200, stock: 12, img: 'assets/products/p10.jpg' },
    { id: 'g3', name: '旅行眼罩 + 颈枕', pts: 600, stock: 26, img: 'assets/products/p11.jpg' },
    { id: 'g4', name: '寝具深度除螨服务', pts: 2600, stock: 6, img: 'assets/sealy/case2.jpg' }
  ],

  coupons: [
    { id: 'c1', title: '床垫满减券', amount: 1000, min: 10000, exp: '2026-12-31', used: false },
    { id: 'c2', title: '寝具配件券', amount: 100, min: 500, exp: '2026-12-31', used: false },
    { id: 'c3', title: '新人首单券', amount: 300, min: 2000, exp: '2026-10-01', used: true }
  ],

  messages: [
    { id: 'm1', type: '订单', title: '安装师傅已接单', body: '您的珞容床垫已派给安装师傅，预计 12-18 上午上门。', t: '12-11 09:20', unread: true },
    { id: 'm2', type: '活动', title: '到店试睡礼遇已到账', body: '本月到店可享寝具深度清洁一次，记得提前预约。', t: '12-09 18:02', unread: true },
    { id: 'm3', type: '积分', title: '积分到账 +2,380', body: '购买珞容床垫的积分已入账，当前可用 3,860 分。', t: '12-08 15:24', unread: true },
    { id: 'm4', type: '系统', title: '会员资料已完善', body: '感谢完善资料，售后与积分服务已可正常使用。', t: '11-29 10:11', unread: false }
  ],

  favs: ['p01', 'p05', 'p12'],

  /* ---------- 员工端：顾问 ---------- */
  clients: [
    { id: 'k1', name: '李女士', phone: '138****6688', level: '金卡', last: '12-08 成交 ¥23,800', stage: '已成交', owner: '高政', tags: ['珞容', '待安装'], today: false },
    { id: 'k2', name: '周先生', phone: '139****2210', level: '银卡', last: '12-11 到店试睡', stage: '试睡中', owner: '高政', tags: ['帝珏', '对比中'], today: true },
    { id: 'k3', name: '吴女士', phone: '137****8891', level: '普通', last: '12-12 微信咨询', stage: '跟进中', owner: '高政', tags: ['卓云'], today: true },
    { id: 'k4', name: '徐先生', phone: '186****3345', level: '金卡', last: '11-28 售后回访', stage: '已成交', owner: '高政', tags: ['复购意向'], today: false },
    { id: 'k5', name: '陈女士', phone: '135****6677', level: '银卡', last: '12-10 预约上门量尺', stage: '预约中', owner: '高政', tags: ['主卧整案'], today: true },
    { id: 'k6', name: '孙先生', phone: '158****9902', level: '普通', last: '12-05 进店未成交', stage: '跟进中', owner: '高政', tags: ['价格敏感'], today: false },
    { id: 'k7', name: '钱女士', phone: '182****4411', level: '普通', last: '12-12 朋友推荐', stage: '新客', owner: '高政', tags: ['转介绍'], today: true },
    { id: 'k8', name: '郑先生', phone: '133****7788', level: '银卡', last: '12-02 购买护腰枕', stage: '已成交', owner: '高政', tags: ['配件'], today: false }
  ],

  todos: [
    { id: 't1', title: '李女士 · 珞容床垫待安装', sub: '12-18 上午上门，需提前一天确认', due: '今天 18:00', overdue: false, kind: '订单' },
    { id: 't2', title: '周先生 · 试睡后 3 天未跟进', sub: '帝珏 1.8m 对比，客户在犹豫价格', due: '已超时 2 天', overdue: true, kind: '跟进' },
    { id: 't3', title: '陈女士 · 上门量尺', sub: '12-13 14:00 主卧整案', due: '今天 14:00', overdue: false, kind: '预约' },
    { id: 't4', title: '吴女士 · 生日关怀', sub: '明天生日，发关怀话术 + 200 积分券', due: '明天', overdue: false, kind: '关怀' },
    { id: 't5', title: '徐先生 · 售后回访', sub: '床垫使用 1 个月，询问软硬度反馈', due: '已超时 1 天', overdue: true, kind: '售后' }
  ],

  tickets: [
    { id: 'tk1', no: 'AS20261205003', client: '徐先生', type: '软硬度调整', status: '待上门', assignee: '王师傅', date: '12-05', addr: '姑苏区平江路' },
    { id: 'tk2', no: 'AS20261209001', client: '李女士', type: '床架异响', status: '处理中', assignee: '高政', date: '12-09', addr: '工业园区湖东' },
    { id: 'tk3', no: 'AS20261128002', client: '郑先生', type: '配件补发', status: '已完成', assignee: '王师傅', date: '11-28', addr: '吴中区' }
  ],

  /* ---------- 后台 ---------- */
  board: {
    today: { members: 12, orders: 5, amount: 86400, newClients: 8 },
    month: { members: 186, orders: 63, amount: 1286500, rate: 0.34 },
    trend: [32, 41, 38, 52, 47, 63, 58, 71, 66, 82, 74, 91],
    top: [
      { name: '珞容', qty: 9, amount: 214200 },
      { name: '帝珏', qty: 7, amount: 138600 },
      { name: '卓云灵动', qty: 6, amount: 94800 }
    ]
  },

  adminMembers: [
    { name: '李女士', phone: '138****6688', level: '金卡', points: 3860, orders: 3, joined: '2026-03-18', advisor: '高政' },
    { name: '周先生', phone: '139****2210', level: '银卡', points: 1240, orders: 1, joined: '2026-06-02', advisor: '高政' },
    { name: '徐先生', phone: '186****3345', level: '金卡', points: 5210, orders: 4, joined: '2025-11-09', advisor: '高政' },
    { name: '陈女士', phone: '135****6677', level: '银卡', points: 860, orders: 2, joined: '2026-08-14', advisor: '陆敏' },
    { name: '郑先生', phone: '133****7788', level: '银卡', points: 340, orders: 1, joined: '2026-09-21', advisor: '陆敏' }
  ],

  adminSales: [
    { name: '高政', phone: '15195692022', role: '睡眠顾问', clients: 32, orders: 18, amount: 386000, status: '在职' },
    { name: '陆敏', phone: '138****5521', role: '睡眠顾问', clients: 26, orders: 11, amount: 214000, status: '在职' },
    { name: '王强', phone: '139****8842', role: '安装员', clients: 0, orders: 0, amount: 0, status: '在职' }
  ],

  approvals: [
    { id: 'ap1', type: '积分调整', who: '高政', target: '李女士', detail: '+500 分（活动补发）', t: '12-12 10:22', status: '待审' },
    { id: 'ap2', type: '退款申请', who: '高政', target: 'SL20261210002', detail: '退货退款 ¥798', t: '12-11 16:08', status: '待审' },
    { id: 'ap3', type: '注销申请', who: '会员', target: '孙先生', detail: '会员主动申请注销', t: '12-10 09:40', status: '待审' }
  ]
};
