/* ============================================================
   员工端：睡眠顾问工作台 / 核销台 / 安装派单
   ============================================================ */
(function () {
  var U = window.UI, D = window.DATA;
  var page = U.page, ic = U.ic, img = U.img, money = U.money, esc = U.esc;

  /* 输入缓存：静态页没有 setData，统一存这里 */
  var IN = window.IN = {};
  document.addEventListener('input', function (e) {
    var t = e.target.closest('[data-input]');
    if (t) IN[t.dataset.input] = t.value;
  });

  var STAGE_TONE = { '已成交': 'ok', '试睡中': 'blue', '跟进中': 'warn', '预约中': 'blue', '新客': 'grey' };

  function head(title, sub, right) {
    return '<div class="between" style="margin-bottom:var(--s3)"><div>' +
      '<text class="t-head" style="font-size:16px">' + title + '</text>' +
      (sub ? '<text class="t-cap" style="display:block;margin-top:2px">' + sub + '</text>' : '') +
      '</div>' + (right || '') + '</div>';
  }

  /* ============================ 今日待办 ============================ */
  var TD = { filter: 'all' };
  page('s-todo', {
    noNav: false, title: '今日待办', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var list = D.todos.filter(function (t) {
        if (TD.filter === 'overdue') return t.overdue;
        if (TD.filter === 'today') return !t.overdue;
        return true;
      });
      var overdue = D.todos.filter(function (t) { return t.overdue; }).length;
      var h = '<div class="pad" style="padding-top:var(--s3)">';

      h += '<div class="card" style="padding:var(--s4);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="between"><div><div class="t-head" style="font-size:15px">' + D.todos.length + ' 项待办</div>' +
        '<div class="t-cap" style="margin-top:2px">其中 ' + overdue + ' 项已超时，优先处理</div></div>' +
        ic('bell', 'accent', 40) + '</div></div>';

      h += '<div class="row" style="gap:8px;margin:var(--s4) 0">';
      [['all', '全部'], ['today', '今日'], ['overdue', '超时']].forEach(function (f) {
        h += '<div class="chip press' + (TD.filter === f[0] ? ' on' : '') + '" data-act="tdFilter" data-v="' + f[0] + '">' +
          f[1] + (f[0] === 'overdue' ? ' ' + overdue : '') + '</div>';
      });
      h += '</div>';

      list.forEach(function (t, i) {
        h += '<div class="card press stg" style="--i:' + i + ';padding:var(--s4);margin-bottom:var(--s3)" data-go="s-cdetail:k1">' +
          '<div class="between"><div class="row" style="gap:8px">' +
          '<span class="badge ' + (t.overdue ? 'danger' : 'blue') + '">' + t.kind + '</span>' +
          '<text class="t-cap">' + t.due + '</text></div>' +
          (t.overdue ? '<span class="badge danger">超时</span>' : '') + '</div>' +
          '<div class="t-head" style="font-size:15px;margin-top:8px">' + t.title + '</div>' +
          '<div class="t-cap" style="margin-top:4px;line-height:1.6">' + t.sub + '</div>' +
          '<div class="row" style="gap:8px;margin-top:12px">' +
          '<button class="btn sm press" style="flex:1;padding:10px" data-act="call">打电话</button>' +
          '<button class="btn ghost sm press" style="flex:1;padding:10px" data-act="doneTodo" data-id="' + t.id + '">标记完成</button>' +
          '</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 客户管理 ============================ */
  var CL = { q: '', stage: '全部', scope: 'mine' };
  page('s-clients', {
    noNav: false, title: '客户管理', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var isAdmin = U.S.role === 'admin';
      var stages = ['全部', '新客', '跟进中', '试睡中', '预约中', '已成交'];
      var list = D.clients.filter(function (c) {
        if (CL.stage !== '全部' && c.stage !== CL.stage) return false;
        if (CL.q && c.name.indexOf(CL.q) < 0 && c.phone.indexOf(CL.q) < 0) return false;
        return true;
      });
      var h = '<div class="pad" style="padding-top:var(--s2)">';

      h += '<div class="search-bar">' + ic('search', 'ink', 32, .4) +
        '<input class="search-input" placeholder="搜姓名 / 手机号" data-input="cl-q" value="' + esc(CL.q) + '">' +
        '<div class="search-clear press" data-act="clSearch">' + ic('chevR', 'ink', 22, .45) + '</div></div>';

      if (isAdmin) {
        h += '<div class="row" style="gap:8px;margin-top:10px">' +
          '<div class="chip press' + (CL.scope === 'mine' ? ' on' : '') + '" data-act="clScope" data-v="mine">我的客户 ' + D.clients.length + '</div>' +
          '<div class="chip press' + (CL.scope === 'all' ? ' on' : '') + '" data-act="clScope" data-v="all">全店客户 46</div></div>';
      }

      h += '<div class="row wrap" style="gap:8px;margin:var(--s3) 0">';
      stages.forEach(function (s) {
        h += '<div class="chip press' + (CL.stage === s ? ' on' : '') + '" data-act="clStage" data-v="' + s + '">' + s + '</div>';
      });
      h += '</div>';

      h += head('共 ' + list.length + ' 位', isAdmin && CL.scope === 'all' ? '管理员可见全店客户手机号' : '只显示归属你的客户',
        '<div class="press" style="display:flex;align-items:center;gap:2px;color:var(--accent)" data-act="addClient">' +
        ic('plus', 'accent', 26) + '<text class="t-cap" style="color:var(--accent)">新增</text></div>');

      list.forEach(function (c, i) {
        h += '<div class="card press stg" style="--i:' + i + ';padding:var(--s4);margin-bottom:var(--s2)" data-go="s-cdetail:' + c.id + '">' +
          '<div class="between"><div class="row" style="gap:10px">' +
          '<div class="avatar" style="width:38px;height:38px;font-size:14px">' + c.name.charAt(0) + '</div>' +
          '<div><div class="row" style="gap:6px"><text class="t-head" style="font-size:14.5px">' + c.name + '</text>' +
          '<span class="badge grey" style="font-size:10px">' + c.level + '</span>' +
          (c.today ? '<span class="badge warn" style="font-size:10px">今日</span>' : '') + '</div>' +
          '<div class="t-cap" style="margin-top:2px">' + c.phone + '</div></div></div>' +
          '<span class="badge ' + (STAGE_TONE[c.stage] || 'grey') + '">' + c.stage + '</span></div>' +
          '<div class="t-cap" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)">' + c.last + '</div>' +
          '<div class="row wrap" style="gap:5px;margin-top:6px">' +
          c.tags.map(function (t) { return '<span class="badge grey" style="font-size:10px">' + t + '</span>'; }).join('') +
          '</div></div>';
      });
      if (!list.length) h += '<div class="card tc" style="padding:30px"><text class="t-cap">没有匹配的客户</text></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 客户详情 ============================ */
  page('s-cdetail', {
    noNav: false, title: '客户详情', noTab: true, nav: { back: true, fallback: 's-clients' },
    render: function (q) {
      var c = D.clients.filter(function (x) { return x.id === q.id; })[0] || D.clients[0];
      var h = '<div class="pad" style="padding-top:var(--s3)">';

      h += '<div class="dark-card" style="padding:var(--s5)"><div style="position:relative">' +
        '<div class="row" style="gap:12px"><div class="avatar" style="width:46px;height:46px">' + c.name.charAt(0) + '</div>' +
        '<div class="flex1"><div class="row" style="gap:6px"><text class="t-head" style="color:#fff;font-size:17px">' + c.name + '</text>' +
        '<span class="badge gold">' + c.level + '</span></div>' +
        '<div class="t-cap" style="color:rgba(255,255,255,.6);margin-top:2px">' + c.phone + ' · 归属 ' + c.owner + '</div></div>' +
        '<span class="badge" style="background:rgba(255,255,255,.16);color:#fff">' + c.stage + '</span></div>' +
        '<div style="height:1px;background:rgba(255,255,255,.14);margin:14px 0"></div>' +
        '<div class="row" style="gap:6px;flex-wrap:wrap">' +
        c.tags.map(function (t) { return '<span class="badge" style="background:rgba(255,255,255,.13);color:rgba(255,255,255,.86)">' + t + '</span>'; }).join('') +
        '</div></div></div>';

      h += '<div class="row" style="gap:8px;margin-top:var(--s3)">' +
        '<button class="btn ghost sm press" style="flex:1;padding:11px" data-act="call">' + ic('phone', 'accent', 28) + '电话</button>' +
        '<button class="btn ghost sm press" style="flex:1;padding:11px" data-act="wechat">' + ic('send', 'accent', 28) + '发消息</button>' +
        '<button class="btn sm press" style="flex:1;padding:11px" data-act="addFollow">' + ic('edit', 'white', 28) + '记跟进</button></div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:10px">最近订单</div>';
      D.orders.slice(0, 2).forEach(function (o) {
        h += '<div class="between" style="padding:8px 0">' +
          '<div><div class="t-body" style="font-size:13.5px">' + o.title + '</div>' +
          '<div class="t-cap">' + o.no + ' · ' + o.date.slice(0, 10) + '</div></div>' +
          '<div style="text-align:right"><div class="num" style="font-size:13.5px">￥' + money(o.amount) + '</div>' +
          '<span class="badge ' + o.tone + '" style="font-size:10px;margin-top:3px">' + o.status + '</span></div></div>';
      });
      h += '</div>';

      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:10px">跟进记录</div>';
      [['12-11 10:20', '到店试睡 1.5 小时，偏好偏硬款，对帝珏 1.8m 有意向', '高政'],
      ['12-08 15:30', '成交珞容 1.8m，约定 12-18 上午安装', '高政'],
      ['11-28 09:10', '电话回访，反馈睡眠改善明显', '高政']].forEach(function (r, i) {
        h += '<div style="padding:10px 0;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<div class="between"><text class="t-cap">' + r[0] + '</text><text class="t-cap">' + r[2] + '</text></div>' +
          '<div class="t-sec" style="margin-top:4px;font-size:13px;line-height:1.6">' + r[1] + '</div></div>';
      });
      h += '</div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 核销台 ============================ */
  var VF = { q: '', result: false };
  page('s-verify', {
    noNav: false, title: '活动核销台', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s4);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="row" style="gap:8px">' + ic('medal', 'accent', 36) +
        '<text class="t-head" style="font-size:14.5px">输入卡号或手机号，核销会员领的活动</text></div>' +
        '<div class="t-cap" style="margin-top:6px">会员到店报卡号 → 这里搜到 → 点核销，流水自动记录</div></div>';

      h += '<div class="search-bar" style="margin-top:var(--s4)">' + ic('search', 'ink', 32, .4) +
        '<input class="search-input" placeholder="卡号 / 手机号后四位" data-input="vf-q" value="' + esc(VF.q) + '">' +
        '<div class="search-clear press" data-act="vfSearch">' + ic('chevR', 'ink', 22, .45) + '</div></div>';

      if (VF.result) {
        var m = D.member;
        h += '<div class="card" style="margin-top:var(--s4);padding:var(--s4)">' +
          '<div class="row" style="gap:10px"><div class="avatar" style="width:40px;height:40px">' + m.initial + '</div>' +
          '<div class="flex1"><div class="t-head" style="font-size:15px">' + m.name + ' <span class="badge gold">' + m.level + '</span></div>' +
          '<div class="t-cap">' + m.cardNo + ' · ' + m.phone + '</div></div>' +
          '<span class="badge ok">已识别</span></div>';
        h += '<div style="height:1px;background:var(--line);margin:12px 0"></div>';
        h += '<div class="between"><text class="t-cap">待核销活动</text><text class="t-cap">1 张</text></div>';
        h += '<div style="margin-top:8px;padding:12px;border-radius:10px;background:var(--panel)">' +
          '<div class="t-body" style="font-size:14px">到店试睡 · 送寝具深度清洁</div>' +
          '<div class="t-cap" style="margin-top:4px">凭证号 V20261209001 · 12-09 领取 · 有效期至 12-31</div></div>';
        h += '<button class="btn block press" style="margin-top:14px" data-act="doVerify">确认核销</button></div>';

        h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
          '<div class="t-head" style="font-size:14px;margin-bottom:8px">本月核销流水</div>';
        [['12-12 16:20', '金卡专享 8.8 折', '高政', '已核销'], ['12-09 11:05', '到店试睡礼遇', '高政', '已核销'], ['12-05 15:40', '以旧换新登记', '陆敏', '已核销']]
          .forEach(function (r, i) {
            h += '<div class="between" style="padding:9px 0;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
              '<div><div class="t-body" style="font-size:13px">' + r[1] + '</div>' +
              '<div class="t-cap">' + r[0] + ' · ' + r[2] + '</div></div>' +
              '<span class="badge ok" style="font-size:10px">' + r[3] + '</span></div>';
          });
        h += '</div>';
      } else {
        h += '<div class="card tc" style="margin-top:var(--s4);padding:32px 20px">' +
          ic('search', 'ink', 44, .25) +
          '<text class="t-cap" style="display:block;margin-top:10px">输入卡号或手机号后四位开始查询</text>' +
          '<text class="t-cap" style="display:block;margin-top:4px;color:var(--accent)">演示：试试 SL 8800 2026 或 6688</text></div>';
      }
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 售后工单 ============================ */
  page('s-ashandle', {
    noNav: false, title: '售后与安装', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += head('售后工单', '共 ' + D.tickets.length + ' 单 · 2 单未结案');
      D.tickets.forEach(function (t, i) {
        h += '<div class="card press" style="padding:var(--s4);margin-bottom:var(--s2)" data-go="s-odetail:tk1">' +
          '<div class="between"><text class="t-head" style="font-size:14.5px">' + t.type + '</text>' +
          '<span class="badge ' + (t.status === '已完成' ? 'ok' : 'warn') + '">' + t.status + '</span></div>' +
          '<div class="t-cap" style="margin-top:4px">' + t.no + ' · ' + t.client + ' · ' + t.date + '</div>' +
          '<div class="t-cap" style="margin-top:4px">派给 ' + t.assignee + ' · ' + t.addr + '</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('s-odetail', {
    noNav: false, title: '工单详情', noTab: true, nav: { back: true, fallback: 's-ashandle' },
    render: function () {
      var t = D.tickets[0];
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s4)">' +
        '<div class="between"><text class="t-head" style="font-size:16px">' + t.type + '</text>' +
        '<span class="badge warn">' + t.status + '</span></div>' +
        '<div class="t-cap" style="margin-top:6px">' + t.no + ' · ' + t.date + ' 创建</div></div>';
      h += '<div class="card" style="margin-top:var(--s3);padding:0;overflow:hidden">';
      [['客户', t.client], ['联系', '137****5521'], ['地址', t.addr], ['派给', t.assignee], ['来源订单', 'SL20261120007']].forEach(function (r, i) {
        h += '<div class="between" style="padding:12px 16px;' + (i ? 'border-top:1px solid var(--line)' : '') + '">' +
          '<text class="t-cap">' + r[0] + '</text><text class="t-sec" style="max-width:66%;text-align:right">' + r[1] + '</text></div>';
      });
      h += '</div>';
      h += '<div class="card" style="margin-top:var(--s3);padding:var(--s4)">' +
        '<div class="t-head" style="font-size:14px;margin-bottom:8px">处理记录</div>' +
        '<div class="t-sec" style="line-height:1.8">· 12-05 客户反馈床垫偏软，希望上门调整<br>· 12-05 已派单给王师傅，约 12-07 上门<br>· 12-07 上门完成翻转，客户确认</div></div>';
      h += '<div class="row" style="gap:8px;margin-top:var(--s4)">' +
        '<button class="btn ghost press" style="flex:1" data-act="call">联系客户</button>' +
        '<button class="btn press" style="flex:1" data-act="closeTicket">结案</button></div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  page('s-notify-logs', {
    noNav: false, title: '通知记录', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += head('推送记录', '近 7 天 · 共 12 条');
      [['12-12 09:00', '周先生', '试睡提醒', '已送达'], ['12-11 18:30', '李女士', '安装预约确认', '已送达'],
      ['12-10 10:00', '吴女士', '生日关怀', '已送达'], ['12-09 11:20', '陈女士', '上门量尺确认', '未读']].forEach(function (r) {
        h += '<div class="card" style="padding:14px 16px;margin-bottom:8px">' +
          '<div class="between"><div class="t-body" style="font-size:13.5px">' + r[2] + '</div>' +
          '<span class="badge ' + (r[3] === '已送达' ? 'ok' : 'grey') + '" style="font-size:10px">' + r[3] + '</span></div>' +
          '<div class="t-cap" style="margin-top:4px">' + r[0] + ' · ' + r[1] + '</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 安装派单 ============================ */
  page('i-work', {
    noNav: false, title: '我的派单', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var isAdmin = U.S.role === 'admin';
      var h = '<div class="pad" style="padding-top:var(--s3)">';
      h += '<div class="card" style="padding:var(--s4);background:var(--accent-soft);border-color:var(--accent-line)">' +
        '<div class="between"><div><div class="t-head" style="font-size:15px">' + (isAdmin ? '全店安装单 3 单' : '我有 2 单待处理') + '</div>' +
        '<div class="t-cap" style="margin-top:2px">' + (isAdmin ? '管理员视角：含已派给师傅的单' : '只看指派给自己的，看不到其他客户') + '</div></div>' +
        ic('truck', 'accent', 40) + '</div></div>';

      h += '<div class="row" style="gap:8px;margin:var(--s4) 0">' +
        '<div class="chip on press">待上门 2</div><div class="chip press">已完成 1</div></div>';

      [['珞容 · 1.8m × 2.0m', '李女士 · 138****6688', '12-18 10:30-12:00', '工业园区湖东 · 演示地址', '待上门'],
      ['帝珏 · 1.5m × 2.0m', '徐先生 · 186****3345', '12-16 14:00-15:30', '姑苏区平江路 · 演示地址', '待上门'],
      ['卓云 · 1.8m × 2.0m', '郑先生 · 133****7788', '12-06 09:30-11:00', '吴中区 · 演示地址', '已完成']].forEach(function (r, i) {
        h += '<div class="card" style="padding:var(--s4);margin-bottom:var(--s2)">' +
          '<div class="between"><text class="t-head" style="font-size:14.5px">' + r[0] + '</text>' +
          '<span class="badge ' + (r[4] === '已完成' ? 'ok' : 'warn') + '">' + r[4] + '</span></div>' +
          '<div class="t-cap" style="margin-top:6px">' + r[1] + '</div>' +
          '<div class="t-cap" style="margin-top:3px">' + r[2] + ' · ' + r[3] + '</div>' +
          (r[4] === '待上门' ? '<div class="row" style="gap:8px;margin-top:12px">' +
            '<button class="btn ghost sm press" style="flex:1;padding:10px" data-act="nav">导航</button>' +
            '<button class="btn sm press" style="flex:1;padding:10px" data-act="finishInstall">完成打卡</button></div>' : '') +
          '</div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 动作 ============================ */
  Object.assign(window.ACT, {
    tdFilter: function (d) { TD.filter = d.v; U.render(); },
    doneTodo: function () { U.toast('已标记完成'); },
    clSearch: function () { CL.q = IN['cl-q'] || ''; U.render(); },
    clStage: function (d) { CL.stage = d.v; U.render(); },
    clScope: function (d) { CL.scope = d.v; U.toast(d.v === 'all' ? '管理员可查看全店客户' : '只看归属自己的客户'); U.render(); },
    addClient: function () { U.toast('演示环境：新增客户'); },
    wechat: function () { U.toast('已打开微信会话 · 演示环境不跳转'); },
    addFollow: function () { U.sheet('记跟进', '<div class="field"><text class="field-label">跟进内容</text><input class="input" placeholder="如：到店试睡，偏好偏硬款"></div><button class="btn block press" style="margin-top:16px" data-close="1">保存</button>'); },
    vfSearch: function () {
      var q = (IN['vf-q'] || '').replace(/\s/g, '');
      VF.result = !!(q && (q.indexOf('8800') >= 0 || q.indexOf('6688') >= 0));
      VF.q = IN['vf-q'] || '';
      U.render();
      if (!VF.result) U.toast('没查到，试试 SL 8800 2026 或 6688');
    },
    doVerify: function () { U.toast('核销成功，流水已记录'); },
    closeTicket: function () { U.toast('已结案'); },
    finishInstall: function () { U.toast('已打卡，安装完成'); }
  });
})();
