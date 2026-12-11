/* برق — «تحدي الفريقين»: وضع جماعي على السبورة التفاعلية
   لعبة واحدة مكتوبة هنا لأن محرّكات الألعاب الأخرى فردية الداخل، ولا نعدّل صفحة من صفحاتها.
   تُنتج صفحة واحدة مستقلة تعمل بلا إنترنت، وتُحزم في حزمة تُرفع في المنصة بنفس بنية برق. */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var CSS = [
    '*{box-sizing:border-box}',
    'html,body{max-width:100%;overflow-x:hidden}',
    'body{margin:0;font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:#eef2f9;color:#1b2536;direction:rtl}',
    '.top{background:#12294d;color:#fff;padding:10px 14px;display:flex;align-items:center;gap:10px}',
    '.top .lg{width:36px;height:36px;border-radius:10px;background:#ffd22e;color:#12294d;display:flex;align-items:center;justify-content:center;font-size:20px;flex:0 0 auto}',
    '.top h1{font-size:17px;margin:0;flex:1;min-width:0}',
    '.top .pos{font-size:13px;background:rgba(255,255,255,.15);border-radius:999px;padding:4px 12px;white-space:nowrap}',
    '.wrap{max-width:900px;margin:0 auto;padding:12px}',
    '.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:10px}',
    '.team{background:#fff;border:2px solid #d7dee9;border-radius:14px;padding:8px 10px;text-align:center;transition:.15s}',
    '.team .nm{font-size:13px;color:#5a6577;font-weight:700}',
    '.team .pt{font-size:26px;font-weight:800;color:#12294d;line-height:1.2}',
    '.team.cur{border-color:#ffd22e;background:#fffaeb;box-shadow:0 0 0 3px rgba(255,210,46,.35)}',
    '.team.cur .nm{color:#12294d}',
    '.card{background:#fff;border:1px solid #d7dee9;border-radius:16px;padding:14px}',
    '.turn{font-size:14px;font-weight:800;color:#2a5298;margin-bottom:6px}',
    '.qt{font-size:21px;line-height:1.8;margin:4px 0 12px;font-weight:700}',
    '.opt{display:block;width:100%;text-align:right;font:inherit;font-size:18px;padding:14px 16px;margin:9px 0;',
    'border:2px solid #d7dee9;background:#fff;color:#1b2536;border-radius:13px;cursor:pointer;min-height:56px}',
    '.opt:hover:not([disabled]){border-color:#2a5298}',
    '.opt .let{display:inline-block;min-width:30px;font-weight:800;color:#b4730d}',
    '.opt.ok{background:#e3f6ea;border-color:#1e9e5a}',
    '.opt.bad{background:#fde8e6;border-color:#d64545}',
    '.fb{min-height:26px;font-size:16px;font-weight:800;margin-top:6px}',
    '.fb.ok{color:#1e9e5a}.fb.bad{color:#d64545}',
    '.bar{height:9px;background:#e3d3aa;border-radius:6px;overflow:hidden;margin-top:10px}',
    '.bar div{height:100%;background:#d89a1b;width:0;transition:width .3s}',
    '.intro,.res{text-align:center}',
    '.intro .ic{font-size:52px}',
    '.intro h2{margin:6px 0;font-size:20px;color:#12294d}',
    '.intro p{color:#5a6577;font-size:15px;line-height:1.9}',
    '.names{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}',
    '.names input{font:inherit;font-size:15px;padding:10px;border:1.5px solid #d7dee9;border-radius:10px;width:100%}',
    '.btn{font:inherit;font-size:18px;font-weight:800;background:#12294d;color:#fff;border:0;border-radius:13px;',
    'padding:14px 30px;cursor:pointer;margin:6px 4px;min-height:52px}',
    '.btn.yl{background:#ffd22e;color:#12294d}',
    '.btn.gh{background:#fff;color:#12294d;border:2px solid #12294d}',
    '.big{font-size:58px;line-height:1.1}',
    '.win{font-size:22px;font-weight:800;color:#12294d;margin:8px 0}',
    '.scores{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0}',
    '.scores div{background:#f2f5fa;border-radius:12px;padding:8px 16px;font-weight:800}',
    '.tm{display:inline-block;background:#ffd22e;color:#12294d;border-radius:999px;padding:2px 12px;font-weight:800;margin-inline-start:6px}',
    '.tm.low{background:#d64545;color:#fff}',
    '@media(max-width:560px){.qt{font-size:18px}.opt{font-size:16px;padding:12px}.btn{font-size:16px;padding:12px 20px}.team .pt{font-size:22px}}',
    '@media(max-width:420px){.names{grid-template-columns:1fr}}'
  ].join('');

  /* جسر المنصة: نفس ما تفعله ألعاب برق اليوم، لا زيادة ولا سلوك جديد */
  var BRIDGE = [
    '(function(){var api=null;',
    'function findAPI(w){var n=0;while(w&&n++<12){try{if(w.API){return w.API;}}catch(e){}if(w.parent&&w.parent!==w){w=w.parent;}else break;}return null;}',
    'try{api=findAPI(window)||(window.opener?findAPI(window.opener):null);}catch(e){}',
    'window.BARQ_LMS={api:function(){return api;}};',
    '})();'
  ].join('');

  function buildHtml(o) {
    var data = {
      title: o.title || 'تحدي الفريقين',
      q: o.questions.map(function (q) { return { q: q.q, o: q.options.slice(), a: q.answer }; }),
      sec: Math.max(0, parseInt(o.sec, 10) || 0),
      shuf: !!o.shuf,
      pass: Math.min(100, Math.max(1, parseInt(o.pass, 10) || 60))
    };
    var json = JSON.stringify(data).replace(/</g, '\\u003c');

    var js = [
      'var D=' + json + ';',
      'var AR=["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];',
      'function ar(n){return String(n).split("").map(function(c){return /\\d/.test(c)?AR[+c]:c;}).join("");}',
      'function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}',
      'function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}',
      'var Q=[],i=0,turn=0,teams=[],locked=false,timer=null,left=0,startAt=0,done=false;',
      'var t0=Date.now();',
      'function api(){try{return window.BARQ_LMS&&window.BARQ_LMS.api();}catch(e){return null;}}',
      'function S(k,v){try{var a=api();if(a)a.LMSSetValue(k,String(v));}catch(e){}}',
      'function C(){try{var a=api();if(a)a.LMSCommit("");}catch(e){}}',
      'function pad(n){return (n<10?"0":"")+n;}',
      'function dur(ms){var s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return pad(h)+":"+pad(m)+":"+pad(s%60);}',
      '(function(){try{var a=api();if(a&&a.LMSInitialize("")){var st="";try{st=a.LMSGetValue("cmi.core.lesson_status");}catch(e){}if(st==="not attempted"||st===""||st==="unknown")S("cmi.core.lesson_status","incomplete");C();}}catch(e){}})();',
      'function finish(){if(done)return;done=true;clearInterval(timer);',
      ' var best=0,total=0;teams.forEach(function(t){if(t.pts>best)best=t.pts;total+=t.pts;});',
      ' var pct=total?Math.round(best/total*100):0;var pass=pct>=D.pass;',
      ' S("cmi.core.score.min","0");S("cmi.core.score.max","100");S("cmi.core.score.raw",pct);',
      ' S("cmi.core.lesson_status",pass?"passed":"failed");S("cmi.core.session_time",dur(Date.now()-t0));C();}',
      'window.addEventListener("pagehide",finish);window.addEventListener("beforeunload",finish);',
      'function board(){var b=document.getElementById("board");b.textContent="";',
      ' teams.forEach(function(t,k){var d=el("div","team"+(k===turn?" cur":""));',
      '  d.appendChild(el("div","nm",t.name));d.appendChild(el("div","pt",ar(t.pts)));b.appendChild(d);});}',
      'function render(){locked=false;var q=Q[i];',
      ' document.getElementById("pos").textContent="سؤال "+ar(i+1)+" من "+ar(Q.length);',
      ' document.getElementById("fill").style.width=(i/Q.length*100)+"%";',
      ' document.getElementById("turn").textContent="دور: "+teams[turn].name;',
      ' document.getElementById("qt").textContent=q.q;',
      ' var box=document.getElementById("opts");box.textContent="";',
      ' q.o.forEach(function(t,k){var b=el("button","opt");b.type="button";',
      '  b.appendChild(el("span","let",["أ","ب","ج","د","هـ","و"][k]));b.appendChild(document.createTextNode(" "+t));',
      '  b.onclick=function(){pick(k,b);};box.appendChild(b);});',
      ' document.getElementById("fb").textContent="";document.getElementById("fb").className="fb";',
      ' var tm=document.getElementById("tm");clearInterval(timer);',
      ' if(D.sec>0){left=D.sec;tm.style.display="inline-block";tm.textContent=ar(left);tm.className="tm";',
      '  timer=setInterval(function(){left--;tm.textContent=ar(Math.max(left,0));if(left<=5)tm.className="tm low";',
      '   if(left<=0){clearInterval(timer);if(!locked)reveal(q.a,"انتهى الوقت، الدور ينتقل.");}},1000);}',
      ' else tm.style.display="none";board();}',
      'function lock(){var b=document.getElementById("opts").children;for(var k=0;k<b.length;k++)b[k].disabled=true;}',
      'function reveal(a,msg){locked=true;clearInterval(timer);var b=document.getElementById("opts").children;',
      ' if(b[a])b[a].className+=" ok";lock();var f=document.getElementById("fb");',
      ' if(msg){f.textContent=msg;f.className="fb bad";}setTimeout(next,1700);}',
      'function pick(k,btn){if(locked)return;var q=Q[i];',
      ' if(k===q.a){teams[turn].pts+=10;btn.className+=" ok";locked=true;clearInterval(timer);',
      '  var f=document.getElementById("fb");f.textContent="إجابة صحيحة! +١٠ نقاط — "+teams[turn].name;f.className="fb ok";',
      '  board();setTimeout(next,1400);}',
      ' else{btn.className+=" bad";btn.disabled=true;var f=document.getElementById("fb");',
      '  f.textContent="ليست الصحيحة، الدور ينتقل.";f.className="fb bad";locked=true;clearInterval(timer);',
      '  setTimeout(function(){reveal(q.a,null);},700);}}',
      'function next(){if(i<Q.length-1){i++;turn=(turn+1)%teams.length;render();}else{finish();show();}}',
      'function show(){document.getElementById("game").style.display="none";',
      ' var r=document.getElementById("res");r.style.display="block";',
      ' var best=teams[0];teams.forEach(function(t){if(t.pts>best.pts)best=t;});',
      ' var tie=teams.filter(function(t){return t.pts===best.pts;}).length>1;',
      'var SVG_TIE=`<svg viewBox="0 0 24 24" width="62" height="62"><path d="M2 12 l5-4 5 3 5-3 5 4" fill="none" stroke="#12294d" stroke-width="2"/><circle cx="7" cy="15" r="2.2" fill="#ffd22e"/><circle cx="17" cy="15" r="2.2" fill="#c98a00"/></svg>`;var SVG_WIN=`<svg viewBox="0 0 24 24" width="62" height="62"><path d="M7 4 h10 v5 a5 5 0 0 1 -10 0 z" fill="#ffd22e" stroke="#12294d" stroke-width="1.2"/><path d="M7 5 H4 v2 a3 3 0 0 0 3 3 M17 5 h3 v2 a3 3 0 0 1 -3 3" fill="none" stroke="#12294d" stroke-width="1.2"/><rect x="10.5" y="14" width="3" height="4" fill="#12294d"/><rect x="7" y="18" width="10" height="3" rx="1" fill="#12294d"/></svg>`;',
      ' document.getElementById("ic").innerHTML=tie?SVG_TIE:SVG_WIN;',
      ' document.getElementById("win").textContent=tie?"تعادل الفريقان":"الفائز: "+best.name;',
      ' var sc=document.getElementById("scores");sc.textContent="";',
      ' teams.forEach(function(t){var d=el("div",null,t.name+" · "+ar(t.pts));sc.appendChild(d);});}',
      'function start(){var names=[];var ins=document.querySelectorAll(".names input");',
      ' for(var k=0;k<ins.length;k++)names.push((ins[k].value||"").trim()||("فريق "+ar(k+1)));',
      ' teams=names.map(function(n){return {name:n,pts:0};});',
      ' Q=D.shuf?sh(D.q.slice()):D.q.slice();i=0;turn=0;done=false;startAt=Date.now();',
      ' document.getElementById("intro").style.display="none";',
      ' document.getElementById("res").style.display="none";',
      ' document.getElementById("game").style.display="block";render();}',
      'function addTeams(n){var w=document.getElementById("names");w.textContent="";',
      ' for(var k=0;k<n;k++){var inp=document.createElement("input");inp.type="text";',
      '  inp.placeholder="اسم الفريق "+(k+1);inp.value="";w.appendChild(inp);}}',
      'document.getElementById("go").onclick=start;',
      'document.getElementById("again").onclick=function(){document.getElementById("res").style.display="none";',
      ' document.getElementById("intro").style.display="block";};',
      'document.getElementById("n2").onclick=function(){addTeams(2);};',
      'document.getElementById("n4").onclick=function(){addTeams(4);};',
      'document.getElementById("ttl").textContent=D.title;document.title=D.title;',
      'addTeams(2);'
    ].join('\n');

    return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(data.title) + '</title><style>' + CSS + '</style></head><body>' +
      '<div class="top"><div class="lg">⚡</div><h1 id="ttl">' + esc(data.title) + '</h1>' +
      '<span class="pos" id="pos"></span></div>' +
      '<div class="wrap">' +
      '<div class="board" id="board"></div>' +
      '<div class="card intro" id="intro">' +
      '<div class="ic"><svg viewBox="0 0 24 24" width="58" height="58"><path d="M4 3 l7 7 -2 2 -7-7 z" fill="#12294d"/><path d="M20 3 l-7 7 2 2 7-7 z" fill="#2a5298"/><path d="M7 15 l4 4 M17 15 l-4 4" stroke="#c98a00" stroke-width="2.4" stroke-linecap="round"/></svg></div><h2>تحدي الفريقين</h2>' +
      '<p>فريقان (أو أربعة) يتناوبان على الأسئلة. الإجابة الصحيحة ١٠ نقاط، والخطأ ينتقل الدور.<br>' +
      'اكتب أسماء الفرق ثم ابدأ.</p>' +
      '<div class="row"><button class="btn gh" id="n2" type="button">فريقان</button>' +
      '<button class="btn gh" id="n4" type="button">أربعة فرق</button></div>' +
      '<div class="names" id="names"></div>' +
      '<button class="btn yl" id="go" type="button">ابدأ التحدي</button>' +
      '</div>' +
      '<div class="card" id="game" style="display:none">' +
      '<div class="turn" id="turn"></div>' +
      '<div class="qt" id="qt"></div>' +
      '<div id="opts"></div>' +
      '<div class="fb" id="fb"></div>' +
      '<span class="tm" id="tm" style="display:none"></span>' +
      '<div class="bar"><div id="fill"></div></div>' +
      '</div>' +
      '<div class="card res" id="res" style="display:none">' +
      '<div class="big" id="ic"><svg viewBox="0 0 24 24" width="62" height="62"><path d="M7 4 h10 v5 a5 5 0 0 1 -10 0 z" fill="#ffd22e" stroke="#12294d" stroke-width="1.2"/><path d="M7 5 H4 v2 a3 3 0 0 0 3 3 M17 5 h3 v2 a3 3 0 0 1 -3 3" fill="none" stroke="#12294d" stroke-width="1.2"/><rect x="10.5" y="14" width="3" height="4" fill="#12294d"/><rect x="7" y="18" width="10" height="3" rx="1" fill="#12294d"/></svg></div><div class="win" id="win"></div>' +
      '<div class="scores" id="scores"></div>' +
      '<button class="btn yl" id="again" type="button">تحدٍّ جديد</button>' +
      '</div>' +
      '<div style="text-align:center;font-size:12px;color:#5a6577;margin:10px 0">برق ⚡ — تحدي الفريقين</div>' +
      '</div>' +
      '<script>' + BRIDGE + '</script>' +
      '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>' +
      '</body></html>';
  }

  global.MakerGroup = { buildHtml: buildHtml };
})(window);
