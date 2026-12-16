/* Barq: بوابة وضع المعلم داخل حزم الألعاب على الموقع.
   الزائر لا يصل إلى بنك الأسئلة والتحرير قبل كود التفعيل؛ والمعلم الذي فتح البوابة في
   هذه الجلسة (مفتاح barqGate نفسه الذي يستخدمه games/maker.html) لا يُسأل مرة أخرى.
   اللعب العادي لا يُمسّ: البوابة لا تُحمَّل إلا عند محاولة فتح وضع المعلم. */
(function () {
  "use strict";
  var KEY = "barqGate";
  var TEACHER_SEL = ["#view-teacher", "#teacherScreen", "#teacherModal", "#teacherSection",
                     "#teacherOv", "#screen-teacher"];
  var PENDING = null, GATE_ON = false, LOADED = false, PAGE_OK = false, BYPASS = false;
  var BASE = (function () {
    try {
      var s = document.currentScript;
      if (s && s.src) return s.src.replace(/[^\/]*$/, "");
    } catch (e) {}
    return "../../js/";
  })();

  function unlocked() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      return !!(o && o.ok && Number(o.exp) > Date.now());
    } catch (e) { return false; }
  }

  /* البوابة تُحمَّل عند الحاجة فقط: maker-gate.js يقفل الصفحة عند تحميله إن لم تكن الجلسة سارية،
     وهذا هو المطلوب هنا بالضبط، لكنه ليس مطلوبًا للعب العادي فلا نحمّله إلا عند الطلب. */
  function loadGate(cb) {
    if (window.BarqGate) { LOADED = true; cb(); return; }
    var first = document.createElement("script");
    first.src = BASE + "site-lock.js";
    first.onload = function () {
      var second = document.createElement("script");
      second.src = BASE + "maker-gate.js";
      second.onload = function () { LOADED = true; cb(); };
      second.onerror = cb;
      document.head.appendChild(second);
    };
    first.onerror = cb;
    document.head.appendChild(first);
  }

  function openGate() {
    if (GATE_ON) return;
    GATE_ON = true;
    loadGate(function () {
      if (!window.BarqGate) { GATE_ON = false; return; }
      if (unlocked()) { proceed(); return; }
      window.BarqGate.lock("");
    });
  }

  /* بعد الفتح: نُكمل ما أراده المعلم (نفس الزر).
     PAGE_OK يعني «فُتحت البوابة في هذه الصفحة» حتى لو لم تُكتب جلسة (كلمة مرور المدير)،
     وBYPASS يمنع اعتراض النقرة التي نُعيدها بأنفسنا. */
  function proceed() {
    GATE_ON = false;
    var el = PENDING;
    PENDING = null;
    if (el && document.documentElement.contains(el)) {
      BYPASS = true;
      try { el.click(); } catch (e) {}
      setTimeout(function () { BYPASS = false; }, 0);
    }
  }
  window.addEventListener("barq:unlocked", function () {
    PAGE_OK = true;
    proceed();
  });

  /* ١) كل أزرار وضع المعلم (ومعالج الأسئلة) في الحزم: تُعترَض قبل تنفيذها */
  function isTeacherEntry(el) {
    if (!el || el.nodeType !== 1) return false;
    var view = el.getAttribute && (el.getAttribute("data-view") || el.getAttribute("data-nav") || "");
    if (/teacher/.test(view) || /wizard/.test(view)) return true;
    var text = (el.textContent || "").replace(/\s+/g, " ").trim();
    return /وضع المعلم/.test(text) || /معالج الأسئلة/.test(text);
  }
  document.addEventListener("click", function (e) {
    if (BYPASS || PAGE_OK || unlocked()) return;
    var el = e.target && e.target.closest
      ? e.target.closest("button,a,[role=button],li,[data-view],[data-nav]")
      : null;
    if (!isTeacherEntry(el)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    PENDING = el;
    openGate();
  }, true);

  /* ٢) فتح برمجي (رابط عميق أو كود داخلي): إن ظهرت شاشة المعلم بلا فتح، تُغطّى بالبوابة */
  setInterval(function () {
    if (GATE_ON || PAGE_OK || unlocked()) return;
    for (var i = 0; i < TEACHER_SEL.length; i++) {
      var n = document.querySelector(TEACHER_SEL[i]);
      if (!n || n.hidden) continue;
      var cs = getComputedStyle(n);
      /* عناصر الحزم بعضها position:fixed فلا يصلح offsetParent */
      if (cs.display !== "none" && cs.visibility !== "hidden" && n.getClientRects().length) { openGate(); return; }
    }
  }, 700);
})();
