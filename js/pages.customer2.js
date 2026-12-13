/* ============================================================
   顾客端页面（二）：积分 / 订单 / 预约 / 门店 / 消息 / 内容 / 展厅
   ============================================================ */
(function () {
  var U = window.UI, D = window.DATA;
  var page = U.page, ic = U.ic, img = U.img, money = U.money, esc = U.esc;
  var prods = function () { return window.DATA_PRODUCTS || []; };
  var byId = function (id) { return prods().filter(function (p) { return p.id === id; })[0]; };
  var ptxt = function (p) { return '¥' + money(p.price[0]) + ' – ' + money(p.price[1]); };

  function emptyBox(text, sub) {
    return '<div class="card tc" style="padding:40px 20px;margin-top:20px">' +
      '<text class="t-sec" style="display:block">' + text + '</text>' +
      (sub ? '<text class="t-cap" style="display:block;margin-top:6px">' + sub + '</text>' : '') + '</div>';
  }

  /* ============================ 积分中心 ============================ */
  var PT = { seg: 0 };
  page('m-points', {
    noNav: false, title: '积分中心', noTab: true, nav: { back: true, fallback: 'm-home' },
    render: function () {
      var m = D.member;
      var h = '<div class="pad">';
      h += '<div class="dark-card stg" style="--i:0;padding:var(--s5);margin-top:var(--s3)">' +
        '<div style="position:relative">' +
        '<div class="between"><text class="eyebrow" style="color:rgba(255,255,255,.6)">当前积分</text>' +
        '<text class="badge gold">永久有效</text></div>' +
        '<text class="num" style="display:block;color:#fff;font-size:42px;font-weight:600;margin-top:10px;line-height:1.1">' + money(m.points) + '</text>' +
        '<text class="t-cap" style="color:rgba(255,255,255,.6);margin-top:8px;display:block">累计获取 6,020 · 累计消耗 2,160</text>' +
        '</div></div>';

      h += '<div class="seg2 stg" style="--i:1;margin-top:var(--s5)">' +
        '<div class="seg-ind" style="transform:translateX(' + (PT.seg ? '100%' : '0') + ')"></div>' +
        '<button class="seg-btn press ' + (PT.seg === 0 ? 'on' : '') + '" data-act="ptSeg" data-v="0">花积分</button>' +
        '<button class="seg-btn press ' + (PT.seg === 1 ? 'on' : '') + '" data-act="ptSeg" data-v="1">赚积分</button></div>';

      if (PT.seg === 0) {
        h += '<div class="between" style="margin:var(--s5) 0 var(--s3)"><text class="t-head">兑换好物</text>' +
          '<div class="press" style="display:flex;align-items:center" data-go="points-logs">' +
          '<text class="t-cap">积分明细</text>' + ic('chevR', 'ink', 26, .45) + '</div></div>';
        h += '<div>';
        D.gifts.forEach(function (g) {
          h += '<div class="card press goods-card" data-go="goods-detail:' + g.id + '">' +
            img(g.img, 'goods-img') +
            '<div class="goods-main"><text class="goods-name">' + g.name + '</text>' +
            '<div class="goods-price"><text class="goods-cost num">' + money(g.pts) + '</text><text class="goods-unit">分</text></div>' +
            '<text class="goods-stock">剩 ' + g.stock + ' 件</text></div>' +
            '<div class="goods-btn">兑换</div></div>';
        });
        h += '<text class="t-cap tc" style="display:block;padding:var(--s4) 0">积分由门店提供，兑换不影响订单金额</text>';
        h += '</div>';
        h += '<div class="logs-entry press" data-go="points-logs"><div class="flex1" style="min-width:0">' +
          '<text class="t-head" style="font-size:15px;display:block">积分流水</text>' +
          '<text class="t-cap" style="display:block">每一笔积分变动都会记录来源</text></div>' + ic('chevR', 'ink', 36, .45) + '</div>';
      } else {
        h += '<div class="card stg" style="margin-top:var(--s5);padding:var(--s4)">' +
          '<div class="between"><div class="row">' +
          '<div style="width:36px;height:36px;border-radius:10px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center">' + ic('user', 'accent', 36) + '</div>' +
          '<div><div class="t-head" style="font-size:15px">完善会员资料</div>' +
          '<div class="t-cap">资料已完善</div></div></div>' +
          '<text class="badge ok">已完成</text></div></div>';

        h += '<div class="card stg" style="margin-top:var(--s3);padding:var(--s4)">' +
          '<div class="between"><div class="row">' +
          '<div style="width:36px;height:36px;border-radius:10px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center">' + ic('share', 'accent', 36) + '</div>' +
          '<div><div class="t-head" style="font-size:15px">我的分享裂变</div>' +
          '<div class="t-cap">已邀请 3 人 · 累计 +600 分</div></div></div>' +
          '<div class="press" style="display:flex;align-items:center;gap:2px"><text class="t-cap" style="color:var(--accent)">好友明细</text>' + ic('chevR', 'accent', 24) + '</div></div>';
        h += '<div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">' +
          '<div class="between" style="margin-bottom:6px"><text class="t-cap">我的上级</text><text class="t-cap" style="color:var(--ink)">高政（睡眠顾问）</text></div>' +
          '<div class="between"><text class="t-cap">我的分享码</text><text class="t-cap num" style="color:var(--accent)">GZ2026</text></div></div>';
        h += '<div style="margin-top:10px;background:var(--accent-soft);border-radius:8px;padding:8px 10px">' +
          '<text class="t-cap" style="color:var(--accent)">好友注册并绑定顾问后，按阶梯发放 200 / 300 / 500 分</text></div></div>';

        h += '<div class="card stg" style="margin-top:var(--s3);padding:var(--s4)">' +
          '<div class="row" style="gap:10px;margin-bottom:6px">' + ic('gift', 'accent', 28) +
          '<text class="t-head" style="font-size:14px;color:var(--accent)">积分怎么赚</text></div>' +
          '<text class="t-sec" style="line-height:1.8">到店消费 1 元 = 0.1 分；邀请好友注册 +200；完善资料 +100；生日月双倍。</text></div>';
      }
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 积分明细 ============================ */
  page('points-logs', {
    noNav: false, title: '积分明细', noTab: true, nav: { back: true, fallback: 'm-points' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="between" style="margin-bottom:var(--s3)"><text class="t-cap">近 6 个月</text>' +
        '<text class="t-cap">共 ' + D.pointsLogs.length + ' 条</text></div>';
      h += '<div class="card" style="padding:0;overflow:hidden">';
      D.pointsLogs.forEach(function (l, i) {
        h += '<div class="between" style="padding:14px 16px;' + (i > 0 ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<div style="min-width:0"><div class="t-body" style="font-size:14px">' + l.title + '</div>' +
          '<div class="t-cap" style="margin-top:3px">' + l.t + ' · ' + l.type + '</div></div>' +
          '<text class="num" style="font-size:16px;font-weight:600;color:' + (l.delta > 0 ? 'var(--success)' : 'var(--ink-2)') + '">' +
          (l.delta > 0 ? '+' : '') + money(l.delta) + '</text></div>';
      });
      h += '</div><div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 礼品详情 ============================ */
  page('goods-detail', {
    noNav: false, title: '兑换详情', noTab: true, nav: { back: true, fallback: 'm-points' },
    render: function (q) {
      var g = D.gifts.filter(function (x) { return x.id === q.id; })[0] || D.gifts[0];
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:0;overflow:hidden">' + img(g.img, '', 'width:100%;height:200px') + '</div>';
      h += '<div class="card" style="margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="t-title" style="font-size:20px">' + g.name + '</div>' +
        '<div class="row" style="justify-content:space-between;align-items:flex-end;margin-top:10px">' +
        '<text class="num" style="font-size:22px;font-weight:600;color:var(--accent)">' + money(g.pts) + ' 分</text>' +
        '<text class="t-cap">库存 ' + g.stock + ' 件</text></div></div>';
      h += '<div class="card" style="margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="t-head" style="margin-bottom:10px">兑换说明</div>' +
        '<div class="t-sec" style="line-height:1.9">· 兑换后到店凭会员卡号领取<br>· 兑换成功即时扣减积分，不支持退回<br>· 礼品以门店实物为准</div></div>';
      h += '<div style="height:80px"></div></div>';
      h += '<div class="cta-bar"><button class="btn press" style="flex:1" data-act="exchange" data-name="' + g.name + '">立即兑换（' + money(g.pts) + ' 分）</button></div>';
      return h;
    }
  });

  /* ============================ 订单列表 ============================ */
  page('m-order', {
    noNav: false, title: '我的订单', tab: 'm-order', nav: { back: false },
    render: function () {
      var isAdmin = U.S.role === 'admin';
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="between" style="margin-bottom:var(--s3)"><text class="t-cap">共 ' + D.orders.length + ' 笔</text>' +
        '<text class="t-cap">含售后工单</text></div>';
      D.orders.forEach(function (o, i) {
        h += '<div class="card press stg" style="--i:' + i + ';padding:var(--s4);margin-bottom:var(--s3)" data-go="m-odetail:' + o.no + '">';
        h += '<div class="between"><div class="row ol-head">' +
          '<div class="ol-ph">' + img(o.img, 'ol-ph-img') + '</div>' +
          '<div class="ol-title"><div class="t-head" style="font-size:15px">' + o.title + '</div>' +
          '<div class="t-cap" style="margin-top:2px">订单号 ' + o.no + '</div></div></div>' +
          '<text class="badge ' + o.tone + ' ol-status">' + o.status + '</text></div>';
        h += '<text class="t-cap" style="display:block;margin-top:var(--s2);color:var(--ink-2)">￥' + money(o.amount) + ' · ' + o.store + '</text>';
        h += '<div class="row" style="gap:6px;margin-top:var(--s2);justify-content:space-between">' +
          '<text class="t-cap" style="color:var(--accent)">' + (o.status === '已完成' ? '已完成，可申请售后' : '预计 3 日内联系上门') + '</text>' +
          '<text class="t-cap" style="color:var(--ink-3)">' + o.date.slice(0, 10) + '</text></div>';
        if (isAdmin) h += '<div style="margin-top:8px;text-align:right"><text class="t-cap" style="color:var(--danger)" data-act="delOrder">删除订单</text></div>';
        h += '</div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 订单详情 ============================ */
  page('m-odetail', {
    noNav: false, title: '订单详情', noTab: true, nav: { back: true, fallback: 'm-order' },
    render: function (q) {
      var o = D.orders.filter(function (x) { return x.no === q.id; })[0] || D.orders[0];
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="dark-card" style="padding:var(--s5)"><div style="position:relative">' +
        '<div class="between"><text class="eyebrow" style="color:rgba(255,255,255,.6)">订单状态</text>' +
        '<text class="badge gold">' + o.status + '</text></div>' +
        '<div class="t-head" style="color:#fff;margin-top:10px;font-size:17px">' +
        (o.status === '已完成' ? '交易完成，感谢您的信任' : '顾问将在 24 小时内与您确认时间') + '</div>' +
        '<div class="t-cap" style="color:rgba(255,255,255,.6);margin-top:6px">' + o.no + ' · ' + o.date + '</div>' +
        '</div></div>';

      h += '<div class="card" style="margin-top:var(--s4);padding:0;overflow:hidden">';
      h += '<div class="row" style="padding:14px 16px;gap:12px">' + img(o.img, '', 'width:64px;height:64px;border-radius:10px;flex:none') +
        '<div class="flex1"><div class="t-body" style="font-size:14px">' + o.title + '</div>' +
        '<div class="t-cap" style="margin-top:4px">数量 ' + o.qty + ' · ' + o.store + '</div></div>' +
        '<text class="num" style="font-size:16px;font-weight:600">￥' + money(o.amount) + '</text></div>';
      h += '</div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:0;overflow:hidden">';
      [['收货人', '李女士 138****6688'], ['收货地址', '苏州工业园区湖东 · 演示地址'], ['支付方式', '微信支付'], ['下单时间', o.date]].forEach(function (r, i) {
        h += '<div class="between" style="padding:12px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<text class="t-cap">' + r[0] + '</text><text class="t-sec" style="text-align:right;max-width:66%">' + r[1] + '</text></div>';
      });
      h += '</div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:16px">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:10px">进度</div>';
      [['已下单', o.date.slice(0, 10), true], ['门店确认', o.status === '已完成' ? o.date.slice(0, 10) : '待确认', o.status === '已完成'],
      ['配送安装', o.status === '已完成' ? '已完成' : '待安排', o.status === '已完成'], ['完成', o.status === '已完成' ? '已完成' : '—', o.status === '已完成']]
        .forEach(function (s, i) {
          h += '<div class="row" style="gap:10px;margin-top:8px;align-items:flex-start">' +
            '<div style="width:8px;height:8px;border-radius:99px;margin-top:6px;background:' + (s[2] ? 'var(--accent)' : 'var(--line)') + '"></div>' +
            '<div class="flex1 between"><text class="t-sec" style="font-size:13px">' + s[0] + '</text>' +
            '<text class="t-cap">' + s[1] + '</text></div></div>';
        });
      h += '</div><div style="height:80px"></div></div>';

      h += '<div class="cta-bar"><button class="btn ghost press" style="flex:1" data-act="call">联系顾问</button>' +
        '<button class="btn press" style="flex:1" data-go="m-asbook">申请售后</button></div>';
      return h;
    }
  });

  /* ============================ 预约到店 ============================ */
  var AB = { date: '2026-12-15', time: '14:00', people: 2 };
  page('m-asbook', {
    noNav: false, title: '预约到店试睡', noTab: true, nav: { back: true, fallback: 'm-home' },
    render: function (q) {
      var p = q.id ? byId(q.id) : null;
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s5);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="row" style="gap:8px">' + ic('cal', 'accent', 36) +
        '<text class="t-head" style="font-size:15px">免费到店试睡</text></div>' +
        '<text class="t-cap" style="margin-top:6px;display:block;line-height:1.7">一人一床，试到你满意。顾问一对一讲解，不催单。</text></div>';

      if (p) {
        h += '<div class="card" style="margin-top:var(--s4);padding:12px;display:flex;gap:12px;align-items:center">' +
          img(p.img, '', 'width:56px;height:56px;border-radius:10px;flex:none') +
          '<div class="flex1"><div class="t-body" style="font-size:14px">' + p.name + '</div>' +
          '<div class="t-cap">' + ptxt(p) + '</div></div></div>';
      }

      h += '<div style="margin-top:var(--s4)">';
      h += '<div class="field"><text class="field-label">门店</text><div class="picker-val"><text>' + D.store.short + '</text>' + ic('chevR', 'ink', 28, .45) + '</div></div>';
      h += '</div>';

      h += '<div style="margin-top:var(--s4)"><text class="field-label" style="display:block;margin-bottom:8px">选择日期</text><div class="row" style="gap:8px;overflow-x:auto">';
      ['12-13', '12-14', '12-15', '12-16', '12-17'].forEach(function (d) {
        var on = AB.date.slice(5) === d;
        h += '<div class="chip press' + (on ? ' on' : '') + '" data-act="abDate" data-v="' + d + '" style="flex:0 0 auto;flex-direction:column;gap:2px;padding:8px 12px">' +
          '<text style="font-size:11px;opacity:.75">' + ['周日', '周一', '周二', '周三', '周四'][['12-13', '12-14', '12-15', '12-16', '12-17'].indexOf(d)] + '</text>' +
          '<text style="font-size:13px">' + d + '</text></div>';
      });
      h += '</div></div>';

      h += '<div style="margin-top:var(--s4)"><text class="field-label" style="display:block;margin-bottom:8px">选择时段</text><div class="row wrap" style="gap:8px">';
      ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '19:00'].forEach(function (t) {
        h += '<div class="chip press' + (AB.time === t ? ' on' : '') + '" data-act="abTime" data-v="' + t + '">' + t + '</div>';
      });
      h += '</div></div>';

      h += '<div class="field" style="margin-top:var(--s4)"><text class="field-label">到店人数</text>' +
        '<div class="picker-val" style="justify-content:flex-end;gap:14px">' +
        '<span class="press" data-act="abMinus" style="width:24px;height:24px;border:1px solid var(--line);border-radius:99px;display:flex;align-items:center;justify-content:center">−</span>' +
        '<text class="num" style="font-size:15px">' + AB.people + '</text>' +
        '<span class="press" data-act="abPlus" style="width:24px;height:24px;border:1px solid var(--line);border-radius:99px;display:flex;align-items:center;justify-content:center">+</span>' +
        '</div></div>';

      h += '<div class="field"><text class="field-label">联系人</text><input class="input" value="李女士" data-input="ab-name"></div>';
      h += '<div class="field"><text class="field-label">联系电话</text><input class="input num" value="138****6688" data-input="ab-phone"></div>';
      h += '<div class="field"><text class="field-label">备注</text><input class="input" placeholder="如：想试偏硬款 / 带老人一起" data-input="ab-note"></div>';

      h += '<button class="btn block press" style="margin-top:var(--s5)" data-act="abSubmit">提交预约</button>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 门店列表 ============================ */
  page('m-store', {
    noNav: false, title: '门店', noTab: true, nav: { back: true, fallback: 'm-home' },
    render: function () {
      var st = D.store;
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<text class="t-cap" style="display:block;margin-bottom:var(--s3)">共 1 家门店 · 苏州</text>';
      h += '<div class="card press" style="padding:var(--s3);margin-bottom:var(--s3)" data-go="s-store">' +
        '<div class="row" style="gap:12px;align-items:flex-start">' +
        '<div class="ph store-ph">' + ic('store', 'ink', 48, .45) + '</div>' +
        '<div class="flex1"><div class="between"><text class="t-head store-name">' + esc(st.name) + '</text>' +
        '<text class="badge ok">营业中</text></div>' +
        '<text class="t-cap ellipsis" style="display:block;margin-top:2px">' + st.addr + '</text>' +
        '<text class="t-cap" style="display:block;margin-top:2px;color:var(--success)">' + st.hours + '</text></div></div>' +
        '<div class="row" style="gap:8px;margin-top:var(--s3)">' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-act="nav">' + ic('loc', 'accent', 30) + '导航</button>' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-act="call">' + ic('phone', 'accent', 30) + '电话</button>' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-act="storeDetail">' + ic('chevR', 'accent', 30) + '详情</button>' +
        '</div></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 门店详情 ============================ */
  page('s-store', {
    noNav: false, title: '门店详情', noTab: true, nav: { back: true, fallback: 'm-store' },
    render: function () {
      var st = D.store, a = D.advisor;
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="dark-card" style="padding:var(--s5)"><div style="position:relative">' +
        '<div class="row" style="gap:10px">' +
        '<div style="width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center">' + ic('store', 'white', 36) + '</div>' +
        '<text class="t-title" style="color:#fff;font-size:19px;line-height:1.35">' + esc(st.short) + '</text></div>' +
        '<div class="row" style="gap:6px;margin-top:12px;align-items:flex-start">' + ic('loc', 'white', 28, .82) +
        '<text class="t-cap" style="color:rgba(255,255,255,.82);flex:1">' + st.addr + '</text>' +
        '<text class="t-cap" style="color:rgba(255,255,255,.5);font-size:11px">导航</text></div>' +
        '<text class="t-cap" style="color:rgba(255,255,255,.62);margin-top:6px;display:block">' + st.hours + ' · 电话 ' + st.tel + '</text>' +
        '<div class="row" style="gap:8px;margin-top:16px">' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-act="nav">' + ic('loc', 'accent', 30) + '导航</button>' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-act="call">' + ic('phone', 'accent', 30) + '电话</button>' +
        '<button class="btn ghost sm press store-act" style="flex:1" data-go="m-asbook">' + ic('cal', 'accent', 30) + '预约</button>' +
        '</div></div></div>';

      h += '<div class="card" style="margin-top:var(--s4);padding:12px;display:flex;gap:12px;align-items:center" data-go="m-vr">' +
        img('assets/sealy/case1.jpg', '', 'width:64px;height:52px;border-radius:10px;flex:none') +
        '<div class="flex1"><div class="t-head" style="font-size:14px">VR 全景展厅</div>' +
        '<div class="t-cap">不用出门，先在手机里逛一圈</div></div>' + ic('chevR', 'ink', 28, .4) + '</div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:10px">门店顾问</div>' +
        '<div class="row" style="gap:12px"><div class="avatar" style="width:44px;height:44px">' + a.initial + '</div>' +
        '<div class="flex1"><div class="t-body" style="font-size:14px">' + a.name + ' <span class="badge blue">睡眠顾问</span></div>' +
        '<div class="t-cap">' + a.phone + '</div></div>' +
        '<div class="iconbtn" style="width:38px;height:38px;border-radius:99px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center" data-act="call">' + ic('phone', 'accent', 32) + '</div></div></div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:8px">服务说明</div>' +
        '<div class="t-cap" style="line-height:1.9">· 到店免费试睡，一人一床不催单<br>· 市区内满额免费送货安装<br>· 床垫 10 年质保，售后 48 小时响应</div></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 消息中心 ============================ */
  page('m-msg', {
    noNav: false, title: '消息中心', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="between" style="margin-bottom:var(--s3)">' +
        '<text class="t-cap">' + D.unread + ' 条未读 · 共 ' + D.messages.length + ' 条</text>' +
        '<div class="row" style="gap:8px">' +
        '<div class="clear-btn info press" data-go="m-subscribe">' + ic('bell', 'accent', 28, .8) +
        '<text class="clear-txt info">提醒设置</text></div>' +
        '<div class="clear-btn press" data-act="clearMsg">' + ic('trash', 'ink', 28, .55) +
        '<text class="clear-txt">清空</text></div></div></div>';
      var icons = { '订单': 'order', '活动': 'gift', '积分': 'medal', '系统': 'bell' };
      D.messages.forEach(function (m) {
        h += '<div class="card press msg-card' + (m.unread ? ' unread' : '') + '" style="padding:var(--s4);margin-bottom:var(--s3);display:flex;gap:12px;align-items:flex-start">' +
          '<div class="msg-ic">' + ic(icons[m.type] || 'bell', 'accent', 40) + '</div>' +
          '<div class="flex1"><div class="between"><text class="t-head" style="font-size:15px">' + m.title + '</text>' +
          (m.unread ? '<div class="msg-dot"></div>' : '') + '</div>' +
          '<text class="t-cap" style="display:block;margin-top:4px;line-height:1.6">' + m.body + '</text>' +
          '<text class="t-cap" style="display:block;margin-top:6px;color:var(--ink-3);font-size:11px">' + m.t + ' · ' + m.type + '</text></div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 我的预约 ============================ */
  page('m-appointments', {
    noNav: false, title: '我的预约', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="between" style="margin-bottom:var(--s3)"><text class="t-cap">共 ' + D.appointments.length + ' 条预约</text>' +
        '<div class="press" style="display:flex;align-items:center;gap:4px;color:var(--accent)" data-go="m-asbook">' +
        ic('plus', 'accent', 28) + '<text class="t-cap" style="color:var(--accent)">新增预约</text></div></div>';
      D.appointments.forEach(function (a) {
        h += '<div class="card press" style="padding:var(--s4);margin-bottom:var(--s3)">' +
          '<div class="between"><div class="row" style="gap:8px">' + ic('spring', 'accent', 36) +
          '<text class="t-head" style="font-size:15px">' + a.type + '</text></div>' +
          '<text class="badge ' + (a.status === '待到店' ? 'blue' : 'warn') + '">' + a.status + '</text></div>' +
          '<div style="height:1px;background:var(--line);margin:12px 0"></div>';
        [['store', '门店', a.store], ['order', '服务内容', a.item], ['cal', '时间', a.date + ' ' + a.time], ['user', '人数', a.people + ' 人']].forEach(function (r) {
          h += '<div class="row" style="gap:8px;margin-top:8px;align-items:flex-start">' + ic(r[0], 'ink', 28, .45) +
            '<text class="t-cap" style="width:52px;flex:none">' + r[1] + '</text>' +
            '<text class="t-sec" style="flex:1;font-size:13px">' + r[2] + '</text></div>';
        });
        h += '<div class="row" style="gap:8px;margin-top:12px">' +
          '<button class="btn ghost sm press" style="flex:1" data-act="call">联系顾问</button>' +
          '<button class="btn ghost sm press" style="flex:1" data-act="cancelAp">取消预约</button></div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 我的收藏 ============================ */
  page('m-fav', {
    noNav: false, title: '我的收藏', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var list = D.favs.map(byId).filter(Boolean);
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="between" style="margin-bottom:var(--s3)"><text class="t-head" style="font-size:15px">共 ' + list.length + ' 件</text>' +
        '<text class="t-cap">点击 ' + ic('heart', 'accent', 22) + ' 可取消收藏</text></div>';
      if (!list.length) { h += emptyBox('还没有收藏', '在产品页点爱心即可收藏'); }
      else {
        h += '<div class="fav-grid">';
        list.forEach(function (p) {
          h += '<div class="card fav-card press" data-go="m-product:' + p.id + '">' + img(p.img, 'fav-img') +
            '<div class="fav-heart press" data-act="unfav" data-id="' + p.id + '">' + ic('heart', 'accent', 34) + '</div>' +
            '<div class="fav-body"><text class="t-head ellipsis" style="font-size:14px;display:block">' + p.name + '</text>' +
            '<text class="t-cap ellipsis" style="display:block;margin-top:2px">' + p.series + '</text>' +
            '<text class="fav-price">' + ptxt(p) + '</text></div></div>';
        });
        h += '</div>';
      }
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 我领取的活动 ============================ */
  page('m-mypromos', {
    noNav: false, title: '我领取的活动', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="between" style="margin-bottom:var(--s3)"><text class="t-cap">共 2 张</text>' +
        '<text class="t-cap">待核销 1 张</text></div>';
      var rows = [
        { title: '到店试睡 · 送寝具深度清洁', day: '12-09', time: '18:02', no: 'V20261209001', card: 'SL 8800 2026', used: false },
        { title: '金卡专享 8.8 折', day: '11-18', time: '10:21', no: 'V20261118007', card: 'SL 8800 2026', used: true }
      ];
      rows.forEach(function (r) {
        h += '<div class="card press" style="padding:var(--s4);margin-bottom:var(--s3)">' +
          '<div class="between"><div class="flex1"><div class="t-head" style="font-size:15px">' + r.title + '</div>' +
          '<div class="t-cap" style="margin-top:4px">' + r.day + ' ' + r.time + ' 领取 · ' + r.no + '</div></div>' +
          '<text class="badge ' + (r.used ? 'grey' : 'ok') + '">' + (r.used ? '已核销' : '待核销') + '</text></div>' +
          '<div class="mp-cardrow between" style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)">' +
          '<text class="t-cap">会员卡号</text><text class="num" style="font-size:14px;letter-spacing:.08em;color:var(--ink)">' + r.card + '</text>' +
          ic('chevR', 'ink', 28, .45) + '</div></div>';
      });
      h += '<button class="btn ghost block press" data-go="m-promos">看看近期活动</button>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 近期活动 ============================ */
  page('m-promos', {
    noNav: false, title: '近期活动', noTab: true, nav: { back: true, fallback: 'm-home' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      D.promos.forEach(function (p, i) {
        h += '<div class="card press" style="padding:0;overflow:hidden;margin-bottom:var(--s3)" data-act="claimPromo" data-i="' + i + '">';
        if (p.img) h += img(p.img, '', 'width:100%;height:132px');
        else h += '<div style="height:132px;background:linear-gradient(135deg,#0e3a6e,#1d5fa8);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;text-align:center">' +
          '<text style="color:#fff;font-size:17px;font-weight:700">' + p.title + '</text>' +
          '<text style="color:rgba(255,255,255,.8);font-size:12px;margin-top:6px">' + p.sub + '</text></div>';
        h += '<div style="padding:14px 16px">' +
          (p.img ? '<div class="t-head" style="font-size:15px">' + p.title + '</div><div class="t-cap" style="margin-top:4px">' + p.sub + '</div>' : '') +
          '<div class="row wrap" style="gap:6px;margin-top:8px"><text class="badge grey">' + p.quotaText + '</text>' +
          '<text class="badge ok">可领取</text></div></div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 卧室案例 ============================ */
  page('m-cases', {
    noNav: false, title: '真实业主家', noTab: true, nav: { back: true, fallback: 'm-home' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)"><div class="grid2">';
      D.cases.forEach(function (c, i) {
        h += '<div class="gcell card press" style="padding:0;overflow:hidden" data-go="m-case-detail:' + i + '">' +
          img(c.img, 'thumb') + '<div class="gcell-body"><div class="t-head ellipsis2" style="font-size:13.5px">' + c.title + '</div>' +
          '<div class="t-cap" style="margin-top:3px">' + c.sub + '</div></div></div>';
      });
      h += '</div><div style="height:24px"></div></div>';
      return h;
    }
  });

  page('m-case-detail', {
    noNav: false, title: '案例详情', noTab: true, nav: { back: true, fallback: 'm-cases' },
    render: function (q) {
      var c = D.cases[q.id] || D.cases[0];
      var h = '<div class="pad" style="padding-top:var(--s3)">' +
        '<div class="card" style="padding:0;overflow:hidden">' + img(c.img, '', 'width:100%;height:220px') + '</div>' +
        '<div class="card" style="margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="t-title" style="font-size:19px">' + c.title + '</div>' +
        '<text class="t-cap" style="display:block;margin-top:6px">' + c.sub + ' · ' + c.loc + '</text>' +
        '<div style="height:1px;background:var(--line);margin:14px 0"></div>' +
        '<div class="t-sec" style="line-height:1.9">业主主卧 3.6 米开间，选了珞容 1.8m 配实木床架。试睡两周后反馈腰部支撑明显改善，老人偶尔也来躺。同款可到店体验。</div></div>' +
        '<div class="card" style="margin-top:var(--s3);padding:16px;display:flex;gap:12px;align-items:center" data-go="m-product:p01">' +
        img('assets/products/p01.jpg', '', 'width:56px;height:56px;border-radius:10px') +
        '<div class="flex1"><div class="t-body" style="font-size:14px">珞容 Elegant Courtesy</div>' +
        '<div class="t-cap">案例同款 · 可预约试睡</div></div>' + ic('chevR', 'ink', 28, .4) + '</div>' +
        '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ VR 全景展厅 ============================ */
  var VR = { idx: 18, base: 18, drag: false, x0: 0, timer: null };
  page('m-vr', {
    noNav: false, title: '全景展厅', noTab: true, bare: true, nav: { back: true, fallback: 'm-home', light: false },
    render: function () {
      var frames = 36;
      var h = '<div style="position:relative;height:100%;background:#0B2A4E">';
      h += '<div id="vrStage" style="position:absolute;left:0;right:0;top:0;bottom:96px;overflow:hidden;background:#08172A">' +
        '<div id="vrFrame" style="position:absolute;inset:0;background-image:url(assets/vr/f' + String(VR.idx).padStart(2, '0') + '.jpg);' +
        'background-size:cover;background-position:center;transition:background-image .08s linear"></div>' +
        '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,20,38,.35),transparent 22%,transparent 70%,rgba(6,20,38,.55))"></div>' +
        '<div style="position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:6px;background:rgba(6,20,38,.5);padding:5px 10px;border-radius:99px">' +
        ic('image', 'white', 24) + '<text style="color:#fff;font-size:11px;letter-spacing:.06em">360° 实景</text></div>' +
        '<div id="vrHint" style="position:absolute;left:50%;bottom:20px;transform:translateX(-50%);background:rgba(6,20,38,.55);padding:7px 14px;border-radius:99px;display:flex;align-items:center;gap:6px">' +
        ic('swap', 'white', 24) + '<text style="color:#fff;font-size:11.5px">按住左右拖动 · 转一圈看全店</text></div>' +
        '</div>';

      h += '<div style="position:absolute;left:0;right:0;bottom:0;height:96px;background:#0B2A4E;padding:10px 14px 0">' +
        '<div class="row" style="gap:8px;overflow-x:auto;padding-bottom:10px">';
      D.store.scenes.forEach(function (s, i) {
        h += '<div class="chip press' + (i === 0 ? ' on' : '') + '" style="flex:0 0 auto;border-color:rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff" data-act="vrScene" data-i="' + i + '">' + s + '</div>';
      });
      h += '</div><div class="between"><text style="color:rgba(255,255,255,.6);font-size:11px">' + D.store.short + ' · 实拍</text>' +
        '<div class="row" style="gap:6px" data-act="vrShare">' + ic('share', 'white', 26) +
        '<text style="color:#fff;font-size:12px">分享给客户</text></div></div></div>';
      h += '</div>';
      return h;
    },
    mounted: function () {
      var stage = document.getElementById('vrStage');
      var frame = document.getElementById('vrFrame');
      if (!stage || !frame) return;
      var frames = 36;
      function paint() {
        frame.style.backgroundImage = 'url(assets/vr/f' + String(((VR.idx % frames) + frames) % frames).padStart(2, '0') + '.jpg)';
      }
      function down(e) {
        VR.drag = true; VR.x0 = (e.touches ? e.touches[0].clientX : e.clientX);
        var hint = document.getElementById('vrHint'); if (hint) hint.style.opacity = '0';
        clearInterval(VR.timer);
      }
      function move(e) {
        if (!VR.drag) return;
        var x = (e.touches ? e.touches[0].clientX : e.clientX);
        var d = Math.round((VR.x0 - x) / 8);
        if (d) { VR.idx = VR.base + d; VR.x0 = x; VR.base = VR.idx; paint(); e.preventDefault(); }
      }
      function up() {
        if (!VR.drag) return;
        VR.drag = false; VR.base = VR.idx;
      }
      stage.addEventListener('mousedown', down);
      stage.addEventListener('touchstart', down, { passive: true });
      document.addEventListener('mousemove', move);
      document.addEventListener('touchmove', move, { passive: false });
      document.addEventListener('mouseup', up);
      document.addEventListener('touchend', up);
      /* 静止 3 秒后自动慢转 */
      clearInterval(VR.timer);
      var last = Date.now();
      stage.addEventListener('mousemove', function () { last = Date.now(); });
      VR.timer = setInterval(function () {
        if (VR.drag || Date.now() - last < 2600) return;
        VR.idx += 1; VR.base = VR.idx; paint();
      }, 900);
    }
  });

  /* ============================ 隐私与注销 ============================ */
  page('m-privacy', {
    noNav: false, title: '隐私与注销', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s5);display:flex;gap:12px;align-items:center;background:var(--accent-soft);border-color:var(--accent-line)">' +
        ic('shield', 'accent', 44) + '<div><div class="t-head" style="font-size:15px">隐私与注销</div>' +
        '<div class="t-cap">个人信息权利</div></div></div>';
      h += '<div class="card" style="padding:0;overflow:hidden;margin-top:var(--s4)">';
      var rows1 = [
        { icon: 'doc', t: '隐私政策', s: '查看个人信息收集与使用规则', act: 'policy' },
        { icon: 'bell', t: '消息通知授权', s: '接收订单进度与顾问关怀提醒', tog: true },
        { icon: 'trash', t: '清理缓存', s: '本地缓存 12 项 · 约 86 KB', act: 'cache' }
      ];
      rows1.forEach(function (r, i) {
        h += '<div class="between press" style="padding:14px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '"' + (r.act ? ' data-act="' + r.act + '"' : '') + '>' +
          '<div class="row" style="gap:10px">' + ic(r.icon, 'accent', 36) +
          '<div><div class="t-body" style="font-size:14px">' + r.t + '</div>' +
          '<div class="t-cap">' + r.s + '</div></div></div>' +
          (r.tog ? '<div class="switch on" data-act="msgAuth"></div>' : ic('chevR', 'ink', 32, .45)) + '</div>';
      });
      h += '</div>';
      h += '<div class="card" style="padding:0;overflow:hidden;margin-top:var(--s4)">' +
        '<div class="between press" style="padding:14px 16px" data-act="deleteAcc">' +
        '<div class="row" style="gap:10px">' + ic('close', 'ink', 36, .45) +
        '<div><div class="t-body" style="font-size:14px;color:var(--danger)">注销账号</div>' +
        '<div class="t-cap">注销后账号数据将被清除且不可恢复</div></div></div>' + ic('chevR', 'ink', 32, .45) + '</div></div>';
      h += '<text class="t-cap" style="display:block;text-align:center;margin-top:20px">依据《个人信息保护法》，您可随时查阅、更正或删除个人信息</text>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 资料 / 设置等简页 ============================ */
  function simpleForm(title, fallback, fields) {
    return {
      noNav: false, title: title, noTab: true, nav: { back: true, fallback: fallback },
      render: function () {
        var h = '<div class="pad" style="padding-top:var(--s3)">';
        fields.forEach(function (f) {
          h += '<div class="field"><text class="field-label">' + f[0] + '</text>' +
            (f[2] === 'ro' ? '<div class="picker-val"><text style="color:var(--ink-3)">' + f[1] + '</text></div>'
              : '<input class="input" value="' + f[1] + '">') + '</div>';
        });
        h += '<button class="btn block press" style="margin-top:var(--s5)" data-act="saveInfo">保存</button>';
        h += '<div style="height:24px"></div></div>';
        return h;
      }
    };
  }

  page('m-profile', simpleForm('编辑资料', 'm-mine', [['称呼', '李女士'], ['手机号', '138****6688', 'ro'], ['生日', '1988-06-12'], ['常用门店', '苏州园区红星美凯龙精品馆']]));
  page('m-onboard', simpleForm('完善会员资料', 'm-mine', [['称呼', '李女士'], ['手机号', '138****6688']]));
  page('m-address', simpleForm('收货地址', 'm-mine', [['收货人', '李女士'], ['手机号', '138****6688'], ['地址', '苏州工业园区湖东 · 演示地址']]));

  page('m-brand', {
    noNav: false, title: '关于丝涟', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      return '<div class="pad" style="padding-top:var(--s3)">' +
        '<div class="card" style="padding:0;overflow:hidden">' + img('assets/sealy/banner.jpg', '', 'width:100%;height:180px') + '</div>' +
        '<div class="card" style="margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="t-title" style="font-size:19px">丝涟 · Sealy</div>' +
        '<div class="t-sec" style="margin-top:10px;line-height:1.95">1881 年创立于美国，140 余年专注睡眠支撑。丝涟的专利弹簧结构根据人体曲线分区承托，是很多家庭的第一张「不塌」的床垫。</div>' +
        '<div style="height:1px;background:var(--line);margin:16px 0"></div>' +
        '<div class="between"><text class="t-cap">门店</text><text class="t-sec">' + D.store.short + '</text></div>' +
        '<div class="between" style="margin-top:8px"><text class="t-cap">顾问</text><text class="t-sec">' + D.advisor.name + ' · ' + D.advisor.phone + '</text></div></div>' +
        '<div style="height:24px"></div></div>';
    }
  });

  page('m-subscribe', {
    noNav: false, title: '提醒设置', noTab: true, nav: { back: true, fallback: 'm-msg' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s5);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="t-head" style="font-size:15px">消息提醒</div>' +
        '<div class="t-cap" style="margin-top:6px;line-height:1.7">开启后，订单进度、预约确认、活动到期会通过微信服务通知提醒你。</div></div>';
      h += '<div class="card" style="padding:0;overflow:hidden;margin-top:var(--s4)">';
      [['订单进度', true], ['预约确认', true], ['活动与积分到期', true], ['顾问关怀', false]].forEach(function (r, i) {
        h += '<div class="between" style="padding:14px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<text class="t-body" style="font-size:14px">' + r[0] + '</text>' +
          '<div class="switch' + (r[1] ? ' on' : '') + '"></div></div>';
      });
      h += '</div><div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 登录 ============================ */
  page('m-login', {
    noNav: true, noTab: true, title: '登录',
    render: function () {
      return '<div class="status-space" style="height:54px"></div>' +
        '<div style="padding:0 24px">' +
        '<div class="row" style="gap:10px;margin-top:20px">' + img('assets/sealy/logo.png', '', 'width:34px;height:28px;background-size:contain') +
        '<text class="eyebrow" style="color:var(--ink-3)">SEALY · MEMBER</text></div>' +
        '<div class="t-title" style="font-size:26px;margin-top:26px;line-height:1.35">欢迎回到<br>丝涟会员</div>' +
        '<div class="t-sec" style="margin-top:10px">登录后可看会员积分、预约与订单</div>' +
        '<div class="card" style="margin-top:26px;padding:16px">' +
        '<div class="row" style="gap:10px">' + ic('shield', 'accent', 32) +
        '<text class="t-cap" style="flex:1;line-height:1.7">为保障您的权益，登录前请阅读《隐私政策》与《会员服务协议》</text></div></div>' +
        '<button class="btn block press" style="margin-top:20px" data-act="login">微信一键登录</button>' +
        '<div class="t-cap tc" style="margin-top:14px">登录即表示同意上述条款</div>' +
        '</div>';
    }
  });

  /* ============================ 全局动作 ============================ */
  window.ACT = window.ACT || {};
  Object.assign(window.ACT, {
    nav: function () { U.toast('已唤起微信内置地图 · 演示环境不可跳转'); },
    call: function () { U.sheet('联系顾问', '<div class="tc" style="padding:8px 0 20px"><div class="t-head" style="font-size:20px">' + D.advisor.name + '</div>' +
      '<div class="t-cap" style="margin-top:6px">' + D.advisor.phone + '</div></div>' +
      '<button class="btn block press" data-close="1">拨打</button>'); },
    storeDetail: function () { U.go('s-store'); },
    advisorQr: function () {
      U.sheet('添加顾问微信', '<div class="tc" style="padding:10px 0 6px">' +
        '<div style="width:170px;height:170px;margin:0 auto;border-radius:12px;background:#fff;border:1px solid var(--line);display:grid;place-items:center">' +
        qrSvg() + '</div>' +
        '<div class="t-head" style="margin-top:12px">' + D.advisor.name + ' · ' + D.advisor.title + '</div>' +
        '<div class="t-cap" style="margin-top:4px">长按识别或扫码添加</div></div>');
    },
    promo: function (d) {
      var p = D.promos[Number(d.i)];
      U.sheet(p.title, (p.img ? '<div style="border-radius:12px;overflow:hidden">' + img(p.img, '', 'width:100%;height:150px') + '</div>' : '') +
        '<div class="t-sec" style="margin:12px 0 8px">' + p.sub + '</div>' +
        '<div class="row" style="gap:6px;margin-bottom:10px"><text class="badge grey">' + p.quotaText + '</text><text class="badge ok">可领取</text></div>' +
        '<button class="btn block press" data-close="1">领取活动</button>');
    },
    claimPromo: function () { U.toast('已领取，到店出示卡号核销'); },
    exchange: function (d) { U.toast('兑换成功：' + d.name + '，到店出示卡号领取'); },
    toggleFav: function (d) {
      var i = D.favs.indexOf(d.id);
      if (i >= 0) { D.favs.splice(i, 1); U.toast('已取消收藏'); } else { D.favs.push(d.id); U.toast('已收藏'); }
      U.render();
    },
    unfav: function (d) { window.ACT.toggleFav(d); },
    plCat: function (d) { window.PL.cat = d.v; window.PL.series = ''; U.render(); },
    plSeries: function (d) { window.PL.series = d.v; U.render(); },
    plClear: function () { window.PL.kw = ''; U.render(); },
    plReset: function () { window.PL.cat = '床垫'; window.PL.series = ''; window.PL.kw = ''; U.render(); },
    ptSeg: function (d) { PT.seg = Number(d.v); U.render(); },
    abDate: function (d) { AB.date = '2026-' + d.v; U.render(); },
    abTime: function (d) { AB.time = d.v; U.render(); },
    abMinus: function () { AB.people = Math.max(1, AB.people - 1); U.render(); },
    abPlus: function () { AB.people = Math.min(6, AB.people + 1); U.render(); },
    abSubmit: function () { U.toast('预约已提交，顾问会尽快致电确认'); },
    cancelAp: function () { U.toast('已取消预约'); },
    clearMsg: function () { D.unread = 0; D.messages.forEach(function (m) { m.unread = false; }); U.toast('已清空'); U.render(); },
    policy: function () {
      U.sheet('隐私政策', ['我们收集什么|称呼、手机号、到店与购买记录，用于会员权益与服务跟进。',
        '怎么用|仅在门店服务范围内使用，不向第三方出售。',
        '保存多久|账号存续期间保存，注销后 7 个工作日内清除。',
        '你的权利|可随时查阅、更正、导出或删除个人信息。'].map(function (s) {
          var a = s.split('|');
          return '<div style="margin-bottom:14px"><div class="t-body" style="font-weight:600;font-size:13.5px">' + a[0] + '</div>' +
            '<div class="t-sec" style="margin-top:4px">' + a[1] + '</div></div>';
        }).join('') + '<button class="btn block press" data-close="1">我已阅读</button>');
    },
    cache: function () { U.toast('已清理 12 项缓存，账号数据已保留'); },
    msgAuth: function () { U.toast('已切换消息通知'); },
    deleteAcc: function () { U.toast('演示环境不执行注销'); },
    saveInfo: function () { U.toast('已保存'); },
    login: function () { U.toast('演示环境：已模拟登录成功'); },
    vrScene: function (d) { U.toast('已切换到「' + D.store.scenes[Number(d.i)] + '」'); },
    vrShare: function () {
      U.sheet('分享给客户', '<div class="card" style="padding:14px;display:flex;gap:12px;align-items:center">' +
        img('assets/vr/f18.jpg', '', 'width:52px;height:52px;border-radius:8px') +
        '<div><div class="t-body" style="font-size:13.5px">' + D.store.short + ' · 全景展厅</div>' +
        '<div class="t-cap">点开就能逛，不用装 App</div></div></div>' +
        '<button class="btn block press" style="margin-top:14px" data-close="1">发送给朋友</button>');
    },
    delOrder: function () { U.toast('演示环境不执行删除'); },
    logout: function () { U.toast('演示环境不执行退出'); }
  });

  function qrSvg() {
    var s = '<svg width="130" height="130" viewBox="0 0 29 29" shape-rendering="crispEdges">';
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var y = 0; y < 29; y++) for (var x = 0; x < 29; x++) {
      var corner = (x < 7 && y < 7) || (x > 21 && y < 7) || (x < 7 && y > 21);
      if (corner) continue;
      if (rnd() > .52) s += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#0F2540"/>';
    }
    [[0, 0], [22, 0], [0, 22]].forEach(function (c) {
      s += '<rect x="' + c[0] + '" y="' + c[1] + '" width="7" height="7" fill="#0F2540"/>' +
        '<rect x="' + (c[0] + 1) + '" y="' + (c[1] + 1) + '" width="5" height="5" fill="#fff"/>' +
        '<rect x="' + (c[0] + 2) + '" y="' + (c[1] + 2) + '" width="3" height="3" fill="#0F2540"/>';
    });
    return s + '</svg>';
  }
})();
