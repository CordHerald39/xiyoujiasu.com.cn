/* 西柚加速器 - 全站弹窗广告
   策略：关闭后仅在本次浏览会话内记住（sessionStorage），刷新页面 / 重新打开页面都会再次弹出 */
(function () {
  'use strict';
  var KEY = 'xy_ad_pop_ts';
  var el = document.getElementById('ad-popup');
  if (!el) return;

  function seenRecently() {
    try {
      var last = parseInt(sessionStorage.getItem(KEY) || '0', 10);
      if (!last) return false;
      /* 同一次会话内 30 秒内不重复弹（防止误触返回键时闪屏） */
      return (Date.now() - last) < 30000;
    } catch (e) { return false; }
  }

  function openPop() {
    if (seenRecently()) return;
    el.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  }

  function closePop() {
    el.hidden = true;
    document.documentElement.style.overflow = '';
  }

  var btn = el.querySelector('.popup-close');
  if (btn) btn.addEventListener('click', closePop);

  el.addEventListener('click', function (e) {
    if (e.target === el) closePop();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !el.hidden) closePop();
  });

  /* 每次打开页面、刷新页面都会执行 */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openPop);
  } else {
    openPop();
  }

  /* 从浏览器缓存恢复（bfcache 返回）时也重新弹出 */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { try { sessionStorage.removeItem(KEY); } catch (err) {} openPop(); }
  });

  /* 移动端导航 */
  var t = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (t && nav) t.addEventListener('click', function () { nav.classList.toggle('open'); });
})();
