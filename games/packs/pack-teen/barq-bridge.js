/* Barq 5.12.65: أسئلة درس من إضافة برق عبر #barq=<base64url لـ{title, questions}>.
   للجلسة فقط: تُوضع في window.__BARQ_SESSION_Q ويقرأها اختيار أسئلة البوابات،
   ولا تُحفظ في تخزين الحزمة ولا تستبدل بنك المعلم على جهازه.
   البوابات ست في الجولة، فإن قلّت أسئلة الدرس عن ستة تُترك أسئلة الحزمة ويُقال ذلك. */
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
      out.push([String(q.subject || "الدرس"), String(q.q), ch.map(String), an,
        String(q.explain || q.exp || ""), String(q.skill || "")]);
    });
    window.__BARQ_HASH = { title: String(o.title || "أسئلة الدرس"), total: out.length, used: out.length >= 6 };
    if (out.length >= 6) window.__BARQ_SESSION_Q = out;
  } catch (e) {}
  window.addEventListener("load", function () {
    setTimeout(function () {
      try {
        var h = window.__BARQ_HASH;
        if (!h || typeof toast !== "function") return;
        toast(h.used
          ? "📚 أسئلة الدرس: " + h.title + " — " + h.used + " سؤالًا"
          : "📚 أسئلة الدرس " + h.total + " فقط — البوابات ست، فتُستخدم أسئلة الحزمة هذه الجولة");
      } catch (e) {}
    }, 900);
  });
})();
