'use strict';
/* ================= الألعاب ٥-٨ ================= */
FACTORIES['flow-connect']=function(api){
  var COLORS=['#ef4444','#3b82f6','#22c55e','#eab308'];
  var base=[
    [[0,0],[1,0],[2,0],[3,0],[4,0],[4,1]],
    [[0,1],[1,1],[2,1],[2,2],[1,2],[0,2]],
    [[3,1],[3,2],[4,2],[4,3],[3,3],[3,4],[4,4]],
    [[0,3],[1,3],[2,3],[2,4],[1,4],[0,4]]
  ];
  var variant=0,solutions=[],paths={},active=-1,penaltyDone=false,cell=86,ox=265,oy=58;
  function load(v){
    variant=v%3;
    solutions=base.map(function(path){return path.map(function(p){
      if(variant===1)return[4-p[0],p[1]];
      if(variant===2)return[p[1],p[0]];
      return p.slice();
    });});
    paths={};active=-1;
  }
  function endpoints(i){var s=solutions[i];return[s[0],s[s.length-1]];}
  function isEndpoint(x,y,except){
    for(var i=0;i<4;i++){if(i===except)continue;var e=endpoints(i);
      if((e[0][0]===x&&e[0][1]===y)||(e[1][0]===x&&e[1][1]===y))return true;}
    return false;
  }
  function occupiedByOther(x,y,self){
    for(var i=0;i<4;i++){if(i===self||!paths[i])continue;
      if(paths[i].some(function(p){return p[0]===x&&p[1]===y;}))return true;}
    return false;
  }
  function connected(i){
    if(!paths[i]||paths[i].length<2)return false;
    var e=endpoints(i),p=paths[i];
    var first=p[0],last=p[p.length-1];
    return ((first[0]===e[0][0]&&first[1]===e[0][1]&&last[0]===e[1][0]&&last[1]===e[1][1])||
            (first[0]===e[1][0]&&first[1]===e[1][1]&&last[0]===e[0][0]&&last[1]===e[0][1]));
  }
  function checkWin(){
    if([0,1,2,3].every(connected)){
      api.addScore(200,W/2,120,'لوحة كاملة +200');api.burst(W/2,H/2,'#fde047',36);load(variant+1);
    }
  }
  function extend(x,y){
    if(active<0||x<0||x>4||y<0||y>4)return;
    var p=paths[active];if(!p||!p.length)return;
    var last=p[p.length-1];
    if(last[0]===x&&last[1]===y)return;
    if(p.length>1&&p[p.length-2][0]===x&&p[p.length-2][1]===y){p.pop();return;}
    if(Math.abs(last[0]-x)+Math.abs(last[1]-y)!==1)return;
    if(occupiedByOther(x,y,active)||isEndpoint(x,y,active))return;
    if(p.some(function(q){return q[0]===x&&q[1]===y;}))return;
    var was=connected(active);
    p.push([x,y]);
    if(!was&&connected(active)){api.addScore(40*mult(api),ox+x*cell+cell/2,oy+y*cell);api.burst(ox+x*cell+cell/2,oy+y*cell+cell/2,COLORS[active],14);checkWin();}
  }
  function cellAt(px,py){return[Math.floor((px-ox)/cell),Math.floor((py-oy)/cell)];}
  function startAt(x,y){
    for(var i=0;i<4;i++){var e=endpoints(i);
      if((e[0][0]===x&&e[0][1]===y)||(e[1][0]===x&&e[1][1]===y)){
        active=i;paths[i]=[[x,y]];return;
      }}
    for(var j=0;j<4;j++)if(paths[j]&&paths[j].length){
      var last=paths[j][paths[j].length-1];
      if(last[0]===x&&last[1]===y){active=j;return;}
    }
  }
  return{
    init:function(){load(0);penaltyDone=false;},
    pointer:function(type,x,y){
      var c=cellAt(x,y);
      if(type==='down')startAt(c[0],c[1]);
      else if(type==='move'&&api.input.down)extend(c[0],c[1]);
      else if(type==='up')active=-1;
    },
    key:function(code){
      var m={Digit1:0,Digit2:1,Digit3:2,Digit4:3};
      if(m[code]!==undefined){active=m[code];var e=endpoints(active);paths[active]=[e[0].slice()];return;}
      if(active<0||!paths[active]||!paths[active].length)return;
      var last=paths[active][paths[active].length-1],x=last[0],y=last[1];
      if(code==='ArrowLeft')x--;if(code==='ArrowRight')x++;
      if(code==='ArrowUp')y--;if(code==='ArrowDown')y++;
      extend(x,y);
    },
    update:function(){
      if(api.slow()&&!penaltyDone){
        penaltyDone=true;
        var longest=-1,len=1;
        for(var i=0;i<4;i++)if(paths[i]&&!connected(i)&&paths[i].length>len){len=paths[i].length;longest=i;}
        if(longest>=0){paths[longest]=[];api.float('مُسح مسار!',W/2,40,'#f87171');}
      }
      if(!api.slow())penaltyDone=false;
    },
    draw:function(c){
      sky(c,'#111827','#1e3a8a');
      c.fillStyle='#0f172a';rr(c,ox-16,oy-16,cell*5+32,cell*5+32,22);c.fill();
      for(var x=0;x<5;x++)for(var y=0;y<5;y++){
        c.strokeStyle='rgba(148,163,184,.4)';c.lineWidth=2;rr(c,ox+x*cell+3,oy+y*cell+3,cell-6,cell-6,12);c.stroke();
      }
      if(api.power()){
        var hint=[0,1,2,3].find(function(i){return!connected(i);});
        if(hint!==undefined){
          c.strokeStyle=COLORS[hint];c.globalAlpha=.35;c.lineWidth=16;c.lineCap='round';c.setLineDash([4,18]);
          c.beginPath();solutions[hint].forEach(function(p,i){var px=ox+p[0]*cell+cell/2,py=oy+p[1]*cell+cell/2;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);});c.stroke();
          c.setLineDash([]);c.globalAlpha=1;
        }
      }
      for(var i=0;i<4;i++){
        if(paths[i]&&paths[i].length>1){
          c.strokeStyle=COLORS[i];c.lineWidth=30;c.lineCap='round';c.lineJoin='round';c.beginPath();
          paths[i].forEach(function(p,j){var px=ox+p[0]*cell+cell/2,py=oy+p[1]*cell+cell/2;if(j===0)c.moveTo(px,py);else c.lineTo(px,py);});c.stroke();
        }
        endpoints(i).forEach(function(p){
          c.fillStyle=COLORS[i];circ(c,ox+p[0]*cell+cell/2,oy+p[1]*cell+cell/2,27);c.fill();
          c.strokeStyle=connected(i)?'#fff':'rgba(255,255,255,.45)';c.lineWidth=connected(i)?6:3;c.stroke();
        });
      }
      txt(c,'وصّل كل لون بشريكه دون تقاطع',W/2,28,25,'#fff');
      txt(c,'مفاتيح ١-٤ ثم الأسهم',118,H/2,20,'#cbd5e1');
    }
  };
};

FACTORIES['vertical-jumper']=function(api){
  var px,py,vy,cam,plats,stars,bestY,scoreMark;
  function addPlat(y){
    var w=api.power()?150:api.slow()?82:118;
    plats.push({x:rand(70,W-70-w),y:y,w:w,spring:Math.random()<.16});
    if(Math.random()<.55)stars.push({x:rand(60,W-60),y:y-52,got:false});
  }
  function reset(){
    px=W/2;py=390;vy=-820;cam=0;bestY=py;scoreMark=0;
    plats=[{x:W/2-90,y:470,w:180,spring:false}];stars=[];
    for(var y=380;y>-900;y-=96)addPlat(y);
  }
  return{
    init:reset,
    pointer:function(type,x){if(type==='move'||type==='down')px+=(x-px)*.55;},
    key:function(){},
    update:function(dt){
      var sp=460*dt;
      if(api.input.keys.ArrowLeft||api.input.keys.KeyA)px-=sp;
      if(api.input.keys.ArrowRight||api.input.keys.KeyD)px+=sp;
      px=clamp(px,28,W-28);
      vy+=1500*dt;py+=vy*dt;
      if(vy>0)plats.forEach(function(p){
        if(px>p.x-16&&px<p.x+p.w+16&&py+26>=p.y&&py+26<=p.y+30){
          vy=p.spring?-1250:-860;
          if(p.spring)api.float('نابض!',px,py-cam-60,'#fde047');
        }
      });
      if(py-190<cam)cam=py-190;
      if(py<bestY){bestY=py;
        var climbed=Math.floor((390-bestY)/500);
        if(climbed>scoreMark){scoreMark=climbed;api.addScore(30*mult(api),px,py-cam-70,'ارتفاع +'+(30*mult(api)));}
      }
      var topY=Math.min.apply(null,plats.map(function(p){return p.y;}));
      while(topY>cam-500){topY-=96;addPlat(topY);}
      plats=plats.filter(function(p){return p.y<cam+H+120;});
      stars=stars.filter(function(s){
        if(!s.got&&dist(px,py,s.x,s.y)<48){s.got=true;api.addScore(40*mult(api),s.x,s.y-cam-30);api.burst(s.x,s.y-cam,'#fde047',12);}
        return s.y<cam+H+80&&!s.got;
      });
      if(py-cam>H+50){
        api.loseLife('سقطت إلى الأسفل!');
        var p=plats.reduce(function(a,b){return Math.abs(b.y-(cam+430))<Math.abs(a.y-(cam+430))?b:a;},plats[0]);
        px=p.x+p.w/2;py=p.y-40;vy=-860;
      }
    },
    draw:function(c){
      var depth=clamp(-cam/6000,0,1);
      sky(c,depth>.5?'#1e1b4b':'#38bdf8',depth>.5?'#312e81':'#bae6fd');
      for(var i=0;i<9;i++){
        var cy=((i*137-cam*.35)%(H+120)+H+120)%(H+120)-60;
        c.fillStyle='rgba(255,255,255,.8)';
        c.beginPath();c.ellipse((i*211)%W,cy,58,22,0,0,Math.PI*2);c.fill();
        c.beginPath();c.ellipse((i*211)%W+38,cy+8,44,18,0,0,Math.PI*2);c.fill();
      }
      plats.forEach(function(p){
        var y=p.y-cam;
        c.fillStyle=p.spring?'#f59e0b':'#22c55e';rr(c,p.x,y,p.w,20,10);c.fill();
        c.fillStyle='#166534';rr(c,p.x,y+13,p.w,9,5);c.fill();
        if(p.spring){c.fillStyle='#ef4444';rr(c,p.x+p.w/2-17,y-13,34,13,5);c.fill();}
      });
      stars.forEach(function(s){starShape(c,s.x,s.y-cam,20,'#fde047');});
      var sy=py-cam;
      c.fillStyle='#f97316';circ(c,px,sy,27);c.fill();
      c.fillStyle='#fff';circ(c,px-9,sy-7,8);c.fill();circ(c,px+10,sy-7,8);c.fill();
      c.fillStyle='#111';circ(c,px-9,sy-8,3.5);c.fill();circ(c,px+10,sy-8,3.5);c.fill();
      c.strokeStyle='#7c2d12';c.lineWidth=5;c.lineCap='round';
      c.beginPath();c.moveTo(px-12,sy+24);c.lineTo(px-20,sy+40);c.stroke();
      c.beginPath();c.moveTo(px+12,sy+24);c.lineTo(px+20,sy+40);c.stroke();
      txt(c,'الارتفاع: '+Math.max(0,Math.round((390-bestY)/10))+' م',W-118,34,24,'#fff');
    }
  };
};

FACTORIES['traffic-rider']=function(api){
  var lane=1,lanePos=1,cars=[],spawnT=1,roadOff=0,distScore=0;
  var laneX=[318,480,642];
  function laneAtY(l,y){var t=clamp((y-150)/410,0,1);return W/2+(laneX[l]-W/2)*(.28+.72*t);}
  return{
    init:function(){lane=1;lanePos=1;cars=[];spawnT=.8;distScore=0;},
    pointer:function(type,x){if(type==='down')lane=clamp(lane+(x<W/2?-1:1),0,2);},
    key:function(code){
      if(code==='ArrowLeft'||code==='KeyA')lane=clamp(lane-1,0,2);
      if(code==='ArrowRight'||code==='KeyD')lane=clamp(lane+1,0,2);
    },
    update:function(dt){
      lanePos+=(lane-lanePos)*Math.min(1,dt*9);
      var speed=api.power()?560:api.slow()?230:380;
      roadOff=(roadOff+speed*dt)%76;
      distScore+=speed*dt;
      if(distScore>2600){distScore=0;api.addScore(25*mult(api),W/2,120,'مسافة +'+(25*mult(api)));}
      spawnT-=dt;
      if(spawnT<=0){
        spawnT=rand(.85,1.5)*(api.slow()?.75:1);
        var l=Math.floor(rand(0,3));
        if(!cars.some(function(car){return car.lane===l&&car.y<230;}))
          cars.push({lane:l,y:150,color:['#ef4444','#3b82f6','#eab308','#a855f7','#f8fafc'][Math.floor(rand(0,5))],passed:false,hit:false});
      }
      cars=cars.filter(function(car){
        car.y+=speed*dt*(0.35+clamp((car.y-150)/410,0,1)*1.15);
        if(!car.passed&&car.y>492){
          car.passed=true;
          if(Math.abs(car.lane-lanePos)<.55&&!car.hit){
            car.hit=true;api.loseLife('اصطدام!');api.addScore(-60,W/2,180);api.shake(14);api.burst(laneAtY(lane,470),450,'#f97316',24);
          }else if(Math.abs(car.lane-lanePos)<1.45){
            api.addScore(35*mult(api),laneAtY(car.lane,430),390,'تجاوز قريب +'+(35*mult(api)));
          }
        }
        return car.y<640;
      });
    },
    draw:function(c){
      sky(c,'#f97316','#312e81');
      circ(c,480,128,58);c.fillStyle='#fde68a';c.fill();
      for(var i=0;i<10;i++){
        var bx=i*104-20,bh=70+((i*53)%90);
        c.fillStyle='#1e293b';c.fillRect(bx,190-bh,72,bh);
        c.fillStyle='#fde047';for(var wy=0;wy<3;wy++)c.fillRect(bx+12,205-bh+wy*26,12,10);
      }
      c.fillStyle='#14532d';c.fillRect(0,190,W,H-190);
      c.fillStyle='#334155';c.beginPath();c.moveTo(408,190);c.lineTo(552,190);c.lineTo(790,H);c.lineTo(170,H);c.closePath();c.fill();
      c.strokeStyle='#f8fafc';c.lineWidth=6;
      c.beginPath();c.moveTo(408,190);c.lineTo(170,H);c.stroke();
      c.beginPath();c.moveTo(552,190);c.lineTo(790,H);c.stroke();
      [399,561].forEach(function(bx){
        for(var y=196+roadOff;y<H;y+=76){
          var t=clamp((y-150)/410,0,1),x=W/2+(bx-W/2)*(.28+.72*t);
          c.fillStyle='#fde047';rr(c,x-4*t-2,y,8*t+3,34*t+8,4);c.fill();
        }
      });
      cars.slice().sort(function(a,b){return a.y-b.y;}).forEach(function(car){
        var t=clamp((car.y-150)/410,0,1),x=laneAtY(car.lane,car.y),w=34+118*t,h=26+76*t;
        c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,car.y+4,w*.55,10*t+4,0,0,Math.PI*2);c.fill();
        c.fillStyle=car.color;rr(c,x-w/2,car.y-h,w,h,12*t+4);c.fill();
        c.fillStyle='#bae6fd';rr(c,x-w*.36,car.y-h*.88,w*.72,h*.34,8);c.fill();
        c.fillStyle='#ef4444';rr(c,x-w/2+5,car.y-h*.3,w*.2,h*.16,4);c.fill();rr(c,x+w/2-w*.2-5,car.y-h*.3,w*.2,h*.16,4);c.fill();
        c.fillStyle='#111827';rr(c,x-w/2-4,car.y-16,15*t+6,18,5);c.fill();rr(c,x+w/2-11*t-2,car.y-16,15*t+6,18,5);c.fill();
      });
      var bx=W/2+(laneX[0]-W/2)*0+(lanePos-1)*162,by=478;
      bx=480+(lanePos-1)*162;
      if(api.power()){c.fillStyle='rgba(56,189,248,.65)';c.beginPath();c.moveTo(bx-24,by+34);c.lineTo(bx,by+104);c.lineTo(bx+24,by+34);c.closePath();c.fill();}
      c.fillStyle='#111827';c.beginPath();c.ellipse(bx,by+38,17,34,0,0,Math.PI*2);c.fill();
      c.fillStyle='#dc2626';rr(c,bx-30,by-34,60,66,22);c.fill();
      c.fillStyle='#1e3a8a';rr(c,bx-24,by-88,48,58,18);c.fill();
      c.fillStyle='#facc15';circ(c,bx,by-104,25);c.fill();
      c.fillStyle='#111827';rr(c,bx-25,by-112,50,15,7);c.fill();
      c.strokeStyle='#1e3a8a';c.lineWidth=13;c.lineCap='round';
      c.beginPath();c.moveTo(bx-20,by-72);c.lineTo(bx-46,by-34);c.stroke();
      c.beginPath();c.moveTo(bx+20,by-72);c.lineTo(bx+46,by-34);c.stroke();
      txt(c,api.power()?'نيترو!':'راوغ السيارات وتجاوزها عن قرب',W/2,34,25,'#fff');
    }
  };
};

FACTORIES['galaxy-defense']=function(api){
  var shipX=W/2,bullets=[],foes=[],fireT=0,spawnT=.6;
  return{
    init:function(){shipX=W/2;bullets=[];foes=[];fireT=0;spawnT=.5;},
    pointer:function(type,x){if(type==='move'||type==='down')shipX=x;},
    key:function(){},
    update:function(dt){
      var sp=560*dt;
      if(api.input.keys.ArrowLeft||api.input.keys.KeyA)shipX-=sp;
      if(api.input.keys.ArrowRight||api.input.keys.KeyD)shipX+=sp;
      shipX=clamp(shipX,46,W-46);
      fireT-=dt;
      if(fireT<=0){
        fireT=api.power()?.16:.27;
        bullets.push({x:shipX,y:428,vx:0});
        if(api.power()){bullets.push({x:shipX-24,y:440,vx:-120});bullets.push({x:shipX+24,y:440,vx:120});}
      }
      spawnT-=dt;
      if(spawnT<=0){
        spawnT=rand(.65,1.15)*(api.slow()?.7:1);
        var ship=Math.random()<.38;
        foes.push({x:rand(60,W-60),y:-40,vy:rand(95,150)*(api.slow()?1.5:1),vx:ship?rand(-55,55):rand(-25,25),r:ship?32:rand(24,40),ship:ship,hp:ship?2:1,rot:rand(0,6)});
      }
      bullets=bullets.filter(function(b){
        b.y-=620*dt;b.x+=b.vx*dt;
        for(var i=0;i<foes.length;i++){var f=foes[i];
          if(dist(b.x,b.y,f.x,f.y)<f.r+8){
            f.hp--;api.burst(b.x,b.y,'#fde047',8);
            if(f.hp<=0){api.addScore((f.ship?45:30)*mult(api),f.x,f.y-40);api.burst(f.x,f.y,f.ship?'#f472b6':'#fb923c',22);foes.splice(i,1);}
            return false;
          }}
        return b.y>-30;
      });
      foes=foes.filter(function(f){
        f.y+=f.vy*dt;f.x+=f.vx*dt;f.rot+=dt;
        if(f.x<f.r||f.x>W-f.r)f.vx*=-1;
        if(dist(f.x,f.y,shipX,462)<f.r+34){
          if(api.power()){api.float('الدرع حماك!',shipX,380,'#7dd3fc');api.burst(f.x,f.y,'#7dd3fc',24);}
          else{api.loseLife('أصيبت سفينتك!');api.addScore(-40,shipX,380);}
          return false;
        }
        if(f.y>512){api.loseLife('أصاب الكوكب!');api.shake(12);api.burst(f.x,512,'#fb923c',26);return false;}
        return true;
      });
    },
    draw:function(c){
      sky(c,'#020617','#1e1b4b');
      for(var i=0;i<90;i++){c.fillStyle='rgba(255,255,255,'+(.3+((i*29)%60)/100)+')';circ(c,(i*167)%W,(i*89+api.time*24)%H,((i*13)%3)+1);c.fill();}
      c.fillStyle='#0ea5e9';c.beginPath();c.ellipse(W/2,H+330,620,390,0,Math.PI,0);c.fill();
      c.fillStyle='#22c55e';c.beginPath();c.ellipse(300,H+24,190,52,-.2,Math.PI,0);c.fill();
      c.beginPath();c.ellipse(680,H+30,220,58,.15,Math.PI,0);c.fill();
      c.strokeStyle='rgba(125,211,252,.8)';c.lineWidth=5;c.beginPath();c.ellipse(W/2,H+330,620,390,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
      foes.forEach(function(f){
        if(f.ship){
          c.save();c.translate(f.x,f.y);
          c.fillStyle='#be185d';c.beginPath();c.moveTo(0,36);c.lineTo(-40,-18);c.lineTo(-14,-6);c.lineTo(0,-30);c.lineTo(14,-6);c.lineTo(40,-18);c.closePath();c.fill();
          c.fillStyle='#f9a8d4';circ(c,0,-4,13);c.fill();
          c.fillStyle='#ef4444';circ(c,0,16,7);c.fill();c.restore();
        }else{
          c.save();c.translate(f.x,f.y);c.rotate(f.rot);
          c.fillStyle='#78716c';c.beginPath();
          for(var i=0;i<8;i++){var a=i*Math.PI/4,r=f.r*(i%2?.78:1);var x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)c.moveTo(x,y);else c.lineTo(x,y);}
          c.closePath();c.fill();
          c.fillStyle='#57534e';circ(c,-f.r*.3,-f.r*.2,f.r*.24);c.fill();circ(c,f.r*.34,f.r*.28,f.r*.18);c.fill();
          c.restore();
        }
      });
      bullets.forEach(function(b){c.fillStyle='#fde047';rr(c,b.x-4,b.y-18,8,24,4);c.fill();c.fillStyle='#fff';rr(c,b.x-2,b.y-14,4,14,2);c.fill();});
      if(api.power()){c.strokeStyle='rgba(125,211,252,.9)';c.lineWidth=4;circ(c,shipX,462,58);c.stroke();}
      c.save();c.translate(shipX,462);
      c.fillStyle='#f97316';c.beginPath();c.moveTo(-12,30);c.lineTo(0,58+Math.sin(api.time*24)*8);c.lineTo(12,30);c.closePath();c.fill();
      c.fillStyle='#e2e8f0';c.beginPath();c.moveTo(0,-52);c.quadraticCurveTo(26,-8,34,32);c.lineTo(-34,32);c.quadraticCurveTo(-26,-8,0,-52);c.fill();
      c.fillStyle='#2563eb';c.beginPath();c.moveTo(-30,12);c.lineTo(-62,42);c.lineTo(-28,42);c.closePath();c.fill();
      c.beginPath();c.moveTo(30,12);c.lineTo(62,42);c.lineTo(28,42);c.closePath();c.fill();
      c.fillStyle='#38bdf8';circ(c,0,-16,15);c.fill();c.strokeStyle='#0369a1';c.lineWidth=4;c.stroke();
      c.restore();
      txt(c,'احمِ الكوكب من النيازك والغزاة',W/2,34,25,'#fff');
    }
  };
};