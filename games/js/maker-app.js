/* برق — صانع الألعاب: ربط الصفحة بالحالة
   الحالة كلها في المتصفح (localStorage)، ولا يُرسل شيء إلى أي خادم. */
(function () {
  'use strict';

  var LS = 'barq-maker-state';
  var state = {
    title: '',
    questions: [],
    gameId: null,
    sec: 0,
    pass: 60,
    shuf: true
  };

  function $(id) { return document.getElementById(id); }
  function txt(el) { return (el && el.value || '').trim(); }

  function saveState() {
    try {
      localStorage.setItem(LS, JSON.stringify({
        title: state.title, questions: state.questions, gameId: state.gameId,
        sec: state.sec, pass: state.pass, shuf: state.shuf
      }));
    } catch (e) {}
  }
  function loadState() {
    try {
      var s = JSON.parse(localStorage.getItem(LS));
      if (!s) return;
      state.title = s.title || '';
      state.questions = Array.isArray(s.questions) ? s.questions : [];
      state.gameId = s.gameId || null;
      state.sec = s.sec || 0;
      state.pass = s.pass || 60;
      state.shuf = s.shuf !== false;
    } catch (e) {}
  }

  /* ---------- التبويبات ---------- */
  function initTabs() {
    var tabs = document.querySelectorAll('.tab');
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs, function (x) { x.classList.remove('is-on'); });
        t.classList.add('is-on');
        var panes = document.querySelectorAll('.pane');
        Array.prototype.forEach.call(panes, function (p) { p.classList.remove('is-on'); });
        var pane = $('pane-' + t.getAttribute('data-tab'));
        if (pane) pane.classList.add('is-on');
      });
    });
  }

  /* ---------- قائمة الأسئلة ---------- */
  function setCount() {
    var n = state.questions.length;
    var words = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    function ar(x) { return String(x).split('').map(function (c) { return /\d/.test(c) ? words[+c] : c; }).join(''); }
    $('q-count').textContent = (n ? ar(n) : '٠') + ' سؤال';
  }

  function renderQuestions() {
    var box = $('q-list');
    box.textContent = '';
    if (!state.questions.length) {
      var e = document.createElement('div');
      e.className = 'q-empty';
      e.textContent = 'لا أسئلة بعد. استخدم أحد المداخل بالأعلى، أو اضغط «أضف سؤالاً» لتكتبه بيدك.';
      box.appendChild(e);
      setCount();
      return;
    }
    state.questions.forEach(function (q, i) {
      box.appendChild(questionCard(q, i));
    });
    setCount();
  }

  var openIdx = {};

  function questionCard(q, i) {
    var item = document.createElement('div');
    item.className = 'q-item' + (openIdx[i] ? ' is-open' : '');

    var head = document.createElement('div');
    head.className = 'qh';

    var n = document.createElement('span');
    n.className = 'qn';
    n.textContent = 'سؤال ' + (i + 1);

    var sum = document.createElement('span');
    sum.className = 'qsum';
    var short = (q.q || '').trim();
    if (short.length > 70) short = short.slice(0, 70) + '…';
    sum.textContent = short || '(بلا نص)';
    sum.title = 'اضغط للتعديل';

    var tools = document.createElement('div');
    tools.className = 'q-tools';

    var edit = document.createElement('button');
    edit.className = 'icon-btn'; edit.type = 'button';
    edit.textContent = openIdx[i] ? 'طيّ' : 'تعديل';
    edit.onclick = function () { openIdx[i] = !openIdx[i]; renderQuestions(); };

    var up = document.createElement('button');
    up.className = 'icon-btn'; up.type = 'button'; up.textContent = '▲';
    up.onclick = function () { if (i > 0) { var t = state.questions[i - 1]; state.questions[i - 1] = q; state.questions[i] = t; saveState(); renderQuestions(); } };
    var down = document.createElement('button');
    down.className = 'icon-btn'; down.type = 'button'; down.textContent = '▼';
    down.onclick = function () { if (i < state.questions.length - 1) { var t = state.questions[i + 1]; state.questions[i + 1] = q; state.questions[i] = t; saveState(); renderQuestions(); } };
    var del = document.createElement('button');
    del.className = 'icon-btn'; del.type = 'button'; del.textContent = 'احذف';
    del.onclick = function () { state.questions.splice(i, 1); saveState(); renderQuestions(); };

    tools.appendChild(edit); tools.appendChild(up); tools.appendChild(down); tools.appendChild(del);
    head.appendChild(n); head.appendChild(sum); head.appendChild(tools);
    head.onclick = function (e) {
      if (e.target === head || e.target === sum || e.target === n) { openIdx[i] = !openIdx[i]; renderQuestions(); }
    };
    item.appendChild(head);

    var body = document.createElement('div');
    body.className = 'q-body';

    var ta = document.createElement('textarea');
    ta.value = q.q || '';
    ta.placeholder = 'نص السؤال';
    ta.oninput = function () { q.q = ta.value; saveState(); };
    body.appendChild(ta);

    var opts = document.createElement('div');
    opts.className = 'q-opts';
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
    (q.options || []).forEach(function (opt, k) {
      var row = document.createElement('div');
      row.className = 'q-opt';
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'ans-' + i;
      radio.checked = (q.answer === k);
      radio.title = 'الإجابة الصحيحة';
      radio.onchange = function () { q.answer = k; saveState(); };
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.value = opt || '';
      inp.placeholder = 'الخيار ' + letters[k];
      inp.oninput = function () { q.options[k] = inp.value; saveState(); };
      var rm = document.createElement('button');
      rm.className = 'icon-btn'; rm.type = 'button'; rm.textContent = '×';
      rm.onclick = function () {
        if (q.options.length <= 2) return;
        q.options.splice(k, 1);
        if (q.answer >= q.options.length) q.answer = 0;
        saveState(); renderQuestions();
      };
      row.appendChild(radio); row.appendChild(inp); row.appendChild(rm);
      opts.appendChild(row);
    });
    body.appendChild(opts);

    var bar = document.createElement('div');
    bar.className = 'q-tools';
    var add = document.createElement('button');
    add.className = 'icon-btn'; add.type = 'button';
    add.textContent = 'أضف خياراً';
    add.onclick = function () {
      if (q.options.length >= 6) return;
      q.options.push('');
      saveState(); renderQuestions();
    };
    bar.appendChild(add);
    body.appendChild(bar);

    item.appendChild(body);
    return item;
  }

  function addQuestions(list, sourceLabel) {
    if (!list || !list.length) return 0;
    list.forEach(function (q) {
      state.questions.push({
        q: q.q || '',
        options: (q.options || []).slice(),
        answer: typeof q.answer === 'number' ? q.answer : 0
      });
    });
    saveState();
    renderQuestions();
    var n = list.length;
    return n;
  }

  function note(id, msg, kind) {
    var e = $(id);
    if (!e) return;
    e.textContent = msg || '';
    e.className = 'note' + (kind ? ' ' + kind : '');
  }

  /* ---------- المدخل ١: من الأداة ---------- */
  function initTool() {
    var file = $('file-in');
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      $('file-name').textContent = f ? f.name : 'لم يُختر ملف';
      if (!f) return;
      MakerParse.fromFile(f, function (res) {
        var n = addQuestions(res.questions);
        if (res.title && !state.title) { state.title = res.title; $('act-title').value = res.title; saveState(); }
        if (n) note('file-name', 'قُرئ ' + n + ' سؤالاً من الملف.', 'ok');
        else note('file-name', res.warnings.join(' '), 'bad');
      });
    });
    $('tool-read').addEventListener('click', function () {
      var res = MakerParse.fromAnyText($('tool-text').value);
      var n = addQuestions(res.questions);
      if (n) {
        if (res.title && !state.title) { state.title = res.title; $('act-title').value = res.title; saveState(); }
        note('file-name', 'أُضيف ' + n + ' سؤالاً. راجعها بالأسفل.', 'ok');
      } else {
        note('file-name', res.warnings.join(' '), 'bad');
      }
    });
  }

  /* ---------- المدخل ٢: الذكاء الاصطناعي ---------- */
  function initAI() {
    var sel = $('ai-provider');
    var cfg = MakerAI.readCfg();
    MakerAI.loadLLM().then(function (LLM) {
      var providers = LLM.PROVIDERS || {};
      Object.keys(providers).forEach(function (k) {
        var o = document.createElement('option');
        o.value = k;
        o.textContent = providers[k].label || k;
        sel.appendChild(o);
      });
      sel.value = cfg.provider || 'gemini';
      $('ai-model').value = cfg.model || (providers[sel.value] ? providers[sel.value].model : '');
      if (cfg.apiKey) $('ai-key').value = cfg.apiKey;
      function syncKeyUrl() {
        var p = providers[sel.value];
        $('ai-keyurl').href = (p && p.keyUrl) || '#';
        if (!cfg.model) $('ai-model').value = (p && p.model) || '';
      }
      syncKeyUrl();
      sel.addEventListener('change', function () { $('ai-model').value = (providers[sel.value] || {}).model || ''; syncKeyUrl(); });
    }).catch(function () {
      var o = document.createElement('option');
      o.value = 'gemini'; o.textContent = 'Google Gemini';
      sel.appendChild(o);
    });

    function fields() {
      return {
        subject: txt($('ai-subject')),
        grade: txt($('ai-grade')),
        topic: txt($('ai-topic')),
        count: txt($('ai-count')),
        notes: txt($('ai-notes'))
      };
    }

    $('ai-prompt').addEventListener('click', function () {
      var p = MakerAI.buildPrompt(fields());
      $('ai-prompt-out').value = p;
      copyText(p, function (ok) {
        note('ai-note', ok ? 'نُسخ البرومبت. ألصقه في أي روبوت مجاني، ثم ألصق جوابه في خانة «جواب الذكاء الاصطناعي».' : 'انسخ البرومبت من الخانة أعلاه يدوياً.', ok ? 'ok' : 'bad');
      });
    });

    $('ai-open-gemini').addEventListener('click', function () {
      window.open('https://gemini.google.com/app', '_blank', 'noopener');
    });

    $('ai-save-key').addEventListener('click', function () {
      var c = { provider: sel.value, model: txt($('ai-model')), apiKey: txt($('ai-key')) };
      if (!c.apiKey) { note('ai-note', 'الصق المفتاح أولاً.', 'bad'); return; }
      MakerAI.saveCfg(c);
      note('ai-note', 'حُفظ المفتاح في هذا المتصفح فقط. لن يُرسل إلى أي خادم لنا، ولا يُرسل إلا إلى الخدمة التي اخترتها.', 'ok');
    });
    $('ai-del-key').addEventListener('click', function () {
      MakerAI.clearCfg();
      $('ai-key').value = '';
      note('ai-note', 'مُسح المفتاح من هذا المتصفح.', 'ok');
    });

    $('ai-generate').addEventListener('click', function () {
      var c = { provider: sel.value, model: txt($('ai-model')), apiKey: txt($('ai-key')) };
      if (!c.apiKey) { note('ai-note', 'لا مفتاح. استخدم طريق البرومبت الجاهز بلا مفتاح، أو الصق مفتاحك.', 'bad'); return; }
      MakerAI.saveCfg(c);
      var btn = $('ai-generate');
      btn.disabled = true;
      note('ai-note', 'جارٍ التوليد…', '');
      var p = MakerAI.buildPrompt(fields());
      MakerAI.generate(c, p, function (m) { note('ai-note', m, ''); })
        .then(function (out) {
          $('ai-answer').value = out;
          var data = MakerParse.extractJSON(out);
          var res = data ? MakerParse.collectQuestions(data) : { questions: [], warnings: ['رد النموذج ليس JSON صالحاً.'] };
          var n = addQuestions(res.questions);
          if (n) {
            if (res.title && !state.title) { state.title = res.title; $('act-title').value = res.title; saveState(); }
            note('ai-note', 'وُلّد ' + n + ' سؤالاً. راجعها بالأسفل قبل البناء.', 'ok');
          } else {
            note('ai-note', res.warnings.join(' ') || 'لم أستخرج أسئلة. انسخ الرد إلى خانة الجواب ثم اضغط «اقرأ».', 'bad');
          }
        })
        .catch(function (err) {
          note('ai-note', String(err && err.message || err), 'bad');
        })
        .then(function () { btn.disabled = false; });
    });

    $('ai-read').addEventListener('click', function () {
      var res = MakerParse.fromAnyText($('ai-answer').value);
      var n = addQuestions(res.questions);
      if (n) {
        if (res.title && !state.title) { state.title = res.title; $('act-title').value = res.title; saveState(); }
        note('ai-note', 'أُضيف ' + n + ' سؤالاً. راجعها بالأسفل.', 'ok');
      } else {
        note('ai-note', res.warnings.join(' '), 'bad');
      }
    });
  }

  function copyText(text, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { cb(true); }, function () { cb(false); });
    } else {
      var ta = $('ai-prompt-out');
      ta.select();
      try { cb(document.execCommand('copy')); } catch (e) { cb(false); }
    }
  }

  /* ---------- المدخل ٣: لصق نص ---------- */
  function initText() {
    $('text-read').addEventListener('click', function () {
      var res = MakerParse.fromAnyText($('text-in').value);
      var n = addQuestions(res.questions);
      if (n) note('text-note', 'استُخرج ' + n + ' سؤالاً. راجعها بالأسفل.', 'ok');
      else note('text-note', res.warnings.join(' '), 'bad');
    });
  }

  /* ---------- الألعاب ---------- */

  /* مشهد كل لعبة في المنتقي: ملف SVG واحد لكل عائلة، وبقية الأنماط ترث مشهد عائلتها */
  var SCENE = {
    arc_race: 'race', arc_plane: 'plane', arc_tank: 'race', arc_treasure: 'treasure',
    arc_board: 'bingo', arc_rescue: 'treasure', arc_tug: 'race', arc_penalty: 'quiz',
    arc_bowl: 'cups', arc_basket: 'balloon', arc_tower: 'bingo', arc_dates: 'map',
    arc_pirate_oman: 'treasure', arc_pirate_pal: 'treasure', arc_pirate_arab: 'treasure',
    arc_story: 'cards', tf: 'truefalse', bingo: 'bingo', race: 'race', hang: 'hang',
    cmap: 'cmap', treasure: 'treasure', escape: 'treasure', mystery: 'map', map: 'map',
    cards: 'cards', match: 'match', quiz: 'quiz', wheel: 'wheel', flip: 'flip',
    cups: 'cups', drag: 'drag', whack: 'whack', balloon: 'balloon', truefalse: 'truefalse'
  };

  function renderGames() {
    var fams = { adv: 'games-adv', sport: 'games-sport', fast: 'games-fast', group: 'games-group' };
    MakerGames.list.forEach(function (g) {
      var host = $(fams[g.fam]);
      if (!host) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'game' + (state.gameId === g.id ? ' is-on' : '');
      b.setAttribute('data-id', g.id);
      var sc = document.createElement('img');
      sc.className = 'shot'; sc.alt = ''; sc.width = 320; sc.height = 180; sc.loading = 'lazy';
      sc.src = 'img/scene/' + (SCENE[g.id] || g.id) + '.svg';
      sc.onerror = function () { if (this.parentNode) this.parentNode.removeChild(this); };
      var ic = document.createElement('div'); ic.className = 'ic'; ic.innerHTML = MakerGames.svg(g.ic);
      var nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = g.name;
      var ds = document.createElement('div'); ds.className = 'ds'; ds.textContent = g.ds;
      b.appendChild(sc); b.appendChild(ic); b.appendChild(nm); b.appendChild(ds);
      if (g.group) {
        var badge = document.createElement('span');
        badge.className = 'badge grp';
        badge.textContent = 'جماعي';
        b.appendChild(badge);
      }
      b.onclick = function () {
        state.gameId = g.id;
        saveState();
        Array.prototype.forEach.call(document.querySelectorAll('.game'), function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
        $('stage').innerHTML = '<div class="stage-empty">اختر «ابنِ المعاينة» لترى اللعبة بأسئلتك.</div>';
      };
      host.appendChild(b);
    });
  }

  function ownHtml(g) {
    var o = { title: state.title, questions: state.questions, sec: state.sec, pass: state.pass, shuf: state.shuf };
    if (g.id === 'hang') return MakerHang.buildHtml(o);
    if (g.id === 'cmap') return MakerMap.buildHtml(o);
    return MakerGroup.buildHtml(o);
  }

  function selectedGame() {
    return state.gameId ? MakerGames.byId(state.gameId) : null;
  }

  function readOpts() {
    state.sec = Math.max(0, parseInt($('opt-sec').value, 10) || 0);
    state.pass = Math.min(100, Math.max(1, parseInt($('opt-pass').value, 10) || 60));
    state.shuf = $('opt-shuf').checked;
    state.title = txt($('act-title'));
    saveState();
  }

  function checkReady() {
    var g = selectedGame();
    if (!g) return 'اختر لعبة أولاً.';
    if (!state.questions.length) return 'أضف أسئلة أولاً.';
    if (state.questions.length < g.minQ) return 'هذه اللعبة تحتاج ' + g.minQ + ' أسئلة على الأقل، وعندك ' + state.questions.length + '.';
    var bad = 0;
    state.questions.forEach(function (q) {
      if (!q.q || !q.q.trim()) bad++;
      else if (!q.options || q.options.length < 2) bad++;
      else if (q.options.some(function (o) { return !o || !String(o).trim(); })) bad++;
      else if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) bad++;
    });
    if (bad) return 'فيه ' + bad + ' سؤالاً ناقصاً (نص أو خيار فارغ أو إجابة غير محددة). أكملها بالأسفل.';
    if (!state.title) return 'اكتب «عنوان النشاط» في الخطوة الرابعة (يظهر في المنصة).';
    return '';
  }

  /* ---------- المعاينة ---------- */
  function preview() {
    readOpts();
    var problem = checkReady();
    var stage = $('stage');
    if (problem) {
      stage.innerHTML = '<div class="stage-empty"></div>';
      stage.firstChild.textContent = problem;
      note('preview-note', problem, 'bad');
      return;
    }
    note('preview-note', 'جارٍ البناء…', '');
    var g = selectedGame();
    var job;
    if (g.own || g.group) {
      job = Promise.resolve(ownHtml(g));
    } else {
      job = MakerPack.buildPackage(g, state.title, state.questions, state)
        .then(function (blob) { return MakerPack.unzipStore(blob); })
        .then(function (entries) { return MakerPack.flatten(entries, false); });
    }
    job.then(function (html) {
      stage.innerHTML = '';
      var f = document.createElement('iframe');
      f.setAttribute('title', 'معاينة اللعبة');
      f.srcdoc = html;
      stage.appendChild(f);
      note('preview-note', 'هذه هي اللعبة كما ستصل للطالب.', 'ok');
    }).catch(function (err) {
      stage.innerHTML = '<div class="stage-empty"></div>';
      stage.firstChild.textContent = 'تعذّر البناء: ' + String(err && err.message || err);
      note('preview-note', 'تعذّر البناء.', 'bad');
    });
  }

  /* ---------- التنزيل ---------- */
  function manifest(id, title, extraFiles) {
    function a(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<manifest identifier="barq-' + id + '" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" ' +
      'xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n' +
      '<metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>\n' +
      '<organizations default="ORG1"><organization identifier="ORG1"><title>' + a(title) + '</title>' +
      '<item identifier="ITEM1" identifierref="RES1"><title>' + a(title) + '</title></item></organization></organizations>\n' +
      '<resources><resource identifier="RES1" type="webcontent" adlcp:scormtype="sco" href="index.html">' +
      '<file href="index.html"/>' + (extraFiles || '') + '</resource></resources>\n</manifest>';
  }

  function downloadPack() {
    readOpts();
    var problem = checkReady();
    if (problem) { note('pack-note', problem, 'bad'); return; }
    var g = selectedGame();
    note('pack-note', 'جارٍ التجهيز…', '');
    var job;
    if (g.own || g.group) {
      job = MakerPack.ensureScorm().then(function () {
        var html = ownHtml(g);
        var enc = new TextEncoder();
        var files = [
          { name: 'imsmanifest.xml', data: enc.encode(manifest(g.id + '-' + Date.now().toString(36), state.title, '<file href="CREDITS.txt"/>')) },
          { name: 'index.html', data: enc.encode(html) },
          { name: 'CREDITS.txt', data: enc.encode('برق — تحدي الفريقين\n') }
        ];
        return window.BarqScorm.zip(files);
      });
    } else {
      job = MakerPack.buildPackage(g, state.title, state.questions, state);
    }
    job.then(function (blob) {
      MakerPack.save(blob, 'barq-' + g.id + '-' + MakerPack.stamp() + '.zip');
      note('pack-note', 'نُزّلت الحزمة (' + Math.round(blob.size / 1024) + ' ك.ب). ارفعها في المنصة كما هي دون فكّ ضغط.', 'ok');
    }).catch(function (err) {
      note('pack-note', 'تعذّر التجهيز: ' + String(err && err.message || err), 'bad');
    });
  }

  function downloadHtml() {
    readOpts();
    var problem = checkReady();
    if (problem) { note('html-note', problem, 'bad'); return; }
    var g = selectedGame();
    note('html-note', 'جارٍ التجهيز…', '');
    var job;
    if (g.own || g.group) {
      job = Promise.resolve(ownHtml(g));
    } else {
      job = MakerPack.buildPackage(g, state.title, state.questions, state)
        .then(function (blob) { return MakerPack.unzipStore(blob); })
        .then(function (entries) { return MakerPack.flatten(entries, true); });
    }
    job.then(function (html) {
      var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      MakerPack.save(blob, 'barq-' + g.id + '-' + MakerPack.stamp() + '.html');
      note('html-note', 'نُزّل الملف (' + Math.round(blob.size / 1024) + ' ك.ب). افتحه بالنقر عليه في أي جهاز بلا إنترنت.', 'ok');
    }).catch(function (err) {
      note('html-note', 'تعذّر التجهيز: ' + String(err && err.message || err), 'bad');
    });
  }

  /* ---------- التهيئة ---------- */
  function init() {
    loadState();
    initTabs();
    initTool();
    initAI();
    initText();
    renderQuestions();
    renderGames();
    $('q-add').addEventListener('click', function () {
      state.questions.push({ q: '', options: ['', '', '', ''], answer: 0 });
      saveState();
      renderQuestions();
    });
    $('q-clear').addEventListener('click', function () {
      if (!state.questions.length) return;
      if (!window.confirm('أمحو كل الأسئلة من القائمة؟')) return;
      state.questions = [];
      saveState();
      renderQuestions();
    });
    $('act-title').value = state.title || '';
    $('act-title').addEventListener('input', function () { state.title = txt($('act-title')); saveState(); });
    $('opt-sec').value = state.sec;
    $('opt-pass').value = state.pass;
    $('opt-shuf').checked = state.shuf;
    $('preview-go').addEventListener('click', preview);
    $('preview-full').addEventListener('click', function () {
      $('stage').classList.toggle('is-full');
    });
    $('dl-pack').addEventListener('click', downloadPack);
    $('dl-html').addEventListener('click', downloadHtml);
    Array.prototype.forEach.call(document.querySelectorAll('.steps .step'), function (a) {
      a.addEventListener('click', function () {
        Array.prototype.forEach.call(document.querySelectorAll('.steps .step'), function (x) { x.classList.remove('is-on'); });
        a.classList.add('is-on');
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
