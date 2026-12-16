/* ================= STATE & STORAGE ================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), R=(a,b)=>a+Math.random()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1));
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);
const LS_KEY="barqTeens.v1"; let memStore=null;
function loadStore(){try{const s=localStorage.getItem(LS_KEY);if(s)return JSON.parse(s)}catch(e){}return memStore||{}}
function saveStore(){try{localStorage.setItem(LS_KEY,JSON.stringify(store))}catch(e){memStore=store}}
let store=Object.assign({bank:null,records:[],badges:[],played:[],stats:{games:0,best:0,correct:0,total:0},tourney:{a:0,b:0,aw:"",bw:""},dailyDone:"",name:"",avatar:0,sound:true},loadStore());
function validQuestion(q){return Array.isArray(q)&&typeof q[1]==="string"&&!!q[1].trim()&&Array.isArray(q[2])&&q[2].length===4&&q[2].every(o=>typeof o==="string"&&!!o.trim())&&Number.isInteger(q[3])&&q[3]>=0&&q[3]<=3}
function normQuestion(q){return[String(q[0]||"معلومات عامة"),q[1],q[2].slice(),q[3],String(q[4]||"فكّر في الفكرة الأساسية للدرس."),String(q[5]||"")]}
/* Repair any malformed saved state instead of letting it break rendering or a question gate. */
if(!Array.isArray(store.records))store.records=[];store.records=store.records.filter(r=>r&&typeof r==="object");
if(!Array.isArray(store.badges))store.badges=[];store.badges=store.badges.filter(x=>typeof x==="string");
if(!Array.isArray(store.played))store.played=[];store.played=store.played.filter(x=>typeof x==="string");
if(!store.stats||typeof store.stats!=="object")store.stats={games:0,best:0,correct:0,total:0};
["games","best","correct","total"].forEach(k=>store.stats[k]=Number.isFinite(+store.stats[k])?+store.stats[k]:0);
if(!store.tourney||typeof store.tourney!=="object")store.tourney={a:0,b:0,aw:"",bw:""};
store.tourney.a=Number.isFinite(+store.tourney.a)?+store.tourney.a:0;store.tourney.b=Number.isFinite(+store.tourney.b)?+store.tourney.b:0;
store.tourney.aw=typeof store.tourney.aw==="string"?store.tourney.aw:"";store.tourney.bw=typeof store.tourney.bw==="string"?store.tourney.bw:"";
store.avatar=clamp(parseInt(store.avatar)||0,0,AVATARS.length-1);
store.sound=store.sound!==false;store.name=typeof store.name==="string"?store.name:"";store.dailyDone=typeof store.dailyDone==="string"?store.dailyDone:"";
if(Array.isArray(store.bank))store.bank=store.bank.filter(validQuestion).map(normQuestion);
if(!Array.isArray(store.bank)||!store.bank.length)store.bank=JSON.parse(JSON.stringify(DEFAULT_BANK));
let mode="solo", avatarIdx=store.avatar||0, filter="all";
let S=null; /* session */
const cv=$("#cv"), C=cv.getContext("2d"), W=960,H=540;
const keys=new Set(); let keyQueue=[]; const pointer={x:W/2,y:H/2,down:false};
let audioCtx=null;
function beep(f,d,type){if(!store.sound)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.12,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+(d||.15));o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+(d||.15))}catch(e){}}
function toast(msg,ms){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,ms||3200)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function postEvent(event,data){try{parent.postMessage(Object.assign({type:"barq-teens",event:event},data||{}),"*")}catch(e){}}
/* SCORM 1.2 (best effort) */
let scormAPI=null;
function findSCORM(w){let n=0;while(w&&n<8){try{if(w.API)return w.API;w=w.parent===w?null:w.parent}catch(e){return null}n++}return null}
try{scormAPI=findSCORM(window);if(scormAPI){scormAPI.LMSInitialize("");scormAPI.LMSSetValue("cmi.core.lesson_status","incomplete");scormAPI.LMSCommit("")}}catch(e){}
function scormFinish(score,max){if(!scormAPI)return;try{scormAPI.LMSSetValue("cmi.core.score.raw",String(Math.round(score)));scormAPI.LMSSetValue("cmi.core.score.max",String(max));scormAPI.LMSSetValue("cmi.core.score.min","0");scormAPI.LMSSetValue("cmi.core.lesson_status",score>=max*.5?"passed":"completed");scormAPI.LMSCommit("");scormAPI.LMSFinish("")}catch(e){}}

/* ================= CANVAS HELPERS ================= */
function rr(x,y,w,h,r){C.beginPath();C.moveTo(x+r,y);C.arcTo(x+w,y,x+w,y+h,r);C.arcTo(x+w,y+h,x,y+h,r);C.arcTo(x,y+h,x,y,r);C.arcTo(x,y,x+w,y,r);C.closePath()}
function circ(x,y,r,fill){C.beginPath();C.arc(x,y,r,0,7);if(fill){C.fillStyle=fill;C.fill()}}
function txt(s,x,y,size,color,align,weight){C.fillStyle=color||"#fff";C.font=(weight||800)+" "+(size||20)+"px 'Segoe UI',Tahoma,sans-serif";C.textAlign=align||"center";C.textBaseline="middle";C.fillText(s,x,y)}
function bgScene(g){const gr=C.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#0a0c26");gr.addColorStop(.6,"#0d1030");gr.addColorStop(1,"#05060f");C.fillStyle=gr;C.fillRect(0,0,W,H);
 C.strokeStyle="rgba(120,140,255,.10)";C.lineWidth=1;for(let x=0;x<W;x+=48){C.beginPath();C.moveTo(x,0);C.lineTo(x,H);C.stroke()}for(let y=0;y<H;y+=48){C.beginPath();C.moveTo(0,y);C.lineTo(W,y);C.stroke()}
 const glow=C.createRadialGradient(W/2,H*.35,60,W/2,H*.35,560);glow.addColorStop(0,hexA(g.def.grad[1],.28));glow.addColorStop(1,"transparent");C.fillStyle=glow;C.fillRect(0,0,W,H)}
function hexA(hex,a){const n=parseInt(hex.slice(1),16);return "rgba("+((n>>16)&255)+","+((n>>8)&255)+","+(n&255)+","+a+")"}
function drawAvatar(x,y,r){const a=AVATARS[avatarIdx];circ(x,y,r,a[1]);C.lineWidth=3;C.strokeStyle="#fff";C.beginPath();C.arc(x,y,r,0,7);C.stroke();txt(a[0],x,y+1,r*1.05,"#fff")}
function burst(g,x,y,color,n){for(let i=0;i<(n||14);i++)g.parts.push({x:x,y:y,vx:R(-190,190),vy:R(-220,60),t:R(.35,.8),c:color,r:R(2,5)})}
function floatTxt(g,x,y,s,color){g.floats.push({x:x,y:y,s:s,c:color||"#a3e635",t:1.1})}
function addPlay(g,pts,x,y){const v=Math.round(pts*(g.double>0?2:1));g.playScore+=v;if(x!=null)floatTxt(g,x,y,"+"+v,g.double>0?"#fbbf24":"#a3e635");return v}
function addProgress(g,n){if(!S||S.finished)return;g.progress+=n;
 if(S.mode==="free"){if(g.progress>=g.need){g.progress=0;g.level++;g.need=Math.ceil(g.need*1.15);toast("مستوى جديد! السرعة والتحدي يزدادان");beep(880,.2,"triangle");burst(g,W/2,180,"#fbbf24",26)}}
 else if(g.progress>=g.need&&!S.gateOpen)g.gatePending=true;
 updateHUD()}
function hurt(g,n,x,y){if(g.invuln>0||S.finished)return;if(g.shield){g.shield=false;g.invuln=1.2;floatTxt(g,x||W/2,(y||200)-30,"الدرع حماك!","#22d3ee");beep(520,.15,"triangle");updateHUD();return}
 g.energy=clamp(g.energy-n,0,100);g.invuln=1;g.shake=.35;burst(g,x||W/2,y||H/2,"#fb7185",16);beep(150,.22,"sawtooth");updateHUD();
 if(g.energy<=0){if(S.mode==="free"){g.energy=60;toast("استعدت طاقتك — تابع اللعب الحر")}else finishSession("نفدت الطاقة")}}
function baseSession(def){return{def:def,t:0,level:1,progress:0,need:5,playScore:0,energy:100,shield:false,double:0,slow:0,invuln:0,shake:0,parts:[],floats:[],ents:[],p:{x:W/2,y:H/2,vx:0,vy:0},gatePending:false,eventT:R(15,22),msg:"",msgT:0,data:{}}}
function speedMul(g){return (1+(g.level-1)*.14)*(g.slow>0?.55:1)}

/* ================= MECHANICS ================= */
const MECH={};
/* 1 esports */
MECH["esports-arena"]={need:5,pad:[["up","▲"],["down","▼"],["left","◀"],["right","▶"],["space","اندفاع"]],
init(g){g.p={x:W/2,y:H/2,vx:0,vy:0,dashCd:0};g.data.bots=[];for(let i=0;i<3;i++)g.data.bots.push({x:R(80,W-80),y:R(70,150),s:R(72,96)});g.data.cores=[];for(let i=0;i<3;i++)spawnCore(g)},
update(g,dt){const p=g.p,sp=310;let dx=(keys.has("right")?1:0)-(keys.has("left")?1:0),dy=(keys.has("down")?1:0)-(keys.has("up")?1:0);const m=Math.hypot(dx,dy)||1;
 p.dashCd-=dt;let mul=1;if(keyQueue.includes("space")&&p.dashCd<=0&&(dx||dy)){mul=3.1;p.dashCd=1.6;burst(g,p.x,p.y,"#22d3ee",12);beep(700,.12,"triangle")}
 p.x=clamp(p.x+dx/m*sp*mul*dt,36,W-36);p.y=clamp(p.y+dy/m*sp*mul*dt,46,H-36);
 g.data.cores.forEach(c=>{c.t+=dt;if(dist(p.x,p.y,c.x,c.y)<40){c.dead=true;addPlay(g,30,c.x,c.y-24);beep(990,.12);burst(g,c.x,c.y,"#a3e635",14);addProgress(g,1)}});
 g.data.cores=g.data.cores.filter(c=>!c.dead);while(g.data.cores.length<3)spawnCore(g);
 g.data.bots.forEach(b=>{const a=Math.atan2(p.y-b.y,p.x-b.x),bs=b.s*speedMul(g)*(g.slow>0?.5:1);b.x+=Math.cos(a)*bs*dt;b.y+=Math.sin(a)*bs*dt;
  if(dist(p.x,p.y,b.x,b.y)<44){hurt(g,12,p.x,p.y);p.x+=Math.cos(a)*70;p.y+=Math.sin(a)*70}});
 if(g.level>1&&g.data.bots.length<3+g.level-1)g.data.bots.push({x:R(60,W-60),y:60,s:R(80,105)})},
draw(g){C.strokeStyle="rgba(34,211,238,.5)";C.lineWidth=3;rr(26,26,W-52,H-52,26);C.stroke();circ(W/2,H/2,86);C.strokeStyle="rgba(139,92,246,.55)";C.beginPath();C.arc(W/2,H/2,86,0,7);C.stroke();
 g.data.cores.forEach(c=>{const r=15+Math.sin(c.t*6)*3;circ(c.x,c.y,r+9,"rgba(163,230,53,.25)");circ(c.x,c.y,r,"#a3e635");txt("◆",c.x,c.y,17,"#1a2e05")});
 g.data.bots.forEach(b=>{circ(b.x,b.y,24,"#1f2348");C.lineWidth=3;C.strokeStyle="#ff2e88";C.beginPath();C.arc(b.x,b.y,24,0,7);C.stroke();txt("◎",b.x,b.y,24,"#ff2e88")});
 if(g.shield){C.strokeStyle="#22d3ee";C.lineWidth=3;C.beginPath();C.arc(g.p.x,g.p.y,40,0,7);C.stroke()}
 drawAvatar(g.p.x,g.p.y,27);txt("اجمع نوى الطاقة وراوغ الروبوتات",W/2,52,19,"#a7add6")}};
function spawnCore(g){g.data.cores.push({x:R(70,W-70),y:R(80,H-70),t:R(0,6)})}
/* 2 parkour */
MECH["parkour-city"]={need:6,pad:[["up","قفز ▲"],["down","انزلاق ▼"]],
init(g){g.p={x:190,y:430,vy:0,jumps:0,slide:0};g.data.obs=[];g.data.coins=[];g.data.spawn=1.1;g.data.off=0},
update(g,dt){const p=g.p,ground=430,sp=330*speedMul(g);g.data.off=(g.data.off+sp*dt)%240;
 if(keyQueue.includes("up")||keyQueue.includes("space")){if(p.y>=ground-2){p.vy=-760;p.jumps=1;beep(600,.1)}else if(p.jumps<2){p.vy=-640;p.jumps=2;burst(g,p.x,p.y+20,"#22d3ee",8);beep(800,.1)}}
 p.slide=keys.has("down")&&p.y>=ground-2?.25:Math.max(0,p.slide-dt);
 p.vy+=1900*dt;p.y+=p.vy*dt;if(p.y>ground){p.y=ground;p.vy=0;p.jumps=0}
 g.data.spawn-=dt;if(g.data.spawn<=0){g.data.spawn=R(1.15,1.7)/speedMul(g);const over=Math.random()<.35;g.data.obs.push({x:W+50,over:over,passed:false});
  for(let i=0;i<3;i++)g.data.coins.push({x:W+50+i*44,y:over?400:R(300,360),got:false})}
 g.data.obs.forEach(o=>{o.x-=sp*dt;const h=p.slide>0?34:66,top=p.y-h+20;
  const hit=o.over?(Math.abs(o.x-p.x)<34&&p.y-h<390&&p.y>330):(Math.abs(o.x-p.x)<32&&p.y>392);
  if(hit&&!o.hit){o.hit=true;hurt(g,14,p.x,p.y-30)}
  if(!o.passed&&o.x<p.x-30){o.passed=true;addPlay(g,15,o.x,300);addProgress(g,1)}});
 g.data.obs=g.data.obs.filter(o=>o.x>-70);
 g.data.coins.forEach(c=>{c.x-=sp*dt;if(!c.got&&dist(p.x,p.y-24,c.x,c.y)<38){c.got=true;addPlay(g,20,c.x,c.y-18);beep(1100,.09)}});
 g.data.coins=g.data.coins.filter(c=>!c.got&&c.x>-40)},
draw(g){const ground=430;for(let i=-1;i<6;i++){const x=i*240-g.data.off,h=150+((i*67)%110);C.fillStyle="#141838";C.fillRect(x,ground+26-h,200,h);
  C.fillStyle="rgba(251,191,36,.75)";for(let wy=ground+44-h;wy<ground;wy+=34)for(let wx=x+18;wx<x+180;wx+=42)if((wx+wy)%3)C.fillRect(wx,wy,14,18)}
 C.fillStyle="#1c2050";C.fillRect(0,456,W,84);C.fillStyle="#ff2e88";C.fillRect(0,456,W,5);
 g.data.coins.forEach(c=>{circ(c.x,c.y,12,"#fbbf24");txt("★",c.x,c.y,14,"#713f12")});
 g.data.obs.forEach(o=>{if(o.over){C.fillStyle="#7c3aed";rr(o.x-40,318,80,72,10);C.fill();txt("انزلق ▼",o.x,354,16,"#fff")}
  else{C.fillStyle="#f59e0b";rr(o.x-24,392,48,64,8);C.fill();C.fillStyle="#111";for(let i=0;i<3;i++)C.fillRect(o.x-24,402+i*18,48,7)}});
 const p=g.p,h=p.slide>0?34:66;drawAvatar(p.x,p.y-h/2+14,h/2.4);txt("اقفز فوق الحواجز وانزلق تحت العوارض",W/2,48,19,"#a7add6")}};
/* 3 drift */
MECH["drift-night"]={need:5,pad:[["left","◀"],["right","▶"],["up","نيترو ▲"]],
init(g){g.p={x:W/2,y:438,vx:0};g.data.cars=[];g.data.nitro=[];g.data.spawn=.8;g.data.off=0;g.data.boost=0},
update(g,dt){const p=g.p;g.data.boost=Math.max(0,g.data.boost-dt);
 const steer=(keys.has("right")?1:0)-(keys.has("left")?1:0);p.vx+=steer*1500*dt;p.vx*=.86;p.x=clamp(p.x+p.vx*dt,268,W-268);
 const sp=(330+(keys.has("up")&&g.data.boost>0?230:0))*speedMul(g);g.data.off=(g.data.off+sp*dt)%90;
 g.data.spawn-=dt;if(g.data.spawn<=0){g.data.spawn=R(.75,1.25)/speedMul(g);const lane=[330,480,630][RI(0,2)];
  if(Math.random()<.42)g.data.nitro.push({x:lane,y:-40});else g.data.cars.push({x:lane,y:-70,c:["#ff2e88","#8b5cf6","#f59e0b","#22d3ee"][RI(0,3)],hit:false})}
 g.data.cars.forEach(c=>{c.y+=sp*.72*dt;if(!c.hit&&Math.abs(c.x-p.x)<58&&Math.abs(c.y-p.y)<86){c.hit=true;hurt(g,13,p.x,p.y);p.vx+=(p.x<c.x?-260:260)}
  if(!c.passed&&c.y>p.y+80){c.passed=true;addPlay(g,12,c.x,c.y)}});
 g.data.cars=g.data.cars.filter(c=>c.y<H+90);
 g.data.nitro.forEach(n=>{n.y+=sp*dt;if(dist(p.x,p.y,n.x,n.y)<52){n.got=true;g.data.boost=3;addPlay(g,25,n.x,n.y-30);beep(950,.14,"triangle");burst(g,n.x,n.y,"#22d3ee",14);addProgress(g,1)}});
 g.data.nitro=g.data.nitro.filter(n=>!n.got&&n.y<H+50)},
draw(g){C.fillStyle="#0b1026";C.fillRect(0,0,225,H);C.fillRect(W-225,0,225,H);
 for(let i=0;i<26;i++){C.fillStyle=i%3?"rgba(251,191,36,.8)":"rgba(34,211,238,.8)";C.fillRect(24+(i*53)%170,20+(i*97)%500,12,16);C.fillRect(W-200+(i*61)%170,14+(i*83)%500,12,16)}
 C.fillStyle="#151a3d";C.fillRect(225,0,W-450,H);C.fillStyle="#ff2e88";C.fillRect(225,0,6,H);C.fillRect(W-231,0,6,H);
 C.fillStyle="rgba(255,255,255,.75)";[405,555].forEach(x=>{for(let y=-90;y<H;y+=90)C.fillRect(x,y+g.data.off,7,48)});
 g.data.nitro.forEach(n=>{circ(n.x,n.y,21,"rgba(34,211,238,.3)");circ(n.x,n.y,15,"#22d3ee");txt("⚡",n.x,n.y,17,"#04222b")});
 g.data.cars.forEach(c=>drawCar(c.x,c.y,c.c,false));
 if(g.data.boost>0&&keys.has("up")){C.fillStyle="rgba(34,211,238,.55)";C.beginPath();C.moveTo(g.p.x-20,g.p.y+52);C.lineTo(g.p.x,g.p.y+118);C.lineTo(g.p.x+20,g.p.y+52);C.fill()}
 drawCar(g.p.x,g.p.y,"#a3e635",true);txt(g.data.boost>0?"النيترو جاهز — اضغط ▲":"اجمع النيترو وتفادَ السيارات",W/2,36,19,"#a7add6")}};
function drawCar(x,y,color,hero){C.save();C.translate(x,y);C.fillStyle="#05060f";[[-34,-34],[24,-34],[-34,24],[24,24]].forEach(w=>{rr(w[0],w[1],13,24,5);C.fill()});
 C.fillStyle=color;rr(-32,-52,64,104,18);C.fill();C.fillStyle="rgba(10,12,34,.9)";rr(-24,-26,48,42,10);C.fill();rr(-24,24,48,18,8);C.fill();
 C.fillStyle="#fef08a";circ(-20,-50,6,"#fef08a");circ(20,-50,6,"#fef08a");if(hero)txt(AVATARS[avatarIdx][0],0,2,22,"#fff");C.restore()}
/* 4 escape */
const ESCAPE_OBJS=[["المكتبة","▦"],["المكتب","▤"],["الخزنة","⬢"],["النبتة","♧"],["اللوحة","▣"],["الحقيبة","▩"],["الدرج","☰"],["الساعة","◷"],["الصندوق","▦"],["المصباح","✦"],["الرف","▥"],["السجادة","≋"]];
MECH["escape-room"]={need:3,pad:[],
init(g){const idx=[...ESCAPE_OBJS.keys()].sort(()=>Math.random()-.5);g.data.keys=new Set(idx.slice(0,3));g.data.open=new Set();g.data.time=100;g.data.found=0},
click(g,x,y){const i=escapeAt(x,y);if(i<0||g.data.open.has(i))return;g.data.open.add(i);const pos=escapePos(i);
 if(g.data.keys.has(i)){g.data.found++;addPlay(g,60,pos.x,pos.y-40);beep(1050,.18,"triangle");burst(g,pos.x,pos.y,"#fbbf24",18);toast("وجدت مفتاحًا! بقي "+(3-g.data.found));addProgress(g,1)}
 else{g.data.time=Math.max(0,g.data.time-6);g.playScore=Math.max(0,g.playScore-15);beep(220,.15,"square");floatTxt(g,pos.x,pos.y-40,"دليل مشتت −6 ثوانٍ","#fb7185");updateHUD()}},
update(g,dt){if(g.data.found>=3&&S.mode==="free"){g.data.resetT=(g.data.resetT==null?1.4:g.data.resetT-dt);if(g.data.resetT<=0){MECH["escape-room"].init(g);toast("غرفة جديدة — مفاتيح جديدة مخبأة")}}g.data.time-=dt;if(g.data.time<=0){g.data.time=45;hurt(g,10,W/2,120);toast("انتهى الوقت! أضيفت 45 ثانية مقابل طاقة")}},
draw(g){C.fillStyle="#10142f";C.fillRect(60,70,W-120,400);C.fillStyle="#1a1e45";C.fillRect(60,400,W-120,70);
 C.strokeStyle="#84cc16";C.lineWidth=3;rr(60,70,W-120,400,18);C.stroke();
 txt("الوقت: "+Math.ceil(g.data.time)+" ث  •  المفاتيح: "+g.data.found+" / 3",W/2,42,21,"#fbbf24");
 ESCAPE_OBJS.forEach((o,i)=>{const p=escapePos(i),open=g.data.open.has(i),isKey=g.data.keys.has(i);
  C.fillStyle=open?(isKey?"rgba(251,191,36,.25)":"rgba(251,113,133,.14)"):"#1c2050";rr(p.x-82,p.y-46,164,92,14);C.fill();
  C.strokeStyle=open?(isKey?"#fbbf24":"#fb7185"):"#2a2f5e";C.lineWidth=2;rr(p.x-82,p.y-46,164,92,14);C.stroke();
  txt(open?(isKey?"⚷":"✕"):o[1],p.x,p.y-14,30,open?(isKey?"#fbbf24":"#fb7185"):"#22d3ee");txt(o[0],p.x,p.y+24,17,"#e6e9ff")})}};
function escapePos(i){return{x:205+(i%4)*185,y:150+Math.floor(i/4)*118}}
function escapeAt(x,y){for(let i=0;i<12;i++){const p=escapePos(i);if(Math.abs(x-p.x)<82&&Math.abs(y-p.y)<46)return i}return -1}
/* 5 detective + 10 cipher share sequence engine */
function seqMech(kind){return{need:2,pad:[],
init(g){g.data.round=0;startSeq(g,kind)},
click(g,x,y){const d=g.data;if(d.phase!=="input")return;const i=kind==="city"?cityAt(x,y):cipherAt(x,y);if(i<0)return;
 if(i===d.seq[d.pos]){d.pos++;d.flash=i;d.flashT=.3;beep(650+d.pos*90,.12);addPlay(g,20,x,y-30);
  if(d.pos>=d.seq.length){d.round++;addPlay(g,70,W/2,110);burst(g,W/2,180,"#fbbf24",20);addProgress(g,1);if(g.progress<g.need||S.mode==="free")startSeq(g,kind)}}
 else{hurt(g,7,x,y);toast("ترتيب خاطئ — راقب التسلسل مجددًا");startSeq(g,kind,true)}},
update(g,dt){const d=g.data;d.flashT=Math.max(0,(d.flashT||0)-dt);
 if(d.phase==="show"){d.t-=dt;if(d.t<=0){d.showIdx++;d.t=.62;if(d.showIdx>=d.seq.length){d.phase="input";d.pos=0;toast("دورك الآن: كرر الترتيب",1600)}}}},
draw(g){const d=g.data;
 if(kind==="city"){C.fillStyle="#12163a";for(let i=0;i<8;i++)C.fillRect(70+(i%4)*215,90+Math.floor(i/4)*210,170,150);
  C.strokeStyle="rgba(251,191,36,.35)";C.lineWidth=10;C.beginPath();C.moveTo(0,285);C.lineTo(W,285);C.moveTo(480,60);C.lineTo(480,H);C.stroke();
  CITY_SPOTS.forEach((s,i)=>{const p=cityPos(i),lit=(d.phase==="show"&&d.seq[d.showIdx]===i)||(d.flash===i&&d.flashT>0);
   circ(p.x,p.y,lit?42:34,lit?"#fbbf24":"#1c2050");C.lineWidth=3;C.strokeStyle=lit?"#fff":"#f59e0b";C.beginPath();C.arc(p.x,p.y,lit?42:34,0,7);C.stroke();
   txt(s[1],p.x,p.y,26,lit?"#451a03":"#fbbf24");txt(s[0],p.x,p.y+56,16,"#e6e9ff")});
  txt(d.phase==="show"?"راقب ترتيب ظهور الأدلة…":"أعد ترتيب الأدلة: "+d.pos+" / "+d.seq.length,W/2,42,20,"#fbbf24")}
 else{C.fillStyle="#071a12";rr(150,80,W-300,400,20);C.fill();C.strokeStyle="#22d3ee";C.lineWidth=2;rr(150,80,W-300,400,20);C.stroke();
  txt("مختبر الشيفرات الآمن — فك النمط بالمنطق",W/2,42,20,"#22d3ee");
  CIPHER_SYMS.forEach((s,i)=>{const p=cipherPos(i),lit=(d.phase==="show"&&d.seq[d.showIdx]===i)||(d.flash===i&&d.flashT>0);
   C.fillStyle=lit?"#a3e635":"#0d2b1d";rr(p.x-52,p.y-42,104,84,14);C.fill();C.strokeStyle=lit?"#fff":"#166534";rr(p.x-52,p.y-42,104,84,14);C.stroke();
   txt(s,p.x,p.y,36,lit?"#122006":"#4ade80")});
  txt(d.phase==="show"?"راقب تسلسل الرموز…":"كرر التسلسل: "+d.pos+" / "+d.seq.length,W/2,512,19,"#a7add6")}}}} 
const CITY_SPOTS=[["المحطة","⬢"],["المكتبة","▦"],["السوق","⬣"],["الميناء","⚓"],["البرج","▲"],["الحديقة","♧"]];
function cityPos(i){return{x:155+(i%3)*325,y:175+Math.floor(i/3)*215}}
function cityAt(x,y){for(let i=0;i<6;i++){const p=cityPos(i);if(dist(x,y,p.x,p.y)<52)return i}return -1}
const CIPHER_SYMS=["◆","▲","●","■","★","✦","⬢","⬣","♞","◎","✚","⬟"];
function cipherPos(i){return{x:275+(i%4)*140,y:165+Math.floor(i/4)*118}}
function cipherAt(x,y){for(let i=0;i<12;i++){const p=cipherPos(i);if(Math.abs(x-p.x)<56&&Math.abs(y-p.y)<46)return i}return -1}
function startSeq(g,kind,keep){const d=g.data,len=3+d.round+(g.level-1),max=kind==="city"?6:12;
 if(!keep||!d.seq)d.seq=Array.from({length:len},()=>RI(0,max-1));
 d.phase="show";d.showIdx=0;d.t=.8;d.pos=0}
MECH["detective-city"]=seqMech("city");
MECH["cipher-lab"]=seqMech("cipher");