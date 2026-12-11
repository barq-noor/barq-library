/* برق — طبقة تحسين تُحقن في الحزمة عند بنائها، ولا تمسّ أي ملف من ملفات الأداة.
   تفعل ثلاثة أشياء:
   ١) ورقة تنسيق: عرض شاشة معقول، سلّم خطوط أكبر، خيارات بشرائح حروف، ألوان برق
      (كحلي وأصفر) بدل البنّي، وحدود تحفظ ظهور كل خيارات السؤال في ١٣٦٦×٧٦٨ بلا تمرير.
   ٢) سكربت يضيف شريحة الحرف (أ/ب/ج/د) للخيارات التي لا تحملها.
   ٣) محو الرموز التعبيرية التي لا يرسمها ويندوز ٧ (مربعات فارغة)، ووضع علامة SVG للمحطات. */
(function (global) {
  'use strict';

  var CSS = [
    /* رموز تصميم دلالية بدل الألوان المتفرقة (نمط مأخوذ من openquizzer، مكتوب بأسلوب برق) */
    ':root{--bq-bg:#eef2f9;--bq-card:#fff;--bq-line:#dde5f1;--bq-text:#1b2536;--bq-muted:#5a6577;',
    '--bq-accent:#12294d;--bq-brand:#ffd22e;--bq-ok:#1e9e5a;--bq-bad:#d64545}',
    'body,:root{--ac:#12294d!important;background:var(--bq-bg)!important;color:var(--bq-text)!important}',
    'button:focus-visible,.opt:focus-visible,.cell:focus-visible,.key:focus-visible,',
    '.btn:focus-visible,a:focus-visible{outline:3px solid var(--bq-brand)!important;outline-offset:2px!important}',
    '.opt,.cell,.key,.btn{transition:transform .15s ease,background .15s ease,border-color .15s ease,box-shadow .15s ease}',
    '.top,.hd{background:#12294d!important}',
    '.card{background:#fff!important;border-color:#dde5f1!important;border-radius:14px!important;',
    'padding:10px 14px!important;margin-top:6px!important;box-shadow:0 4px 18px rgba(18,41,77,.06)!important;',
    'animation:barqFade .22s ease}',
    /* عرض الشاشة وسلّم الخطوط */
    '.wrap{max-width:min(1060px,96vw)!important;margin:4px auto!important;padding:6px 14px!important}',
    '#app{max-width:min(1060px,96vw)!important;margin:4px auto!important;padding:6px 14px!important}',
    '.qt{font-size:clamp(19px,2.05vw,30px)!important;line-height:1.5!important;margin:2px 0 8px!important}',
    '.opt{font-size:clamp(16px,1.45vw,21px)!important;padding:9px 14px!important;margin:6px 0!important;',
    'min-height:50px!important;border-radius:12px!important;border-color:#dde5f1!important;',
    'transition:transform .12s ease,background .12s ease,border-color .12s ease!important}',
    '.opt:hover:not([disabled]){transform:translateX(-3px)!important;border-color:#12294d!important}',
    '.opt.ok{animation:barqPop .3s ease}',
    '.opt.bad{animation:barqShake .28s ease}',
    /* شريحة الحرف */
    '.let{display:inline-flex!important;align-items:center!important;justify-content:center!important;',
    'width:30px!important;height:30px!important;border-radius:9px!important;background:#eef2f9!important;',
    'color:#12294d!important;font-weight:800!important;margin-inline-end:9px!important;flex:0 0 auto!important}',
    '.btn{background:#12294d!important;border-radius:12px!important}',
    '.btn.yes{background:#1e9e5a!important}.btn.no{background:#d64545!important}',
    /* عائلة المغامرات: ضغط المسافات حتى تظهر الخيارات الأربعة في ٧٦٨ */
    '.jr{padding:2px!important;gap:4px!important}',
    '.node{min-width:44px!important}',
    '.ni{width:34px!important;height:34px!important;line-height:30px!important;font-size:16px!important}',
    '.nn{font-size:10px!important;margin-top:1px!important}',
    '.meta{font-size:13px!important;margin:2px 0!important}',
    '.story{font-size:13px!important;margin-bottom:2px!important}',
    '.pic{margin:0 0 6px!important}',
    '.pic img{max-height:29vh!important;object-fit:cover!important}',
    '.pcap{font-size:12px!important;margin-top:2px!important}',
    '.fact{font-size:13px!important;padding:6px 10px!important;margin-top:4px!important}',
    '.crs{font-size:10px!important;margin:6px 0!important}',
    /* شبكات الألعاب: لا تتضخم على الشاشات العريضة */
    '.grid{max-width:min(560px,92vw)!important;margin:8px auto!important;gap:8px!important}',
    '.cell{font-size:clamp(22px,2.6vw,34px)!important;max-height:23vh!important}',
    '.kb{max-width:min(760px,96vw)!important;margin:6px auto 0!important}',
    /* ألعاب الحركة: اللوحة في المنتصف وبحجم معقول */
    '.cv{display:block!important;margin:0 auto!important;width:100%!important;max-width:760px!important;height:auto!important;max-height:44vh!important}',
    '.bwrap{max-width:760px!important;margin:0 auto!important}',
    '@keyframes barqPop{0%{transform:scale(1)}45%{transform:scale(1.03)}100%{transform:scale(1)}}',
    '@keyframes barqShake{0%,100%{transform:translateX(0)}25%{transform:translateX(5px)}75%{transform:translateX(-5px)}}',
    '@keyframes barqFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '@media(max-width:600px){.qt{font-size:18px!important}.opt{font-size:16px!important}.pic img{max-height:24vh!important}}'
  ].join('');

  var SCRIPT = [
    '(function(){',
    'var LET=["أ","ب","ج","د","هـ","و"];',
    'var EMO=/[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{FE0F}\\u{200D}\\u{2190}-\\u{21FF}\\u{2705}\\u{274C}]/gu;',
    'var PIN=\'<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" style="vertical-align:-3px"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" fill="#12294d"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>\';',
    'function onlyEmoji(t){return t.replace(EMO,"").replace(/\\s/g,"")==="";}',
    /* شريحة الحرف لكل خيار لا يحملها */
    'function chips(){',
    ' var all=document.querySelectorAll(".opt");var seen=[];',
    ' for(var i=0;i<all.length;i++){var o=all[i];',
    '  if(o.querySelector(".let"))continue;',
    '  var p=o.parentNode;if(!p)continue;',
    '  var sibs=p.querySelectorAll(".opt");if(sibs.length<2||sibs.length>6)continue;',
    '  var idx=Array.prototype.indexOf.call(sibs,o);if(idx<0)continue;',
    '  var s=document.createElement("span");s.className="let";s.textContent=LET[idx]||"";',
    '  o.insertBefore(s,o.firstChild);}',
    '}',
    'function clean(root){',
    ' var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);',
    ' var nodes=[],n;while(n=walker.nextNode())nodes.push(n);',
    ' nodes.forEach(function(t){',
    '  var v=t.nodeValue;if(!v||!EMO.test(v))return;EMO.lastIndex=0;',
    '  var p=t.parentNode;if(!p)return;',
    '  if(onlyEmoji(v)){',
    '   var tag=p.tagName;',
    '   if(tag==="SPAN"||tag==="DIV"||tag==="B"||tag==="I"){',
    '    if(p.className&&/(ni|ic|ico|icon|logo|lg)/.test(p.className)){p.innerHTML=PIN;return;}',
    '    if(p.childNodes.length===1){p.textContent="";return;}',
    '   }',
    '   t.nodeValue="";return;}',
    '  t.nodeValue=v.replace(EMO,"").replace(/\\s{2,}/g," ").replace(/^\\s+|\\s+$/g,"");',
    ' });',
    '}',
    'function run(){try{chips();clean(document.body);}catch(e){}}',
    'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();',
    'setTimeout(run,250);setTimeout(run,900);setTimeout(run,1800);',
    'try{var mo=new MutationObserver(function(){clearTimeout(window.__bqT);window.__bqT=setTimeout(run,100);});',
    'mo.observe(document.body,{childList:true,subtree:true});}catch(e){}',
    '})();'
  ].join('\n');

  function patchHtml(html) {
    if (!html || html.indexOf('data-barq-skin') >= 0) return html;
    var head = '<style data-barq-skin="1">' + CSS + '</style>';
    var body = '<script data-barq-skin="1">' + SCRIPT + '</script>';
    var out = html;
    if (/<\/head>/i.test(out)) out = out.replace(/<\/head>/i, head + '</head>');
    else out = head + out;
    if (/<\/body>/i.test(out)) out = out.replace(/<\/body>/i, body + '</body>');
    else out = out + body;
    return out;
  }

  /* تعريب ما يظهر باللاتينية داخل الألعاب (سرعة السيارة) */
  var JS_MAP = [
    ['"km/h"', '"كم/س"'],
    ["'km/h'", "'كم/س'"],
    ['km/h', 'كم/س']
  ];
  function patchJs(js) {
    var out = String(js || '');
    for (var i = 0; i < JS_MAP.length; i++) out = out.split(JS_MAP[i][0]).join(JS_MAP[i][1]);
    return out;
  }

  global.MakerSkin = { css: CSS, script: SCRIPT, patchHtml: patchHtml, patchJs: patchJs };
})(window);
