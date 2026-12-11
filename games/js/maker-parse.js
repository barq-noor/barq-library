/* برق — قراءة الأسئلة من ملف/JSON/نص وتحويلها إلى شكل واحد
   الشكل الموحّد: {q:"نص السؤال", options:["..."], answer:0}
   يعتمد على BarqData.parseTeacherText الموجود في js/data.js للنص الحر. */
(function (global) {
  'use strict';

  var LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'];
  var LETTER_MAP = {
    'أ': 0, 'ا': 0, 'إ': 0, 'آ': 0, 'a': 0, 'A': 0,
    'ب': 1, 'b': 1, 'B': 1,
    'ج': 2, 'c': 2, 'C': 2,
    'د': 3, 'd': 3, 'D': 3,
    'هـ': 4, 'ه': 4, 'e': 4, 'E': 4,
    'و': 5, 'f': 5, 'F': 5,
    'ز': 6, 'g': 6, 'G': 6,
    'ح': 7, 'h': 7, 'H': 7
  };
  var AR_DIGITS = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9 };

  function arToNum(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) out += (s.charAt(i) in AR_DIGITS) ? AR_DIGITS[s.charAt(i)] : s.charAt(i);
    return out;
  }

  function normText(s) {
    return String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  }

  /* إجابة بأي شكل: رقم، حرف، أو نص الخيار */
  function toIndex(ans, options) {
    if (ans == null) return -1;
    if (typeof ans === 'number' && isFinite(ans)) {
      if (ans >= 0 && ans < options.length) return ans;
      if (ans >= 1 && ans <= options.length) return ans - 1; // ترقيم يبدأ من ١
      return -1;
    }
    var t = normText(ans);
    if (!t) return -1;
    var num = arToNum(t).replace(/[^\d]/g, '');
    if (num && /^\d+$/.test(num)) {
      var n = parseInt(num, 10);
      if (n >= 0 && n < options.length) return n;
      if (n >= 1 && n <= options.length) return n - 1;
    }
    var letter = t.replace(/[()\[\].\s:：\-]/g, '');
    if (letter.length === 1 && letter in LETTER_MAP && LETTER_MAP[letter] < options.length) return LETTER_MAP[letter];
    for (var i = 0; i < options.length; i++) {
      if (normText(options[i]) === t) return i;
    }
    return -1;
  }

  /* سؤال واحد من كائن بأسماء حقول متعددة */
  function normalizeQuestion(o) {
    if (!o || typeof o !== 'object') return null;
    var q = o.q || o.question || o.text || o.title || o.prompt || o.s || o.stem;
    var opts = o.options || o.choices || o.o || o.answers || o.items || o.list;
    if (!q || !opts) return null;
    if (!Array.isArray(opts)) {
      if (typeof opts === 'object') {
        var keys = Object.keys(opts).sort();
        opts = keys.map(function (k) { return opts[k]; });
      } else return null;
    }
    var options = opts.map(function (x) {
      if (x && typeof x === 'object') return normText(x.text || x.label || x.value || x.q || '');
      return normText(x);
    }).filter(function (x) { return x !== ''; });
    if (options.length < 2) return null;
    var ans = (o.answer != null ? o.answer : (o.a != null ? o.a : (o.correct != null ? o.correct : (o.correctIndex != null ? o.correctIndex : o.answerIndex))));
    var idx = toIndex(ans, options);
    if (idx < 0) {
      // بعض المصادر تضع الإجابة الصحيحة داخل الخيارات بعلامة
      for (var i = 0; i < opts.length; i++) {
        if (opts[i] && typeof opts[i] === 'object' && (opts[i].correct === true || opts[i].isCorrect === true)) { idx = i; break; }
      }
    }
    if (idx < 0) return null;
    var out = { q: normText(q), options: options, answer: idx };
    if (o.explain || o.explanation || o.hint) out.explain = normText(o.explain || o.explanation || o.hint);
    return out;
  }

  /* استخراج كتلة JSON من نص قد يحوي شرحاً أو أسوار كود */
  function extractJSON(text) {
    var t = String(text || '').trim();
    t = t.replace(/^```(?:json|JSON)?\s*/, '').replace(/\s*```$/, '');
    var tries = [t];
    var firstObj = t.indexOf('{'), firstArr = t.indexOf('[');
    var start = firstObj < 0 ? firstArr : (firstArr < 0 ? firstObj : Math.min(firstObj, firstArr));
    var end = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
    if (start >= 0 && end > start) tries.push(t.slice(start, end + 1));
    for (var i = 0; i < tries.length; i++) {
      try { return JSON.parse(tries[i]); } catch (e) {}
    }
    return null;
  }

  function collectQuestions(data) {
    var list = null;
    var title = '';
    if (Array.isArray(data)) list = data;
    else if (data && typeof data === 'object') {
      title = normText(data.title || data.name || data.lesson || (data.lesson && data.lesson.title) || '');
      if (Array.isArray(data.questions)) list = data.questions;
      else if (Array.isArray(data.items)) list = data.items;
      else if (Array.isArray(data.qs)) list = data.qs;
      else if (data.questions && Array.isArray(data.questions.items)) list = data.questions.items;
      else if (data.data && Array.isArray(data.data)) list = data.data;
    }
    if (!list) return { questions: [], title: title, warnings: ['لم أجد قائمة أسئلة في هذا المحتوى.'] };
    var out = [], bad = 0;
    for (var i = 0; i < list.length; i++) {
      var nq = normalizeQuestion(list[i]);
      if (nq) out.push(nq); else bad++;
    }
    var warnings = [];
    if (bad) warnings.push('تُخطّي ' + bad + ' سؤالاً ناقصاً (بلا نص أو خيارين أو إجابة صحيحة).');
    if (!out.length) warnings.push('لم أجد سؤالاً مكتملاً في هذا المحتوى.');
    return { questions: out, title: title, warnings: warnings };
  }

  /* من نص: JSON إن كان، وإلا محلّل النص العربي الموجود في data.js */
  function fromAnyText(text) {
    var t = String(text || '').trim();
    if (!t) return { questions: [], title: '', warnings: ['لم تُلصق شيئاً.'] };
    var parsed = extractJSON(t);
    if (parsed) {
      var res = collectQuestions(parsed);
      if (res.questions.length) return res;
    }
    if (!global.BarqData || !global.BarqData.parseTeacherText) {
      return { questions: [], title: '', warnings: ['محلّل النص غير محمّل.'] };
    }
    var r = global.BarqData.parseTeacherText(t);
    var qs = (r.questions || []).map(function (q) {
      return { q: normText(q.q), options: q.options.map(normText), answer: q.answer };
    }).filter(function (q) { return q.q && q.options.length >= 2 && q.answer >= 0; });
    var warnings = [];
    if (r.invalidBlocks && r.invalidBlocks.length) {
      warnings.push('تُخطّي ' + r.invalidBlocks.length + ' فقرة ناقصة (رقم ' + r.invalidBlocks.join('، ') + ').');
    }
    if (!qs.length) warnings.push('لم أجد سؤالاً مكتملاً. تأكد من: نص السؤال، ثم خياران على الأقل، ثم «الإجابة: …».');
    return { questions: qs, title: '', warnings: warnings };
  }

  /* من ملف */
  function fromFile(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        cb(fromAnyText(String(reader.result || '')));
      } catch (e) {
        cb({ questions: [], title: '', warnings: ['تعذّرت قراءة الملف.'] });
      }
    };
    reader.onerror = function () { cb({ questions: [], title: '', warnings: ['تعذّرت قراءة الملف.'] }); };
    reader.readAsText(file, 'utf-8');
  }

  global.MakerParse = {
    LETTERS: LETTERS,
    normalizeQuestion: normalizeQuestion,
    extractJSON: extractJSON,
    collectQuestions: collectQuestions,
    fromAnyText: fromAnyText,
    fromFile: fromFile,
    toIndex: toIndex
  };
})(window);
