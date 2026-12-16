'use strict';
/* ================= بيانات الألعاب ================= */
var GAMES=[
 {id:'slingshot',title:'قاذفة المقلاع',cat:'حركة وفيزياء',desc:'اسحب الحجر في المقلاع وأطلقه لهدم الأبراج وإصابة الأهداف الذهبية.',how:'اسحب الحجر بالماوس أو الإصبع ثم أفلته. بلوحة المفاتيح: الأسهم للتصويب ومسافة للإطلاق.',power:'حجر ناري مضاعف النقاط',penalty:'اهتزاز المقلاع'},
 {id:'garden-defense',title:'دفاع الحديقة',cat:'دفاع واستراتيجية',desc:'ازرع وحدات نباتية في ثلاثة مسارات لصد الغزاة قبل وصولهم إلى البيت.',how:'انقر مسارًا لزرع نبتة (تكلف شمسًا)، وانقر الشمس المتساقطة لجمعها. مفاتيح ١-٣ للزرع.',power:'موجة بذور في كل المسارات',penalty:'غزاة أسرع'},
 {id:'candy-rope',title:'الحلوى والحبل',cat:'حركة وفيزياء',desc:'اقطع الحبال في اللحظة المناسبة لتصل الحلوى إلى السلة وتجمع النجوم.',how:'مرّر إصبعك أو الماوس عبر الحبل لقطعه، أو اضغط C. الأسهم تؤرجح الحلوى.',power:'نجوم إضافية ومغناطيس',penalty:'رياح تعاكس الحلوى'},
 {id:'fruit-slice',title:'تقطيع الفاكهة',cat:'مهارة وسرعة',desc:'قطّع الفاكهة المتطايرة بحركة سريعة، وتجنّب القنابل السوداء.',how:'حرّك الماوس أو إصبعك بسرعة عبر الفاكهة. بلوحة المفاتيح: الأسهم تحرك النصل.',power:'فاكهة ذهبية مضاعفة',penalty:'قنابل أكثر'},
 {id:'flow-connect',title:'توصيل المسارات',cat:'ألغاز',desc:'وصّل كل زوج من النقاط الملونة بمسار دون أن تتقاطع المسارات.',how:'اسحب من نقطة ملونة إلى شريكتها. بلوحة المفاتيح: اختر اللون برقم ثم الأسهم للتمديد.',power:'تلميح يكشف مسارًا',penalty:'يُمسح مسار واحد'},
 {id:'vertical-jumper',title:'القافز العمودي',cat:'حركة وفيزياء',desc:'اقفز على المنصات الصاعدة واجمع النجوم ولا تسقط إلى الأسفل.',how:'الأسهم أو A/D للحركة، أو حرّك الماوس/إصبعك يمينًا ويسارًا.',power:'منصات أوسع ونابض',penalty:'منصات أضيق'},
 {id:'traffic-rider',title:'سائق المرور',cat:'سباق ومراوغة',desc:'قُد دراجتك بين السيارات، وتجاوزها عن قرب لتكسب نقاطًا إضافية.',how:'الأسهم أو A/D للتنقل بين المسارات، أو انقر يمين الشاشة ويسارها.',power:'نيترو وسرعة مضاعفة',penalty:'تباطؤ وازدحام'},
 {id:'galaxy-defense',title:'دفاع المجرة',cat:'دفاع واستراتيجية',desc:'احمِ الكوكب بسفينتك: دمّر النيازك وسفن الغزاة قبل أن تصيبه.',how:'حرّك السفينة بالماوس أو الإصبع أو الأسهم، وإطلاق النار تلقائي.',power:'درع وطلقات ثلاثية',penalty:'نيازك أسرع'},
 {id:'flip-diving',title:'الغوص البهلواني',cat:'رياضة ومهارة',desc:'اقفز من الجرف، وأدر الشقلبات، وادخل الماء بجسم مستقيم لنقاط كاملة.',how:'اضغط مطولًا للقفز والشقلبة، وأفلت لتستقيم قبل الماء. مسافة تعمل أيضًا.',power:'منصة أعلى ونقاط مضاعفة',penalty:'رياح تدفعك'},
 {id:'unit-arena',title:'ساحة الوحدات',cat:'دفاع واستراتيجية',desc:'انشر وحداتك ببطاقات الطاقة في مسارين ودمّر برج الخصم قبل أن يدمر برجك.',how:'اختر بطاقة وحدة ثم انقر مسارًا، أو مفاتيح ١-٣ ثم Q/W للمسارين.',power:'طاقة كاملة ووحدة عملاقة',penalty:'خصم أقوى مؤقتًا'},
 {id:'star-catcher',title:'صائد النجوم',cat:'مهارة وسرعة',desc:'حرّك منصتك لالتقاط النجوم المتساقطة وتجنّب الصخور.',how:'حرّك الماوس أو إصبعك أو الأسهم لتحريك المنصة.',power:'مغناطيس يجذب النجوم',penalty:'صخور أكثر'},
 {id:'tower-balance',title:'برج التوازن',cat:'ألغاز',desc:'أسقط الكتل المتأرجحة فوق بعضها بدقة لبناء أطول برج متوازن.',how:'انقر أو اضغط مسافة لإسقاط الكتلة في اللحظة المناسبة.',power:'كتلة أوسع وأبطأ',penalty:'تأرجح أسرع'}
];
var CATS=['الكل','حركة وفيزياء','دفاع واستراتيجية','ألغاز','مهارة وسرعة','سباق ومراوغة','رياضة ومهارة'];
window.BARQ_GAMES=GAMES.map(function(g){return{id:g.id,title:g.title,category:g.cat,description:g.desc};});

/* ================= أسئلة جاهزة: لغة عربية، ٣ مستويات ================= */
function Q(q,c,a,e,l){return{q:q,choices:c,answer:a,explanation:e,level:l};}
var SEED=[
Q('ما ضد كلمة «كبير»؟',['صغير','طويل','سريع','قوي'],0,'ضد كبير هو صغير.',1),
Q('ما جمع كلمة «كتاب»؟',['كتابات','كتب','مكتبات','كاتبون'],1,'جمع كتاب: كُتُب.',1),
Q('أي كلمة فعل ماضٍ؟',['يكتب','اكتب','كتب','كاتب'],2,'«كتب» فعل ماضٍ يدل على حدث وقع وانتهى.',1),
Q('اسم الإشارة المناسب للمؤنث المفرد هو:',['هذا','هذه','هؤلاء','ذلك'],1,'«هذه» اسم إشارة للمؤنث المفرد القريب.',1),
Q('ما مرادف كلمة «سعيد»؟',['حزين','غاضب','فرِح','متعب'],2,'مرادف سعيد: فرِح.',1),
Q('ما علامة الترقيم في نهاية الجملة الاستفهامية؟',['النقطة','الفاصلة','علامة التعجب','علامة الاستفهام'],3,'تنتهي الجملة الاستفهامية بعلامة الاستفهام (؟).',1),
Q('ما جمع كلمة «مدرسة»؟',['مدرسات','مدارس','دراسات','مدرسون'],1,'جمع مدرسة: مدارس.',1),
Q('ما ضد كلمة «الليل»؟',['المساء','الفجر','النهار','الظلام'],2,'ضد الليل هو النهار.',1),
Q('أي كلمة حرف جر؟',['في','ثم','لن','هل'],0,'«في» حرف جر، و«ثم» حرف عطف، و«لن» حرف نصب، و«هل» حرف استفهام.',1),
Q('ما مثنى كلمة «قلم»؟',['أقلام','قلمان','قلمات','مقلمة'],1,'مثنى قلم: قلمان في حالة الرفع.',1),
Q('كلمة «جميل» في جملة «المنظر جميل» نوعها:',['فعل','حرف','صفة','ضمير'],2,'«جميل» صفة تصف المنظر.',1),
Q('أي كلمة تبدأ بهمزة قطع؟',['اسم','ابن','أكل','امرأة'],2,'همزة «أكل» همزة قطع تُنطق وتُكتب دائمًا.',1),
Q('في جملة «كتب الطالب الدرس» الفاعل هو:',['كتب','الطالب','الدرس','لا يوجد فاعل'],1,'الفاعل هو من قام بالفعل: الطالب.',2),
Q('المبتدأ في الجملة الاسمية يكون:',['منصوبًا','مجرورًا','مرفوعًا','مجزومًا'],2,'المبتدأ اسم مرفوع يبدأ به الكلام غالبًا.',2),
Q('أي جمع من جموع التكسير؟',['معلمون','أشجار','طالبات','مهندسون'],1,'«أشجار» جمع تكسير تغيّرت فيه صورة المفرد.',2),
Q('«كان» وأخواتها ترفع الاسم و…',['ترفع الخبر','تنصب الخبر','تجر الخبر','تجزم الخبر'],1,'كان ترفع الاسم وتنصب الخبر.',2),
Q('المفعول به في جملة «قرأت القصة» هو:',['قرأت','القصة','الفاعل مستتر فقط','لا يوجد'],1,'«القصة» وقع عليها فعل القراءة فهي مفعول به منصوب.',2),
Q('همزة الوصل توجد في كلمة:',['أحمد','إيمان','استمع','أستاذ'],2,'همزة «استمع» همزة وصل تسقط في درج الكلام.',2),
Q('أي جملة أسلوب نهي؟',['لا تلعب في الشارع','هل لعبت؟','ما أجمل اللعب!','لعب الولد'],0,'«لا تلعب» نهي عن اللعب بلا الناهية والفعل المضارع المجزوم.',2),
Q('المثنى يُرفع بـ:',['الواو','الألف','الياء','الضمة'],1,'المثنى يرفع بالألف وينصب ويجر بالياء.',2),
Q('أي كلمة حرف عطف؟',['على','ثم','لم','إنّ'],1,'«ثم» حرف عطف يفيد الترتيب مع التراخي.',2),
Q('الاسم الموصول المناسب لجمع الذكور هو:',['الذي','التي','الذين','اللذان'],2,'«الذين» اسم موصول لجمع الذكور.',2),
Q('علامة نصب جمع المؤنث السالم هي:',['الفتحة','الألف','الياء','الكسرة'],3,'جمع المؤنث السالم ينصب بالكسرة نيابة عن الفتحة.',2),
Q('في جملة «إن العلم نافع» خبر إن هو:',['إن','العلم','نافع','لا يوجد خبر'],2,'«نافع» خبر إن مرفوع، و«العلم» اسمها منصوب.',2),
Q('أي كلمة ممنوعة من الصرف؟',['كتاب','مساجد','طالب','قلم'],1,'«مساجد» صيغة منتهى الجموع فهي ممنوعة من الصرف.',3),
Q('في جملة «إن تجتهد تنجح» أسلوب:',['تعجب','شرط','نداء','قسم'],1,'«إن» أداة شرط جازمة، وتجتهد فعل الشرط وتنجح جوابه.',3),
Q('الحال في جملة «عاد الطالب مسرورًا» هي:',['عاد','الطالب','مسرورًا','لا توجد حال'],2,'«مسرورًا» حال منصوبة تبين هيئة الطالب عند العودة.',3),
Q('«لا» النافية للجنس تعمل عمل إن فتنصب:',['الخبر','الاسم','الفاعل','المبتدأ الثاني'],1,'لا النافية للجنس تنصب الاسم وترفع الخبر.',3),
Q('تمييز «كم» الاستفهامية يكون:',['جمعًا مجرورًا','مفردًا منصوبًا','مثنى مرفوعًا','فعلًا مضارعًا'],1,'تمييز كم الاستفهامية مفرد منصوب، مثل: كم كتابًا قرأت؟',3),
Q('اسم الفاعل من الفعل «كتب» هو:',['مكتوب','كاتب','مكتبة','كتابة'],1,'اسم الفاعل من كتب على وزن فاعل: كاتب.',3),
Q('مصدر الفعل «استخرج» هو:',['خارج','مخرج','استخراج','خروج'],2,'مصدر استخرج: استخراج على وزن استفعال.',3),
Q('وزن كلمة «مكتبة» هو:',['مفعلة','فاعلة','مفعول','افتعال'],0,'مكتبة على وزن مفعلة.',3),
Q('في جملة «حضر الطلاب كلهم» كلمة «كلهم» توكيد:',['لفظي','معنوي','بدل','نعت'],1,'«كلهم» توكيد معنوي يزيل احتمال عدم الشمول.',3),
Q('البدل في جملة «زارنا المدير أحمد» هو:',['زارنا','المدير','أحمد','نا'],2,'«أحمد» بدل مطابق من المدير يوضحه.',3),
Q('أي فعل من الأفعال الخمسة؟',['يكتبون','كتبوا','اكتبوا','كاتبون'],0,'«يكتبون» فعل مضارع اتصلت به واو الجماعة فهو من الأفعال الخمسة.',3),
Q('علامة جزم الفعل المضارع المعتل الآخر هي:',['السكون','حذف حرف العلة','حذف النون','الفتحة'],1,'يجزم المضارع المعتل الآخر بحذف حرف العلة، مثل: لم يدعُ.',3)
];

/* ================= أدوات وحالة ================= */
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function uid(){return 'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
var toastTimer=null;
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show');},3200);}
var confirmResolve=null;
function askConfirm(title,text){return new Promise(function(res){confirmResolve=res;$('confirmTitle').textContent=title;$('confirmText').textContent=text;$('confirmModal').classList.remove('hidden');});}
$('confirmYes').onclick=function(){$('confirmModal').classList.add('hidden');if(confirmResolve)confirmResolve(true);};
$('confirmNo').onclick=function(){$('confirmModal').classList.add('hidden');if(confirmResolve)confirmResolve(false);};

var LS_Q='barq-pack2-questions-v1', LS_R='barq-pack2-results-v1', LS_INJECT='barq-questions';
function lsGet(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function normalizeQuestion(raw){
  if(!raw||typeof raw!=='object')return null;
  var q=raw.q||raw.question||raw.text||'';
  var choices=raw.choices||raw.options||raw.answers||[];
  if(!Array.isArray(choices))return null;
  choices=choices.map(function(c){return String(c).trim();}).filter(Boolean);
  var answer=raw.answer;
  if(typeof answer==='string'){
    var idx=choices.indexOf(answer.trim());
    if(idx>=0)answer=idx;
    else{var letters={'أ':0,'ا':0,'ب':1,'ج':2,'د':3,'A':0,'B':1,'C':2,'D':3};answer=letters[answer.trim()];}
  }
  answer=parseInt(answer,10);
  var level=parseInt(raw.level,10); if(!(level>=1&&level<=3))level=2;
  if(!String(q).trim()||choices.length<2||isNaN(answer)||answer<0||answer>=choices.length)return null;
  return{id:raw.id||uid(),q:String(q).trim(),choices:choices.slice(0,4),answer:Math.min(answer,3),explanation:String(raw.explanation||raw.explain||'').trim(),level:level};
}
var bank=[];
function loadBank(){
  var _bhq=window.__BARQ_HASH&&Array.isArray(window.__BARQ_HASH.questions)?window.__BARQ_HASH.questions.map(normalizeQuestion).filter(Boolean):null;
  if(_bhq&&_bhq.length){bank=_bhq;updateBankInfo();return;}
  var injected=lsGet(LS_INJECT);
  if(Array.isArray(injected)&&injected.length){
    var norm=injected.map(normalizeQuestion).filter(Boolean);
    if(norm.length){bank=norm;saveBank();try{localStorage.removeItem(LS_INJECT);}catch(e){}return;}
  }
  var saved=lsGet(LS_Q);
  if(Array.isArray(saved)&&saved.length){
    var n=saved.map(normalizeQuestion).filter(Boolean);
    if(n.length){bank=n;return;}
  }
  bank=SEED.map(function(s){var c=normalizeQuestion(s);return c;});
  saveBank();
}
function saveBank(){lsSet(LS_Q,bank);updateBankInfo();}
function loadResults(){var r=lsGet(LS_R);return Array.isArray(r)?r:[];}
function saveResults(r){lsSet(LS_R,r);}
function levelName(l){return l===1?'ابتدائي':l===3?'متقدم':'متوسط';}
function updateBankInfo(){
  var c=[0,0,0,0];bank.forEach(function(q){c[q.level]++;});
  $('bankInfo').textContent='بنك الأسئلة الحالي: '+bank.length+' سؤالًا (ابتدائي '+c[1]+'، متوسط '+c[2]+'، متقدم '+c[3]+'). يحرّره المعلم من زر «وضع المعلم» ويُحفظ على هذا الجهاز.';
}

/* ================= تحليل الإدراج الجماعي ================= */
var PROMPT_TEXT='أنت معلم خبير. اكتب ١٠ أسئلة اختيار من متعدد في اللغة العربية لطلاب المرحلة (اكتب المرحلة هنا) عن درس: (اكتب اسم الدرس هنا).\nالتزم بهذه الصيغة حرفيًا لكل سؤال، ولا تضف أي نص قبل الأسئلة أو بعدها:\n\nس: نص السؤال؟\nأ) الاختيار الأول\nب) الاختيار الثاني\nج) الاختيار الثالث\nد) الاختيار الرابع\nالإجابة: ب\nشرح: شرح قصير لسبب صحة الإجابة.\nمستوى: 2\n---\n\nملاحظات: مستوى 1 للابتدائي و2 للمتوسط و3 للمتقدم. اجعل الإجابة الصحيحة موزعة بين أ وب وج ود، والاختيارات متقاربة الطول، وسؤالًا واحدًا في كل مقطع يفصله سطر ---';
function parseQuestions(text){
  var errors=[],out=[];
  var blocks=String(text||'').split(/^\s*-{3,}\s*$/m).map(function(b){return b.trim();}).filter(Boolean);
  if(!blocks.length)return{questions:[],errors:['لا توجد أسئلة في النص الملصق. الصق الأسئلة بالصيغة الموضحة ثم حاول مرة أخرى.']};
  blocks.forEach(function(block,bi){
    var n=bi+1,lines=block.split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean);
    var q='',choices=[],answer=-1,explanation='',level=2;
    var letters={'أ':0,'ا':0,'ب':1,'ج':2,'د':3};
    lines.forEach(function(line){
      var m;
      if(m=line.match(/^(?:س|سؤال)\s*[:：]\s*(.+)$/))q=m[1].trim();
      else if(m=line.match(/^([أابجد])\s*[\)\].:\-]\s*(.+)$/))choices[letters[m[1]]]=m[2].trim();
      else if(m=line.match(/^([1-4])\s*[\)\].:\-]\s*(.+)$/))choices[parseInt(m[1],10)-1]=m[2].trim();
      else if(m=line.match(/^[-*•]\s*(.+)$/))choices.push(m[1].trim());
      else if(m=line.match(/^(?:الإجابة|الاجابة|الجواب)\s*[:：]\s*(.+)$/)){
        var v=m[1].trim();
        if(letters[v]!==undefined&&v.length===1)answer=letters[v];
        else if(/^[1-4]$/.test(v))answer=parseInt(v,10)-1;
        else{var idx=choices.indexOf(v);if(idx>=0)answer=idx;else answer=-2;}
      }
      else if(m=line.match(/^(?:شرح|التعليل|توضيح)\s*[:：]\s*(.+)$/))explanation=m[1].trim();
      else if(m=line.match(/^(?:مستوى|المستوى)\s*[:：]\s*(.+)$/)){
        var lv=m[1].trim();
        if(lv==='1'||lv==='١'||/ابتدائي/.test(lv))level=1;
        else if(lv==='3'||lv==='٣'||/متقدم/.test(lv))level=3;
        else level=2;
      }
      else if(!q)q=line;
    });
    choices=choices.filter(function(c){return c!==undefined&&c!=='';});
    var label=q?('السؤال '+n+' («'+q.slice(0,40)+'»)'):('المقطع '+n);
    if(!q){errors.push(label+': ينقصه نص السؤال. ابدأه بسطر «س: …».');return;}
    if(choices.length<2){errors.push(label+': ينقصه الاختيارات. أضف اختيارين على الأقل بصيغة أ) ب) ج) د).');return;}
    if(answer===-1){errors.push(label+': لا توجد إجابة محددة. أضف سطر «الإجابة: ب» مثلًا.');return;}
    if(answer===-2||answer>=choices.length){errors.push(label+': الإجابة المحددة لا تطابق أي اختيار من الاختيارات المكتوبة.');return;}
    out.push({id:uid(),q:q,choices:choices.slice(0,4),answer:answer,explanation:explanation,level:level});
  });
  return{questions:out,errors:errors};
}
function questionsToText(list){
  var letters=['أ','ب','ج','د'];
  return list.map(function(q){
    var lines=['س: '+q.q];
    q.choices.forEach(function(c,i){lines.push(letters[i]+') '+c);});
    lines.push('الإجابة: '+letters[q.answer]);
    if(q.explanation)lines.push('شرح: '+q.explanation);
    lines.push('مستوى: '+q.level);
    return lines.join('\n');
  }).join('\n---\n');
}
function copyText(text,okMsg){
  function done(){toast(okMsg||'تم النسخ.');}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback();});}
  else fallback();
  function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){toast('تعذر النسخ التلقائي، حدّد النص وانسخه يدويًا.');}document.body.removeChild(ta);}
}
function downloadBlob(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);}