/* Barq 5.12.63: أسئلة درس من إضافة برق عبر #barq=<base64url لـ{title, questions}>.
   للجلسة فقط: لا تُحفظ في تخزين الحزمة ولا تستبدل بنك المعلم على جهازه. */
(function () {
  try {
    var m = (location.hash || "").match(/^#barq=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    var b = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b.length % 4) b += "=";
    var o = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (!o || !Array.isArray(o.questions) || !o.questions.length) return;
    var LV = { 1: "easy", 2: "medium", 3: "hard", easy: "easy", medium: "medium", hard: "hard" };
    window.__BARQ_HASH = {
      title: String(o.title || "أسئلة الدرس"),
      questions: o.questions.map(function (q) {
        var ch = q.choices || q.c || [], an = (q.answer != null ? q.answer : q.a);
        var ex = q.explain || q.explanation || q.exp || "";
        return { q: q.q, c: ch, choices: ch, a: an, answer: an,
          exp: ex, explanation: ex, level: LV[q.level] || "medium" };
      })
    };
  } catch (e) {}
  window.addEventListener("load", function () {
    setTimeout(function () {
      try {
        if (window.__BARQ_HASH && typeof toast === "function")
          toast("📚 أسئلة الدرس: " + window.__BARQ_HASH.title + " — " + window.__BARQ_HASH.questions.length + " سؤالًا");
      } catch (e) {}
    }, 700);
  });
})();
