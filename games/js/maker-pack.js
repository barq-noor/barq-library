/* برق — بناء الحزمة والملف المفرد من أسئلة المعلم
   لا يبني هذا الملف أي صيغة من رأسه: يستدعي مولّد الحزمة نفسه الموجود في الأداة
   (js/scorm1.js وjs/scorm2.js وjs/scorm3.js، نسخ حرفية من src/options/) فينتج
   imsmanifest.xml وملفات اللعبة كما ينتجها برق اليوم، بنفس ما تسجّله ولا أكثر. */
(function (global) {
  'use strict';

  var loaded = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('تعذّر تحميل ' + src)); };
      document.head.appendChild(s);
    });
  }

  function ensureScorm() {
    if (global.BarqScorm && global.BarqScorm2 && global.BarqScorm3) return Promise.resolve();
    if (loaded) return loaded;
    loaded = loadScript('js/scorm1.js')
      .then(function () { return loadScript('js/scorm2.js'); })
      .then(function () { return loadScript('js/scorm3.js'); })
      .then(function () {
        if (!global.BarqScorm) throw new Error('لم يُحمّل مولّد الحزمة.');
      });
    return loaded;
  }

  /* ---------- الصور ---------- */
  var imgCache = {};
  function fetchImg(name) {
    if (imgCache[name]) return Promise.resolve(imgCache[name]);
    return fetch('img/' + encodeURIComponent(name)).then(function (r) {
      if (!r.ok) throw new Error(name);
      return r.arrayBuffer();
    }).then(function (buf) {
      var u8 = new Uint8Array(buf);
      imgCache[name] = u8;
      return u8;
    }).catch(function () { return null; });
  }

  function loadImages(names) {
    var out = {};
    return Promise.all((names || []).map(function (n) {
      return fetchImg(n).then(function (d) { if (d) out[n] = d; });
    })).then(function () { return out; });
  }

  /* ---------- بناء الحزمة ---------- */
  function toEngineQuestions(questions) {
    return questions.map(function (q) {
      return { q: q.q, o: q.options.slice(), a: q.answer };
    });
  }

  function buildPackage(game, title, questions, opts) {
    opts = opts || {};
    var engineQs = toEngineQuestions(questions);
    var imgsP = loadImages(game.imgs || []);
    return Promise.all([ensureScorm(), imgsP]).then(function (res) {
      var imgs = res[1];
      var mode = game.id;
      var o = {
        mode: mode,
        imgs: imgs,
        sec: Math.max(0, parseInt(opts.sec, 10) || 0),
        pass: Math.min(100, Math.max(1, parseInt(opts.pass, 10) || 60)),
        shuf: !!opts.shuf
      };
      var blob;
      if (global.BarqScorm.THEMES && global.BarqScorm.THEMES[mode]) {
        blob = global.BarqScorm.build(title, engineQs, o);
      } else if (global.BarqScorm2) {
        blob = global.BarqScorm2.build(global.BarqScorm.zip, title, engineQs, o);
      } else {
        throw new Error('لا يوجد مولّد لهذه اللعبة.');
      }
      if (!blob) throw new Error('لم تُنتج الحزمة.');
      return repackage(blob);
    });
  }

  /* تحقن طبقة التحسين في index.html داخل الحزمة، ثم تعيد ضغطها بالمولّد نفسه.
     لا تضيف ملفاً جديداً ولا تغيّر imsmanifest، فلا يتأثر ما يقبله نور. */
  function repackage(blob) {
    return unzipStore(blob).then(function (entries) {
      var changed = false;
      var out = entries.map(function (e) {
        if (e.name === 'game.js' && global.MakerSkin && global.MakerSkin.patchJs) {
          var js = new TextDecoder().decode(e.data);
          var pjs = global.MakerSkin.patchJs(js);
          if (pjs !== js) {
            changed = true;
            return { name: e.name, data: new TextEncoder().encode(pjs) };
          }
        }
        if (e.name === 'index.html' && global.MakerSkin) {
          var html = new TextDecoder().decode(e.data);
          var patched = global.MakerSkin.patchHtml(html);
          if (patched !== html) {
            changed = true;
            return { name: e.name, data: new TextEncoder().encode(patched) };
          }
        }
        return { name: e.name, data: e.data };
      });
      if (!changed) return blob;
      return global.BarqScorm.zip(out);
    });
  }

  /* ---------- قراءة الحزمة (مخزن بلا ضغط كما يكتبها مولّد برق) ---------- */
  function unzipStore(blob) {
    return blob.arrayBuffer().then(function (buf) {
      var u8 = new Uint8Array(buf);
      var dv = new DataView(u8.buffer);
      var out = [], i = 0;
      var dec = new TextDecoder();
      while (i + 30 <= u8.length && dv.getUint32(i, true) === 0x04034b50) {
        var method = dv.getUint16(i + 8, true);
        var csize = dv.getUint32(i + 18, true);
        var usize = dv.getUint32(i + 22, true);
        var nlen = dv.getUint16(i + 26, true);
        var elen = dv.getUint16(i + 28, true);
        var name = dec.decode(u8.subarray(i + 30, i + 30 + nlen));
        var start = i + 30 + nlen + elen;
        var size = csize || usize;
        out.push({ name: name, method: method, data: u8.subarray(start, start + size) });
        i = start + size;
      }
      return out;
    });
  }

  function findEntry(entries, name) {
    for (var i = 0; i < entries.length; i++) if (entries[i].name === name) return entries[i];
    return null;
  }

  function mimeOf(name) {
    if (/\.jpe?g$/i.test(name)) return 'image/jpeg';
    if (/\.png$/i.test(name)) return 'image/png';
    if (/\.svg$/i.test(name)) return 'image/svg+xml';
    return 'application/octet-stream';
  }

  function b64(u8) {
    var s = '', chunk = 0x8000;
    for (var i = 0; i < u8.length; i += chunk) {
      s += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return btoa(s);
  }

  /* يبني صفحة واحدة من الحزمة: CSS وJS مضمّنان، والصور إمّا روابط نسبية (معاينة) أو مدمجة (ملف مفرد) */
  function flatten(entries, embedImages) {
    var htmlE = findEntry(entries, 'index.html');
    if (!htmlE) return Promise.reject(new Error('الحزمة بلا index.html.'));
    var dec = new TextDecoder();
    var html = dec.decode(htmlE.data);
    var cssE = findEntry(entries, 'style.css');
    var jsE = findEntry(entries, 'game.js');
    if (cssE) {
      html = html.replace(/<link[^>]*href="style\.css"[^>]*>/i, '<style>' + dec.decode(cssE.data) + '</style>');
    }
    if (jsE) {
      var js = dec.decode(jsE.data);
      if (embedImages) {
        entries.forEach(function (e) {
          if (!/^img\//.test(e.name)) return;
          var uri = 'data:' + mimeOf(e.name) + ';base64,' + b64(e.data);
          js = js.split('"' + e.name + '"').join('"' + uri + '"');
        });
      }
      html = html.replace(/<script[^>]*src="game\.js"[^>]*><\/script>/i, '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>');
    }
    return Promise.resolve(html);
  }

  /* ---------- تنزيل ---------- */
  function save(blob, filename) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  function stamp() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  global.MakerPack = {
    ensureScorm: ensureScorm,
    repackage: repackage,
    buildPackage: buildPackage,
    unzipStore: unzipStore,
    flatten: flatten,
    save: save,
    stamp: stamp,
    loadImages: loadImages
  };
})(window);
