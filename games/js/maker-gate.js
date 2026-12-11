/* برق — بوابة الكود لصفحة صانع الألعاب.
   تحمي الصانع وحده؛ صفحات الألعاب المنشورة لا تعرف عنها شيئاً وتعمل كما هي.
   لا تُخزَّن قيمة الكود إطلاقاً: يُحفظ فقط {ok, label, exp} بمدة ١٢ ساعة،
   وعند انتهاء المدة تُقفل الشاشة وتطلب الكود من جديد (لا إعادة تحقق صامتة بلا كود).
   بلا مكتبات، تعمل على كروم ١٠٩، ولا يظهر الكود في أي رسالة أو console. */
(function () {
  "use strict";
  if (window.__barqGate) return;
  window.__barqGate = 1;

  /* ---------- الإعداد: متغيّر واحد لكل شيء ---------- */
  var BARQ_GATE_URL = "https://barq-license.barq-noor.workers.dev/v1/verify";  /* العنوان في متغيّر واحد */
  var BARQ_GATE_HOURS = 12;                                /* مدة الجلسة بالساعات */
  var KEY = "barqGate";                                    /* مفتاح التخزين: بلا كود */
  var TIMEOUT = 12000;

  /* للاختبار المحلي فقط: window.BARQ_GATE_URL يسبق الثابت */
  var URL_GATE = String(window.BARQ_GATE_URL || BARQ_GATE_URL || "");

  function ls(fn) { try { return fn(window.localStorage); } catch (e) { return null; } }
  function readSession() {
    var raw = ls(function (s) { return s.getItem(KEY); });
    if (!raw) return null;
    var o = null;
    try { o = JSON.parse(raw); } catch (e) { return null; }
    if (!o || !o.ok) return null;
    return o;
  }
  function writeSession(label, exp) {
    var o = { ok: 1, label: String(label || ""), exp: Number(exp) || (Date.now() + BARQ_GATE_HOURS * 3600e3), at: Date.now() };
    ls(function (s) { s.setItem(KEY, JSON.stringify(o)); });
    return o;
  }
  function clearSession() { ls(function (s) { s.removeItem(KEY); }); }
  function fresh(o) { return !!(o && o.ok && Number(o.exp) > Date.now()); }

  /* ---------- التنسيق ---------- */
  var CSS = [
    '#bqGate{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;',
    'padding:22px;direction:rtl;font-family:"Segoe UI",Tahoma,Arial,sans-serif;color:#16233c;',
    'background:radial-gradient(900px 460px at 82% -6%,rgba(107,78,242,.5),transparent 62%),',
    'radial-gradient(760px 420px at 6% 108%,rgba(18,165,160,.45),transparent 60%),',
    'linear-gradient(160deg,#0d1f3c 0%,#14294f 58%,#0b1a33 100%)}',
    '#bqGate .g{width:min(560px,96vw);background:rgba(255,255,255,.97);border-radius:22px;padding:26px 26px 22px;',
    'box-shadow:0 26px 60px rgba(0,0,0,.35);text-align:center}',
    '#bqGate .k{font-size:13px;font-weight:800;letter-spacing:1px;color:#0f7a76}',
    '#bqGate h1{font-size:clamp(22px,3vw,30px);margin:6px 0 4px;color:#0d1f3c;font-weight:900}',
    '#bqGate p.sub{margin:0 0 18px;color:#5a6577;font-size:14.5px;line-height:1.8}',
    '#bqGate .row{display:flex;gap:8px}',
    '#bqGate input{flex:1;font:inherit;font-size:18px;font-weight:800;letter-spacing:1px;text-align:center;',
    'padding:14px 12px;border:2px solid #dbe4f2;border-radius:14px;background:#f7fafe;color:#0d1f3c;min-width:0}',
    '#bqGate input:focus{outline:3px solid #ffd22e;outline-offset:1px;border-color:#0d1f3c}',
    '#bqGate button{font:inherit;font-weight:900;font-size:17px;border:0;border-radius:14px;cursor:pointer;',
    'padding:14px 26px;min-height:52px;transition:transform .15s ease,box-shadow .15s ease}',
    '#bqGate .go{background:linear-gradient(180deg,#ffe066,#ffc400);color:#0d1f3c;box-shadow:0 10px 24px rgba(255,196,0,.38)}',
    '#bqGate .go:hover:not([disabled]){transform:translateY(-2px)}',
    '#bqGate .go[disabled]{opacity:.6;cursor:default}',
    '#bqGate .eye{background:#eef2f9;color:#0d1f3c;padding:0 16px;min-width:52px}',
    '#bqGate .msg{min-height:24px;margin:14px 0 0;font-size:14.5px;font-weight:700;line-height:1.7}',
    '#bqGate .msg.bad{color:#b3261e}#bqGate .msg.ok{color:#12703f}#bqGate .msg.warn{color:#8a5a00}',
    '#bqGate .retry{margin-top:10px;background:#12294d;color:#fff;font-size:15px;padding:10px 20px;min-height:44px}',
    '#bqGate .fine{margin:16px 0 0;font-size:12px;color:#7a8699;line-height:1.9}',
    '#bqGate .sp{display:inline-block;width:14px;height:14px;border:2px solid #c9d6e8;border-top-color:#12294d;',
    'border-radius:50%;animation:bqSpin .7s linear infinite;vertical-align:-2px;margin-inline-end:7px}',
    '@keyframes bqSpin{to{transform:rotate(360deg)}}'
  ].join('');

  /* ---------- الشاشة ---------- */
  var box = null, onUnlock = null;

  function build(reason) {
    if (box) return box;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    box = document.createElement('div');
    box.id = 'bqGate';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'تفعيل صانع ألعاب برق');
    box.innerHTML =
      '<div class="g">' +
        '<div class="k">برق · صانع الألعاب</div>' +
        '<h1>أدخل كود التفعيل</h1>' +
        '<p class="sub">الصانع يعمل بكود يُسلَّم للمعلمين المشتركين. صفحات الألعاب المنشورة تعمل بلا كود.</p>' +
        '<div class="row">' +
          '<input id="bqGateCode" type="password" dir="ltr" autocomplete="off" spellcheck="false" ' +
          'placeholder="BRQ-XXXX-XXXX" aria-label="كود التفعيل">' +
          '<button class="eye" id="bqGateEye" type="button" aria-label="إظهار الكود">إظهار</button>' +
        '</div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="go" id="bqGateGo" type="button" style="flex:1">تفعيل</button>' +
        '</div>' +
        '<div class="msg" id="bqGateMsg" role="status" aria-live="polite"></div>' +
        '<div id="bqGateRetry"></div>' +
        '<p class="fine">الكود لا يُحفظ في المتصفح ولا يُرسل إلى أي جهة غير بوابة برق. ' +
        'تبقى الجلسة مفتوحة ١٢ ساعة، ثم يُطلب الكود مرة أخرى.</p>' +
      '</div>';
    document.body.appendChild(box);

    var input = box.querySelector('#bqGateCode');
    var go = box.querySelector('#bqGateGo');
    var eye = box.querySelector('#bqGateEye');
    var msg = box.querySelector('#bqGateMsg');
    var retry = box.querySelector('#bqGateRetry');

    eye.addEventListener('click', function () {
      var shown = input.type === 'text';
      input.type = shown ? 'password' : 'text';
      eye.textContent = shown ? 'إظهار' : 'إخفاء';
      eye.setAttribute('aria-label', shown ? 'إظهار الكود' : 'إخفاء الكود');
    });

    function say(text, cls) { msg.textContent = text || ''; msg.className = 'msg ' + (cls || ''); }
    function busy(on) {
      go.disabled = !!on;
      go.innerHTML = on ? '<span class="sp"></span>جارٍ التحقق…' : 'تفعيل';
    }
    function showRetry(on) {
      retry.innerHTML = '';
      if (!on) return;
      var b = document.createElement('button');
      b.className = 'retry';
      b.type = 'button';
      b.textContent = 'أعد المحاولة';
      b.addEventListener('click', function () { submit(); });
      retry.appendChild(b);
    }

    if (reason === 'expired') say('انتهت مدة التحقق (١٢ ساعة). أدخل الكود مرة أخرى للمتابعة.', 'warn');
    if (reason === 'unset') say('البوابة غير مضبوطة بعد على هذه النسخة (عنوان الخادم فارغ)، فلا يمكن التحقق الآن.', 'bad');

    function submit() {
      var raw = String(input.value || '').trim();
      if (!raw) { say('اكتب الكود أولاً.', 'bad'); input.focus(); return; }
      if (!URL_GATE) {
        say('تعذّر التحقق الآن: عنوان البوابة غير مضبوط في هذه النسخة.', 'bad');
        showRetry(true);
        return;
      }
      busy(true);
      say('جارٍ التحقق…', '');
      showRetry(false);
      verify(raw).then(function (r) {
        busy(false);
        if (r.ok) {
          writeSession(r.label, r.exp);
          say('تم التفعيل' + (r.label ? ' — ' + r.label : '') + '.', 'ok');
          input.value = '';
          setTimeout(unlock, 550);
          return;
        }
        if (r.kind === 'net') { say('تعذّر التحقق الآن. تحقّق من الاتصال بالإنترنت ثم أعد المحاولة.', 'bad'); showRetry(true); return; }
        if (r.kind === 'invalid') { say('الكود غير صحيح. تحقّق من الحروف والأرقام وأعد المحاولة.', 'bad'); input.select(); return; }
        if (r.kind === 'suspended') { say('هذا الحساب موقوف. راجع إدارة برق.', 'bad'); return; }
        if (r.kind === 'rate') { say('تجاوزت عدد المحاولات المسموح في هذه الساعة. انتظر قليلاً ثم أعد المحاولة.', 'bad'); showRetry(true); return; }
        if (r.kind === 'empty') { say('لم يصل كود إلى البوابة. أعد كتابته.', 'bad'); input.focus(); return; }
        say('لم يُقبل الكود (' + r.kind + '). أعد المحاولة أو راجع إدارة برق.', 'bad');
      });
    }

    go.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    input.focus();
    return box;
  }

  /* ---------- التحقق ---------- */
  function verify(code) {
    var ctrl = null, t = null;
    try { ctrl = new AbortController(); } catch (e) { ctrl = null; }
    var opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code })
    };
    if (ctrl) opts.signal = ctrl.signal;
    var timer = new Promise(function (res) {
      t = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} res({ ok: false, kind: 'net' }); }, TIMEOUT);
    });
    var call = fetch(URL_GATE, opts).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (body) {
        return { status: res.status, body: body || {} };
      });
    }).catch(function () { return { status: 0, body: {} }; });

    return Promise.race([call, timer]).then(function (r) {
      clearTimeout(t);
      var st = r.status, b = r.body || {};
      if (st === 200 && b.ok) {
        var exp = Number(b.exp) || (Date.now() + BARQ_GATE_HOURS * 3600e3);
        return { ok: true, label: String(b.label || ''), exp: exp, packs: b.packs || [] };
      }
      if (st === 400) return { ok: false, kind: 'empty' };
      if (st === 429) return { ok: false, kind: 'rate' };
      if (st === 403 || (st === 200 && b && b.ok === false)) {
        return { ok: false, kind: b.error === 'account_suspended' ? 'suspended' : 'invalid' };
      }
      if (st === 0) return { ok: false, kind: 'net' };
      return { ok: false, kind: 'http_' + st };
    });
  }

  /* ---------- الإقفال والفتح ---------- */
  function lock(reason) {
    var b = build(reason);
    b.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
  }
  function unlock() {
    if (box) box.style.display = 'none';
    document.documentElement.style.overflow = '';
    try { window.dispatchEvent(new CustomEvent('barq:unlocked')); } catch (e) {}
    if (typeof onUnlock === 'function') { try { onUnlock(); } catch (e) {} }
  }

  /* قفل الصفحة خلف الشاشة: لا تفاعل قبل التفعيل */
  document.addEventListener('keydown', function (e) {
    if (box && box.style.display !== 'none' && e.key === 'Tab') {
      var f = box.querySelectorAll('input,button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, true);

  function start() {
    var s = readSession();
    if (fresh(s)) { unlock(); return; }
    if (s && !fresh(s)) clearSession();
    lock(s ? 'expired' : '');
  }

  window.BarqGate = {
    start: start,
    lock: lock,
    unlock: unlock,
    verify: verify,
    session: readSession,
    reset: function () { clearSession(); lock(''); },
    url: URL_GATE
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
