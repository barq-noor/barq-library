"use strict";
/* ================= تأكيد داخل الصفحة ================= */
var confirmCb=null;
function askConfirm(title,text,cb){
  $("confirmTitle").textContent=title;$("confirmText").textContent=text;
  confirmCb=cb;$("confirmModal").classList.remove("hidden");
}
$("btnConfirmYes").onclick=function(){$("confirmModal").classList.add("hidden");if(confirmCb)confirmCb()};
$("btnConfirmNo").onclick=function(){$("confirmModal").classList.add("hidden");confirmCb=null};

/* ================= الشاشة الرئيسية ================= */
var CATEGORIES=[
  {id:"adventure",title:"🗺️ مغامرات وقصص",sub:"عوالم وحكايات: تأرجح بين الأبراج، ابحث عن الكنز، واهرب من الديناصور!",ids:["web-hero","pirates","jungle-platform","dinosaur","ninja","wizard-dragon","submarine"]},
  {id:"sport",title:"🏅 حركة ورياضة",sub:"ملاعب وحلبات: سدّد وصوّب والكم واركض نحو الفوز!",ids:["football","basketball","tennis","martial-arts","boxing","horse-race","skiing"]},
  {id:"quick",title:"⚡ ألعاب سريعة",sub:"سرعة وإطلاق نار: سباقات ومعارك خاطفة في دقائق!",ids:["car-race","plane-combat","motorbike","space","boat-race","robots"]}
];
function renderGames(){
  var wrap=$("gamesGrid");wrap.innerHTML="";
  CATEGORIES.forEach(function(cat){
    var h=document.createElement("h3");h.className="sec";h.style.fontSize="clamp(20px,3.2vw,27px)";
    h.textContent=cat.title;wrap.appendChild(h);
    var p=document.createElement("p");p.className="secsub";p.textContent=cat.sub;wrap.appendChild(p);
    var grid=document.createElement("div");grid.className="grid";wrap.appendChild(grid);
    cat.ids.forEach(function(id){
      var g=GAMES.filter(function(x){return x.id===id})[0];
      var i=GAMES.indexOf(g);
      var b=document.createElement("button");
      b.type="button";b.className="gcard";
      b.style.background="linear-gradient(140deg,"+g.c1+","+g.c2+")";
      b.innerHTML='<span class="num">'+(i+1)+'</span><span class="emo">'+g.emo+'</span>'+
        '<span class="t">'+g.name+'</span><span class="d">'+g.desc+'</span>'+
        '<span class="play">▶️ العب الآن</span>';
      b.onclick=function(){startGame(g)};
      grid.appendChild(b);
    });
  });
  var sel=$("previewGame");sel.innerHTML="";
  GAMES.forEach(function(g){
    var o=document.createElement("option");o.value=g.id;o.textContent=g.emo+" "+g.name;sel.appendChild(o);
  });
}
$("btnPreview").onclick=function(){
  var g=GAMES.filter(function(x){return x.id===$("previewGame").value})[0]||GAMES[0];
  if(!$("studentName").value.trim())$("studentName").value="معاينة المعلم";
  startGame(g);
};
$("importFile").addEventListener("change",function(e){
  var file=e.target.files&&e.target.files[0];
  if(!file)return;
  var reader=new FileReader();
  reader.onload=function(){
    $("importText").value=String(reader.result||"");
    $("importMsg").innerHTML='<div class="okbox">📂 قُرئ الملف «'+esc(file.name)+'» — راجع النص ثم اختر الإضافة أو الاستبدال واضغط «إدراج الأسئلة».</div>';
    $("importText").scrollIntoView({behavior:"smooth"});
  };
  reader.onerror=function(){
    $("importMsg").innerHTML='<div class="errbox">⚠️ تعذّرت قراءة الملف. جرّب ملفًا نصيًا بصيغة .txt</div>';
  };
  reader.readAsText(file,"UTF-8");
  e.target.value="";
});
try{var savedName=localStorage.getItem(LS_N);if(savedName)$("studentName").value=savedName}catch(e){}
renderGames();
initScorm();
$("btnTeacher").onclick=function(){renderTeacher();showScreen("teacherScreen")};
$("btnResults").onclick=function(){renderResults();showScreen("resultsScreen")};
$("btnBackHome1").onclick=function(){showScreen("home")};
$("btnBackHome2").onclick=function(){showScreen("home")};

/* ================= سجل النتائج ================= */
function renderResults(){
  var tb=$("resultsBody");tb.innerHTML="";
  $("resultsEmpty").classList.toggle("hidden",results.length>0);
  results.forEach(function(r){
    var tr=document.createElement("tr");
    [r.name,(r.emoji||"")+" "+r.game,r.score,r.correct,r.wrong,r.level,fmtTime(r.time),r.date].forEach(function(v){
      var td=document.createElement("td");td.textContent=v;tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
}
$("btnClearResults").onclick=function(){
  if(!results.length){toast("السجل فارغ أصلًا");return}
  askConfirm("🗑️ مسح سجل النتائج","سيُحذف سجل نتائج الطلاب كله نهائيًا. هل أنت متأكد؟",function(){
    results=[];saveResults();renderResults();toast("حُذف سجل النتائج");
  });
};

/* ================= وضع المعلم ================= */
var editingIndex=-1;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function renderTeacher(){
  $("qCount").textContent=questions.length;
  var list=$("qList");list.innerHTML="";
  var letters=["أ","ب","ج","د"];
  questions.forEach(function(q,i){
    var d=document.createElement("div");d.className="qitem";
    d.innerHTML='<div class="qt">'+(i+1)+". "+esc(q.q)+'</div>'+
      '<div class="qm">'+q.c.map(function(c,j){return letters[j]+") "+esc(c)+(j===q.a?" ✅":"")}).join(" &nbsp;•&nbsp; ")+
      '<br>المستوى: '+LEVEL_NAMES[q.level]+(q.exp?" — الشرح: "+esc(q.exp):"")+'</div>';
    var acts=document.createElement("div");acts.className="qa";
    var be=document.createElement("button");be.type="button";be.className="btn ghost small";be.textContent="✏️ تحرير";
    be.onclick=function(){openQForm(i)};
    var bd=document.createElement("button");bd.type="button";bd.className="btn red small";bd.textContent="🗑️ حذف";
    bd.onclick=function(){
      askConfirm("حذف سؤال","سيُحذف السؤال: «"+q.q+"» نهائيًا من بنك الألعاب كلها. هل أنت متأكد؟",function(){
        questions.splice(i,1);saveQuestions();renderTeacher();toast("حُذف السؤال");
      });
    };
    acts.appendChild(be);acts.appendChild(bd);d.appendChild(acts);list.appendChild(d);
  });
  refreshExport();
}
function openQForm(i){
  editingIndex=i;
  $("qFormPanel").classList.remove("hidden");
  $("qFormTitle").textContent=i<0?"➕ سؤال جديد":"✏️ تحرير السؤال "+(i+1);
  var q=i<0?{q:"",c:["","","",""],a:0,level:"medium",exp:""}:questions[i];
  $("fQ").value=q.q;
  for(var j=0;j<4;j++)$("fC"+j).value=q.c[j]||"";
  $("fAns").value=q.a;$("fLevel").value=q.level;$("fExp").value=q.exp||"";
  $("qFormMsg").innerHTML="";
  $("qFormPanel").scrollIntoView({behavior:"smooth"});
  $("fQ").focus();
}
$("btnNewQ").onclick=function(){openQForm(-1)};
$("btnCancelQ").onclick=function(){$("qFormPanel").classList.add("hidden");editingIndex=-1};
$("btnSaveQ").onclick=function(){
  var q=$("fQ").value.trim();
  var c=[0,1,2,3].map(function(j){return $("fC"+j).value.trim()});
  var errs=[];
  if(!q)errs.push("نص السؤال فارغ.");
  c.forEach(function(v,j){if(!v)errs.push("الخيار "+"أبجد"[j]+" فارغ.")});
  if(errs.length){$("qFormMsg").innerHTML='<div class="errbox">⚠️ '+errs.join("<br>")+"</div>";return}
  var item={q:q,c:c,a:parseInt($("fAns").value,10),level:$("fLevel").value,exp:$("fExp").value.trim()};
  if(editingIndex<0)questions.push(item);else questions[editingIndex]=item;
  saveQuestions();renderTeacher();
  $("qFormPanel").classList.add("hidden");editingIndex=-1;
  toast("💾 حُفظ السؤال في بنك الألعاب العشرين");
};
$("btnResetBank").onclick=function(){
  askConfirm("استعادة الأسئلة الافتراضية","ستُستبدل كل الأسئلة الحالية بالأسئلة العربية الافتراضية (36 سؤالًا). هل أنت متأكد؟",function(){
    questions=JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
    saveQuestions();renderTeacher();toast("↩️ استُعيدت الأسئلة الافتراضية");
  });
};

/* ================= الإدراج الجماعي ================= */
var LETTER_IDX={"أ":0,"ا":0,"ب":1,"ج":2,"د":3,"a":0,"b":1,"c":2,"d":3,"1":0,"2":1,"3":2,"4":3};
var LEVEL_IDX={"سهل":"easy","متوسط":"medium","صعب":"hard","easy":"easy","medium":"medium","hard":"hard"};
function parseImport(text){
  var blocks=text.split(/^\s*-{3,}\s*$/m).map(function(b){return b.trim()}).filter(Boolean);
  /* إن لم توجد فواصل، قسّم عند كل سطر يبدأ بـ س: */
  if(blocks.length===1&&(text.match(/^\s*(س|السؤال)\s*[:：]/gm)||[]).length>1){
    blocks=text.split(/(?=^\s*(?:س|السؤال)\s*[:：])/m).map(function(b){return b.trim()}).filter(Boolean);
  }
  var valid=[],errors=[];
  blocks.forEach(function(block,bi){
    var lines=block.split(/\n/).map(function(l){return l.trim()}).filter(Boolean);
    var q="",choices=[null,null,null,null],ans=null,exp="",level="medium";
    lines.forEach(function(line){
      var m;
      if(m=line.match(/^(?:س|السؤال|سؤال)\s*[:：]\s*(.+)$/))q=m[1].trim();
      else if(m=line.match(/^([أابجد])\s*[)）.\-]\s*(.+)$/))choices[LETTER_IDX[m[1]]]=m[2].trim();
      else if(m=line.match(/^([1-4])\s*[)）.\-]\s*(.+)$/))choices[parseInt(m[1],10)-1]=m[2].trim();
      else if(m=line.match(/^(?:الإجابة|الاجابة|الصحيحة|الجواب)\s*[:：]\s*(.+)$/))ans=m[1].trim();
      else if(m=line.match(/^(?:شرح|التعليل|توضيح)\s*[:：]\s*(.+)$/))exp=m[1].trim();
      else if(m=line.match(/^(?:مستوى|المستوى|الصعوبة)\s*[:：]\s*(.+)$/))level=LEVEL_IDX[m[1].trim()]||"medium";
      else if(!q)q=line;
    });
    var label="السؤال "+(bi+1)+(q?" («"+q.slice(0,40)+(q.length>40?"…":"")+"»)":"");
    var probs=[];
    if(!q)probs.push("لا يوجد نص سؤال");
    var filled=choices.filter(Boolean).length;
    if(filled<4)probs.push("الخيارات ناقصة ("+filled+" من 4)");
    var aIdx=null;
    if(ans===null||ans==="")probs.push("لا توجد إجابة صحيحة محددة (سطر «الإجابة:» مفقود)");
    else{
      var first=ans.charAt(0).toLowerCase();
      if(LETTER_IDX[first]!==undefined&&ans.length<=3)aIdx=LETTER_IDX[first];
      else{
        var byText=choices.indexOf(ans);
        if(byText>-1)aIdx=byText;
        else probs.push("الإجابة «"+ans+"» لا تطابق أي خيار");
      }
    }
    if(probs.length)errors.push(label+": "+probs.join("، ")+".");
    else valid.push({q:q,c:choices,a:aIdx,level:level,exp:exp});
  });
  return{valid:valid,errors:errors,total:blocks.length};
}
$("btnImport").onclick=function(){
  var text=$("importText").value.trim();
  var msg=$("importMsg");
  if(!text){msg.innerHTML='<div class="errbox">⚠️ الصق نص الأسئلة أولًا.</div>';return}
  var res=parseImport(text);
  var mode=document.querySelector('input[name="importMode"]:checked').value;
  function apply(){
    if(mode==="replace")questions=res.valid.slice();
    else questions=questions.concat(res.valid);
    saveQuestions();renderTeacher();
    var html='<div class="okbox">✅ أُدرج '+res.valid.length+" سؤالًا بنجاح"+
      (mode==="replace"?" (استبدال كامل)":" (إضافة)")+". مجموع الأسئلة الآن: "+questions.length+".</div>";
    if(res.errors.length)html+='<div class="errbox">⚠️ لم تُدرج '+res.errors.length+" أسئلة بسبب مشاكل:<br>"+res.errors.map(esc).join("<br>")+"</div>";
    msg.innerHTML=html;
    if(res.valid.length)$("importText").value="";
  }
  if(!res.valid.length){
    msg.innerHTML='<div class="errbox">❌ لم يُدرج أي سؤال. المشاكل:<br>'+res.errors.map(esc).join("<br>")+"</div>";
    return;
  }
  if(mode==="replace"){
    askConfirm("استبدال كل الأسئلة","سيُحذف "+questions.length+" سؤالًا حاليًا ويُستبدل بـ "+res.valid.length+" سؤالًا جديدًا. هل أنت متأكد؟",apply);
  }else apply();
};
var AI_PROMPT="اكتب لي أسئلة اختيار من متعدد في اللغة العربية لطلاب المدرسة، بالتنسيق التالي حرفيًا دون أي نص إضافي قبلها أو بعدها:\n\n"+
"س: نص السؤال هنا؟\nأ) الخيار الأول\nب) الخيار الثاني\nج) الخيار الثالث\nد) الخيار الرابع\nالإجابة: ب\nشرح: شرح قصير لسبب صحة الإجابة.\nمستوى: متوسط\n---\n\n"+
"القواعد:\n- افصل بين كل سؤال وآخر بسطر فيه --- فقط.\n- أربعة خيارات لكل سؤال (أ، ب، ج، د) وإجابة صحيحة واحدة.\n- سطر «الإجابة:» فيه حرف الخيار الصحيح فقط.\n- المستوى واحد من: سهل، متوسط، صعب.\n- نوّع مواضع الإجابة الصحيحة بين الخيارات.\n\n"+
"الموضوع/الدرس: [اكتب الدرس هنا] — عدد الأسئلة: [اكتب العدد] — المستوى: [سهل/متوسط/صعب]";
function copyText(txt,okMsg){
  function done(){toast(okMsg)}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done,function(){fallback()});
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done()}catch(e){toast("تعذّر النسخ التلقائي — حدّد النص وانسخه يدويًا")}
    ta.remove();
  }
}
$("btnCopyPrompt").onclick=function(){copyText(AI_PROMPT,"🤖 نُسخ البرومبت! الصقه في أي ذكاء اصطناعي مع الدرس")};

/* ================= تصدير الأسئلة ================= */
function questionsToText(){
  var letters=["أ","ب","ج","د"];
  return questions.map(function(q){
    var lines=["س: "+q.q];
    q.c.forEach(function(c,j){lines.push(letters[j]+") "+c)});
    lines.push("الإجابة: "+letters[q.a]);
    if(q.exp)lines.push("شرح: "+q.exp);
    lines.push("مستوى: "+LEVEL_NAMES[q.level]);
    return lines.join("\n");
  }).join("\n---\n");
}
function refreshExport(){$("exportText").value=questionsToText()}
$("btnRefreshExport").onclick=refreshExport;
$("btnCopyExport").onclick=function(){refreshExport();copyText($("exportText").value,"📋 نُسخت الأسئلة كلها ("+questions.length+" سؤالًا)")};

/* ================= تكامل الموقع المضيف (ألعاب برق) =================
   - window.BARQ_GAMES: قائمة الألعاب [{id,title,category}] بمعرّفات إنجليزية ثابتة.
   - فتح مباشر: ?game=<id> أو window.__DEFAULT_GAME='<id>' قبل سكربت اللعبة.
   - تضمين: ?embed=1 يخفي ترويسة المكتبة.
   - حقن أسئلة: postMessage بصيغة {type:'barq-questions',questions:[{q,c,a,level,exp}]}
     أو localStorage بالمفتاح barq_questions_v1 (انظر تعليق الحفظ أعلاه). */
window.BARQ_GAMES=GAMES.map(function(g){
  var cat=CATEGORIES.filter(function(c){return c.ids.indexOf(g.id)>-1})[0];
  return{id:g.id,title:g.name,category:cat?cat.id:""};
});
window.addEventListener("message",function(e){
  var d=e.data;
  if(!d||d.type!=="barq-questions")return;
  var list=validQuestionList(d.questions);
  if(!list){toast("⚠️ وصلت أسئلة من الموقع المضيف بصيغة غير صالحة ولم تُقبل");return}
  questions=list;saveQuestions();
  if(!$("teacherScreen").classList.contains("hidden"))renderTeacher();
  toast("📚 استُلمت "+list.length+" أسئلة من الموقع المضيف وأصبحت بنك الألعاب");
});
var defaultGame=null;
(function(){
  var params={};
  try{
    var qs=window.location.search.replace(/^\?/,"").split("&");
    qs.forEach(function(p){var kv=p.split("=");if(kv[0])params[decodeURIComponent(kv[0])]=decodeURIComponent(kv[1]||"")});
  }catch(e){}
  if(params.embed==="1")document.body.classList.add("embed");
  var wanted=params.game||window.__DEFAULT_GAME||"";
  defaultGame=GAMES.filter(function(g){return g.id===wanted})[0]||null;
  if(defaultGame){
    $("singleCard").style.background="linear-gradient(140deg,"+defaultGame.c1+","+defaultGame.c2+")";
    $("singleEmoji").textContent=defaultGame.emo;
    $("singleTitle").textContent=defaultGame.name;
    $("singleDesc").textContent=defaultGame.desc;
    $("singleName").value=$("studentName").value;
    showScreen("singleScreen");
  }
})();
$("btnSingleStart").onclick=function(){
  $("studentName").value=$("singleName").value;
  $("difficulty").value=$("singleDifficulty").value;
  if(defaultGame)startGame(defaultGame);
};
$("btnSingleLibrary").onclick=function(){showScreen("home")};
$("btnSingleTeacher").onclick=function(){renderTeacher();showScreen("teacherScreen")};
$("btnSingleResults").onclick=function(){renderResults();showScreen("resultsScreen")};

/* خطافات تحقق داخلية */
window.__library={games:GAMES,getState:function(){return S},startGame:startGame,
  getQuestions:function(){return questions},getResults:function(){return results},
  parseImport:parseImport,openQuestion:function(){if(S){S.segT=SEG_SECONDS;openQuestion()}}};