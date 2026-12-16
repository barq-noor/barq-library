'use strict';
/* ================= الألعاب ١-٤ ================= */
function sky(c,top,bottom){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bottom);c.fillStyle=g;c.fillRect(0,0,W,H);}
function ground(c,y,color){c.fillStyle=color;c.fillRect(0,y,W,H-y);}
function starShape(c,x,y,r,color){c.fillStyle=color;c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;var px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fill();}
function mult(api){return api.power()?2:1;}

FACTORIES['slingshot']=function(api){
  var anchor={x:190,y:370},stone,state,angle=-0.7,power=620,blocks=[],balloons=[],flyT=0;
  function build(){
    blocks=[];balloons=[];
    [[640,3],[790,4],[880,2]].forEach(function(t){
      for(var i=0;i<t[1];i++)blocks.push({x:t[0],y:452-i*52,w:64,h:50,vy:0,rot:0,hit:false});
    });
    for(var i=0;i<3;i++)balloons.push({x:600+i*130,y:120+i*36,r:30,phase:rand(0,6),alive:true});
  }
  function resetStone(){stone={x:anchor.x,y:anchor.y,vx:0,vy:0,r:24};state='ready';flyT=0;}
  function launch(vx,vy){stone.vx=vx;stone.vy=vy;state='flying';flyT=0;}
  return{
    init:function(){build();resetStone();},
    onSegment:function(){if(blocks.every(function(b){return b.hit;}))build();},
    pointer:function(type,x,y){
      if(state==='ready'&&type==='down'&&dist(x,y,stone.x,stone.y)<90)state='aiming';
      if(state==='aiming'&&(type==='move'||type==='down')){
        var dx=x-anchor.x,dy=y-anchor.y,d=Math.hypot(dx,dy);
        if(d>130){dx*=130/d;dy*=130/d;}
        stone.x=anchor.x+dx;stone.y=anchor.y+dy;
      }
      if(state==='aiming'&&type==='up'){
        var vx=(anchor.x-stone.x)*5.2,vy=(anchor.y-stone.y)*5.2;
        if(Math.hypot(vx,vy)<160){resetStone();return;}
        launch(vx,vy);
      }
    },
    key:function(code){
      if(state!=='ready')return;
      if(code==='ArrowUp')angle=clamp(angle-.06,-1.25,-.15);
      if(code==='ArrowDown')angle=clamp(angle+.06,-1.25,-.15);
      if(code==='ArrowRight')power=clamp(power+40,320,980);
      if(code==='ArrowLeft')power=clamp(power-40,320,980);
      if(code==='Space')launch(Math.cos(angle)*power,Math.sin(angle)*power);
    },
    update:function(dt){
      balloons.forEach(function(b){b.phase+=dt*1.6;});
      if(state==='ready'){
        var wob=api.slow()?Math.sin(api.time*14)*7:0;
        stone.x=anchor.x+Math.cos(angle)*46+wob;stone.y=anchor.y+Math.sin(angle)*46;
      }
      if(state==='flying'){
        flyT+=dt;stone.vy+=880*dt;stone.x+=stone.vx*dt;stone.y+=stone.vy*dt;
        if(api.power())api.burst(stone.x,stone.y,'#fb923c',2);
        blocks.forEach(function(b){
          if(!b.hit&&stone.x+stone.r>b.x-b.w/2&&stone.x-stone.r<b.x+b.w/2&&stone.y+stone.r>b.y-b.h/2&&stone.y-stone.r<b.y+b.h/2){
            b.hit=true;b.vy=-160;b.rot=rand(-2,2);
            api.addScore(50*mult(api),b.x,b.y-40);api.burst(b.x,b.y,'#d6a35c',14);api.shake(6);
            stone.vx*=.45;stone.vy*=.6;
          }
        });
        balloons.forEach(function(b){
          var by=b.y+Math.sin(b.phase)*14;
          if(b.alive&&dist(stone.x,stone.y,b.x,by)<b.r+stone.r){
            b.alive=false;api.addScore(60*mult(api),b.x,by-40);api.burst(b.x,by,'#f472b6',20);
          }
        });
        if(stone.y>478){stone.y=478;stone.vy*=-.42;stone.vx*=.72;if(Math.abs(stone.vy)<70)flyT=Math.max(flyT,3.4);}
        if(flyT>3.6||stone.x>W+60||stone.x<-60){
          if(blocks.every(function(b){return b.hit;})&&balloons.every(function(b){return !b.alive;})){api.addScore(200,W/2,150,'أكملت المشهد +200');build();}
          resetStone();
        }
      }
      blocks.forEach(function(b){if(b.hit&&b.y<500){b.vy+=700*dt;b.y+=b.vy*dt;b.x+=b.rot*46*dt;}});
    },
    draw:function(c){
      sky(c,'#f59e0b','#7c2d12');circ(c,830,92,52);c.fillStyle='#fde68a';c.fill();
      c.fillStyle='#9a3412';c.beginPath();c.ellipse(180,520,420,120,0,Math.PI,0);c.fill();
      c.fillStyle='#166534';c.beginPath();c.ellipse(760,540,520,130,0,Math.PI,0);c.fill();
      ground(c,478,'#14532d');
      blocks.forEach(function(b){
        c.save();c.translate(b.x,b.y);c.rotate(b.hit?b.rot*.25:0);
        c.fillStyle=b.hit?'#a16207':'#d6a35c';rr(c,-b.w/2,-b.h/2,b.w,b.h,7);c.fill();
        c.strokeStyle='#92400e';c.lineWidth=3;c.stroke();
        c.beginPath();c.moveTo(-b.w/2,0);c.lineTo(b.w/2,0);c.stroke();c.restore();
      });
      balloons.forEach(function(b){
        if(!b.alive)return;var by=b.y+Math.sin(b.phase)*14;
        c.fillStyle='#ec4899';circ(c,b.x,by,b.r);c.fill();
        c.fillStyle='rgba(255,255,255,.5)';circ(c,b.x-10,by-10,9);c.fill();
        starShape(c,b.x,by,13,'#fde047');
        c.strokeStyle='rgba(255,255,255,.7)';c.beginPath();c.moveTo(b.x,by+b.r);c.quadraticCurveTo(b.x+8,by+b.r+22,b.x,by+b.r+40);c.stroke();
      });
      c.strokeStyle='#78350f';c.lineWidth=13;c.lineCap='round';
      c.beginPath();c.moveTo(anchor.x,478);c.lineTo(anchor.x,anchor.y+18);c.stroke();
      c.beginPath();c.moveTo(anchor.x,anchor.y+24);c.lineTo(anchor.x-24,anchor.y-14);c.stroke();
      c.beginPath();c.moveTo(anchor.x,anchor.y+24);c.lineTo(anchor.x+24,anchor.y-14);c.stroke();
      if(state==='aiming'||state==='ready'){
        c.strokeStyle='#451a03';c.lineWidth=6;
        c.beginPath();c.moveTo(anchor.x-24,anchor.y-14);c.lineTo(stone.x,stone.y);c.lineTo(anchor.x+24,anchor.y-14);c.stroke();
        if(state==='aiming'){
          c.fillStyle='rgba(255,255,255,.85)';
          var vx=(anchor.x-stone.x)*5.2,vy=(anchor.y-stone.y)*5.2,px=stone.x,py=stone.y;
          for(var i=0;i<14;i++){px+=vx*.09;py+=vy*.09;vy+=880*.09;circ(c,px,py,4);c.fill();}
        }
      }
      c.fillStyle=api.power()?'#f97316':'#dc2626';circ(c,stone.x,stone.y,stone.r);c.fill();
      c.fillStyle='#fff';circ(c,stone.x+8,stone.y-6,8);c.fill();circ(c,stone.x-8,stone.y-6,8);c.fill();
      c.fillStyle='#111827';circ(c,stone.x+9,stone.y-6,3.5);c.fill();circ(c,stone.x-7,stone.y-6,3.5);c.fill();
      c.fillStyle='#f59e0b';c.beginPath();c.moveTo(stone.x+20,stone.y+2);c.lineTo(stone.x+36,stone.y+8);c.lineTo(stone.x+20,stone.y+14);c.closePath();c.fill();
      txt(c,'اسحب وأفلت للإطلاق',190,512,22,'#fff');
    }
  };
};

FACTORIES['garden-defense']=function(api){
  var lanes=[168,292,416],plants=[],ghouls=[],peas=[],suns=[],sun=125,spawnT=1,sunT=2;
  function plantAt(lane){
    var cols=[205,325,445];
    for(var i=0;i<cols.length;i++){
      if(!plants.some(function(p){return p.lane===lane&&p.x===cols[i];})){
        var cost=api.power()?0:50;
        if(sun<cost){api.float('تحتاج شمسًا أكثر',cols[i],lanes[lane]-70,'#fde047');return;}
        sun-=cost;plants.push({lane:lane,x:cols[i],cool:rand(.2,.8)});api.burst(cols[i],lanes[lane],'#4ade80',10);return;
      }
    }
    api.float('المسار ممتلئ',325,lanes[lane]-70,'#fff');
  }
  return{
    init:function(){plants=[];ghouls=[];peas=[];suns=[];sun=125;spawnT=1.2;sunT=1.5;},
    pointer:function(type,x,y){
      if(type!=='down')return;
      for(var i=suns.length-1;i>=0;i--)if(dist(x,y,suns[i].x,suns[i].y)<44){sun+=25;api.float('+25 شمس',suns[i].x,suns[i].y-30,'#fde047');suns.splice(i,1);return;}
      var lane=0,best=1e9;lanes.forEach(function(ly,i){if(Math.abs(y-ly)<best){best=Math.abs(y-ly);lane=i;}});
      if(best<72)plantAt(lane);
    },
    key:function(code){var m={Digit1:0,Digit2:1,Digit3:2};if(m[code]!==undefined)plantAt(m[code]);},
    update:function(dt){
      spawnT-=dt;sunT-=dt;
      if(spawnT<=0){spawnT=rand(2.2,3.6)*(api.slow()?.65:1);ghouls.push({lane:Math.floor(rand(0,3)),x:W+40,hp:3+Math.floor(api.time/45),speed:rand(26,38)*(api.slow()?1.55:1),wob:rand(0,6)});}
      if(sunT<=0){sunT=rand(3.5,5.5);suns.push({x:rand(160,880),y:-30,ty:rand(120,430)});}
      suns.forEach(function(s){if(s.y<s.ty)s.y+=55*dt;});
      plants.forEach(function(p){
        p.cool-=dt;
        var target=ghouls.some(function(g){return g.lane===p.lane&&g.x>p.x&&g.x<W+30;});
        if(target&&p.cool<=0){p.cool=api.power()?.65:1.25;peas.push({lane:p.lane,x:p.x+34,y:lanes[p.lane]-26});}
      });
      peas=peas.filter(function(p){
        p.x+=430*dt;
        for(var i=0;i<ghouls.length;i++){var g=ghouls[i];
          if(g.lane===p.lane&&Math.abs(g.x-p.x)<34&&Math.abs(lanes[g.lane]-24-p.y)<52){
            g.hp--;api.burst(p.x,p.y,'#86efac',6);
            if(g.hp<=0){api.addScore(40*mult(api),g.x,lanes[g.lane]-80);api.burst(g.x,lanes[g.lane]-24,'#a3e635',18);ghouls.splice(i,1);}
            return false;
          }}
        return p.x<W+30;
      });
      ghouls=ghouls.filter(function(g){
        g.wob+=dt*6;
        var blocked=plants.some(function(p){return p.lane===g.lane&&Math.abs(p.x-g.x)<58;});
        if(!blocked)g.x-=g.speed*dt;
        else if(Math.random()<dt*.25){plants=plants.filter(function(p){return !(p.lane===g.lane&&Math.abs(p.x-g.x)<58);});api.float('أُكلت نبتة!',g.x,lanes[g.lane]-84,'#f87171');}
        if(g.x<96){api.loseLife('وصل غازٍ إلى البيت!');return false;}
        return true;
      });
    },
    draw:function(c){
      sky(c,'#7dd3fc','#dcfce7');
      lanes.forEach(function(y,i){c.fillStyle=i%2?'#4ade80':'#22c55e';c.fillRect(0,y-58,W,116);});
      c.fillStyle='#fef3c7';rr(c,8,120,86,330,12);c.fill();c.fillStyle='#b45309';
      c.beginPath();c.moveTo(0,128);c.lineTo(52,72);c.lineTo(104,128);c.closePath();c.fill();
      c.fillStyle='#92400e';rr(c,34,330,38,120,8);c.fill();
      [205,325,445].forEach(function(x){lanes.forEach(function(y){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;rr(c,x-46,y-46,92,92,14);c.stroke();});});
      plants.forEach(function(p){
        var y=lanes[p.lane];
        c.strokeStyle='#15803d';c.lineWidth=9;c.beginPath();c.moveTo(p.x,y+38);c.quadraticCurveTo(p.x+8,y,p.x,y-24);c.stroke();
        c.fillStyle='#16a34a';c.beginPath();c.ellipse(p.x-22,y+28,24,11,-.5,0,Math.PI*2);c.fill();
        c.beginPath();c.ellipse(p.x+22,y+28,24,11,.5,0,Math.PI*2);c.fill();
        c.fillStyle='#22c55e';circ(c,p.x,y-34,27);c.fill();
        c.fillStyle='#15803d';rr(c,p.x+14,y-45,34,20,10);c.fill();
        c.fillStyle='#052e16';circ(c,p.x+34,y-35,7);c.fill();
        c.fillStyle='#fff';circ(c,p.x-7,y-42,7);c.fill();c.fillStyle='#111';circ(c,p.x-5,y-42,3);c.fill();
      });
      peas.forEach(function(p){c.fillStyle='#84cc16';circ(c,p.x,p.y,11);c.fill();c.fillStyle='#d9f99d';circ(c,p.x-3,p.y-3,4);c.fill();});
      ghouls.forEach(function(g){
        var y=lanes[g.lane]+Math.sin(g.wob)*3;
        c.fillStyle='#65a30d';rr(c,g.x-27,y-58,54,86,22);c.fill();
        c.fillStyle='#3f6212';rr(c,g.x-24,y+22,18,34,8);c.fill();rr(c,g.x+7,y+22,18,34,8);c.fill();
        c.fillStyle='#ecfccb';circ(c,g.x-11,y-34,9);c.fill();circ(c,g.x+12,y-34,9);c.fill();
        c.fillStyle='#111';circ(c,g.x-13,y-34,4);c.fill();circ(c,g.x+10,y-34,4);c.fill();
        c.strokeStyle='#365314';c.lineWidth=4;c.beginPath();c.arc(g.x,y-12,13,.15*Math.PI,.85*Math.PI);c.stroke();
        for(var i=0;i<g.hp;i++){c.fillStyle='#ef4444';circ(c,g.x-16+i*16,y-74,6);c.fill();}
      });
      suns.forEach(function(s){
        c.save();c.translate(s.x,s.y);c.rotate(api.time);
        c.fillStyle='#facc15';for(var i=0;i<8;i++){c.rotate(Math.PI/4);rr(c,-5,-38,10,20,5);c.fill();}
        circ(c,0,0,25);c.fillStyle='#fde047';c.fill();c.restore();
      });
      c.fillStyle='rgba(8,47,73,.82)';rr(c,716,18,226,52,16);c.fill();
      txt(c,'الشمس: '+sun,829,45,27,'#fde047');
      txt(c,'انقر مسارًا للزرع (٥٠ شمسًا)',480,518,21,'#14532d');
    }
  };
};

FACTORIES['candy-rope']=function(api){
  var layouts=[
    {anchors:[{x:480,y:70}],candy:{x:480,y:300},len:[230],stars:[{x:480,y:390},{x:560,y:440},{x:640,y:470}],basket:{x:700,y:478}},
    {anchors:[{x:300,y:70},{x:640,y:70}],candy:{x:470,y:310},len:[300,300],stars:[{x:470,y:400},{x:580,y:450},{x:690,y:470}],basket:{x:760,y:478}},
    {anchors:[{x:240,y:70},{x:520,y:60}],candy:{x:380,y:290},len:[270,270],stars:[{x:500,y:380},{x:620,y:440},{x:740,y:470}],basket:{x:800,y:478}}
  ];
  var li=0,pos,prev,ropes,stars,restT=0;
  function load(i){
    li=i%layouts.length;var L=layouts[li];
    pos={x:L.candy.x,y:L.candy.y};prev={x:pos.x,y:pos.y};
    ropes=L.anchors.map(function(a,j){return{ax:a.x,ay:a.y,len:L.len[j],cut:false};});
    stars=L.stars.map(function(s){return{x:s.x,y:s.y,got:false};});
    if(api.power())stars.push({x:pos.x+90,y:pos.y+110,got:false});
    restT=0;
  }
  function segInt(x1,y1,x2,y2,x3,y3,x4,y4){
    var d=(x2-x1)*(y4-y3)-(y2-y1)*(x4-x3);if(!d)return false;
    var t=((x3-x1)*(y4-y3)-(y3-y1)*(x4-x3))/d,u=((x3-x1)*(y2-y1)-(y3-y1)*(x2-x1))/d;
    return t>=0&&t<=1&&u>=0&&u<=1;
  }
  function cutCheck(x1,y1,x2,y2){
    ropes.forEach(function(r){
      if(!r.cut&&segInt(x1,y1,x2,y2,r.ax,r.ay,pos.x,pos.y)){r.cut=true;api.burst((r.ax+pos.x)/2,(r.ay+pos.y)/2,'#fff',10);api.float('قُطع الحبل!',pos.x,pos.y-56,'#fff');}
    });
  }
  return{
    init:function(){load(0);},
    pointer:function(type,x,y,ox,oy){if(type==='move'&&api.input.down)cutCheck(ox,oy,x,y);},
    key:function(code){
      if(code==='KeyC'){var r=ropes.find(function(r){return!r.cut;});if(r){r.cut=true;api.float('قُطع الحبل!',pos.x,pos.y-56,'#fff');}}
      if(code==='ArrowLeft')prev.x+=7;
      if(code==='ArrowRight')prev.x-=7;
    },
    update:function(dt){
      var vx=(pos.x-prev.x)*.995,vy=(pos.y-prev.y)*.995;
      prev.x=pos.x;prev.y=pos.y;
      pos.x+=vx+(api.slow()?-260*dt*dt*8:0);
      pos.y+=vy+980*dt*dt;
      for(var k=0;k<3;k++)ropes.forEach(function(r){
        if(r.cut)return;
        var dx=pos.x-r.ax,dy=pos.y-r.ay,d=Math.hypot(dx,dy);
        if(d>r.len){pos.x=r.ax+dx/d*r.len;pos.y=r.ay+dy/d*r.len;}
      });
      stars.forEach(function(s){
        if(s.got)return;
        if(api.power()&&dist(pos.x,pos.y,s.x,s.y)<190){s.x+=(pos.x-s.x)*dt*2.4;s.y+=(pos.y-s.y)*dt*2.4;}
        if(dist(pos.x,pos.y,s.x,s.y)<46){s.got=true;api.addScore(50*mult(api),s.x,s.y-34);api.burst(s.x,s.y,'#fde047',14);}
      });
      var b=layouts[li].basket;
      if(Math.abs(pos.x-b.x)<58&&pos.y>b.y-52&&pos.y<b.y+30){
        api.addScore(150*mult(api),b.x,b.y-110,'وصلت الحلوى +'+(150*mult(api)));api.burst(b.x,b.y-40,'#f472b6',30);load(li+1);return;
      }
      if(pos.y>H+50){api.loseLife('سقطت الحلوى!');load(li);return;}
      if(ropes.every(function(r){return r.cut;})&&pos.y>492&&Math.abs(vx)<1.2){restT+=dt;if(restT>1.4){api.float('حاول مرة أخرى',W/2,180,'#fff');load(li);}}
    },
    draw:function(c){
      sky(c,'#312e81','#0f766e');
      for(var i=0;i<46;i++){c.fillStyle='rgba(255,255,255,'+(.25+((i*37)%50)/100)+')';circ(c,(i*173)%W,(i*97)%330,2);c.fill();}
      ground(c,500,'#134e4a');
      var b=layouts[li].basket;
      c.fillStyle='#b45309';c.beginPath();c.moveTo(b.x-62,b.y-34);c.lineTo(b.x+62,b.y-34);c.lineTo(b.x+44,b.y+30);c.lineTo(b.x-44,b.y+30);c.closePath();c.fill();
      c.fillStyle='#f59e0b';rr(c,b.x-68,b.y-46,136,20,9);c.fill();
      txt(c,'السلة',b.x,b.y+2,24,'#fff');
      stars.forEach(function(s){if(!s.got)starShape(c,s.x,s.y,24,'#fde047');});
      ropes.forEach(function(r){
        c.fillStyle='#f8fafc';circ(c,r.ax,r.ay,12);c.fill();
        if(!r.cut){c.strokeStyle='#f8fafc';c.lineWidth=4;c.beginPath();c.moveTo(r.ax,r.ay);c.lineTo(pos.x,pos.y);c.stroke();}
      });
      c.save();c.translate(pos.x,pos.y);c.rotate(api.time*1.4);
      c.fillStyle='#ec4899';circ(c,0,0,36);c.fill();
      c.strokeStyle='#fff';c.lineWidth=9;
      for(var i=0;i<3;i++){c.beginPath();c.arc(0,0,12+i*10,i*2.1,i*2.1+3.6);c.stroke();}
      c.restore();
      txt(c,'مرّر عبر الحبل لقطعه في اللحظة المناسبة',W/2,34,24,'#fff');
    }
  };
};

FACTORIES['fruit-slice']=function(api){
  var items=[],spawnT=.4,blade={x:W/2,y:H/2},trail=[];
  var kinds=[{c:'#ef4444',i:'#fecaca'},{c:'#f97316',i:'#ffedd5'},{c:'#84cc16',i:'#ecfccb'},{c:'#eab308',i:'#fef9c3'},{c:'#a855f7',i:'#f3e8ff'}];
  function sliceAt(x1,y1,x2,y2){
    items.forEach(function(it){
      if(it.sliced)return;
      var d=Math.abs((y2-y1)*it.x-(x2-x1)*it.y+x2*y1-y2*x1)/Math.max(1,Math.hypot(y2-y1,x2-x1));
      var within=it.x>=Math.min(x1,x2)-it.r&&it.x<=Math.max(x1,x2)+it.r&&it.y>=Math.min(y1,y2)-it.r&&it.y<=Math.max(y1,y2)+it.r;
      if(d<it.r&&within){
        it.sliced=true;
        if(it.bomb){api.loseLife('قنبلة!');api.addScore(-50,it.x,it.y-50);api.burst(it.x,it.y,'#f97316',30);api.shake(14);}
        else{var pts=(it.gold?60:20)*mult(api);api.addScore(pts,it.x,it.y-44);api.burst(it.x,it.y,it.kind.c,18);}
      }
    });
  }
  return{
    init:function(){items=[];spawnT=.3;trail=[];},
    pointer:function(type,x,y,ox,oy){
      blade.x=x;blade.y=y;
      if(type==='move'){trail.push({x:x,y:y,life:.16});if(Math.hypot(x-ox,y-oy)>7)sliceAt(ox,oy,x,y);}
    },
    key:function(){},
    update:function(dt){
      var sp=620*dt;
      if(api.input.keys.ArrowLeft)blade.x-=sp;
      if(api.input.keys.ArrowRight)blade.x+=sp;
      if(api.input.keys.ArrowUp)blade.y-=sp;
      if(api.input.keys.ArrowDown)blade.y+=sp;
      blade.x=clamp(blade.x,20,W-20);blade.y=clamp(blade.y,20,H-20);
      if(api.input.keys.ArrowLeft||api.input.keys.ArrowRight||api.input.keys.ArrowUp||api.input.keys.ArrowDown){
        trail.push({x:blade.x,y:blade.y,life:.16});sliceAt(blade.x-26,blade.y,blade.x+26,blade.y);
      }
      spawnT-=dt;
      if(spawnT<=0){
        spawnT=rand(.55,1.05);
        var n=1+Math.floor(rand(0,3));
        for(var i=0;i<n;i++){
          var bomb=Math.random()<(api.slow()?.3:.15);
          items.push({x:rand(90,W-90),y:H+50,vx:rand(-130,130),vy:rand(-860,-700),r:bomb?34:40,bomb:bomb,gold:!bomb&&api.power()&&Math.random()<.35,kind:kinds[Math.floor(rand(0,kinds.length))],rot:rand(0,6),sliced:false});
        }
      }
      items=items.filter(function(it){
        it.vy+=760*dt;it.x+=it.vx*dt;it.y+=it.vy*dt;it.rot+=dt*2.4;
        if(it.sliced){it.y+=420*dt;return it.y<H+90;}
        return it.y<H+90||it.vy<0;
      });
      trail=trail.filter(function(t){t.life-=dt;return t.life>0;});
    },
    draw:function(c){
      sky(c,'#451a03','#78350f');
      for(var i=0;i<8;i++){c.fillStyle=i%2?'rgba(255,255,255,.045)':'rgba(0,0,0,.08)';c.fillRect(i*120,0,120,H);}
      items.forEach(function(it){
        c.save();c.translate(it.x,it.y);c.rotate(it.rot);
        if(it.sliced)c.globalAlpha=.75;
        if(it.bomb){
          c.fillStyle='#111827';circ(c,0,0,it.r);c.fill();
          c.fillStyle='#374151';rr(c,-10,-it.r-12,20,16,5);c.fill();
          c.strokeStyle='#f59e0b';c.lineWidth=4;c.beginPath();c.moveTo(0,-it.r-12);c.quadraticCurveTo(18,-it.r-34,30,-it.r-22);c.stroke();
          starShape(c,33,-it.r-20,10,'#fbbf24');
          txt(c,'!',0,2,34,'#f87171');
        }else{
          c.fillStyle=it.gold?'#facc15':it.kind.c;circ(c,0,0,it.r);c.fill();
          c.fillStyle=it.gold?'#fef08a':it.kind.i;circ(c,0,0,it.r*.72);c.fill();
          c.fillStyle='#166534';c.beginPath();c.ellipse(12,-it.r-4,18,8,-.5,0,Math.PI*2);c.fill();
          c.fillStyle='rgba(0,0,0,.35)';
          [[-12,-6],[12,-6],[-12,14],[12,14]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1],4,7,0,0,Math.PI*2);c.fill();});
        }
        c.restore();
      });
      if(trail.length>1){
        c.strokeStyle='rgba(224,242,254,.95)';c.lineWidth=7;c.lineCap='round';c.beginPath();
        trail.forEach(function(t,i){if(i===0)c.moveTo(t.x,t.y);else c.lineTo(t.x,t.y);});c.stroke();
      }
      txt(c,'قطّع الفاكهة وتجنّب القنابل',W/2,34,25,'#fff');
    }
  };
};