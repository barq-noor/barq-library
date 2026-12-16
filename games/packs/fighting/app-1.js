"use strict";
/* ================= data ================= */
var FIGHTERS=[
 {id:"laith",name:"ليث الريح",style:"مناور سريع يضرب ويختفي قبل أن يراه خصمه",special:"إعصار الرمال",
  speed:9,power:6,defense:5,energy:7,color:"#2ee6c8",dark:"#0f766e",skin:"#f2c79b",hair:"#2b2118",acc:"band"},
 {id:"sakhr",name:"صخر الجبل",style:"قوة ثقيلة وضربات تهز أرض الحلبة",special:"قبضة الزلزال",
  speed:5,power:10,defense:8,energy:5,color:"#ff9d2e",dark:"#9a3412",skin:"#d99a63",hair:"#171310",acc:"turban"},
 {id:"nada",name:"ندى النور",style:"طاقة متدفقة وضربة خاصة تشحن بسرعة مذهلة",special:"موجة النور",
  speed:7,power:6,defense:6,energy:10,color:"#9b6bff",dark:"#5b21b6",skin:"#f6cfae",hair:"#3b2416",acc:"pony"},
 {id:"fares",name:"فارس البرق",style:"مقاتل متوازن يجمع السرعة والقوة معًا",special:"صاعقة الفارس",
  speed:8,power:8,defense:6,energy:8,color:"#ffc93c",dark:"#b45309",skin:"#eab98a",hair:"#241a10",acc:"band"},
 {id:"salma",name:"سلمى الدرع",style:"دفاع صلب يمتص الضربات ويرد في اللحظة المناسبة",special:"جدار الرمال",
  speed:6,power:7,defense:10,energy:6,color:"#37e08b",dark:"#166534",skin:"#f2c79b",hair:"#20140c",acc:"hood"},
 {id:"raad",name:"رعد السماء",style:"هجوم ناري وضربة خاصة مدمرة",special:"صاعقة السماء",
  speed:7,power:9,defense:5,energy:9,color:"#38b6ff",dark:"#1d4ed8",skin:"#c9854f",hair:"#0f0d0b",acc:"cap"}
];
var ARENAS=[
 {id:"fort",name:"ساحة الحصن",sky:["#2a2a72","#b3546e","#ffb35c"],ground:"#5b3a2e",far:"#3d2b5c",near:"#2a1e45"},
 {id:"oasis",name:"واحة النخيل",sky:["#123a6e","#1f7a8c","#ffd98a"],ground:"#7a5a33",far:"#14532d",near:"#0b3524"},
 {id:"peak",name:"قمة الجبل",sky:["#101736","#33418f","#8fb7ff"],ground:"#3c4166",far:"#232a55",near:"#171d3d"},
 {id:"port",name:"ميناء الغنجة",sky:["#1b2a6b","#7a3b7d","#ff9d6b"],ground:"#4a3550",far:"#2c2150",near:"#1c1436"}
];

var DEFAULT_QUESTIONS=[
 {q:"ما جمع كلمة «كتاب»؟",choices:["كاتب","كتب","مكتبة","كتابة"],correct:1,hint:"فكّر في وزن «فُعُل» مثل قلم وأقلام بصيغة أخرى.",skill:"الجمع"},
 {q:"ما الفاعل في جملة: «كتبَ الطالبُ الدرسَ»؟",choices:["الدرس","كتب","الطالب","في الجملة"],correct:2,hint:"اسأل: من الذي كتب؟",skill:"النحو"},
 {q:"ما ضد كلمة «شجاع»؟",choices:["قوي","جبان","سريع","ذكي"],correct:1,hint:"الشجاع يقدم، وضده يحجم خوفًا.",skill:"المفردات"},
 {q:"ما نوع كلمة «في» في جملة: «الكتاب في الحقيبة»؟",choices:["اسم","فعل","حرف جر","ضمير"],correct:2,hint:"كلمة صغيرة تربط الاسم بما قبلها.",skill:"أقسام الكلام"},
 {q:"أي كلمة هي فعل ماضٍ؟",choices:["يكتب","اكتب","كتب","كاتب"],correct:2,hint:"الفعل الماضي يدل على حدث انتهى.",skill:"الأفعال"},
 {q:"ما المفعول به في: «شربَ الولدُ الماءَ»؟",choices:["شرب","الولد","الماء","لا يوجد"],correct:2,hint:"اسأل: ماذا شرب الولد؟",skill:"النحو"},
 {q:"ما مرادف كلمة «سعيد»؟",choices:["حزين","مسرور","متعب","غاضب"],correct:1,hint:"ابحث عن كلمة تحمل المعنى نفسه.",skill:"المفردات"},
 {q:"ما علامة رفع الفاعل المفرد؟",choices:["الفتحة","الكسرة","الضمة","السكون"],correct:2,hint:"الفاعل مرفوع دائمًا، وعلامته الأصلية...",skill:"الإعراب"},
 {q:"أي جملة اسمية؟",choices:["ذهب الطالب","الجو جميل","اجتهد في درسك","يقرأ أخي قصة"],correct:1,hint:"الجملة الاسمية تبدأ باسم.",skill:"الجمل"},
 {q:"ما مثنى كلمة «معلم»؟",choices:["معلمون","معلمات","معلمان","معلمين فقط"],correct:2,hint:"المثنى يدل على اثنين وينتهي بألف ونون في الرفع.",skill:"المثنى"},
 {q:"ما نوع الهمزة في كلمة «امتحان»؟",choices:["همزة قطع","همزة وصل","همزة متوسطة","همزة متطرفة"],correct:1,hint:"تُنطق عند البدء بها وتسقط في وسط الكلام.",skill:"الإملاء"},
 {q:"ما جمع كلمة «قلم»؟",choices:["قلام","أقلام","قلمون","مقلمة"],correct:1,hint:"جمع تكسير على وزن أفعال.",skill:"الجمع"},
 {q:"في جملة «إنَّ العلمَ نافعٌ» ما إعراب «العلم»؟",choices:["فاعل","اسم إن منصوب","خبر مرفوع","مبتدأ"],correct:1,hint:"إنَّ تنصب الاسم وترفع الخبر.",skill:"النواسخ"},
 {q:"ما ضد كلمة «ليل»؟",choices:["مساء","فجر","نهار","ظلام"],correct:2,hint:"يقابله وقت ضوء الشمس.",skill:"المفردات"},
 {q:"أي كلمة فيها مد بالألف؟",choices:["كتاب","قلم","باب","كلتاهما: كتاب وباب"],correct:3,hint:"ابحث عن ألف ساكنة قبلها فتحة.",skill:"الأصوات"},
 {q:"ما الفعل المضارع من «لعب»؟",choices:["لعبَ","يلعب","العب","لاعب"],correct:1,hint:"يبدأ بأحد حروف «أنيت».",skill:"الأفعال"},
 {q:"ما المبتدأ في: «المدرسةُ كبيرةٌ»؟",choices:["كبيرة","المدرسة","لا يوجد مبتدأ","الضمة"],correct:1,hint:"الجملة الاسمية تبدأ بالمبتدأ.",skill:"الجمل"},
 {q:"كيف تُكتب كلمة «مدرسة» عند الوقف عليها؟",choices:["مدرست","مدرسه","مدرسة","مدرستا"],correct:2,hint:"التاء المربوطة تبقى في الكتابة وتُنطق هاء عند الوقف.",skill:"الإملاء"},
 {q:"ما نوع كلمة «هو»؟",choices:["اسم إشارة","ضمير منفصل","حرف جر","فعل"],correct:1,hint:"كلمة تحل محل الاسم وتدل على الغائب.",skill:"الضمائر"},
 {q:"في «قرأتُ القصةَ» التاء في «قرأتُ» تدل على:",choices:["المفعول به","الفاعل المتكلم","المثنى","الجمع"],correct:1,hint:"من الذي قرأ؟ أنا.",skill:"النحو"},
 {q:"ما مرادف «انتصر»؟",choices:["انهزم","فاز","توقف","هرب"],correct:1,hint:"النصر يعني الظفر بالفوز.",skill:"المفردات"},
 {q:"أي مما يأتي اسم مجرور؟",choices:["ذهبت إلى المدرسةِ","المدرسةُ جميلة","أحب المدرسةَ","هذه مدرسةٌ"],correct:0,hint:"ابحث عن اسم بعد حرف جر.",skill:"الإعراب"},
 {q:"ما جمع «طالبة» جمع مؤنث سالمًا؟",choices:["طالبات","طلاب","طالبون","طوالب"],correct:0,hint:"يُزاد على المفرد ألف وتاء.",skill:"الجمع"},
 {q:"ما أسلوب الجملة: «ما أجملَ السماءَ!»؟",choices:["استفهام","تعجب","نهي","نداء"],correct:1,hint:"فيها إعجاب وعلامة تعجب في آخرها.",skill:"الأساليب"}
];

var STORY=[
 "في مدينة برق القديمة، تُقام كل عام بطولة الحلبة الكبرى، حيث يتنافس أقوى المقاتلين بشرف وروح رياضية.",
 "لكن بطل القمة لم يُهزم منذ عشر سنوات، ولا يفتح باب التحدي إلا لمن يجمع بين قوة الجسد وقوة العقل.",
 "بوابة المعرفة هي سر البطولة: كل إجابة صحيحة تشحن طاقتك الخاصة، وكل خطأ يمنح خصمك دفعة.",
 "اختر مقاتلك الآن، وواجه الأبطال واحدًا بعد آخر... فهل تكون أنت بطل القمة الجديد؟"
];

/* ================= storage ================= */
var LS_KEY="barq_fight_v1";
var store={questions:null,records:[],settings:{second:true,timer:60,gate:1},meta:{}};
function loadStore(){
  try{var raw=localStorage.getItem(LS_KEY);if(raw){var d=JSON.parse(raw);
    if(Array.isArray(d.questions)&&d.questions.length)store.questions=d.questions;
    if(Array.isArray(d.records))store.records=d.records;
    if(d.settings)store.settings=Object.assign(store.settings,d.settings);
    if(d.meta)store.meta=d.meta;
  }}catch(e){}
  if(!store.questions)store.questions=JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
}
function saveStore(){
  try{localStorage.setItem(LS_KEY,JSON.stringify(store));}catch(e){}
}
loadStore();

/* ================= helpers ================= */
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function rand(a,b){return a+Math.random()*(b-a);}
var toastTimer=null;
function toast(msg){var t=$("toastText");t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},2600);}
function show(id){
  ["screen-home","screen-story","screen-select","screen-fight","screen-result","screen-teacher","screen-records"]
  .forEach(function(s){$(s).classList.toggle("hidden",s!==id);});
  window.scrollTo(0,0);
}

/* ================= audio ================= */
var AC=null;
function beep(freq,dur,type,vol){
  if(!$("optSound").checked)return;
  try{
    if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==="suspended")AC.resume();
    var o=AC.createOscillator(),g=AC.createGain();
    o.type=type||"square";o.frequency.value=freq;
    g.gain.setValueAtTime(vol||0.06,AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+(dur||0.12));
    o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(dur||0.12));
  }catch(e){}
}
function sfx(name){
  if(name==="punch")beep(180,0.08,"square",0.07);
  else if(name==="kick")beep(120,0.12,"square",0.08);
  else if(name==="block")beep(320,0.07,"triangle",0.05);
  else if(name==="special"){beep(660,0.25,"sawtooth",0.06);setTimeout(function(){beep(990,0.3,"sawtooth",0.05);},90);}
  else if(name==="ko"){beep(90,0.5,"sawtooth",0.09);}
  else if(name==="good"){beep(784,0.15,"sine",0.08);setTimeout(function(){beep(1047,0.22,"sine",0.08);},120);}
  else if(name==="bad")beep(196,0.3,"sine",0.08);
  else if(name==="gate"){beep(523,0.15,"sine",0.07);setTimeout(function(){beep(880,0.2,"sine",0.07);},110);}
  else if(name==="cheer"){beep(880,0.1,"triangle",0.05);setTimeout(function(){beep(1175,0.14,"triangle",0.05);},80);}
  else if(name==="click")beep(520,0.05,"sine",0.04);
}
function speak(text){
  if(!$("optVoice").checked||!("speechSynthesis" in window))return;
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.rate=0.95;speechSynthesis.speak(u);}catch(e){}
}

/* ================= game state ================= */
var G={
  mode:"solo",student:"",teams:["الفريق الأول","الفريق الثاني"],teamScores:[0,0],teamTurn:0,
  fighter:FIGHTERS[3],arena:ARENAS[0],difficulty:"normal",
  ladder:[],matchIdx:0,round:1,wins:[0,0],score:0,correct:0,wrong:0,
  bestCombo:0,beaten:0,gate:0,paused:false,questionOpen:false,running:false,
  phase:"idle",phaseT:0,timer:60,shake:0,hitstop:0,startedAt:0,finished:false,
  qOrder:[],qIdx:0,cheerCd:[0,0]
};
var P=null,O=null,projectiles=[],particles=[],floaters=[];
var keys={},touch={};
var GROUND=452,LEFT=70,RIGHT=890;
var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeFighter(def,x,facing,isPlayer,boost){
  boost=boost||{hp:1,dmg:1};
  var maxHp=Math.round((100+def.defense*4)*boost.hp);
  return {def:def,x:x,y:GROUND,vx:0,vy:0,facing:facing,isPlayer:isPlayer,
    hp:maxHp,maxHp:maxHp,energy:50,state:"idle",stateT:0,atkCd:0,hurtT:0,
    blocking:false,combo:0,comboT:0,dmgMul:boost.dmg,aiT:0,aiMove:0,aiBlock:0,buffT:0,walkPhase:0};
}
function buildLadder(){
  var others=FIGHTERS.filter(function(f){return f.id!==G.fighter.id;});
  others.sort(function(a,b){return (a.power+a.defense+a.speed)-(b.power+b.defense+b.speed);});
  G.ladder=others;
}

/* ================= drawing ================= */
function drawArena(ctx,W,H,arena,t){
  var g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,arena.sky[0]);g.addColorStop(0.55,arena.sky[1]);g.addColorStop(1,arena.sky[2]);
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  /* sun / moon */
  var sx=W*0.78,sy=H*0.2;
  var sg=ctx.createRadialGradient(sx,sy,8,sx,sy,120);
  sg.addColorStop(0,"rgba(255,240,190,.95)");sg.addColorStop(0.35,"rgba(255,205,110,.55)");sg.addColorStop(1,"rgba(255,205,110,0)");
  ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,120,0,7);ctx.fill();
  ctx.fillStyle="#fff3c4";ctx.beginPath();ctx.arc(sx,sy,34,0,7);ctx.fill();
  /* stars / sparkles */
  ctx.fillStyle="rgba(255,255,255,.75)";
  for(var i=0;i<46;i++){var px=(i*173)%W,py=(i*97)%Math.round(H*0.42);
    ctx.globalAlpha=0.35+0.4*Math.abs(Math.sin(t*0.001+i));ctx.fillRect(px,py,2.4,2.4);}
  ctx.globalAlpha=1;
  ctx.fillStyle=arena.far;
  if(arena.id==="fort"){
    ctx.fillRect(40,H*0.34,180,H*0.42);ctx.fillRect(70,H*0.24,58,H*0.2);ctx.fillRect(160,H*0.28,50,H*0.16);
    for(var b=0;b<7;b++)ctx.fillRect(46+b*26,H*0.31,15,16);
    ctx.fillRect(W-230,H*0.4,190,H*0.36);ctx.fillRect(W-180,H*0.3,54,H*0.18);
    for(var b2=0;b2<7;b2++)ctx.fillRect(W-224+b2*26,H*0.37,15,16);
    ctx.fillStyle="rgba(255,220,140,.9)";
    [[95,H*0.42],[150,H*0.5],[W-150,H*0.48],[W-95,H*0.55]].forEach(function(w){ctx.fillRect(w[0],w[1],13,19);});
    ctx.fillStyle=arena.far;
    ctx.beginPath();ctx.moveTo(0,H*0.76);ctx.lineTo(W*0.3,H*0.58);ctx.lineTo(W*0.55,H*0.76);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(W*0.45,H*0.76);ctx.lineTo(W*0.75,H*0.6);ctx.lineTo(W,H*0.76);ctx.closePath();ctx.fill();
  }else if(arena.id==="oasis"){
    ctx.beginPath();ctx.moveTo(0,H*0.76);ctx.quadraticCurveTo(W*0.3,H*0.52,W*0.55,H*0.76);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(W*0.4,H*0.76);ctx.quadraticCurveTo(W*0.75,H*0.56,W,H*0.76);ctx.closePath();ctx.fill();
    drawPalm(ctx,90,H*0.78,150,arena.near,t);drawPalm(ctx,W-100,H*0.78,175,arena.near,t+900);
    drawPalm(ctx,215,H*0.79,105,arena.far,t+400);drawPalm(ctx,W-235,H*0.79,95,arena.far,t+1300);
  }else if(arena.id==="peak"){
    [[-40,0.76,0.3,0.3],[W*0.22,0.76,0.52,0.22],[W*0.5,0.76,0.8,0.34],[W*0.72,0.76,1.05,0.26]].forEach(function(m){
      ctx.beginPath();ctx.moveTo(m[0],H*m[1]);ctx.lineTo(W*m[2],H*m[3]);ctx.lineTo(W*m[2]+W*0.3,H*0.76);ctx.closePath();ctx.fill();
      ctx.fillStyle="rgba(255,255,255,.85)";
      ctx.beginPath();ctx.moveTo(W*m[2]-26,H*m[3]+44);ctx.lineTo(W*m[2],H*m[3]);ctx.lineTo(W*m[2]+26,H*m[3]+44);
      ctx.lineTo(W*m[2]+8,H*m[3]+34);ctx.lineTo(W*m[2]-6,H*m[3]+42);ctx.closePath();ctx.fill();
      ctx.fillStyle=arena.far;
    });
  }else{ /* port */
    ctx.fillRect(0,H*0.66,W,H*0.1);
    ctx.fillStyle="rgba(255,255,255,.35)";
    for(var wv=0;wv<26;wv++){var wx=(wv*89+t*0.03)%W;ctx.fillRect(wx,H*0.685+(wv%3)*11,34,3);}
    ctx.fillStyle=arena.near;
    /* dhow ship */
    var bx=W*0.14,by=H*0.66;
    ctx.beginPath();ctx.moveTo(bx-95,by);ctx.quadraticCurveTo(bx,by+44,bx+105,by-6);
    ctx.lineTo(bx+80,by+16);ctx.quadraticCurveTo(bx,by+52,bx-70,by+16);ctx.closePath();ctx.fill();
    ctx.fillRect(bx-4,by-150,7,150);
    ctx.fillStyle="rgba(255,246,220,.92)";
    ctx.beginPath();ctx.moveTo(bx+6,by-146);ctx.quadraticCurveTo(bx+92,by-80,bx+8,by-16);ctx.closePath();ctx.fill();
    ctx.fillStyle=arena.near;
    ctx.fillRect(W-210,H*0.42,150,H*0.34);ctx.fillRect(W-185,H*0.32,44,H*0.16);
    ctx.fillStyle="rgba(255,220,140,.9)";
    [[W-165,H*0.52],[W-115,H*0.6]].forEach(function(w){ctx.fillRect(w[0],w[1],13,19);});
  }
  /* crowd silhouettes */
  ctx.fillStyle="rgba(8,10,28,.55)";
  for(var c=0;c<44;c++){
    var cx=(c+0.5)*(W/44),cy=H*0.795+Math.sin(t*0.004+c*1.7)*3.2;
    ctx.beginPath();ctx.arc(cx,cy,8.5,0,7);ctx.fill();
    ctx.fillRect(cx-8,cy+6,16,15);
  }
  /* ground / ring */
  var gg=ctx.createLinearGradient(0,H*0.82,0,H);
  gg.addColorStop(0,arena.ground);gg.addColorStop(1,"#14102e");
  ctx.fillStyle=gg;ctx.fillRect(0,H*0.82,W,H*0.18);
  ctx.strokeStyle="rgba(255,201,60,.75)";ctx.lineWidth=4;
  ctx.beginPath();ctx.ellipse(W/2,H*0.905,W*0.4,H*0.062,0,0,7);ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.28)";ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(W/2,H*0.905,W*0.3,H*0.045,0,0,7);ctx.stroke();
  /* torches */
  [46,W-46].forEach(function(tx){
    ctx.fillStyle="#3a2a1c";ctx.fillRect(tx-4,H*0.68,8,H*0.16);
    var fl=1+Math.sin(t*0.02+tx)*0.18;
    var fg=ctx.createRadialGradient(tx,H*0.655,2,tx,H*0.655,44*fl);
    fg.addColorStop(0,"rgba(255,240,180,.95)");fg.addColorStop(0.45,"rgba(255,150,50,.65)");fg.addColorStop(1,"rgba(255,120,30,0)");
    ctx.fillStyle=fg;ctx.beginPath();ctx.arc(tx,H*0.655,44*fl,0,7);ctx.fill();
  });
}
function drawPalm(ctx,x,baseY,h,color,t){
  ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineCap="round";
  ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(x,baseY);
  ctx.quadraticCurveTo(x+14,baseY-h*0.6,x+30,baseY-h);ctx.stroke();
  ctx.lineWidth=6;
  for(var i=0;i<7;i++){
    var a=-2.7+i*0.52+Math.sin(t*0.0012+i)*0.05;
    ctx.beginPath();ctx.moveTo(x+30,baseY-h);
    ctx.quadraticCurveTo(x+30+Math.cos(a)*h*0.42,baseY-h+Math.sin(a)*h*0.42-16,
      x+30+Math.cos(a)*h*0.62,baseY-h+Math.sin(a)*h*0.62+26);
    ctx.stroke();
  }
  ctx.beginPath();ctx.arc(x+22,baseY-h+8,8,0,7);ctx.arc(x+40,baseY-h+10,8,0,7);ctx.fill();
}

/* stylised cartoon fighter; pose: idle|walk|punch|kick|block|hurt|ko|special|jump|win */
function drawFighter(ctx,x,feetY,s,def,facing,pose,t,flash){
  ctx.save();ctx.translate(x,feetY);ctx.scale(facing*s,s);
  var bob=(pose==="idle")?Math.sin(t*0.006)*3:0;
  var lean=0;
  if(pose==="hurt")lean=-0.22; else if(pose==="punch"||pose==="special")lean=0.16;
  else if(pose==="kick")lean=-0.1; else if(pose==="walk")lean=0.07;
  if(pose==="ko"){ctx.translate(0,-8);ctx.rotate(-1.35);}
  ctx.rotate(lean);
  var hipY=-78+bob,shoY=-138+bob,headY=-166+bob;
  ctx.lineCap="round";ctx.lineJoin="round";
  /* shadow handled by caller */
  /* back leg */
  ctx.strokeStyle=def.dark;ctx.lineWidth=17;
  ctx.beginPath();ctx.moveTo(0,hipY);
  if(pose==="kick"){ctx.lineTo(-16,-40);ctx.lineTo(-20,-2);}
  else if(pose==="jump"){ctx.lineTo(-24,-44);ctx.lineTo(-8,-16);}
  else if(pose==="walk"){var wp=Math.sin(t*0.02)*20;ctx.lineTo(-12+wp*0.4,-42);ctx.lineTo(-16+wp,-2);}
  else{ctx.lineTo(-18,-42);ctx.lineTo(-24,-2);}
  ctx.stroke();
  /* front leg */
  ctx.strokeStyle=def.color;
  ctx.beginPath();ctx.moveTo(2,hipY);
  if(pose==="kick"){ctx.lineTo(48,-86);ctx.lineTo(88,-92);}
  else if(pose==="jump"){ctx.lineTo(26,-48);ctx.lineTo(40,-22);}
  else if(pose==="walk"){var wp2=Math.sin(t*0.02+3.14)*20;ctx.lineTo(14+wp2*0.4,-42);ctx.lineTo(20+wp2,-2);}
  else{ctx.lineTo(20,-42);ctx.lineTo(27,-2);}
  ctx.stroke();
  /* torso (gi) */
  ctx.fillStyle=def.color;
  ctx.beginPath();
  ctx.moveTo(-21,hipY+6);ctx.lineTo(-17,shoY);ctx.quadraticCurveTo(0,shoY-9,19,shoY);
  ctx.lineTo(23,hipY+6);ctx.quadraticCurveTo(0,hipY+16,-21,hipY+6);ctx.closePath();ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.88)";
  ctx.beginPath();ctx.moveTo(-6,shoY+2);ctx.lineTo(8,shoY+2);ctx.lineTo(1,hipY-16);ctx.closePath();ctx.fill();
  /* belt */
  ctx.fillStyle="#221a12";ctx.fillRect(-22,hipY-4,45,11);
  ctx.fillStyle="#ffc93c";ctx.fillRect(-4,hipY-4,11,11);
  /* back arm */
  ctx.strokeStyle=def.skin;ctx.lineWidth=14;
  ctx.beginPath();ctx.moveTo(-13,shoY+8);
  if(pose==="block"){ctx.lineTo(16,shoY+26);ctx.lineTo(24,shoY+2);}
  else if(pose==="win"){ctx.lineTo(-30,shoY-26);ctx.lineTo(-36,shoY-58);}
  else if(pose==="special"){ctx.lineTo(-34,shoY+22);ctx.lineTo(-46,shoY-4);}
  else{ctx.lineTo(-26,shoY+34+bob);ctx.lineTo(-12,shoY+52+bob);}
  ctx.stroke();
  /* front arm */
  ctx.beginPath();ctx.moveTo(14,shoY+8);
  if(pose==="punch"){ctx.lineTo(52,shoY+10);ctx.lineTo(86,shoY+8);}
  else if(pose==="special"){ctx.lineTo(48,shoY+16);ctx.lineTo(80,shoY+18);}
  else if(pose==="block"){ctx.lineTo(30,shoY+34);ctx.lineTo(30,shoY+8);}
  else if(pose==="win"){ctx.lineTo(34,shoY-28);ctx.lineTo(42,shoY-62);}
  else if(pose==="hurt"){ctx.lineTo(30,shoY+40);ctx.lineTo(16,shoY+64);}
  else{var gd=Math.sin(t*0.006+1)*4;ctx.lineTo(34,shoY+30+gd);ctx.lineTo(30,shoY+8+gd);}
  ctx.stroke();
  /* gloves */
  ctx.fillStyle=def.dark;
  var glove=function(gx,gy){ctx.beginPath();ctx.arc(gx,gy,11,0,7);ctx.fill();};
  if(pose==="punch")glove(90,shoY+8);
  else if(pose==="special")glove(84,shoY+18);
  else if(pose==="block"){glove(25,shoY);glove(31,shoY+6);}
  else if(pose==="win"){glove(-37,shoY-62);glove(43,shoY-66);}
  else{glove(30,shoY+6+Math.sin(t*0.006+1)*4);glove(-12,shoY+54+bob);}
  /* head */
  ctx.fillStyle=def.skin;ctx.beginPath();ctx.arc(3,headY,21,0,7);ctx.fill();
  /* ear + eye + smile (sporty, friendly) */
  ctx.fillStyle="#221a12";
  if(pose==="ko"){ctx.font="bold 13px sans-serif";ctx.fillText("×",9,headY+2);}
  else{ctx.beginPath();ctx.arc(13,headY-2,2.7,0,7);ctx.fill();}
  ctx.strokeStyle="#8a5a34";ctx.lineWidth=2.4;
  ctx.beginPath();
  if(pose==="hurt"||pose==="ko")ctx.arc(13,headY+13,5,3.4,6);
  else ctx.arc(11,headY+7,6,0.25,2.2);
  ctx.stroke();
  /* hair / accessory */
  ctx.fillStyle=def.hair;
  ctx.beginPath();ctx.arc(1,headY-6,21,3.35,6.05);ctx.quadraticCurveTo(4,headY-24,-18,headY-4);ctx.closePath();ctx.fill();
  if(def.acc==="band"){
    ctx.fillStyle=def.dark;ctx.fillRect(-19,headY-15,42,9);
    ctx.strokeStyle=def.dark;ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(-18,headY-11);
    ctx.quadraticCurveTo(-36,headY+2+Math.sin(t*0.01)*4,-42,headY+18);ctx.stroke();
    ctx.fillStyle="#ffc93c";ctx.beginPath();ctx.arc(4,headY-10.5,4.4,0,7);ctx.fill();
  }else if(def.acc==="turban"){
    ctx.fillStyle="#f6ead2";
    ctx.beginPath();ctx.ellipse(1,headY-15,23,14,0,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(1,headY-24,16,10,0,0,7);ctx.fill();
    ctx.fillStyle=def.color;ctx.beginPath();ctx.arc(8,headY-20,5,0,7);ctx.fill();
  }else if(def.acc==="pony"){
    ctx.strokeStyle=def.hair;ctx.lineWidth=12;
    ctx.beginPath();ctx.moveTo(-14,headY-14);
    ctx.quadraticCurveTo(-34,headY+16+Math.sin(t*0.008)*5,-28,headY+52);ctx.stroke();
    ctx.fillStyle=def.color;ctx.beginPath();ctx.arc(-14,headY-15,6,0,7);ctx.fill();
  }else if(def.acc==="hood"){
    ctx.strokeStyle=def.dark;ctx.lineWidth=10;
    ctx.beginPath();ctx.arc(1,headY-2,25,2.6,6.6);ctx.stroke();
  }else if(def.acc==="cap"){
    ctx.fillStyle=def.dark;
    ctx.beginPath();ctx.arc(1,headY-8,21,3.14,0);ctx.closePath();ctx.fill();
    ctx.fillRect(10,headY-13,26,6);
  }
  if(def.boss){
    ctx.fillStyle="#ffc93c";
    ctx.beginPath();
    ctx.moveTo(-16,headY-22);ctx.lineTo(-16,headY-40);ctx.lineTo(-6,headY-29);
    ctx.lineTo(3,headY-44);ctx.lineTo(11,headY-29);ctx.lineTo(20,headY-40);ctx.lineTo(20,headY-22);
    ctx.closePath();ctx.fill();
  }
  if(flash){
    ctx.globalCompositeOperation="source-atop";
  }
  ctx.restore();
  if(flash){
    ctx.save();ctx.globalAlpha=0.35;ctx.fillStyle="#ffffff";
    ctx.beginPath();ctx.ellipse(x,feetY-95*s,52*s,100*s,0,0,7);ctx.fill();ctx.restore();
  }
}
function poseOf(f,t){
  if(f.hp<=0)return "ko";
  if(G.phase==="matchEnd"&&f.hp>0)return "win";
  if(f.hurtT>0.12)return "hurt";
  if(f.state==="punch")return "punch";
  if(f.state==="kick")return "kick";
  if(f.state==="special")return "special";
  if(f.blocking)return "block";
  if(f.y<GROUND-4)return "jump";
  if(Math.abs(f.vx)>12)return "walk";
  return "idle";
}

/* ================= fight engine ================= */
var canvas=$("gameCanvas"),ctx=canvas.getContext("2d");
var lastT=0,rafId=null;

function announce(big,sub,ms){
  $("announceBig").textContent=big;$("announceSub").textContent=sub||"";
  $("announce").classList.remove("hidden");
  if(ms)setTimeout(function(){$("announce").classList.add("hidden");},ms);
}
function hideAnnounce(){$("announce").classList.add("hidden");}

function diffMul(){
  if(G.difficulty==="easy")return {hp:0.85,dmg:0.75,aggro:0.65,block:0.12,react:0.55};
  if(G.difficulty==="hard")return {hp:1.12,dmg:1.18,aggro:1.3,block:0.42,react:0.16};
  return {hp:1,dmg:1,aggro:1,block:0.26,react:0.32};
}
function startTournament(){
  buildLadder();
  G.matchIdx=0;G.score=0;G.correct=0;G.wrong=0;G.bestCombo=0;G.beaten=0;
  G.teamScores=[0,0];G.teamTurn=0;G.finished=false;G.startedAt=Date.now();
  G.qOrder=store.questions.map(function(_,i){return i;});
  for(var i=G.qOrder.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=G.qOrder[i];G.qOrder[i]=G.qOrder[j];G.qOrder[j]=tmp;}
  G.qIdx=0;
  show("screen-fight");
  $("teamPanel").classList.toggle("hidden",G.mode!=="team");
  $("hudGate").style.display=(G.mode==="free")?"none":"";
  updateTeamPanel();
  startMatch();
  if(!rafId){lastT=performance.now();rafId=requestAnimationFrame(loop);}
}
function startMatch(){
  var oppDef=Object.assign({},G.ladder[G.matchIdx]);
  var isBoss=(G.matchIdx===G.ladder.length-1);
  if(isBoss){oppDef.boss=true;oppDef.name="بطل القمة: "+oppDef.name;}
  var d=diffMul(),lvl=G.matchIdx;
  P=makeFighter(G.fighter,300,1,true,{hp:1,dmg:1});
  O=makeFighter(oppDef,660,-1,false,{
    hp:d.hp*(1+lvl*0.09)*(isBoss?1.22:1),
    dmg:d.dmg*(1+lvl*0.08)*(isBoss?1.15:1)
  });
  G.wins=[0,0];G.round=1;G.gate=0;projectiles=[];particles=[];floaters=[];
  $("hudPName").textContent=(G.mode==="team"?G.teams[0]+" — ":"")+(G.student||"أنت")+" ("+G.fighter.name+")";
  $("hudOName").textContent=(G.mode==="team"?G.teams[1]+" — ":"")+oppDef.name;
  $("hudMatch").textContent="النزال "+(G.matchIdx+1)+" من "+G.ladder.length+(isBoss?" — نزال القمة":"");
  startRound();
}
function startRound(){
  P.x=300;P.y=GROUND;P.vx=0;P.vy=0;P.hp=P.maxHp;P.state="idle";P.hurtT=0;P.combo=0;
  O.x=660;O.y=GROUND;O.vx=0;O.vy=0;O.hp=O.maxHp;O.state="idle";O.hurtT=0;O.combo=0;
  P.energy=Math.max(P.energy,50);O.energy=Math.max(O.energy,40);
  projectiles=[];G.timer=store.settings.timer;G.phase="intro";G.phaseT=1.7;G.paused=false;
  $("btnPause").textContent="إيقاف مؤقت";
  announce("الجولة "+G.round,O.def.name+" — الأفضل من 3 جولات");
  beep(440,0.18,"triangle",0.07);
  updateHUD();
}
function endRound(winner,byKO){
  G.phase="roundEnd";G.phaseT=2.3;
  G.wins[winner===P?0:1]++;
  if(winner===P){G.score+=100+(byKO?200:0);if(byKO)addFloater(O.x,O.y-220,"ضربة قاضية +200","#ffc93c",30);}
  announce(byKO?"ضربة قاضية!":"انتهت الجولة",
    winner===P?"فزت بالجولة "+G.round:"فاز "+O.def.name+" بالجولة "+G.round);
  sfx("ko");G.shake=reducedMotion?0:14;
  burst(winner===P?O.x:P.x,(winner===P?O:P).y-110,winner.def.color,34);
  updateHUD();
}
function endMatch(){
  var playerWon=G.wins[0]>=2;
  if(playerWon){
    G.beaten++;G.matchIdx++;
    if(G.matchIdx>=G.ladder.length){G.score+=500;finishTournament(true);return;}
    G.phase="matchEnd";G.phaseT=2.6;
    announce("فوز بالنزال!","الخصم التالي: "+G.ladder[G.matchIdx].name+" — استعد");
    sfx("good");
  }else{
    G.phase="matchEnd";G.phaseT=2.6;
    announce("خسرت النزال","توقفت رحلتك عند "+O.def.name);
    sfx("bad");
  }
  updateHUD();
}
function finishTournament(champion){
  if(G.finished)return;G.finished=true;G.phase="done";hideAnnounce();
  var name=G.mode==="team"?G.teams[0]+" ضد "+G.teams[1]:(G.student||"طالب");
  var result=champion?"بطل القمة":("هزم "+G.beaten+" من "+G.ladder.length);
  if(G.mode!=="free"){
    store.records.unshift({name:name,mode:G.mode==="team"?"جماعي":"فردي",score:G.score,
      beaten:G.beaten,correct:G.correct,wrong:G.wrong,result:result,
      date:new Date().toLocaleDateString("ar-EG")});
    store.records=store.records.slice(0,200);saveStore();
  }
  reportResult(champion);
  showResult(champion,name,result);
}
function reportResult(champion){
  var total=G.correct+G.wrong;
  var pct=total?Math.round(G.correct/total*100):0;
  var scormScore=clamp(Math.round(pct*0.6+(G.beaten/G.ladder.length)*40),0,100);
  try{
    if(window.parent&&window.parent!==window){
      var target="*",msg={type:"barq:result",game:"barq-fight",score:G.score,
        correct:G.correct,wrong:G.wrong,beaten:G.beaten,champion:!!champion,mode:G.mode};
      /* send the student name only to a known embedding origin */
      try{if(document.referrer){target=new URL(document.referrer).origin;msg.student=G.student;}}catch(e2){}
      window.parent.postMessage(msg,target);
    }
  }catch(e){}
  scormSet(scormScore,champion||G.beaten>0);
}

/* ---------- combat ---------- */
function burst(x,y,color,n){
  for(var i=0;i<(n||16);i++){
    particles.push({x:x,y:y,vx:rand(-260,260),vy:rand(-300,60),life:rand(0.3,0.75),t:0,
      color:color,r:rand(2.5,6.5)});
  }
}
function addFloater(x,y,text,color,size){
  floaters.push({x:x,y:y,text:text,color:color||"#fff",size:size||22,t:0,life:1.15});
}
function tryAttack(f,foe,kind){
  if(G.phase!=="fight"||f.atkCd>0||f.hurtT>0.15||f.hp<=0)return;
  if(kind==="special"){
    if(f.energy<50){if(f.isPlayer){toast("طاقتك الخاصة لم تكتمل بعد — املأها بالضربات أو إجابة صحيحة");beep(220,0.12,"sine",0.05);}return;}
    f.energy-=50;f.state="special";f.stateT=0.42;f.atkCd=0.85;
    projectiles.push({x:f.x+f.facing*66,y:f.y-118,vx:f.facing*(430+f.def.energy*22),
      owner:f,color:f.def.color,dmg:(15+f.def.power*1.15)*f.dmgMul,t:0,name:f.def.special});
    if(f.isPlayer)announce(f.def.special+"!","",750);
    sfx("special");burst(f.x+f.facing*60,f.y-118,f.def.color,18);
    updateHUD();return;
  }
  var isPunch=kind==="punch";
  f.state=kind;f.stateT=isPunch?0.26:0.38;f.atkCd=isPunch?0.34:0.55;
  f.vx+=f.facing*(isPunch?60:40);
  var range=isPunch?118:138;
  var dx=(foe.x-f.x)*f.facing;
  var dy=Math.abs((foe.y-95)-(f.y-95));
  setTimeout(function(){
    if(G.phase!=="fight"||foe.hp<=0)return;
    var dx2=(foe.x-f.x)*f.facing;
    if(dx2>18&&dx2<range&&Math.abs(foe.y-f.y)<120)dealDamage(f,foe,(isPunch?5.5+f.def.power*0.75:8+f.def.power*0.95)*f.dmgMul,kind);
  },isPunch?80:150);
  sfx(kind);
}
function dealDamage(att,def,dmg,kind){
  var blocked=def.blocking&&def.y>=GROUND-4;
  var final=blocked?dmg*0.18:dmg*(1-def.def.defense*0.012);
  final=Math.max(1,Math.round(final*10)/10);
  def.hp=clamp(def.hp-final,0,def.maxHp);
  def.hurtT=blocked?0.12:0.34;
  def.vx+=att.facing*(blocked?90:230);
  if(!blocked&&def.y>=GROUND-4)def.vy=-130;
  att.energy=clamp(att.energy+(kind==="special"?4:7+att.def.energy*0.7),0,100);
  def.energy=clamp(def.energy+5,0,100);
  att.combo=blocked?att.combo:att.combo+1;att.comboT=1.25;
  if(att.isPlayer){
    G.bestCombo=Math.max(G.bestCombo,att.combo);
    if(!blocked){G.score+=5+att.combo*2;addGate(11);}
    if(att.combo>=3)showCombo(att.combo);
  }else if(!blocked){addGate(5);}
  addFloater(def.x,def.y-205,(blocked?"صدّ ":"-")+Math.round(final),blocked?"#9fd8ff":"#ffd166",blocked?19:25);
  burst(def.x-att.facing*24,def.y-118,blocked?"#9fd8ff":att.def.color,blocked?8:16);
  if(!blocked){G.shake=reducedMotion?0:Math.min(10,4+final*0.35);G.hitstop=0.045;}
  else sfx("block");
  updateHUD();
  if(def.hp<=0&&G.phase==="fight")endRound(att,true);
}
function showCombo(n){
  var c=$("comboBox");c.textContent="سلسلة ضربات ×"+n;c.classList.remove("hidden");
  clearTimeout(showCombo._t);showCombo._t=setTimeout(function(){c.classList.add("hidden");},1250);
}
function addGate(amount){
  if(G.mode==="free"||G.questionOpen||G.phase!=="fight")return;
  G.gate=clamp(G.gate+amount*store.settings.gate,0,100);
  if(G.gate>=100){G.gate=0;setTimeout(openQuestion,350);}
  updateHUD();
}

/* ---------- AI ---------- */
function updateAI(dt){
  var d=diffMul(),lvl=G.matchIdx;
  O.aiT-=dt;
  var dist=P.x-O.x,adist=Math.abs(dist);
  O.blocking=false;
  if(O.aiBlock>0){O.aiBlock-=dt;O.blocking=true;}
  if(O.aiT<=0){
    O.aiT=d.react*rand(0.75,1.3);
    var aggro=d.aggro*(0.75+lvl*0.13);
    if(O.energy>=50&&adist>240&&Math.random()<0.34*aggro){tryAttack(O,P,"special");}
    else if(adist<128&&Math.random()<0.72*aggro){
      tryAttack(O,P,Math.random()<0.55?"punch":"kick");
      if(Math.random()<0.3+lvl*0.07)setTimeout(function(){if(G.phase==="fight")tryAttack(O,P,"kick");},380);
    }
    else if(adist<150&&Math.random()<d.block+lvl*0.045){O.aiBlock=rand(0.35,0.7);}
    else if(Math.random()<0.1+lvl*0.02&&O.y>=GROUND-4){O.vy=-640;O.vx=Math.sign(dist)*190;}
    O.aiMove=adist>105?Math.sign(dist):(Math.random()<0.22?-Math.sign(dist):0);
    if(P.state==="special"&&Math.random()<d.block+0.25)O.aiBlock=0.55;
  }
  if(!O.blocking&&O.hurtT<=0.1)O.vx+=O.aiMove*(150+O.def.speed*17)*dt*4.2;
}

/* ---------- update ---------- */
function updateFighter(f,foe,dt){
  f.facing=foe.x>=f.x?1:-1;
  if(f.hp<=0){f.vx*=0.86;}
  f.x=clamp(f.x+f.vx*dt,LEFT,RIGHT);
  f.vx*=Math.pow(0.0001,dt);if(Math.abs(f.vx)<2)f.vx=0;
  if(f.y<GROUND||f.vy<0){f.y+=f.vy*dt;f.vy+=1750*dt;if(f.y>=GROUND){f.y=GROUND;f.vy=0;}}
  f.atkCd=Math.max(0,f.atkCd-dt);
  f.hurtT=Math.max(0,f.hurtT-dt);
  f.buffT=Math.max(0,f.buffT-dt);
  if(f.stateT>0){f.stateT-=dt;if(f.stateT<=0)f.state="idle";}
  if(f.comboT>0){f.comboT-=dt;if(f.comboT<=0)f.combo=0;}
}
function separate(){
  var min=76,d=O.x-P.x;
  if(Math.abs(d)<min&&Math.abs(P.y-O.y)<90){
    var push=(min-Math.abs(d))/2*(d>=0?1:-1);
    P.x=clamp(P.x-push,LEFT,RIGHT);O.x=clamp(O.x+push,LEFT,RIGHT);
  }
}
function playerInput(dt){
  if(P.hp<=0||P.hurtT>0.18)return;
  var speed=(185+P.def.speed*19)*(P.buffT>0?1.22:1);
  var left=keys.ArrowLeft||keys.KeyA||touch.left;
  var right=keys.ArrowRight||keys.KeyD||touch.right;
  P.blocking=!!(keys.ArrowDown||keys.KeyS||touch.block)&&P.y>=GROUND-4;
  if(!P.blocking){
    if(left)P.vx=-speed;
    if(right)P.vx=speed;
  }else P.vx=0;
  if((keys.ArrowUp||keys.KeyW||touch.jump)&&P.y>=GROUND-4&&!P.blocking){
    P.vy=-680;touch.jump=false;beep(380,0.07,"sine",0.035);
  }
}
function update(dt,t){
  particles=particles.filter(function(p){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=620*dt;return p.t<p.life;});
  floaters=floaters.filter(function(f){f.t+=dt;f.y-=46*dt;return f.t<f.life;});
  G.shake=Math.max(0,G.shake-dt*46);
  if(G.paused||G.questionOpen)return;
  if(G.hitstop>0){G.hitstop-=dt;return;}

  if(G.phase==="intro"||G.phase==="roundEnd"||G.phase==="matchEnd"){
    G.phaseT-=dt;
    updateFighter(P,O,dt);updateFighter(O,P,dt);separate();
    if(G.phaseT<=0){
      if(G.phase==="intro"){G.phase="fight";announce("قاتل!","",650);beep(880,0.2,"triangle",0.08);}
      else if(G.phase==="roundEnd"){
        hideAnnounce();
        if(G.wins[0]>=2||G.wins[1]>=2)endMatch();
        else{G.round++;startRound();}
      }
      else if(G.phase==="matchEnd"){
        hideAnnounce();
        if(G.wins[0]>=2&&G.matchIdx<G.ladder.length)startMatch();
        else finishTournament(false);
      }
    }
    return;
  }
  if(G.phase!=="fight")return;

  G.timer-=dt;
  if(G.timer<=0){
    G.timer=0;
    var winner=(P.hp/P.maxHp)>=(O.hp/O.maxHp)?P:O;
    announce("انتهى الوقت","",900);
    setTimeout(function(){if(G.phase==="timeup")endRound(winner,false);},350);
    G.phase="timeup";
  }
  playerInput(dt);
  updateAI(dt);
  updateFighter(P,O,dt);updateFighter(O,P,dt);separate();
  /* projectiles */
  projectiles=projectiles.filter(function(pr){
    pr.t+=dt;pr.x+=pr.vx*dt;
    particles.push({x:pr.x,y:pr.y+rand(-14,14),vx:-pr.vx*0.16,vy:rand(-30,30),life:0.32,t:0,color:pr.color,r:rand(3,7)});
    var target=pr.owner===P?O:P;
    if(Math.abs(pr.x-target.x)<46&&Math.abs(pr.y-(target.y-112))<92){
      dealDamage(pr.owner,target,pr.dmg,"special");
      burst(pr.x,pr.y,pr.color,30);G.shake=reducedMotion?0:12;
      return false;
    }
    return pr.x>20&&pr.x<940&&pr.t<2.4;
  });
  /* gate slowly fills so questions arrive even in a defensive fight */
  if(G.mode!=="free")addGate(dt*1.7);
  G.cheerCd[0]=Math.max(0,G.cheerCd[0]-dt);G.cheerCd[1]=Math.max(0,G.cheerCd[1]-dt);
  updateHUD();
}

/* ---------- render ---------- */
function render(t){
  ctx.save();
  if(G.shake>0)ctx.translate(rand(-G.shake,G.shake),rand(-G.shake,G.shake)*0.6);
  drawArena(ctx,960,540,G.arena,t);
  [P,O].forEach(function(f){
    if(!f)return;
    ctx.fillStyle="rgba(0,0,0,.38)";
    var hgt=clamp(1-(GROUND-f.y)/340,0.45,1);
    ctx.beginPath();ctx.ellipse(f.x,GROUND+16,58*hgt,12*hgt,0,0,7);ctx.fill();
  });
  if(O)drawFighter(ctx,O.x,O.y,1.06,O.def,O.facing,poseOf(O,t),t,O.hurtT>0.22);
  if(P)drawFighter(ctx,P.x,P.y,1.06,P.def,P.facing,poseOf(P,t),t,P.hurtT>0.22);
  projectiles.forEach(function(pr){
    var g=ctx.createRadialGradient(pr.x,pr.y,2,pr.x,pr.y,46);
    g.addColorStop(0,"#ffffff");g.addColorStop(0.32,pr.color);g.addColorStop(1,"rgba(0,0,0,0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(pr.x,pr.y,46,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(pr.x,pr.y,13,0,7);ctx.fill();
  });
  particles.forEach(function(p){
    ctx.globalAlpha=1-p.t/p.life;ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();
  });
  ctx.globalAlpha=1;
  floaters.forEach(function(f){
    ctx.globalAlpha=1-f.t/f.life;
    ctx.font="900 "+f.size+"px 'Segoe UI',Tahoma,sans-serif";
    ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle="rgba(10,10,30,.8)";
    ctx.strokeText(f.text,f.x,f.y);ctx.fillStyle=f.color;ctx.fillText(f.text,f.x,f.y);
  });
  ctx.globalAlpha=1;
  ctx.restore();
  if(G.paused&&!G.questionOpen){
    ctx.fillStyle="rgba(5,7,22,.55)";ctx.fillRect(0,0,960,540);
    ctx.fillStyle="#fff";ctx.font="900 54px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
    ctx.fillText("إيقاف مؤقت",480,282);
  }
}
function loop(t){
  var dt=clamp((t-lastT)/1000,0,0.05);lastT=t;
  if(!$("screen-fight").classList.contains("hidden")&&P&&O){update(dt,t);render(t);}
  rafId=requestAnimationFrame(loop);
}
function updateHUD(){
  if(!P||!O)return;
  var setBar=function(id,val,max){$(id).querySelector("i").style.width=clamp(val/max*100,0,100)+"%";};
  setBar("hpBarP",P.hp,P.maxHp);setBar("hpBarO",O.hp,O.maxHp);
  setBar("enBarP",P.energy,100);setBar("enBarO",O.energy,100);
  $("hpBarP").classList.toggle("low",P.hp/P.maxHp<0.3);
  $("hpBarO").classList.toggle("low",O.hp/O.maxHp<0.3);
  $("enBarP").classList.toggle("full",P.energy>=50);
  $("enBarO").classList.toggle("full",O.energy>=50);
  $("hudTimer").textContent=Math.ceil(G.timer);
  $("hudTimer").style.color=G.timer<=10?"#ff5470":"";
  $("hudRound").textContent="الجولة "+G.round;
  $("hudScore").textContent="النقاط: "+G.score;
  $("gateFill").style.width=G.gate+"%";
  var pips=function(id,n){var els=$(id).children;for(var i=0;i<els.length;i++)els[i].classList.toggle("won",i<n);};
  pips("pipsP",G.wins[0]);pips("pipsO",G.wins[1]);
  $("btnSpecial").classList.toggle("ready",P.energy>=50);
  $("btnSpecial").textContent=P.energy>=50?("الضربة الخاصة: "+P.def.special+" جاهزة!"):("الضربة الخاصة ("+Math.floor(P.energy)+"/50)");
}

/* ================= knowledge gate questions ================= */
var currentQ=null,qAttempt=0,qLocked=false;
function nextQuestion(){
  var _q=(window.__BARQ_SESSION_Q&&window.__BARQ_SESSION_Q.length)?window.__BARQ_SESSION_Q:store.questions;
  if(!_q.length)return null;
  if(G.qIdx>=G.qOrder.length){
    G.qOrder=_q.map(function(_,i){return i;});
    for(var i=G.qOrder.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=G.qOrder[i];G.qOrder[i]=G.qOrder[j];G.qOrder[j]=tmp;}
    G.qIdx=0;
  }
  return _q[G.qOrder[G.qIdx++]];
}
function openQuestion(){
  if(G.mode==="free"||G.questionOpen||G.phase!=="fight")return;
  currentQ=nextQuestion();if(!currentQ)return;
  G.questionOpen=true;qAttempt=0;qLocked=false;
  var turnLabel=G.mode==="team"?("بوابة المعرفة — دور "+G.teams[G.teamTurn]):"بوابة المعرفة";
  $("qTag").textContent=turnLabel+(currentQ.skill?" · "+currentQ.skill:"");
  $("qTitle").textContent=currentQ.q;
  var fb=$("qFeedback");fb.className="feedback";fb.textContent="";
  var order=currentQ.choices.map(function(_,i){return i;});
  for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=order[i];order[i]=order[j];order[j]=tmp;}
  var box=$("qChoices");box.innerHTML="";
  var letters=["أ","ب","ج","د"];
  order.forEach(function(ci,pos){
    var b=document.createElement("button");
    b.textContent=letters[pos]+" ـ "+currentQ.choices[ci];
    b.setAttribute("data-choice",ci);
    b.addEventListener("click",function(){answerQuestion(ci,b);});
    box.appendChild(b);
  });
  $("qModal").classList.remove("hidden");
  sfx("gate");
  var first=box.querySelector("button");if(first)first.focus();
}
function beneficiary(){
  /* returns [fighterWhoBenefits, foe, teamIndexOrNull] */
  if(G.mode==="team")return G.teamTurn===0?[P,O,0]:[O,P,1];
  return [P,O,null];
}
function answerQuestion(ci,btn){
  if(qLocked||!currentQ)return;
  var fb=$("qFeedback");
  var ben=beneficiary(),hero=ben[0],foe=ben[1],team=ben[2];
  if(ci===currentQ.correct){
    qLocked=true;btn.classList.add("right");
    var pts=qAttempt===0?150:75;
    G.correct++;
    if(team!==null)G.teamScores[team]+=pts;else G.score+=pts;
    hero.energy=clamp(hero.energy+45,0,100);
    hero.hp=clamp(hero.hp+hero.maxHp*0.08,0,hero.maxHp);
    hero.buffT=6;
    fb.className="feedback show good";
    fb.textContent="إجابة صحيحة! أضفت "+pts+" نقطة، وشُحنت الطاقة الخاصة، وعاد جزء من الصحة. الضربة الخاصة أقرب الآن.";
    sfx("good");burst(hero.x,hero.y-150,"#ffc93c",26);
    addFloater(hero.x,hero.y-230,"+"+pts,"#ffc93c",32);
    closeQuestionSoon(1500);
  }else{
    btn.classList.add("wrong");btn.disabled=true;
    if(store.settings.second&&qAttempt===0){
      qAttempt=1;
      fb.className="feedback show hint";
      fb.textContent="ليست هذه الإجابة. تلميح: "+(currentQ.hint||"فكّر جيدًا وحاول مرة أخرى")+" — فرصة ثانية بنقاط أقل: 75 نقطة.";
      sfx("bad");
      return;
    }
    qLocked=true;G.wrong++;
    if(team!==null)G.teamScores[team]-=75;else G.score=Math.max(0,G.score-75);
    foe.energy=clamp(foe.energy+35,0,100);foe.buffT=6;
    var btns=$("qChoices").querySelectorAll("button");
    btns.forEach(function(b){if(+b.getAttribute("data-choice")===currentQ.correct)b.classList.add("right");b.disabled=true;});
    fb.className="feedback show bad";
    fb.textContent="إجابة خاطئة، وخُصمت 75 نقطة. الإجابة الصحيحة: «"+currentQ.choices[currentQ.correct]+"». حصل الخصم على دفعة طاقة!";
    sfx("bad");
    closeQuestionSoon(2100);
  }
  updateHUD();updateTeamPanel();
}
function closeQuestionSoon(ms){
  updateHUD();updateTeamPanel();
  setTimeout(function(){
    $("qModal").classList.add("hidden");
    G.questionOpen=false;currentQ=null;
    if(G.mode==="team"){G.teamTurn=1-G.teamTurn;updateTeamPanel();}
    lastT=performance.now();
  },ms);
}
function updateTeamPanel(){
  if(G.mode!=="team")return;
  $("teamName1").textContent=G.teams[0];$("teamName2").textContent=G.teams[1];
  $("teamScore1").textContent=G.teamScores[0];$("teamScore2").textContent=G.teamScores[1];
  $("teamBox1").classList.toggle("turn",G.teamTurn===0);
  $("teamBox2").classList.toggle("turn",G.teamTurn===1);
}
function cheer(idx){
  if(G.phase!=="fight"||G.cheerCd[idx]>0)return;
  G.cheerCd[idx]=5;
  var f=idx===0?P:O;
  f.energy=clamp(f.energy+8,0,100);
  burst(f.x,f.y-170,"#2ee6c8",16);
  addFloater(f.x,f.y-235,"تشجيع! +طاقة","#2ee6c8",21);
  sfx("cheer");updateHUD();
}

/* ================= result & certificate ================= */
function showResult(champion,name,result){
  show("screen-result");
  $("resultTitle").textContent=champion?"أنت بطل القمة!":
    (G.mode==="team"?"انتهى تحدي الفريقين":"انتهت رحلة البطولة");
  var sub="";
  if(G.mode==="team"){
    var w=G.teamScores[0]===G.teamScores[1]?"تعادل الفريقان في نقاط المعرفة!":
      ("فاز "+(G.teamScores[0]>G.teamScores[1]?G.teams[0]:G.teams[1])+" في نقاط المعرفة "+
       Math.max(G.teamScores[0],G.teamScores[1])+" مقابل "+Math.min(G.teamScores[0],G.teamScores[1])+".");
    sub=w+" "+(champion?"ووصل المقاتل إلى قمة البطولة.":"");
  }else if(G.mode==="free"){
    sub="لعب حر دون أسئلة — هزمت "+G.beaten+" من "+G.ladder.length+" خصوم. جرّب البطولة الفردية لتسجيل نتيجتك.";
  }else{
    sub=(G.student?G.student+"، ":"")+result+". "+(champion?"جمعت بين قوة القتال وقوة المعرفة.":"كل محاولة تقرّبك من القمة، راجع أخطاءك وحاول مجددًا.");
  }
  $("resultSub").textContent=sub;
  $("resScore").textContent=G.mode==="team"?(G.teamScores[0]+" / "+G.teamScores[1]):G.score;
  $("resBeaten").textContent=G.beaten+" / "+G.ladder.length;
  $("resCorrect").textContent=G.correct;
  $("resWrong").textContent=G.wrong;
  $("resCombo").textContent="×"+G.bestCombo;
  drawCertificate(champion,name,result);
  if(champion)sfx("good");
}
function drawCertificate(champion,name,result){
  var c=$("certCanvas"),x=c.getContext("2d"),W=1000,H=700;
  var g=x.createLinearGradient(0,0,W,H);
  g.addColorStop(0,"#fff8e7");g.addColorStop(1,"#ffe9bd");
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="#b8860b";x.lineWidth=10;x.strokeRect(26,26,W-52,H-52);
  x.strokeStyle="#2a2a72";x.lineWidth=3;x.strokeRect(48,48,W-96,H-96);
  x.textAlign="center";x.fillStyle="#2a2a72";
  x.font="900 44px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("شهادة بطولة برق القتالية التعليمية",W/2,128);
  x.font="700 27px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#6b5a2a";
  x.fillText(champion?"بطل القمة في القتال والمعرفة":"شهادة مشاركة وإنجاز في البطولة",W/2,178);
  x.font="900 58px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#8a5a00";
  x.fillText(name||"طالب",W/2,272);
  x.strokeStyle="#d9b45b";x.lineWidth=3;
  x.beginPath();x.moveTo(W/2-260,300);x.lineTo(W/2+260,300);x.stroke();
  x.font="700 30px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#333a6e";
  var lines=[
    "النتيجة: "+result,
    "النقاط: "+(G.mode==="team"?(G.teamScores[0]+" / "+G.teamScores[1]):G.score)+
      "   ·   خصوم هزمهم: "+G.beaten+" من "+G.ladder.length,
    "إجابات صحيحة: "+G.correct+"   ·   إجابات خاطئة: "+G.wrong+
      "   ·   أطول سلسلة ضربات: ×"+G.bestCombo,
    "المقاتل: "+G.fighter.name+" — "+G.fighter.special
  ];
  lines.forEach(function(l,i){x.fillText(l,W/2,362+i*52);});
  x.font="700 24px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#6b5a2a";
  x.fillText(new Date().toLocaleDateString("ar-EG",{year:"numeric",month:"long",day:"numeric"}),W/2,612);
  /* medal */
  var mg=x.createRadialGradient(W/2,652,4,W/2,652,30);
  mg.addColorStop(0,"#fff3c4");mg.addColorStop(1,"#e8a812");
  x.fillStyle=mg;x.beginPath();x.arc(W/2,652,27,0,7);x.fill();
  x.strokeStyle="#b8860b";x.lineWidth=3;x.stroke();
  x.fillStyle="#8a5a00";x.font="900 30px sans-serif";x.fillText("★",W/2,663);
}

/* ================= teacher ================= */
var editingIdx=-1;
function validateQ(q){
  if(!q||!q.q||!String(q.q).trim())return "نص السؤال فارغ";
  if(!Array.isArray(q.choices)||q.choices.length<2)return "يحتاج خيارين على الأقل";
  if(q.choices.some(function(c){return !String(c).trim();}))return "أحد الخيارات فارغ";
  if(typeof q.correct!=="number"||q.correct<0||q.correct>=q.choices.length)return "لم تُحدد الإجابة الصحيحة";
  return null;
}
function normalizeQ(q){
  return {q:String(q.q).trim(),choices:q.choices.map(function(c){return String(c).trim();}),
    correct:q.correct,hint:String(q.hint||"").trim(),skill:String(q.skill||"").trim()};
}
function parseQuestions(text){
  text=String(text||"").trim();
  var out={valid:[],errors:[]};
  if(!text){out.errors.push("لا يوجد نص للاستيراد");return out;}
  if(text[0]==="["||text[0]==="{"){
    try{
      var data=JSON.parse(text);
      var arr=Array.isArray(data)?data:(data.questions||[]);
      arr.forEach(function(item,i){
        var q={q:item.q||item.question,choices:item.choices||item.options,
          correct:(typeof item.correct==="number"?item.correct:item.answer),
          hint:item.hint,skill:item.skill};
        if(typeof q.correct==="string")q.correct="أبجد".indexOf(q.correct.trim()[0]);
        var err=validateQ(q);
        if(err)out.errors.push("السؤال "+(i+1)+": "+err);
        else out.valid.push(normalizeQ(q));
      });
      return out;
    }catch(e){out.errors.push("صيغة JSON غير سليمة: "+e.message);return out;}
  }
  var letters={"أ":0,"ا":0,"ب":1,"ج":2,"د":3,"A":0,"B":1,"C":2,"D":3};
  var lines=text.split(/\n+/).map(function(l){return l.trim();}).filter(Boolean);
  lines.forEach(function(line,li){
    var parts=line.split("|").map(function(p){return p.trim();});
    var q={q:"",choices:[],correct:-1,hint:"",skill:""};
    parts.forEach(function(part){
      var m=part.match(/^([^:：]{1,14})[:：]\s*(.*)$/);
      if(!m){if(!q.q)q.q=part;return;}
      var key=m[1].trim(),val=m[2].trim();
      if(key==="س"||key==="السؤال"||key==="سؤال")q.q=val;
      else if(letters.hasOwnProperty(key)&&key.length===1)q.choices[letters[key]]=val;
      else if(key==="الصحيحة"||key==="الصحيح"||key==="الإجابة"||key==="الاجابة"){
        if(letters.hasOwnProperty(val[0]))q.correct=letters[val[0]];
        else{var n=parseInt(val,10);if(!isNaN(n))q.correct=n-1;}
      }
      else if(key==="تلميح")q.hint=val;
      else if(key==="مهارة")q.skill=val;
    });
    q.choices=q.choices.filter(function(c){return c!==undefined;});
    var err=validateQ(q);
    if(err)out.errors.push("السطر "+(li+1)+" («"+(q.q||line).slice(0,38)+"…»): "+err);
    else out.valid.push(normalizeQ(q));
  });
  return out;
}
function questionsToText(){
  var letters=["أ","ب","ج","د"];
  return store.questions.map(function(q){
    var s="س: "+q.q;
    q.choices.forEach(function(c,i){s+=" | "+letters[i]+": "+c;});
    s+=" | الصحيحة: "+letters[q.correct];
    if(q.hint)s+=" | تلميح: "+q.hint;
    if(q.skill)s+=" | مهارة: "+q.skill;
    return s;
  }).join("\n");
}
function importQuestions(replace){
  var res=parseQuestions($("bulkIn").value);
  var rep=$("importReport");rep.classList.remove("hidden");
  if(!res.valid.length){
    rep.innerHTML="<b>لم يُستورد أي سؤال.</b><br>"+res.errors.map(esc).join("<br>");
    return;
  }
  if(replace)store.questions=res.valid;
  else store.questions=store.questions.concat(res.valid);
  saveStore();renderQList();
  rep.innerHTML="<b>تم استيراد "+res.valid.length+" سؤالًا سليمًا"+(replace?" واستُبدل البنك بها":" وأُضيفت إلى البنك")+
    ".</b> عدد أسئلة البنك الآن: "+store.questions.length+"."+
    (res.errors.length?"<br>رُفضت "+res.errors.length+" أسطر ناقصة:<br>"+res.errors.map(esc).join("<br>"):"");
  toast("تم استيراد "+res.valid.length+" سؤالًا");
}
function renderQList(){
  $("qCount").textContent="("+store.questions.length+" سؤالًا)";
  var letters=["أ","ب","ج","د"];
  $("qList").innerHTML=store.questions.map(function(q,i){
    return '<div class="qitem"><div class="qq">'+(i+1)+". "+esc(q.q)+'</div>'+
      '<div class="meta">'+q.choices.map(function(c,ci){
        return (ci===q.correct?"<b>"+letters[ci]+" ـ "+esc(c)+" ✓</b>":letters[ci]+" ـ "+esc(c));
      }).join(" &nbsp;·&nbsp; ")+
      (q.skill?"<br>المهارة: "+esc(q.skill):"")+(q.hint?"<br>التلميح: "+esc(q.hint):"")+'</div>'+
      '<div class="row" style="margin-top:9px">'+
      '<button class="btn ghost small" data-edit="'+i+'">تعديل</button>'+
      '<button class="btn danger small" data-del="'+i+'">حذف</button></div></div>';
  }).join("")||'<p class="muted">البنك فارغ. أضف أسئلة أو استوردها.</p>';
  $("qList").querySelectorAll("[data-edit]").forEach(function(b){
    b.addEventListener("click",function(){editQuestion(+b.getAttribute("data-edit"));});
  });
  $("qList").querySelectorAll("[data-del]").forEach(function(b){
    b.addEventListener("click",function(){
      store.questions.splice(+b.getAttribute("data-del"),1);
      saveStore();renderQList();toast("حُذف السؤال");
    });
  });
}
function editQuestion(i){
  var q=store.questions[i];editingIdx=i;
  $("qText").value=q.q;
  $("qA").value=q.choices[0]||"";$("qB").value=q.choices[1]||"";
  $("qC").value=q.choices[2]||"";$("qD").value=q.choices[3]||"";
  $("qCorrect").value=q.correct;$("qHint").value=q.hint||"";$("qSkill").value=q.skill||"";
  $("btnAddQ").textContent="حفظ التعديل";$("btnCancelEdit").style.display="";
  $("qText").scrollIntoView({behavior:"smooth",block:"center"});
}
function resetQForm(){
  editingIdx=-1;
  ["qText","qA","qB","qC","qD","qHint","qSkill"].forEach(function(id){$(id).value="";});
  $("btnAddQ").textContent="حفظ السؤال";$("btnCancelEdit").style.display="none";
}
function buildPrompt(){
  var country=$("wzCountry").value,stage=$("wzStage").value,grade=$("wzGrade").value.trim(),
      subject=$("wzSubject").value.trim(),lesson=$("wzLesson").value.trim(),count=$("wzCount").value;
  store.meta={country:country,stage:stage,grade:grade,subject:subject,lesson:lesson};saveStore();
  var p="أنت خبير في إعداد أسئلة تعليمية. أنشئ "+count+" سؤال اختيار من متعدد باللغة العربية الفصحى المبسطة، "+
    "وفق منهج "+country+"، المرحلة "+stage+(grade?"، "+grade:"")+
    (subject?"، مادة "+subject:"")+(lesson?"، درس «"+lesson+"»":"")+".\n"+
    "شروط صارمة:\n"+
    "- كل سؤال له 4 خيارات، وإجابة صحيحة واحدة فقط، وخيارات خاطئة معقولة غير مضللة.\n"+
    "- تدرج في الصعوبة: سهل ثم متوسط ثم تحدٍّ، وغطِّ مهارات الدرس المختلفة.\n"+
    "- أضف لكل سؤال تلميحًا قصيرًا يساعد دون أن يكشف الإجابة، واسم المهارة.\n"+
    "- لا تكتب أي مقدمة أو شرح، فقط الأسئلة بهذا الشكل بالضبط، سؤالًا واحدًا في كل سطر:\n"+
    "س: نص السؤال؟ | أ: خيار | ب: خيار | ج: خيار | د: خيار | الصحيحة: أ | تلميح: تلميح قصير | مهارة: اسم المهارة";
  $("promptOut").value=p;
  return p;
}
function download(name,content,type){
  var blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);
}
function copyText(text,msg){
  function done(){toast(msg||"تم النسخ");}
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(text).then(done,function(){fallback();});
  else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done();}catch(e){toast("انسخ النص يدويًا من الخانة");}
    ta.remove();
  }
}

/* ================= records ================= */
function renderRecords(){
  var body=$("recordsBody");
  $("recordsEmpty").classList.toggle("hidden",store.records.length>0);
  $("recordsTable").style.display=store.records.length?"":"none";
  body.innerHTML=store.records.map(function(r){
    return "<tr><td>"+esc(r.name)+"</td><td>"+esc(r.mode)+"</td><td><b>"+r.score+"</b></td><td>"+
      r.beaten+"</td><td>"+r.correct+"</td><td>"+r.wrong+"</td><td>"+esc(r.result)+"</td><td>"+esc(r.date)+"</td></tr>";
  }).join("");
}

/* ================= SCORM 1.2 ================= */
var scormApi=null,scormInit=false;
function findScorm(win,depth){
  if(!win||depth>8)return null;
  try{
    if(win.API)return win.API;
    if(win.parent&&win.parent!==win)return findScorm(win.parent,depth+1);
  }catch(e){}
  return null;
}
function scormStart(){
  try{
    scormApi=findScorm(window,0);
    if(!scormApi&&window.opener)scormApi=findScorm(window.opener,0);
    if(scormApi&&scormApi.LMSInitialize("")==="true"){
      scormInit=true;
      scormApi.LMSSetValue("cmi.core.lesson_status","incomplete");
      scormApi.LMSCommit("");
    }
  }catch(e){}
}
function scormSet(score,passed){
  if(!scormInit||!scormApi)return;
  try{
    scormApi.LMSSetValue("cmi.core.score.raw",String(score));
    scormApi.LMSSetValue("cmi.core.score.min","0");
    scormApi.LMSSetValue("cmi.core.score.max","100");
    scormApi.LMSSetValue("cmi.core.lesson_status",passed?"passed":"completed");
    scormApi.LMSCommit("");
  }catch(e){}
}
window.addEventListener("beforeunload",function(){
  if(scormInit&&scormApi){try{scormApi.LMSCommit("");scormApi.LMSFinish("");}catch(e){}}
});

/* ================= select screen ================= */
function statBar(label,val){
  return '<div class="stat"><span>'+label+'</span><span class="bar"><i style="width:'+(val*10)+'%"></i></span></div>';
}
function buildSelect(){
  var grid=$("fighterGrid");grid.innerHTML="";
  FIGHTERS.forEach(function(f){
    var b=document.createElement("button");
    b.className="fcard"+(f.id===G.fighter.id?" sel":"");
    b.setAttribute("aria-pressed",f.id===G.fighter.id?"true":"false");
    b.innerHTML='<canvas width="236" height="264"></canvas><div class="nm">'+esc(f.name)+'</div>'+
      '<div class="st">'+esc(f.style)+'</div><div class="sp">الضربة الخاصة: '+esc(f.special)+'</div>'+
      statBar("سرعة",f.speed)+statBar("قوة",f.power)+statBar("دفاع",f.defense)+statBar("طاقة",f.energy);
    b.addEventListener("click",function(){
      G.fighter=f;sfx("click");buildSelect();
    });
    grid.appendChild(b);
    var c=b.querySelector("canvas"),x=c.getContext("2d");
    var g=x.createRadialGradient(118,120,10,118,120,130);
    g.addColorStop(0,f.color+"55");g.addColorStop(1,"rgba(0,0,0,0)");
    x.fillStyle=g;x.fillRect(0,0,236,264);
    x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(118,246,62,12,0,0,7);x.fill();
    drawFighter(x,108,248,1.12,f,1,"idle",performance.now(),false);
  });
  var ar=$("arenaRow");ar.innerHTML="";
  ARENAS.forEach(function(a){
    var b=document.createElement("button");
    b.textContent=a.name;b.className=a.id===G.arena.id?"sel":"";
    b.addEventListener("click",function(){G.arena=a;sfx("click");buildSelect();});
    ar.appendChild(b);
  });
  buildLadder();
  $("ladderRow").innerHTML=G.ladder.map(function(f,i){
    var boss=i===G.ladder.length-1;
    return (i?'<span class="arr">◀</span>':"")+
      '<span class="step'+(boss?" boss":"")+'">'+(i+1)+". "+esc(f.name)+(boss?" — بطل القمة":"")+"</span>";
  }).join("");
}

/* ================= story ================= */
var storyIdx=0,storyTimer=null,storyRaf=null;
function drawStory(t){
  var c=$("storyCanvas"),x=c.getContext("2d");
  var arena=ARENAS[storyIdx%ARENAS.length];
  drawArena(x,960,540,arena,t);
  var approach=Math.min(1,(t%4200)/2600);
  var px=180+approach*150,ox=780-approach*150;
  x.fillStyle="rgba(0,0,0,.38)";
  [px,ox].forEach(function(fx){x.beginPath();x.ellipse(fx,GROUND+16,58,12,0,0,7);x.fill();});
  var boss=Object.assign({},FIGHTERS[5],{boss:true});
  drawFighter(x,ox,GROUND,1.12,boss,-1,storyIdx===3?"special":"idle",t,false);
  drawFighter(x,px,GROUND,1.12,G.fighter,1,storyIdx===3?"punch":"idle",t,false);
  if(storyIdx>=2){
    /* knowledge gate glow between them */
    var gg=x.createRadialGradient(480,300,6,480,300,110+Math.sin(t*0.005)*16);
    gg.addColorStop(0,"rgba(255,255,255,.9)");gg.addColorStop(0.35,"rgba(155,107,255,.55)");gg.addColorStop(1,"rgba(155,107,255,0)");
    x.fillStyle=gg;x.beginPath();x.arc(480,300,126,0,7);x.fill();
    x.strokeStyle="rgba(255,201,60,.9)";x.lineWidth=4;
    x.beginPath();x.arc(480,300,58+Math.sin(t*0.005)*7,0,7);x.stroke();
    x.fillStyle="#fff";x.font="900 44px 'Segoe UI',Tahoma,sans-serif";x.textAlign="center";
    x.fillText("؟",480,316);
  }
  if(!$("screen-story").classList.contains("hidden"))storyRaf=requestAnimationFrame(drawStory);
}
function showStoryLine(){
  $("storyLine").textContent=STORY[storyIdx];
  $("storyDots").innerHTML=STORY.map(function(_,i){
    return '<i class="'+(i===storyIdx?"on":"")+'"></i>';}).join("");
  $("btnStoryNext").textContent=storyIdx>=STORY.length-1?"اختر مقاتلك":"التالي";
  speak(STORY[storyIdx]);
  clearTimeout(storyTimer);
  storyTimer=setTimeout(function(){if(storyIdx<STORY.length-1){storyIdx++;showStoryLine();}},5200);
}
function startStory(){
  storyIdx=0;show("screen-story");showStoryLine();
  cancelAnimationFrame(storyRaf);storyRaf=requestAnimationFrame(drawStory);
}
function endStory(){
  clearTimeout(storyTimer);cancelAnimationFrame(storyRaf);
  if("speechSynthesis" in window)try{speechSynthesis.cancel();}catch(e){}
  buildSelect();show("screen-select");
}

/* ================= wiring ================= */
function setMode(mode){
  G.mode=mode;
  document.querySelectorAll(".modecard").forEach(function(c){
    var on=c.getAttribute("data-mode")===mode;
    c.classList.toggle("sel",on);c.setAttribute("aria-checked",on?"true":"false");
  });
  $("soloFields").classList.toggle("hidden",mode==="team");
  $("teamFields").classList.toggle("hidden",mode!=="team");
  $("btnStart").textContent=mode==="free"?"ابدأ اللعب الحر":mode==="team"?"ابدأ تحدي الفريقين":"ابدأ البطولة";
}
document.querySelectorAll(".modecard").forEach(function(c){
  c.addEventListener("click",function(){setMode(c.getAttribute("data-mode"));sfx("click");});
});
$("btnStart").addEventListener("click",function(){
  G.student=$("studentName").value.trim();
  if(G.mode!=="team"&&!G.student&&G.mode==="solo"){
    toast("اكتب اسم الطالب أولًا حتى تُسجل نتيجته");$("studentName").focus();return;
  }
  if(G.mode==="team"){
    G.teams=[$("team1Name").value.trim()||"الفريق الأول",$("team2Name").value.trim()||"الفريق الثاني"];
    G.student=G.teams[0];
  }
  if(G.mode==="free"&&!G.student)G.student="بطل";
  sfx("click");
  if($("optStory").checked)startStory();else{buildSelect();show("screen-select");}
});
$("btnStoryNext").addEventListener("click",function(){
  if(storyIdx<STORY.length-1){storyIdx++;showStoryLine();}else endStory();
});
$("btnStorySkip").addEventListener("click",endStory);
$("btnFight").addEventListener("click",function(){
  G.difficulty=$("difficulty").value;sfx("click");startTournament();
});
$("btnBackHome1").addEventListener("click",function(){show("screen-home");});
$("btnTeacher").addEventListener("click",function(){renderQList();show("screen-teacher");});
$("btnRecords").addEventListener("click",function(){renderRecords();show("screen-records");});
$("btnBackHome2").addEventListener("click",function(){show("screen-home");});
$("btnBackHome3").addEventListener("click",function(){show("screen-home");});
$("btnHome2").addEventListener("click",function(){show("screen-home");});
$("btnAgain").addEventListener("click",function(){buildSelect();show("screen-select");});
$("btnCert").addEventListener("click",function(){
  var a=document.createElement("a");
  a.href=$("certCanvas").toDataURL("image/png");
  a.download="شهادة-بطولة-برق-"+(G.student||"طالب")+".png";
  document.body.appendChild(a);a.click();a.remove();
  toast("نُزلت صورة الشهادة");
});
$("btnPause").addEventListener("click",function(){
  if(G.phase==="done")return;
  G.paused=!G.paused;
  $("btnPause").textContent=G.paused?"استئناف":"إيقاف مؤقت";
});
$("btnQuit").addEventListener("click",function(){
  G.phase="done";G.questionOpen=false;$("qModal").classList.add("hidden");hideAnnounce();
  show("screen-home");
});
$("cheer1").addEventListener("click",function(){cheer(0);});
$("cheer2").addEventListener("click",function(){cheer(1);});

/* teacher wiring */
document.querySelectorAll("#teacherTabs button").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll("#teacherTabs button").forEach(function(x){x.classList.toggle("sel",x===b);});
    ["wizard","bank","settings"].forEach(function(t){
      $("tab-"+t).classList.toggle("hidden",t!==b.getAttribute("data-tab"));});
  });
});
$("btnPrompt").addEventListener("click",function(){buildPrompt();toast("وُلّد البرومبت — انسخه إلى أي ذكاء اصطناعي");});
$("btnCopyPrompt").addEventListener("click",function(){
  if(!$("promptOut").value)buildPrompt();
  copyText($("promptOut").value,"نُسخ البرومبت");
});
var replaceArmed=false;
$("btnImportAdd").addEventListener("click",function(){importQuestions(false);});
$("btnImportReplace").addEventListener("click",function(){
  if(!replaceArmed){replaceArmed=true;this.textContent="تأكيد الاستبدال؟ سيُحذف البنك الحالي";
    setTimeout(function(){replaceArmed=false;$("btnImportReplace").textContent="استيراد واستبدال البنك";},4000);return;}
  replaceArmed=false;this.textContent="استيراد واستبدال البنك";importQuestions(true);
});
$("fileIn").addEventListener("change",function(){
  var f=this.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){$("bulkIn").value=String(r.result||"");toast("قُرئ الملف — اضغط استيراد");};
  r.readAsText(f);this.value="";
});
$("btnAddQ").addEventListener("click",function(){
  var q={q:$("qText").value,choices:[$("qA").value,$("qB").value,$("qC").value,$("qD").value],
    correct:+$("qCorrect").value,hint:$("qHint").value,skill:$("qSkill").value};
  var err=validateQ(q);
  if(err){toast("لا يمكن الحفظ: "+err);return;}
  if(editingIdx>=0)store.questions[editingIdx]=normalizeQ(q);
  else store.questions.push(normalizeQ(q));
  saveStore();renderQList();resetQForm();toast("حُفظ السؤال في البنك");
});
$("btnCancelEdit").addEventListener("click",resetQForm);
$("btnExportQ").addEventListener("click",function(){download("أسئلة-بطولة-برق.txt",questionsToText());});
$("btnCopyQ").addEventListener("click",function(){copyText(questionsToText(),"نُسخت الأسئلة");});
var resetArmed=false;
$("btnResetQ").addEventListener("click",function(){
  if(!resetArmed){resetArmed=true;this.textContent="تأكيد الاستعادة؟";
    setTimeout(function(){resetArmed=false;$("btnResetQ").textContent="استعادة الأسئلة الافتراضية";},4000);return;}
  resetArmed=false;this.textContent="استعادة الأسئلة الافتراضية";
  store.questions=JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
  saveStore();renderQList();toast("استُعيدت الأسئلة الافتراضية");
});
$("setSecond").addEventListener("change",function(){store.settings.second=this.checked;saveStore();});
$("setTimer").addEventListener("change",function(){store.settings.timer=+this.value;saveStore();});
$("setGate").addEventListener("change",function(){store.settings.gate=+this.value;saveStore();});
var clearArmed=false;
$("btnClearRecords").addEventListener("click",function(){
  if(!clearArmed){clearArmed=true;this.textContent="تأكيد مسح السجل؟";
    setTimeout(function(){clearArmed=false;$("btnClearRecords").textContent="مسح السجل";},4000);return;}
  clearArmed=false;this.textContent="مسح السجل";
  store.records=[];saveStore();renderRecords();toast("مُسح السجل");
});
$("btnExportCsv").addEventListener("click",function(){
  var rows=[["الاسم","الوضع","النقاط","خصوم هزمهم","صحيحة","خاطئة","النتيجة","التاريخ"]];
  store.records.forEach(function(r){rows.push([r.name,r.mode,r.score,r.beaten,r.correct,r.wrong,r.result,r.date]);});
  var csv="﻿"+rows.map(function(r){return r.map(function(c){
    return '"'+String(c).replace(/"/g,'""')+'"';}).join(",");}).join("\n");
  download("سجل-بطولة-برق.csv",csv,"text/csv;charset=utf-8");
});

/* ================= input ================= */
window.addEventListener("keydown",function(e){
  if($("screen-fight").classList.contains("hidden"))return;
  if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].indexOf(e.code)>=0)e.preventDefault();
  if(e.repeat)return;
  keys[e.code]=true;
  if(G.questionOpen||G.paused)return;
  if(e.code==="KeyZ"||e.code==="KeyJ")tryAttack(P,O,"punch");
  else if(e.code==="KeyX"||e.code==="KeyK")tryAttack(P,O,"kick");
  else if(e.code==="KeyC"||e.code==="KeyL")tryAttack(P,O,"special");
});
window.addEventListener("keyup",function(e){keys[e.code]=false;});
document.querySelectorAll(".pad button").forEach(function(b){
  var act=b.getAttribute("data-act");
  var down=function(e){
    e.preventDefault();b.classList.add("held");
    if(G.questionOpen||G.paused||!P)return;
    if(act==="left"||act==="right"||act==="block")touch[act]=true;
    else if(act==="jump")touch.jump=true;
    else tryAttack(P,O,act);
  };
  var up=function(){b.classList.remove("held");if(act==="left"||act==="right"||act==="block")touch[act]=false;};
  b.addEventListener("pointerdown",down);
  b.addEventListener("pointerup",up);
  b.addEventListener("pointerleave",up);
  b.addEventListener("pointercancel",up);
  b.addEventListener("contextmenu",function(e){e.preventDefault();});
});

/* ================= platform integration ================= */
var params=new URLSearchParams(location.search);
if(params.has("embed"))document.body.classList.add("embed");
window.BARQ_GAMES=window.BARQ_GAMES||{};
window.BARQ_GAMES["barq-fight"]={
  id:"barq-fight",title:"بطولة برق القتالية التعليمية",version:"1.0",
  start:function(opts){
    opts=opts||{};
    if(opts.student){G.student=opts.student;$("studentName").value=opts.student;}
    if(opts.mode)setMode(opts.mode);
    if(opts.questions)this.setQuestions(opts.questions);
    buildSelect();show("screen-select");
  },
  setQuestions:function(qs){
    var res=parseQuestions(typeof qs==="string"?qs:JSON.stringify(qs));
    if(res.valid.length){store.questions=res.valid;saveStore();renderQList();}
    return res.valid.length;
  },
  getState:function(){
    return {mode:G.mode,score:G.score,correct:G.correct,wrong:G.wrong,
      beaten:G.beaten,phase:G.phase,questions:store.questions.length};
  }
};
window.addEventListener("message",function(e){
  var d=e.data;if(!d||typeof d!=="object")return;
  if(d.type==="barq:setQuestions"&&d.questions)
    window.BARQ_GAMES["barq-fight"].setQuestions(d.questions);
  else if(d.type==="barq:start")window.BARQ_GAMES["barq-fight"].start(d);
});

/* ================= init ================= */
(function init(){
  $("setSecond").checked=!!store.settings.second;
  $("setTimer").value=String(store.settings.timer);
  $("setGate").value=String(store.settings.gate);
  if(store.meta){
    if(store.meta.country)$("wzCountry").value=store.meta.country;
    if(store.meta.stage)$("wzStage").value=store.meta.stage;
    if(store.meta.grade)$("wzGrade").value=store.meta.grade;
    if(store.meta.subject)$("wzSubject").value=store.meta.subject;
    if(store.meta.lesson)$("wzLesson").value=store.meta.lesson;
  }
  setMode(params.get("mode")==="team"?"team":params.get("mode")==="free"?"free":"solo");
  if(params.get("student"))$("studentName").value=params.get("student");
  buildSelect();
  scormStart();
})();