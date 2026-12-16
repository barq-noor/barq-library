/* ================= APP LOGIC ================= */
const VIEWS=["home","game","result","teacher"];
function showView(v){VIEWS.forEach(x=>$("#view-"+x).hidden=x!==v);window.scrollTo({top:0,behavior:"smooth"})}
function playerName(){return $("#playerName").value.trim()||"لاعب برق"}
function teamNames(){return[$("#teamA").value.trim()||"الفريق الأول",$("#teamB").value.trim()||"الفريق الثاني"]}
function todayStr(){const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function dailyGame(){const s=todayStr();let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return GAMES[h%GAMES.length]}
function award(id,list){if(!store.badges.includes(id)){store.badges.push(id);if(list)list.push(BADGES.find(b=>b.id===id))}}

/* ---- home render ---- */
function renderHome(){
 $("#avatars").innerHTML=AVATARS.map((a,i)=>'<button class="avatar'+(i===avatarIdx?" on":"")+'" style="background:'+a[1]+'" data-av="'+i+'" role="radio" aria-checked="'+(i===avatarIdx)+'" aria-label="أفاتار '+(i+1)+'">'+a[0]+"</button>").join("");
 $$("#avatars .avatar").forEach(b=>b.onclick=()=>{avatarIdx=+b.dataset.av;store.avatar=avatarIdx;saveStore();renderHome()});
 const st=store.stats;
 $("#statsRow").innerHTML=[["جولة لعبتها",st.games],["أعلى نتيجة",st.best],["إجابات صحيحة",st.correct],["شارات جمعتها",'<span dir="ltr">'+store.badges.length+" / "+BADGES.length+"</span>"]]
  .map(x=>'<div class="stat"><b>'+x[1]+"</b><span>"+x[0]+"</span></div>").join("");
 const dg=dailyGame(),done=store.dailyDone===todayStr();
 $("#dailyCard").innerHTML='<div class="flame">🔥</div><div><h3>تحدي اليوم: '+esc(dg.title)+"</h3><p>أنهِ جولة كاملة بـ 700 نقطة أو أكثر اليوم لتكسب شارة «بطل اليوم»."+(done?" <b style='color:var(--lime)'>أنجزته اليوم، أحسنت!</b>":"")+'</p></div><button class="btn primary" data-play="'+dg.id+'">العب التحدي</button>';
 $("#gameGrid").innerHTML=GAMES.filter(g=>filter==="all"||g.cat===filter).map(g=>
  '<article class="card"><div class="card-art" style="background:linear-gradient(135deg,'+g.grad[0]+","+g.grad[1]+')"><span class="lvl">'+esc(g.lvl)+'</span><span class="latin">'+g.latin+'</span></div>'+
  '<div class="card-body"><h3>'+esc(g.title)+"</h3><p>"+esc(g.desc)+'</p><div class="card-meta"><span>'+esc(g.skill)+"</span><span>"+(mode==="free"?"لعب حر بلا أسئلة":"6 بوابات معرفية")+"</span></div></div>"+
  '<button class="btn primary play" data-play="'+g.id+'">العب الآن</button></article>').join("");
 $$("[data-play]").forEach(b=>b.onclick=()=>startGame(b.dataset.play));
 $("#leaderList").innerHTML=store.records.length?store.records.slice(0,8).map((r,i)=>
  '<li><span class="rank">'+(i+1)+"</span><span><b>"+esc(r.name)+"</b><small>"+esc(r.game)+" • "+esc(r.date)+'</small></span><span class="pts">'+r.score+"</span></li>").join("")
  :'<li>لا نتائج بعد — كن أول من يتصدر اللوحة.</li>';
 $("#badgeRow").innerHTML=BADGES.map(b=>'<div class="badge'+(store.badges.includes(b.id)?" got":"")+'"><div class="ic">'+b.ic+"</div><b>"+b.name+"</b><span>"+b.desc+"</span></div>").join("");
 const t=store.tourney;
 $("#tourneyBox").innerHTML="انتصارات <b>"+esc(t.aw||teamNames()[0])+"</b>: "+t.a+" &nbsp;•&nbsp; انتصارات <b>"+esc(t.bw||teamNames()[1])+"</b>: "+t.b+
  (t.a>=3||t.b>=3?'<br><b style="color:var(--amber)">🏆 بطل البطولة: '+esc(t.a>=3?(t.aw||teamNames()[0]):(t.bw||teamNames()[1]))+"</b>":"<br>أول فريق يفوز بـ 3 مباريات يحمل كأس البطولة.");
}
$("#modeSeg").addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(!b)return;mode=b.dataset.mode;
 $$("#modeSeg button").forEach(x=>x.classList.toggle("on",x===b));$("#teamFields").hidden=mode!=="team";
 $("#modeHint").textContent={solo:"الوضع الفردي: 6 بوابات، نقاط وشارات وشهادة باسمك في النهاية.",
 team:"وضع الفريقين: تتناوب الفرق على البوابات، وكل نقاط اللعب والإجابات تذهب للفريق صاحب الدور، مع مؤقّت وبطولة من 3 انتصارات.",
 free:"اللعب الحر: بلا أسئلة وبلا ضغط، مستويات تتسارع ونقاط مهارة فقط. اخرج متى شئت لترى نتيجتك."}[mode];renderHome()});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filter=b.dataset.f;
 $$("#filters .chip").forEach(x=>x.classList.toggle("on",x===b));renderHome()});
$$("[data-nav]").forEach(b=>b.onclick=()=>{showView(b.dataset.nav);if(b.dataset.nav==="teacher")renderBank();if(b.dataset.nav==="home")renderHome()});
$("#soundBtn").onclick=()=>{store.sound=!store.sound;saveStore();$("#soundBtn").textContent="الصوت: "+(store.sound?"يعمل":"صامت");if(store.sound)beep(880,.12)};
$("#resetTourney").onclick=()=>{store.tourney={a:0,b:0,aw:"",bw:""};saveStore();renderHome();toast("صُفّرت البطولة")};
$("#resetAll").onclick=()=>{store.records=[];store.badges=[];store.played=[];store.stats={games:0,best:0,correct:0,total:0};store.tourney={a:0,b:0,aw:"",bw:""};store.dailyDone="";saveStore();renderHome();toast("مُسحت النتائج والشارات من هذا الجهاز")};

/* ---- session ---- */
let rafId=null,lastTs=0;
function startGame(id,opts){
 const def=GAMES.find(g=>g.id===id)||GAMES[0];
 const m=["solo","team","free"].includes(opts&&opts.mode)?opts.mode:(["solo","team","free"].includes(mode)?mode:"solo");
 clearInterval(qTimerInt);qState=null;keys.clear();keyQueue=[];
 store.name=$("#playerName").value.trim();saveStore();
 S={def:def,mode:m,gate:0,gatePoints:0,correctFirst:0,correctSecond:0,wrong:0,streak:0,bestStreak:0,
    teamScores:[0,0],turn:0,teams:teamNames(),name:playerName(),finished:false,paused:false,gateOpen:false,
    pool:shuffle((window.__BARQ_SESSION_Q&&window.__BARQ_SESSION_Q.length?window.__BARQ_SESSION_Q:store.bank).map((_,i)=>i)),poolPos:0,lastPlay:0,recorded:false,daily:(def.id===dailyGame().id)};
 S.g=baseSession(def);S.g.need=MECH[def.id].need;MECH[def.id].init(S.g);
 $("#gTitle").textContent=def.title;
 $("#gSub").textContent={solo:"اللاعب: "+S.name,team:S.teams[0]+" ضد "+S.teams[1]+" — الدور يتناوب على البوابات",free:"لعب حر بلا أسئلة — استمتع وطوّر مهارتك"}[m];
 $("#howto").textContent=def.how+"  •  التحكم: لوحة مفاتيح أو فأرة أو لمس.";
 $("#pauseBtn").textContent="إيقاف مؤقت";renderPad();showView("game");updateHUD();drawFrame();
 $("#storyArt").style.background="linear-gradient(135deg,"+def.grad[0]+","+def.grad[1]+")";
 $("#storyLatin").textContent=def.latin;$("#storyTitle").textContent=def.title;
 $("#storyText").textContent=def.story;$("#storyHow").textContent=def.how;
 $("#storyOverlay").hidden=false;$("#gateOverlay").hidden=true;
 postEvent("start",{game:def.id,mode:m});
 cancelAnimationFrame(rafId);lastTs=performance.now();rafId=requestAnimationFrame(loop);
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function renderPad(){const mech=MECH[S.def.id];let html=(mech.pad||[]).map(p=>'<button data-key="'+p[0]+'" aria-label="'+esc(p[1])+'">'+esc(p[1])+"</button>").join("");
 html+=(mech.actions||[]).map(a=>'<button data-action="'+a[0]+'" style="width:auto;padding:0 18px;font-size:.95rem">'+esc(a[1])+"</button>").join("");
 $("#pad").innerHTML=html||'<span class="howto">التحكم بالنقر أو اللمس داخل الساحة.</span>';
 $$("#pad [data-key]").forEach(b=>{const k=b.dataset.key;
  b.addEventListener("pointerdown",e=>{e.preventDefault();pressKey(k,true)});
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>pressKey(k,false)))});
 $$("#pad [data-action]").forEach(b=>b.onclick=()=>{if(S&&!S.paused&&!S.gateOpen&&$("#storyOverlay").hidden&&MECH[S.def.id].action)MECH[S.def.id].action(S.g,b.dataset.action);updateHUD()});
}
function pressKey(k,down){if(down){if(S&&(S.paused||S.gateOpen))return;if(!keys.has(k))keyQueue.push(k);keys.add(k)}else{keys.delete(k);
 if(S&&MECH[S.def.id].keyUp&&!S.paused&&!S.gateOpen&&$("#storyOverlay").hidden&&!$("#view-game").hidden)MECH[S.def.id].keyUp(S.g,k)}}
function totalScore(){if(!S)return 0;return S.mode==="team"?Math.max(S.teamScores[0],S.teamScores[1]):S.g.playScore+S.gatePoints}
function updateHUD(){if(!S)return;const g=S.g;let h="";
 if(S.mode==="team"){h+='<span class="h'+(S.turn===0?" team-on":"")+'">'+esc(S.teams[0])+" <b>"+S.teamScores[0]+"</b></span>";
  h+='<span class="h'+(S.turn===1?" team-on":"")+'">'+esc(S.teams[1])+" <b>"+S.teamScores[1]+"</b></span>";
  h+='<span class="h">الدور: <b>'+esc(S.teams[S.turn])+"</b></span>"}
 else h+='<span class="h">النقاط <b>'+(g.playScore+S.gatePoints)+"</b></span>";
 h+=S.mode==="free"?'<span class="h">المستوى <b>'+g.level+'</b></span><span class="h">التقدم <b>'+Math.min(g.progress,g.need)+"/"+g.need+"</b></span>"
  :'<span class="h">البوابة <b>'+Math.min(S.gate+1,6)+" / 6</b></span><span class=\"h\">لفتحها <b>"+Math.min(g.progress,g.need)+"/"+g.need+"</b></span>";
 h+='<span class="h">سلسلة الإجابات <b>'+S.streak+" 🔥</b></span>";
 h+='<span class="h">الطاقة <b>'+Math.round(g.energy)+"%</b></span>";
 const powers=[g.shield?"🛡 درع":"",g.double>0?"×2 نقاط مضاعفة":"",g.slow>0?"🐌 تباطؤ":""].filter(Boolean).join(" • ");
 if(powers)h+='<span class="h">'+powers+"</span>";
 $("#hud").innerHTML=h;$("#energyFill").style.width=g.energy+"%";
}
function loop(ts){if(!S)return;const dt=clamp((ts-lastTs)/1000,0,.04);lastTs=ts;
 const active=!S.paused&&!S.gateOpen&&$("#storyOverlay").hidden&&!S.finished&&!$("#view-game").hidden;
 if(active){const g=S.g;g.t+=dt;g.invuln=Math.max(0,g.invuln-dt);g.double=Math.max(0,g.double-dt);g.slow=Math.max(0,g.slow-dt);g.shake=Math.max(0,g.shake-dt);
  MECH[S.def.id].update(g,dt);keyQueue=[];
  if(S.mode==="team"){const delta=g.playScore-S.lastPlay;if(delta)S.teamScores[S.turn]+=delta;S.lastPlay=g.playScore}
  g.eventT-=dt;if(g.eventT<=0){g.eventT=R(16,24);surprise(g)}
  g.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;p.t-=dt});g.parts=g.parts.filter(p=>p.t>0);
  g.floats.forEach(f=>{f.y-=42*dt;f.t-=dt});g.floats=g.floats.filter(f=>f.t>0);
  updateHUD();
  if(g.gatePending&&!S.finished){g.gatePending=false;openGate()}
 }
 drawFrame();
 if(!S.finished)rafId=requestAnimationFrame(loop);
}
function surprise(g){const evs=[
 ()=>{g.double=10;return"حدث مفاجئ: نقاط مضاعفة لمدة 10 ثوانٍ!"},
 ()=>{g.shield=true;return"حدث مفاجئ: حصلت على درع حماية!"},
 ()=>{g.energy=clamp(g.energy+18,0,100);return"حدث مفاجئ: دفعة طاقة +18!"},
 ()=>{addPlay(g,60,W/2,150);return"حدث مفاجئ: مكافأة الجمهور +60 نقطة!"}];
 toast(evs[RI(0,evs.length-1)]());beep(1040,.2,"triangle");burst(g,W/2,170,"#f0abfc",24);updateHUD()}
function drawFrame(){if(!S)return;const g=S.g;C.save();
 if(g.shake>0)C.translate(R(-7,7),R(-7,7));
 bgScene(g);MECH[S.def.id].draw(g);
 g.parts.forEach(p=>circ(p.x,p.y,p.r,p.c));
 g.floats.forEach(f=>txt(f.s,f.x,f.y,20,f.c));
 if(S.paused){C.fillStyle="rgba(4,5,16,.6)";C.fillRect(0,0,W,H);txt("إيقاف مؤقت",W/2,H/2,40,"#fff")}
 C.restore()}
/* story */
function closeStory(){keyQueue=[];$("#storyOverlay").hidden=true;try{speechSynthesis.cancel()}catch(e){}beep(760,.14,"triangle")}
$("#storyStart").onclick=closeStory;$("#storySkip").onclick=closeStory;
$("#storyVoice").onclick=()=>{if(!S)return;try{const u=new SpeechSynthesisUtterance(S.def.story);u.lang="ar-SA";u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast("التعليق الصوتي غير متاح على هذا الجهاز")}};
$("#pauseBtn").onclick=()=>{if(!S)return;S.paused=!S.paused;$("#pauseBtn").textContent=S.paused?"استئناف":"إيقاف مؤقت";drawFrame()};
$("#restartBtn").onclick=()=>{if(S)startGame(S.def.id,{mode:S.mode})};
$("#exitBtn").onclick=()=>{if(!S)return;if(S.mode==="free")finishSession("انتهى اللعب الحر");else{S.finished=true;cancelAnimationFrame(rafId);clearInterval(qTimerInt);qState=null;keys.clear();keyQueue=[];showView("home");renderHome()}};

/* ---- question gates ---- */
let qState=null,qTimerInt=null;
function nextQuestion(){
 var bk=(window.__BARQ_SESSION_Q&&window.__BARQ_SESSION_Q.length?window.__BARQ_SESSION_Q:store.bank);
 if(!Array.isArray(bk)||!bk.length){store.bank=JSON.parse(JSON.stringify(DEFAULT_BANK));saveStore();toast("استُعيدت الأسئلة الجاهزة لأن البنك كان فارغًا");bk=store.bank}
 S.pool=(S.pool||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<bk.length);
 if(S.poolPos>=S.pool.length){S.pool=shuffle(bk.map((_,i)=>i));S.poolPos=0}
 let q=bk[S.pool[S.poolPos++]];
 if(!validQuestion(q)){store.bank=JSON.parse(JSON.stringify(DEFAULT_BANK));saveStore();S.pool=shuffle(store.bank.map((_,i)=>i));S.poolPos=1;q=store.bank[S.pool[0]]}
 return q}
function openGate(){S.gateOpen=true;const q=nextQuestion();
 const order=shuffle(q[2].map((o,i)=>({o:o,ok:i===q[3]})));
 qState={q:q,order:order,second:false,resolved:false,time:30,max:30};
 $("#qSubject").textContent=q[0]+" • بوابة "+(S.gate+1)+" من 6";
 $("#qTurn").textContent=S.mode==="team"?("دور فريق: "+S.teams[S.turn]):"";
 $("#qTurn").style.display=S.mode==="team"?"":"none";
 $("#qText").textContent=q[1];$("#qFeedback").innerHTML="";$("#qActions").hidden=true;
 $("#qOpts").innerHTML=order.map((x,i)=>'<button class="opt" data-i="'+i+'">'+"أبجد"[i]+" ) "+esc(x.o)+"</button>").join("");
 $$("#qOpts .opt").forEach(b=>b.onclick=()=>answer(+b.dataset.i,b));
 $("#gateOverlay").hidden=false;beep(880,.16,"triangle");
 postEvent("gate",{game:S.def.id,gate:S.gate+1,subject:q[0]});
 clearInterval(qTimerInt);qTimerInt=setInterval(tickQ,100);tickQ();
 const first=$("#qOpts .opt");if(first)first.focus();
}
function tickQ(){if(!qState||qState.resolved)return;qState.time-=.1;
 $("#qTimerFill").style.width=clamp(qState.time/qState.max*100,0,100)+"%";
 if(qState.time<=0){clearInterval(qTimerInt);wrongAttempt(null,true)}}
function answer(i,btn){if(!qState||qState.resolved)return;
 if(qState.order[i].ok){btn.classList.add("right");resolveGate(true)}
 else{btn.classList.add("wrong");btn.disabled=true;wrongAttempt(btn,false)}}
function wrongAttempt(btn,timeout){if(qState.resolved)return;
 if(!qState.second){qState.second=true;qState.time=18;qState.max=18;
  $("#qFeedback").innerHTML='<div class="feedback hint"><b>'+(timeout?"انتهى الوقت!":"ليست الإجابة الصحيحة.")+" فرصة ثانية بتلميح:</b> "+esc(qState.q[4])+"<br>الإجابة الصحيحة الآن تمنحك <span dir='ltr'>+75</span> بدل <span dir='ltr'>+150</span>.</div>";
  beep(330,.2,"square");clearInterval(qTimerInt);qTimerInt=setInterval(tickQ,100);tickQ();return}
 resolveGate(false)}
function resolveGate(correct){qState.resolved=true;clearInterval(qTimerInt);
 const g=S.g,second=qState.second;let pts=0,msg="";
 $$("#qOpts .opt").forEach((b,i)=>{b.disabled=true;if(qState.order[i].ok)b.classList.add("right")});
 if(correct&&!second){pts=150+Math.min(S.streak*10,50);S.correctFirst++;S.streak++;g.energy=clamp(g.energy+8,0,100);
  if(S.gate%2===0){g.shield=true;msg="حصلت على درع حماية 🛡"}else{g.double=12;msg="نقاط مضاعفة لمدة 12 ثانية ×2"}
  beep(990,.2,"triangle");setTimeout(()=>beep(1320,.22,"triangle"),130)}
 else if(correct&&second){pts=75;S.correctSecond++;S.streak++;g.energy=clamp(g.energy+4,0,100);msg="عودة قوية! التلميح أوصلك للإجابة.";beep(880,.2,"triangle")}
 else{pts=-75;S.wrong++;S.streak=0;g.slow=6;g.energy=clamp(g.energy-10,0,100);msg="عقوبة: تباطؤ 6 ثوانٍ وخسارة طاقة. ركّز في البوابة التالية.";beep(180,.3,"sawtooth")}
 S.bestStreak=Math.max(S.bestStreak,S.streak);
 S.gatePoints+=pts;if(S.mode==="team")S.teamScores[S.turn]+=pts;
 $("#qFeedback").innerHTML='<div class="feedback '+(correct?"good":"bad")+'"><b>'+(correct?"إجابة صحيحة! ":"الإجابة الصحيحة موضحة بالأخضر. ")+
  '<span dir="ltr">'+(pts>0?"+"+pts:pts)+'</span> نقطة.</b> '+esc(qState.q[5])+"<br>"+esc(msg)+"</div>";
 $("#qActions").hidden=false;$("#qContinue").textContent=S.gate>=5?"عرض النتيجة النهائية":"تابع اللعب";
 $("#qContinue").focus();updateHUD();
 postEvent("answer",{game:S.def.id,gate:S.gate+1,correct:correct,second:second,points:pts});
}
$("#qContinue").onclick=()=>{if(!S||!qState)return;keyQueue=[];$("#gateOverlay").hidden=true;S.gateOpen=false;S.gate++;
 if(S.mode==="team")S.turn=1-S.turn;
 if(S.g.energy<=0){finishSession("نفدت الطاقة");return}
 if(S.gate>=6){finishSession("اكتملت البوابات الست");return}
 S.g.progress=0;S.g.level++;S.lastPlay=S.g.playScore;
 if(S.def.id==="escape-room")MECH["escape-room"].init(S.g);
 if(S.def.id==="detective-city")startSeq(S.g,"city");
 if(S.def.id==="cipher-lab")startSeq(S.g,"cipher");
 updateHUD();toast("البوابة التالية: العب لتفتحها")};

/* ---- finish & certificate ---- */
function finishSession(reason){if(!S||S.finished)return;S.finished=true;cancelAnimationFrame(rafId);
 clearInterval(qTimerInt);qState=null;keys.clear();keyQueue=[];$("#gateOverlay").hidden=true;$("#storyOverlay").hidden=true;
 const g=S.g,newBadges=[];
 let title,sub,score,winnerName=null;
 if(S.mode==="team"){const[a,b]=S.teamScores;winnerName=a===b?null:(a>b?S.teams[0]:S.teams[1]);score=Math.max(a,b);
  title=winnerName?("🏆 فاز فريق "+winnerName):"تعادل مثير!";
  sub=S.teams[0]+" "+a+" — "+b+" "+S.teams[1]+" • "+reason;
  if(winnerName&&!S.recorded){const t=store.tourney;t.aw=S.teams[0];t.bw=S.teams[1];if(a>b)t.a++;else t.b++;award("champ",newBadges)}}
 else{score=g.playScore+S.gatePoints;
  title=S.mode==="free"?"أحسنت يا "+S.name+"!":(score>=900?"أداء أسطوري يا "+S.name+"!":score>=600?"جولة قوية يا "+S.name+"!":"محاولة شجاعة يا "+S.name);
  sub=S.def.title+" • "+reason}
 if(!S.recorded){S.recorded=true;const st=store.stats;st.games++;st.best=Math.max(st.best,score);
  st.correct+=S.correctFirst+S.correctSecond;st.total+=S.correctFirst+S.correctSecond+S.wrong;
  if(!store.played.includes(S.def.id))store.played.push(S.def.id);
  award("first",newBadges);if(S.bestStreak>=5)award("streak5",newBadges);
  if(S.correctFirst===6)award("perfect",newBadges);if(store.played.length>=6)award("explorer",newBadges);
  if(score>=1000)award("score1000",newBadges);if(S.correctSecond>0)award("comeback",newBadges);
  if(S.daily&&S.mode!=="free"&&score>=700&&store.dailyDone!==todayStr()){store.dailyDone=todayStr();award("daily",newBadges)}
  store.records.push({name:winnerName||S.name,game:S.def.title,score:score,date:todayStr()});
  store.records.sort((x,y)=>y.score-x.score);store.records=store.records.slice(0,20);saveStore()}
 S.finalScore=score;S.finalTitle=title;S.reason=reason;
 $("#resTitle").textContent=title;$("#resSub").textContent=sub;
 const cells=S.mode==="free"
  ?[["نقاط المهارة",g.playScore],["المستوى الذي وصلته",g.level],["الطاقة المتبقية",Math.round(g.energy)+"%"]]
  :[["النتيجة",score],["صحيحة من أول مرة",S.correctFirst+" / 6"],["بفرصة ثانية",S.correctSecond],
    ["خاطئة",S.wrong],["أطول سلسلة",S.bestStreak+" 🔥"],["نقاط اللعب",g.playScore]];
 $("#resGrid").innerHTML=cells.map(c=>'<div class="stat"><b>'+c[1]+"</b><span>"+c[0]+"</span></div>").join("");
 $("#resBadges").innerHTML=newBadges.length?"شارات جديدة: "+newBadges.map(b=>b.ic+" <b>"+b.name+"</b>").join(" • "):"تابع اللعب لجمع مزيد من الشارات.";
 drawCert(false);showView("result");beep(1040,.25,"triangle");
 postEvent("finish",{game:S.def.id,mode:S.mode,score:score,correctFirst:S.correctFirst,correctSecond:S.correctSecond,wrong:S.wrong});
 scormFinish(score,1800);
}
function drawCert(formal){const c=$("#cert"),x=c.getContext("2d"),W2=1000,H2=700;
 const gr=x.createLinearGradient(0,0,W2,H2);
 if(formal){gr.addColorStop(0,"#1a1405");gr.addColorStop(.5,"#2b2108");gr.addColorStop(1,"#120e04")}
 else{gr.addColorStop(0,"#0b0d2e");gr.addColorStop(.55,S.def.grad[0]);gr.addColorStop(1,S.def.grad[1])}
 x.fillStyle=gr;x.fillRect(0,0,W2,H2);
 x.strokeStyle=formal?"#fbbf24":"rgba(255,255,255,.65)";x.lineWidth=formal?8:4;x.strokeRect(28,28,W2-56,H2-56);
 x.strokeStyle=formal?"rgba(251,191,36,.5)":"rgba(255,255,255,.3)";x.lineWidth=2;x.strokeRect(48,48,W2-96,H2-96);
 x.textAlign="center";x.fillStyle=formal?"#fde68a":"#fff";
 x.font="900 34px 'Segoe UI',Tahoma,sans-serif";x.fillText(formal?"شهادة إنجاز":"⚡ ألعاب برق للمراهقين",W2/2,112);
 x.font="700 22px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=formal?"#d6c48a":"rgba(255,255,255,.85)";
 x.fillText(formal?"تُمنح هذه الشهادة تقديرًا للأداء المتميز في":"بطاقة نتيجة",W2/2,158);
 const a=AVATARS[avatarIdx];x.beginPath();x.arc(W2/2,238,52,0,7);x.fillStyle=a[1];x.fill();x.lineWidth=4;x.strokeStyle="#fff";x.stroke();
 x.fillStyle="#fff";x.font="900 52px 'Segoe UI',Tahoma,sans-serif";x.fillText(a[0],W2/2,256);
 x.font="950 54px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=formal?"#fff7d6":"#fff";
 x.fillText(S.mode==="team"?S.finalTitle.replace("🏆 ",""):S.name,W2/2,352);
 x.font="800 27px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=formal?"#fde68a":"rgba(255,255,255,.92)";
 x.fillText(S.def.title,W2/2,402);
 x.font="950 92px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=formal?"#fbbf24":"#a3e635";
 x.fillText(String(S.finalScore),W2/2,512);
 x.font="700 22px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=formal?"#d6c48a":"rgba(255,255,255,.9)";
 const detail=S.mode==="free"?("لعب حر • المستوى "+S.g.level)
  :("بوابات صحيحة: "+(S.correctFirst+S.correctSecond)+" من 6 • أطول سلسلة: "+S.bestStreak);
 x.fillText(detail,W2/2,566);
 x.font="600 19px 'Segoe UI',Tahoma,sans-serif";x.fillText(todayStr()+"  •  برق — العب بذكاء، اكسب بمهارتك",W2/2,626);
}
function downloadCanvas(formal,name){drawCert(formal);$("#cert").toBlob(b=>downloadBlob(b,name),"image/png");setTimeout(()=>drawCert(false),300)}
$("#dlCard").onclick=()=>downloadCanvas(false,"barq-result.png");
$("#dlCert").onclick=()=>downloadCanvas(true,"barq-certificate.png");
$("#againBtn").onclick=()=>startGame(S.def.id,{mode:S.mode});
$("#homeBtn").onclick=()=>{showView("home");renderHome()};
function downloadBlob(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}