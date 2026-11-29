/* برق — مؤقت يتحكم به المعلم في كل لعبة: تشغيل/إيقاف، المدة، ابدأ/أوقف مؤقتًا/صفّر، صوت النهاية */
(function () {
  'use strict';
  var KEY = 'barq-games-timer';
  var cfg = { on: false, secs: 120 };
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) cfg = s; } catch (e) {}
  function save() { localStorage.setItem(KEY, JSON.stringify(cfg)); }
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).split('').map(function (c) { return /\d/.test(c) ? AR[+c] : c; }).join(''); }
  function fmt(t) { var m = Math.floor(t / 60), s = t % 60; return ar(m) + ':' + ar(s < 10 ? '0' + s : s); }

  var left = cfg.secs, running = false, iv = null;
  var bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;bottom:10px;right:50%;transform:translateX(50%);z-index:80;background:#12294d;color:#fff;border-radius:999px;padding:6px 8px;display:flex;gap:6px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.35);font-family:inherit;font-size:13px';
  function btn(label, fn, bg) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'border:none;border-radius:999px;padding:6px 12px;font-family:inherit;font-weight:700;font-size:12.5px;cursor:pointer;white-space:nowrap;background:' + (bg || '#2a5298') + ';color:' + (bg === '#ffd22e' ? '#12294d' : '#fff');
    b.addEventListener('click', fn);
    return b;
  }
  var disp = document.createElement('span');
  disp.style.cssText = 'font-weight:800;font-size:16px;min-width:48px;text-align:center';
  var bStart = btn('ابدأ', start, '#ffd22e');
  var bPause = btn('إيقاف مؤقت', pause);
  var bReset = btn('صفّر', reset);
  var bSet = btn('إعدادات', toggleSet, '#3a4a66');
  var bOff = btn('إخفاء', function () { cfg.on = false; save(); render(); }, '#3a4a66');
  var showBtn = btn('مؤقت', function () { cfg.on = true; save(); render(); }, '#12294d');
  showBtn.style.cssText += ';position:fixed;bottom:10px;right:10px;z-index:80;box-shadow:0 4px 14px rgba(0,0,0,.3)';
  [disp, bStart, bPause, bReset, bSet, bOff].forEach(function (x) { bar.appendChild(x); });

  var panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;bottom:62px;right:50%;transform:translateX(50%);z-index:81;background:#fff;color:#1c2430;border-radius:14px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.35);display:none;font-size:13.5px;min-width:230px';
  panel.innerHTML = '<div style="font-weight:800;margin-bottom:8px">إعدادات المؤقت</div>' +
    '<label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="bt-on"> تشغيل المؤقت</label>' +
    '<label style="display:flex;gap:8px;align-items:center">المدة (ثوانٍ): <input type="number" id="bt-secs" min="10" max="3600" step="10" style="width:80px;border:2px solid #d7deea;border-radius:8px;padding:4px;font-family:inherit"></label>' +
    '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap" id="bt-presets"></div>';
  [60, 120, 180, 300].forEach(function (v) {
    var p = btn(ar(v / 60) + ' د', function () { panel.querySelector('#bt-secs').value = v; apply(); }, '#e8ecf4');
    p.style.color = '#1c2430'; panel.querySelector('#bt-presets').appendChild(p);
  });
  function apply() {
    cfg.on = panel.querySelector('#bt-on').checked;
    var v = parseInt(panel.querySelector('#bt-secs').value, 10);
    if (v >= 10) cfg.secs = Math.min(v, 3600);
    save(); if (!running) left = cfg.secs; render();
  }
  panel.addEventListener('change', apply);
  function toggleSet() {
    panel.querySelector('#bt-on').checked = cfg.on; panel.querySelector('#bt-secs').value = cfg.secs;
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  }

  var over = document.createElement('div');
  over.style.cssText = 'position:fixed;inset:0;background:rgba(18,41,77,.7);z-index:99;display:none;align-items:center;justify-content:center';
  over.innerHTML = '<div style="background:#fff;border-radius:18px;padding:26px 30px;text-align:center;font-weight:800;color:#12294d;font-size:24px;box-shadow:0 12px 40px rgba(0,0,0,.4)">انتهى الوقت!<div style="margin-top:14px"><button id="bt-close" style="border:none;border-radius:12px;background:#ffd22e;color:#12294d;font-family:inherit;font-weight:800;font-size:16px;padding:10px 24px;cursor:pointer">حسنًا</button></div></div>';
  over.querySelector('#bt-close').addEventListener('click', function () { over.style.display = 'none'; });

  function render() {
    bar.style.display = cfg.on ? 'flex' : 'none';
    showBtn.style.display = cfg.on ? 'none' : 'block';
    if (!cfg.on) panel.style.display = 'none';
    disp.textContent = fmt(left);
    disp.style.color = left <= 10 && running ? '#ff7b7b' : '#fff';
  }
  function tick() {
    left--; render();
    if (left <= 5 && left > 0 && window.BarqSound) BarqSound.tick();
    if (left <= 0) {
      clearInterval(iv); running = false; left = 0; render();
      if (window.BarqSound) BarqSound.end();
      over.style.display = 'flex';
    }
  }
  function start() { if (running) return; if (left <= 0) left = cfg.secs; running = true; iv = setInterval(tick, 1000); render(); }
  function pause() { running = false; clearInterval(iv); render(); }
  function reset() { pause(); left = cfg.secs; over.style.display = 'none'; render(); }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(bar); document.body.appendChild(showBtn); document.body.appendChild(panel); document.body.appendChild(over);
    render();
  });
  window.BarqTimer = { start: start, pause: pause, reset: reset };
})();
