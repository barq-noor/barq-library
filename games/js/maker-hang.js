/* برق — «خمّن الكلمة»: محرّك مكتوب هنا لأن محرّك الأداة يعرض الكلمة حروفاً منفصلة
   بترتيب معكوس (كل حرف في span بـ direction:ltr)، والمحاولات رموزاً تعبيرية تظهر
   مربعات على ويندوز ٧. هذا المحرّك: مربعات بترتيب عربي صحيح، «السؤال» منفصل عن
   «تلميح» اختياري (ولا يُعرض سطر التلميح إن لم يوجد)، ولوحة حالة تملأ الشاشة.
   لا يمسّ ملفاً من ملفات الأداة. */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var HEART = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-8-4.7-8-10.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 3.8C20 16.3 12 21 12 21z" fill="#d64545" stroke="#12294d" stroke-width="1.2"/></svg>';
  var HEART_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-8-4.7-8-10.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 3.8C20 16.3 12 21 12 21z" fill="#fff" stroke="#b9c3d4" stroke-width="1.4"/></svg>';

  var CSS = [
    '*{box-sizing:border-box}html,body{max-width:100%;overflow-x:hidden}',
    'body{margin:0;background:#eef2f9;color:#1b2536;direction:rtl;font-family:"Segoe UI",Tahoma,Arial,sans-serif}',
    '.top{background:#12294d;color:#fff;padding:10px 18px;display:flex;align-items:center;gap:12px}',
    '.top .lg{width:34px;height:34px;border-radius:10px;background:#ffd22e;display:flex;align-items:center;justify-content:center;flex:0 0 auto}',
    '.top h1{font-size:clamp(15px,1.5vw,20px);margin:0;flex:1;min-width:0}',
    '.top .pos{font-size:13px;background:rgba(255,255,255,.16);border-radius:999px;padding:4px 12px;white-space:nowrap}',
    '.wrap{max-width:min(1100px,96vw);margin:8px auto;padding:0 14px}',
    '.bar{height:8px;background:#dde5f1;border-radius:6px;overflow:hidden;margin:6px 0}',
    '.bar div{height:100%;background:#ffd22e;width:0;transition:width .35s ease}',
    '.card{background:#fff;border:1px solid #dde5f1;border-radius:18px;padding:16px 20px;box-shadow:0 6px 22px rgba(18,41,77,.06)}',
    '.play{height:calc(100vh - 152px);display:flex;flex-direction:column;justify-content:space-evenly;gap:clamp(4px,1vh,12px);padding:clamp(10px,2vh,20px) clamp(14px,2vw,26px)}',
    '.stat{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;flex:0 0 auto}',
    '.stat span{background:#f2f6fc;border:1px solid #dde5f1;border-radius:999px;padding:4px 14px;font-size:13.5px;color:#5a6577}',
    '.stat b{color:#12294d;font-size:15px}',
    '.lbl{font-size:12.5px;color:#6b7891;font-weight:700}',
    '.qt{font-size:clamp(19px,2.1vw,30px);line-height:1.55;font-weight:700;margin:2px 0 12px}',
    '.hintbox{background:#fffaeb;border:1px solid #ffd22e;border-radius:12px;padding:8px 12px;margin:0 0 12px;font-size:15px;color:#7a5b00}',
    '.word{flex:0 0 auto;display:flex;flex-wrap:wrap;align-content:center;align-items:center;gap:10px;justify-content:center;margin:0;direction:rtl}',
    '.tl{width:clamp(50px,7.2vh,78px);height:clamp(58px,9vh,96px);border-radius:12px;background:#f2f6fc;border:2px solid #dde5f1;',
    'display:flex;align-items:center;justify-content:center;font-size:clamp(22px,2.4vw,32px);font-weight:800;color:#12294d;transition:.18s}',
    '.tl.on{background:#12294d;border-color:#12294d;color:#fff;animation:pop .28s ease}',
    '.tl.gap{width:clamp(20px,2.2vw,32px);border:0;background:transparent}',
    '.lives{display:flex;gap:6px;align-items:center;justify-content:center;min-height:24px;flex:0 0 auto}',
    '.lives .cap{font-size:13px;color:#6b7891;margin-inline-end:6px}',
    '.kb{display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:8px;max-width:min(900px,96vw);margin:0 auto;flex:0 0 auto;width:100%}',
    '.key{font:inherit;font-size:clamp(20px,1.9vw,26px);font-weight:700;padding:14px 0;border-radius:12px;border:1.5px solid #dde5f1;',
    'background:#fff;color:#12294d;cursor:pointer;min-height:64px;transition:.12s}',
    '.key:hover:not([disabled]){border-color:#12294d;transform:translateY(-1px)}',
    '.key.ok{background:#1e9e5a;border-color:#1e9e5a;color:#fff}',
    '.key.bad{background:#fdeceb;border-color:#d64545;color:#b3261e;animation:shake .3s ease}',
    '.key[disabled]{opacity:.55;cursor:default}',
    '.key:focus-visible{outline:3px solid #ffd22e;outline-offset:2px}',
    '.fb{min-height:30px;text-align:center;font-size:clamp(16px,1.6vw,22px);font-weight:800;flex:0 0 auto}',
    '.fb.ok{color:#1e9e5a}.fb.bad{color:#d64545}',
    '.res{text-align:center;padding:26px 10px}',
    '.res .big{font-size:clamp(40px,5vw,64px);font-weight:800;color:#12294d}',
    '.res .msg{font-size:18px;color:#5a6577;margin:8px 0 16px}',
    '.btn{font:inherit;font-size:clamp(16px,1.6vw,20px);font-weight:800;background:#12294d;color:#fff;border:0;border-radius:14px;padding:14px 34px;cursor:pointer;min-height:54px}',
    '.btn.yl{background:#ffd22e;color:#12294d}',
    '.intro{text-align:center;padding:24px 10px;min-height:calc(100vh - 132px);display:flex;flex-direction:column;justify-content:center}',
    '.intro p{font-size:17px;line-height:1.9;color:#5a6577;margin:8px 0 18px}',
    '@keyframes pop{0%{transform:scale(.7)}60%{transform:scale(1.12)}100%{transform:scale(1)}}',
    '@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(5px)}75%{transform:translateX(-5px)}}',
    '@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.card{animation:fade .24s ease}',
    '@media(max-width:560px){.kb{grid-template-columns:repeat(7,1fr)}.key{font-size:16px;padding:9px 0;min-height:44px}.tl{width:34px;height:42px}}'
  ].join('');

  var BRIDGE = '(function(){var api=null;function findAPI(w){var n=0;while(w&&n++<12){try{if(w.API){return w.API;}}catch(e){}if(w.parent&&w.parent!==w){w=w.parent;}else break;}return null;}try{api=findAPI(window)||(window.opener?findAPI(window.opener):null);}catch(e){}window.BARQ_LMS={api:function(){return api;}};})();';

  function buildHtml(o) {
    var data = {
      title: o.title || 'خمّن الكلمة',
      q: o.questions.map(function (q) {
        return { q: q.q, o: q.options.slice(), a: q.answer, h: q.explain || q.hint || '' };
      }),
      sec: Math.max(0, parseInt(o.sec, 10) || 0),
      shuf: !!o.shuf,
      pass: Math.min(100, Math.max(1, parseInt(o.pass, 10) || 60))
    };
    var json = JSON.stringify(data).replace(/</g, '\\u003c');

    var js = [
      'var D=' + json + ';',
      'var HEART_ON=' + JSON.stringify(HEART) + ',HEART_OFF=' + JSON.stringify(HEART_OFF) + ';',
      'var AR=["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];',
      'function ar(n){return String(n).split("").map(function(c){return /\\d/.test(c)?AR[+c]:c;}).join("");}',
      'function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}',
      'function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}',
      'function norm(s){return String(s||"").replace(/[\\u064B-\\u0652\\u0670\\u0640]/g,"")',
      '.replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");}',
      'var KEYS="ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("");',
      'var items=[],i=0,lives=6,got={},score=0,streak=0,best=0,over=false,t0=Date.now(),done=false,timer=null,left=0;',
      'function api(){try{return window.BARQ_LMS&&window.BARQ_LMS.api();}catch(e){return null;}}',
      'function S(k,v){try{var a=api();if(a)a.LMSSetValue(k,String(v));}catch(e){}}',
      'function C(){try{var a=api();if(a)a.LMSCommit("");}catch(e){}}',
      'function pad(n){return (n<10?"0":"")+n;}',
      'function dur(ms){var s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return pad(h)+":"+pad(m)+":"+pad(s%60);}',
      '(function(){try{var a=api();if(a&&a.LMSInitialize("")){var st="";try{st=a.LMSGetValue("cmi.core.lesson_status");}catch(e){}if(st==="not attempted"||st===""||st==="unknown")S("cmi.core.lesson_status","incomplete");C();}}catch(e){}})();',
      'function finish(){if(done)return;done=true;clearInterval(timer);',
      ' var pct=items.length?Math.round(score/items.length*100):0;var pass=pct>=D.pass;',
      ' S("cmi.core.score.min","0");S("cmi.core.score.max","100");S("cmi.core.score.raw",pct);',
      ' S("cmi.core.lesson_status",pass?"passed":"failed");S("cmi.core.session_time",dur(Date.now()-t0));C();}',
      'window.addEventListener("pagehide",finish);window.addEventListener("beforeunload",finish);',
      'function target(q){return String(q.o[q.a]||"").trim();}',
      'function paintWord(){var wd=document.getElementById("word");wd.textContent="";',
      ' var w=target(items[i]);var ok=true;',
      ' for(var k=0;k<w.length;k++){var ch=w.charAt(k);',
      '  if(ch===" "||ch==="\\u00a0"){wd.appendChild(el("div","tl gap"));continue;}',
      '  var n=norm(ch);var shown=got[n]||over;if(!shown)ok=false;',
      '  wd.appendChild(el("div","tl"+(shown?" on":""),shown?ch:"؟"));}',
      ' return ok;}',
      'function paintLives(){var lv=document.getElementById("lives");lv.textContent="";',
      ' lv.appendChild(el("span","cap","المحاولات"));',
      ' for(var k=0;k<6;k++){var d=document.createElement("span");d.innerHTML=(k<lives?HEART_ON:HEART_OFF);lv.appendChild(d);}}',
      'function paintStat(){document.getElementById("sc").textContent=ar(score*10);',
      ' document.getElementById("st").textContent=ar(streak);',
      ' document.getElementById("qn").textContent=ar(i+1);',
      ' document.getElementById("qtot").textContent=ar(items.length);}',
      'function render(){over=false;got={};lives=6;clearInterval(timer);',
            ' document.getElementById("fill").style.width=(i/items.length*100)+"%";',
      ' var q=items[i];',
      ' document.getElementById("hint").textContent=q.q;',
      ' var hb=document.getElementById("hintbox");',
      ' if(q.h&&String(q.h).trim()){document.getElementById("hintxt").textContent=q.h;hb.style.display="block";}',
      ' else{hb.style.display="none";}',
      ' document.getElementById("fb").textContent="";document.getElementById("fb").className="fb";',
      ' var kb=document.getElementById("kb");kb.textContent="";',
      ' KEYS.forEach(function(k){var b=el("button","key",k);b.type="button";',
      '  b.onclick=function(){pick(k,b);};kb.appendChild(b);});',
      ' var w=target(q);',
      ' if(norm(w.charAt(0))==="ا"&&norm(w.charAt(1))==="ل"){got["ا"]=1;got["ل"]=1;}',
      ' paintWord();paintLives();paintStat();',
      ' var tm=document.getElementById("tm");',
      ' if(D.sec>0){left=D.sec;tm.style.display="inline-block";tm.textContent=ar(left);',
      '  timer=setInterval(function(){left--;tm.textContent=ar(Math.max(left,0));if(left<=0){clearInterval(timer);if(!over)lose("انتهى الوقت.");}},1000);}',
      ' else tm.style.display="none";}',
      'function lockAll(){var bs=document.getElementById("kb").children;for(var k=0;k<bs.length;k++)bs[k].disabled=true;}',
      'function next(){setTimeout(function(){i++;if(i<items.length)render();else showResult();},1500);}',
      'function win(){over=true;lockAll();score+=1;streak++;if(streak>best)best=streak;paintStat();',
      ' var f=document.getElementById("fb");f.textContent="أحسنت! الكلمة: "+target(items[i]);f.className="fb ok";next();}',
      'function lose(msg){over=true;lockAll();streak=0;paintStat();paintWord();',
      ' var f=document.getElementById("fb");f.textContent=(msg||"")+" الكلمة: "+target(items[i]);f.className="fb bad";next();}',
      'function pick(k,btn){if(over)return;var w=target(items[i]);var n=norm(k);',
      ' var has=false;for(var x=0;x<w.length;x++)if(norm(w.charAt(x))===n){has=true;break;}',
      ' btn.disabled=true;',
      ' if(has){got[n]=1;btn.className="key ok";var ok=paintWord();paintLives();if(ok)win();}',
      ' else{lives--;btn.className="key bad";paintLives();if(lives<=0)lose("انتهت المحاولات.");}}',
      'function showResult(){document.getElementById("game").style.display="none";',
      ' var r=document.getElementById("res");r.style.display="block";',
      ' var pct=items.length?Math.round(score/items.length*100):0;',
      ' document.getElementById("big").textContent=ar(pct)+"%";',
      ' document.getElementById("msg").textContent=(pct>=D.pass?"أتقنت الكلمات. أحسنت!":"لم تبلغ نسبة النجاح، أعد المحاولة.");}',
      'function start(){items=D.shuf?sh(D.q.slice()):D.q.slice();i=0;score=0;streak=0;best=0;done=false;t0=Date.now();',
      ' document.getElementById("intro").style.display="none";',
      ' document.getElementById("res").style.display="none";',
      ' document.getElementById("game").style.display="flex";render();}',
      'document.getElementById("go").onclick=start;',
      'document.getElementById("again").onclick=function(){document.getElementById("res").style.display="none";',
      ' document.getElementById("intro").style.display="flex";};',
      'document.getElementById("ttl").textContent=D.title;document.title=D.title;'
    ].join('\n');

    return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(data.title) + '</title><style>' + CSS + '</style></head><body>' +
      '<div class="top"><div class="lg"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M13 2 L5 13 h5 l-1 9 8-11 h-5 z" fill="#12294d"/></svg></div>' +
      '<h1 id="ttl">' + esc(data.title) + '</h1></div>' +
      '<div class="wrap">' +
      '<div class="bar"><div id="fill"></div></div>' +
      '<div class="card intro" id="intro">' +
      '<div class="lbl">الطريقة</div>' +
      '<p>اقرأ السؤال، ثم اكشف العبارة المخفية باختيار حروفها من اللوحة.<br>لك ست محاولات، والحرف المكرّر يُكشف مرة واحدة.</p>' +
      '<button class="btn yl" id="go" type="button">ابدأ</button>' +
      '</div>' +
      '<div class="card play" id="game" style="display:none">' +
      '<div class="stat"><span>النقاط <b id="sc">٠</b></span><span>السلسلة <b id="st">٠</b></span><span>السؤال <b id="qn">١</b> من <b id="qtot">١</b></span><span id="tm" style="display:none"></span></div>' +
      '<div class="lbl">السؤال</div>' +
      '<div class="qt" id="hint"></div>' +
      '<div class="hintbox" id="hintbox" style="display:none"><span class="lbl">تلميح · </span><span id="hintxt"></span></div>' +
      '<div class="word" id="word"></div>' +
      '<div class="lives" id="lives"></div>' +
      '<div class="kb" id="kb"></div>' +
      '<div class="fb" id="fb"></div>' +
      '</div>' +
      '<div class="card res" id="res" style="display:none">' +
      '<div class="big" id="big"></div><div class="msg" id="msg"></div>' +
      '<button class="btn yl" id="again" type="button">أعد المحاولة</button>' +
      '</div>' +
      '<div style="text-align:center;font-size:12px;color:#6b7891;margin:10px 0">برق — خمّن الكلمة</div>' +
      '</div>' +
      '<script>' + BRIDGE + '</script>' +
      '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>' +
      '</body></html>';
  }

  global.MakerHang = { buildHtml: buildHtml };
})(window);
