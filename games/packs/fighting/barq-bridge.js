/* Barq 5.12.67: أسئلة درس من إضافة برق عبر #barq=<base64url لـ{title, questions}>.
   للجلسة فقط: window.__BARQ_SESSION_Q، ولا تُحفظ ولا تستبدل بنك المعلم. */
(function () {
  try {
    var m = (location.hash || "").match(/^#barq=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    var b = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b.length % 4) b += "=";
    var o = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (!o || !Array.isArray(o.questions)) return;
    var out = [];
    o.questions.forEach(function (q) {
      var ch = q.choices || q.c || [];
      var an = (q.answer != null ? q.answer : q.a);
      if (!q || !q.q || !Array.isArray(ch) || ch.length !== 4) return;
      if (typeof an !== "number" || an < 0 || an > 3) return;
      out.push({ q: String(q.q), choices: ch.map(String), correct: an,
        hint: String(q.explain || q.exp || ""), skill: String(q.skill || ""), level: 2 });
    });
    window.__BARQ_HASH = { title: String(o.title || "أسئلة الدرس"), total: out.length, used: out.length >= 6 };
    if (out.length >= 6) window.__BARQ_SESSION_Q = out;
  } catch (e) {}
  window.addEventListener("load", function () {
    setTimeout(function () {
      try {
        var h = window.__BARQ_HASH;
        if (!h || typeof toast !== "function") return;
        toast(h.used ? "📚 أسئلة الدرس: " + h.title + " — " + h.used + " سؤالًا"
                     : "📚 أسئلة الدرس " + h.total + " فقط — تُستخدم أسئلة الحزمة هذه الجولة");
      } catch (e) {}
    }, 900);
  });
})();
