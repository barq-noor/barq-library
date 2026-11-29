/* ============================================================
   برق — نموذج بيانات مجموعة الأسئلة (GameSet)
   يدعم مصدرين:
   1) library: أسئلة درس من مكتبة برق (مهام إلكترونية جاهزة)
   2) teacher: أسئلة يكتبها المعلم أو يلصقها بنص بسيط
   ============================================================ */
(function (global) {
  'use strict';

  var LETTERS = ['أ', 'ب', 'ج', 'د'];

  // تحويل حرف/رقم الإجابة إلى فهرس 0..3
  function answerIndex(token) {
    if (token == null) return -1;
    var t = String(token).trim();
    var map = {
      'أ': 0, 'ا': 0, 'a': 0, 'A': 0, '1': 1 - 1, '١': 0,
      'ب': 1, 'b': 1, 'B': 1, '2': 1, '٢': 1,
      'ج': 2, 'c': 2, 'C': 2, 'j': 2, '3': 2, '٣': 2,
      'د': 3, 'd': 3, 'D': 3, '4': 3, '٤': 3
    };
    return (t in map) ? map[t] : -1;
  }

  /* تنسيق لصق المعلم (كل سؤال في فقرة تفصلها سطور فارغة أو تبدأ بـ «س:»):
     س: نص السؤال
     أ) الخيار الأول
     ب) الخيار الثاني
     ج) الخيار الثالث
     د) الخيار الرابع
     الإجابة: ب
     بدائل مقبولة: «س.» أو بلا س على الإطلاق؛ الخيارات «1)»..«4)» أو «-»؛
     ويمكن وضع * أو ✅ في نهاية الخيار الصحيح بدل سطر الإجابة. */
  function parseTeacherText(text) {
    var lines = String(text || '').replace(/\r/g, '').split('\n');
    var questions = [];
    var cur = null;

    function flush() {
      if (!cur) return;
      if (cur.q && cur.options.length >= 2 && cur.answer >= 0 && cur.answer < cur.options.length) {
        questions.push(cur);
      } else if (cur.q || cur.options.length) {
        cur._invalid = true;
        questions.push(cur); // تُعرض للمعلم كسؤال ناقص
      }
      cur = null;
    }

    var optRe = /^\s*(?:([أابجدABCD])|([1-4١-٤]))\s*[\)\.\-:]\s*(.+)$/;
    var dashRe = /^\s*[-•]\s*(.+)$/;
    var ansRe = /^\s*(?:الإجابة|الجواب|الصحيح|الصح)\s*[:：]?\s*(.+)$/;
    var qRe = /^\s*(?:س|السؤال)\s*[:：\.]?\s*(.+)$/;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var m;
      if ((m = line.match(qRe))) {
        flush();
        cur = { q: m[1].trim(), options: [], answer: -1 };
        continue;
      }
      if ((m = line.match(optRe))) {
        if (!cur) cur = { q: '', options: [], answer: -1 };
        var body = m[3].trim();
        if (/(\*|✅|\(صح\))\s*$/.test(body)) {
          body = body.replace(/(\*|✅|\(صح\))\s*$/, '').trim();
          cur.answer = cur.options.length;
        }
        cur.options.push(body);
        continue;
      }
      if ((m = line.match(ansRe))) {
        if (cur) cur.answer = answerIndex(m[1]);
        continue;
      }
      if ((m = line.match(dashRe))) {
        if (!cur) cur = { q: '', options: [], answer: -1 };
        var dbody = m[1].trim();
        if (/(\*|✅|\(صح\))\s*$/.test(dbody)) {
          dbody = dbody.replace(/(\*|✅|\(صح\))\s*$/, '').trim();
          cur.answer = cur.options.length;
        }
        cur.options.push(dbody);
        continue;
      }
      if (line.trim() === '') {
        flush();
        continue;
      }
      // سطر عادي: سؤال جديد إن لم يكن هناك سؤال مفتوح، وإلا امتداد لنص السؤال
      if (!cur) cur = { q: line.trim(), options: [], answer: -1 };
      else if (cur.options.length === 0) cur.q += ' ' + line.trim();
    }
    flush();

    var valid = [], invalid = [];
    questions.forEach(function (q, idx) {
      if (q._invalid) invalid.push(idx + 1);
      else valid.push({ id: 't-' + (valid.length + 1), q: q.q, options: q.options, answer: q.answer });
    });
    return { questions: valid, invalidBlocks: invalid };
  }

  // أسئلة تحيل إلى شكل/جدول/صورة/«الكتاب» دون أن يكون نصها كاملًا: تُستبعد من الألعاب
  var BOOK_RE = /(في|حسب|من|بحسب|وفق)\s*(ال)?(شكل|صورة|رسم|مخطط|جدول|خريطة)\s*(المقابل|المجاور|أدناه|أعلاه|\(|\d|[\u0660-\u0669])|انظر|لاحظ\s+(ال)?(شكل|صورة|رسم)|راجع\s+الكتاب|في\s+الكتاب|من\s+الكتاب|كتاب\s+الطالب|(الشكل|الصورة|شكل)\s*\(?[\d\u0660-\u0669]|الرسم\s+البياني|(الصورة|الشكل)\s+(المقابل|المجاور)/;
  function isBookDependent(q) { return BOOK_RE.test(q.q || ''); }

  function normalizeLibraryLesson(lessonSet) {
    return {
      id: lessonSet.id,
      title: lessonSet.title,
      source: 'library',
      lesson: lessonSet.lesson || null,
      teacher: null,
      createdAt: lessonSet.createdAt || new Date().toISOString(),
      questions: (lessonSet.questions || []).filter(function (q) { return !isBookDependent(q); }).map(function (q, i) {
        return { id: q.id || ('lib-' + (i + 1)), q: q.q, options: q.options, answer: q.answer };
      })
    };
  }

  function makeTeacherSet(title, questions) {
    return {
      id: 'teacher-' + Date.now(),
      title: title || 'أسئلة المعلم',
      source: 'teacher',
      lesson: null,
      teacher: {},
      createdAt: new Date().toISOString(),
      questions: questions
    };
  }

  // التخزين المحلي (خصوصية: لا يغادر الجهاز)
  var KEY_SETS = 'barq-games-sets';
  var KEY_ACTIVE = 'barq-games-active';

  function loadSets() {
    try { return JSON.parse(localStorage.getItem(KEY_SETS)) || []; }
    catch (e) { return []; }
  }
  function saveSet(set) {
    var sets = loadSets().filter(function (s) { return s.id !== set.id; });
    sets.push(set);
    localStorage.setItem(KEY_SETS, JSON.stringify(sets));
    return set;
  }
  function setActive(id) { localStorage.setItem(KEY_ACTIVE, id); }
  var DEMO = {
    id: 'demo', title: 'مجموعة تجريبية', source: 'demo', lesson: null, teacher: null,
    questions: [
      { id: 'd1', q: 'ما نوع الكلمة «كتاب» في جملة: قرأتُ كتابًا؟', options: ['اسم', 'فعل', 'حرف', 'ضمير'], answer: 0 },
      { id: 'd2', q: 'ما جمع كلمة «قلم»؟', options: ['أقلام', 'قلمات', 'أقلمة', 'قلوم'], answer: 0 },
      { id: 'd3', q: 'ما ضد كلمة «كبير»؟', options: ['صغير', 'طويل', 'قوي', 'بعيد'], answer: 0 },
      { id: 'd4', q: 'أي الجمل التالية جملة اسمية؟', options: ['الجوّ جميل', 'ذهب الولد', 'يلعب الطفل', 'كتب المعلم'], answer: 0 },
      { id: 'd5', q: 'كم عدد حروف اللغة العربية؟', options: ['٢٨', '٢٦', '٣٠', '٢٤'], answer: 0 },
      { id: 'd6', q: 'ما مؤنث كلمة «معلم»؟', options: ['معلمة', 'معلمات', 'معلمان', 'معلمين'], answer: 0 }
    ]
  };

  // ---- رابط/تضمين المجموعة (بلا خادم): #d=<deflate+base64url JSON> ----
  var HK = 'barq-hash-set';
  function b64u(bytes) {
    var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '=';
    var s = atob(str), a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return a;
  }
  function pipe(bytes, stream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  // نص مضغوط: صيغة مختصرة لتقليل طول الرابط
  function packSet(set) {
    var o = { t: set.title, q: set.questions.map(function (q) { return [q.q, q.options, q.answer]; }) };
    var bytes = new TextEncoder().encode(JSON.stringify(o));
    if (global.CompressionStream) {
      return pipe(bytes, new CompressionStream('deflate-raw')).then(function (z) { return 'z' + b64u(z); });
    }
    return Promise.resolve('p' + b64u(bytes));
  }
  function unpackSet(str) {
    var kind = str.charAt(0), raw = unb64u(str.slice(1));
    var p = kind === 'z' ? pipe(raw, new DecompressionStream('deflate-raw')) : Promise.resolve(raw);
    return p.then(function (bytes) {
      var o = JSON.parse(new TextDecoder().decode(bytes));
      return { id: 'link-' + str.length + '-' + str.slice(-6), title: o.t || 'مجموعة أسئلة', source: 'link', lesson: null, teacher: null,
        questions: o.q.map(function (a, i) { return { id: 'l-' + (i + 1), q: a[0], options: a[1], answer: a[2] }; }) };
    });
  }
  var hashM = /^#d=(.+)$/.exec(location.hash || '');
  var fromHash = null;
  if (hashM && !global.BARQ_EMBEDDED_SET) {
    try { var c = JSON.parse(sessionStorage.getItem(HK)); if (c && c.h === location.hash) fromHash = c.set; } catch (e) {}
    if (!fromHash) {
      document.documentElement.style.visibility = 'hidden';
      unpackSet(hashM[1]).then(function (set) {
        sessionStorage.setItem(HK, JSON.stringify({ h: location.hash, set: set }));
        location.reload();
      }).catch(function () { document.documentElement.style.visibility = ''; });
    }
  }

  function getActive() {
    if (global.BARQ_EMBEDDED_SET) return global.BARQ_EMBEDDED_SET;
    if (fromHash) return fromHash;
    var id = localStorage.getItem(KEY_ACTIVE);
    var sets = loadSets();
    var found = null;
    for (var i = 0; i < sets.length; i++) if (sets[i].id === id) found = sets[i];
    if (!found && global.BARQ_LIBRARY_LESSON) found = normalizeLibraryLesson(global.BARQ_LIBRARY_LESSON);
    if (!found && sets.length) found = sets[sets.length - 1];
    return found || DEMO;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  global.BarqData = {
    LETTERS: LETTERS,
    parseTeacherText: parseTeacherText,
    normalizeLibraryLesson: normalizeLibraryLesson,
    isBookDependent: isBookDependent,
    makeTeacherSet: makeTeacherSet,
    loadSets: loadSets, saveSet: saveSet,
    setActive: setActive, getActive: getActive,
    shuffle: shuffle,
    packSet: packSet, hasHashSet: function () { return !!(fromHash || global.BARQ_EMBEDDED_SET); },
    isEmbedded: function () { return !!global.BARQ_EMBEDDED_SET; }
  };
})(window);
