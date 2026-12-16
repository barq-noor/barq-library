"use strict";
/* ================= بوابة السؤال ================= */
var currentQ=null,answered=false;
function openQuestion(){
  if(S.questionOpen||S.finished)return;
  S.questionOpen=true;answered=false;
  currentQ=S.qs[S.gate];
  $("qTag").textContent="🚪 بوابة السؤال "+(S.gate+1)+" من "+TOTAL_GATES+" — "+LEVEL_NAMES[currentQ.level];
  $("qText").textContent=currentQ.q;
  $("qFeedback").className="feedback hidden";
  $("qContinueWrap").classList.add("hidden");
  var box=$("qChoices");box.innerHTML="";
  var letters=["أ","ب","ج","د"];
  var order=shuffle(currentQ.c.map(function(t,i){return{t:t,correct:i===currentQ.a}}));
  order.forEach(function(ch,i){
    var b=document.createElement("button");
    b.type="button";b.className="choice";
    b.textContent=letters[i]+") "+ch.t;
    b.onclick=function(){answerQuestion(b,ch.correct)};
    box.appendChild(b);
  });
  $("qOverlay").classList.remove("hidden");
  drawDots();
}
function answerQuestion(btn,isCorrect){
  if(answered)return;answered=true;
  var btns=$("qChoices").children;
  for(var i=0;i<btns.length;i++){
    btns[i].disabled=true;
    /* تلوين الإجابة الصحيحة دائمًا */
    var orderText=btns[i].textContent.slice(3);
    if(orderText===currentQ.c[currentQ.a])btns[i].classList.add("right");
  }
  var fb=$("qFeedback");
  if(isCorrect){
    S.correct++;S.gateResults[S.gate]=true;
    addScore(150);
    S.boost=6;S.slow=0;S.invuln=Math.max(S.invuln,2);
    S.energy=Math.min(5,S.energy+1);
    fb.className="feedback ok";
    fb.innerHTML="<b>🎉 إجابة صحيحة! +150 نقطة</b><br>"+(currentQ.exp?esc(currentQ.exp)+"<br>":"")+"⚡ "+esc(S.game.bonus);
    burst(S.px,S.py,"#4ade80",26);
  }else{
    btn.classList.add("wrong");
    S.wrong++;S.gateResults[S.gate]=false;
    addScore(-75);
    S.slow=6;S.boost=0;S.shake=0.5;
    fb.className="feedback no";
    fb.innerHTML="<b>😢 إجابة خاطئة! −75 نقطة</b><br>الإجابة الصحيحة: <b>"+esc(currentQ.c[currentQ.a])+"</b>"+
      (currentQ.exp?"<br>"+esc(currentQ.exp):"")+"<br>🐌 "+esc(S.game.penalty);
  }
  $("btnContinue").textContent=S.gate+1>=TOTAL_GATES?"🏁 عرض النتيجة":"تابع اللعب ▶️";
  $("qContinueWrap").classList.remove("hidden");
  updateHud();drawDots();
}
$("btnContinue").onclick=function(){
  $("qOverlay").classList.add("hidden");
  S.questionOpen=false;S.gate++;S.segT=0;
  if(S.gate>=TOTAL_GATES)finishGame();
  else{updateHud();drawDots()}
};
function finishGame(){
  S.finished=true;S.playing=false;cancelAnimationFrame(rafId);
  var pct=Math.round(S.correct/TOTAL_GATES*100);
  var rec={name:S.name,game:S.game.name,emoji:S.game.emo,score:S.score,correct:S.correct,wrong:S.wrong,
    level:LEVEL_NAMES[S.level],time:Math.round(S.elapsed),date:new Date().toLocaleDateString("ar-EG")};
  results.unshift(rec);saveResults();
  var sent=false;
  if(!S.scormSent){S.scormSent=true;sent=sendScormScore(S.correct,TOTAL_GATES)}
  $("finEmoji").textContent=pct>=83?"🏆":pct>=50?"🎉":"💪";
  $("finTitle").textContent=(pct>=83?"بطل رائع يا ":pct>=50?"أحسنت يا ":"محاولة شجاعة يا ")+S.name+"!";
  $("finStars").textContent=pct>=83?"★★★":pct>=50?"★★☆":"★☆☆";
  $("finSub").textContent=S.game.emo+" "+S.game.name+" — مستوى "+LEVEL_NAMES[S.level]+" — أجبت عن "+S.correct+" من "+TOTAL_GATES+" أسئلة بشكل صحيح ("+pct+"٪)";
  $("finScore").textContent=S.score;
  $("finCorrect").textContent=S.correct+"/"+TOTAL_GATES;
  $("finWrong").textContent=S.wrong;
  $("finTime").textContent=fmtTime(S.elapsed);
  $("scormNote").innerHTML=sent?'<span class="scormok">✅ أُرسلت نتيجتك ('+pct+'٪) إلى سجل درجات المنصة LMS</span>':"";
  showScreen("finishScreen");
  setupShareButton();
}
/* ================= بطاقة النتيجة PNG ================= */
function drawScoreCard(){
  var c=document.createElement("canvas");c.width=1200;c.height=800;
  var x=c.getContext("2d"),g=S.game;
  var grad=x.createLinearGradient(0,0,1200,800);
  grad.addColorStop(0,g.c1);grad.addColorStop(1,g.c2);
  x.fillStyle=grad;x.fillRect(0,0,1200,800);
  x.fillStyle="rgba(255,255,255,.14)";
  for(var i=0;i<26;i++){x.beginPath();x.arc((i*173)%1200,(i*211)%800,26+(i%4)*16,0,7);x.fill()}
  x.fillStyle="rgba(255,255,255,.96)";
  x.beginPath();x.roundRect(90,80,1020,640,42);x.fill();
  x.textAlign="center";x.fillStyle="#17203a";
  x.font="110px 'Segoe UI Emoji','Apple Color Emoji',sans-serif";
  x.fillText(g.emo,600,215);
  x.font="900 54px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("بطاقة نتيجة البطل 🏆",600,310);
  x.font="900 72px 'Segoe UI',Tahoma,sans-serif";x.fillStyle=g.c1;
  x.fillText(S.name,600,405);
  x.font="700 40px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#17203a";
  x.fillText(g.name+" — مستوى "+LEVEL_NAMES[S.level],600,472);
  var pct=Math.round(S.correct/TOTAL_GATES*100);
  x.font="900 64px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#b45309";
  x.fillText("⭐ "+S.score+" نقطة",600,565);
  x.font="700 38px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#334155";
  x.fillText("صحيح: "+S.correct+"/"+TOTAL_GATES+" ("+pct+"٪)   •   خطأ: "+S.wrong+"   •   الزمن: "+fmtTime(S.elapsed),600,635);
  x.font="52px sans-serif";x.fillStyle="#f5a623";
  x.fillText(pct>=83?"★★★":pct>=50?"★★☆":"★☆☆",600,700);
  return c;
}
function cardBlob(cb){drawScoreCard().toBlob(function(b){cb(b)},"image/png")}
$("btnDownloadCard").onclick=function(){
  cardBlob(function(b){
    var a=document.createElement("a");
    a.href=URL.createObjectURL(b);
    a.download="نتيجة-"+S.name+"-"+S.game.name+".png";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
    toast("🖼️ نُزّلت بطاقة نتيجتك!");
  });
};
function setupShareButton(){
  var btn=$("btnShareCard");
  if(navigator.canShare&&navigator.share){
    cardBlob(function(b){
      var f=new File([b],"score-card.png",{type:"image/png"});
      if(navigator.canShare({files:[f]})){
        btn.classList.remove("hidden");
        btn.onclick=function(){navigator.share({files:[f],title:"بطاقة نتيجتي",text:"نتيجتي في "+S.game.name+": "+S.score+" نقطة ⭐"}).catch(function(){})};
      }else btn.classList.add("hidden");
    });
  }else btn.classList.add("hidden");
}
$("btnPlayAgain").onclick=function(){startGame(S.game)};
$("btnHome2").onclick=function(){showScreen("home")};

/* ================= التحكم ================= */
var KEYMAP={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"action"};
document.addEventListener("keydown",function(e){
  var k=KEYMAP[e.code];
  if(k&&S&&S.playing&&!S.questionOpen){keys[k]=true;e.preventDefault()}
});
document.addEventListener("keyup",function(e){var k=KEYMAP[e.code];if(k)keys[k]=false});
function bindHold(el,key){
  function on(e){e.preventDefault();keys[key]=true}
  function off(e){e.preventDefault();keys[key]=false}
  el.addEventListener("pointerdown",on);
  el.addEventListener("pointerup",off);
  el.addEventListener("pointerleave",off);
  el.addEventListener("pointercancel",off);
  el.addEventListener("contextmenu",function(e){e.preventDefault()});
}
document.querySelectorAll("#pad button").forEach(function(b){bindHold(b,b.dataset.k)});
bindHold($("btnAction"),"action");
/* لمس/سحب على اللوحة نفسها: الاتجاه نحو اللمس */
var touchStart=null;
cv.addEventListener("pointerdown",function(e){touchStart={x:e.clientX,y:e.clientY}});
cv.addEventListener("pointermove",function(e){
  if(!touchStart)return;
  var dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;
  keys.left=dx<-24;keys.right=dx>24;keys.up=dy<-24;keys.down=dy>24;
});
function endTouch(){touchStart=null;keys.left=keys.right=keys.up=keys.down=false}
cv.addEventListener("pointerup",endTouch);cv.addEventListener("pointercancel",endTouch);
$("btnPause").onclick=function(){if(S&&!S.questionOpen){S.paused=true;$("pauseOverlay").classList.remove("hidden")}};
$("btnResume").onclick=function(){S.paused=false;$("pauseOverlay").classList.add("hidden");lastTs=performance.now()};
function exitToHome(){
  if(S)S.playing=false;cancelAnimationFrame(rafId);
  $("pauseOverlay").classList.add("hidden");$("qOverlay").classList.add("hidden");
  showScreen("home");
}
$("btnExit").onclick=exitToHome;
$("btnQuit2").onclick=exitToHome;