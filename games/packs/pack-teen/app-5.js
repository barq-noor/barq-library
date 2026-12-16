/* ================= TEACHER ================= */
let editingIdx=-1;
function fillSelect(el,items){el.innerHTML=items.map(i=>'<option value="'+esc(i)+'">'+esc(i)+"</option>").join("")}
function initTeacher(){
 fillSelect($("#tGame"),["كل الألعاب"].concat(GAMES.map(g=>g.title)));
 fillSelect($("#tCountry"),COUNTRIES);$("#tCountry").value="سلطنة عمان";
 fillSelect($("#tGrade"),["الصف السابع","الصف الثامن","الصف التاسع","الصف العاشر","الصف الحادي عشر","الصف الثاني عشر"]);
 fillSelect($("#tSubject"),SUBJECTS.concat(["تاريخ","جغرافيا","لغة إنجليزية","حاسوب وتقنية","تربية إسلامية","أخرى"]));
 fillSelect($("#mSubject"),SUBJECTS);
 $("#bankFilter").innerHTML='<option value="">كل المواد</option>'+SUBJECTS.map(s=>'<option>'+s+"</option>").join("");
}
function lessonCtx(){return{game:$("#tGame").value,country:$("#tCountry").value,stage:$("#tStage").value,grade:$("#tGrade").value,
 subject:$("#tSubject").value,lesson:$("#tLesson").value.trim()||"الدرس المحدد",count:clamp(parseInt($("#tCount").value)||12,4,40),level:$("#tLevel").value}}
$("#makePrompt").onclick=()=>{const c=lessonCtx();
 $("#promptOut").value="أنت خبير في إعداد أسئلة تعليمية للمراهقين. أنشئ "+c.count+" سؤال اختيار من متعدد بمستوى «"+c.level+
 "» لطلاب "+c.grade+" ("+c.stage+") في "+c.country+"، مادة "+c.subject+"، درس «"+c.lesson+"»"+
 (c.game!=="كل الألعاب"?"، لتُستخدم داخل لعبة «"+c.game+"»":"، لتُستخدم داخل ألعاب تعليمية")+
 ".\nشروط الأسئلة:\n- أربعة خيارات لكل سؤال، واحد فقط صحيح، والمشتتات معقولة وليست سخيفة.\n- تنوّع بين الفهم والتطبيق والتحليل، لا الحفظ وحده.\n- تلميح قصير يساعد دون كشف الإجابة، وشرح موجز بعد الإجابة.\n- لغة عربية سليمة ومحتوى محترم مناسب للمدرسة.\n"+
 "أخرج النتيجة فقط كمصفوفة JSON بهذا الشكل دون أي نص إضافي:\n"+
 '[{"subject":"'+c.subject+'","question":"نص السؤال","options":["خيار1","خيار2","خيار3","خيار4"],"correct":1,"hint":"تلميح","explanation":"شرح"}]\n'+
 "حيث correct هو رقم الخيار الصحيح من 1 إلى 4.";
 toast("جهز البرومبت — انسخه إلى أي موقع ذكاء اصطناعي")};
$("#copyPrompt").onclick=()=>copyText($("#promptOut").value,"نُسخ البرومبت");
function copyText(t,msg){if(!t){toast("لا يوجد نص لنسخه بعد");return}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>toast(msg),()=>fallbackCopy(t,msg));
 else fallbackCopy(t,msg)}
function fallbackCopy(t,msg){const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();
 try{document.execCommand("copy");toast(msg)}catch(e){toast("انسخ النص يدويًا من المربع")}ta.remove()}
function normSubject(s){return SUBJECTS.includes(s)?s:(s||"معلومات عامة")}
function parseRight(v){if(typeof v==="string"){const t=v.trim();if(/^[1-4]$/.test(t))return +t-1;const i="أبجدABCDabcd".indexOf(t[0]);return i>=0?i%4:0}const n=parseInt(v);return n>=1&&n<=4?n-1:0}
function parseBulk(text){text=(text||"").trim();if(!text)return[];
 const start=text.indexOf("["),end=text.lastIndexOf("]");
 if(start>=0&&end>start){try{const arr=JSON.parse(text.slice(start,end+1));
   return arr.map(o=>{const opts=(o.options||o.choices||[]).map(String);
     return[normSubject(o.subject),String(o.question||o.q||""),opts,parseRight(o.correct!=null?o.correct:o.answer),String(o.hint||o.explanation||"فكّر في الفكرة الأساسية للدرس."),String(o.explanation||o.hint||"")]}
   ).filter(q=>q[1]&&q[2].length===4)}catch(e){}}
 return text.split(/\n+/).map(line=>{const p=line.split("|").map(s=>s.trim());if(p.length<6)return null;
   return[normSubject(lessonCtx().subject),p[0],p.slice(1,5),parseRight(p[5]),p[6]||"فكّر في الفكرة الأساسية للدرس.",p[6]||""]
 }).filter(Boolean)}
function addQuestions(list,msgEl){const valid=list.filter(q=>q[1]&&q[2].length===4&&q[2].every(o=>o));
 if(!valid.length){msgEl.textContent="لم أتعرف على أسئلة صالحة — راجع الصيغة الموضحة ثم حاول مجددًا.";return}
 store.bank=valid.concat(store.bank);saveStore();renderBank();
 msgEl.textContent="أُضيف "+valid.length+" سؤالًا إلى بداية البنك، وستظهر في البوابات القادمة وفي التصدير.";
 toast("أُضيف "+valid.length+" سؤالًا إلى البنك")}
$("#importBulk").onclick=()=>addQuestions(parseBulk($("#bulkIn").value),$("#bulkMsg"));
$("#importFile").onchange=e=>{const f=e.target.files[0];e.target.value="";readFile(f,t=>{$("#bulkIn").value=t;addQuestions(parseBulk(t),$("#bulkMsg"))})};
$("#bookFile").onchange=e=>{const f=e.target.files[0];e.target.value="";readFile(f,t=>{$("#bookIn").value=t;toast("حُمّل نص الكتاب — اضغط توليد")})};
function readFile(file,cb){if(!file)return;const r=new FileReader();r.onload=()=>cb(String(r.result||""));r.readAsText(file)}
$("#genBook").onclick=()=>{const text=$("#bookIn").value.trim(),c=lessonCtx();
 if(text.length<120){$("#bookMsg").textContent="النص قصير جدًا — الصق فقرات كاملة من الدرس (120 حرفًا على الأقل).";return}
 const stop=new Set(["التي","الذي","هذا","هذه","على","إلى","من","في","أن","إن","ما","لا","لم","لن","هو","هي","كان","يكون","بين","عند","لدى","بعد","قبل","أيضا","أيضًا","لذلك","حيث","عبر","نحو","ذات","كل","أي"]);
 const sentences=text.split(/[.!؟؛\n]+/).map(s=>s.trim()).filter(s=>s.length>42&&s.length<220);
 const keywords=[];sentences.forEach(s=>{s.split(/\s+/).map(w=>w.replace(/[^\u0621-\u064A]/g,"")).filter(w=>w.length>=5&&!stop.has(w)).forEach(w=>keywords.push(w))});
 const uniq=[...new Set(keywords)];const out=[];
 for(const s of shuffle(sentences.slice())){if(out.length>=c.count)break;
  const words=s.split(/\s+/).map(w=>w.replace(/[^\u0621-\u064A]/g,"")).filter(w=>w.length>=5&&!stop.has(w));
  if(!words.length)continue;const key=words.sort((a,b)=>b.length-a.length)[0];
  const distract=shuffle(uniq.filter(w=>w!==key)).slice(0,3);if(distract.length<3)continue;
  const opts=shuffle([key].concat(distract));
  out.push([normSubject(c.subject),"أكمل من نص الدرس: "+s.replace(key,"______"),opts,opts.indexOf(key),
   "الكلمة المطلوبة تبدأ بحرف «"+key[0]+"» وعدد حروفها "+key.length+".","النص الأصلي: "+s])}
 addQuestions(out,$("#bookMsg"))};
$("#addManual").onclick=()=>{const q=$("#mQ").value.trim(),opts=[$("#mO1").value,$("#mO2").value,$("#mO3").value,$("#mO4").value].map(s=>s.trim());
 if(!q||opts.some(o=>!o)){toast("املأ السؤال والخيارات الأربعة");return}
 const item=[$("#mSubject").value,q,opts,parseInt($("#mRight").value)-1,$("#mExplain").value.trim()||"فكّر في الفكرة الأساسية للدرس.",$("#mExplain").value.trim()];
 if(editingIdx>=0){store.bank[editingIdx]=item;editingIdx=-1;toast("حُدّث السؤال")}else{store.bank.unshift(item);toast("أُضيف السؤال إلى البنك")}
 saveStore();renderBank();["mQ","mO1","mO2","mO3","mO4","mExplain"].forEach(id=>$("#"+id).value="")};
$("#exportBank").onclick=()=>downloadBlob(new Blob([JSON.stringify(store.bank.map(q=>({subject:q[0],question:q[1],options:q[2],correct:q[3]+1,hint:q[4],explanation:q[5]})),null,2)],{type:"application/json"}),"barq-teens-bank.json");
$("#restoreBank").onclick=()=>{store.bank=JSON.parse(JSON.stringify(DEFAULT_BANK));saveStore();renderBank();toast("استُعيدت الأسئلة الجاهزة (48 سؤالًا)")};
$("#bankFilter").onchange=renderBank;
function renderBank(){const f=$("#bankFilter").value;
 $("#bankInfo").textContent="في البنك "+store.bank.length+" سؤالًا. الأسئلة المضافة حديثًا تظهر أولًا في البوابات.";
 $("#qList").innerHTML=store.bank.map((q,i)=>({q:q,i:i})).filter(x=>!f||x.q[0]===f).slice(0,120).map(x=>
  '<div class="qitem"><p><span class="q-subject">'+esc(x.q[0])+"</span> <b>"+esc(x.q[1])+"</b><small>الصحيحة: "+esc(x.q[2][x.q[3]])+
  (x.q[5]?" • "+esc(x.q[5]):"")+'</small></p><button class="btn small" data-edit="'+x.i+'">تعديل</button><button class="btn small ghost" data-del="'+x.i+'">حذف</button></div>').join("")
  ||'<p class="howto">لا أسئلة في هذه المادة بعد.</p>';
 $$("#qList [data-del]").forEach(b=>b.onclick=()=>{if(store.bank.length<=1){toast("لا يمكن حذف آخر سؤال في البنك — أضف سؤالًا آخر أولًا");return}store.bank.splice(+b.dataset.del,1);saveStore();renderBank();toast("حُذف السؤال")});
 $$("#qList [data-edit]").forEach(b=>b.onclick=()=>{const q=store.bank[+b.dataset.edit];editingIdx=+b.dataset.edit;
  $("#mQ").value=q[1];$("#mSubject").value=SUBJECTS.includes(q[0])?q[0]:"معلومات عامة";
  q[2].forEach((o,i)=>$("#mO"+(i+1)).value=o);$("#mRight").value=q[3]+1;$("#mExplain").value=q[5]||"";
  $("#mQ").scrollIntoView({behavior:"smooth",block:"center"});toast("عدّل السؤال ثم اضغط «إضافة إلى البنك» لحفظ التعديل")});
}

/* ================= EXPORT ================= */
function seededHTML(){
 const root=document.documentElement.cloneNode(true),q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 qa("#barq-seed").forEach(e=>e.remove());
 ["#topbar","#foot","#view-home"].forEach(s=>{const e=q(s);if(e)e.hidden=false});
 ["#view-game","#view-result","#view-teacher","#storyOverlay","#gateOverlay","#toast","#teamFields","#qActions"].forEach(s=>{const e=q(s);if(e)e.hidden=true});
 qa("#modeSeg button").forEach(b=>b.classList.toggle("on",b.dataset.mode==="solo"));
 qa("#filters .chip").forEach(b=>b.classList.toggle("on",b.dataset.f==="all"));
 const mh=q("#modeHint");if(mh)mh.textContent="الوضع الفردي: 6 بوابات، نقاط وشارات وشهادة باسمك في النهاية.";
 const pb=q("#pauseBtn");if(pb)pb.textContent="إيقاف مؤقت";
 /* Clear every region rendered from stored data: the export carries the question bank only,
    never student names, records, badges, or result details baked into the downloaded file.
    All of these re-render from the exported file's own storage on load. */
 ["#hud","#pad","#qOpts","#qFeedback","#leaderList","#tourneyBox","#statsRow","#badgeRow","#dailyCard",
  "#gameGrid","#avatars","#qList","#resGrid","#resBadges"].forEach(s=>{const e=q(s);if(e)e.innerHTML=""});
 ["#resTitle","#resSub","#gTitle","#gSub","#howto","#storyTitle","#storyText","#storyHow","#storyLatin",
  "#qSubject","#qTurn","#qText","#bankInfo","#bulkMsg","#bookMsg"].forEach(s=>{const e=q(s);if(e)e.textContent=""});
 ["#playerName","#tLesson","#mQ","#mO1","#mO2","#mO3","#mO4","#mExplain"].forEach(s=>{const e=q(s);if(e)e.removeAttribute("value")});
 ["#bulkIn","#bookIn","#promptOut"].forEach(s=>{const e=q(s);if(e)e.textContent=""});
 const ta=q("#teamA"),tb=q("#teamB");if(ta)ta.setAttribute("value","الذئاب");if(tb)tb.setAttribute("value","الصقور");
 qa("option[selected]").forEach(o=>o.removeAttribute("selected"));
 [["#tStage","الثانوية"],["#tLevel","متقدم للمراهقين"]].forEach(pair=>{const sel=q(pair[0]);if(sel)[...sel.options].forEach(o=>{if(o.value===pair[1])o.setAttribute("selected","")})});
 let html="<!doctype html>\n"+root.outerHTML;
 const seed='<script id="barq-seed">try{var __s=JSON.parse(localStorage.getItem("barqTeens.v1")||"{}");__s.bank='+
  JSON.stringify(store.bank).replace(/</g,"\\u003c")+';localStorage.setItem("barqTeens.v1",JSON.stringify(__s))}catch(e){}<\/script>';
 return html.replace(/<body[^>]*>/,m=>m+seed)}
$("#exportHtml").onclick=()=>{downloadBlob(new Blob([seededHTML()],{type:"text/html"}),"barq-teens.html");toast("صُدّرت الحزمة HTML5 بأسئلتها الحالية")};
$("#copyEmbed").onclick=()=>copyText('<iframe src="barq-teens.html?game=esports-arena&embed=1" width="100%" height="720" style="border:0;border-radius:16px" allowfullscreen title="ألعاب برق للمراهقين"></iframe>',"نُسخ كود التضمين — غيّر معرّف اللعبة كما تشاء");
const CRC_TABLE=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zipStore(files){const enc=new TextEncoder();let offset=0;const chunks=[],central=[];
 files.forEach(f=>{const name=enc.encode(f.name),data=typeof f.data==="string"?enc.encode(f.data):f.data,crc=crc32(data);
  const head=new DataView(new ArrayBuffer(30));
  head.setUint32(0,0x04034b50,true);head.setUint16(4,20,true);head.setUint16(6,0x0800,true);
  head.setUint32(14,crc,true);head.setUint32(18,data.length,true);head.setUint32(22,data.length,true);head.setUint16(26,name.length,true);
  chunks.push(new Uint8Array(head.buffer),name,data);
  const cen=new DataView(new ArrayBuffer(46));
  cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);cen.setUint16(8,0x0800,true);
  cen.setUint32(16,crc,true);cen.setUint32(20,data.length,true);cen.setUint32(24,data.length,true);
  cen.setUint16(28,name.length,true);cen.setUint32(42,offset,true);
  central.push(new Uint8Array(cen.buffer),name);offset+=30+name.length+data.length});
 const cenSize=central.reduce((s,c)=>s+c.length,0);
 const end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,cenSize,true);end.setUint32(16,offset,true);
 return new Blob(chunks.concat(central,[new Uint8Array(end.buffer)]),{type:"application/zip"})}
$("#exportScorm").onclick=()=>{
 const manifest='<?xml version="1.0" encoding="UTF-8"?>\n<manifest identifier="BARQ-TEENS" version="1.2" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">\n'+
 '<organizations default="ORG1"><organization identifier="ORG1"><title>ألعاب برق للمراهقين</title>'+
 '<item identifier="ITEM1" identifierref="RES1"><title>ألعاب المراهقين التعليمية</title></item></organization></organizations>\n'+
 '<resources><resource identifier="RES1" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource></resources>\n</manifest>';
 downloadBlob(zipStore([{name:"imsmanifest.xml",data:manifest},{name:"index.html",data:seededHTML()}]),"barq-teens-scorm.zip");
 toast("صُدّرت حزمة SCORM 1.2 — ارفعها إلى منصة التعلم")};

/* ================= INPUT ================= */
const KEYMAP={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"," ":"space",a:"left",d:"d",w:"up",s:"down"};
document.addEventListener("keydown",e=>{
 const tag=(e.target.tagName||"").toLowerCase();
 if(tag==="input"||tag==="textarea"||tag==="select")return;
 if(!S||S.finished||S.paused||S.gateOpen||!$("#storyOverlay").hidden||$("#view-game").hidden)return;
 let k=KEYMAP[e.key]||e.key.toLowerCase();
 if(e.key==="a"&&S&&S.def.id!=="rhythm-beat")k="left";
 if(e.key==="d"&&S&&S.def.id!=="rhythm-beat")k="right";
 if(["left","right","up","down","space"].includes(k)&&!$("#view-game").hidden)e.preventDefault();
 if(e.repeat)return;pressKey(k,true)});
document.addEventListener("keyup",e=>{let k=KEYMAP[e.key]||e.key.toLowerCase();
 if(e.key==="a"&&S&&S.def.id!=="rhythm-beat")k="left";
 if(e.key==="d"&&S&&S.def.id!=="rhythm-beat")k="right";pressKey(k,false)});
function canvasPos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
cv.addEventListener("pointerdown",e=>{if(!S||S.paused||S.gateOpen||!$("#storyOverlay").hidden)return;const p=canvasPos(e);pointer.x=p.x;pointer.y=p.y;pointer.down=true;
 const mech=MECH[S.def.id];if(mech.down)mech.down(S.g,p.x,p.y);if(mech.click)mech.click(S.g,p.x,p.y);updateHUD()});
cv.addEventListener("pointermove",e=>{const p=canvasPos(e);pointer.x=p.x;pointer.y=p.y});
["pointerup","pointercancel"].forEach(ev=>cv.addEventListener(ev,e=>{pointer.down=false;
 if(S&&!S.paused&&!S.gateOpen&&$("#storyOverlay").hidden&&MECH[S.def.id].up)MECH[S.def.id].up(S.g)}));
window.addEventListener("beforeunload",()=>{if(scormAPI)try{scormAPI.LMSCommit("")}catch(e){}});

/* ================= INIT & API ================= */
$("#playerName").value=store.name||"";
$("#playerName").addEventListener("input",e=>{store.name=e.target.value.trim();saveStore()});
$("#soundBtn").textContent="الصوت: "+(store.sound?"يعمل":"صامت");
initTeacher();renderHome();renderBank();
window.BARQ_GAMES={version:"teens-1.0",
 games:GAMES.map(g=>({id:g.id,title:g.title,category:g.cat})),
 start:function(id,opts){startGame(id,opts||{})},
 getBank:function(){return JSON.parse(JSON.stringify(store.bank))},
 setBank:function(bank){if(Array.isArray(bank)){const valid=bank.filter(validQuestion).map(normQuestion);if(valid.length){store.bank=valid;saveStore();renderBank()}}},
 getRecords:function(){return JSON.parse(JSON.stringify(store.records))}};
const params=new URLSearchParams(location.search);
if(params.get("embed")==="1"){$("#topbar").hidden=true;$("#foot").hidden=true}
const startId=params.get("game");
if(startId&&GAMES.some(g=>g.id===startId))startGame(startId,{mode:params.get("mode")||"solo"});
postEvent("ready",{games:GAMES.map(g=>g.id)});