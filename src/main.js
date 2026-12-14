(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', onloadApp);
  return;

  function onloadApp() {
    const params = new URLSearchParams(location.search);
    const w = Number(params.get('w'));
    const h = Number(params.get('h'));
    const s = params.get('s');
    if (!Number.isSafeInteger(w) || w <= 0 || !Number.isSafeInteger(h) || h <= 0 || !s?.trim()) return;

    // 移転先は盤面文字列の括弧をそのまま読み取る。
    const link = document.getElementById('link');
    const url = new URL(link.href);
    url.search = `?mode=point&h=${h}&w=${w}&s=${encodeURIComponent(s)}`;
    link.href = url.href;
  }
})();
