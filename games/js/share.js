/* برق — مشاركة المجموعة: رابط ثابت (الأسئلة في #) أو ملف HTML واحد يعمل دون إنترنت */
(function () {
  'use strict';
  if (BarqData.isEmbedded()) return;
  var isHttp = /^https?:$/.test(location.protocol);
  var btn = document.createElement('button');
  btn.textContent = 'مشاركة';
  btn.style.cssText = 'position:fixed;bottom:10px;left:10px;z-index:80;border:none;border-radius:999px;padding:8px 14px;font-family:inherit;font-weight:700;font-size:13px;background:#ffd22e;color:#12294d;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer';
  document.body.appendChild(btn);

  function css(el, s) { el.style.cssText = s; return el; }
  function mk(tag, s, txt) { var e = document.createElement(tag); if (s) css(e, s); if (txt) e.textContent = txt; return e; }

  function pageUrl(h) { return location.href.split('#')[0] + (h ? '#d=' + h : ''); }

  btn.addEventListener('click', function () {
    var set = BarqData.getActive();
    var ov = css(document.createElement('div'), 'position:fixed;inset:0;background:rgba(10,20,40,.6);z-index:100;display:flex;align-items:center;justify-content:center;padding:16px');
    var box = css(document.createElement('div'), 'background:#fff;border-radius:18px;max-width:440px;width:100%;padding:18px;font-family:inherit;color:#12294d;max-height:90vh;overflow:auto');
    ov.appendChild(box);
    box.appendChild(mk('h3', 'margin:0 0 4px;font-size:17px', 'مشاركة «' + set.title + '»'));
    box.appendChild(mk('p', 'margin:0 0 12px;font-size:13px;color:#5a6577', set.questions.length + ' سؤالًا. الأسئلة داخل الرابط أو الملف فقط، ولا تُرسل لأي خادم.'));
    var note = mk('div', 'font-size:13px;margin-top:10px;color:#1e7a46');
    var urlBox = css(document.createElement('textarea'), 'width:100%;height:78px;font-size:12px;direction:ltr;border:1px solid #cfd6e2;border-radius:10px;padding:8px;box-sizing:border-box');
    urlBox.readOnly = true; urlBox.value = '...';
    var b1 = mk('button', 'width:100%;margin-top:8px;border:none;border-radius:12px;padding:12px;font-family:inherit;font-weight:800;font-size:14.5px;background:#12294d;color:#fff;cursor:pointer', 'نسخ الرابط');
    var b2 = mk('button', 'width:100%;margin-top:8px;border:none;border-radius:12px;padding:12px;font-family:inherit;font-weight:800;font-size:14.5px;background:#ffd22e;color:#12294d;cursor:pointer', 'تنزيل نسخة HTML تعمل دون إنترنت');
    var b3 = mk('button', 'width:100%;margin-top:8px;border:1px solid #cfd6e2;border-radius:12px;padding:10px;font-family:inherit;font-weight:700;font-size:14px;background:#fff;color:#12294d;cursor:pointer', 'إغلاق');
    box.appendChild(mk('div', 'font-weight:800;font-size:14px;margin-bottom:4px', 'رابط ثابت (للصق في «مرفقات المادة»)'));
    box.appendChild(urlBox); box.appendChild(b1);
    box.appendChild(mk('div', 'font-weight:800;font-size:14px;margin:14px 0 0', 'ملف واحد'));
    box.appendChild(b2); box.appendChild(note); box.appendChild(b3);
    document.body.appendChild(ov);
    b3.onclick = function () { ov.remove(); };

    var hash = null;
    BarqData.packSet(set).then(function (h) {
      hash = h;
      urlBox.value = pageUrl(h);
      if (!isHttp) note.textContent = 'ملاحظة: هذا الرابط يعمل بعد نشر الصفحات على موقع (مثل GitHub Pages).';
    });
    b1.onclick = function () {
      urlBox.select();
      var done = function () { note.textContent = 'تم نسخ الرابط.'; };
      if (navigator.clipboard) navigator.clipboard.writeText(urlBox.value).then(done, function () { document.execCommand('copy'); done(); });
      else { document.execCommand('copy'); done(); }
    };
    b2.onclick = function () {
      if (!isHttp) { note.style.color = '#a33'; note.textContent = 'التنزيل يعمل من الرابط المنشور فقط (لا من ملف محلي).'; return; }
      note.style.color = '#5a6577'; note.textContent = 'جارٍ التجهيز...';
      exportHtml(set).then(function () { note.style.color = '#1e7a46'; note.textContent = 'تم تنزيل الملف. أرسله أو أرفقه كما هو.'; })
        .catch(function () { note.style.color = '#a33'; note.textContent = 'تعذر التجهيز. جرّب الرابط.'; });
    };
  });

  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.text(); }); }
  function exportHtml(set) {
    var base = location.href.split('#')[0];
    return get(base).then(function (html) {
      var jobs = [], doc = new DOMParser().parseFromString(html, 'text/html');
      var links = [].slice.call(doc.querySelectorAll('link[rel=stylesheet]'));
      var scripts = [].slice.call(doc.querySelectorAll('script[src]'));
      links.forEach(function (l) {
        jobs.push(get(new URL(l.getAttribute('href'), base).href).then(function (t) {
          var s = doc.createElement('style'); s.textContent = t; l.replaceWith(s);
        }));
      });
      scripts.forEach(function (sc) {
        var src = sc.getAttribute('src');
        if (/lesson-.*\.js$/.test(src) || /share\.js$/.test(src)) { sc.remove(); return; }
        jobs.push(get(new URL(src, base).href).then(function (t) {
          var s = doc.createElement('script'); s.textContent = t.replace(/<\/script/gi, '<\\/script'); sc.replaceWith(s);
        }));
      });
      return Promise.all(jobs).then(function () {
        var emb = doc.createElement('script');
        var data = { id: 'embedded', title: set.title, source: 'embedded', lesson: null, teacher: null,
          questions: set.questions.map(function (q, i) { return { id: 'e-' + (i + 1), q: q.q, options: q.options, answer: q.answer }; }) };
        emb.textContent = 'window.BARQ_EMBEDDED_SET=' + JSON.stringify(data).replace(/</g, '\\u003c') + ';';
        var first = doc.querySelector('script') || doc.body.firstChild;
        first.parentNode.insertBefore(emb, first);
        // الروابط إلى الصفحة الرئيسية لا تعمل في ملف مفرد
        [].forEach.call(doc.querySelectorAll('a[href="index.html"]'), function (a) { a.setAttribute('href', 'javascript:location.reload()'); });
        var out = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
        var name = (location.pathname.split('/').pop() || 'index').replace('.html', '');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([out], { type: 'text/html;charset=utf-8' }));
        a.download = 'barq-' + name + '.html';
        document.body.appendChild(a); a.click(); a.remove();
      });
    });
  }
})();
