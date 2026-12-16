'use strict';
/* ================= الألعاب ٩-١٢ ================= */
FACTORIES['flip-diving']=function(api){
  var state,x,y,vx,vy,angle,rot,flips,hold,waitT,splash=[];
  function platformY(){return api.power()?118:168;}
  function reset(){state='stand';x=252;y=platformY();vx=0;vy=0;angle=0;rot=0;flips=0;hold=false;waitT=0;splash=[];}
  function dive(){if(state!=='stand')return;state='dive';vx=255;vy=-300;rot=0;}
  return{
    init:reset,
    pointer:function(type){if(type==='down'){hold=true;dive();}if(type==='up')hold=false;},
    key:function(code){if(code==='Space')dive();},
    update:function(dt){
      hold=hold&&api.input.down||!!api.input.keys.Space;
      if(state==='stand'){y=platformY();return;}
      if(state==='wait'){waitT-=dt;splash=splash.filter(function(s){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=700*dt;return s.life>0;});if(waitT<=0)reset();return;}
      vy+=980*dt;x+=vx*dt;y+=vy*dt;
      if(api.slow())vx-=150*dt;
      if(hold){angle+=7.4*dt;flips=Math.floor(Math.abs(angle)/(Math.PI*2));}
      else{
        var target=Math.round(angle/Math.PI)*Math.PI;
        angle+=(target-angle)*Math.min(1,dt*5.5);
      }
      if(y>=468){
        var diff=Math.abs(((angle%(Math.PI))+(Math.PI))%(Math.PI));
        diff=Math.min(diff,Math.PI-diff);
        var base=diff<.28?120:diff<.72?70:20;
        var pts=(base+flips*40)*mult(api);
        api.addScore(pts,x,360,(diff<.28?'دخول مثالي! ':diff<.72?'دخول جيد ':'رشقة كبيرة ')+'+'+pts);
        for(var i=0;i<34;i++)splash.push({x:x,y:468,vx:rand(-190,190),vy:rand(-360,-90),life:rand(.5,1)});
        if(diff>=.72)api.shake(7);
        state='wait';waitT=1.5;
      }
      if(x>W+40){api.loseLife('تجاوزت الماء!');reset();}
    },
    draw:function(c){
      sky(c,'#38bdf8','#e0f2fe');
      circ(c,842,82,46);c.fillStyle='#fde047';c.fill();
      c.fillStyle='rgba(255,255,255,.9)';
      [[180,84],[560,64],[720,150]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1],66,24,0,0,Math.PI*2);c.fill();});
      c.fillStyle='#78716c';c.beginPath();c.moveTo(0,H);c.lineTo(0,190);c.lineTo(150,150);c.lineTo(268,platformY()+16);c.lineTo(268,H);c.closePath();c.fill();
      c.fillStyle='#57534e';c.beginPath();c.moveTo(40,H);c.lineTo(90,260);c.lineTo(170,330);c.lineTo(150,H);c.closePath();c.fill();
      c.fillStyle='#0ea5e9';rr(c,268,468,W-268,72,0);c.fill();
      c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=4;
      for(var i=0;i<7;i++){c.beginPath();c.arc(330+i*96+Math.sin(api.time*2+i)*8,486,30,Math.PI,0);c.stroke();}
      c.fillStyle='#f8fafc';rr(c,206,platformY()+14,76,14,6);c.fill();
      splash.forEach(function(s){c.fillStyle='rgba(224,242,254,.95)';circ(c,s.x,s.y,5);c.fill();});
      if(state!=='wait'){
        c.save();c.translate(x,y);c.rotate(angle);
        c.strokeStyle='#b45309';c.lineWidth=11;c.lineCap='round';
        c.beginPath();c.moveTo(0,-24);c.lineTo(0,24);c.stroke();
        c.beginPath();c.moveTo(0,-12);c.lineTo(state==='dive'?30:-24,state==='dive'?16:-34);c.stroke();
        c.beginPath();c.moveTo(0,-12);c.lineTo(state==='dive'?-30:24,state==='dive'?16:-34);c.stroke();
        c.strokeStyle='#1d4ed8';
        c.beginPath();c.moveTo(0,24);c.lineTo(-13,58);c.stroke();
        c.beginPath();c.moveTo(0,24);c.lineTo(13,58);c.stroke();
        c.fillStyle='#fbbf24';circ(c,0,-40,16);c.fill();
        c.fillStyle='#dc2626';c.beginPath();c.arc(0,-43,16,Math.PI,0);c.fill();
        c.restore();
      }
      txt(c,state==='stand'?'اضغط مطولًا للقفز والشقلبة، وأفلت لتستقيم':'الشقلبات: '+flips,W/2,34,25,'#075985');
    }
  };
};

FACTORIES['unit-arena']=function(api){
  var lanes=[198,352],units=[],energy=6,selected=0,enemyT=2.4,powerApplied=false;
  var types=[
    {name:'فارس',cost:3,hp:72,dmg:14,range:44,speed:42,color:'#2563eb',r:24},
    {name:'رامٍ',cost:2,hp:40,dmg:10,range:138,speed:38,color:'#059669',r:20},
    {name:'عملاق',cost:5,hp:190,dmg:24,range:52,speed:27,color:'#7c3aed',r:34}
  ];
  var towers;
  function reset(){units=[];energy=6;enemyT=2.2;towers={a:320,b:320};}
  function deploy(side,lane,typeIdx){
    var t=types[typeIdx];
    if(side==='a'){
      if(energy<t.cost){api.float('طاقة غير كافية',W/2,448,'#fde047');return;}
      energy-=t.cost;
    }
    units.push({side:side,lane:lane,type:typeIdx,x:side==='a'?178:W-178,hp:t.hp*(side==='b'&&api.slow()?1.45:1),cool:0});
    api.burst(side==='a'?178:W-178,lanes[lane],t.color,10);
  }
  return{
    init:reset,
    pointer:function(type,x,y){
      if(type!=='down')return;
      if(y>452){var idx=Math.floor((x-250)/160);if(idx>=0&&idx<3)selected=idx;return;}
      deploy('a',Math.abs(y-lanes[0])<Math.abs(y-lanes[1])?0:1,selected);
    },
    key:function(code){
      var m={Digit1:0,Digit2:1,Digit3:2};
      if(m[code]!==undefined)selected=m[code];
      if(code==='KeyQ')deploy('a',0,selected);
      if(code==='KeyW')deploy('a',1,selected);
    },
    update:function(dt){
      energy=Math.min(10,energy+dt*.85);
      if(api.power()&&!powerApplied){powerApplied=true;energy=10;api.float('طاقة كاملة!',W/2,120,'#fde047');}
      if(!api.power())powerApplied=false;
      enemyT-=dt;
      if(enemyT<=0){enemyT=rand(2.6,4)*(api.slow()?.72:1);deploy('b',Math.floor(rand(0,2)),Math.floor(rand(0,3)));}
      units.forEach(function(u){
        var t=types[u.type],dir=u.side==='a'?1:-1;
        var foe=units.filter(function(v){return v.side!==u.side&&v.lane===u.lane&&(v.x-u.x)*dir>0;})
                     .sort(function(a,b){return Math.abs(a.x-u.x)-Math.abs(b.x-u.x);})[0];
        var towerX=u.side==='a'?862:98;
        u.cool-=dt;
        if(foe&&Math.abs(foe.x-u.x)<=t.range+types[foe.type].r){
          if(u.cool<=0){u.cool=.8;foe.hp-=t.dmg;api.burst(foe.x,lanes[u.lane]-18,t.color,5);}
        }else if(Math.abs(towerX-u.x)<=t.range+44){
          if(u.cool<=0){
            u.cool=.9;
            var target=u.side==='a'?'b':'a';towers[target]-=t.dmg;
            api.burst(towerX,lanes[u.lane]-30,'#fb923c',8);api.shake(3);
            if(towers[target]<=0){
              if(target==='b'){api.addScore(300*mult(api),W/2,140,'دمّرت برج الخصم +'+(300*mult(api)));}
              else api.loseLife('سقط برجك!');
              reset();
            }
          }
        }else u.x+=dir*t.speed*dt;
      });
      units=units.filter(function(u){
        if(u.hp<=0){if(u.side==='b')api.addScore(25*mult(api),u.x,lanes[u.lane]-58);api.burst(u.x,lanes[u.lane],types[u.type].color,14);return false;}
        return true;
      });
    },
    draw:function(c){
      sky(c,'#14532d','#052e16');
      lanes.forEach(function(y){
        c.fillStyle='#d6a35c';rr(c,70,y-44,W-140,88,42);c.fill();
        c.strokeStyle='rgba(120,53,15,.5)';c.lineWidth=3;c.setLineDash([14,16]);
        c.beginPath();c.moveTo(90,y);c.lineTo(W-90,y);c.stroke();c.setLineDash([]);
      });
      [['a',92,'#2563eb'],['b',868,'#dc2626']].forEach(function(tw){
        var x=tw[1];
        c.fillStyle='#475569';rr(c,x-46,118,92,330,16);c.fill();
        c.fillStyle=tw[2];c.beginPath();c.moveTo(x-58,128);c.lineTo(x,58);c.lineTo(x+58,128);c.closePath();c.fill();
        c.fillStyle='#f8fafc';rr(c,x-18,196,36,58,16);c.fill();
        c.fillStyle='rgba(0,0,0,.45)';rr(c,x-52,462,104,16,8);c.fill();
        c.fillStyle=tw[2];rr(c,x-52,462,104*clamp(towers[tw[0]]/320,0,1),16,8);c.fill();
        txt(c,Math.max(0,Math.round(towers[tw[0]])),x,500,20,'#fff');
      });
      units.forEach(function(u){
        var t=types[u.type],y=lanes[u.lane],dir=u.side==='a'?1:-1;
        c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(u.x,y+34,t.r,9,0,0,Math.PI*2);c.fill();
        c.fillStyle=u.side==='a'?t.color:'#be123c';circ(c,u.x,y,t.r);c.fill();
        c.fillStyle='#fde68a';circ(c,u.x,y-t.r-8,12);c.fill();
        c.strokeStyle='#e2e8f0';c.lineWidth=6;c.lineCap='round';
        c.beginPath();c.moveTo(u.x+dir*t.r*.6,y-4);c.lineTo(u.x+dir*(t.r+20),y-22);c.stroke();
        if(u.type===1){c.strokeStyle='#92400e';c.beginPath();c.arc(u.x+dir*24,y-8,20,-1.1,1.1,dir<0);c.stroke();}
        c.fillStyle='rgba(0,0,0,.5)';rr(c,u.x-26,y-t.r-30,52,8,4);c.fill();
        c.fillStyle='#4ade80';rr(c,u.x-26,y-t.r-30,52*clamp(u.hp/t.hp,0,1),8,4);c.fill();
      });
      c.fillStyle='rgba(2,6,23,.86)';rr(c,228,452,504,76,18);c.fill();
      types.forEach(function(t,i){
        var x=250+i*160;
        c.fillStyle=selected===i?'#f59e0b':'#1e293b';rr(c,x,460,142,60,14);c.fill();
        c.fillStyle=t.color;circ(c,x+30,490,19);c.fill();
        txt(c,t.name,x+88,480,21,'#fff');
        txt(c,'طاقة '+t.cost,x+88,506,18,energy>=t.cost?'#fde047':'#f87171');
      });
      c.fillStyle='rgba(0,0,0,.5)';rr(c,28,452,176,24,12);c.fill();
      c.fillStyle='#a855f7';rr(c,28,452,176*energy/10,24,12);c.fill();
      txt(c,'الطاقة '+Math.floor(energy),116,492,20,'#fff');
      txt(c,'اختر بطاقة ثم انقر مسارًا',W/2,34,24,'#fff');
    }
  };
};

FACTORIES['star-catcher']=function(api){
  var px=W/2,items=[],spawnT=.5;
  return{
    init:function(){px=W/2;items=[];spawnT=.4;},
    pointer:function(type,x){if(type==='move'||type==='down')px=x;},
    key:function(){},
    update:function(dt){
      var sp=640*dt;
      if(api.input.keys.ArrowLeft||api.input.keys.KeyA)px-=sp;
      if(api.input.keys.ArrowRight||api.input.keys.KeyD)px+=sp;
      px=clamp(px,70,W-70);
      spawnT-=dt;
      if(spawnT<=0){
        spawnT=rand(.45,.85);
        items.push({x:rand(50,W-50),y:-30,vy:rand(190,300),rock:Math.random()<(api.slow()?.42:.24),rot:rand(0,6)});
      }
      items=items.filter(function(it){
        it.y+=it.vy*dt;it.rot+=dt*2;
        if(!it.rock&&api.power()&&Math.abs(it.x-px)<230&&it.y>250)it.x+=(px-it.x)*dt*3.2;
        if(it.y>452&&it.y<500&&Math.abs(it.x-px)<78){
          if(it.rock){api.loseLife('صخرة!');api.addScore(-40,px,400);api.shake(10);api.burst(px,462,'#a8a29e',18);}
          else{api.addScore(25*mult(api),it.x,420);api.burst(it.x,462,'#fde047',14);}
          return false;
        }
        return it.y<H+40;
      });
    },
    draw:function(c){
      sky(c,'#0f172a','#312e81');
      for(var i=0;i<80;i++){c.fillStyle='rgba(255,255,255,'+(.25+((i*31)%65)/100)+')';circ(c,(i*149)%W,(i*83)%430,2);c.fill();}
      c.fillStyle='#fef9c3';circ(c,850,82,42);c.fill();
      c.fillStyle='#312e81';circ(c,832,70,38);c.fill();
      c.fillStyle='#1e293b';c.beginPath();c.ellipse(160,560,360,90,0,Math.PI,0);c.fill();
      c.beginPath();c.ellipse(800,570,420,100,0,Math.PI,0);c.fill();
      items.forEach(function(it){
        if(it.rock){
          c.save();c.translate(it.x,it.y);c.rotate(it.rot);c.fillStyle='#78716c';
          c.beginPath();for(var i=0;i<7;i++){var a=i*Math.PI*2/7,r=i%2?20:28;var x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)c.moveTo(x,y);else c.lineTo(x,y);}
          c.closePath();c.fill();c.restore();
        }else starShape(c,it.x,it.y,25,'#fde047');
      });
      if(api.power()){c.strokeStyle='rgba(253,224,71,.55)';c.lineWidth=4;circ(c,px,462,96);c.stroke();}
      c.fillStyle='#b45309';c.beginPath();c.moveTo(px-82,452);c.lineTo(px+82,452);c.lineTo(px+58,512);c.lineTo(px-58,512);c.closePath();c.fill();
      c.fillStyle='#f59e0b';rr(c,px-90,438,180,24,12);c.fill();
      starShape(c,px,484,19,'#fde047');
      txt(c,'التقط النجوم وتجنّب الصخور',W/2,34,25,'#fff');
    }
  };
};

FACTORIES['tower-balance']=function(api){
  var stack,current,falling,camY,colors=['#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#6366f1','#ec4899'];
  function newCurrent(){
    var top=stack[stack.length-1];
    current={w:api.power()?Math.min(260,top.w+36):top.w,y:top.y-118,x:W/2,phase:rand(0,6)};
    falling=null;
  }
  function reset(){
    stack=[{x:W/2-130,w:260,y:478}];camY=0;newCurrent();
  }
  function drop(){
    if(falling||!current)return;
    falling={x:current.x-current.w/2,w:current.w,y:current.y,vy:0};
    current=null;
  }
  return{
    init:reset,
    pointer:function(type){if(type==='down')drop();},
    key:function(code){if(code==='Space'||code==='ArrowDown')drop();},
    update:function(dt){
      var targetCam=Math.max(0,(478-stack[stack.length-1].y)-190);
      camY+=(targetCam-camY)*Math.min(1,dt*4);
      if(current){
        current.phase+=dt*(api.slow()?2.5:api.power()?1.05:1.65);
        current.x=W/2+Math.sin(current.phase)*300;
        var top=stack[stack.length-1];
        current.y=top.y-118;
      }
      if(falling){
        falling.vy+=1500*dt;falling.y+=falling.vy*dt;
        var top=stack[stack.length-1],landY=top.y-46;
        if(falling.y>=landY){
          var left=Math.max(falling.x,top.x),right=Math.min(falling.x+falling.w,top.x+top.w),overlap=right-left;
          if(overlap<34){
            api.loseLife('سقطت الكتلة!');api.shake(9);
          }else{
            var offset=Math.abs((falling.x+falling.w/2)-(top.x+top.w/2));
            var perfect=offset<10;
            var w=perfect?Math.min(260,overlap+22):overlap;
            var x=perfect?(left+right)/2-w/2:left;
            stack.push({x:x,w:w,y:landY});
            var pts=(perfect?80:35+Math.round(overlap/falling.w*35))*mult(api);
            api.addScore(pts,W/2,landY+camY-36,(perfect?'توازن مثالي! +':'+')+pts);
            api.burst((left+right)/2,landY+camY,colors[stack.length%colors.length],16);
          }
          newCurrent();
        }
      }
    },
    draw:function(c){
      sky(c,'#7dd3fc','#fef9c3');
      circ(c,104,84,44);c.fillStyle='#fde047';c.fill();
      for(var i=0;i<6;i++){
        var cy=((i*151+camY*.25)%(H+100)+H+100)%(H+100)-50;
        c.fillStyle='rgba(255,255,255,.88)';c.beginPath();c.ellipse((i*197)%W,cy,62,23,0,0,Math.PI*2);c.fill();
      }
      c.fillStyle='#166534';c.fillRect(0,524,W,16);
      stack.forEach(function(b,i){
        var y=b.y+camY;
        if(y>H+60||y<-80)return;
        c.fillStyle=colors[i%colors.length];rr(c,b.x,y,b.w,46,9);c.fill();
        c.fillStyle='rgba(255,255,255,.28)';rr(c,b.x+6,y+6,Math.max(0,b.w-12),12,6);c.fill();
        c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;rr(c,b.x,y,b.w,46,9);c.stroke();
      });
      var top=stack[stack.length-1];
      c.strokeStyle='rgba(15,23,42,.35)';c.setLineDash([8,10]);c.lineWidth=3;
      c.beginPath();c.moveTo(top.x,top.y+camY);c.lineTo(top.x,top.y+camY-150);c.stroke();
      c.beginPath();c.moveTo(top.x+top.w,top.y+camY);c.lineTo(top.x+top.w,top.y+camY-150);c.stroke();
      c.setLineDash([]);
      if(current){
        var y=current.y+camY;
        c.strokeStyle='#334155';c.lineWidth=5;c.beginPath();c.moveTo(current.x,0);c.lineTo(current.x,y);c.stroke();
        c.fillStyle=colors[stack.length%colors.length];rr(c,current.x-current.w/2,y,current.w,46,9);c.fill();
        c.fillStyle='rgba(255,255,255,.3)';rr(c,current.x-current.w/2+6,y+6,current.w-12,12,6);c.fill();
      }
      if(falling){
        c.fillStyle=colors[stack.length%colors.length];rr(c,falling.x,falling.y+camY,falling.w,46,9);c.fill();
      }
      txt(c,'انقر أو اضغط مسافة لإسقاط الكتلة — الطوابق: '+(stack.length-1),W/2,34,24,'#075985');
    }
  };
};

/* ================= صور بطاقات الألعاب ================= */
function drawThumb(c,id,w,h){
  c.save();c.scale(w/960,h/540);
  var scenes={
    'slingshot':function(){sky(c,'#f59e0b','#7c2d12');ground(c,430,'#14532d');
      c.strokeStyle='#78350f';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(240,450);c.lineTo(240,300);c.stroke();
      c.beginPath();c.moveTo(240,320);c.lineTo(190,240);c.stroke();c.beginPath();c.moveTo(240,320);c.lineTo(290,240);c.stroke();
      c.fillStyle='#dc2626';circ(c,240,268,52);c.fill();c.fillStyle='#f59e0b';c.beginPath();c.moveTo(286,268);c.lineTo(330,284);c.lineTo(286,300);c.closePath();c.fill();
      [640,760].forEach(function(x,i){for(var j=0;j<3-i;j++){c.fillStyle='#d6a35c';rr(c,x,360-j*86,96,80,10);c.fill();}});
      c.fillStyle='#ec4899';circ(c,560,150,54);c.fill();starShape(c,560,150,24,'#fde047');},
    'garden-defense':function(){sky(c,'#7dd3fc','#dcfce7');
      [150,300,450].forEach(function(y,i){c.fillStyle=i%2?'#4ade80':'#22c55e';c.fillRect(0,y-70,W,140);});
      [240,430].forEach(function(x){[150,300,450].forEach(function(y){
        c.fillStyle='#15803d';circ(c,x,y-30,48);c.fill();c.strokeStyle='#052e16';c.lineWidth=6;c.stroke();c.fillStyle='#166534';rr(c,x+26,y-48,58,34,16);c.fill();c.fillStyle='#fff';circ(c,x-14,y-44,13);c.fill();});});
      [730,840].forEach(function(x,i){var y=[220,380][i];c.fillStyle='#65a30d';rr(c,x-46,y-80,92,140,36);c.fill();
        c.fillStyle='#ecfccb';circ(c,x-18,y-42,15);c.fill();circ(c,x+20,y-42,15);c.fill();});
      c.fillStyle='#facc15';circ(c,120,90,42);c.fill();},
    'candy-rope':function(){sky(c,'#312e81','#0f766e');ground(c,470,'#134e4a');
      c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(360,40);c.lineTo(470,270);c.stroke();
      c.beginPath();c.moveTo(650,40);c.lineTo(470,270);c.stroke();
      c.fillStyle='#ec4899';circ(c,470,300,72);c.fill();c.strokeStyle='#fff';c.lineWidth=16;
      c.beginPath();c.arc(470,300,42,0,4);c.stroke();
      starShape(c,620,400,42,'#fde047');starShape(c,470,430,34,'#fde047');
      c.fillStyle='#b45309';c.beginPath();c.moveTo(700,420);c.lineTo(880,420);c.lineTo(840,510);c.lineTo(740,510);c.closePath();c.fill();},
    'fruit-slice':function(){sky(c,'#451a03','#78350f');
      [[280,300,'#ef4444'],[520,210,'#f97316'],[730,340,'#84cc16']].forEach(function(f){
        c.fillStyle=f[2];circ(c,f[0],f[1],92);c.fill();c.fillStyle='rgba(255,255,255,.55)';circ(c,f[0],f[1],62);c.fill();
        c.fillStyle='#166534';c.beginPath();c.ellipse(f[0]+30,f[1]-102,42,18,-.5,0,Math.PI*2);c.fill();});
      c.strokeStyle='#e0f2fe';c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(150,470);c.quadraticCurveTo(480,180,820,90);c.stroke();
      c.fillStyle='#111827';circ(c,150,140,58);c.fill();txt(c,'!',150,142,64,'#f87171');},
    'flow-connect':function(){sky(c,'#111827','#1e3a8a');
      var cols=['#ef4444','#3b82f6','#22c55e','#eab308'];
      for(var x=0;x<5;x++)for(var y=0;y<5;y++){c.strokeStyle='rgba(148,163,184,.5)';c.lineWidth=4;rr(c,230+x*104,30+y*96,92,84,16);c.stroke();}
      cols.forEach(function(col,i){
        c.strokeStyle=col;c.lineWidth=34;c.lineCap='round';c.beginPath();
        c.moveTo(276,72+i*96);c.lineTo(276+((i*173)%320),72+i*96);c.lineTo(276+((i*173)%320),72+((i+1)%4)*96);c.stroke();
        c.fillStyle=col;circ(c,276,72+i*96,34);c.fill();circ(c,276+((i*173)%320),72+((i+1)%4)*96,34);c.fill();});},
    'vertical-jumper':function(){sky(c,'#38bdf8','#bae6fd');
      [[160,430,260],[520,330,240],[260,220,220],[600,110,230]].forEach(function(p){
        c.fillStyle='#22c55e';rr(c,p[0],p[1],p[2],34,17);c.fill();});
      starShape(c,760,240,40,'#fde047');starShape(c,360,120,34,'#fde047');
      c.fillStyle='#f97316';circ(c,430,285,54);c.fill();
      c.fillStyle='#fff';circ(c,412,268,15);c.fill();circ(c,450,268,15);c.fill();},
    'traffic-rider':function(){sky(c,'#f97316','#312e81');circ(c,480,150,80);c.fillStyle='#fde68a';c.fill();
      c.fillStyle='#334155';c.beginPath();c.moveTo(400,210);c.lineTo(560,210);c.lineTo(800,540);c.lineTo(160,540);c.closePath();c.fill();
      c.fillStyle='#fde047';rr(c,468,300,24,70,10);c.fill();rr(c,462,430,36,90,12);c.fill();
      c.fillStyle='#3b82f6';rr(c,610,300,150,110,22);c.fill();c.fillStyle='#bae6fd';rr(c,638,318,94,42,12);c.fill();
      c.fillStyle='#dc2626';rr(c,420,400,120,110,36);c.fill();c.fillStyle='#facc15';circ(c,480,378,46);c.fill();},
    'galaxy-defense':function(){sky(c,'#020617','#1e1b4b');
      for(var i=0;i<50;i++){c.fillStyle='#fff';circ(c,(i*173)%W,(i*97)%420,3);c.fill();}
      c.fillStyle='#0ea5e9';c.beginPath();c.ellipse(480,760,620,360,0,Math.PI,0);c.fill();
      c.fillStyle='#e2e8f0';c.beginPath();c.moveTo(480,190);c.quadraticCurveTo(540,300,560,410);c.lineTo(400,410);c.quadraticCurveTo(420,300,480,190);c.fill();
      c.fillStyle='#2563eb';c.beginPath();c.moveTo(420,350);c.lineTo(330,440);c.lineTo(420,440);c.closePath();c.fill();
      c.beginPath();c.moveTo(540,350);c.lineTo(630,440);c.lineTo(540,440);c.closePath();c.fill();
      c.fillStyle='#78716c';circ(c,210,150,62);c.fill();circ(c,760,210,48);c.fill();
      c.fillStyle='#fde047';rr(c,472,90,16,56,8);c.fill();},
    'flip-diving':function(){sky(c,'#38bdf8','#e0f2fe');
      c.fillStyle='#78716c';c.beginPath();c.moveTo(0,540);c.lineTo(0,210);c.lineTo(300,190);c.lineTo(300,540);c.closePath();c.fill();
      c.fillStyle='#0ea5e9';c.fillRect(300,440,660,100);
      c.strokeStyle='#b45309';c.lineWidth=22;c.lineCap='round';
      c.beginPath();c.moveTo(520,250);c.lineTo(580,320);c.stroke();
      c.beginPath();c.moveTo(545,282);c.lineTo(640,250);c.stroke();
      c.beginPath();c.moveTo(580,320);c.lineTo(640,390);c.stroke();
      c.fillStyle='#fbbf24';circ(c,500,228,34);c.fill();
      c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=7;
      [420,600,780].forEach(function(x){c.beginPath();c.arc(x,472,48,Math.PI,0);c.stroke();});},
    'unit-arena':function(){sky(c,'#14532d','#052e16');
      [180,370].forEach(function(y){c.fillStyle='#d6a35c';rr(c,90,y-58,780,116,54);c.fill();});
      [[90,'#2563eb'],[780,'#dc2626']].forEach(function(t){
        c.fillStyle='#475569';rr(c,t[0],110,100,340,18);c.fill();
        c.fillStyle=t[1];c.beginPath();c.moveTo(t[0]-14,124);c.lineTo(t[0]+50,42);c.lineTo(t[0]+114,124);c.closePath();c.fill();});
      [[300,180,'#2563eb'],[430,370,'#059669'],[650,180,'#be123c'],[560,370,'#be123c']].forEach(function(u){
        c.fillStyle=u[2];circ(c,u[0],u[1],46);c.fill();c.fillStyle='#fde68a';circ(c,u[0],u[1]-58,24);c.fill();});},
    'star-catcher':function(){sky(c,'#0f172a','#312e81');
      for(var i=0;i<46;i++){c.fillStyle='#fff';circ(c,(i*149)%W,(i*83)%400,3);c.fill();}
      [[240,150],[470,90],[700,190],[360,300],[620,330]].forEach(function(p){starShape(c,p[0],p[1],46,'#fde047');});
      c.fillStyle='#78716c';circ(c,810,110,52);c.fill();
      c.fillStyle='#b45309';c.beginPath();c.moveTo(330,420);c.lineTo(630,420);c.lineTo(570,530);c.lineTo(390,530);c.closePath();c.fill();
      c.fillStyle='#f59e0b';rr(c,316,398,328,40,20);c.fill();},
    'tower-balance':function(){sky(c,'#7dd3fc','#fef9c3');
      var cols=['#ef4444','#f97316','#eab308','#22c55e','#06b6d4'];
      cols.forEach(function(col,i){
        var w=360-i*34,x=480-w/2+((i%2)?26:-18);
        c.fillStyle=col;rr(c,x,452-i*82,w,76,14);c.fill();});
      c.strokeStyle='#334155';c.lineWidth=8;c.beginPath();c.moveTo(560,0);c.lineTo(560,54);c.stroke();
      c.fillStyle='#ec4899';rr(c,440,54,240,70,14);c.fill();}
  };
  (scenes[id]||scenes['slingshot'])();
  c.restore();
}

/* ================= تهيئة وروابط مباشرة ================= */
loadBank();
renderCats();
renderGrid();
updateBankInfo();
scormInit();
$('gameIds').textContent='معرّفات الألعاب: '+GAMES.map(function(g){return g.id;}).join('، ');
(function(){
  var params=new URLSearchParams(window.location.search);
  var gameId=params.get('game')||window.__DEFAULT_GAME||'';
  var embed=params.get('embed')==='1';
  if(embed)document.body.classList.add('embed');
  var meta=GAMES.find(function(g){return g.id===gameId;});
  if(!meta)return;
  if(embed){
    if(!$('studentName').value)$('studentName').value='طالب';
    startRound(meta.id);
  }else{
    var cards=document.querySelectorAll('.gameCard');
    var idx=GAMES.indexOf(meta);
    if(cards[idx]){
      cards[idx].style.outline='4px solid var(--accent)';
      setTimeout(function(){cards[idx].scrollIntoView({behavior:'smooth',block:'center'});},350);
    }
    toast('اللعبة المطلوبة: '+meta.title+' — أدخل الاسم ثم اضغط «العب الآن».');
  }
})();