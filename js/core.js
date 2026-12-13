/* ============================================================
   丝涟会员 · 静态演示运行时
   目标：与小程序 1:1 —— 直接复用其 wxss 类名与组件结构
   基准：iPhone 16 Pro 393 × 852，750rpx = 393px
   ============================================================ */
(function () {
  'use strict';

  var RPX = 393 / 750;
  var STATUS_H = 54;        // 状态栏
  var NAV_H = 46;           // 导航条（88rpx）
  var TAB_H = 82;           // 标签栏（156rpx）

  function px(n) { return (Math.round(n * RPX * 100) / 100) + 'px'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function money(n) {
    n = Number(n) || 0;
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /* ---------------- 图标 / 图片 ---------------- */
  function ic(name, color, size, opacity) {
    color = color || 'accent';
    size = size == null ? 40 : size;
    var op = opacity == null ? 1 : opacity;
    return '<text class="ic" style="width:' + px(size) + ';height:' + px(size) +
      ';opacity:' + op + ';background-image:url(assets/icons/' + name + '__' + color + '.png)"></text>';
  }
  function img(src, cls, style) {
    if (!src) return '';
    return '<x-image class="' + (cls || '') + '" style="background-image:url(' + src + ');' + (style || '') + '"></x-image>';
  }

  /* ---------------- 状态 ---------------- */
  var S = {
    role: 'admin',
    route: 'm-home',
    stack: [],
    params: {},
    time: '9:41'
  };
  window.S = S;

  var ROLE_NAMES = { member: '会员', sales: '睡眠顾问', installer: '安装员', admin: '管理员' };

  /* ---------------- 注册表 ---------------- */
  var PAGES = {};
  var ORDER = [];
  function page(id, o) { PAGES[id] = o; ORDER.push(id); }

  /* ---------------- 通用零件 ---------------- */
  function statusBar(light) {
    var c = light ? '#fff' : '#0F2540';
    var o = light ? .92 : 1;
    return '<div class="sb" style="color:' + c + ';opacity:' + o + '">' +
      '<span class="sb-time">' + S.time + '</span>' +
      '<span class="sb-ic">' +
      '<svg width="17" height="11" viewBox="0 0 17 11" fill="none"><rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor"/></svg>' +
      '<svg width="16" height="11" viewBox="0 0 16 11" fill="none"><path d="M8 1.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 0C5.1 0 2.4 1 0.4 2.7L1.6 4C3.3 2.4 5.5 1.6 8 1.6Z" fill="currentColor"/><path d="M8 5c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.4 7.4 0 0 0 8 3.3c-1.9 0-3.6.6-4.9 1.8l1.2 1.3A5.5 5.5 0 0 1 8 5Z" fill="currentColor"/><circle cx="8" cy="9.4" r="1.5" fill="currentColor"/></svg>' +
      '<svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3.2" stroke="currentColor" opacity=".38"/><rect x="2.4" y="2.4" width="16.5" height="7.2" rx="2" fill="currentColor"/><path d="M24.4 4.2v3.6c.9-.3 1.4-1 1.4-1.8s-.5-1.5-1.4-1.8Z" fill="currentColor" opacity=".4"/></svg>' +
      '</span></div>';
  }

  function navBar(title, o) {
    o = o || {};
    var light = !!o.light;
    var left = '';
    if (o.back !== false) {
      left = '<div class="iconbtn press" data-back="' + (o.fallback || 'm-home') + '">' +
        ic('chevL', light ? 'white' : 'ink', 40) + '</div>';
    } else if (o.home) {
      left = '<div class="iconbtn press" data-go="m-home">' + ic('home', light ? 'white' : 'ink', 40) + '</div>';
    }
    var cls = 'nav-fixed' + (o.transparent ? ' transparent' : '') + (light ? ' nav-light' : '');
    return '<div class="' + cls + '" style="padding-top:' + STATUS_H + 'px">' +
      '<div class="navbar' + (o.transparent ? ' plain' : '') + '" style="height:' + NAV_H + 'px">' +
      '<div class="nav-sp">' + left + '</div>' +
      '<div class="nav-title-wrap"><text class="nav-title">' + esc(title) + '</text></div>' +
      '<div class="nav-sp nav-capsule"></div>' +
      '</div></div>';
  }

  function tabBar(active) {
    var tabs = [
      { id: 'm-home', label: '首页', icon: 'home' },
      { id: 'm-plist', label: '产品', icon: 'box' },
      { id: 'm-order', label: '订单', icon: 'order' },
      { id: 'm-mine', label: '我的', icon: 'user' }
    ];
    var unread = (window.DATA && window.DATA.unread) || 0;
    var html = '<div class="tabbar">';
    tabs.forEach(function (t) {
      var on = t.id === active;
      var dot = (t.id === 'm-mine' && unread > 0);
      html += '<div class="tab press' + (on ? ' on' : '') + (dot ? ' has-unread' : '') + '" data-tab="' + t.id + '">' +
        '<div class="ti">' + ic(t.icon, on ? 'accent' : 'ink', 44, on ? 1 : .45) +
        (dot ? '<div class="tab-dot"></div>' : '') + '</div>' +
        '<text class="tab-label">' + t.label + '</text></div>';
    });
    return html + '</div>';
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    var p = PAGES[S.route];
    if (!p) { S.route = 'm-home'; p = PAGES['m-home']; }
    var body = '';
    try { body = p.render(S.params) || ''; }
    catch (e) { body = '<div class="pad" style="padding-top:40px"><div class="card tc"><text class="t-sec">' + esc(e.message) + '</text></div></div>'; }

    var screen = document.getElementById('screen');
    var hasNav = !p.noNav;
    var navHtml = hasNav ? navBar(p.title, p.nav) : '';
    var topPad = hasNav ? (STATUS_H + NAV_H) : 0;
    var bottomPad = p.noTab ? 0 : TAB_H;

    screen.innerHTML =
      '<div id="chromeTop">' + navHtml + statusBar(p.statusLight) + '</div>' +
      '<div id="pgScroll" style="top:' + topPad + 'px;bottom:' + bottomPad + 'px">' +
      (p.bare
        ? '<div class="screen-in" id="pgWrap" style="position:absolute;inset:0">' + body + '</div>'
        : '<div class="page-wrap screen-in" id="pgWrap">' + body + '</div>') + '</div>' +
      '<div id="chromeBottom">' + (p.noTab ? '' : tabBar(p.tab || S.tab)) + '</div>' +
      '<div id="layer"></div>';

    var sc = document.getElementById('pgScroll');
    if (sc) sc.scrollTop = 0;
    if (typeof p.mounted === 'function') { try { p.mounted(); } catch (e) { console.warn(e); } }
  }

  /* ---------------- 路由 ---------------- */
  function go(route, params, replace) {
    if (!PAGES[route]) { console.warn('no page', route); return; }
    if (!replace && S.route !== route) S.stack.push({ route: S.route, params: S.params, scroll: 0 });
    S.route = route;
    S.params = params || {};
    render();
    if (location.hash.slice(1) !== route) history.replaceState(null, '', '#' + route);
  }
  function tab(route) {
    S.stack = [];
    S.route = route; S.params = {};
    render();
    history.replaceState(null, '', '#' + route);
  }
  function back(fallback) {
    var prev = S.stack.pop();
    if (prev) { S.route = prev.route; S.params = prev.params || {}; render(); }
    else go(fallback || 'm-home', {}, true);
  }

  /* ---------------- 浮层 ---------------- */
  function sheet(title, html, opts) {
    opts = opts || {};
    var layer = document.getElementById('layer');
    if (!layer) return;
    layer.innerHTML = '<div class="backdrop" data-close="1"></div>' +
      '<div class="sheet" style="' + (opts.wide ? 'max-height:88%' : '') + '">' +
      '<div class="sheet-grab"></div>' +
      (title ? '<div class="between" style="margin-bottom:var(--s4)"><text class="t-head">' + esc(title) + '</text>' +
        '<div class="iconbtn press" data-close="1">' + ic('close', 'ink', 36) + '</div></div>' : '') +
      html + '</div>';
  }
  function closeSheet() {
    var layer = document.getElementById('layer');
    if (layer) layer.innerHTML = '';
  }
  var toastTimer = null;
  function toast(msg) {
    var layer = document.getElementById('layer');
    if (!layer) return;
    var old = layer.querySelector('.x-toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'x-toast';
    el.textContent = msg;
    layer.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 260); }, 1600);
  }

  /* ---------------- 交互代理 ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-go],[data-back],[data-close],[data-role],[data-act]');
    if (!t) return;
    if (t.dataset.close) { closeSheet(); return; }
    if (t.dataset.tab) { tab(t.dataset.tab); return; }
    if (t.dataset.back) { back(t.dataset.back); return; }
    if (t.dataset.role) {
      S.role = t.dataset.role;
      /* 切到无权访问的页面时退回「我的」，避免停在打不开的后台 */
      var needStaff = /^[asi]-/.test(S.route) && S.route !== 's-store';
      var needAdmin = /^a-/.test(S.route);
      var ok = (!needStaff || S.role !== 'member') && (!needAdmin || S.role === 'admin');
      if (!ok) { S.route = 'm-mine'; S.params = {}; S.stack = []; }
      document.querySelectorAll('[data-role]').forEach(function (b) { b.classList.toggle('on', b.dataset.role === S.role); });
      render();
      toast('已切换为「' + ROLE_NAMES[S.role] + '」视角');
      return;
    }
    if (t.dataset.go) {
      var target = t.dataset.go;
      if (target.indexOf(':') > 0) {
        var pr = target.split(':');
        go(pr[0], { id: pr[1] });
      } else go(target);
      return;
    }
    if (t.dataset.act && typeof window.ACT === 'object' && window.ACT[t.dataset.act]) {
      window.ACT[t.dataset.act](t.dataset, t);
    }
  });

  /* ---------------- 对外 ---------------- */
  window.UI = {
    S: S, px: px, esc: esc, money: money, ic: ic, img: img,
    page: page, render: render, go: go, back: back, tab: tab,
    sheet: sheet, closeSheet: closeSheet, toast: toast,
    statusBar: statusBar, navBar: navBar, tabBar: tabBar,
    ROLE_NAMES: ROLE_NAMES, PAGES: PAGES, ORDER: ORDER,
    STATUS_H: STATUS_H, NAV_H: NAV_H, TAB_H: TAB_H
  };
})();
