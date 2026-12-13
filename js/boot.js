/* 启动：初始路由 + 缩放适配 */
(function () {
  var UI = window.UI;
  function fit() {
    var dev = document.getElementById('device');
    if (!dev) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var mobile = vw <= 1000;
    var padH = mobile ? 10 : 48, padV = mobile ? 10 : 26, gap = mobile ? 0 : 64;
    var pitch = mobile ? 0 : 392;
    var availW = vw - padH * 2 - pitch - gap;
    var availH = vh - padV * 2;
    var s = Math.min(availW / 413, availH / 872, 1);
    s = Math.max(s, 0.24);
    dev.style.transform = 'scale(' + s + ')';
    dev.style.margin = ((872 * s - 872) / 2) + 'px ' + ((413 * s - 413) / 2) + 'px';
  }
  window.addEventListener('resize', fit);

  function boot() {
    /* 支持 #m-plist 这类深链 */
    var hash = (location.hash || '').slice(1);
    if (hash && UI.PAGES[hash]) UI.S.route = hash;
    if (hash && /^a-|^s-/.test(hash) && hash !== 's-store' && hash !== 's-verify') {
      UI.S.role = 'admin';
    }
    fit();
    UI.render();
    document.querySelectorAll('[data-role]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.role === UI.S.role);
    });
  }

  /* 角色切换后同步外部按钮 + 回到首页，避免停在无权限的页面 */
  var rawRender = UI.render;
  UI.render = function () {
    rawRender();
    document.querySelectorAll('[data-role]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.role === UI.S.role);
    });
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-jump]');
    if (!t) return;
    var r = t.dataset.jump;
    /* 管理员默认身份下跳转不改角色（管理员本来就能进所有页） */
    if (UI.S.role !== 'admin') {
      if (/^a-/.test(r)) UI.S.role = 'admin';
      else if (/^[si]-/.test(r)) UI.S.role = 'sales';
    }
    var q = r === 'm-product' ? { id: 'p01' } : {};
    UI.go(r, q);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
