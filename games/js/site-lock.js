/* برق — كلمة مرور المدير على صانع الألعاب.
   تعمل مع بوابة الكود القائمة (js/maker-gate.js) في الحقل نفسه والزر نفسه:
   إن كان المُدخل كود برق، تحقّقت منه البوابة على الخادم كما هي؛ وإن كان كلمة مرور
   المدير، قُبلت هنا محلياً بمقارنة بصمة sha256 وحدها.
   لا تُخزَّن الكلمة ولا الكود إطلاقاً: علامة في sessionStorage فقط مدتها اثنتا عشرة ساعة.
   لا مكتبات خارجية، ولا تلمس صفحات الألعاب الاثنتي عشرة. */
(function () {
  'use strict';
  if (window.__barqAdmin) return;
  window.__barqAdmin = 1;

  /* ---------- الإعداد ---------- */
  var ADMIN_HASH = '15e2b0d3c33891ebb0f1ef609ec419420c20e320ce94c65fbc8c3312448eb225';
  var KEY = 'bqAdmin';
  var HOURS = 12;
  var NOTE_ADMIN = 'للمدير: كلمة مرور المدير تعمل في الحقل نفسه.';
  var NOTE_HTTP = 'كلمة مرور المدير تحتاج اتصالاً آمناً (https)؛ كود برق يعمل كما هو.';

  /* ---------- التخزين: علامة فقط، بلا كلمة ---------- */
  function store() { try { return window.sessionStorage; } catch (e) { return null; } }
  function read() {
    var s = store(); if (!s) return null;
    var raw = null; try { raw = s.getItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    var o = null; try { o = JSON.parse(raw); } catch (e) { return null; }
    return o && o.ok ? o : null;
  }
  function fresh(o) { return !!(o && o.ok && Number(o.exp) > Date.now()); }
  function mark(kind) {
    var s = store(); if (!s) return;
    try {
      s.setItem(KEY, JSON.stringify({
        ok: 1, kind: String(kind || ''), at: Date.now(), exp: Date.now() + HOURS * 3600e3
      }));
    } catch (e) {}
  }

  /* ---------- البصمة ---------- */
  function toHex(buf) {
    var b = new Uint8Array(buf), out = '', i;
    for (i = 0; i < b.length; i++) out += ('0' + b[i].toString(16)).slice(-2);
    return out;
  }
  function bytes(text) {
    if (window.TextEncoder) return new TextEncoder().encode(text);
    /* بديل لكروم القديم: ترميز UTF-8 يدوياً */
    var bin = unescape(encodeURIComponent(text)), a = new Uint8Array(bin.length), i;
    for (i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }
  function hasSubtle() { return !!(window.crypto && window.crypto.subtle && (window.TextEncoder || window.unescape)); }
  function digest(text) {
    return window.crypto.subtle.digest('SHA-256', bytes(text)).then(toHex);
  }

  /* ---------- الفتح ---------- */
  function unlockNow() {
    try { if (window.BarqGate && window.BarqGate.unlock) { window.BarqGate.unlock(); return; } } catch (e) {}
    var box = document.getElementById('bqGate');
    if (box) box.style.display = 'none';
    document.documentElement.style.overflow = '';
    try { window.dispatchEvent(new CustomEvent('barq:unlocked')); } catch (e) {}
  }
  function say(text, cls) {
    var msg = document.getElementById('bqGateMsg');
    if (!msg) return;
    msg.textContent = text || '';
    msg.className = 'msg ' + (cls || '');
  }

  /* ---------- سطر توضيحي داخل شاشة البوابة ---------- */
  var noteTried = 0;
  function addNote() {
    var fine = document.querySelector('#bqGate .fine');
    if (!fine) {
      if (noteTried++ < 40) setTimeout(addNote, 100);
      return;
    }
    if (fine.getAttribute('data-bq-admin')) return;
    fine.setAttribute('data-bq-admin', '1');
    var p = document.createElement('p');
    p.className = 'fine';
    p.textContent = hasSubtle() ? NOTE_ADMIN : NOTE_HTTP;
    fine.parentNode.insertBefore(p, fine.nextSibling);
  }

  /* ---------- استقبال الإدخال قبل البوابة ---------- */
  var bypass = false;

  function submitEvent(e) {
    if (bypass) return;
    var input = document.getElementById('bqGateCode');
    var go = document.getElementById('bqGateGo');
    if (!input || !go) return;
    var onGo = e.type === 'click' && e.target === go;
    var onEnter = e.type === 'keydown' && e.key === 'Enter' && e.target === input;
    if (!onGo && !onEnter) return;

    var val = String(input.value || '').trim();
    if (!val) return;                 /* البوابة تقول «اكتب الكود أولاً» */
    if (!hasSubtle()) return;         /* بلا حساب محلي: يمضي المسار الخادمي كما هو */

    e.preventDefault();
    e.stopPropagation();

    digest(val).then(function (hex) {
      if (hex === ADMIN_HASH) {
        mark('admin');
        input.value = '';
        say('تم الدخول بكلمة مرور المدير.', 'ok');
        setTimeout(unlockNow, 450);
        return;
      }
      handToGate(go);
    }, function () {
      handToGate(go);
    });
  }

  function handToGate(go) {
    /* ليس كلمة مرور المدير: تُترك البوابة تتحقق من الكود على الخادم كما تفعل دائماً */
    bypass = true;
    try { go.click(); } finally { bypass = false; }
  }

  document.addEventListener('click', submitEvent, true);
  document.addEventListener('keydown', submitEvent, true);

  /* ---------- الجلسة ---------- */
  function start() {
    addNote();
    if (fresh(read())) setTimeout(unlockNow, 0);
  }

  /* فتحٌ بكود برق: تُحفظ العلامة في sessionStorage أيضاً */
  window.addEventListener('barq:unlocked', function () {
    var o = read();
    if (!fresh(o)) mark('code');
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
