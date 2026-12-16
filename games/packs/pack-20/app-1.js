"use strict";
/* توافق مع متصفحات مدرسية أقدم: بديل آمن لـ roundRect إن غابت */
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h);return this};
}
/* ================= البيانات: 20 لعبة =================
   engine: lanes مسارات | shooter إطلاق | runner قفز | swing تأرجح
           duel قتال | football قدم | basketball سلة | tennis تنس | pirate قراصنة */
var GAMES=[
{id:"car-race",name:"سباق السيارات",emo:"🏎️",desc:"تفادَ السيارات واجمع العملات على الطريق السريع",engine:"lanes",player:"🏎️",obst:["🚗","🚙","🚧"],pick:"🪙",sky:["#2b1055","#7597de"],ground:"#333a4d",scene:"city",c1:"#f43f5e",c2:"#ff7a1a",bonus:"دفعة نيترو خارقة!",penalty:"تعطّلت سيارتك وبطُؤت!"},
{id:"football",name:"كرة القدم",emo:"⚽",desc:"راوغ المدافعين وسدّد في المرمى متجاوزًا الحارس",engine:"football",player:"🏃",obst:["🧍"],pick:"⭐",sky:["#0ea5e9","#bae6fd"],ground:"#16a34a",scene:"stadium",c1:"#16a34a",c2:"#0ea5e9",bonus:"سرعة انطلاق صاروخية!",penalty:"أُصبت بالإرهاق وبطُؤت!"},
{id:"plane-combat",name:"قتال الطائرات",emo:"✈️",desc:"حلّق وأسقط طائرات العدو في معركة جوية",engine:"shooter",player:"🛩️",obst:["✈️","🛸"],pick:"⭐",sky:["#1e3a8a","#7dd3fc"],ground:"#1d4ed8",scene:"clouds",c1:"#2563eb",c2:"#06b6d4",bonus:"محرك نفاث مضاعف!",penalty:"تضرر جناحك وبطُؤت!"},
{id:"web-hero",name:"البطل الشبكي",emo:"🦸",desc:"تأرجح بالخيوط بين ناطحات السحاب واجمع النجوم",engine:"swing",player:"🦸",obst:["🦅"],pick:"⭐",sky:["#312e81","#f472b6"],ground:"#1e1b4b",scene:"buildings",c1:"#dc2626",c2:"#1d4ed8",bonus:"خيوط ذهبية وقوة مضاعفة!",penalty:"تشابكت خيوطك وبطُؤت!"},
{id:"martial-arts",name:"القتال الحركي",emo:"🥋",desc:"فنون قتالية: اقترب واضرب خصمك واقفز لتفادي ضرباته",engine:"duel",player:"🥋",enemy:"🥷",pick:"⭐",sky:["#7c2d12","#fdba74"],ground:"#92400e",scene:"dojo",c1:"#ea580c",c2:"#dc2626",bonus:"طاقة قتالية متفجرة!",penalty:"تراجعت قوتك وبطُؤت!"},
{id:"motorbike",name:"سباق الدراجات",emo:"🏍️",desc:"انطلق بدراجتك النارية بين السيارات في الصحراء",engine:"lanes",player:"🏍️",obst:["🚗","🪨","🌵"],pick:"🪙",sky:["#f59e0b","#fde68a"],ground:"#b45309",scene:"desert",c1:"#d97706",c2:"#dc2626",bonus:"توربو الدراجة النارية!",penalty:"انزلقت دراجتك وبطُؤت!"},
{id:"space",name:"سفينة الفضاء",emo:"🚀",desc:"دمّر الكويكبات والفضائيين بين النجوم",engine:"shooter",player:"🚀",obst:["☄️","👾","🛸"],pick:"💎",sky:["#030712","#312e81"],ground:"#111827",scene:"space",c1:"#7c3aed",c2:"#db2777",bonus:"درع طاقة وسرعة ضوئية!",penalty:"تضرر هيكل السفينة وبطُؤت!"},
{id:"pirates",name:"القراصنة والكنز",emo:"🏴‍☠️",desc:"أبحر واجمع صناديق الكنز وحطّم الصخور بالمدفع",engine:"pirates",player:"⛵",obst:["🪨","🦈"],pick:"💰",sky:["#0369a1","#7dd3fc"],ground:"#0284c7",scene:"sea",c1:"#0f766e",c2:"#0369a1",bonus:"رياح مواتية تدفع شراعك!",penalty:"اصطدمت بصخرة وبطُؤت!"},
{id:"jungle-platform",name:"مغامرة الغابة",emo:"🐒",desc:"اقفز فوق الجذوع والثعابين واجمع الموز",engine:"runner",player:"🐒",obst:["🪵","🐍","🪨"],pick:"🍌",sky:["#065f46","#a7f3d0"],ground:"#166534",scene:"jungle-platform",c1:"#059669",c2:"#65a30d",bonus:"قفزات قرد خارقة!",penalty:"تشابكت في الأغصان وبطُؤت!"},
{id:"basketball",name:"كرة السلة",emo:"🏀",desc:"تحرّك وصوّب الكرة في السلة بقوة مضبوطة",engine:"basketball",player:"⛹️",obst:[],pick:"⭐",sky:["#9a3412","#fed7aa"],ground:"#c2410c",scene:"court",c1:"#ea580c",c2:"#7c3aed",bonus:"يد ذهبية لا تخطئ!",penalty:"اهتزت يدك وبطُؤت!"},
{id:"horse-race",name:"سباق الخيول",emo:"🐎",desc:"امتطِ حصانك وتفادَ الحواجز في المضمار",engine:"lanes",player:"🏇",obst:["🚧","🐴","🪵"],pick:"🥕",sky:["#0ea5e9","#e0f2fe"],ground:"#a16207",scene:"track",c1:"#b45309",c2:"#16a34a",bonus:"انطلاقة الحصان البطل!",penalty:"تعثر حصانك وبطُؤت!"},
{id:"submarine",name:"الغواصة العميقة",emo:"🤿",desc:"غُص في الأعماق ودمّر الألغام واجمع اللآلئ",engine:"shooter",player:"🛟",obst:["🦈","💣","🐙"],pick:"🦪",sky:["#082f49","#0e7490"],ground:"#164e63",scene:"underwater",c1:"#0891b2",c2:"#155e75",bonus:"تيار بحري يدفعك بسرعة!",penalty:"تسرب الماء وبطُؤت!"},
{id:"dinosaur",name:"الهروب من الديناصور",emo:"🦖",desc:"اهرب واقفز فوق الصخور قبل أن يلحق بك!",engine:"runner",player:"🏃",obst:["🪨","🌵","🪵"],pick:"🍖",sky:["#7c2d12","#fca5a5"],ground:"#78350f",scene:"prehistoric",c1:"#dc2626",c2:"#92400e",bonus:"أدرينالين الهروب الكبير!",penalty:"اقترب الديناصور وبطُؤت!"},
{id:"ninja",name:"النينجا والأسطح",emo:"🥷",desc:"اقفز قفزة مزدوجة فوق أسطح المدينة ليلًا",engine:"runner",player:"🥷",obst:["📡","🧱","🐈‍⬛"],pick:"⭐",sky:["#0f172a","#334155"],ground:"#1e293b",scene:"rooftops",c1:"#334155",c2:"#7c3aed",bonus:"خفة النينجا الأسطورية!",penalty:"انزلقت على السطح وبطُؤت!"},
{id:"boat-race",name:"سباق القوارب",emo:"🚤",desc:"سابق بقاربك السريع وتفادَ العوامات",engine:"lanes",player:"🚤",obst:["🛟","⛵","🪨"],pick:"🪙",sky:["#0284c7","#bae6fd"],ground:"#0369a1",scene:"river",c1:"#0284c7",c2:"#06b6d4",bonus:"موجة دافعة خارقة!",penalty:"علقت في الدوامة وبطُؤت!"},
{id:"boxing",name:"الملاكمة",emo:"🥊",desc:"وجّه اللكمات القاضية واقفز لتفادي لكمات خصمك",engine:"duel",player:"🥊",enemy:"🤼",pick:"⭐",sky:["#450a0a","#991b1b"],ground:"#7f1d1d",scene:"ring",c1:"#dc2626",c2:"#450a0a",bonus:"لكمة قاضية مضاعفة!",penalty:"ترنّحت من ضربة وبطُؤت!"},
{id:"tennis",name:"التنس",emo:"🎾",desc:"ردّ الكرة بمضربك وتغلّب على خصمك في الملعب",engine:"tennis",player:"🎾",obst:[],pick:"⭐",sky:["#166534","#bbf7d0"],ground:"#15803d",scene:"tennis",c1:"#16a34a",c2:"#ca8a04",bonus:"ضربة إرسال صاروخية!",penalty:"شدّ عضلي وبطُؤت!"},
{id:"skiing",name:"التزلج على الثلج",emo:"⛷️",desc:"انزلق بسرعة بين أشجار الصنوبر ورجال الثلج",engine:"lanes",player:"⛷️",obst:["🌲","⛄","🪨"],pick:"⭐",sky:["#38bdf8","#e0f2fe"],ground:"#f8fafc",scene:"snow",c1:"#0284c7",c2:"#e2e8f0",bonus:"انزلاق جليدي سريع!",penalty:"غرست في الثلج وبطُؤت!"},
{id:"robots",name:"قتال الروبوتات",emo:"🤖",desc:"أطلق النار من روبوتك ودمّر الروبوتات المعادية",engine:"duel",player:"🤖",enemy:"🦾",pick:"🔋",sky:["#111827","#374151"],ground:"#1f2937",scene:"factory",c1:"#6d28d9",c2:"#0891b2",bonus:"بطارية طاقة فائقة!",penalty:"عطل في الدوائر وبطُؤت!",ranged:true},
{id:"wizard-dragon",name:"الساحر والتنين",emo:"🧙‍♂️",desc:"ألقِ تعاويذك النارية على التنين في القلعة",engine:"duel",player:"🧙‍♂️",enemy:"🐉",pick:"🔮",sky:["#2e1065","#7c3aed"],ground:"#3b0764",scene:"castle",c1:"#7c3aed",c2:"#db2777",bonus:"سحر ناري مضاعف!",penalty:"انطفأت عصاك وبطُؤت!",ranged:true,flyingEnemy:true}
];
var LEVEL_NAMES={easy:"سهل",medium:"متوسط",hard:"صعب"};

/* ================= بنك الأسئلة الافتراضي (لغة عربية) ================= */
function Q(q,c,a,level,exp){return{q:q,c:c,a:a,level:level,exp:exp||""}}
var DEFAULT_QUESTIONS=[
Q("ما مرادف كلمة «سعيد»؟",["حزين","مسرور","غاضب","متعب"],1,"easy","«مسرور» بمعنى سعيد وفرح."),
Q("ما ضد كلمة «كبير»؟",["طويل","واسع","صغير","قوي"],2,"easy","ضد كبير هو صغير."),
Q("ما جمع كلمة «كتاب»؟",["كاتبون","كتب","مكتبات","كتيّبات"],1,"easy","جمع كتاب: كُتُب."),
Q("ما مؤنث كلمة «معلّم»؟",["معلّمة","معلّمون","تعليم","عالِمة"],0,"easy","مؤنث معلّم: معلّمة."),
Q("كلمة «يكتبُ» هي:",["اسم","فعل ماضٍ","فعل مضارع","حرف"],2,"easy","«يكتب» فعل مضارع يدل على الحاضر."),
Q("أيّ كلمة حرف جر؟",["في","هو","كتبَ","جميل"],0,"easy","«في» من حروف الجر."),
Q("ما مفرد كلمة «أشجار»؟",["شجر","شجرة","مشجر","شجيرات"],1,"easy","مفرد أشجار: شجرة."),
Q("بمَ تنتهي الجملة الاستفهامية؟",["نقطة .","فاصلة ،","علامة استفهام ؟","علامة تعجب !"],2,"easy","تنتهي الجملة الاستفهامية بعلامة الاستفهام ؟"),
Q("ما ضد كلمة «النهار»؟",["الصباح","الليل","المساء","الفجر"],1,"easy","ضد النهار هو الليل."),
Q("اسم الإشارة للقريب المذكّر هو:",["هذه","تلك","هذا","ذلك"],2,"easy","«هذا» اسم إشارة للقريب المذكّر."),
Q("ضمير المتكلم المفرد هو:",["أنتَ","هو","نحن","أنا"],3,"easy","«أنا» ضمير المتكلم المفرد."),
Q("ما مرادف كلمة «سريع»؟",["بطيء","مسرع","ثقيل","هادئ"],1,"easy","«مسرع» بمعنى سريع."),

Q("الفاعل في الجملة يكون دائمًا:",["منصوبًا","مجرورًا","مرفوعًا","مجزومًا"],2,"medium","الفاعل مرفوع دائمًا."),
Q("المبتدأ في جملة «العلمُ نافعٌ» هو:",["نافعٌ","العلمُ","لا يوجد مبتدأ","الجملة فعلية"],1,"medium","«العلمُ» مبتدأ مرفوع، و«نافعٌ» خبر."),
Q("أيّ كلمة جمع مؤنث سالم؟",["معلّمات","طالباتٌ مجتهداتٌ","كتب","أقلام"],0,"medium","«معلّمات» جمع مؤنث سالم ينتهي بألف وتاء."),
Q("أيّ فعلٍ ماضٍ؟",["يقرأ","اقرأ","قرأَ","قارئ"],2,"medium","«قرأَ» فعل ماضٍ."),
Q("همزة القطع في كلمة:",["استخرج","أكلَ","اكتبْ","المدرسة"],1,"medium","همزة «أكلَ» همزة قطع تُنطق وتُكتب."),
Q("ما مرادف كلمة «شجاع»؟",["جبان","مقدام","حذر","هادئ"],1,"medium","«مقدام» بمعنى شجاع."),
Q("ما ضد كلمة «الكرم»؟",["الجود","السخاء","البخل","العطاء"],2,"medium","ضد الكرم هو البخل."),
Q("أداة نصب للفعل المضارع هي:",["لم","لن","لا الناهية","إنْ الشرطية"],1,"medium","«لن» تنصب الفعل المضارع."),
Q("المفعول به في «قرأ الطالبُ الدرسَ» هو:",["قرأ","الطالبُ","الدرسَ","لا يوجد"],2,"medium","«الدرسَ» مفعول به منصوب."),
Q("الكلمة المنتهية بتاء مربوطة هي:",["بيت","مدرسة","وقت","صوت"],1,"medium","«مدرسة» تنتهي بتاء مربوطة."),
Q("أسلوب النهي في جملة:",["لا تتأخرْ عن الدرس","هل تأخرت؟","ما أجملَ الدرسَ!","تأخرتُ عن الدرس"],0,"medium","«لا تتأخرْ» نهيٌ عن التأخر."),
Q("الحال في الجملة يكون:",["مرفوعًا","منصوبًا","مجرورًا","مجزومًا"],1,"medium","الحال منصوب دائمًا."),

Q("خبر «إنَّ» يكون:",["منصوبًا","مرفوعًا","مجرورًا","مجزومًا"],1,"hard","«إنَّ» تنصب الاسم وترفع الخبر."),
Q("«كان» وأخواتها:",["تنصب الاسم وترفع الخبر","ترفع الاسم وتنصب الخبر","تجزم الفعل","تجرّ الاسم"],1,"hard","كان ترفع الاسم وتنصب الخبر."),
Q("أيّ كلمة ممنوعة من الصرف؟",["كتاب","مساجد","طالب","قلم"],1,"hard","«مساجد» صيغة منتهى الجموع، ممنوعة من الصرف."),
Q("«إيّاك» في «إيّاك نعبد» ضمير:",["رفع منفصل","نصب منفصل","جر متصل","رفع متصل"],1,"hard","«إيّاك» ضمير نصب منفصل."),
Q("جمع التكسير في الكلمات:",["معلّمون","رجال","طالبات","مهندسون"],1,"hard","«رجال» جمع تكسير تغيّرت فيه صورة المفرد."),
Q("مصدر الفعل «انطلقَ» هو:",["انطلاق","منطلق","طليق","انطلقٌ"],0,"hard","مصدر انطلقَ: انطلاق."),
Q("اسم الفاعل من «كتبَ» هو:",["مكتوب","كاتب","كتابة","مكتب"],1,"hard","اسم الفاعل من كتبَ: كاتب."),
Q("صيغة المبالغة في الكلمات:",["غافر","غفّار","مغفور","غفران"],1,"hard","«غفّار» على وزن فعّال، صيغة مبالغة."),
Q("المثنى يُرفع بـ:",["الواو","الألف","الياء","الضمة"],1,"hard","المثنى يُرفع بالألف ويُنصب ويُجر بالياء."),
Q("لام التعليل في جملة:",["ذهبتُ إلى المدرسة لأتعلّمَ","واللهِ لأنجحنَّ","ليتَ الشبابَ عائدٌ","لم يلعبْ"],0,"hard","«لأتعلّمَ» اللام للتعليل، أي بسبب التعلم."),
Q("البدل في «جاء أخوك محمدٌ» هو:",["جاء","أخوك","محمدٌ","لا يوجد بدل"],2,"hard","«محمدٌ» بدل من «أخوك»."),
Q("اسم المفعول من «فتحَ» هو:",["فاتح","مفتوح","فتح","مفتاح"],1,"hard","اسم المفعول من فتحَ: مفتوح.")
];

/* ================= الحفظ الدائم على الجهاز ================= */
/* مفاتيح الحفظ على الجهاز:
   - games20_questions_v1 : بنك الأسئلة المشترك (وضع المعلم)
   - barq_questions_v1    : مفتاح حقن الأسئلة من الموقع المضيف؛ إن وُجدت فيه
                            مصفوفة أسئلة صالحة [{q,c:[4 خيارات],a:0-3,level,exp}]
                            تُستخدم كبنك أسئلة، وتُحدَّث مع كل حفظ من وضع المعلم.
   - games20_results_v1   : سجل النتائج */
var LS_Q="games20_questions_v1",LS_BARQ="barq_questions_v1",LS_R="games20_results_v1",LS_N="games20_student_name";
function lsGet(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function validQuestionList(list){
  if(!Array.isArray(list)||!list.length)return null;
  var out=[];
  for(var i=0;i<list.length;i++){
    var q=list[i];
    if(!q||typeof q.q!=="string"||!q.q.trim())return null;
    if(!Array.isArray(q.c)||q.c.length!==4)return null;
    var c=q.c.map(function(v){return String(v)});
    if(c.some(function(v){return !v.trim()}))return null;
    var a=parseInt(q.a,10);if(!(a>=0&&a<=3))return null;
    out.push({q:q.q,c:c,a:a,level:["easy","medium","hard"].indexOf(q.level)>-1?q.level:"medium",exp:q.exp?String(q.exp):""});
  }
  return out;
}
var _bhq=window.__BARQ_HASH&&Array.isArray(window.__BARQ_HASH.questions)?validQuestionList(window.__BARQ_HASH.questions):null;
var questions=_bhq||validQuestionList(lsGet(LS_BARQ))||lsGet(LS_Q);
if(!questions||!questions.length){questions=JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));lsSet(LS_Q,questions)}
var results=lsGet(LS_R)||[];
function saveQuestions(){lsSet(LS_Q,questions);lsSet(LS_BARQ,questions)}
function saveResults(){lsSet(LS_R,results)}

/* ================= SCORM 1.2 ================= */
var scormAPI=null,scormReady=false;
function findScormAPI(win){
  var tries=0;
  while(win&&tries<12){
    if(win.API)return win.API;
    if(win.parent===win)break;
    win=win.parent;tries++;
  }
  return null;
}
function initScorm(){
  try{
    scormAPI=findScormAPI(window);
    if(!scormAPI&&window.opener)scormAPI=findScormAPI(window.opener);
    if(scormAPI&&scormAPI.LMSInitialize("")==="true"){
      scormReady=true;
      var nm=scormAPI.LMSGetValue("cmi.core.student_name");
      if(nm){
        nm=String(nm).trim();
        if(nm.indexOf(",")>-1){var p=nm.split(",");nm=(p[1]+" "+p[0]).trim()}
        var inp=document.getElementById("studentName");
        if(inp&&!inp.value)inp.value=nm;
      }
    }
  }catch(e){scormReady=false}
}
function sendScormScore(correct,total){
  if(!scormReady||!scormAPI)return false;
  try{
    var pct=total>0?Math.round(correct/total*100):0;
    scormAPI.LMSSetValue("cmi.core.score.raw",String(pct));
    scormAPI.LMSSetValue("cmi.core.score.min","0");
    scormAPI.LMSSetValue("cmi.core.score.max","100");
    scormAPI.LMSSetValue("cmi.core.lesson_status","completed");
    return scormAPI.LMSCommit("")==="true";
  }catch(e){return false}
}