/* Barq 5.12.66 — المكتبة الموحّدة: كل ألعاب الحزم في صفحة واحدة.
   تقرأ src/games/library.json (يُبنى بـ tools/make-library.js) وتعرض:
     • منتقي درس واحد يسري على أي لعبة (أسئلة الدرس المحفوظة من مخزن bqBank أو مجموعات الألعاب)،
     • بحثًا بالاسم أو الآلية، وتصفية بالحزمة، وصفحات،
     • بطاقة واحدة لكل لعبة (لا تكرار للمعرّف نفسه بين الحزم).
   كل بطاقة تفتح محرّك حزمتها كما هو: <dir>/index.html?game=<id>#barq=<حِمل>.
   لا تحذف شيئًا، ولا تكتب في التخزين، ولا تتصل بأي خادم. */
(function () {
  "use strict";
  var PER_PAGE = 60;
  var BANK = "bqBank:";
  var LIB = null, LESSONS = [], hash = "", page = 1, q = "", pack = "";
  /* أسئلة تصل مع الرابط: games/maker.html (بعد البوابة) أو games/play.html القديمة تنقل إلى
     index.html#barq=… — نحمل الحِمل كما هو ونضعه في كل بطاقة، فلا يضيع درس المعلم. */
  var INCOMING = /^#barq=[A-Za-z0-9_-]+$/.test(location.hash) ? location.hash : "";
  if (INCOMING) hash = INCOMING;

  /* ---------- تجهيز حِمل الأسئلة ---------- */
  function b64u(bytes) {
    var s = "", i;
    for (i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function packPayload(p) { return b64u(new TextEncoder().encode(JSON.stringify(p))); }
  var LETTERS = { "أ": 0, "ا": 0, "a": 0, "A": 0, "١": 0, "1": 0,
    "ب": 1, "b": 1, "B": 1, "٢": 1, "2": 1,
    "ج": 2, "c": 2, "C": 2, "j": 2, "٣": 2, "3": 2,
    "د": 3, "d": 3, "D": 3, "٤": 3, "4": 3 };
  function ansIdx(a, n) {
    if (typeof a === "number" && isFinite(a)) return (a >= 0 && a < n) ? a : -1;
    var s = String(a == null ? "" : a).trim();
    if (/^[0-9]+$/.test(s)) { var k = parseInt(s, 10); return (k >= 0 && k < n) ? k : -1; }
    var m = LETTERS[s];
    return (m != null && m < n) ? m : -1;
  }
  function opts(q) {
    var o = q && (q.choices || q.options || q.o);
    if (Array.isArray(o)) return o.map(function (x) { return String(x == null ? "" : x).trim(); }).filter(Boolean);
    if (o && typeof o === "object") return Object.keys(o).map(function (k) { return String(o[k] || "").trim(); }).filter(Boolean);
    return [];
  }
  var PAGEY = /[\(（]\s*ص+\s*[\d٠-٩]|صفحة\s*[\d٠-٩]|الشكل|الصورة|الرسم|الخريطة|الجدول (المقابل|التالي|السابق)|(الفقرة|المقطع|النص|الأبيات|البيتين|الجملة) (التالي|السابق|المقابل|المرفق)|في النص أعلاه|أمامك/;
  function toQuestions(list, max) {
    var seen = {}, out = [];
    (list || []).forEach(function (q) {
      if (out.length >= (max || 40)) return;
      var text = String((q && (q.q || q.question)) || "").trim();
      if (!text || seen[text] || PAGEY.test(text)) return;
      var o = opts(q), idx = ansIdx(q ? (q.answer != null ? q.answer : (q.a != null ? q.a : q.correct)) : null, o.length);
      if (o.length < 2 || idx < 0) return;
      seen[text] = 1;
      out.push({ q: text, choices: o.slice(0, 4), answer: idx });
    });
    return out;
  }

  /* ---------- الدروس المحفوظة ---------- */
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
  }
  function stem(s) {
    return norm(s).replace(/^(المحور|الوحدة|الدرس|الباب|القسم)\s*\S*\s*:?\s*/, "").replace(/[:：].*$/, "").trim();
  }
  function sameTitle(a, b) {
    var x = norm(a), y = norm(b);
    if (!x || !y) return false;
    if (x === y) return true;
    var sx = stem(a), sy = stem(b);
    if (sx && sy && sx === sy) return true;
    return (x.length >= 5 && y.length >= 5 && (x.indexOf(y) >= 0 || y.indexOf(x) >= 0));
  }
  function fromLibrary(title, all) {
    var task = all && all.noorTask;
    if (task && Array.isArray(task.questions) && sameTitle(task.title, title)) return task.questions;
    var keys = Object.keys(all || {});
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf("L:") !== 0) continue;
      var rec = all[keys[i]];
      if (rec && Array.isArray(rec.questions) && sameTitle(rec.title, title)) return rec.questions;
    }
    return [];
  }
  function collectLessons(all) {
    var rows = [], seen = {};
    Object.keys(all || {}).forEach(function (k) {
      if (k.indexOf(BANK) !== 0) return;
      var v = all[k];
      if (!v || !v.lesson) return;
      var key = norm(v.lesson);
      if (seen[key]) return;
      seen[key] = 1;
      rows.push({ lesson: v.lesson, subject: v.subject || "", grade: v.grade || "", questions: fromLibrary(v.lesson, all) });
    });
    var sets = [];
    try { sets = JSON.parse(localStorage.getItem("barq-games-sets")) || []; } catch (e) { sets = []; }
    sets.forEach(function (s) {
      if (!s || !s.title) return;
      var key = norm(s.title);
      if (seen[key]) return;
      seen[key] = 1;
      rows.push({ lesson: s.title, subject: "", grade: "", questions: s.questions || [] });
    });
    rows.forEach(function (r) { r.qs = toQuestions(r.questions); });
    return rows;
  }

  /* ---------- العرض ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function packName(id) {
    var p = (LIB.packs || []).filter(function (x) { return x.id === id; })[0];
    return p ? p.name : id;
  }
  function packDir(id) {
    var p = (LIB.packs || []).filter(function (x) { return x.id === id; })[0];
    return p ? p.dir : "";
  }
  function filtered() {
    var term = norm(q);
    return LIB.games.filter(function (g) {
      if (pack && g.pack !== pack) return false;
      if (!term) return true;
      return norm(g.title).indexOf(term) >= 0 || norm(g.meta || "").indexOf(term) >= 0 || norm(packName(g.pack)).indexOf(term) >= 0;
    });
  }
  function renderGrid() {
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (page > pages) page = pages;
    var slice = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    var grid = document.getElementById("grid");
    grid.innerHTML = "";
    if (!slice.length) {
      grid.appendChild(el("div", "empty", "لا لعبة تطابق البحث. جرّب كلمة أخرى أو أزل التصفية."));
    }
    slice.forEach(function (g) {
      var a = el("a", "card");
      a.href = packDir(g.pack) + "/index.html?game=" + encodeURIComponent(g.id) + hash;
      /* داخل حزمة SCORM أو إطار: نفس النافذة حتى يبقى اتصال LMS */
      a.target = (window.top !== window.self) ? "_self" : "_blank";
      a.rel = "noopener";
      var mech = String(g.id || "").replace(/-[^-]+$/, "");
      if (window.BARQ_icon && window.BARQ_hasIcon && window.BARQ_hasIcon(mech)) {
        var ic = el("div", "ic");
        ic.innerHTML = window.BARQ_icon(mech, g.cat || "", 30);
        a.appendChild(ic);
      }
      a.appendChild(el("div", "t", g.title));
      if (g.meta) a.appendChild(el("div", "m", g.meta));
      var row = el("div", "row");
      row.appendChild(el("span", "badge", packName(g.pack)));
      row.appendChild(el("span", "play", "▶ العب"));
      a.appendChild(row);
      grid.appendChild(a);
    });
    document.getElementById("count").textContent = list.length.toLocaleString("ar-EG") + " لعبة";
    document.getElementById("pageInfo").textContent = "صفحة " + page + " من " + pages;
    document.getElementById("prev").disabled = page <= 1;
    document.getElementById("next").disabled = page >= pages;
  }
  function renderPickers() {
    var sel = document.getElementById("lessonSel");
    sel.innerHTML = "";
    var none = el("option", null, "بلا أسئلة درس");
    none.value = "";
    sel.appendChild(none);
    LESSONS.forEach(function (r, i) {
      var o = el("option", null, r.lesson + (r.qs.length ? " (" + r.qs.length + ")" : " (بلا أسئلة)"));
      o.value = String(i);
      sel.appendChild(o);
    });
    sel.onchange = function () { applyLesson(sel.value === "" ? null : LESSONS[+sel.value]); };

    var ps = document.getElementById("packSel");
    ps.innerHTML = "";
    var all = el("option", null, "كل الحزم");
    all.value = "";
    ps.appendChild(all);
    (LIB.packs || []).filter(function (p) { return p.count > 0; }).forEach(function (p) {
      var o = el("option", null, p.name + " (" + p.count + ")");
      o.value = p.id;
      ps.appendChild(o);
    });
    ps.onchange = function () { pack = ps.value; page = 1; renderGrid(); };

    var chips = document.getElementById("lessonChips");
    chips.innerHTML = "";
    if (!LESSONS.length) {
      if (INCOMING) chips.appendChild(el("span", "lesson-hint", "وصلت أسئلة درس من برق — كل لعبة تفتحها من هنا تُلعب بها."));
      chips.appendChild(el("span", "lesson-hint", "كل لعبة تُلعب بأسئلة حزمتها. وأسئلة درسك تُحمَّل تلقائيًا عند فتح الألعاب من إضافة برق."));
      return;
    }
    LESSONS.forEach(function (r, i) {
      var b = el("button", null, r.lesson + (r.qs.length ? " · " + r.qs.length : ""));
      b.type = "button";
      b.onclick = function () { document.getElementById("lessonSel").value = String(i); applyLesson(r); };
      chips.appendChild(b);
    });
    if (INCOMING) chips.appendChild(el("span", "lesson-hint", "وصلت أسئلة درس من برق — كل لعبة تفتحها من هنا تُلعب بها."));
  }
  function applyLesson(r) {
    if (!r || !r.qs.length) { hash = ""; }
    else { hash = "#barq=" + packPayload({ title: r.lesson, questions: r.qs }); }
    Array.prototype.forEach.call(document.querySelectorAll("#lessonChips button"), function (b, i) {
      b.classList.toggle("on", !!r && LESSONS[i] === r);
    });
    renderGrid();
  }

  /* ---------- بدء ---------- */
  function boot() {
    var ready = (window.BARQ_LIBRARY)
      ? Promise.resolve(window.BARQ_LIBRARY)
      : fetch("library.json").then(function (r) { return r.json(); });
    ready.then(function (data) {
      LIB = data;
      renderPickers();
      var load = function (all) { LESSONS = collectLessons(all || {}); renderPickers(); renderGrid(); };
      try {
        if (window.chrome && chrome.storage && chrome.storage.local) {
          chrome.storage.local.get(null, function (all) { load(all); });
        } else load({});
      } catch (e) { load({}); }
      renderGrid();
    }).catch(function () {
      document.getElementById("grid").innerHTML = "";
      document.getElementById("grid").appendChild(el("div", "empty", "⚠ تعذّر قراءة فهرس المكتبة (library.json). أعد بناء الحزمة."));
    });
    var s = document.getElementById("q");
    s.oninput = function () { q = s.value; page = 1; renderGrid(); };
    document.getElementById("prev").onclick = function () { if (page > 1) { page--; renderGrid(); } };
    document.getElementById("next").onclick = function () { page++; renderGrid(); };
  }
  boot();
})();
