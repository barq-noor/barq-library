/* Barq 5.12.64: أسئلة درس من إضافة برق عبر #barq=<base64url لـ{title, questions}>.
   للجلسة فقط: تُوضع في window.__BARQ_SESSION_Q ويقرأها اختيار الأسئلة في الحزمة،
   ولا تُحفظ في تخزين الحزمة ولا تستبدل بنك المعلم على جهازه.
   الحزمة تحتاج ستة أسئلة لبواباتها الست، فإن قلّت أسئلة الدرس عن ستة تُترك أسئلة الحزمة كما هي. */
(function () {
  try {
    var m = (location.hash || "").match(/^#barq=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    var b = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b.length % 4) b += "=";
    var o = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (!o || !Array.isArray(o.questions)) return;
    var out = [];
    o.questions.forEach(function (q, i) {
      var ch = q.choices || q.c || [];
      var an = (q.answer != null ? q.answer : q.a);
      if (!q || !q.q || !Array.isArray(ch) || ch.length < 2) return;
      if (typeof an !== "number" || an < 0 || an >= ch.length) return;
      out.push({ id: "barq-lesson-" + i, cat: "custom", level: 2, skill: String(q.skill || ""),
        q: String(q.q), opts: ch.slice(0, 4), correct: an, explain: String(q.explain || q.exp || "") });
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
          ? "📚 أسئلة الدرس: " + h.title + " — " + h.used + " سؤالًا من أصل " + h.total
          : "📚 أسئلة الدرس " + h.total + " فقط — الحزمة تحتاج ٦، فتُستخدم أسئلة الحزمة هذه الجولة");
      } catch (e) {}
    }, 800);
  });
})();
