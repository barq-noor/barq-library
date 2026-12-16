/* 6 rhythm */
MECH["rhythm-beat"]={need:8,pad:[["d","D"],["f","F"],["j","J"],["k","K"]],
init(g){g.data.notes=[];g.data.spawn=.4;g.data.combo=0},
update(g,dt){const d=g.data;d.spawn-=dt;const interval=.66/speedMul(g);
 if(d.spawn<=0){d.spawn=interval;d.notes.push({lane:RI(0,3),y:-30,hit:false})}
 ["d","f","j","k"].forEach((k,lane)=>{if(keyQueue.includes(k))hitNote(g,lane)});
 d.notes.forEach(n=>{n.y+=395*speedMul(g)*dt;if(!n.hit&&n.y>492){n.hit=true;n.miss=true;d.combo=0;hurt(g,3,300+n.lane*120,460)}});
 d.notes=d.notes.filter(n=>!(n.hit&&n.y>520))},
click(g,x,y){const lane=clamp(Math.floor((x-240)/120),0,3);if(x>=240&&x<=720)hitNote(g,lane)},
draw(g){const cols=["#22d3ee","#a3e635","#fbbf24","#ff2e88"];
 for(let i=0;i<4;i++){C.fillStyle="rgba(255,255,255,.045)";C.fillRect(240+i*120,40,112,470);C.strokeStyle=hexA(cols[i],.55);C.strokeRect(240+i*120,40,112,470);
  circ(296+i*120,460,34,"rgba(0,0,0,.45)");C.lineWidth=3;C.strokeStyle=cols[i];C.beginPath();C.arc(296+i*120,460,34,0,7);C.stroke();txt("DFJK"[i],296+i*120,460,22,cols[i])}
 g.data.notes.forEach(n=>{if(n.hit&&!n.miss)return;circ(296+n.lane*120,n.y,27,n.miss?"#475069":cols[n.lane]);txt("♪",296+n.lane*120,n.y,24,"#0b0d24")});
 txt("سلسلة الإيقاع: "+g.data.combo,W/2,30,20,"#f0abfc")}};
function hitNote(g,lane){const d=g.data;let best=null,bd=1e9;d.notes.forEach(n=>{if(n.lane===lane&&!n.hit){const dd=Math.abs(n.y-460);if(dd<bd){bd=dd;best=n}}});
 if(best&&bd<58){best.hit=true;d.combo++;const perfect=bd<24;addPlay(g,perfect?40:25,296+lane*120,410);floatTxt(g,296+lane*120,380,perfect?"مثالي!":"أحسنت",perfect?"#fbbf24":"#a3e635");beep(520+lane*140,.13,"triangle");burst(g,296+lane*120,460,"#f0abfc",10);addProgress(g,1)}
 else{beep(240,.1,"square");floatTxt(g,296+lane*120,410,"خارج الإيقاع","#fb7185")}}
/* 7 skate */
MECH["skate-street"]={need:3,pad:[["space","قفز"],["z","حركة Z"],["x","حركة X"],["c","حركة C"]],
init(g){g.p={x:210,y:438,vy:0,air:false,tricks:new Set()};g.data.obs=[];g.data.spawn=1.2;g.data.off=0},
update(g,dt){const p=g.p,ground=438,sp=300*speedMul(g);g.data.off=(g.data.off+sp*dt)%160;
 if(keyQueue.includes("space")&&!p.air){p.vy=-800;p.air=true;p.tricks=new Set();beep(620,.1)}
 ["z","x","c"].forEach(k=>{if(keyQueue.includes(k)&&p.air&&!p.tricks.has(k)){p.tricks.add(k);addPlay(g,40,p.x,p.y-70);floatTxt(g,p.x,p.y-105,{z:"دوران!",x:"قلبة!",c:"انزلاق هوائي!"}[k],"#fbbf24");beep(900,.14,"triangle");burst(g,p.x,p.y-30,"#facc15",12);addProgress(g,1)}});
 p.vy+=1850*dt;p.y+=p.vy*dt;if(p.y>=ground){if(p.air&&p.tricks.size)addPlay(g,15,p.x,ground-60);p.y=ground;p.vy=0;p.air=false}
 g.data.spawn-=dt;if(g.data.spawn<=0){g.data.spawn=R(1.3,1.9)/speedMul(g);g.data.obs.push({x:W+60,rail:Math.random()<.5,hit:false})}
 g.data.obs.forEach(o=>{o.x-=sp*dt;if(!o.hit&&Math.abs(o.x-p.x)<40&&p.y>ground-46){o.hit=true;hurt(g,11,p.x,p.y-40)}});
 g.data.obs=g.data.obs.filter(o=>o.x>-90)},
draw(g){C.fillStyle="#191d42";C.fillRect(0,464,W,76);C.fillStyle="#facc15";C.fillRect(0,464,W,5);
 for(let i=-1;i<8;i++){C.fillStyle="rgba(255,255,255,.08)";C.fillRect(i*160-g.data.off,486,90,8)}
 C.fillStyle="#232862";C.beginPath();C.moveTo(60,464);C.quadraticCurveTo(180,340,320,464);C.fill();
 C.beginPath();C.moveTo(W-320,464);C.quadraticCurveTo(W-180,340,W-60,464);C.fill();
 g.data.obs.forEach(o=>{if(o.rail){C.strokeStyle="#22d3ee";C.lineWidth=7;C.beginPath();C.moveTo(o.x-58,424);C.lineTo(o.x+58,424);C.stroke();C.lineWidth=4;C.beginPath();C.moveTo(o.x-40,424);C.lineTo(o.x-40,464);C.moveTo(o.x+40,424);C.lineTo(o.x+40,464);C.stroke()}
  else{C.fillStyle="#ea580c";rr(o.x-30,412,60,52,9);C.fill();txt("▲",o.x,438,22,"#fff")}});
 const p=g.p;C.save();C.translate(p.x,p.y);if(p.air)C.rotate(Math.sin(g.t*7)*.28);
 C.fillStyle="#ff2e88";rr(-42,16,84,10,5);C.fill();circ(-26,32,8,"#e2e8f0");circ(26,32,8,"#e2e8f0");C.restore();
 drawAvatar(p.x,p.y-26,26);txt(p.air?"الآن! نفّذ حركة بـ Z أو X أو C":"اقفز فوق العوائق ونفّذ حركات في الهواء",W/2,46,20,"#fde68a")}};
/* 8 hoops */
MECH["street-hoops"]={need:3,pad:[["up","زاوية ▲"],["down","زاوية ▼"],["space","صوّب (اضغط مطولًا)"]],
init(g){g.data.ball=null;g.data.angle=52;g.data.charge=0;g.data.charging=false;g.data.wind=R(-60,60);g.data.shots=0},
down(g){if(!g.data.ball){g.data.charging=true;g.data.charge=0}},
up(g){const d=g.data;if(d.charging&&!d.ball){d.charging=false;shootBall(g)}},
keyUp(g,k){if(k==="space")MECH["street-hoops"].up(g)},
update(g,dt){const d=g.data;
 if(keys.has("up"))d.angle=clamp(d.angle+42*dt,28,74);if(keys.has("down"))d.angle=clamp(d.angle-42*dt,28,74);
 if(keys.has("space")&&!d.ball&&!d.charging){d.charging=true;d.charge=0}
 if(d.charging)d.charge=clamp(d.charge+dt*1.15,0,1);
 const hoop=hoopPos(g);
 if(d.ball){const b=d.ball;b.vy+=980*dt;b.vx+=d.wind*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(!b.scored&&b.vy>0&&dist(b.x,b.y,hoop.x,hoop.y)<27){b.scored=true;addPlay(g,80,hoop.x,hoop.y-50);beep(880,.2,"triangle");burst(g,hoop.x,hoop.y,"#f59e0b",22);toast("سلة نظيفة!");addProgress(g,1);d.wind=R(-70,70)}
  if(b.y>478){b.y=478;b.vy*=-.45;b.vx*=.7;if(Math.abs(b.vy)<90){d.ball=null;if(!b.scored){floatTxt(g,480,420,"أعد المحاولة","#a7add6");d.wind=R(-70,70)}}}
  if(b.x>W+40||b.x<-40)d.ball=null}},
draw(g){const d=g.data,hoop=hoopPos(g);
 C.fillStyle="#1c1430";C.fillRect(0,492,W,48);C.strokeStyle="rgba(255,255,255,.5)";C.lineWidth=3;C.beginPath();C.arc(480,492,120,Math.PI,0);C.stroke();
 C.fillStyle="#334155";C.fillRect(hoop.x+44,hoop.y-96,10,300);C.fillStyle="rgba(255,255,255,.92)";rr(hoop.x+6,hoop.y-82,52,66,6);C.fill();
 C.strokeStyle="#f97316";C.lineWidth=6;C.beginPath();C.ellipse(hoop.x,hoop.y,30,9,0,0,7);C.stroke();
 C.strokeStyle="rgba(255,255,255,.75)";C.lineWidth=2;for(let i=-2;i<=2;i++){C.beginPath();C.moveTo(hoop.x+i*13,hoop.y+4);C.lineTo(hoop.x+i*7,hoop.y+42);C.stroke()}
 drawAvatar(150,442,30);txt("الرياح: "+(d.wind>8?"→":d.wind<-8?"←":"هادئة")+" "+Math.abs(Math.round(d.wind)),480,42,19,"#a7add6");
 if(!d.ball){const a=d.angle*Math.PI/180;circ(150+Math.cos(a)*54,412-Math.sin(a)*54,19,"#f97316");txt("🏀",150+Math.cos(a)*54,412-Math.sin(a)*54,20,"#fff");
  C.setLineDash([6,8]);C.strokeStyle="rgba(251,191,36,.8)";C.beginPath();C.moveTo(150,412);C.lineTo(150+Math.cos(a)*150,412-Math.sin(a)*150);C.stroke();C.setLineDash([]);
  txt("الزاوية "+Math.round(d.angle)+"°",150,372,17,"#fbbf24")}
 if(d.charging){C.fillStyle="#0a0c22";rr(90,318,180,18,9);C.fill();C.fillStyle=d.charge>.85?"#fb7185":"#a3e635";rr(93,321,174*d.charge,12,6);C.fill();txt("القوة",180,300,16,"#fff")}
 if(d.ball){circ(d.ball.x,d.ball.y,19,"#f97316");txt("🏀",d.ball.x,d.ball.y,20,"#fff")}
 txt("اضبط الزاوية، اضغط مطولًا للقوة، ثم أفلت",W/2,512,18,"#a7add6")}};
function hoopPos(g){return{x:790,y:215+Math.sin(g.t*.9)*52}}
function shootBall(g){const d=g.data,a=d.angle*Math.PI/180,pw=520+d.charge*520;d.shots++;
 d.ball={x:150+Math.cos(a)*54,y:412-Math.sin(a)*54,vx:Math.cos(a)*pw,vy:-Math.sin(a)*pw,scored:false};beep(500,.12)}
/* 9 colony */
MECH["space-colony"]={need:2,pad:[],actions:[["solar","بناء ألواح شمسية (3 طاقة)"],["dome","بناء قبة سكن (3 معدن + 2 ماء)"],["lab","بناء مختبر (2 طاقة + 2 معدن)"]],
init(g){g.data.res={energy:1,water:1,metal:1};g.data.built=[];g.data.nodes=[];g.data.meteors=[];g.data.spawn=1;g.data.nodeT=0},
action(g,id){const d=g.data,cost={solar:{energy:3},dome:{metal:3,water:2},lab:{energy:2,metal:2}}[id];if(!cost)return;
 if(Object.entries(cost).every(([k,v])=>d.res[k]>=v)){Object.entries(cost).forEach(([k,v])=>d.res[k]-=v);d.built.push(id);
  addPlay(g,80,W/2,300);beep(760,.2,"triangle");burst(g,W/2,360,"#38bdf8",24);toast("اكتمل البناء! المستعمرة تتوسع");addProgress(g,1)}
 else{beep(220,.15,"square");toast("الموارد غير كافية — اجمع المزيد من السطح")}},
click(g,x,y){const d=g.data;
 for(const m of d.meteors){if(dist(x,y,m.x,m.y)<42){m.dead=true;addPlay(g,25,m.x,m.y);burst(g,m.x,m.y,"#f59e0b",18);beep(900,.12);return}}
 for(const n of d.nodes){if(dist(x,y,n.x,n.y)<42){n.dead=true;d.res[n.type]++;addPlay(g,15,n.x,n.y-26);beep(1000,.1);floatTxt(g,n.x,n.y-46,"+1 "+{energy:"طاقة",water:"ماء",metal:"معدن"}[n.type],"#7dd3fc");return}}},
update(g,dt){const d=g.data;d.nodeT-=dt;d.spawn-=dt;
 if(d.nodeT<=0&&d.nodes.length<5){d.nodeT=1.4;d.nodes.push({x:R(90,W-90),y:R(400,485),type:["energy","water","metal"][RI(0,2)],t:R(0,6)})}
 if(d.spawn<=0){d.spawn=R(2.2,3.4)/speedMul(g);d.meteors.push({x:R(80,W-80),y:-30,vx:R(-40,40),vy:R(105,150)*speedMul(g)})}
 d.nodes.forEach(n=>n.t+=dt);d.nodes=d.nodes.filter(n=>!n.dead);
 d.meteors.forEach(m=>{m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.y>430&&!m.dead){m.dead=true;hurt(g,11,m.x,430);toast("نيزك أصاب محيط القاعدة!")}});
 d.meteors=d.meteors.filter(m=>!m.dead)},
draw(g){const d=g.data;for(let i=0;i<70;i++){circ((i*137)%W,(i*89)%330,i%5?1.6:2.6,"rgba(255,255,255,.8)")}
 circ(830,86,44,"#164e63");circ(816,74,12,"#0e7490");txt("كوكب جديد",830,150,15,"#a7add6");
 C.fillStyle="#134e4a";C.beginPath();C.ellipse(W/2,640,640,210,0,Math.PI,0);C.fill();C.fillStyle="#0f766e";C.fillRect(0,452,W,88);
 const names={solar:"ألواح شمسية",dome:"قبة سكن",lab:"مختبر"};
 d.built.slice(-5).forEach((b,i)=>{const x=190+i*150;if(b==="dome"){C.fillStyle="rgba(125,211,252,.5)";C.beginPath();C.arc(x,452,58,Math.PI,0);C.fill();C.strokeStyle="#7dd3fc";C.stroke()}
  else if(b==="solar"){C.fillStyle="#1d4ed8";rr(x-52,392,104,44,6);C.fill();C.strokeStyle="#93c5fd";for(let k=1;k<4;k++){C.beginPath();C.moveTo(x-52+k*26,392);C.lineTo(x-52+k*26,436);C.stroke()}C.fillStyle="#64748b";C.fillRect(x-5,436,10,18)}
  else{C.fillStyle="#334155";rr(x-46,386,92,68,10);C.fill();circ(x,412,17,"#a3e635");txt("⚗",x,412,20,"#122006")}
  txt(names[b],x,472,15,"#e6e9ff")});
 if(!d.built.length)txt("قاعدتك تنتظر أول بناء — اجمع الموارد من السطح",W/2,420,19,"#a7add6");
 const icons={energy:["⚡","#fbbf24"],water:["💧","#38bdf8"],metal:["◆","#cbd5e1"]};
 d.nodes.forEach(n=>{const bob=Math.sin(n.t*4)*4;circ(n.x,n.y+bob,25,"rgba(255,255,255,.12)");txt(icons[n.type][0],n.x,n.y+bob,26,icons[n.type][1])});
 d.meteors.forEach(m=>{circ(m.x,m.y,20,"#b45309");circ(m.x-6,m.y-5,7,"#f59e0b");C.strokeStyle="rgba(245,158,11,.6)";C.lineWidth=5;C.beginPath();C.moveTo(m.x,m.y-18);C.lineTo(m.x-m.vx*.25,m.y-58);C.stroke()});
 txt("طاقة "+d.res.energy+"  •  ماء "+d.res.water+"  •  معدن "+d.res.metal+"   — انقر الموارد والنيازك",W/2,40,20,"#7dd3fc")}};
/* 11 island */
MECH["island-survival"]={need:8,pad:[],actions:[["eat","تناول طعام (+طاقة)"],["drink","اشرب ماء (+طاقة)"],["shelter","بناء مأوى (5 خشب)"]],
init(g){g.data.res={wood:0,food:1,water:1};g.data.shelter=0;g.data.day=0;g.data.nodes=[];
 const kinds=["wood","food","water","wood","food","water","wood","food"];
 kinds.forEach((k,i)=>g.data.nodes.push({x:150+(i%4)*220+R(-30,30),y:190+Math.floor(i/4)*170+R(-24,24),type:k,timer:0}))},
action(g,id){const d=g.data;
 if(id==="eat"&&d.res.food>0){d.res.food--;g.energy=clamp(g.energy+18,0,100);toast("استعدت طاقتك بالطعام");beep(700,.15)}
 else if(id==="drink"&&d.res.water>0){d.res.water--;g.energy=clamp(g.energy+14,0,100);toast("انتعشت بالماء");beep(760,.15)}
 else if(id==="shelter"&&d.res.wood>=5){d.res.wood-=5;d.shelter++;addPlay(g,90,W/2,300);burst(g,W/2,330,"#a3e635",24);toast("بنيت مأوى آمنًا للفريق");addProgress(g,2)}
 else{beep(220,.15,"square");toast("لا تملك المورد الكافي بعد")}updateHUD()},
click(g,x,y){const d=g.data;for(const n of d.nodes){if(n.timer<=0&&dist(x,y,n.x,n.y)<52){n.timer=6;d.res[n.type]++;addPlay(g,15,n.x,n.y-40);
  floatTxt(g,n.x,n.y-62,"+1 "+{wood:"خشب",food:"طعام",water:"ماء"}[n.type],"#a3e635");beep(950,.1);addProgress(g,1);return}}},
update(g,dt){const d=g.data;d.day+=dt;d.nodes.forEach(n=>n.timer=Math.max(0,n.timer-dt));
 if(d.day>26){d.day=0;g.energy=clamp(g.energy-7,0,100);toast("مرّ يوم على الجزيرة — كل واشرب لتحافظ على طاقتك");updateHUD();
  if(g.energy<=0&&S.mode!=="free")finishSession("نفدت الطاقة على الجزيرة")}},
draw(g){const d=g.data;C.fillStyle="#075985";C.fillRect(0,0,W,H);
 for(let i=0;i<16;i++){C.strokeStyle="rgba(125,211,252,.35)";C.lineWidth=3;C.beginPath();C.arc((i*173+g.t*22)%(W+80)-40,60+(i*67)%440,26,0,Math.PI);C.stroke()}
 C.fillStyle="#fde68a";C.beginPath();C.ellipse(W/2,H/2+26,430,225,0,0,7);C.fill();C.fillStyle="#86efac";C.beginPath();C.ellipse(W/2,H/2+16,360,180,0,0,7);C.fill();
 if(d.shelter){C.fillStyle="#92400e";C.beginPath();C.moveTo(430,330);C.lineTo(480,262);C.lineTo(530,330);C.closePath();C.fill();C.fillStyle="#451a03";rr(462,292,36,38,6);C.fill();txt("المأوى ×"+d.shelter,480,352,16,"#451a03")}
 const icons={wood:["🌴","خشب"],food:["🍓","طعام"],water:["💧","ماء"]};
 d.nodes.forEach(n=>{const ready=n.timer<=0;circ(n.x,n.y,34,ready?"rgba(255,255,255,.55)":"rgba(100,116,139,.35)");
  txt(icons[n.type][0],n.x,n.y-4,30,"#fff");txt(ready?icons[n.type][1]:Math.ceil(n.timer)+"ث",n.x,n.y+44,15,ready?"#14532d":"#475569")});
 txt("خشب "+d.res.wood+"  •  طعام "+d.res.food+"  •  ماء "+d.res.water+"  •  اليوم يتقدم…",W/2,38,20,"#e0f2fe")}};
/* 12 freestyle */
MECH["freestyle-football"]={need:10,pad:[["left","◀"],["right","▶"],["space","اركل"],["z","حركة استعراضية Z"]],
init(g){g.p={x:W/2};g.data.ball={x:W/2,y:180,vx:60,vy:0};g.data.juggles=0},
click(g,x,y){g.p.x=clamp(x,70,W-70);kickBall(g)},
update(g,dt){const d=g.data,b=d.ball;
 if(keys.has("left"))g.p.x=clamp(g.p.x-430*dt,70,W-70);if(keys.has("right"))g.p.x=clamp(g.p.x+430*dt,70,W-70);
 if(keyQueue.includes("space"))kickBall(g);
 if(keyQueue.includes("z")&&b.y<300&&Math.abs(b.x-g.p.x)<130){addPlay(g,45,b.x,b.y-40);floatTxt(g,b.x,b.y-70,"حركة استعراضية!","#fbbf24");b.vx+=R(-130,130);beep(980,.15,"triangle");burst(g,b.x,b.y,"#a3e635",14)}
 b.vy+=1250*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.x<36||b.x>W-36){b.vx*=-.82;b.x=clamp(b.x,36,W-36)}
 if(b.y>472){b.y=472;b.vy=-330;b.vx*=.6;if(d.juggles>2)hurt(g,8,b.x,440);d.juggles=0;toast("لمست الكرة الأرض — ابدأ سلسلة جديدة")}},
draw(g){const d=g.data;C.fillStyle="#14532d";C.fillRect(0,90,W,450);
 for(let i=0;i<300;i++){C.fillStyle=["#f59e0b","#22d3ee","#f0abfc","#e2e8f0"][i%4];circ((i*47)%W,24+(i*29)%58,4,C.fillStyle)}
 C.fillStyle="rgba(255,255,255,.14)";for(let i=0;i<6;i++)C.fillRect(i*160,90,80,450);
 C.strokeStyle="rgba(255,255,255,.7)";C.lineWidth=3;C.beginPath();C.arc(W/2,500,130,Math.PI,0);C.stroke();C.fillStyle="#fff";C.fillRect(0,498,W,4);
 drawAvatar(g.p.x,452,30);txt("▼",g.p.x,398,18,"#a3e635");
 circ(d.ball.x,d.ball.y,24,"#f8fafc");txt("⚽",d.ball.x,d.ball.y,30,"#111");
 txt("اللمسات المتتالية: "+d.juggles,W/2,116,21,"#bbf7d0")}};
function kickBall(g){const b=g.data.ball;
 if(Math.abs(b.x-g.p.x)<105&&b.y>300){b.vy=-R(700,800);b.vx=clamp((b.x-g.p.x)*2.4,-260,260)+R(-40,40);g.data.juggles++;
  addPlay(g,18,b.x,b.y-36);beep(680,.1);burst(g,b.x,b.y+16,"#a3e635",8);addProgress(g,1)}
 else{floatTxt(g,g.p.x,400,"اقترب من الكرة أولًا","#fb7185");beep(240,.1,"square")}}