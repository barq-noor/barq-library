"use strict";
/* ================= الرسم ================= */
function emoji(txt,x,y,size,flip){
  ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
  ctx.font=size+"px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=6;ctx.shadowOffsetY=4;
  ctx.fillText(txt,0,0);ctx.restore();
}
function drawBackground(){
  var g=S.game;
  var grad=ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,g.sky[0]);grad.addColorStop(1,g.sky[1]);
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  var sc=g.scene,off=S.scroll;
  ctx.save();
  if(sc==="space"||sc==="rooftops"||sc==="castle"||sc==="factory"){
    ctx.fillStyle="rgba(255,255,255,.9)";
    for(var i=0;i<70;i++){var sx=(i*137-off*0.15)%W;if(sx<0)sx+=W;ctx.fillRect(sx,(i*53)%300,2.4,2.4)}
    emoji("🌙",872,66,46);
  }else if(sc!=="underwater"){
    emoji("☀️",872,64,52);
    ctx.fillStyle="rgba(255,255,255,.85)";
    for(var c=0;c<5;c++){var cx=((c*260-off*0.25)%(W+220));if(cx<-110)cx+=W+220;
      ctx.beginPath();ctx.ellipse(cx,64+c*26,52,17,0,0,7);ctx.ellipse(cx+38,72+c*26,38,13,0,0,7);ctx.fill()}
  }
  /* معالم بعيدة */
  ctx.fillStyle="rgba(0,0,0,.22)";
  var bx;
  if(sc==="city"||sc==="buildings"||sc==="rooftops"){
    for(var b=0;b<9;b++){bx=((b*150-off*0.45)%(W+180));if(bx<-90)bx+=W+180;
      var bh=150+((b*67)%170);ctx.fillRect(bx-55,470-bh,110,bh);
      ctx.fillStyle="rgba(255,220,120,.85)";
      for(var wy=0;wy<5;wy++)for(var wx=0;wx<3;wx++)if((b+wy+wx)%2===0)ctx.fillRect(bx-38+wx*30,470-bh+16+wy*32,14,16);
      ctx.fillStyle="rgba(0,0,0,.22)";}
  }else if(sc==="castle"){
    emoji("🏰",800,330,190);emoji("🏰",120,360,120);
  }else if(sc==="stadium"||sc==="court"||sc==="tennis"||sc==="ring"){
    ctx.fillStyle="rgba(0,0,0,.28)";ctx.fillRect(0,120,W,120);
    ctx.font="34px sans-serif";ctx.textAlign="center";
    for(var f=0;f<14;f++)ctx.fillText(["👏","🎉","📣","👥"][f%4],40+f*66,168+((f%2)*44));
    emoji("💡",90,80,44);emoji("💡",870,80,44);
  }else if(sc==="jungle-platform"||sc==="prehistoric"||sc==="desert"||sc==="snow"||sc==="track"){
    for(var m=0;m<6;m++){bx=((m*230-off*0.35)%(W+300));if(bx<-150)bx+=W+300;
      ctx.beginPath();ctx.moveTo(bx-140,472);ctx.lineTo(bx,472-150-((m*53)%90));ctx.lineTo(bx+140,472);ctx.fill()}
    var deco={jungle:"🌴",prehistoric:"🌋",desert:"🌵",snow:"🌲",track:"🌳"}[sc];
    for(var d=0;d<7;d++){bx=((d*180-off*0.7)%(W+140));if(bx<-70)bx+=W+140;emoji(deco,bx,452,54)}
  }else if(sc==="sea"||sc==="river"||sc==="underwater"){
    ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=3;
    for(var wv=0;wv<5;wv++){ctx.beginPath();
      for(var x=0;x<=W;x+=24)ctx.lineTo(x,300+wv*52+Math.sin((x+off*1.4)/46+wv)*7);
      ctx.stroke()}
    if(sc==="underwater"){for(var fb=0;fb<8;fb++){bx=((fb*170-off*0.6)%(W+120));if(bx<-60)bx+=W+120;
      emoji(["🐠","🐟","🪸","🐚"][fb%4],bx,120+((fb*71)%330),38)}}
    if(sc==="sea")emoji("🏝️",830,268,90);
  }else if(sc==="clouds"){
    for(var cl=0;cl<8;cl++){bx=((cl*190-off*0.8)%(W+180));if(bx<-90)bx+=W+180;
      emoji("☁️",bx,110+((cl*83)%360),64)}
  }else if(sc==="dojo"){
    emoji("⛩️",820,320,170);emoji("🎋",110,380,90);
  }
  /* الأرض */
  var groundY=(S.game.engine==="shooter"||S.game.engine==="swing")?H:472;
  ctx.fillStyle=g.ground;ctx.fillRect(0,groundY,W,H-groundY);
  if(S.game.engine==="lanes"||S.game.engine==="pirates"||S.game.engine==="football"){
    ctx.fillStyle=g.ground;ctx.fillRect(0,215,W,H-215);
    ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=5;ctx.setLineDash([42,34]);
    ctx.lineDashOffset=off*1.6;
    [320,410].forEach(function(y){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()});
    ctx.setLineDash([]);
    ctx.fillStyle="rgba(255,255,255,.9)";ctx.fillRect(0,215,W,6);ctx.fillRect(0,H-8,W,8);
  }
  if(sc==="snow"){ctx.fillStyle="#fff";for(var sn=0;sn<60;sn++){var nx=(sn*89-off*0.5)%W;if(nx<0)nx+=W;
    ctx.beginPath();ctx.arc(nx,(sn*47+S.elapsed*60)%H,3,0,7);ctx.fill()}}
  ctx.restore();
}
function draw(){
  if(!S)return;
  ctx.save();
  if(S.shake>0)ctx.translate(rnd(-9,9)*S.shake*2,rnd(-7,7)*S.shake*2);
  drawBackground();
  var g=S.game,eng=g.engine;
  /* عناصر خاصة بكل لعبة */
  if(eng==="football"){
    ctx.strokeStyle="#fff";ctx.lineWidth=6;ctx.strokeRect(872,225,74,280);
    ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=2;
    for(var i=0;i<6;i++){ctx.beginPath();ctx.moveTo(872,225+i*56);ctx.lineTo(946,225+i*56);ctx.stroke()}
    emoji("🧤",884,S.goalieY,56);
    emoji("⚽",S.ball.x,S.ball.y,42);
  }
  if(eng==="basketball"){
    ctx.fillStyle="#334155";ctx.fillRect(884,120,12,360);
    ctx.fillStyle="#f8fafc";ctx.fillRect(828,140,64,52);
    ctx.strokeStyle="#ea580c";ctx.lineWidth=6;
    ctx.beginPath();ctx.ellipse(852,205,30,9,0,0,7);ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(826,208);ctx.lineTo(838,252);ctx.moveTo(878,208);ctx.lineTo(866,252);
    ctx.moveTo(838,252);ctx.lineTo(866,252);ctx.stroke();
    emoji("🏀",S.ball.x,S.ball.y,44);
    /* مقياس القوة */
    var px=70,py=86,pw=330;
    ctx.fillStyle="rgba(0,0,0,.45)";ctx.beginPath();ctx.roundRect(px-8,py-30,pw+16,66,14);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 17px sans-serif";ctx.textAlign="right";
    ctx.fillText("قوة التصويب",px+pw,py-12);
    ctx.fillStyle="#475569";ctx.fillRect(px,py,pw,18);
    ctx.fillStyle="#22c55e";ctx.fillRect(px+pw*0.55,py,pw*0.27,18);
    ctx.fillStyle="#facc15";ctx.fillRect(px+pw*S.power-4,py-5,8,28);
  }
  if(eng==="tennis"){
    ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=5;
    ctx.strokeRect(60,60,W-120,H-120);
    ctx.beginPath();ctx.moveTo(W/2,60);ctx.lineTo(W/2,H-60);ctx.stroke();
    ctx.fillStyle="rgba(0,0,0,.35)";ctx.fillRect(W/2-4,60,8,H-120);
    emoji("🧍",850,S.oppY,72);emoji("🏓",822,S.oppY+10,44);
    emoji("🏃",S.px-24,S.py,72);emoji("🏓",S.px+30,S.py+8,48);
    emoji("🎾",S.tball.x,S.tball.y,36);
    ctx.fillStyle="rgba(0,0,0,.5)";ctx.beginPath();ctx.roundRect(W/2-105,14,210,44,14);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 24px sans-serif";ctx.textAlign="center";
    ctx.fillText(S.tennisScore[0]+"  :  "+S.tennisScore[1],W/2,38);
  }
  if(eng==="swing"){
    if(S.swingMode==="swing"){
      ctx.strokeStyle=S.boost>0?"#facc15":"rgba(255,255,255,.95)";ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(S.anchorX,26);ctx.lineTo(S.px,S.py-24);ctx.stroke();
      emoji("🕸️",S.anchorX,30,40);
    }
  }
  if(eng==="duel"){
    /* شريط طاقة الخصم */
    ctx.fillStyle="rgba(0,0,0,.5)";ctx.beginPath();ctx.roundRect(W/2-190,16,380,52,14);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 18px sans-serif";ctx.textAlign="center";
    ctx.fillText(g.enemy+" طاقة الخصم — موجة "+S.wave,W/2,38);
    ctx.fillStyle="#475569";ctx.fillRect(W/2-170,46,340,14);
    ctx.fillStyle="#ef4444";ctx.fillRect(W/2-170,46,340*clamp(S.ehp/S.emax,0,1),14);
    if(S.eHitFlash>0){ctx.fillStyle="rgba(255,80,80,.35)";ctx.beginPath();ctx.arc(S.ex,S.ey,62,0,7);ctx.fill()}
    emoji(g.enemy,S.ex,S.ey,96,true);
  }
  if(g.id==="dinosaur")emoji("🦖",S.dinoX+70,428,150);
  /* الكيانات */
  S.pickups.forEach(function(o){emoji(o.emo,o.x,o.y+Math.sin(S.elapsed*5+o.x)*5,46)});
  S.obstacles.forEach(function(o){emoji(o.emo,o.x,o.y,66)});
  S.enemies.forEach(function(e){emoji(e.emo,e.x,e.y,64,true)});
  S.bullets.forEach(function(b){emoji(b.emo,b.x,b.y,30)});
  S.ebullets.forEach(function(b){emoji(b.emo,b.x,b.y,32,true)});
  /* اللاعب */
  var blink=S.invuln>0&&Math.floor(S.elapsed*14)%2===0;
  if(!blink&&eng!=="tennis"){
    if(S.boost>0){ctx.fillStyle="rgba(250,204,21,.35)";ctx.beginPath();ctx.arc(S.px,S.py,58+Math.sin(S.elapsed*10)*7,0,7);ctx.fill();
      emoji("🔥",S.px-58,S.py+8,44)}
    if(S.slow>0)emoji("🐌",S.px,S.py-66,40);
    var bob=(eng==="runner"||eng==="duel")&&S.onGround?Math.abs(Math.sin(S.elapsed*9))*7:0;
    emoji(g.player,S.px,S.py-bob,eng==="lanes"||eng==="pirates"?88:82);
    if(eng==="duel"&&!g.ranged&&S.actionCd>0.28)emoji("💥",S.px+64,S.py-18,48);
  }
  /* جسيمات */
  S.particles.forEach(function(p){ctx.globalAlpha=1-p.t/p.life;ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()});
  ctx.globalAlpha=1;
  S.floaters.forEach(function(f){ctx.globalAlpha=1-f.t/1.15;ctx.fillStyle=f.color;
    ctx.font="900 27px sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(0,0,0,.55)";ctx.lineWidth=5;ctx.strokeText(f.txt,f.x,f.y);ctx.fillText(f.txt,f.x,f.y)});
  ctx.globalAlpha=1;
  /* مؤشر الدفعة/الإبطاء */
  if(S.boost>0||S.slow>0){
    ctx.fillStyle=S.boost>0?"rgba(202,138,4,.88)":"rgba(30,41,59,.88)";
    ctx.beginPath();ctx.roundRect(16,16,250,44,14);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 19px sans-serif";ctx.textAlign="center";
    ctx.fillText(S.boost>0?"⚡ دفعة قوة نشطة!":"🐌 أنت بطيء الآن…",141,39);
  }
  ctx.restore();
}