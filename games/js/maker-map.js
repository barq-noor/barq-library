/* برق — «خريطة المفاهيم»: بديل «البنغو».
   السبب: البنغو كانت تكراراً لحلقة السؤال بلا معلومة إضافية على الشاشة، وتترك نصفها فارغاً.
   الخريطة تعطي ما لا تعطيه بقية الألعاب: صورة مكانية للتقدّم وعلاقة بين الأسئلة،
   وتُبنى من بيانات الأسئلة نفسها بلا حاجة إلى صور أو بيانات جديدة. */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var CSS = [
    '*{box-sizing:border-box}html,body{max-width:100%;overflow-x:hidden}',
    'body{margin:0;background:#eef2f9;color:#1b2536;direction:rtl;font-family:"Segoe UI",Tahoma,Arial,sans-serif}',
    '.top{background:#12294d;color:#fff;padding:10px 18px;display:flex;align-items:center;gap:12px}',
    '.top .lg{width:34px;height:34px;border-radius:10px;background:#ffd22e;display:flex;align-items:center;justify-content:center;flex:0 0 auto}',
    '.top h1{font-size:clamp(15px,1.5vw,20px);margin:0;flex:1;min-width:0}',
    '.top .pos{font-size:13px;background:rgba(255,255,255,.16);border-radius:999px;padding:4px 12px;white-space:nowrap}',
    '.wrap{max-width:min(1150px,97vw);margin:8px auto;padding:0 14px;height:calc(100vh - 66px);display:flex;flex-direction:column;gap:8px}',
    '.bar{height:7px;background:#dde5f1;border-radius:6px;overflow:hidden;flex:0 0 auto}',
    '.bar div{height:100%;background:#ffd22e;width:0;transition:width .35s ease}',
    '.play{flex:1 1 auto;min-height:0;flex-direction:column;gap:8px}',
    '.mapbox{background:#fff;border:1px solid #dde5f1;border-radius:18px;flex:1 1 auto;min-height:0;position:relative;overflow:hidden;',
    'box-shadow:0 6px 22px rgba(18,41,77,.06)}',
    '.mapbox svg{width:100%;height:100%;display:block}',
    '#map{position:absolute;inset:0}',
    '.stats{display:flex;gap:8px;flex:0 0 auto;padding:0 2px}',
    '.stats span{background:#f2f6fc;border:1px solid #dde5f1;border-radius:999px;padding:3px 12px;font-size:13px;color:#5a6577}',
    '.stats b{color:#12294d}',
    '.qcard{background:#fff;border:1px solid #dde5f1;border-radius:18px;padding:12px 16px;flex:0 0 auto;',
    'box-shadow:0 6px 22px rgba(18,41,77,.06);animation:fade .22s ease}',
    '.qt{font-size:clamp(17px,1.85vw,26px);line-height:1.45;font-weight:700;margin:0 0 8px}',
    '.opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '@media(max-width:720px){.opts{grid-template-columns:1fr}}',
    '.opt{font:inherit;font-size:clamp(15px,1.35vw,19px);text-align:right;padding:10px 12px;border:2px solid #dde5f1;',
    'background:#fff;color:#1b2536;border-radius:12px;cursor:pointer;min-height:48px;transition:.15s}',
    '.opt:hover:not([disabled]){border-color:#12294d;transform:translateX(-2px)}',
    '.opt .let{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;',
    'background:#eef2f9;color:#12294d;font-weight:800;margin-inline-end:8px;font-size:13px}',
    '.opt.ok{background:#e7f7ee;border-color:#1e9e5a;animation:pop .3s ease}',
    '.opt.bad{background:#fdeceb;border-color:#d64545;animation:shake .3s ease}',
    '.opt:focus-visible{outline:3px solid #ffd22e;outline-offset:2px}',
    '.fb{min-height:26px;font-size:15px;font-weight:800;margin-top:6px}',
    '.fb.ok{color:#1e9e5a}.fb.bad{color:#d64545}',
    '.res{background:#fff;border:1px solid #dde5f1;border-radius:18px;padding:26px;text-align:center}',
    '.res .big{font-size:clamp(38px,4.6vw,60px);font-weight:800;color:#12294d}',
    '.res .msg{font-size:17px;color:#5a6577;margin:6px 0 14px}',
    '.btn{font:inherit;font-size:clamp(15px,1.5vw,19px);font-weight:800;background:#12294d;color:#fff;border:0;border-radius:13px;padding:12px 30px;cursor:pointer;min-height:50px}',
    '.btn.yl{background:#ffd22e;color:#12294d}',
    '.node{cursor:default}',
    '.node .circ{transition:fill .25s ease,stroke .25s ease}',
    '.node.cur .circ{animation:pulse 1.6s infinite}',
    '.node.done .circ{fill:#12294d;stroke:#12294d}',
    '.node.miss .circ{fill:#fdeceb;stroke:#d64545}',
    '.edge{stroke:#bccbe0;stroke-width:5;fill:none;stroke-linecap:round;transition:stroke .3s ease}',
    '.edge.on{stroke:#ffd22e;stroke-width:7}',
    '.nlab{font-size:15px;font-weight:800;fill:#12294d}',
    '.nlab.done{fill:#fff}',
    '@keyframes pulse{0%{stroke-width:3}50%{stroke-width:8}100%{stroke-width:3}}',
    '@keyframes pop{0%{transform:scale(1)}45%{transform:scale(1.03)}100%{transform:scale(1)}}',
    '@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(5px)}75%{transform:translateX(-5px)}}',
    '@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'
  ].join('');

  var BRIDGE = '(function(){var api=null;function findAPI(w){var n=0;while(w&&n++<12){try{if(w.API){return w.API;}}catch(e){}if(w.parent&&w.parent!==w){w=w.parent;}else break;}return null;}try{api=findAPI(window)||(window.opener?findAPI(window.opener):null);}catch(e){}window.BARQ_LMS={api:function(){return api;}};})();';

  function buildHtml(o) {
    var data = {
      title: o.title || 'خريطة المفاهيم',
      q: o.questions.map(function (q) { return { q: q.q, o: q.options.slice(), a: q.answer }; }),
      shuf: !!o.shuf,
      pass: Math.min(100, Math.max(1, parseInt(o.pass, 10) || 60))
    };
    var json = JSON.stringify(data).replace(/</g, '\\u003c');

    var js = [
      'var D=' + json + ';',
      'var AR=["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];',
      'var LET=["أ","ب","ج","د","هـ","و"];',
      'function ar(n){return String(n).split("").map(function(c){return /\\d/.test(c)?AR[+c]:c;}).join("");}',
      'function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}',
      'function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}',
      'var Q=[],i=0,ok=0,streak=0,best=0,busy=false,done=false,t0=Date.now();',
      'function api(){try{return window.BARQ_LMS&&window.BARQ_LMS.api();}catch(e){return null;}}',
      'function S(k,v){try{var a=api();if(a)a.LMSSetValue(k,String(v));}catch(e){}}',
      'function C(){try{var a=api();if(a)a.LMSCommit("");}catch(e){}}',
      'function pad(n){return (n<10?"0":"")+n;}',
      'function dur(ms){var s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return pad(h)+":"+pad(m)+":"+pad(s%60);}',
      '(function(){try{var a=api();if(a&&a.LMSInitialize("")){var st="";try{st=a.LMSGetValue("cmi.core.lesson_status");}catch(e){}if(st==="not attempted"||st===""||st==="unknown")S("cmi.core.lesson_status","incomplete");C();}}catch(e){}})();',
      'function finish(){if(done)return;done=true;',
      ' var pct=Q.length?Math.round(ok/Q.length*100):0;var pass=pct>=D.pass;',
      ' S("cmi.core.score.min","0");S("cmi.core.score.max","100");S("cmi.core.score.raw",pct);',
      ' S("cmi.core.lesson_status",pass?"passed":"failed");S("cmi.core.session_time",dur(Date.now()-t0));C();}',
      'window.addEventListener("pagehide",finish);window.addEventListener("beforeunload",finish);',
      /* مواضع العقد: مسار متعرّج يبدأ من اليمين */
      /* التوزيع يقرأ مقاس الصندوق الفعلي فيملأ المساحة بلا فراغ وسطي:
         عرض منطقي ثابت 1000 وارتفاع مشتق من نسبة الصندوق. */
      'function layout(n,W,H){var perRow=n<=4?n:Math.ceil(n/2),rows=Math.ceil(n/perRow);',
      ' var nw=perRow<=3?220:178,pts=[];',
      ' var gap=rows>1?Math.min(150,(H-118)/(rows-1)):0;',
      ' var blockH=(rows-1)*gap+88,y0=Math.max(50,(H-blockH)/2+44);',
      ' for(var k=0;k<n;k++){var r=Math.floor(k/perRow),c=k%perRow;',
      '  var cnt=Math.min(perRow,n-r*perRow);',
      '  var idx=(r%2===0)?c:(cnt-1-c);',
      '  var span=Math.min(W-2*86,(cnt-1)*(nw+48));',
      '  var st=cnt>1?span/(cnt-1):0,x0=W/2+span/2;',
      '  var y=rows>1?(y0+r*gap):H/2;',
      '  pts.push({x:x0-idx*st,y:y});}',
      ' return {pts:pts,W:W,H:H,nw:nw};}',
      'function wrap2(t){var w=String(t||"").split(/\\s+/),a="",b="";',
      ' for(var k=0;k<w.length;k++){if((a+" "+w[k]).trim().length<=20&&!b){a=(a+" "+w[k]).trim();}else{b=(b+" "+w[k]).trim();}}',
      ' if(b.length>24)b=b.slice(0,24)+"…";return [a,b];}',
      'function drawMap(){var box=document.getElementById("map");box.textContent="";',
      ' var bw=box.clientWidth||1000,bh=box.clientHeight||420;',
      ' var W=1000,H=Math.max(200,Math.round(1000*bh/bw));',
      ' var L=layout(Q.length,W,H),nw=L.nw,svgNS="http://www.w3.org/2000/svg";',
      ' var svg=document.createElementNS(svgNS,"svg");',
      ' svg.setAttribute("viewBox","0 0 "+L.W+" "+L.H);svg.setAttribute("preserveAspectRatio","xMidYMid meet");',
      ' for(var k=0;k<L.pts.length-1;k++){var a=L.pts[k],b=L.pts[k+1];',
      '  var p=document.createElementNS(svgNS,"path");',
      '  var mx=(a.x+b.x)/2,my=(a.y+b.y)/2-36;',
      '  p.setAttribute("d","M"+a.x+" "+a.y+" Q"+mx+" "+my+" "+b.x+" "+b.y);',
      '  p.setAttribute("class","edge"+(k<i?" on":""));svg.appendChild(p);}',
      ' L.pts.forEach(function(pt,k){',
      '  var cur=(k===i);var g=document.createElementNS(svgNS,"g");',
      '  var st=(k<i)?(Q[k].miss?"miss":"done"):(cur?"cur":"");',
      '  g.setAttribute("class","node "+st);',
      '  var w=cur?nw+36:nw,hh=cur?88:70;',
      '  var r=document.createElementNS(svgNS,"rect");',
      '  r.setAttribute("x",pt.x-w/2);r.setAttribute("y",pt.y-hh/2);r.setAttribute("width",w);r.setAttribute("height",hh);',
      '  r.setAttribute("rx",cur?20:14);r.setAttribute("class","circ");',
      '  r.setAttribute("fill","#fff");r.setAttribute("stroke",cur?"#ffd22e":"#c9d6e8");r.setAttribute("stroke-width",cur?5:2.5);',
      '  g.appendChild(r);',
      '  var bd=document.createElementNS(svgNS,"circle");',
      '  bd.setAttribute("cx",pt.x+w/2-6);bd.setAttribute("cy",pt.y-hh/2+4);bd.setAttribute("r",cur?15:13);',
      '  bd.setAttribute("fill",(k<i&&!Q[k].miss)?"#ffd22e":(cur?"#12294d":"#eef2f9"));g.appendChild(bd);',
      '  var nt=document.createElementNS(svgNS,"text");',
      '  nt.setAttribute("x",pt.x+w/2-6);nt.setAttribute("y",pt.y-hh/2+9);nt.setAttribute("text-anchor","middle");',
      '  nt.setAttribute("font-size",cur?"13.5":"12");nt.setAttribute("font-weight","800");',
      '  nt.setAttribute("fill",cur?"#fff":"#12294d");',
      '  nt.textContent=(k<i&&!Q[k].miss)?"✓":ar(k+1);g.appendChild(nt);',
      '  var lines=wrap2(Q[k].q);',
      '  var t1=document.createElementNS(svgNS,"text");',
      '  t1.setAttribute("x",pt.x);t1.setAttribute("y",cur?pt.y-1:pt.y-2);t1.setAttribute("text-anchor","middle");',
      '  t1.setAttribute("font-size",cur?"16":"14");t1.setAttribute("fill",(k<i&&!Q[k].miss)?"#fff":"#1b2536");',
      '  t1.setAttribute("font-weight","800");t1.textContent=lines[0];g.appendChild(t1);',
      '  if(lines[1]){var t2=document.createElementNS(svgNS,"text");',
      '   t2.setAttribute("x",pt.x);t2.setAttribute("y",cur?pt.y+21:pt.y+18);t2.setAttribute("text-anchor","middle");',
      '   t2.setAttribute("font-size",cur?"14":"13");t2.setAttribute("fill",(k<i&&!Q[k].miss)?"#e6edfb":"#5a6577");',
      '   t2.textContent=lines[1];g.appendChild(t2);}',
      '  svg.appendChild(g);});',
      ' box.appendChild(svg);',
      ' document.getElementById("sc").textContent=ar(ok*10);',
      ' document.getElementById("st").textContent=ar(streak);',
      ' document.getElementById("pos").textContent="سؤال "+ar(i+1)+" من "+ar(Q.length);',
      ' document.getElementById("fill").style.width=(i/Q.length*100)+"%";}',
      'function render(){busy=false;drawMap();var q=Q[i];',
      ' document.getElementById("qt").textContent=q.q;',
      ' var box=document.getElementById("opts");box.textContent="";',
      ' q.o.forEach(function(t,k){var b=el("button","opt");b.type="button";',
      '  b.appendChild(el("span","let",LET[k]));b.appendChild(document.createTextNode(t));',
      '  b.onclick=function(){pick(k,b);};box.appendChild(b);});',
      ' document.getElementById("fb").textContent="";document.getElementById("fb").className="fb";}',
      'function lock(){var bs=document.getElementById("opts").children;for(var k=0;k<bs.length;k++)bs[k].disabled=true;}',
      'function pick(k,btn){if(busy)return;var q=Q[i];',
      ' if(k===q.a){busy=true;ok++;streak++;if(streak>best)best=streak;btn.className+=" ok";',
      '  var f=document.getElementById("fb");f.textContent="أحسنت! أُضيء الطريق.";f.className="fb ok";}',
      ' else{busy=true;q.miss=true;streak=0;btn.className+=" bad";',
      '  var bs=document.getElementById("opts").children;if(bs[q.a])bs[q.a].className+=" ok";',
      '  var f=document.getElementById("fb");f.textContent="الإجابة الصحيحة مظلّلة.";f.className="fb bad";}',
      ' lock();setTimeout(function(){i++;if(i<Q.length)render();else showResult();},1200);}',
      'function showResult(){finish();document.getElementById("play").style.display="none";',
      ' var r=document.getElementById("res");r.style.display="block";',
      ' var pct=Math.round(ok/Q.length*100);',
      ' document.getElementById("big").textContent=ar(pct)+"%";',
      ' document.getElementById("msg").textContent=(pct>=D.pass?"أكملت الخريطة. أحسنت!":"لم تبلغ نسبة النجاح، أعد المحاولة.");}',
      'function start(){Q=(D.shuf?sh(D.q.slice()):D.q.slice()).map(function(q){return {q:q.q,o:q.o,a:q.a,miss:false};});',
      ' i=0;ok=0;streak=0;best=0;done=false;t0=Date.now();',
      ' document.getElementById("intro").style.display="none";',
      ' document.getElementById("res").style.display="none";',
      ' document.getElementById("play").style.display="flex";render();}',
      'document.getElementById("go").onclick=start;',
      'document.getElementById("again").onclick=function(){document.getElementById("res").style.display="none";',
      ' document.getElementById("intro").style.display="block";};',
      'document.getElementById("ttl").textContent=D.title;document.title=D.title;',
      'window.addEventListener("resize",function(){if(document.getElementById("play").style.display!=="none")drawMap();});'
    ].join('\n');

    return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(data.title) + '</title><style>' + CSS + '</style></head><body>' +
      '<div class="top"><div class="lg"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M13 2 L5 13 h5 l-1 9 8-11 h-5 z" fill="#12294d"/></svg></div>' +
      '<h1 id="ttl">' + esc(data.title) + '</h1><span class="pos" id="pos"></span></div>' +
      '<div class="wrap">' +
      '<div class="bar"><div id="fill"></div></div>' +
      '<div class="card res" id="intro" style="flex:1 1 auto;display:flex;flex-direction:column;justify-content:center">' +
      '<div style="text-align:center;margin-bottom:6px"><svg viewBox="0 0 24 24" width="64" height="64"><rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#e8f0fb" stroke="#12294d" stroke-width="1.4"/><path d="M7 9 l3 6 M12 8 l4 7" stroke="#9bb4d6" stroke-width="1.4" fill="none"/><path d="M15 10 l3 3 M18 10 l-3 3" stroke="#c98a00" stroke-width="1.8"/></svg></div>' +
      '<div class="msg">كل سؤال عقدة على الخريطة. الإجابة الصحيحة تُضيء العقدة والطريق إلى التالية.<br>أكمل الخريطة كلها.</div>' +
      '<div><button class="btn yl" id="go" type="button">ابدأ الرحلة</button></div>' +
      '</div>' +
      '<div id="play" class="play" style="display:none">' +
      '<div class="stats"><span>النقاط <b id="sc">٠</b></span><span>السلسلة <b id="st">٠</b></span></div>' +
      '<div class="mapbox"><div id="map"></div></div>' +
      '<div class="qcard"><div class="qt" id="qt"></div><div class="opts" id="opts"></div><div class="fb" id="fb"></div></div>' +
      '</div>' +
      '<div class="card res" id="res" style="display:none;flex:1 1 auto;display:flex;flex-direction:column;justify-content:center">' +
      '<div class="big" id="big"></div><div class="msg" id="msg"></div>' +
      '<div><button class="btn yl" id="again" type="button">أعد المحاولة</button></div>' +
      '</div>' +
      '</div>' +
      '<script>' + BRIDGE + '</script>' +
      '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>' +
      '</body></html>';
  }

  global.MakerMap = { buildHtml: buildHtml };
})(window);
