/* ============================================================
   管理后台：看板 / 审批 / 客户与权限 / 商品内容 / 系统参数
   ============================================================ */
(function () {
  var U = window.UI, D = window.DATA;
  var page = U.page, ic = U.ic, img = U.img, money = U.money, esc = U.esc;

  function secTitle(t, extra) {
    return '<div class="between" style="margin:var(--s5) 0 var(--s3)">' +
      '<div class="row" style="gap:6px"><div class="sec-tick"></div><text class="t-head" style="font-size:15px">' + t + '</text></div>' +
      (extra || '') + '</div>';
  }

  /* ============================ 后台首页 ============================ */
  var GROUPS = [
    {
      name: '数据与审批', items: [
        { id: 'a-board', title: '经营看板', sub: '实时经营数据总览', icon: 'chart', wide: true },
        { id: 'a-approval', title: '审批审核', sub: '改派 / 作废 / 赠送复核', icon: 'approve', badge: '3' },
        { id: 's-todo', title: '待办事项', sub: '客户关怀与跟进', icon: 'bell', badge: '5' },
        { id: 'a-sales', title: '顾问管理', sub: '顾问名单 / 权限 / 置顶', icon: 'headset' },
        { id: 'a-sales', title: '安装员管理', sub: '安装工 / 派单权限', icon: 'box' }
      ]
    },
    {
      name: '客户运营', items: [
        { id: 's-clients', title: '客户管理', sub: '会员资产与跟进', icon: 'user' },
        { id: 'a-members', title: '客户与权限', sub: '身份 / 权限 / 置顶', icon: 'shield' },
        { id: 'a-gift', title: '积分调整', sub: '手动增减，全程留痕', icon: 'gift' },
        { id: 'a-plog', title: '积分流水', sub: '全站对账 · 撤销', icon: 'doc' }
      ]
    },
    {
      name: '产品与内容', items: [
        { id: 'a-products', title: '产品管理', sub: '主图 / 详情 / 编辑', icon: 'box' },
        { id: 'a-cats', title: '产品分类', sub: '分类自定义增删改', icon: 'cat' },
        { id: 'a-goods', title: '积分商品', sub: '兑换商品维护', icon: 'gift' },
        { id: 'a-cases', title: '案例管理', sub: '新增 / 编辑 / 定位', icon: 'image' },
        { id: 'a-promos', title: '促销活动', sub: '活动新增 / 编辑', icon: 'image' },
        { id: 'a-list', title: '门店地址', sub: '门店 / 展厅链接', icon: 'store' }
      ]
    },
    {
      name: '系统设置', items: [
        { id: 'a-config', title: '系统参数配置', sub: '积分 / 通知 / 范围', icon: 'cog', wide: true }
      ]
    }
  ];

  page('a-hub', {
    noNav: false, title: '管理后台', tab: 'm-mine', nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="hub-hero stg" style="--i:0">' +
        '<div style="position:relative">' +
        '<text class="eyebrow" style="color:rgba(255,255,255,.55);display:block">SEALY · ADMIN</text>' +
        '<text class="t-title" style="color:#fff;margin-top:8px;display:block;font-size:23px">管理后台</text>' +
        '<div class="row" style="gap:16px;margin-top:16px">' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.6);display:block">待我审批</text>' +
        '<text class="num" style="color:#fff;font-size:21px;font-weight:600">3</text></div>' +
        '<div style="width:1px;background:rgba(255,255,255,.16)"></div>' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.6);display:block">今日待办</text>' +
        '<text class="num" style="color:#fff;font-size:21px;font-weight:600">5</text></div>' +
        '<div style="width:1px;background:rgba(255,255,255,.16)"></div>' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.6);display:block">数据范围</text>' +
        '<text style="color:#fff;font-size:15px;font-weight:600">全量</text></div>' +
        '</div></div></div>';

      GROUPS.forEach(function (g) {
        h += secTitle(g.name);
        h += '<div class="hub-grid">';
        g.items.forEach(function (it) {
          h += '<div class="hub-card card press' + (it.wide ? ' wide' : '') + '" data-go="' + it.id + '">' +
            '<div class="hub-ic">' + ic(it.icon, 'accent', 40) + '</div>' +
            '<div class="' + (it.wide ? 'flex1' : 'hub-txt') + '">' +
            '<div class="row" style="gap:6px"><text class="t-head" style="font-size:14.5px">' + it.title + '</text>' +
            (it.badge ? '<span class="badge danger" style="font-size:10px">' + it.badge + '</span>' : '') + '</div>' +
            '<text class="t-cap" style="margin-top:2px;display:block">' + it.sub + '</text></div>' +
            (it.wide ? ic('chevR', 'ink', 36, .45) : '') + '</div>';
        });
        h += '</div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 经营看板 ============================ */
  page('a-board', {
    noNav: false, title: '经营看板', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var b = D.board, max = Math.max.apply(null, b.trend);
      var h = '<div class="pad" style="padding-top:var(--s3)">';

      h += '<div class="dark-card" style="padding:var(--s5)"><div style="position:relative">' +
        '<div class="between"><text class="eyebrow" style="color:rgba(255,255,255,.55)">本月营业额</text>' +
        '<span class="badge gold">较上月 +18%</span></div>' +
        '<div class="num" style="color:#fff;font-size:34px;font-weight:600;margin-top:8px;line-height:1.1">￥' + money(b.month.amount) + '</div>' +
        '<div class="row" style="gap:14px;margin-top:14px">' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.55);display:block">订单</text>' +
        '<text class="num" style="color:#fff;font-size:17px;font-weight:600">' + b.month.orders + '</text></div>' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.55);display:block">新增会员</text>' +
        '<text class="num" style="color:#fff;font-size:17px;font-weight:600">' + b.month.members + '</text></div>' +
        '<div class="flex1"><text class="t-cap" style="color:rgba(255,255,255,.55);display:block">成交率</text>' +
        '<text class="num" style="color:#fff;font-size:17px;font-weight:600">' + Math.round(b.month.rate * 100) + '%</text></div>' +
        '</div></div></div>';

      h += secTitle('今日实时');
      h += '<div style="display:flex;gap:8px">';
      [['到店会员', b.today.members], ['成交订单', b.today.orders], ['今日业绩', '￥' + Math.round(b.today.amount / 10000) + '万']].forEach(function (r) {
        h += '<div class="card" style="flex:1;padding:12px;text-align:center">' +
          '<div class="num" style="font-size:18px;font-weight:600">' + r[1] + '</div>' +
          '<div class="t-cap" style="margin-top:3px">' + r[0] + '</div></div>';
      });
      h += '</div>';

      h += secTitle('近 12 个月成交', '<text class="t-cap">单</text>');
      h += '<div class="card" style="padding:16px 12px 10px"><div style="display:flex;align-items:flex-end;gap:5px;height:96px">';
      b.trend.forEach(function (v) {
        h += '<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%">' +
          '<div style="height:' + Math.round(v / max * 100) + '%;background:linear-gradient(180deg,#2E6FB8,#0E3A6E);border-radius:3px 3px 0 0;min-height:4px"></div></div>';
      });
      h += '</div><div class="row" style="justify-content:space-between;margin-top:6px">' +
        '<text class="t-cap" style="font-size:10px">1月</text>' +
        '<text class="t-cap" style="font-size:10px">6月</text>' +
        '<text class="t-cap" style="font-size:10px">12月</text></div></div>';

      h += secTitle('热销款');
      h += '<div class="card" style="padding:0;overflow:hidden">';
      b.top.forEach(function (t, i) {
        h += '<div class="between" style="padding:12px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<div class="row" style="gap:10px"><span class="badge blue" style="width:20px;height:20px;padding:0;justify-content:center">' + (i + 1) + '</span>' +
          '<div><div class="t-body" style="font-size:13.5px">' + t.name + '</div>' +
          '<div class="t-cap">' + t.qty + ' 单</div></div></div>' +
          '<text class="num" style="font-size:13.5px;font-weight:600">￥' + money(t.amount) + '</text></div>';
      });
      h += '</div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 审批审核 ============================ */
  page('a-approval', {
    noNav: false, title: '审批审核', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="row" style="gap:8px;margin-bottom:var(--s4)">' +
        '<div class="chip on press">待审 3</div><div class="chip press">已通过</div><div class="chip press">已驳回</div></div>';
      D.approvals.forEach(function (a) {
        h += '<div class="card" style="padding:var(--s4);margin-bottom:var(--s2)">' +
          '<div class="between"><div class="row" style="gap:6px"><span class="badge blue">' + a.type + '</span>' +
          '<text class="t-cap">' + a.t + '</text></div>' +
          '<span class="badge warn">' + a.status + '</span></div>' +
          '<div class="t-head" style="font-size:14.5px;margin-top:8px">' + a.target + ' · ' + a.detail + '</div>' +
          '<div class="t-cap" style="margin-top:4px">提交人 ' + a.who + '</div>' +
          '<div class="row" style="gap:8px;margin-top:12px">' +
          '<button class="btn ghost sm press" style="flex:1;padding:10px" data-act="reject">驳回</button>' +
          '<button class="btn sm press" style="flex:1;padding:10px" data-act="approve">通过</button></div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 客户与权限 ============================ */
  page('a-members', {
    noNav: false, title: '客户与权限', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s4);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="row" style="gap:8px" >' + ic('shield', 'accent', 34) +
        '<text class="t-sec" style="flex:1;line-height:1.6">这里改的是身份，权限由云函数按身份下发。改成顾问就只能看归属客户。</text></div></div>';
      h += secTitle('会员 ' + D.adminMembers.length, '<text class="t-cap">共 186 位</text>');
      D.adminMembers.forEach(function (m) {
        h += '<div class="card" style="padding:12px 14px;margin-bottom:8px">' +
          '<div class="between"><div class="row" style="gap:10px">' +
          '<div class="avatar" style="width:34px;height:34px;font-size:13px">' + m.name.charAt(0) + '</div>' +
          '<div><div class="row" style="gap:5px"><text class="t-body" style="font-size:13.5px;font-weight:600">' + m.name + '</text>' +
          '<span class="badge grey" style="font-size:10px">' + m.level + '</span></div>' +
          '<div class="t-cap" style="margin-top:1px">' + m.phone + ' · ' + m.advisor + '</div></div></div>' +
          '<div class="chip press" style="font-size:11px" data-act="changeRole" data-name="' + m.name + '">改身份</div></div>' +
          '<div class="row" style="gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">' +
          '<text class="t-cap">积分 ' + money(m.points) + '</text>' +
          '<text class="t-cap">订单 ' + m.orders + '</text>' +
          '<text class="t-cap">入会 ' + m.joined + '</text></div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 顾问管理 ============================ */
  page('a-sales', {
    noNav: false, title: '顾问与员工', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('员工 ' + D.adminSales.length, '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addStaff">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
      D.adminSales.forEach(function (s) {
        h += '<div class="card" style="padding:var(--s4);margin-bottom:var(--s2)">' +
          '<div class="between"><div class="row" style="gap:10px">' +
          '<div class="avatar" style="width:36px;height:36px;font-size:13px">' + s.name.charAt(0) + '</div>' +
          '<div><div class="row" style="gap:5px"><text class="t-head" style="font-size:14px">' + s.name + '</text>' +
          '<span class="badge ' + (s.role === '安装员' ? 'grey' : 'blue') + '" style="font-size:10px">' + s.role + '</span></div>' +
          '<div class="t-cap" style="margin-top:1px">' + s.phone + '</div></div></div>' +
          '<div class="chip press" style="font-size:11px" data-act="editStaff" data-name="' + s.name + '">编辑</div></div>';
        if (s.role !== '安装员') {
          h += '<div class="row" style="gap:14px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">' +
            '<text class="t-cap">客户 ' + s.clients + '</text>' +
            '<text class="t-cap">订单 ' + s.orders + '</text>' +
            '<text class="t-cap">业绩 ￥' + money(s.amount) + '</text></div>';
        }
        h += '</div>';
      });
      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:8px">权限说明</div>' +
        '<div class="t-sec" style="line-height:1.85">· 睡眠顾问：只看归属自己的客户与订单<br>· 安装员：只看指派给自己的安装单<br>· 管理员：全店数据 + 审批 + 配置</div></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 产品管理 ============================ */
  page('a-products', {
    noNav: false, title: '产品管理', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var list = window.DATA_PRODUCTS || [];
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('共 ' + list.length + ' 款', '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addProduct">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
      list.forEach(function (p) {
        h += '<div class="card" style="padding:10px 12px;margin-bottom:8px;display:flex;gap:10px;align-items:center">' +
          img(p.img, '', 'width:52px;height:52px;border-radius:8px;flex:none;background:#fff') +
          '<div class="flex1" style="min-width:0"><div class="t-body" style="font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + p.name + '</div>' +
          '<div class="t-cap" style="margin-top:2px">' + p.series + ' · ￥' + money(p.price[0]) + ' 起</div></div>' +
          '<div class="chip press" style="font-size:11px" data-act="editProduct" data-name="' + p.name + '">编辑</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('a-cats', {
    noNav: false, title: '产品分类', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('分类', '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addCat">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
      h += '<div class="card" style="padding:0;overflow:hidden">';
      [['床垫', 9], ['床架', 0], ['电动床底', 0], ['枕头', 3], ['助眠产品', 3], ['床品', 0]].forEach(function (c, i) {
        h += '<div class="between" style="padding:14px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<div class="row" style="gap:8px">' + ic('cat', 'accent', 30) +
          '<text class="t-body" style="font-size:14px">' + c[0] + '</text>' +
          '<text class="t-cap">' + c[1] + ' 款</text></div>' +
          '<div class="row" style="gap:10px"><text class="t-cap" style="color:var(--accent)" data-act="editCat">编辑</text>' +
          '<text class="t-cap" style="color:var(--danger)" data-act="delCat">删除</text></div></div>';
      });
      h += '</div><div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 积分商品 / 调整 ============================ */
  page('a-goods', {
    noNav: false, title: '积分商品', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('兑换商品 ' + D.gifts.length, '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addGood">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
      D.gifts.forEach(function (g) {
        h += '<div class="card" style="padding:10px 12px;margin-bottom:8px;display:flex;gap:10px;align-items:center">' +
          img(g.img, '', 'width:48px;height:48px;border-radius:8px;flex:none') +
          '<div class="flex1"><div class="t-body" style="font-size:13.5px">' + g.name + '</div>' +
          '<div class="t-cap">' + money(g.pts) + ' 分 · 库存 ' + g.stock + '</div></div>' +
          '<div class="chip press" style="font-size:11px" data-act="editGood">编辑</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('a-gift', {
    noNav: false, title: '积分调整', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s4);background:#FBEFD8;border-color:#EBD9B4">' +
        '<div class="row" style="gap:8px">' + ic('shield', 'accent', 32) +
        '<text class="t-sec" style="flex:1;line-height:1.6;color:#8A6B36">手动调整会写进积分流水，带操作人与原因，可追溯、可撤销。</text></div></div>';
      h += '<div class="card" style="margin-top:var(--s4);padding:var(--s4)">' +
        '<div class="field"><text class="field-label">会员</text><input class="input" value="李女士 · SL 8800 2026"></div>' +
        '<div class="field"><text class="field-label">调整数值</text><input class="input num" placeholder="正数增加 / 负数扣减，如 500 或 -200"></div>' +
        '<div class="field"><text class="field-label">原因</text><input class="input" placeholder="如：活动补发 / 客诉补偿"></div>' +
        '<button class="btn block press" style="margin-top:16px" data-act="doAdjust">提交调整</button></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('a-plog', {
    noNav: false, title: '积分流水', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('全站流水', '<text class="t-cap">近 30 天 128 条</text>');
      h += '<div class="card" style="padding:0;overflow:hidden">';
      D.pointsLogs.forEach(function (l, i) {
        h += '<div class="between" style="padding:12px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<div><div class="t-body" style="font-size:13px">' + l.title + '</div>' +
          '<div class="t-cap">' + l.t + ' · ' + l.type + '</div></div>' +
          '<div style="text-align:right"><div class="num" style="font-size:13.5px;font-weight:600;color:' + (l.delta > 0 ? 'var(--success)' : 'var(--ink-2)') + '">' +
          (l.delta > 0 ? '+' : '') + money(l.delta) + '</div>' +
          '<text class="t-cap" style="color:var(--accent);font-size:11px" data-act="revoke">撤销</text></div></div>';
      });
      h += '</div><div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 案例 / 活动 ============================ */
  function listPage(title, rows, addAct) {
    return {
      noNav: false, title: title, noTab: true, nav: { back: true, fallback: 'a-hub' },
      render: function () {
        var h = '<div class="pad" style="padding-top:var(--s3)">';
        h += secTitle(rows().length + ' 条', '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="' + addAct + '">' +
          ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
        rows().forEach(function (r) {
          h += '<div class="card" style="padding:10px 12px;margin-bottom:8px;display:flex;gap:10px;align-items:center">' +
            img(r.img, '', 'width:64px;height:48px;border-radius:8px;flex:none') +
            '<div class="flex1"><div class="t-body" style="font-size:13.5px">' + r.title + '</div>' +
            '<div class="t-cap" style="margin-top:2px">' + (r.sub || '') + '</div></div>' +
            '<div class="chip press" style="font-size:11px" data-act="' + addAct.replace('add', 'edit') + '">编辑</div></div>';
        });
        h += '<div style="height:24px"></div></div>';
        return h;
      }
    };
  }
  page('a-cases', listPage('案例管理', function () { return D.cases; }, 'addCase'));
  page('a-promos', listPage('促销活动', function () { return D.promos; }, 'addPromo'));

  /* ============================ 通用列表（门店等） ============================ */
  page('a-list', {
    noNav: false, title: '门店地址', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += secTitle('门店 1 家', '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addStore">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');
      h += '<div class="card" style="padding:var(--s4)">' +
        '<div class="between"><text class="t-head" style="font-size:14.5px">' + esc(D.store.name) + '</text>' +
        '<span class="badge ok">营业中</span></div>' +
        '<div class="t-cap" style="margin-top:6px">' + D.store.addr + '</div>' +
        '<div class="t-cap" style="margin-top:4px">' + D.store.hours + ' · ' + D.store.tel + '</div>' +
        '<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">' +
        '<div class="t-cap">全景展厅链接</div>' +
        '<div class="t-sec" style="margin-top:3px;word-break:break-all;color:var(--accent)">build.smartspin.vip/vr/view/2121436557033340930</div></div>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
        '<button class="btn ghost sm press" style="flex:1" data-act="editStore">编辑</button>' +
        '<button class="btn ghost sm press" style="flex:1" data-go="m-vr">预览展厅</button></div></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 系统参数 ============================ */
  var CFG = { priceHidden: false, orderOpen: true, fontOpen: true, verifySms: true, ratio: '0.1', birth: true };
  page('a-config', {
    noNav: false, title: '系统参数配置', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:0;overflow:hidden">';
      [['priceHidden', '隐藏产品价格', '开启后列表只显示「到店咨询」'],
      ['orderOpen', '会员端订单入口', '关闭后会员看不到「我的订单」，员工不受影响'],
      ['fontOpen', '老人模式字号档位', '首页显示「正常 / 老人模式」切换'],
      ['birth', '生日月双倍积分', '生日当月消费积分按 2 倍发放'],
      ['verifySms', '核销短信校验', '核销时需要验证码，防止误操作']].forEach(function (r, i) {
        h += '<div class="between press" style="padding:14px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '" data-act="cfgToggle" data-k="' + r[0] + '">' +
          '<div style="max-width:74%"><div class="t-body" style="font-size:14px">' + r[1] + '</div>' +
          '<div class="t-cap" style="margin-top:3px;line-height:1.5">' + r[2] + '</div></div>' +
          '<div class="switch' + (CFG[r[0]] ? ' on' : '') + '"></div></div>';
      });
      h += '</div>';

      h += secTitle('积分规则');
      h += '<div class="card" style="padding:var(--s4)">' +
        '<div class="field"><text class="field-label">消费积分比例（元 → 分）</text>' +
        '<input class="input num" value="' + CFG.ratio + '" data-input="cfg-ratio"></div>' +
        '<div class="field"><text class="field-label">邀请好友奖励</text><input class="input" value="200 / 300 / 500（阶梯）"></div>' +
        '<div class="field"><text class="field-label">完善资料奖励</text><input class="input num" value="100"></div>' +
        '</div>';

      h += secTitle('门店信息');
      h += '<div class="card" style="padding:var(--s4)">' +
        '<div class="field"><text class="field-label">门店名称</text><input class="input" value="' + esc(D.store.name) + '"></div>' +
        '<div class="field"><text class="field-label">地址</text><input class="input" value="' + D.store.addr + '"></div>' +
        '<div class="field"><text class="field-label">电话</text><input class="input num" value="' + D.store.tel + '"></div>' +
        '</div>';

      h += '<button class="btn block press" style="margin-top:var(--s5)" data-act="saveCfg">保存设置</button>';
      h += '<div class="t-cap tc" style="margin-top:12px">改动实时生效，无需发版</div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('a-edit', {
    noNav: false, title: '编辑', noTab: true, nav: { back: true, fallback: 'a-hub' },
    render: function () {
      return '<div class="pad" style="padding-top:var(--s3)">' +
        '<div class="card" style="padding:var(--s4)">' +
        '<div class="field"><text class="field-label">名称</text><input class="input" value="铭郡系列 · 铭盛Pro"></div>' +
        '<div class="field"><text class="field-label">系列</text><input class="input" value="铭郡系列"></div>' +
        '<div class="field"><text class="field-label">分类</text><input class="input" value="床垫"></div>' +
        '<div class="field"><text class="field-label">起步价</text><input class="input num" value="9800"></div>' +
        '<div class="field"><text class="field-label">卖点（逗号分隔）</text><input class="input" value="整网支撑, 分区承托, 10 年质保"></div>' +
        '</div>' +
        '<button class="btn block press" style="margin-top:16px" data-act="saveEdit">保存</button></div>';
    }
  });

  /* ============================ 动作 ============================ */
  Object.assign(window.ACT, {
    approve: function () { U.toast('已通过，结果已通知提交人'); },
    reject: function () { U.toast('已驳回，需填写原因（演示）'); },
    changeRole: function (d) {
      U.sheet('修改身份 · ' + d.name, '<div class="t-cap" style="margin-bottom:10px">改完立即生效，服务端按新身份下发数据</div>' +
        ['会员', '睡眠顾问', '安装员', '管理员'].map(function (r) {
          return '<div class="between press" style="padding:13px 4px;border-bottom:1px solid var(--line)" data-close="1">' +
            '<text class="t-body" style="font-size:14px">' + r + '</text>' + ic('chevR', 'ink', 28, .4) + '</div>';
        }).join(''));
    },
    editStaff: function (d) { U.toast('编辑 ' + d.name + '（演示）'); },
    addStaff: function () { U.toast('演示环境：新增员工'); },
    editProduct: function () { U.go('a-edit'); },
    addProduct: function () { U.go('a-edit'); },
    editCat: function () { U.toast('演示环境：编辑分类'); },
    delCat: function () { U.toast('分类下有商品，不能删'); },
    addCat: function () { U.toast('演示环境：新增分类'); },
    editGood: function () { U.toast('演示环境：编辑积分商品'); },
    addGood: function () { U.toast('演示环境：新增积分商品'); },
    doAdjust: function () { U.toast('已提交，流水已记录'); },
    revoke: function () { U.toast('已撤销该笔积分'); },
    addCase: function () { U.toast('演示环境：新增案例'); },
    editCase: function () { U.toast('演示环境：编辑案例'); },
    addPromo: function () { U.toast('演示环境：新增活动'); },
    editPromo: function () { U.toast('演示环境：编辑活动'); },
    addStore: function () { U.toast('演示环境：新增门店'); },
    editStore: function () { U.toast('演示环境：编辑门店'); },
    cfgToggle: function (d) { CFG[d.k] = !CFG[d.k]; U.render(); },
    saveCfg: function () { U.toast('设置已保存'); },
    saveEdit: function () { U.toast('已保存'); }
  });
})();
