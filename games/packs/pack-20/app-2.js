"use strict";
/* ================= محرك اللعب ================= */
var W=960,H=540,SEG_SECONDS=12,TOTAL_GATES=6;
var cv=document.getElementById("cv"),ctx=cv.getContext("2d");
var keys={},S=null,rafId=null,lastTs=0;
function $(id){return document.getElementById(id)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function rnd(a,b){return a+Math.random()*(b-a)}
function pickArr(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2600)}
function fmtTime(s){s=Math.round(s);return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2)}

function newState(game,name,level){
  var pool=questions.filter(function(q){return q.level===level});
  var rest=shuffle(questions.filter(function(q){return q.level!==level}));
  var chosen=shuffle(pool).concat(rest);
  var qs=[];for(var i=0;i<TOTAL_GATES;i++)qs.push(chosen[i%chosen.length]);
  return{
    game:game,name:name,level:level,qs:qs,
    score:0,correct:0,wrong:0,gate:0,gateResults:[],
    energy:3,segT:0,elapsed:0,playing:true,paused:false,questionOpen:false,finished:false,scormSent:false,
    boost:0,slow:0,invuln:0,shake:0,scroll:0,spawnT:0,fireT:0,actionCd:0,
    px:160,py:360,pvx:0,pvy:0,lane:1,onGround:true,jumps:0,
    obstacles:[],pickups:[],enemies:[],bullets:[],ebullets:[],particles:[],floaters:[],
    /* خصم القتال */
    ex:760,ey:400,ehp:3,emax:3,eAtkT:1.2,eHitFlash:0,wave:1,
    /* الكرة */
    ball:{x:230,y:360,vx:0,vy:0,state:"dribble"},goalieY:360,goalieDir:1,
    power:0,powerDir:1,hoopFlash:0,
    tball:{x:480,y:270,vx:330,vy:140},oppY:270,tennisScore:[0,0],
    /* التأرجح */
    anchorX:300,angle:-0.7,angVel:0,swingMode:"swing",heroVx:0,heroVy:0,
    dinoX:-140
  };
}
var LANES_Y=[275,365,455];
function startGame(game){
  var name=$("studentName").value.trim();
  if(!name){toast("✏️ اكتب اسمك أولًا يا بطل!");$("studentName").focus();return}
  if(!questions.length){toast("لا توجد أسئلة في البنك! أضف أسئلة من وضع المعلم.");return}
  try{localStorage.setItem(LS_N,name)}catch(e){}
  S=newState(game,name,$("difficulty").value);
  showScreen("gameScreen");
  $("hudGame").textContent=game.emo+" "+game.name;
  $("hudName").textContent="👤 "+name;
  $("ctrlHint").textContent=controlHint(game);
  $("btnAction").innerHTML="⚡<br>"+actionLabel(game);
  updateHud();drawDots();
  lastTs=performance.now();
  cancelAnimationFrame(rafId);rafId=requestAnimationFrame(loop);
  toast("🎮 "+game.name+" — بالتوفيق يا "+name+"!");
}
function controlHint(g){
  var m={
    lanes:"⬆️⬇️ للتنقل بين المسارات، ⬅️➡️ للتقدم والتراجع. اجمع "+g.pick+" وتفادَ العوائق!",
    shooter:"الأسهم للتحرك في كل الاتجاهات، وزر الحركة (مسافة) لإطلاق نار أقوى. دمّر الأعداء واجمع "+g.pick,
    runner:"مسافة أو ⬆️ للقفز"+(g.id==="ninja"?" (اضغط مرتين لقفزة مزدوجة!)":"")+"، واجمع "+g.pick+" وتفادَ العوائق.",
    swing:"تتأرجح تلقائيًا! اضغط مسافة/حركة للإفلات والطيران، واضغط مرة أخرى للإمساك بخيط جديد. اجمع النجوم ⭐",
    duel:g.ranged?"⬅️➡️ للتحرك، ⬆️/مسافة للقفز والإطلاق. أصِب خصمك حتى تنفد طاقته!":"⬅️➡️ للاقتراب، مسافة للضرب، ⬆️ للقفز وتفادي الضربات!",
    football:"⬆️⬇️ للمراوغة بين المدافعين، ومسافة للتسديد في المرمى متجاوزًا الحارس! ⚽",
    basketball:"⬅️➡️ للتحرك، وراقب مقياس القوة: اضغط مسافة عندما يكون في المنطقة الخضراء للتصويب! 🏀",
    tennis:"⬆️⬇️ لتحريك مضربك وردّ الكرة، ومسافة لضربة قوية سريعة! 🎾",
    pirate:"⬆️⬇️ للإبحار بين المسارات، ومسافة لإطلاق المدفع على الصخور. اجمع الكنوز 💰"
  };
  return m[g.engine]||"";
}
function actionLabel(g){
  return{lanes:"سرعة",shooter:"إطلاق",runner:"اقفز",swing:"أفلت/أمسك",duel:g.ranged?"أطلق":"اضرب",football:"سدّد",basketball:"صوّب",tennis:"ضربة قوية",pirate:"مدفع"}[g.engine]||"حركة";
}
function showScreen(id){
  ["home","singleScreen","gameScreen","finishScreen","resultsScreen","teacherScreen"].forEach(function(s){
    $(s).classList.toggle("hidden",s!==id);
  });
  window.scrollTo(0,0);
}
function updateHud(){
  if(!S)return;
  $("hudScore").textContent="⭐ "+S.score;
  $("hudEnergy").textContent="❤️".repeat(Math.max(0,S.energy))||"💔";
  $("hudGate").textContent="بوابة "+Math.min(S.gate+1,TOTAL_GATES)+" من "+TOTAL_GATES;
  $("segFill").style.width=clamp(S.segT/SEG_SECONDS*100,0,100)+"%";
}
function drawDots(){
  var d=$("gateDots");d.innerHTML="";
  for(var i=0;i<TOTAL_GATES;i++){
    var s=document.createElement("span");s.textContent=i+1;
    if(S.gateResults[i]===true){s.className="done";s.textContent="✓"}
    else if(S.gateResults[i]===false){s.className="miss";s.textContent="✗"}
    else if(i===S.gate)s.className="now";
    d.appendChild(s);
  }
}
function addScore(n,x,y,label){
  S.score=Math.max(0,S.score+n);
  if(x!==undefined)S.floaters.push({x:x,y:y,txt:(n>0?"+":"")+n+(label?" "+label:""),t:0,color:n>=0?"#facc15":"#f87171"});
  updateHud();
}
function burst(x,y,color,n){
  for(var i=0;i<(n||14);i++)S.particles.push({x:x,y:y,vx:rnd(-190,190),vy:rnd(-230,60),t:0,life:rnd(.4,.9),color:color,r:rnd(3,7)});
}
function hurtPlayer(why){
  if(S.invuln>0||S.boost>0)return;
  S.energy--;S.invuln=1.6;S.shake=0.45;burst(S.px,S.py,"#f87171",16);
  addScore(-20,S.px,S.py-60,"💥");
  if(S.energy<=0){S.energy=3;addScore(-50,S.px,S.py-95,"نفدت الطاقة!");toast("💔 نفدت طاقتك! عادت من جديد وخصم 50 نقطة")}
  updateHud();
}
function speedFactor(){return S.boost>0?1.65:(S.slow>0?0.5:1)}

function loop(ts){
  if(!S||!S.playing)return;
  var dt=Math.min(0.05,(ts-lastTs)/1000);lastTs=ts;
  if(!S.paused&&!S.questionOpen&&!S.finished){
    update(dt);
  }
  draw();
  rafId=requestAnimationFrame(loop);
}
function update(dt){
  S.elapsed+=dt;S.segT+=dt;
  S.boost=Math.max(0,S.boost-dt);S.slow=Math.max(0,S.slow-dt);
  S.invuln=Math.max(0,S.invuln-dt);S.shake=Math.max(0,S.shake-dt);
  S.actionCd=Math.max(0,S.actionCd-dt);
  S.scroll+=dt*260*speedFactor();
  var eng=S.game.engine;
  if(eng==="lanes"||eng==="pirates")updateLanes(dt);
  else if(eng==="shooter")updateShooter(dt);
  else if(eng==="runner")updateRunner(dt);
  else if(eng==="swing")updateSwing(dt);
  else if(eng==="duel")updateDuel(dt);
  else if(eng==="football")updateFootball(dt);
  else if(eng==="basketball")updateBasket(dt);
  else if(eng==="tennis")updateTennis(dt);
  /* جسيمات ونصوص عائمة */
  S.particles=S.particles.filter(function(p){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;return p.t<p.life});
  S.floaters=S.floaters.filter(function(f){f.t+=dt;f.y-=46*dt;return f.t<1.15});
  updateHud();
  if(S.segT>=SEG_SECONDS)openQuestion();
}
function moveKeys(){
  return{x:(keys.right?1:0)-(keys.left?1:0),y:(keys.down?1:0)-(keys.up?1:0)};
}
function spawnCommon(dt,obstEvery,pickEvery){
  S.spawnT-=dt;
  if(S.spawnT<=0){
    S.spawnT=obstEvery*rnd(0.75,1.3);
    var lane=Math.floor(rnd(0,3));
    S.obstacles.push({x:W+60,y:LANES_Y[lane],lane:lane,emo:pickArr(S.game.obst),r:34});
    if(Math.random()<0.75){
      var pl=Math.floor(rnd(0,3));
      S.pickups.push({x:W+rnd(140,420),y:LANES_Y[pl],emo:S.game.pick,r:26});
    }
  }
}
function updateLanes(dt){
  var m=moveKeys();
  if(keys.up&&!S._upHeld){S.lane=clamp(S.lane-1,0,2);S._upHeld=true}
  if(!keys.up)S._upHeld=false;
  if(keys.down&&!S._downHeld){S.lane=clamp(S.lane+1,0,2);S._downHeld=true}
  if(!keys.down)S._downHeld=false;
  S.px=clamp(S.px+m.x*330*dt*(S.slow>0?0.55:1),80,520);
  S.py+=(LANES_Y[S.lane]-S.py)*Math.min(1,dt*9);
  if(keys.action&&S.actionCd<=0){S.boost=Math.max(S.boost,0.7);S.actionCd=2.2;burst(S.px-40,S.py,"#facc15",10)}
  spawnCommon(dt,1.15);
  var sp=340*speedFactor();
  S.obstacles.forEach(function(o){o.x-=sp*dt});
  S.pickups.forEach(function(o){o.x-=sp*dt});
  collideLaneEntities();
  S.obstacles=S.obstacles.filter(function(o){return o.x>-80});
  S.pickups=S.pickups.filter(function(o){return o.x>-80});
}
function collideLaneEntities(){
  S.obstacles=S.obstacles.filter(function(o){
    if(Math.abs(o.x-S.px)<58&&Math.abs(o.y-S.py)<46){hurtPlayer();return false}
    return true;
  });
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<60&&Math.abs(o.y-S.py)<52){addScore(10,o.x,o.y-34);burst(o.x,o.y,"#facc15",10);return false}
    return true;
  });
}
function updateShooter(dt){
  var m=moveKeys(),sp=360*(S.slow>0?0.55:1)*(S.boost>0?1.25:1);
  S.px=clamp(S.px+m.x*sp*dt,60,620);S.py=clamp(S.py+m.y*sp*dt,70,470);
  S.fireT-=dt;
  if(S.fireT<=0){S.fireT=keys.action?0.16:0.38;S.bullets.push({x:S.px+44,y:S.py,vx:640,vy:0,emo:"🔥"})}
  S.spawnT-=dt;
  if(S.spawnT<=0){
    S.spawnT=rnd(0.8,1.35);
    S.enemies.push({x:W+60,y:rnd(80,460),vx:-rnd(150,240)*speedFactor(),emo:pickArr(S.game.obst),hp:1,ph:rnd(0,6)});
    if(Math.random()<0.5)S.pickups.push({x:W+80,y:rnd(90,450),emo:S.game.pick,r:26});
  }
  S.bullets.forEach(function(b){b.x+=b.vx*dt});
  S.enemies.forEach(function(e){e.x+=e.vx*dt;e.y+=Math.sin(S.elapsed*3+e.ph)*36*dt});
  S.pickups.forEach(function(o){o.x-=190*dt});
  S.bullets=S.bullets.filter(function(b){
    var hit=false;
    S.enemies.forEach(function(e){if(!hit&&Math.abs(e.x-b.x)<46&&Math.abs(e.y-b.y)<42){hit=true;e.hp--}});
    return !hit&&b.x<W+40;
  });
  S.enemies=S.enemies.filter(function(e){
    if(e.hp<=0){addScore(20,e.x,e.y-40);burst(e.x,e.y,"#fb923c",18);return false}
    if(Math.abs(e.x-S.px)<62&&Math.abs(e.y-S.py)<52){hurtPlayer();return false}
    return e.x>-80;
  });
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<60&&Math.abs(o.y-S.py)<56){addScore(15,o.x,o.y-34);burst(o.x,o.y,"#facc15",10);return false}
    return o.x>-80;
  });
}
function updateRunner(dt){
  var groundY=452;
  if((keys.action||keys.up)&&S.actionCd<=0){
    var maxJ=S.game.id==="ninja"?2:1;
    if(S.jumps<maxJ){S.pvy=S.jumps===0?-820:-700;S.jumps++;S.onGround=false;S.actionCd=0.22;burst(S.px,groundY+34,"#e2e8f0",6)}
  }
  S.pvy+=2100*dt;S.py+=S.pvy*dt;
  if(S.py>=groundY){S.py=groundY;S.pvy=0;S.onGround=true;S.jumps=0}
  S.px=clamp(S.px+moveKeys().x*240*dt,90,460);
  if(S.game.id==="dinosaur")S.dinoX=clamp(S.dinoX+(S.slow>0?26:-9)*dt,-170,10);
  spawnCommon(dt,1.25);
  var sp=360*speedFactor();
  S.obstacles.forEach(function(o){o.x-=sp*dt;o.y=groundY+8});
  S.pickups.forEach(function(o){o.x-=sp*dt;if(!o.arcY)o.arcY=rnd(240,390);o.y=o.arcY});
  S.obstacles=S.obstacles.filter(function(o){
    if(Math.abs(o.x-S.px)<50&&Math.abs(o.y-S.py)<58){hurtPlayer();if(S.game.id==="dinosaur")S.dinoX=Math.min(10,S.dinoX+46);return false}
    return o.x>-80;
  });
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<58&&Math.abs(o.y-S.py)<62){addScore(10,o.x,o.y-34);burst(o.x,o.y,"#facc15",10);return false}
    return o.x>-80;
  });
}
function updateSwing(dt){
  var L=270;
  if(S.swingMode==="swing"){
    var acc=-(1400/L)*Math.sin(S.angle)*(S.slow>0?0.6:1);
    S.angVel+=acc*dt;S.angVel*=0.999;S.angle+=S.angVel*dt;
    S.px=S.anchorX+Math.sin(S.angle)*L;
    S.py=40+Math.cos(S.angle)*L;
    if(keys.action&&S.actionCd<=0){
      S.swingMode="fly";S.actionCd=0.35;
      var v=S.angVel*L*(S.boost>0?1.35:1);
      S.heroVx=Math.cos(S.angle)*v+190;S.heroVy=-Math.sin(S.angle)*v-260;
      burst(S.px,S.py,"#f9a8d4",10);
    }
  }else{
    S.heroVy+=1500*dt;S.px+=S.heroVx*dt;S.py+=S.heroVy*dt;
    if(keys.action&&S.actionCd<=0){
      S.swingMode="swing";S.actionCd=0.35;
      S.anchorX=clamp(S.px+150,220,760);
      S.angle=Math.asin(clamp((S.px-S.anchorX)/L,-0.95,0.95));
      S.angVel=clamp(S.heroVx/L,0.4,2.4);
    }
    if(S.py>470){S.py=470;S.heroVy=-520;hurtPlayer()}
    if(S.px>W-70){S.px=W-70;S.heroVx*=-0.4}
    if(S.px<70){S.px=70;S.heroVx=Math.abs(S.heroVx)*0.6}
  }
  S.spawnT-=dt;
  if(S.spawnT<=0){
    S.spawnT=rnd(1.0,1.7);
    S.pickups.push({x:W+50,y:rnd(130,400),emo:"⭐",r:26});
    if(Math.random()<0.55)S.enemies.push({x:W+70,y:rnd(110,330),vx:-rnd(170,250),emo:"🦅",hp:1,ph:rnd(0,6)});
  }
  S.pickups.forEach(function(o){o.x-=230*speedFactor()*dt});
  S.enemies.forEach(function(e){e.x+=e.vx*dt;e.y+=Math.sin(S.elapsed*4+e.ph)*40*dt});
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<58&&Math.abs(o.y-S.py)<58){addScore(15,o.x,o.y-34);burst(o.x,o.y,"#facc15",12);return false}
    return o.x>-70;
  });
  S.enemies=S.enemies.filter(function(e){
    if(Math.abs(e.x-S.px)<54&&Math.abs(e.y-S.py)<50){hurtPlayer();return false}
    return e.x>-70;
  });
}
function updateDuel(dt){
  var groundY=432;
  var m=moveKeys();
  S.px=clamp(S.px+m.x*340*dt*(S.slow>0?0.55:1),80,760);
  if(keys.up&&S.onGround){S.pvy=-800;S.onGround=false}
  S.pvy+=2100*dt;S.py+=S.pvy*dt;
  if(S.py>=groundY){S.py=groundY;S.pvy=0;S.onGround=true}
  var fly=S.game.flyingEnemy;
  var targetX=S.px+230;
  S.ex+=(targetX-S.ex)*Math.min(1,dt*(fly?0.8:0.55));
  S.ey=fly?250+Math.sin(S.elapsed*2.2)*70:groundY;
  S.eHitFlash=Math.max(0,S.eHitFlash-dt);
  /* هجوم اللاعب */
  if(keys.action&&S.actionCd<=0){
    S.actionCd=S.game.ranged?0.34:0.42;
    if(S.game.ranged){
      S.bullets.push({x:S.px+46,y:S.py-14,vx:620,vy:(S.ey-S.py)*0.55,emo:S.game.id==="wizard-dragon"?"🔥":"⚡"});
    }else{
      burst(S.px+62,S.py-16,"#facc15",8);
      if(Math.abs(S.ex-S.px)<165&&Math.abs(S.ey-S.py)<110)damageEnemy(S.boost>0?2:1);
      else S.floaters.push({x:S.px+80,y:S.py-70,txt:"اقترب أكثر!",t:0,color:"#fff"});
    }
  }
  S.bullets.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt});
  S.bullets=S.bullets.filter(function(b){
    if(Math.abs(b.x-S.ex)<58&&Math.abs(b.y-S.ey)<64){damageEnemy(S.boost>0?2:1);return false}
    return b.x<W+40;
  });
  /* هجوم الخصم */
  S.eAtkT-=dt;
  if(S.eAtkT<=0){
    S.eAtkT=rnd(1.5,2.4)/(S.slow>0?1.4:1);
    if(fly||S.game.ranged){
      S.ebullets.push({x:S.ex-50,y:S.ey,vx:-380,vy:(S.py-S.ey)*0.5,emo:fly?"🔥":"🔩"});
    }else if(Math.abs(S.ex-S.px)<170){
      burst(S.ex-62,S.ey-16,"#f87171",10);
      if(S.onGround)hurtPlayer();else{S.floaters.push({x:S.px,y:S.py-80,txt:"تفاديتها! 👏",t:0,color:"#4ade80"});addScore(5)}
    }
  }
  S.ebullets.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt});
  S.ebullets=S.ebullets.filter(function(b){
    if(Math.abs(b.x-S.px)<48&&Math.abs(b.y-S.py)<58){hurtPlayer();return false}
    return b.x>-40;
  });
  S.spawnT-=dt;
  if(S.spawnT<=0){S.spawnT=rnd(3.5,5.5);S.pickups.push({x:rnd(160,760),y:groundY-6,emo:S.game.pick,r:26})}
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<56&&Math.abs(o.y-S.py)<66){addScore(15,o.x,o.y-40);burst(o.x,o.y,"#facc15",10);return false}
    return true;
  });
}
function damageEnemy(dmg){
  S.ehp-=dmg;S.eHitFlash=0.25;burst(S.ex,S.ey,"#fb923c",16);
  addScore(20,S.ex,S.ey-80,"💥");
  if(S.ehp<=0){
    addScore(60,S.ex,S.ey-120,"هزمت الخصم!");
    burst(S.ex,S.ey,"#facc15",34);
    S.wave++;S.emax=3+Math.min(4,S.wave);S.ehp=S.emax;S.ex=W-90;
    toast("🏆 هزمت الخصم! جاء خصم أقوى (موجة "+S.wave+")");
  }
}
function updateFootball(dt){
  if(keys.up&&!S._upHeld){S.lane=clamp(S.lane-1,0,2);S._upHeld=true}
  if(!keys.up)S._upHeld=false;
  if(keys.down&&!S._downHeld){S.lane=clamp(S.lane+1,0,2);S._downHeld=true}
  if(!keys.down)S._downHeld=false;
  S.px=clamp(S.px+moveKeys().x*300*dt,90,640);
  S.py+=(LANES_Y[S.lane]-S.py)*Math.min(1,dt*9);
  S.goalieY+=S.goalieDir*230*dt;
  if(S.goalieY>455){S.goalieY=455;S.goalieDir=-1}
  if(S.goalieY<275){S.goalieY=275;S.goalieDir=1}
  var b=S.ball;
  if(b.state==="dribble"){
    b.x=S.px+52;b.y=S.py+26;
    if(keys.action&&S.actionCd<=0){
      b.state="shot";b.vx=760;b.vy=(S.py-b.y)*1.2;S.actionCd=0.5;
      burst(b.x,b.y,"#fff",8);
    }
  }else{
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x>=872){
      if(Math.abs(b.y-S.goalieY)>62&&b.y>225&&b.y<505){
        addScore(50,860,220,"⚽ هدف!");burst(880,b.y,"#4ade80",30);toast("⚽⚽ هدف رائع!");
      }else{
        addScore(5,860,220,"تصدى الحارس! 🧤");burst(880,b.y,"#f87171",14);
      }
      b.state="dribble";
    }
  }
  S.spawnT-=dt;
  if(S.spawnT<=0){
    S.spawnT=rnd(1.1,1.7);
    var lane=Math.floor(rnd(0,3));
    S.obstacles.push({x:W+50,y:LANES_Y[lane],lane:lane,emo:"🧍",r:34});
    if(Math.random()<0.6)S.pickups.push({x:W+rnd(160,420),y:LANES_Y[Math.floor(rnd(0,3))],emo:"⭐",r:26});
  }
  var sp=300*speedFactor();
  S.obstacles.forEach(function(o){o.x-=sp*dt});
  S.pickups.forEach(function(o){o.x-=sp*dt});
  collideLaneEntities();
  S.obstacles=S.obstacles.filter(function(o){return o.x>-70});
  S.pickups=S.pickups.filter(function(o){return o.x>-70});
}
function updateBasket(dt){
  S.py=440;
  S.px=clamp(S.px+moveKeys().x*360*dt*(S.slow>0?0.55:1),90,620);
  S.power+=S.powerDir*dt*1.15;
  if(S.power>1){S.power=1;S.powerDir=-1}
  if(S.power<0){S.power=0;S.powerDir=1}
  var b=S.ball;
  if(b.state==="dribble"){
    b.x=S.px+40;b.y=452+Math.abs(Math.sin(S.elapsed*7))* -26+26;
    if(keys.action&&S.actionCd<=0){
      b.state="shot";S.actionCd=0.6;
      var good=S.power>0.55&&S.power<0.82;
      var tx=good?852:852+(S.power-0.68)*420;
      var T=0.95;
      b.vx=(tx-b.x)/T;b.vy=(196-b.y-0.5*980*T*T)/T;
      b.good=good;
    }
  }else{
    b.vy+=980*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.vy>0&&Math.abs(b.x-852)<30&&Math.abs(b.y-205)<26&&!b.scored){
      b.scored=true;addScore(50,852,150,"🏀 سلة!");burst(852,205,"#4ade80",26);toast("🏀 سلة رائعة!");
    }
    if(b.y>500){b.state="dribble";b.scored=false}
  }
  S.spawnT-=dt;
  if(S.spawnT<=0){S.spawnT=rnd(3,5);S.pickups.push({x:rnd(140,640),y:452,emo:"⭐",r:26})}
  S.pickups=S.pickups.filter(function(o){
    if(Math.abs(o.x-S.px)<56){addScore(10,o.x,o.y-46);burst(o.x,o.y,"#facc15",10);return false}
    return true;
  });
}
function updateTennis(dt){
  S.px=110;
  S.py=clamp(S.py+moveKeys().y*430*dt*(S.slow>0?0.6:1),90,470);
  var b=S.tball;
  b.x+=b.vx*dt*(S.boost>0?1.15:1);b.y+=b.vy*dt;
  if(b.y<70){b.y=70;b.vy=Math.abs(b.vy)}
  if(b.y>490){b.y=490;b.vy=-Math.abs(b.vy)}
  /* مضرب اللاعب */
  if(b.vx<0&&b.x<150&&b.x>96&&Math.abs(b.y-S.py)<74){
    var smash=keys.action;
    b.vx=smash?640:430;b.vy=clamp((b.y-S.py)*6,-380,380);
    addScore(smash?10:5,b.x,b.y-40,smash?"💥 قوية!":"");
    burst(b.x,b.y,"#facc15",8);
  }
  /* الخصم */
  var diff=S.slow>0?300:215;
  S.oppY+=clamp(b.y-S.oppY,-diff*dt,diff*dt);
  S.oppY=clamp(S.oppY,90,470);
  if(b.vx>0&&b.x>810&&b.x<864&&Math.abs(b.y-S.oppY)<70){
    b.vx=-430;b.vy=clamp((b.y-S.oppY)*6+rnd(-60,60),-380,380);
  }
  if(b.x>W+30){
    S.tennisScore[0]++;addScore(50,700,120,"🎾 نقطة لك!");burst(880,b.y,"#4ade80",24);
    b.x=480;b.y=270;b.vx=-360;b.vy=rnd(-160,160);
  }
  if(b.x<-30){
    S.tennisScore[1]++;hurtPlayer();
    b.x=480;b.y=270;b.vx=360;b.vy=rnd(-160,160);
  }
}