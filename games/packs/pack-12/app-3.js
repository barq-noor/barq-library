'use strict';
/* ================= محرك اللعب وبوابات الأسئلة ================= */
var W=960,H=540,canvas=$('gameCanvas'),ctx=canvas.getContext('2d');
var FACTORIES={};
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);}
function txt(c,s,x,y,size,color,align,bold){c.fillStyle=color;c.font=(bold===false?'':'bold ')+size+'px "Segoe UI",Tahoma,Arial';c.textAlign=align||'center';c.textBaseline='middle';c.fillText(s,x,y);}
function rand(a,b){return a+Math.random()*(b-a);}
function dist(x1,y1,x2,y2){return Math.hypot(x2-x1,y2-y1);}

var G=null;
var input={keys:{},px:W/2,py:H/2,down:false,downX:0,downY:0};
function sideName(side){return side==='a'?G.names.a:G.names.b;}
function currentSide(){return G.mode==='group'?(G.segment%2===0?'a':'b'):'a';}

function makeApi(){
  return{
    W:W,H:H,input:input,
    get time(){return G?G.clock:0;},
    power:function(){return G&&G.clock<G.powerUntil;},
    slow:function(){return G&&G.clock<G.slowUntil;},
    addScore:function(n,x,y,label){
      if(!G||G.finished)return;
      var side=currentSide();
      G.scores[side]=Math.max(0,G.scores[side]+n);
      if(label!==null)floatText((label||((n>=0?'+':'')+n)),x||W/2,y||120,n>=0?'#fbbf24':'#f87171');
      updateHud();
    },
    loseLife:function(reason){
      if(!G||G.finished)return;
      var side=currentSide();G.lives[side]--;
      floatText(reason||'خسرت قلبًا',W/2,110,'#f87171');
      shake(10);
      if(G.lives[side]<=0){G.lives[side]=3;G.scores[side]=Math.max(0,G.scores[side]-100);floatText('انتهت القلوب: −100 وتجددت',W/2,160,'#f87171');}
      updateHud();
    },
    float:floatText,burst:burst,shake:shake
  };
}
var api=makeApi();
var floats=[],particles=[],shakeAmt=0;
function floatText(s,x,y,color){floats.push({s:s,x:x,y:y,color:color||'#fff',life:1.4});}
function burst(x,y,color,n){for(var i=0;i<(n||16);i++){var a=rand(0,Math.PI*2),v=rand(60,280);particles.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:rand(.4,.9),color:color,r:rand(3,7)});}}
function shake(n){shakeAmt=Math.max(shakeAmt,n);}

function pickQuestions(){
  var level=parseInt($('levelSel').value,10);
  var pool=level?bank.filter(function(q){return q.level===level;}):bank.slice();
  var rest=bank.filter(function(q){return pool.indexOf(q)<0;});
  var picked=shuffle(pool).concat(shuffle(rest));
  var out=[];
  while(out.length<6&&picked.length)out.push(picked[out.length%picked.length]);
  return out.slice(0,6);
}
function startRound(gameId,opts){
  opts=opts||{};
  var meta=GAMES.find(function(g){return g.id===gameId;});
  if(!meta||!FACTORIES[gameId]){toast('هذه اللعبة غير متاحة.');return false;}
  var names;
  if(mode==='solo'){
    var nm=($('studentName').value||'').trim()||opts.name||'';
    if(!nm){toast('اكتب اسم الطالب أولًا حتى تُسجّل نتيجته باسمه.');$('studentName').focus();window.scrollTo({top:0,behavior:'smooth'});return false;}
    names={a:nm,b:''};
  }else{
    names={a:($('teamAName').value||'').trim()||'الفريق الأول',b:($('teamBName').value||'').trim()||'الفريق الثاني'};
  }
  G={meta:meta,mode:mode,names:names,segment:0,segDuration:parseInt($('durationSel').value,10)||12,
     segLeft:0,clock:0,elapsed:0,startedAt:Date.now(),scores:{a:0,b:0},correct:{a:0,b:0},wrong:{a:0,b:0},
     lives:{a:3,b:3},questions:pickQuestions(),powerUntil:-1,slowUntil:-1,finished:false,
     paused:false,questionOpen:false,scormSent:false,instance:null,lastTs:0};
  G.segLeft=G.segDuration;
  floats=[];particles=[];shakeAmt=0;
  G.instance=FACTORIES[gameId](api);
  if(G.instance.init)G.instance.init();
  document.body.classList.add('playing');
  $('homeView').classList.add('hidden');
  $('playView').classList.remove('hidden');
  $('playTitle').textContent=meta.title;
  $('howTo').textContent=meta.how+'  •  الإجابة الصحيحة +150 و'+meta.power+'، والخاطئة −75 و'+meta.penalty+'.';
  $('scoreboard').classList.toggle('hidden',mode!=='group');
  $('hudScoreChip').classList.toggle('hidden',mode==='group');
  $('questionOverlay').classList.add('hidden');
  $('endOverlay').classList.add('hidden');
  $('pauseOverlay').classList.add('hidden');
  updateHud();
  window.scrollTo({top:0,behavior:'smooth'});
  requestAnimationFrame(loop);
  return true;
}
function updateHud(){
  if(!G)return;
  var side=currentSide();
  $('hudWhoLabel').textContent=G.mode==='group'?'دور اللعب والإجابة':'اللاعب';
  $('hudWho').textContent=sideName(side);
  $('hudScore').textContent=G.scores[side];
  $('hudGate').textContent=Math.min(G.segment+1,6)+' من 6';
  $('hudAnswers').textContent=(G.correct.a+G.correct.b)+' / '+(G.wrong.a+G.wrong.b);
  $('hudPower').textContent=api.power()?G.meta.power:(api.slow()?G.meta.penalty:'—');
  if(G.mode==='group'){
    $('sbNameA').textContent=G.names.a;$('sbNameB').textContent=G.names.b;
    $('sbScoreA').textContent=G.scores.a;$('sbScoreB').textContent=G.scores.b;
    $('teamBoxA').classList.toggle('active',side==='a'&&!G.finished);
    $('teamBoxB').classList.toggle('active',side==='b'&&!G.finished);
    $('sbTurnA').textContent=side==='a'&&!G.finished?'يلعب ويجيب الآن':'';
    $('sbTurnB').textContent=side==='b'&&!G.finished?'يلعب ويجيب الآن':'';
  }
  var pct=clamp(100-(G.segLeft/G.segDuration)*100,0,100);
  $('segmentBar').style.width=pct+'%';
  $('segmentLabel').textContent=G.finished?'انتهت الجولة':('بوابة السؤال '+(G.segment+1)+' من 6 بعد '+Math.ceil(Math.max(0,G.segLeft))+' ثوانٍ'+(G.mode==='group'?' — دور '+sideName(side):''));
}
function loop(ts){
  if(!G||G.finished)return;
  requestAnimationFrame(loop);
  if(!G.lastTs)G.lastTs=ts;
  var dt=Math.min(.05,(ts-G.lastTs)/1000);G.lastTs=ts;
  if(!G.paused)G.elapsed+=dt;
  if(G.paused||G.questionOpen)return;
  G.clock+=dt;
  G.segLeft-=dt;
  if(G.instance.update)G.instance.update(dt);
  floats=floats.filter(function(f){f.life-=dt;f.y-=42*dt;return f.life>0;});
  particles=particles.filter(function(p){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;return p.life>0;});
  drawFrame();
  updateHud();
  if(G.segLeft<=0)openQuestion();
}
function drawFrame(){
  ctx.save();
  if(shakeAmt>0){ctx.translate(rand(-shakeAmt,shakeAmt),rand(-shakeAmt,shakeAmt));shakeAmt*=.86;if(shakeAmt<.4)shakeAmt=0;}
  if(G.instance.draw)G.instance.draw(ctx);
  particles.forEach(function(p){ctx.globalAlpha=clamp(p.life*1.6,0,1);ctx.fillStyle=p.color;circ(ctx,p.x,p.y,p.r);ctx.fill();});
  ctx.globalAlpha=1;
  floats.forEach(function(f){ctx.globalAlpha=clamp(f.life,0,1);ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=5;ctx.font='bold 30px "Segoe UI",Tahoma';ctx.textAlign='center';ctx.strokeText(f.s,f.x,f.y);txt(ctx,f.s,f.x,f.y,30,f.color);});
  ctx.globalAlpha=1;
  /* قلوب ونقاط داخل الساحة */
  var side=currentSide();
  for(var i=0;i<3;i++){txt(ctx,'♥',36+i*34,34,30,i<G.lives[side]?'#fb7185':'rgba(255,255,255,.25)');}
  if(api.power())txt(ctx,G.meta.power,W/2,34,24,'#fbbf24');
  else if(api.slow())txt(ctx,G.meta.penalty,W/2,34,24,'#f87171');
  ctx.restore();
}

/* بوابة السؤال */
var qTimerInt=null,qAnswered=false;
function openQuestion(){
  if(!G||G.finished)return;
  G.questionOpen=true;qAnswered=false;
  var q=G.questions[G.segment],side=currentSide();
  $('qMeta').textContent='بوابة السؤال '+(G.segment+1)+' من 6 — مستوى '+levelName(q.level)+(G.mode==='group'?' — دور '+sideName(side)+' للإجابة':' — '+sideName(side));
  $('qText').textContent=q.q;
  $('qFeedback').className='feedback hidden';$('qFeedback').textContent='';
  $('btnContinue').classList.add('hidden');
  var order=shuffle(q.choices.map(function(c,i){return{c:c,i:i};}));
  var box=$('qChoices');box.innerHTML='';
  var letters=['أ','ب','ج','د'];
  order.forEach(function(o,pos){
    var b=document.createElement('button');b.type='button';b.className='choice';
    b.textContent=letters[pos]+') '+o.c;b.setAttribute('data-orig',o.i);
    b.onclick=function(){answerQuestion(o.i,b);};
    box.appendChild(b);
  });
  $('questionOverlay').classList.remove('hidden');
  updateHud();
  clearInterval(qTimerInt);
  var secs=G.mode==='group'?parseInt($('answerTimerSel').value,10):0;
  $('qTimerWrap').classList.toggle('hidden',!secs);
  if(secs){
    var left=secs*10;
    $('qTimerBar').style.width='100%';
    qTimerInt=setInterval(function(){
      left--;
      $('qTimerBar').style.width=clamp(left/(secs*10)*100,0,100)+'%';
      if(left<=0){clearInterval(qTimerInt);answerQuestion(-1,null);}
    },100);
  }
  var first=box.querySelector('.choice');if(first)first.focus();
}
function answerQuestion(choiceIdx,btn){
  if(qAnswered||!G)return;
  qAnswered=true;clearInterval(qTimerInt);
  var q=G.questions[G.segment],side=currentSide();
  var correct=choiceIdx===q.answer;
  document.querySelectorAll('#qChoices .choice').forEach(function(b){
    b.disabled=true;
    if(parseInt(b.getAttribute('data-orig'),10)===q.answer)b.classList.add('correct');
    else if(b===btn)b.classList.add('wrong');
  });
  var fb=$('qFeedback');
  if(correct){
    G.correct[side]++;G.scores[side]+=150;G.powerUntil=G.clock+8;G.slowUntil=-1;
    fb.className='feedback good';
    fb.textContent='إجابة صحيحة! +150 نقطة ومكافأة: '+G.meta.power+'. '+(q.explanation||'');
  }else{
    G.wrong[side]++;G.scores[side]=Math.max(0,G.scores[side]-75);G.slowUntil=G.clock+6;G.powerUntil=-1;
    fb.className='feedback bad';
    fb.textContent=(choiceIdx===-1?'انتهى وقت الإجابة! ':'إجابة خاطئة. ')+'−75 نقطة وعقوبة: '+G.meta.penalty+'. الإجابة الصحيحة: '+q.choices[q.answer]+'. '+(q.explanation||'');
  }
  $('btnContinue').textContent=G.segment>=5?'عرض النتيجة النهائية':(G.mode==='group'?'متابعة — دور الفريق الآخر':'متابعة اللعب');
  $('btnContinue').classList.remove('hidden');
  $('btnContinue').focus();
  updateHud();drawFrame();
}
$('btnContinue').onclick=function(){
  if(!G)return;
  $('questionOverlay').classList.add('hidden');
  G.questionOpen=false;G.segment++;G.lastTs=0;
  if(G.segment>=6){endRound();return;}
  G.segLeft=G.segDuration;
  if(G.instance.onSegment)G.instance.onSegment(G.segment);
  updateHud();
};

/* نهاية الجولة وبطاقة النتيجة */
var lastCardCanvas=null;
function endRound(){
  G.finished=true;G.questionOpen=false;
  var seconds=Math.max(1,Math.round(G.elapsed));
  var title,sub,recordName,recordScore;
  if(G.mode==='group'){
    if(G.scores.a===G.scores.b){title='تعادل مثير!';sub=G.names.a+' و'+G.names.b+' تعادلا بنتيجة '+G.scores.a+' نقطة لكل منهما.';}
    else{
      var win=G.scores.a>G.scores.b?'a':'b';
      title='الفائز: '+sideName(win);
      sub='انتهت المباراة بنتيجة '+G.scores.a+' مقابل '+G.scores.b+'. أحسنتم جميعًا!';
    }
    recordName=G.names.a+' ضد '+G.names.b;recordScore=Math.max(G.scores.a,G.scores.b);
  }else{
    var pct=Math.round(G.correct.a/6*100);
    title=pct>=80?'أداء رائع يا '+G.names.a+'!':pct>=50?'أحسنت يا '+G.names.a+'!':'محاولة جيدة يا '+G.names.a;
    sub='أكملت لعبة '+G.meta.title+' وأجبت عن '+G.correct.a+' من 6 أسئلة إجابة صحيحة ('+pct+'٪).';
    recordName=G.names.a;recordScore=G.scores.a;
  }
  $('endTitle').textContent=title;$('endSub').textContent=sub;
  var stats=G.mode==='group'
    ?[[G.names.a,G.scores.a],[G.names.b,G.scores.b],['صحيحة للفريقين',G.correct.a+G.correct.b],['الوقت',seconds+' ث']]
    :[['النقاط',G.scores.a],['إجابات صحيحة',G.correct.a],['إجابات خاطئة',G.wrong.a],['الوقت',seconds+' ث']];
  $('endStats').innerHTML=stats.map(function(s){return'<div><b>'+esc(s[1])+'</b><span>'+esc(s[0])+'</span></div>';}).join('');
  var results=loadResults();
  results.push({name:recordName,game:G.meta.title,score:recordScore,correct:G.correct.a+G.correct.b,wrong:G.wrong.a+G.wrong.b,seconds:seconds,date:new Date().toLocaleDateString('ar-EG')});
  saveResults(results);
  lastCardCanvas=drawScoreCard(title,sub,seconds);
  $('scoreCardPreview').src=lastCardCanvas.toDataURL('image/png');
  $('endOverlay').classList.remove('hidden');
  var note='';
  if(G.mode==='solo'){
    var sent=scormSend(Math.round(G.correct.a/6*100),seconds);
    note=sent?'أُرسلت درجتك إلى سجل درجات المنصة (SCORM).':'';
  }
  $('scormNote').textContent=note;
  updateHud();
  burst(W/2,180,'#fbbf24',40);drawFrame();
}
function drawScoreCard(title,sub,seconds){
  var c=document.createElement('canvas');c.width=1200;c.height=675;
  var x=c.getContext('2d');
  var grad=x.createLinearGradient(0,0,1200,675);grad.addColorStop(0,'#312e81');grad.addColorStop(.55,'#5b3df0');grad.addColorStop(1,'#0ea5a4');
  x.fillStyle=grad;x.fillRect(0,0,1200,675);
  x.fillStyle='rgba(255,255,255,.14)';
  [[1080,90,150],[90,600,190],[1020,590,90]].forEach(function(o){circ(x,o[0],o[1],o[2]);x.fill();});
  x.direction='rtl';
  txt(x,'ألعاب برق — '+G.meta.title,600,86,40,'#dbeafe');
  txt(x,title,600,190,64,'#ffffff');
  var main=G.mode==='group'?(G.names.a+'  '+G.scores.a+'  —  '+G.scores.b+'  '+G.names.b):(G.names.a+'  •  '+G.scores.a+' نقطة');
  txt(x,main,600,300,G.mode==='group'?48:58,'#fde68a');
  txt(x,'إجابات صحيحة: '+(G.correct.a+G.correct.b)+' من 6   •   خاطئة: '+(G.wrong.a+G.wrong.b)+'   •   الوقت: '+seconds+' ثانية',600,400,38,'#ffffff');
  txt(x,new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'}),600,490,34,'#dbeafe');
  txt(x,'حزمة ألعاب تعليمية إضافية',600,600,32,'rgba(255,255,255,.85)');
  return c;
}
$('btnDownloadCard').onclick=function(){
  if(!lastCardCanvas)return;
  lastCardCanvas.toBlob(function(blob){
    var nm=(G.mode==='group'?'الفريقان':G.names.a).replace(/[\\/:*?"<>|]/g,'-');
    downloadBlob(blob,'نتيجة-'+nm+'-'+G.meta.title+'.png');
    toast('نُزّلت صورة النتيجة باسم صاحبها.');
  },'image/png');
};
$('btnPlayAgain').onclick=function(){startRound(G.meta.id);};
function goHome(){
  if(G)G.finished=true;
  document.body.classList.remove('playing');
  clearInterval(qTimerInt);
  $('playView').classList.add('hidden');
  $('homeView').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}
$('btnEndHome').onclick=goHome;
$('btnBack').onclick=goHome;
$('btnPauseHome').onclick=goHome;
$('btnRestart').onclick=function(){if(G)startRound(G.meta.id);};
$('btnPause').onclick=function(){
  if(!G||G.questionOpen||G.finished)return;
  G.paused=true;$('pauseHow').textContent=G.meta.how;$('pauseOverlay').classList.remove('hidden');
};
$('btnResume').onclick=function(){if(G){G.paused=false;G.lastTs=0;}$('pauseOverlay').classList.add('hidden');};

/* إدخال: لمس وفأرة ولوحة مفاتيح */
function canvasPos(e){
  var r=canvas.getBoundingClientRect();
  return{x:clamp((e.clientX-r.left)/r.width*W,0,W),y:clamp((e.clientY-r.top)/r.height*H,0,H)};
}
canvas.addEventListener('pointerdown',function(e){
  var p=canvasPos(e);input.px=p.x;input.py=p.y;input.down=true;input.downX=p.x;input.downY=p.y;
  canvas.setPointerCapture(e.pointerId);
  if(G&&!G.paused&&!G.questionOpen&&!G.finished&&G.instance.pointer)G.instance.pointer('down',p.x,p.y);
  e.preventDefault();
});
canvas.addEventListener('pointermove',function(e){
  var p=canvasPos(e);var ox=input.px,oy=input.py;input.px=p.x;input.py=p.y;
  if(G&&!G.paused&&!G.questionOpen&&!G.finished&&G.instance.pointer)G.instance.pointer('move',p.x,p.y,ox,oy);
});
function pointerUp(e){
  var p=canvasPos(e);input.px=p.x;input.py=p.y;input.down=false;
  if(G&&!G.paused&&!G.questionOpen&&!G.finished&&G.instance.pointer)G.instance.pointer('up',p.x,p.y);
}
canvas.addEventListener('pointerup',pointerUp);
canvas.addEventListener('pointercancel',pointerUp);
document.addEventListener('keydown',function(e){
  input.keys[e.code]=true;
  var playing=G&&!$('playView').classList.contains('hidden');
  if(playing&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].indexOf(e.code)>=0&&!G.questionOpen)e.preventDefault();
  if(playing&&!G.paused&&!G.questionOpen&&!G.finished&&G.instance.key)G.instance.key(e.code);
  if(e.code==='Escape'&&playing&&!G.questionOpen&&!G.finished)$('btnPause').click();
});
document.addEventListener('keyup',function(e){input.keys[e.code]=false;});

/* ================= SCORM 1.2 ================= */
var scormApi=null,scormReady=false;
function findScormApi(){
  var win=window,tries=0;
  while(win&&tries<12){
    try{if(win.API)return win.API;}catch(e){return null;}
    try{if(win.parent===win)break;win=win.parent;}catch(e){break;}
    tries++;
  }
  try{if(window.opener&&window.opener.API)return window.opener.API;}catch(e){}
  return null;
}
function scormInit(){
  scormApi=findScormApi();
  if(!scormApi)return false;
  try{
    var ok=scormApi.LMSInitialize('');
    scormReady=(ok==='true'||ok===true);
    if(scormReady){
      var name=scormApi.LMSGetValue('cmi.core.student_name');
      if(name&&name!=='unknown'&&!$('studentName').value)$('studentName').value=String(name).replace(/,/g,' ').trim();
    }
  }catch(e){scormReady=false;}
  return scormReady;
}
function scormSend(percent,seconds){
  if(!G||G.scormSent)return false;
  if(!scormReady&&!scormInit())return false;
  try{
    var hh=String(Math.floor(seconds/3600)).padStart(2,'0'),mm=String(Math.floor(seconds%3600/60)).padStart(2,'0'),ss=String(seconds%60).padStart(2,'0');
    scormApi.LMSSetValue('cmi.core.score.raw',String(percent));
    scormApi.LMSSetValue('cmi.core.score.min','0');
    scormApi.LMSSetValue('cmi.core.score.max','100');
    scormApi.LMSSetValue('cmi.core.lesson_status','completed');
    scormApi.LMSSetValue('cmi.core.session_time',hh+':'+mm+':'+ss);
    var ok=scormApi.LMSCommit('');
    G.scormSent=true;
    return ok==='true'||ok===true;
  }catch(e){return false;}
}

/* حقن الأسئلة من الصفحة الحاضنة */
window.addEventListener('message',function(e){
  var d=e.data;
  if(!d||d.type!=='barq-questions'||!Array.isArray(d.questions))return;
  var norm=d.questions.map(normalizeQuestion).filter(Boolean);
  if(!norm.length)return;
  bank=norm;saveBank();renderQList();
  toast('استُلمت '+norm.length+' من أسئلة الدرس وأصبحت بنك الحزمة.');
  try{if(e.source)e.source.postMessage({type:'barq-questions-ack',count:norm.length},'*');}catch(err){}
});
window.BARQ={
  games:window.BARQ_GAMES,
  startGame:function(id){return startRound(id);},
  setQuestions:function(list){
    if(!Array.isArray(list))return 0;
    var norm=list.map(normalizeQuestion).filter(Boolean);
    if(norm.length){bank=norm;saveBank();renderQList();}
    return norm.length;
  },
  parseQuestions:parseQuestions,
  getQuestions:function(){return bank.slice();}
};