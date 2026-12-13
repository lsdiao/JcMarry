/* ============================================================
   顾客端页面
   ============================================================ */
(function () {
  var U = window.UI, D = window.DATA;
  var page = U.page, ic = U.ic, img = U.img, money = U.money, esc = U.esc;

  function prods() { return window.DATA_PRODUCTS || []; }
  function priceText(p) {
    return '¥' + money(p.price[0]) + ' – ' + money(p.price[1]);
  }
  function byId(id) { return prods().filter(function (p) { return p.id === id; })[0]; }

  /* ============================ 首页 ============================ */
  page('m-home', {
    noNav: true, tab: 'm-home', title: '首页',
    render: function () {
      var a = D.advisor, st = D.store, n = prods().length;
      var h = '';
      h += '<div class="status-space" style="height:54px"></div>';
      h += '<div class="pad" style="padding-top:var(--s2)">';

      /* 品牌 Banner */
      h += '<div class="stg press" style="--i:0;margin-top:var(--s2);border-radius:var(--r-md);overflow:hidden;' +
        'background:#0e3a6e;position:relative;height:196px">';
      h += '<x-image style="position:absolute;inset:0;background-image:url(assets/sealy/banner.jpg);background-size:cover;' +
        'background-position:center;opacity:.62"></x-image>';
      h += '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,32,60,.55),rgba(9,32,60,.15) 40%,rgba(9,32,60,.82))"></div>';
      h += '<div style="position:relative;padding:var(--s5)">';
      h += '<div class="row" style="gap:10px">' + img('assets/sealy/logo.png', '', 'width:30px;height:24px;background-size:contain') +
        '<text class="eyebrow" style="color:rgba(255,255,255,.66)">SEALY · MEMBER</text></div>';
      h += '</div>';
      h += '<div style="position:absolute;left:var(--s5);right:var(--s5);bottom:var(--s5)">';
      h += '<div style="font-size:26px;font-weight:600;color:#fff;letter-spacing:.06em;line-height:1.2">' +
        (D.brand.name || '丝涟') + '<span style="font-size:13px;letter-spacing:.2em;opacity:.8;margin-left:8px">' + D.brand.tagline + '</span></div>';
      h += '<div style="font-size:12px;color:rgba(255,255,255,.78);letter-spacing:.14em;margin-top:6px">' + D.brand.slogan + '</div>';
      h += '</div>';
      h += '<div class="sound-btn" style="position:absolute;left:auto;right:12px;top:12px;transform:none;width:30px;height:30px;border-radius:99px;' +
        'background:rgba(9,32,60,.42);display:flex;align-items:center;justify-content:center">' + ic('mute', 'white', 30) + '</div>';
      h += '</div>';

      /* 快捷入口 */
      h += '<div class="stg" style="--i:2;margin-top:var(--s6);display:flex">';
      D.quick.forEach(function (q) {
        h += '<div class="press" style="width:25%;display:flex;flex-direction:column;align-items:center;gap:var(--s2)" data-go="' + q.target + '">' +
          '<div style="width:52px;height:52px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--line);' +
          'display:flex;align-items:center;justify-content:center">' + ic(q.key, 'accent', 44) + '</div>' +
          '<text class="t-cap" style="color:var(--ink-2)">' + q.label + '</text></div>';
      });
      h += '</div>';

      /* 专属顾问 */
      h += '<div class="card stg" style="--i:3;margin-top:var(--s6);padding:var(--s4)">';
      h += '<div class="between press" data-act="advisorQr">' +
        '<div class="row"><div class="avatar" style="width:46px;height:46px">' + a.initial + '</div>' +
        '<div><div class="t-head">' + a.name + ' <span class="badge blue" style="margin-left:6px">专属顾问</span></div>' +
        '<div class="t-cap">' + a.title + ' · ' + a.store + '</div></div></div>' +
        '<div class="iconbtn press" style="width:40px;height:40px;background:var(--accent-soft);border-radius:999px" data-act="call">' +
        ic('phone', 'accent', 36) + '</div></div>';
      h += '<div style="height:1px;background:var(--line);margin:var(--s3) 0"></div>';
      h += '<div class="between press" data-act="advisorQr"><div class="row" style="gap:8px">' + ic('image', 'accent', 28) +
        '<text class="t-cap" style="color:var(--accent)">查看顾问微信二维码</text></div>' + ic('chevR', 'ink', 28, .45) + '</div>';
      h += '</div>';

      /* 门店 */
      h += '<div class="between stg" style="--i:4;margin-top:var(--s6);margin-bottom:var(--s3)">' +
        '<text class="t-head">门店地址</text>' +
        '<div class="press" style="display:flex;align-items:center" data-go="m-store"><text style="color:var(--ink-3);font-size:12px">全部门店</text>' +
        ic('chevR', 'ink', 28, .45) + '</div></div>';
      h += '<div class="stg" style="--i:5"><div class="card" style="margin-bottom:var(--s3);padding:var(--s4)">';
      h += '<div class="row press" style="align-items:flex-start;gap:var(--s3)" data-act="storeDetail">' +
        '<div style="width:38px;height:38px;border-radius:var(--r-sm);background:var(--accent-soft);display:flex;align-items:center;justify-content:center;flex:0 0 auto">' +
        ic('loc', 'accent', 40) + '</div>' +
        '<div class="flex1"><div class="t-head" style="font-size:15px">' + esc(st.name) + '</div>' +
        '<div class="t-cap" style="margin-top:4px;line-height:1.5;color:var(--ink-2)">' + st.addr + '</div></div>' +
        ic('chevR', 'ink', 28, .4) + '</div>';
      h += '<div class="row" style="gap:var(--s2);margin-top:var(--s3)">' +
        '<button class="btn ghost sm press" style="flex:1" data-act="nav">' + ic('loc', 'accent', 30) + ' 导航</button>' +
        '<button class="btn sm press showroom-btn" style="flex:1" data-go="m-vr">进入全景展厅 ' + ic('chevR', 'white', 28) + '</button>' +
        '</div></div></div>';

      /* 促销 */
      h += '<div class="between stg" style="--i:6;margin-top:var(--s6);margin-bottom:var(--s3)">' +
        '<text class="t-head">近期促销活动</text>' +
        '<div class="press" style="display:flex;align-items:center" data-go="m-promos"><text style="color:var(--ink-3);font-size:12px">全部</text>' +
        ic('chevR', 'ink', 28, .45) + '</div></div>';
      h += '<div class="grid2 stg" style="--i:7">';
      D.promos.forEach(function (p, i) {
        h += '<div class="gcell card press ' + (p.wide ? 'wide' : '') + '" style="padding:0;overflow:hidden" data-act="promo" data-i="' + i + '">';
        if (p.img) h += img(p.img, 'thumb');
        else h += '<div class="thumb thumb-ph"><text class="thumb-ph-title">' + p.title + '</text><text class="thumb-ph-sub">' + p.sub + '</text></div>';
        h += '<div class="gcell-body"><div class="t-head ellipsis2" style="font-size:14px">' + p.title + '</div>' +
          '<div class="row wrap" style="gap:5px;margin-top:4px">' + (p.quotaText ? '<text class="badge grey" style="font-size:10px">' + p.quotaText + '</text>' : '') + '</div></div></div>';
      });
      h += '</div>';

      /* 底部海报 */
      h += '<div class="poster-wrap stg" style="--i:8;margin-top:var(--s6)">' + img('assets/sealy/poster.jpg', 'poster-img') + '</div>';
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 产品列表 ============================ */
  var PL = { cat: '床垫', series: '', kw: '' };
  window.PL = PL;
  page('m-plist', {
    noNav: false, nav: { back: false }, tab: 'm-plist', title: '产品',
    render: function () {
      var all = prods();
      var cats = ['床垫', '枕头', '助眠产品'];
      var list = all.filter(function (p) {
        if (p.cat !== PL.cat) return false;
        if (PL.series && p.series !== PL.series) return false;
        if (PL.kw && p.name.indexOf(PL.kw) < 0 && p.series.indexOf(PL.kw) < 0) return false;
        return true;
      });
      var seriesSet = [];
      all.forEach(function (p) { if (p.cat === PL.cat && seriesSet.indexOf(p.series) < 0) seriesSet.push(p.series); });

      var h = '<div class="pad" style="padding-top:var(--s2)">';
      /* 搜索 */
      h += '<div class="search-bar stg" style="--i:0">' + ic('search', 'ink', 32, .4) +
        '<input class="search-input" placeholder="搜索产品名称 / 系列" value="' + esc(PL.kw) + '" data-input="pl-kw">' +
        (PL.kw ? '<div class="search-clear press" data-act="plClear">' + ic('close', 'ink', 22, .45) + '</div>' : '') + '</div>';

      /* 筛选 */
      h += '<div class="filter-panel card stg" style="--i:1"><div class="frow"><text class="flabel">分类</text><div class="fchips">';
      cats.forEach(function (c) {
        h += '<div class="fchip' + (c === PL.cat ? ' on' : '') + '" data-act="plCat" data-v="' + c + '">' + c + '</div>';
      });
      h += '</div></div>';
      h += '<div class="more open"><div class="more-in"><div class="frow"><text class="flabel">系列</text><div class="fchips">';
      h += '<div class="fchip' + (!PL.series ? ' on' : '') + '" data-act="plSeries" data-v="">全部</div>';
      seriesSet.forEach(function (s) {
        h += '<div class="fchip' + (s === PL.series ? ' on' : '') + '" data-act="plSeries" data-v="' + esc(s) + '">' + s + '</div>';
      });
      h += '</div></div></div></div></div>';

      /* 标题 */
      h += '<div class="between stg" style="--i:3;margin:var(--s4) 0 var(--s3)">' +
        '<div class="row" style="gap:6px"><text class="t-head">' + PL.cat + '</text>' +
        '<text class="t-cap">共 ' + list.length + ' 款</text></div>' +
        '<text class="t-cap">价格从低到高</text></div>';

      /* 列表 */
      if (!list.length) {
        h += '<div class="card stg" style="padding:28px;text-align:center"><text class="t-cap" style="color:var(--ink-2)">没有符合条件的产品</text>' +
          '<button class="btn ghost press" style="margin-top:16px" data-act="plReset">清除筛选</button></div>';
      } else {
        h += '<div class="prod-grid stg" style="--i:5">';
        list.forEach(function (p) {
          h += '<div class="prod-card card press" data-go="m-product:' + p.id + '">' + img(p.img, 'prod-img') +
            '<div class="prod-body"><text class="t-head prod-name">' + esc(p.name) + '</text>' +
            (p.sub ? '<text class="t-cap prod-sub">' + p.sub + '</text>' : '') +
            '<div class="prod-price-row"><text class="prod-price' + (priceText(p).length > 15 ? ' long' : '') + '">' + priceText(p) + '</text></div>' +
            '</div></div>';
        });
        h += '</div><div class="list-end">已显示全部 ' + list.length + ' 款</div>';
      }
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });

  /* ============================ 产品详情 ============================ */
  page('m-product', {
    noNav: false, title: '产品详情', tab: 'm-plist', noTab: true,
    nav: { back: true, fallback: 'm-plist' },
    render: function (q) {
      var p = byId(q.id) || prods()[0];
      var fav = D.favs.indexOf(p.id) >= 0;
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="hero stg" style="--i:0">' + img(p.img, 'hero-img') +
        '<div class="hero-fav press" data-act="toggleFav" data-id="' + p.id + '">' +
        ic('heart', fav ? 'accent' : 'white', 40, fav ? 1 : .9) + '</div></div>';

      h += '<div class="card stg" style="--i:1;margin-top:var(--s4);padding:var(--s5)">';
      h += '<div class="row wrap" style="gap:6px;margin-bottom:8px">' +
        '<text class="badge blue">' + p.series + '</text>' +
        (p.tags || []).slice(0, 2).map(function (t) { return '<text class="badge grey">' + t + '</text>'; }).join('') + '</div>';
      h += '<div class="t-title" style="font-size:21px">' + esc(p.name) + '</div>';
      if (p.sub) h += '<text class="t-sec" style="display:block;margin-top:6px">' + p.sub + '</text>';
      h += '<div class="price-block"><text class="price-now num">¥' + money(p.price[0]) + '</text>' +
        '<text class="price-range">– ' + money(p.price[1]) + '</text></div>';
      h += '</div>';

      h += '<div class="card stg" style="--i:2;margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="detail-card-hd"><text class="t-head">可选规格</text></div>' +
        '<div class="hl-row">';
      p.specs.forEach(function (s, i) {
        h += '<div class="chip' + (i === 0 ? ' on' : '') + '" style="margin:4px 6px 0 0">' + s + '</div>';
      });
      h += '</div>';
      h += '<div class="hl-row" style="margin-top:var(--s4)"><text class="t-cap" style="margin-right:8px">软硬度</text>' +
        '<text class="t-body">' + (p.firm || '适中') + '</text></div>';
      h += '</div>';

      h += '<div class="card stg" style="--i:3;margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="detail-card-hd"><text class="t-head">产品卖点</text></div>';
      p.points.forEach(function (t) {
        h += '<div class="row" style="gap:8px;margin-top:10px">' + ic('check', 'accent', 28) +
          '<text class="t-body" style="font-size:14px">' + t + '</text></div>';
      });
      h += '</div>';

      h += '<div class="card stg" style="--i:4;margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="detail-card-hd"><text class="t-head">门店与顾问</text></div>' +
        '<div class="row" style="gap:12px;margin-top:12px"><div class="avatar" style="width:44px;height:44px">' + D.advisor.initial + '</div>' +
        '<div class="flex1"><div class="t-head" style="font-size:15px">' + D.advisor.name + '</div>' +
        '<div class="t-cap">' + D.advisor.title + ' · ' + D.store.short + '</div></div>' +
        '<div class="iconbtn" style="width:38px;height:38px;border-radius:999px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center" data-act="call">' +
        ic('phone', 'accent', 32) + '</div></div>';
      h += '</div>';

      h += '<div class="detail-list card stg" style="--i:5;margin-top:var(--s4);padding:var(--s5)">' +
        '<div class="t-cap" style="line-height:1.9">· 价格随尺寸与配置浮动，以门店当日报价为准<br>· 门店演示数据，不作为报价凭证</div></div>';
      h += '<div style="height:96px"></div></div>';

      /* 底部操作 */
      h += '<div class="cta-bar">' +
        '<button class="btn ghost press" style="flex:0 0 auto;padding:14px 18px" data-act="consult">' + ic('headset', 'accent', 32) + ' 咨询</button>' +
        '<button class="btn press cta-main" style="flex:1" data-go="m-asbook:' + p.id + '">预约到店试睡</button></div>';
      return h;
    }
  });

  /* ============================ 我的 ============================ */
  page('m-mine', {
    noNav: true, tab: 'm-mine', title: '我的',
    render: function () {
      var m = D.member, role = U.S.role, rn = U.ROLE_NAMES[role];
      var isAdmin = role === 'admin', isSales = role === 'sales' || isAdmin, isInstaller = role === 'installer';
      var h = '<div class="status-space" style="height:54px"></div><div class="pad">';

      /* 会员卡 */
      h += '<div class="dark-card stg" style="--i:0;padding:var(--s5);margin-top:var(--s3)">' +
        '<div style="position:relative">';
      h += '<div class="between"><div class="row flex1">' +
        '<div class="avatar" style="width:44px;height:44px">' + m.initial + '</div>' +
        '<div><div class="t-head" style="color:#fff">' + m.name + '</div>' +
        '<div class="t-cap" style="color:rgba(255,255,255,.6)">' + m.phone + '</div></div></div>' +
        '<span class="badge" style="background:rgba(176,141,87,.22);color:#E8D4AE">' + rn + '</span></div>';
      h += '<div style="height:1px;background:rgba(255,255,255,.14);margin:16px 0"></div>';
      h += '<div class="between"><div><text class="eyebrow" style="color:rgba(255,255,255,.55);display:block">会员卡号</text>' +
        '<div class="row" style="gap:6px;margin-top:4px"><text class="num" style="color:#fff;font-size:17px;letter-spacing:.06em">' + m.cardNo + '</text>' +
        '<text class="cardqr-tip">出示二维码</text></div></div>' +
        '<div style="text-align:right"><text class="eyebrow" style="color:rgba(255,255,255,.55);display:block">可用积分</text>' +
        '<text class="num" style="color:#fff;font-size:22px;font-weight:600">' + money(m.points) + '</text></div></div>';
      h += '</div></div>';

      /* 消息 */
      h += '<div class="card press stg" style="--i:2;margin-top:var(--s3);padding:var(--s4);display:flex;align-items:center;justify-content:space-between" data-go="m-msg">' +
        '<div class="row"><div class="msg-icon">' + ic('bell', 'accent', 40) +
        (D.unread ? '<div class="msg-dot"></div>' : '') + '</div>' +
        '<div><div class="t-head" style="font-size:15px">消息中心</div><div class="t-cap">' + (D.unread ? D.unread + ' 条未读消息' : '暂无新消息') + '</div></div></div>' +
        ic('chevR', 'ink', 36, .45) + '</div>';

      /* 管理后台 */
      if (isAdmin) {
        h += '<div class="admin-entry press stg" style="--i:2" data-go="a-hub"><div class="row">' +
          '<div class="admin-icon">' + ic('cog', 'white', 40) + '</div>' +
          '<div><div class="t-head" style="font-size:16px;color:#fff">管理后台</div>' +
          '<div class="t-cap" style="color:rgba(255,255,255,.72)">看板 · 审核 · 客户 · 配置</div></div></div>' +
          '<div class="row" style="gap:4px"><text style="color:#fff;font-size:14px">进入</text>' + ic('chevR', 'white', 32) + '</div></div>';
      }

      /* 销售工作台 */
      if (isSales) {
        h += '<div class="card stg" style="--i:2;margin-top:var(--s4);padding:0;overflow:hidden">';
        h += '<div class="between" style="padding:var(--s4)"><text class="t-head" style="font-size:15px">销售工作台</text>' +
          '<text class="badge blue">' + (isAdmin ? '管理员视角' : '睡眠顾问') + '</text></div>';
        h += '<div class="tool-row press" data-go="s-todo">' + ic('bell', 'accent', 40) +
          '<div class="flex1" style="text-align:left"><div class="t-body" style="font-size:15px">今日待办</div>' +
          '<div class="t-cap">5 项 · 2 项超时</div></div>' + ic('chevR', 'ink', 32, .45) + '</div>';
        h += '<div class="tool-row press tool-divider" data-go="s-clients">' + ic('user', 'accent', 40) +
          '<div class="flex1" style="text-align:left"><div class="t-body" style="font-size:15px">客户管理</div>' +
          '<div class="t-cap">' + (isAdmin ? D.clients.length + ' 位归属客户 · 可看全店' : D.clients.length + ' 位归属客户') + '</div></div>' + ic('chevR', 'ink', 32, .45) + '</div>';
        h += '<div class="tool-row press tool-divider" data-go="s-verify">' + ic('medal', 'accent', 40) +
          '<div class="flex1" style="text-align:left"><div class="t-body" style="font-size:15px">活动核销台</div>' +
          '<div class="t-cap">输卡号 / 手机号核销 · 查流水</div></div>' + ic('chevR', 'ink', 32, .45) + '</div>';
        h += '</div>';
      }

      /* 安装 */
      if (isInstaller || isAdmin) {
        h += '<div class="card stg" style="--i:2;margin-top:var(--s4);padding:0;overflow:hidden">';
        h += '<div class="between" style="padding:var(--s4)"><text class="t-head" style="font-size:15px">' +
          (isAdmin ? '安装派单' : '安装工作台') + '</text>' +
          '<text class="badge ' + (isAdmin ? 'gold' : 'blue') + '">' + (isAdmin ? '管理员视角' : '安装员') + '</text></div>';
        h += '<div class="tool-row press" data-go="i-work">' + ic('truck', 'accent', 40) +
          '<div class="flex1" style="text-align:left"><div class="t-body" style="font-size:15px">' +
          (isAdmin ? '全店安装单' : '我的派单') + '</div><div class="t-cap">' +
          (isAdmin ? '3 单待上门 · 含已派给师傅的单' : '2 单待处理 · 只看指派给自己的') + '</div></div>' +
          ic('chevR', 'ink', 32, .45) + '</div></div>';
      }

      /* 常用工具 */
      var tools = [];
      if (role === 'member') tools.push({ icon: 'heart', label: '我的收藏', sub: D.favs.length + ' 件收藏', target: 'm-fav' });
      tools.push({ icon: 'medal', label: '我领取的活动', sub: '到店出示卡号核销', target: 'm-mypromos' });
      tools.push({ icon: 'order', label: '我的订单', sub: '查看订单与售后', target: 'm-order' });
      tools.push({ icon: 'gift', label: '积分与权益', sub: money(D.member.points) + ' 分可用', target: 'm-points' });
      tools.push({ icon: 'cal', label: '我的预约', sub: '到店试睡 · 配送安装', target: 'm-appointments' });
      tools.push({ icon: 'shield', label: '隐私与注销', sub: '个人信息权利', target: 'm-privacy' });
      h += '<div class="card stg" style="--i:3;margin-top:var(--s3);padding:0;overflow:hidden">';
      tools.forEach(function (t, i) {
        h += '<div class="tool-row press' + (i > 0 ? ' tool-divider' : '') + '" data-go="' + t.target + '">' +
          ic(t.icon, 'accent', 40) + '<div class="flex1" style="text-align:left">' +
          '<div class="t-body" style="font-size:15px">' + t.label + '</div>' +
          '<div class="t-cap">' + t.sub + '</div></div>' + ic('chevR', 'ink', 32, .45) + '</div>';
      });
      h += '</div>';

      /* 权限说明入口 */
      h += '<div class="card press stg" style="--i:3;margin-top:var(--s3);padding:var(--s4);display:flex;align-items:center;justify-content:space-between" data-go="m-perm">' +
        '<div class="row">' + ic('shield', 'accent', 38) +
        '<div><div class="t-body" style="font-size:15px">角色与权限</div>' +
        '<div class="t-cap">当前身份：' + rn + ' · 查看权限对照</div></div></div>' + ic('chevR', 'ink', 32, .45) + '</div>';

      h += '<div class="logout-btn press" data-act="logout">退出登录</div>';
      h += '<div style="height:32px"></div></div>';
      return h;
    }
  });

  /* ============================ 角色与权限 ============================ */
  page('m-perm', {
    noNav: false, title: '角色与权限', noTab: true, nav: { back: true, fallback: 'm-mine' },
    render: function () {
      var roles = [
        { k: 'member', n: '会员', d: '顾客本人。看货、预约、攒积分、查订单。', c: ['浏览产品与门店', '预约到店试睡', '积分与兑换', '我的订单 / 预约', '隐私与注销'] },
        { k: 'sales', n: '睡眠顾问', d: '门店销售。只能看归属自己的客户与订单。', c: ['客户名单（仅归属）', '今日待办 / 跟进', '活动核销台', '售后与安装派单'] },
        { k: 'admin', n: '管理员', d: '店长 / 老板。全店数据、审批、配置。', c: ['全店客户与手机号', '数据看板', '积分 / 退款审批', '商品 / 活动 / 参数配置', '改员工身份'] },
        { k: 'installer', n: '安装员', d: '安装师傅。只看指派给自己的单。', c: ['我的派单', '订单安装状态', '不能看客户手机号全量', '不能核销 / 审批'] }
      ];
      var h = '<div class="pad" style="padding-top:var(--s2)">';
      h += '<div class="card" style="padding:var(--s4);background:var(--accent-soft);border-color:var(--accent-line);display:flex;gap:12px;align-items:flex-start">' +
        ic('shield', 'accent', 40) + '<div><div class="t-head" style="font-size:15px">权限在服务端判定</div>' +
        '<div class="t-cap" style="margin-top:4px;line-height:1.6">前端隐藏入口只是展示，真正的数据范围由云函数按身份过滤。顾问拿不到非归属客户的手机号。</div></div></div>';
      roles.forEach(function (r) {
        var on = U.S.role === r.k;
        h += '<div class="card stg" style="margin-top:var(--s3);padding:var(--s4);' + (on ? 'border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)' : '') + '">';
        h += '<div class="between"><div class="row"><text class="t-head" style="font-size:16px">' + r.n + '</text>' +
          (on ? '<span class="badge blue">当前身份</span>' : '') + '</div>' +
          (on ? '' : '<div class="chip press" data-role="' + r.k + '">切换</div>') + '</div>';
        h += '<div class="t-cap" style="margin-top:6px">' + r.d + '</div>';
        h += '<div style="margin-top:10px">';
        r.c.forEach(function (c) {
          h += '<div class="row" style="gap:7px;margin-top:6px">' + ic('check', 'accent', 24) +
            '<text class="t-sec" style="font-size:12.5px">' + c + '</text></div>';
        });
        h += '</div></div>';
      });
      h += '<div style="height:24px"></div></div>';
      return h;
    }
  });
})();
