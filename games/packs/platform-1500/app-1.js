"use strict";
/* ================= ألعاب برق — منصة الـ1500 لعبة =================
   60 آلية لعب × 25 عالمًا بصريًا = 1500 لعبة مولّدة تركيبيًا.
   بنك أسئلة واحد، وضع فردي وجماعي، حفظ محلي، SCORM 1.2. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const irnd=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg,ms=3200){const t=$("#toast");t.textContent=msg;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),ms)}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}

/* ---------- العوالم الخمسة والعشرون ---------- */
/* id, الاسم, أيقونة, لون سماء1, سماء2, أرض, لون مميز, مشهد, عائق العالم, جائزة العالم */
const WORLDS=[
["city","المدينة","🏙️","#1e3a8a","#0ea5e9","#334155","#facc15","🏢🚦🌆","🚧","⭐"],
["desert","الصحراء","🏜️","#b45309","#fbbf24","#d97706","#fff7ed","🌵🐪☀️","🦂","💎"],
["sea","البحر","🌊","#075985","#22d3ee","#0e7490","#fef08a","🐚🪸⛵","🦈","🐚"],
["space","الفضاء","🌌","#0b0620","#6d28d9","#1f2937","#f0abfc","🪐🌟🛸","☄️","⭐"],
["forest","الغابة","🌲","#052e16","#22c55e","#166534","#fef9c3","🌳🍄🦋","🐍","🍎"],
["snow","الثلج","❄️","#38bdf8","#e0f2fe","#f1f5f9","#0369a1","⛄🌲❄️","🧊","⭐"],
["castle","القلعة","🏰","#3b0764","#a855f7","#4c1d95","#fde68a","🏰🕯️🛡️","👻","💎"],
["island","الجزيرة","🏝️","#0f766e","#5eead4","#f59e0b","#ffffff","🌴🥥🦜","🦀","🍍"],
["volcano","البركان","🌋","#2a0606","#dc2626","#7f1d1d","#fdba74","🌋🔥🪨","☄️","💎"],
["sky","السماء","☁️","#0284c7","#bae6fd","#e0f2fe","#f59e0b","☁️🌈🕊️","🦅","⭐"],
["farm","المزرعة","🚜","#3f6212","#a3e635","#854d0e","#fef08a","🌻🐄🚜","🐷","🥕"],
["pole","القطب","🧊","#082f49","#67e8f9","#ecfeff","#f472b6","🐧🧊🌌","🐻‍❄️","⭐"],
["cave","الكهف","🦇","#0c0a09","#57534e","#292524","#facc15","🦇💎🕯️","🕷️","💎"],
["oasis","الواحة","🌴","#134e4a","#5eead4","#fbbf24","#ffffff","🌴💧🐪","🦂","🍉"],
["port","الميناء","⚓","#0c4a6e","#38bdf8","#475569","#fde68a","⚓🚢🛟","🦀","⭐"],
["mountain","الجبل","⛰️","#1e293b","#94a3b8","#475569","#facc15","⛰️🦅🌲","🐐","⭐"],
["river","النهر","🏞️","#0369a1","#7dd3fc","#16a34a","#fef08a","🦆🌉🐟","🐊","⭐"],
["garden","الحديقة","🌷","#831843","#f9a8d4","#22c55e","#ffffff","🌷🦋🌻","🐝","🍓"],
["school","المدرسة","🏫","#1e40af","#93c5fd","#f59e0b","#ffffff","📚✏️🎒","📏","⭐"],
["market","السوق","🛍️","#78350f","#fcd34d","#92400e","#ffffff","🧺🍊🏺","🐈","🍊"],
["stadium","الملعب","🏟️","#14532d","#4ade80","#166534","#facc15","🏟️⚽🏆","🥅","🏆"],
["lab","المختبر","🧪","#042f2e","#2dd4bf","#134e4a","#a3e635","🧪🔬⚗️","🦠","⭐"],
["museum","المتحف","🏛️","#451a03","#f59e0b","#57534e","#ffffff","🏺🖼️🦖","🗿","💎"],
["moon","القمر","🌙","#020617","#334155","#64748b","#fde68a","🌙⭐🛰️","☄️","⭐"],
["rainbow","قوس قزح","🌈","#4c1d95","#f472b6","#22c55e","#facc15","🌈🦄☁️","🌧️","⭐"]
].map(a=>({id:a[0],name:a[1],icon:a[2],sky1:a[3],sky2:a[4],ground:a[5],accent:a[6],
  scene:(window.Intl&&Intl.Segmenter?[...new Intl.Segmenter("ar",{granularity:"grapheme"}).segment(a[7])].map(x=>x.segment):[...a[7]]).filter(c=>c.trim()),foe:a[8],item:a[9],
  prep:a[0]==="rainbow"?"عند قوس قزح":"في "+a[1]}));

/* ---------- الآليات الستون ---------- */
/* id, الاسم, أيقونة, فئة, نمط المحرك, البطل, الخصم, الجائزة, الهدف, التحكم, خيارات */
const M=(id,name,icon,cat,mode,hero,foe,item,obj,ctl,opt)=>({id,name,icon,cat,mode,hero,foe,item,obj,ctl,opt:opt||{}});
const MECHS=[
M("car","سباق السيارات","🏎️","سباقات","lanes","🏎️","🚧","⭐","تفادَ الحواجز واجمع النجوم وكن الأسرع على المسارات الثلاثة","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:340,spawn:.85}),
M("football","كرة القدم","⚽","رياضة","penalty","⚽","🧤","🏆","سجّل أهدافًا في مرمى الحارس المتحرك","اضغط مسافة أو انقر للتسديد حين يتجه السهم لزاوية خالية",{cls:1}),
M("jets","قتال الطائرات","✈️","قتال ومغامرات","shooter","🛩️","🛸","⭐","أسقط الطائرات المعادية واجمع النجوم","حرّك بالأسهم أو السحب، والإطلاق تلقائي",{proj:"🔥",speed:300}),
M("web","البطل الشبكي","🕸️","منصات وقفز","swing","🦸","🦅","⭐","تأرجح بالخيوط بين الأبراج واجمع النجوم دون أن تسقط","انقر أو مسافة للإفلات والإمساك بخيط جديد",{}),
M("fighter","القتال الحركي","🥊","قتال ومغامرات","arena","🦸","👹","💎","واجه موجات الخصوم واهزمهم بضرباتك","الحركة بالأسهم، و⚡ أو مسافة للضرب",{max:3,cls:1}),
M("bike","سباق الدراجات","🏍️","سباقات","lanes","🏍️","🛢️","⭐","انطلق بدراجتك بين المسارات واجمع النجوم","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:400,spawn:.75}),
M("spaceship","سفينة الفضاء","🚀","قتال ومغامرات","shooter","🚀","👾","💎","دمّر أسطول الغزاة واحمِ سفينتك","حرّك بالأسهم أو السحب، والإطلاق تلقائي",{proj:"🔮",speed:320}),
M("pirates","القراصنة والكنز","🏴‍☠️","قتال ومغامرات","sail","⛵","🦈","💎","أبحر واجمع الكنوز وتفادَ القروش والصخور","الأسهم أو السحب للإبحار في كل الاتجاهات",{speed:260}),
M("jungle","منصات الغابة","🌴","منصات وقفز","platform","🐒","🐍","🍌","اقفز بين المنصات واجمع الموز وتفادَ الثعابين","الأسهم للحركة و↑ أو مسافة للقفز",{}),
M("basketball","كرة السلة","🏀","رياضة","hoop","🏀","🏀","🏆","صوّب الكرة في السلة المتحركة وسجّل النقاط","انقر أو مسافة للإطلاق حين تستقر الزاوية والقوة",{cls:1}),
M("horses","سباق الخيول","🐎","سباقات","lanes","🐎","🪵","🥕","سابق بحصانك واجمع الجزر وتفادَ الحواجز","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:320,spawn:.9}),
M("submarine","الغواصة","🤿","قتال ومغامرات","swim","🐠","🪼","🫧","اغُص واصعد بين الشعاب واجمع اللآلئ","اضغط مطولًا للصعود واترك للغوص",{}),
M("dino","هروب الديناصور","🦖","سباقات","runner","🦖","🌵","🥚","اهرب واقفز فوق الصبار واجمع البيض","مسافة أو النقر أو ↑ للقفز",{speed:360}),
M("ninja","النينجا","🥷","قتال ومغامرات","arena","🥷","👺","⭐","ارمِ نجوم الشوريكن على الخصوم من بعيد","الحركة بالأسهم، و⚡ أو مسافة للرمي",{max:4,ranged:1,proj:"✴️"}),
M("boats","سباق القوارب","🚤","سباقات","lanes","🚤","🪨","⭐","سابق بقاربك بين العوامات والصخور","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:330,spawn:.85}),
M("boxing","الملاكمة","🥊","رياضة","arena","🥊","🦍","🏆","لكمات موقوتة على خصمك القوي حتى يسقط","اقترب واضغط ⚡ أو مسافة للكم",{max:1,hp:9,cls:1}),
M("tennis","التنس","🎾","رياضة","tennis","🎾","🎾","🏆","ردّ الكرة بمضربك واهزم خصمك في التبادل","حرّك المضرب ↑↓ أو بالسحب",{cls:1}),
M("ski","التزلج","🎿","رياضة","ski","⛷️","🌲","🚩","انحدر بسرعة بين الأشجار واجمع الأعلام","الأسهم ←→ أو السحب للانحراف",{speed:380,spawn:.7}),
M("robots","قتال الروبوتات","🤖","قتال ومغامرات","shooter","🤖","🦾","🔋","حطّم الروبوتات المعادية واجمع البطاريات","حرّك بالأسهم أو السحب، والإطلاق تلقائي",{proj:"⚡",speed:300}),
M("wizard","الساحر والتنين","🧙","قتال ومغامرات","shooter","🧙","🐉","✨","واجه التنانين بتعاويذك السحرية","حرّك بالأسهم أو السحب، والإطلاق تلقائي",{proj:"✨",speed:290,big:1}),
M("slingshot","قاذفة المقلاع","🎯","ألغاز وذكاء","sling","🐦","🐷","🍎","اسحب المقلاع واقذف الطائر لإسقاط الأهداف","اسحب للخلف ثم اترك للإطلاق",{cls:1}),
M("garden","دفاع الحديقة","🌻","دفاع وتصويب","garden","🌻","🐛","☀️","ازرع نباتات مدافعة وصدّ الحشرات عن حديقتك","انقر خلية فارغة للزراعة (تكلّف شمسًا)",{cls:1}),
M("candy","الحبل والحلوى","🍬","ألغاز وذكاء","rope","🍬","🕷️","⭐","اقطع الحبل في اللحظة المناسبة لتسقط الحلوى في فم الضفدع","انقر أو مسافة لقطع الحبل",{}),
M("fruit","تقطيع الفاكهة","🍉","دفاع وتصويب","slice","🍉","💣","⭐","قطّع الفاكهة المتطايرة بسيفك وتفادَ القنابل","اسحب بإصبعك أو الفأرة فوق الفاكهة",{cls:1}),
M("connect","توصيل المسارات","🧩","ألغاز وذكاء","connect","🔴","🔵","⭐","صِل كل زوج من النقاط الملونة بمسار دون تقاطع","انقر نقطة ثم الخلايا المجاورة لرسم المسار",{cls:1}),
M("jumper","القافز العمودي","🐸","منصات وقفز","vjump","🐸","🐝","⭐","اقفز من منصة لأعلى واجمع النجوم","الأسهم ←→ أو السحب للتحرك أثناء القفز",{}),
M("traffic","سائق المرور","🚦","سباقات","lanes","🚗","🚙","⭐","قُد في زحام المدينة وتجاوز السيارات بأمان","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:380,spawn:.6,dense:1}),
M("galaxy","دفاع المجرة","🌌","دفاع وتصويب","vshooter","🛸","👾","⭐","احمِ المجرة من موجات الغزاة النازلة","حرّك ←→ أو بالسحب، والإطلاق تلقائي",{proj:"🔮"}),
M("diving","الغوص البهلواني","🏊","رياضة","dive","🤸","🌊","🏅","اقفز ودر في الهواء واغُص بزاوية مثالية","انقر للقفز، واضغط مطولًا للدوران، واترك للاستقامة",{cls:1}),
M("units","ساحة الوحدات","⚔️","دفاع وتصويب","arena","🛡️","👹","💎","قُد وحداتك الحليفة في معركة الساحة","الحركة بالأسهم، و⚡ أو مسافة للهجوم",{max:5,allies:1,cls:1}),
M("stars","صائد النجوم","🌟","دفاع وتصويب","catch","🧺","☄️","⭐","التقط النجوم المتساقطة بسلّتك وتفادَ الشهب","حرّك السلة ←→ أو بالسحب",{cls:1}),
M("tower","برج التوازن","🏗️","ألغاز وذكاء","stack","🧱","🧱","⭐","أسقط الكتل المتحركة بدقة وابنِ أعلى برج","انقر أو مسافة لإسقاط الكتلة",{cls:1}),
M("maze","المتاهة","🌀","ألغاز وذكاء","maze","🐭","🐱","🧀","قُد الفأر عبر المتاهة إلى الجبن واجمع النجوم","الأسهم أو النقر على خلية مجاورة",{cls:1}),
M("memory","بطاقات الذاكرة","🃏","ألغاز وذكاء","memory","🃏","🃏","⭐","اقلب البطاقات وطابِق كل زوجين متشابهين","انقر البطاقات لقلبها",{cls:1}),
M("balloons","فرقعة البالونات","🎈","دفاع وتصويب","pop","🎈","🐝","⭐","فرقع البالونات الصاعدة وتفادَ النحل","انقر البالونات لفرقعتها",{cls:1}),
M("fishing","صيد السمك","🎣","قتال ومغامرات","fishing","🎣","🦀","🐟","أنزل الصنارة واصطد الأسماك وتفادَ السلطعون","انقر أو مسافة لإنزال الصنارة ورفعها",{}),
M("train","القطار السريع","🚄","سباقات","lanes","🚄","🚧","⭐","قُد قطارك السريع بين السكك واجمع النجوم","الأسهم ↑↓ أو اللمس لتبديل السكة",{speed:440,spawn:.7}),
M("rocket","هبوط الصاروخ","🚀","قتال ومغامرات","lander","🚀","☄️","⭐","اهبط بصاروخك بلطف على منصة الهبوط","اضغط مطولًا للدفع، و←→ للتوجيه",{}),
M("dig","حفر الكنز","⛏️","ألغاز وذكاء","dig","⛏️","🦂","💎","احفر المربعات واعثر على الجواهر وتفادَ العقارب","انقر المربعات لحفرها",{cls:1}),
M("kites","سباق الطائرات الورقية","🪁","سباقات","flyer","🪁","🦅","⭐","حلّق بطائرتك الورقية واجمع النجوم وتفادَ الطيور","انقر أو مسافة للارتفاع، واترك للهبوط",{}),
/* --- الأكثر انتشارًا: 20 آلية أصلية مستوحاة من آليات شعبية عامة --- */
M("endless","العدّاء اللا نهائي","🏃","الأكثر انتشارًا","runner","🏃","🚧","🪙","اجرِ بلا توقف واقفز فوق الحواجز واجمع العملات","مسافة أو النقر أو ↑ للقفز",{speed:400,cls:1,pop:1}),
M("match3","مطابقة الحلوى الثلاثية","🍬","الأكثر انتشارًا","match3","🍬","🍋","⭐","بدّل قطعتين متجاورتين لتطابق ثلاث حلوى أو أكثر وتفجّرها","انقر قطعة ثم قطعة مجاورة لتبديلهما",{cls:1,pop:1}),
M("survival","جزيرة البقاء","🏝️","الأكثر انتشارًا","arena","🧭","🦂","🥥","اصمد في الجزيرة وواجه مخلوقاتها واجمع المؤن","الحركة بالأسهم، و⚡ أو مسافة للضرب",{max:4,cls:1,pop:1}),
M("farmgame","المزرعة والزراعة","🌱","الأكثر انتشارًا","garden","🌱","🐛","☀️","ازرع محاصيلك المدافعة وصدّ الحشرات عن المزرعة","انقر خلية فارغة للزراعة (تكلّف شمسًا)",{cls:1,pop:1}),
M("kitchen","المطبخ والطبخ","🍳","الأكثر انتشارًا","catch","🍳","🔥","🍅","التقط مكونات الوصفة بمقلاتك وتفادَ اللهب","حرّك المقلاة ←→ أو بالسحب",{cls:1,pop:1}),
M("snake","الأفعى التي تنمو","🐍","الأكثر انتشارًا","snake","🐍","🧱","🍎","قُد الأفعى لتأكل التفاح وتنمو دون أن تصطدم بنفسها","الأسهم أو أزرار اللمس لتغيير الاتجاه",{cls:1,pop:1}),
M("cells","الخلايا التي تلتهم","🦠","الأكثر انتشارًا","cells","🔵","🔴","⭐","التهم الخلايا الأصغر منك لتكبر وتفادَ الأكبر","حرّك بالأسهم أو السحب نحو الخلايا الصغيرة",{cls:1,pop:1}),
M("blocks","الكتل المتساقطة","🧱","الأكثر انتشارًا","blocks","🧱","🧱","⭐","رتّب الكتل المتساقطة وأكمل الصفوف لمسحها","←→ لتحريك الكتلة و↓ أو مسافة لإنزالها بسرعة",{cls:1,pop:1}),
M("wordsearch","البحث عن الكلمات","🔤","الأكثر انتشارًا","wordsearch","🔤","🔤","⭐","اعثر على حروف الكلمة المخبأة في الشبكة بالترتيب","انقر حروف الكلمة المطلوبة حرفًا حرفًا",{cls:1,pop:1}),
M("crossword","الكلمات المتقاطعة","✏️","الأكثر انتشارًا","crossword","✏️","✏️","⭐","حلّ التلميح ورتّب الحروف لتكوين الكلمة الصحيحة","انقر الحروف بالترتيب الصحيح",{cls:1,pop:1}),
M("archery","رماية القوس","🏹","الأكثر انتشارًا","archery","🏹","🎯","⭐","صوّب سهمك نحو الهدف المتحرك واجمع النقاط","انقر أو مسافة لإطلاق السهم في اللحظة المناسبة",{cls:1,pop:1}),
M("bowling","البولينج","🎳","الأكثر انتشارًا","bowling","🎳","🎳","🏆","دحرج الكرة وأسقط أكبر عدد من القوارير","حرّك ←→ للتصويب ثم مسافة أو انقر للدحرجة",{cls:1,pop:1}),
M("golf","الجولف المصغر","⛳","الأكثر انتشارًا","golf","⛳","🕳️","🏆","اضرب الكرة بالزاوية والقوة المناسبتين نحو الحفرة","انقر مرة لتثبيت الزاوية ومرة للقوة",{cls:1,pop:1}),
M("penaltykick","ركلات الجزاء","🥅","الأكثر انتشارًا","penalty","⚽","🧤","🏆","سجّل ركلات الجزاء في زوايا المرمى بعيدًا عن الحارس","اضغط مسافة أو انقر للتسديد حين يتجه السهم لزاوية خالية",{cls:1,pop:1}),
M("dunk","السلام دانك","🏀","الأكثر انتشارًا","hoop","🏀","🏀","🏆","اقفز واغمس الكرة في السلة المتحركة","انقر أو مسافة للإطلاق حين تستقر الزاوية والقوة",{cls:1,pop:1}),
M("drift","انجراف السيارات","🚗","الأكثر انتشارًا","lanes","🚗","🛢️","⭐","انجرف بسيارتك بين المسارات بسرعة جنونية واجمع النجوم","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:470,spawn:.62,cls:1,pop:1}),
M("zombie","نجاة الزومبي الكرتونية","🧟","الأكثر انتشارًا","arena","🦸","🧟","💎","اصمد أمام موجات الزومبي الكرتونية اللطيفة واهزمها","الحركة بالأسهم، و⚡ أو مسافة للضرب",{max:5,cls:1,pop:1}),
M("towers","دفاع الأبراج","🗼","الأكثر انتشارًا","garden","🗼","👾","☀️","ابنِ أبراجك المدافعة وصدّ موجات الغزاة عن قلعتك","انقر خلية فارغة لبناء برج (يكلّف شمسًا)",{cls:1,pop:1}),
M("delivery","سباق توصيل الطعام","🛵","الأكثر انتشارًا","lanes","🛵","🚧","🍔","وصّل طلبات الطعام بسرعة بين المسارات واجمع الوجبات","الأسهم ↑↓ أو اللمس لتبديل المسار",{speed:420,spawn:.7,cls:1,pop:1}),
M("slide","لغز الصور المنزلقة","🧩","الأكثر انتشارًا","slide","🧩","🧩","⭐","حرّك القطع المنزلقة لتكمل الصورة بالترتيب الصحيح","انقر قطعة مجاورة للمربع الفارغ لتحريكها",{cls:1,pop:1})
];
const DIFF_NAMES=["","سهل","متوسط","صعب"];

/* ---------- الكتالوج: 60 × 25 = 1500 ---------- */
const CATALOG=[];
MECHS.forEach((m,mi)=>WORLDS.forEach((w,wi)=>{
  const diff=((mi+wi)%3)+1;
  CATALOG.push({id:m.id+"-"+w.id,mech:m,world:w,diff,cat:m.cat,classOk:!!m.opt.cls,pop:!!m.opt.pop,
    name:m.name+" "+w.prep,
    desc:m.obj+" — في عالم "+w.name+" حيث تتغير الخلفيات والألوان والعوائق والجوائز."});
}));
window.BARQ_GAMES=CATALOG.map(g=>({id:g.id,name:g.name,mechanic:g.mech.name,mechanicId:g.mech.id,
  world:g.world.name,worldId:g.world.id,category:g.cat,difficulty:g.diff,classFriendly:g.classOk,popular:g.pop}));
const gameById=id=>CATALOG.find(g=>g.id===id);

/* ---------- بنك أسئلة اللغة العربية الافتراضي: 36 سؤالًا × 3 مستويات ---------- */
const Q=(level,q,choices,answer,explain)=>({level,q,choices,answer,explain});
const DEFAULT_BANK=[
Q(1,"ما جمع كلمة «كتاب»؟",["كُتُب","كاتِبون","مكاتب","كتابة"],0,"«كُتُب» جمع تكسير لكلمة كتاب."),
Q(1,"ما ضد كلمة «سعيد»؟",["فرِح","حزين","نشيط","قوي"],1,"ضد سعيد: حزين."),
Q(1,"ما نوع كلمة «يذهب»؟",["اسم","حرف","فعل مضارع","فعل أمر"],2,"«يذهب» فعل مضارع لأنه يدل على حدث يقع الآن أو في المستقبل ويبدأ بحرف مضارعة."),
Q(1,"ما حرف الجر في جملة «ذهبتُ إلى المدرسةِ»؟",["ذهبتُ","إلى","المدرسة","لا يوجد حرف جر"],1,"«إلى» حرف جر، و«المدرسة» اسم مجرور به."),
Q(1,"ما مرادف كلمة «جميل»؟",["قبيح","صغير","سريع","حَسَن"],3,"مرادف جميل: حَسَن."),
Q(1,"ما علامة الترقيم التي توضع في نهاية الجملة الاستفهامية؟",[".","؟","!","،"],1,"توضع علامة الاستفهام (؟) في نهاية السؤال."),
Q(1,"ما مثنى كلمة «قلم»؟",["أقلام","قلمان","قلمون","قلمات"],1,"المثنى يدل على اثنين بزيادة ألف ونون: قلمان."),
Q(1,"ما اسم الإشارة المناسب للقريب المؤنث؟",["هذا","هذان","هذه","هؤلاء"],2,"«هذه» اسم إشارة للمفردة المؤنثة القريبة."),
Q(1,"ما الفاعل في جملة «كتبَ الطالبُ الدرسَ»؟",["كتبَ","الدرسَ","الطالبُ","لا يوجد فاعل"],2,"الفاعل هو من قام بالفعل: الطالبُ، وهو مرفوع."),
Q(1,"همزة كلمة «أكلَ» همزة…",["وصل","قطع","مدّ","لينة"],1,"همزة «أكل» همزة قطع تُنطق وتُكتب دائمًا."),
Q(1,"أي كلمة جمع مؤنث سالم؟",["معلمات","طلاب","كتب","أقلام"],0,"جمع المؤنث السالم ينتهي بألف وتاء: معلمات."),
Q(1,"ما ضمير المتكلم المفرد؟",["هو","أنتَ","أنا","نحن"],2,"ضمير المتكلم المفرد: أنا، وللجمع: نحن."),
Q(2,"ما المبتدأ في جملة «العلمُ نافعٌ»؟",["نافعٌ","العلمُ","لا يوجد مبتدأ","الجملة فعلية"],1,"المبتدأ هو الاسم المرفوع الذي تبدأ به الجملة الاسمية: العلمُ."),
Q(2,"ما الخبر في جملة «الجوُّ صافٍ»؟",["الجوُّ","صافٍ","لا يوجد خبر","الجوُّ صافٍ معًا"],1,"الخبر هو ما يُخبر به عن المبتدأ: صافٍ."),
Q(2,"ما المفعول به في جملة «قرأتُ القصةَ»؟",["قرأتُ","التاء","القصةَ","لا يوجد مفعول به"],2,"المفعول به هو من وقع عليه فعل القراءة: القصةَ، وهو منصوب."),
Q(2,"ماذا تفعل «كان» وأخواتها؟",["تنصب الاسم وترفع الخبر","ترفع الاسم وتنصب الخبر","تجزم الفعل","تجر الاسم"],1,"كان وأخواتها ترفع الاسم ويسمى اسمها، وتنصب الخبر ويسمى خبرها."),
Q(2,"ماذا تفعل «إنَّ» وأخواتها؟",["ترفع الاسم وتنصب الخبر","تنصب الاسم وترفع الخبر","تجزم الفعل المضارع","لا تعمل شيئًا"],1,"إنَّ وأخواتها تنصب الاسم ويسمى اسمها، وترفع الخبر ويسمى خبرها."),
Q(2,"ما الحال في جملة «عادَ الجنديُّ منتصرًا»؟",["عادَ","الجنديُّ","منتصرًا","لا يوجد حال"],2,"الحال يبين هيئة صاحبه وقت حدوث الفعل: منتصرًا، وهو منصوب."),
Q(2,"ما التمييز في جملة «اشتريتُ كيلوغرامًا أرزًا»؟",["اشتريتُ","كيلوغرامًا","أرزًا","لا يوجد تمييز"],2,"التمييز يزيل إبهام ما قبله: أرزًا."),
Q(2,"ما النعت في جملة «رأيتُ طائرًا جميلًا»؟",["رأيتُ","طائرًا","جميلًا","التاء"],2,"النعت يصف الاسم قبله ويتبعه في الإعراب: جميلًا."),
Q(2,"ما المضاف إليه في «بابُ المدرسةِ»؟",["بابُ","المدرسةِ","لا يوجد مضاف إليه","الباب والمدرسة معًا"],1,"المضاف إليه اسم مجرور دائمًا: المدرسةِ."),
Q(2,"ما فعل الأمر من الفعل «كتبَ»؟",["يكتب","كاتب","اكتبْ","مكتوب"],2,"فعل الأمر من كتب: اكتبْ."),
Q(2,"ما اسم الفاعل من الفعل «لعبَ»؟",["ملعوب","لاعب","لعب","ملعب"],1,"اسم الفاعل من الثلاثي على وزن فاعل: لاعب."),
Q(2,"ما مصدر الفعل «اجتهدَ»؟",["مجتهد","اجتهاد","جهد","مجتهَد"],1,"مصدر اجتهد: اجتهاد، على وزن افتعال."),
Q(3,"في قولنا «العلمُ نورٌ» نوع التشبيه…",["تشبيه مفصّل","تشبيه بليغ","تشبيه تمثيلي","ليس تشبيهًا"],1,"حُذفت أداة التشبيه ووجه الشبه فهو تشبيه بليغ."),
Q(3,"ما المحسّن البديعي في «الليل والنهار»؟",["جناس","سجع","طباق","تورية"],2,"الجمع بين الشيء وضده يسمى طباقًا."),
Q(3,"أي كلمة ممنوعة من الصرف؟",["كتاب","قلم","مساجد","باب"],2,"«مساجد» على صيغة منتهى الجموع فهي ممنوعة من الصرف."),
Q(3,"ما اسم المفعول من الفعل «كتبَ»؟",["كاتب","مكتوب","كتابة","مكتبة"],1,"اسم المفعول من الثلاثي على وزن مفعول: مكتوب."),
Q(3,"أي كلمة صيغة مبالغة؟",["غافر","غفور","مغفور","غفران"],1,"«غفور» على وزن فعول وهي صيغة مبالغة تدل على الكثرة."),
Q(3,"ما البدل في جملة «جاءَ المعلمُ أحمدُ»؟",["جاءَ","المعلمُ","أحمدُ","لا يوجد بدل"],2,"«أحمد» بدل مطابق من «المعلم» يتبعه في الرفع."),
Q(3,"ما التوكيد المعنوي في «حضرَ الطلابُ كلُّهم»؟",["حضرَ","الطلابُ","كلُّهم","لا يوجد توكيد"],2,"«كلُّهم» توكيد معنوي يرفع احتمال عدم الشمول."),
Q(3,"ماذا تفعل «لا» النافية للجنس؟",["ترفع الاسم وتنصب الخبر","تنصب الاسم وترفع الخبر","تجزم الفعل","تجر الاسم"],1,"لا النافية للجنس تعمل عمل إنَّ: تنصب الاسم وترفع الخبر."),
Q(3,"أي أداة من أدوات الشرط؟",["هل","لم","إنْ","لن"],2,"«إنْ» أداة شرط جازمة تجزم فعلين."),
Q(3,"ما المحسّن البديعي في «صلّيتُ المغربَ في المغربِ»؟",["طباق","جناس تام","سجع","مقابلة"],1,"اتفقت الكلمتان لفظًا واختلفتا معنى فهو جناس تام."),
Q(3,"في أي كلمة همزة وصل؟",["أكلَ","إيمان","استخرجَ","أحمد"],2,"همزة «استخرج» همزة وصل تُنطق في بدء الكلام وتسقط في وصله."),
Q(3,"إعراب «ينجحَ» في «لن ينجحَ الكسولُ»…",["فعل مضارع مرفوع","فعل مضارع منصوب بلن","فعل مضارع مجزوم","فعل ماضٍ"],1,"«لن» حرف نصب، فيُعرب ينجحَ فعلًا مضارعًا منصوبًا وعلامة نصبه الفتحة.")
];

/* ---------- الحالة والحفظ المحلي ---------- */
function validQ(q){return q&&typeof q.q==="string"&&q.q.trim()&&Array.isArray(q.choices)&&
  q.choices.filter(c=>String(c).trim()).length>=2&&Number.isInteger(q.answer)&&
  q.answer>=0&&q.answer<q.choices.length&&String(q.choices[q.answer]).trim()}
function inferSkill(text){
  const t=String(text||"");
  const rules=[[/ضمير|اسم إشارة/,"الضمائر وأسماء الإشارة"],[/جمع|مثنى/,"الجموع والمثنى"],[/ضد|مرادف|معنى كلمة/,"المفردات"],
    [/فعل|فاعل|مفعول/,"الجملة الفعلية"],[/مبتدأ|خبر|كان|إنَّ|إنّ|لا النافية/,"الجملة الاسمية والنواسخ"],
    [/حرف جر|مجرور|مضاف/,"حروف الجر والإضافة"],[/همزة/,"الهمزات"],
    [/حال|تمييز|نعت|بدل|توكيد/,"المنصوبات والتوابع"],[/تشبيه|طباق|جناس|محسّن|بلاغ/,"البلاغة"],
    [/مصدر|اسم فاعل|اسم مفعول|صيغة مبالغة|ممنوعة من الصرف|مشتق/,"المشتقات والصرف"],
    [/ترقيم|استفهام|شرط/,"الأساليب وعلامات الترقيم"],[/إعراب|منصوب|مرفوع|مجزوم/,"الإعراب"]];
  for(const[re,name]of rules)if(re.test(t))return name;
  return"مهارة عامة";
}
function normQ(q){const ch=q.choices.map(c=>String(c).trim()).filter(Boolean);
  const level=clamp(q.level|0||1,1,3);
  return{q:String(q.q).trim(),choices:ch,answer:clamp(q.answer|0,0,ch.length-1),
  explain:String(q.explain||"").trim(),level,
  skill:String(q.skill||"").trim()||inferSkill(q.q),
  lesson:String(q.lesson||"").trim()||"اللغة العربية",
  bloom:String(q.bloom||"").trim()||["","تذكّر","تطبيق","تحليل"][level],
  mistake:String(q.mistake||"").trim(),
  country:String(q.country||"").trim(),stage:String(q.stage||"").trim(),
  grade:String(q.grade||"").trim(),subject:String(q.subject||"").trim(),
  gameId:String(q.gameId||"").trim(),gameName:String(q.gameName||"").trim()}}
let bank=(store("barq_questions_v1")||[]).filter(validQ).map(normQ);
if(!bank.length&&!window.__BARQ_EMPTY_BANK)bank=DEFAULT_BANK.map(normQ);
let results=store("barq_results_v1")||[];
let favs=new Set(store("barq_favs_v1")||[]);
let recent=store("barq_recent_v1")||[];
let answerLog=store("barq_answers_v1")||[];
const saveAnswers=()=>store("barq_answers_v1",answerLog.slice(-2000));
const saveBank=()=>store("barq_questions_v1",bank);
const saveResults=()=>store("barq_results_v1",results);
const saveFavs=()=>store("barq_favs_v1",[...favs]);
const saveRecent=()=>store("barq_recent_v1",recent.slice(0,24));

const F={q:"",cat:"",mech:"",world:"",diff:"",mode:"",tab:"all",page:1};
const PAGE=48;
let currentGame=CATALOG[0];

function showView(name){
  $$("section.view").forEach(s=>s.classList.toggle("on",s.id==="view-"+name));
  $$("nav.main button[data-view]").forEach(b=>b.classList.toggle("on",b.dataset.view===name));
  if(name==="teacher")renderTeacher();
  if(name==="results")renderResults();
  if(name==="analytics"&&typeof renderAnalytics==="function")renderAnalytics();
  if(name==="class"&&typeof renderTournament==="function")renderTournament();
  if(name==="home"&&typeof renderProfile==="function")renderProfile();
  window.scrollTo(0,0);
}
$$("nav.main button[data-view]").forEach(b=>b.onclick=()=>showView(b.dataset.view));

/* ---------- الكتالوج ---------- */
function fillFilters(){
  const cats=[...new Set(MECHS.map(m=>m.cat))];
  $("#fCat").innerHTML='<option value="">كل الفئات</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join("");
  $("#fMech").innerHTML='<option value="">كل الآليات الستون</option>'+
    MECHS.map(m=>`<option value="${m.id}">${m.icon} ${esc(m.name)}</option>`).join("");
  $("#fWorld").innerHTML='<option value="">كل العوالم الخمسة والعشرون</option>'+
    WORLDS.map(w=>`<option value="${w.id}">${w.icon} ${esc(w.name)}</option>`).join("");
}
function filtered(){
  let list=CATALOG;
  if(F.tab==="fav")list=list.filter(g=>favs.has(g.id));
  if(F.tab==="recent"){const idx=new Map(recent.map((id,i)=>[id,i]));
    list=list.filter(g=>idx.has(g.id)).sort((a,b)=>idx.get(a.id)-idx.get(b.id));}
  if(F.cat)list=list.filter(g=>g.cat===F.cat);
  if(F.mech)list=list.filter(g=>g.mech.id===F.mech);
  if(F.world)list=list.filter(g=>g.world.id===F.world);
  if(F.diff)list=list.filter(g=>g.diff===+F.diff);
  if(F.mode==="class")list=list.filter(g=>g.classOk);
  if(F.q){const q=F.q.trim().toLowerCase();
    list=list.filter(g=>(g.name+" "+g.mech.name+" "+g.world.name+" "+g.cat+" "+g.id).toLowerCase().includes(q));}
  return list;
}
function cardHTML(g){
  const w=g.world,m=g.mech;
  return `<article class="card">
    <div class="art" style="background:linear-gradient(160deg,${w.sky1},${w.sky2})">
      <span class="wid">${w.icon} ${esc(w.name)}</span>
      <button class="favbtn ${favs.has(g.id)?"on":""}" data-fav="${g.id}" aria-label="مفضلة ${esc(g.name)}">${favs.has(g.id)?"❤️":"🤍"}</button>
      <span class="big">${m.icon}</span>
      <span class="scene"><span>${w.scene[0]||""}</span><span>${m.hero}</span><span>${w.scene[1]||""}</span></span>
    </div>
    <div class="body">
      <h3>${esc(g.name)}</h3>
      <div class="meta">${esc(m.obj)}</div>
      <div class="badges">
        <span class="badge">${esc(g.cat)}</span>
        <span class="badge diff${g.diff}">${["","🟢","🟡","🔴"][g.diff]} ${DIFF_NAMES[g.diff]}</span>
        ${g.pop?'<span class="badge" style="background:rgba(251,191,36,.2);border-color:var(--amber);color:#fde68a">🔥 الأكثر انتشارًا</span>':""}${g.classOk?'<span class="badge cls">👥 ممتازة جماعيًا</span>':""}
      </div>
      <div class="playRow"><button class="btn play" data-play="${g.id}">▶ العب بالأسئلة</button><button class="btn ghost freeBtn" data-free="${g.id}" title="لعب حر تجريبي دون أسئلة ودون تسجيل نقاط رسمية">🎮 لعب حر</button></div>
    </div></article>`;
}
function renderCatalog(){
  const list=filtered();
  const pages=Math.max(1,Math.ceil(list.length/PAGE));
  F.page=clamp(F.page,1,pages);
  const slice=list.slice((F.page-1)*PAGE,F.page*PAGE);
  $("#grid").innerHTML=slice.length?slice.map(cardHTML).join(""):
    `<div class="empty"><span class="big">🔍</span>لا توجد ألعاب مطابقة. جرّب تغيير البحث أو الفلاتر${F.tab==="fav"?" — أو أضف ألعابًا إلى المفضلة بالقلب ❤️":""}.</div>`;
  $("#resultCount").textContent=list.length.toLocaleString("ar-EG")+" لعبة";
  $("#pageInfo").textContent="صفحة "+F.page+" من "+pages;
  $("#prevPage").disabled=F.page<=1;$("#nextPage").disabled=F.page>=pages;
  $("#stBank").textContent=bank.length;$("#stPlayed").textContent=results.length;
  $$("#grid [data-play]").forEach(b=>b.onclick=()=>openGame(b.dataset.play));
  $$("#grid [data-free]").forEach(b=>b.onclick=()=>{openGame(b.dataset.free);startGame(true)});
  $$("#grid [data-fav]").forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav));
}
function toggleFav(id){
  favs.has(id)?favs.delete(id):favs.add(id);saveFavs();renderCatalog();syncFavBtn();
  toast(favs.has(id)?"❤️ أُضيفت إلى المفضلة":"أُزيلت من المفضلة");
}
let searchT;
$("#search").oninput=e=>{clearTimeout(searchT);searchT=setTimeout(()=>{F.q=e.target.value;F.page=1;renderCatalog()},160)};
[["#fCat","cat"],["#fMech","mech"],["#fWorld","world"],["#fDiff","diff"],["#fMode","mode"]]
  .forEach(([sel,key])=>$(sel).onchange=e=>{F[key]=e.target.value;F.page=1;renderCatalog()});
$$("[data-tab]").forEach(b=>b.onclick=()=>{F.tab=b.dataset.tab;F.page=1;
  $$("[data-tab]").forEach(x=>x.classList.toggle("on",x===b));renderCatalog()});
$("#prevPage").onclick=()=>{F.page--;renderCatalog();$("#grid").scrollIntoView()};
$("#nextPage").onclick=()=>{F.page++;renderCatalog();$("#grid").scrollIntoView()};
function randomGame(){openGame(pick(CATALOG).id)}
$("#randomBtn").onclick=randomGame;$("#navRandom").onclick=randomGame;

/* ---------- تأكيد داخل الصفحة ---------- */
let confirmCb=null;
function askConfirm(text,cb){$("#confirmText").textContent=text;confirmCb=cb;$("#confirmModal").classList.add("on")}
$("#confirmYes").onclick=()=>{$("#confirmModal").classList.remove("on");if(confirmCb)confirmCb()};
$("#confirmNo").onclick=()=>$("#confirmModal").classList.remove("on");

/* ---------- وضع المعلم ---------- */
let editIdx=-1;
const PROMPT_TEXT=buildAiPrompt({subject:"اللغة العربية",lesson:"[اكتب اسم الدرس هنا]",grade:"المرحلة الابتدائية/المتوسطة",skill:"",count:12,level:"mix",bloom:"mix"});
$("#promptText").value=PROMPT_TEXT;
function bankToText(){return bank.map(q=>{
  const L=["أ","ب","ج","د"];
  return "س: "+q.q+"\n"+q.choices.map((c,i)=>L[i]+") "+c).join("\n")+
   "\nالإجابة: "+L[q.answer]+(q.explain?"\nشرح: "+q.explain:"")+
   "\nمهارة: "+(q.skill||"")+"\nدرس: "+(q.lesson||"")+
   (q.mistake?"\nخطأ شائع: "+q.mistake:"")+"\nمستوى: "+q.level+
   (q.country?"\nبلد: "+q.country:"")+(q.stage?"\nمرحلة: "+q.stage:"")+
   (q.grade?"\nصف: "+q.grade:"")+(q.subject?"\nمادة: "+q.subject:"");
}).join("\n\n")}
function renderTeacher(){
  $("#bankCount").textContent=bank.length+" سؤالًا";
  const L=["أ","ب","ج","د"];
  $("#qList").innerHTML=bank.map((q,i)=>`<div class="qitem">
    <div class="grow"><b>${i+1}. ${esc(q.q)}</b>
      <div class="muted">${q.choices.map((c,j)=>L[j]+") "+esc(c)).join(" &nbsp;·&nbsp; ")}</div>
      <div><span class="ans">✔ الإجابة: ${L[q.answer]}) ${esc(q.choices[q.answer])}</span>
      <span class="badge diff${q.level}">المستوى ${q.level}</span>
      <span class="badge">🎯 ${esc(q.skill||"")}</span><span class="badge">📖 ${esc(q.lesson||"")}</span>
      <span class="badge">🧠 ${esc(q.bloom||"")}</span></div>
      ${q.explain?`<div class="muted">💡 ${esc(q.explain)}</div>`:""}</div>
    <button class="btn ghost small" data-edit="${i}">✏️ تحرير</button>
    <button class="btn danger small" data-del="${i}">🗑 حذف</button></div>`).join("")||
    '<div class="empty"><span class="big">📭</span>البنك فارغ. أضف أسئلة أو استعد الافتراضية.</div>';
  $$("#qList [data-edit]").forEach(b=>b.onclick=()=>startEdit(+b.dataset.edit));
  $$("#qList [data-del]").forEach(b=>b.onclick=()=>{
    const i=+b.dataset.del;
    askConfirm("حذف السؤال «"+bank[i].q+"» نهائيًا من البنك؟",()=>{
      bank.splice(i,1);saveBank();renderTeacher();renderCatalog();toast("🗑 حُذف السؤال")});
  });
}
function startEdit(i){
  editIdx=i;const q=bank[i];
  $("#qFormTitle").textContent="✏️ تحرير السؤال "+(i+1);
  $("#qText").value=q.q;
  ["#qC1","#qC2","#qC3","#qC4"].forEach((s,j)=>$(s).value=q.choices[j]||"");
  $("#qAns").value=q.answer;$("#qLevel").value=q.level;$("#qExplain").value=q.explain||"";
  $("#qSkill").value=q.skill||"";$("#qLesson").value=q.lesson||"";
  $("#qBloom").value=q.bloom||"تذكّر";$("#qMistake").value=q.mistake||"";
  $("#qCancelEdit").style.display="";$("#qText").scrollIntoView({behavior:"smooth",block:"center"});
}
function clearForm(){editIdx=-1;$("#qFormTitle").textContent="➕ إضافة سؤال";
  ["#qText","#qC1","#qC2","#qC3","#qC4","#qExplain","#qSkill","#qLesson","#qMistake"].forEach(s=>$(s).value="");
  $("#qCancelEdit").style.display="none";$("#qFormErr").style.display="none"}
$("#qCancelEdit").onclick=clearForm;
$("#qSave").onclick=()=>{
  const q={q:$("#qText").value.trim(),
    choices:["#qC1","#qC2","#qC3","#qC4"].map(s=>$(s).value.trim()),
    answer:+$("#qAns").value,level:+$("#qLevel").value,explain:$("#qExplain").value.trim(),
    skill:$("#qSkill").value.trim(),lesson:$("#qLesson").value.trim(),
    bloom:$("#qBloom").value,mistake:$("#qMistake").value.trim()};
  const errs=[];
  if(!q.q)errs.push("نص السؤال فارغ.");
  q.choices.forEach((c,i)=>{if(!c)errs.push("الاختيار "+"أبجد"[i]+" فارغ.")});
  if(errs.length){const e=$("#qFormErr");e.style.display="block";
    e.innerHTML="<b>⚠️ لم يُحفظ السؤال:</b><br>"+errs.map(esc).join("<br>");return}
  if(editIdx>=0){bank[editIdx]=normQ(q);toast("✔ حُدّث السؤال وحُفظ على الجهاز")}
  else{bank.push(normQ(q));toast("✔ أُضيف السؤال إلى البنك المشترك")}
  saveBank();clearForm();renderTeacher();renderCatalog();
};
/* تحليل الإدراج الجماعي */
function parseBulk(text){
  const out=[],errs=[];
  const blocks=text.replace(/\r/g,"").split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean);
  const LMAP={"أ":0,"ا":0,"ب":1,"ج":2,"د":3,"A":0,"B":1,"C":2,"D":3,"1":0,"2":1,"3":2,"4":3};
  blocks.forEach((block,bi)=>{
    const n=bi+1,lines=block.split("\n").map(l=>l.trim()).filter(Boolean);
    /* صيغة السطر الواحد بالفواصل */
    if(lines.length===1&&lines[0].includes("|")){
      const p=lines[0].split("|").map(s=>s.trim());
      if(p.length<6){errs.push("السؤال "+n+": صيغة السطر الواحد تحتاج سؤالًا وأربعة اختيارات ورقم الإجابة مفصولة بـ |.");return}
      const ans=LMAP[p[5]]??(parseInt(p[5])-1);
      if(!(ans>=0&&ans<4)){errs.push("السؤال "+n+" («"+p[0].slice(0,40)+"»): رقم الإجابة الصحيحة غير مفهوم.");return}
      out.push(normQ({q:p[0],choices:p.slice(1,5),answer:ans,explain:p[6]||"",level:parseInt(p[7])||1,
        skill:p[8]||"",lesson:p[9]||"",mistake:p[10]||""}));return;
    }
    let q="",choices=[null,null,null,null],ans=-1,explain="",level=1,skill="",lesson="",bloom="",mistake="",country="",stage="",grade="",subject="";
    lines.forEach(line=>{
      let m;
      if(m=line.match(/^س\s*[:：]\s*(.+)/))q=m[1];
      else if(m=line.match(/^([أابجدABCD])\s*[)）.:\-]\s*(.+)/))choices[LMAP[m[1]]]=m[2];
      else if(m=line.match(/^الإجابة\s*[:：]\s*([أابجدABCD1234])/))ans=LMAP[m[1]];
      else if(m=line.match(/^شرح\s*[:：]\s*(.+)/))explain=m[1];
      else if(m=line.match(/^مستوى\s*[:：]\s*([123])/))level=+m[1];
      else if(m=line.match(/^مهارة\s*[:：]\s*(.+)/))skill=m[1];
      else if(m=line.match(/^درس\s*[:：]\s*(.+)/))lesson=m[1];
      else if(m=line.match(/^(?:مستوى التفكير|بلوم)\s*[:：]\s*(.+)/))bloom=m[1];
      else if(m=line.match(/^خطأ شائع\s*[:：]\s*(.+)/))mistake=m[1];
      else if(m=line.match(/^بلد\s*[:：]\s*(.+)/))country=m[1];
      else if(m=line.match(/^مرحلة\s*[:：]\s*(.+)/))stage=m[1];
      else if(m=line.match(/^صف\s*[:：]\s*(.+)/))grade=m[1];
      else if(m=line.match(/^مادة\s*[:：]\s*(.+)/))subject=m[1];
      else if(!q)q=line;
    });
    const label="السؤال "+n+(q?" («"+q.slice(0,40)+"»)":"");
    if(!q){errs.push(label+": لا يوجد نص سؤال (ابدأ السطر بـ «س:»).");return}
    const missing=choices.map((c,i)=>c?null:"أبجد"[i]).filter(Boolean);
    if(missing.length){errs.push(label+": ينقصه الاختيار "+missing.join(" و")+".");return}
    if(ans<0){errs.push(label+": لا توجد إجابة صحيحة محددة (أضف سطر «الإجابة: ب»).");return}
    out.push(normQ({q,choices,answer:ans,explain,level,skill,lesson,bloom,mistake,country,stage,grade,subject}));
  });
  return{out,errs};
}
function doImport(text){
  const ok=$("#importOk"),er=$("#importErr");ok.style.display=er.style.display="none";
  if(!text.trim()){er.style.display="block";er.textContent="⚠️ لا يوجد نص للإدراج. الصق الأسئلة أولًا.";return}
  const{out,errs}=parseBulk(text);
  const mode=document.querySelector('input[name=importMode]:checked').value;
  const apply=()=>{
    if(mode==="replace")bank=out;else bank=bank.concat(out);
    saveBank();renderTeacher();renderCatalog();
    ok.style.display="block";
    ok.innerHTML="✔ تم إدراج <b>"+out.length+"</b> سؤالًا "+(mode==="replace"?"بدلًا من كل الأسئلة السابقة":"إضافةً إلى البنك")+
      "، وأصبح البنك <b>"+bank.length+"</b> سؤالًا يخدم الـ1500 لعبة."+
      (errs.length?" الأسئلة غير السليمة لم تُدرج وموضحة أسفل.":"");
    if(errs.length){er.style.display="block";
      er.innerHTML="<b>⚠️ "+errs.length+" سؤال لم يُدرج:</b><br>"+errs.map(esc).join("<br>")}
    toast("📥 أُدرج "+out.length+" سؤالًا");
  };
  if(!out.length){er.style.display="block";
    er.innerHTML="<b>⚠️ لم يُدرج أي سؤال:</b><br>"+errs.map(esc).join("<br>");return}
  if(mode==="replace")askConfirm("سيُستبدل بنك الأسئلة الحالي ("+bank.length+" سؤالًا) بـ "+out.length+" سؤالًا جديدًا. متابعة؟",apply);
  else apply();
}
$("#importBtn").onclick=()=>doImport($("#importText").value);
$("#importFile").onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  f.text().then(t=>{$("#importText").value=t;doImport(t)}).catch(()=>toast("⚠️ تعذّرت قراءة الملف"));
  e.target.value="";
};
function copyText(t,msg){
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(t).then(()=>toast(msg)).catch(()=>fallbackCopy(t,msg));
  else fallbackCopy(t,msg);
}
function fallbackCopy(t,msg){const ta=document.createElement("textarea");ta.value=t;
  document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast(msg)}catch(e){toast("⚠️ تعذّر النسخ التلقائي")}ta.remove()}
$("#copyPrompt").onclick=()=>copyText(PROMPT_TEXT,"📋 نُسخ البرومبت — الصقه في أي ذكاء اصطناعي");
$("#copyBtn").onclick=()=>copyText(bankToText(),"📋 نُسخت أسئلة البنك كنص");
function download(name,content,type){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([content],{type:type||"text/plain;charset=utf-8"}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
$("#exportBtn").onclick=()=>download("barq-questions.txt",bankToText());
$("#resetBtn").onclick=()=>askConfirm("استعادة الأسئلة الافتراضية الـ36 وحذف تعديلاتك الحالية؟",()=>{
  bank=DEFAULT_BANK.map(normQ);saveBank();renderTeacher();renderCatalog();toast("↩ استُعيدت الأسئلة الافتراضية")});
$("#previewBtn").onclick=()=>{openGame(currentGame.id);toast("👁️ معاينة فورية بأسئلة بنكك الحالي ("+bank.length+" سؤالًا)")};

/* ---------- سجل النتائج ---------- */
function renderResults(){
  const w=$("#resultsWrap");
  if(!results.length){w.innerHTML='<div class="empty"><span class="big">🏆</span>لا نتائج مسجلة بعد. العب أول جولة وستظهر هنا باسم الطالب ونقاطه.</div>';return}
  w.innerHTML=`<div style="overflow:auto"><table><thead><tr>
    <th>الطالب / الفريق</th><th>اللعبة</th><th>النقاط</th><th>صحيحة</th><th>خاطئة</th><th>النسبة</th><th>التاريخ</th>
    </tr></thead><tbody>`+
    [...results].reverse().map(r=>`<tr><td><b>${esc(r.name)}</b>${r.mode==="class"?' <span class="badge cls">جماعي</span>':""}</td>
      <td>${esc(r.gameName)}</td><td><b style="color:var(--amber)">${r.score}</b></td>
      <td>✔ ${r.correct}</td><td>✖ ${r.wrong}</td><td>${r.percent}٪</td>
      <td class="muted">${esc(r.date)}</td></tr>`).join("")+"</tbody></table></div>";
}
$("#clearResults").onclick=()=>askConfirm("مسح سجل النتائج كله ("+results.length+" جولة)؟ لا يمكن التراجع.",()=>{
  results=[];saveResults();renderResults();renderCatalog();toast("🗑 مُسح السجل")});
$("#exportCsv").onclick=()=>{
  const rows=[["الاسم","اللعبة","النقاط","صحيحة","خاطئة","النسبة","النمط","التاريخ"],
    ...results.map(r=>[r.name,r.gameName,r.score,r.correct,r.wrong,r.percent,r.mode==="class"?"جماعي":"فردي",r.date])];
  download("barq-results.csv","﻿"+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n"),"text/csv;charset=utf-8");
};

/* ---------- جلسة اللعب والمحرك ---------- */
const cv=$("#cv"),ctx=cv.getContext("2d"),W=960,H=540;
let S=null,G=null,paused=false,pausedByUser=false,rafStarted=false,lastTs=0;
const GATE_AT=[.14,.28,.42,.56,.70,.84];
const keys={};
function foeEmoji(){return Math.random()<.45?currentGame.world.foe:currentGame.mech.foe}
function itemEmoji(){return Math.random()<.45?currentGame.world.item:currentGame.mech.item}
function syncFavBtn(){const on=favs.has(currentGame.id);
  $("#favBtn").textContent=on?"❤️ في المفضلة":"🤍 المفضلة"}
function openGame(id){
  const g=gameById(id)||CATALOG[0];currentGame=g;S=null;G=null;paused=false;
  recent=[g.id,...recent.filter(x=>x!==g.id)].slice(0,24);saveRecent();
  $("#gameTitle").textContent=g.mech.icon+" "+g.name;
  $("#gameDesc").textContent=g.desc;
  $("#gameBadges").innerHTML=`<span class="badge">${esc(g.cat)}</span>
    <span class="badge">${g.world.icon} عالم ${esc(g.world.name)}</span>
    <span class="badge diff${g.diff}">${["","🟢","🟡","🔴"][g.diff]} صعوبة مقترحة: ${DIFF_NAMES[g.diff]}</span>
    ${g.classOk?'<span class="badge cls">👥 ممتازة للعب الجماعي</span>':""}
    <span class="badge">معرّف: ${g.id}</span>`;
  $("#howObjective").textContent=g.mech.obj;
  $("#howControl").textContent=g.mech.ctl;
  $("#setupPanel").style.display="";$("#hud").classList.remove("on");
  $("#touchBtns").classList.remove("on");$("#msgBar").textContent="";
  const savedName=store("barq_student_v1");
  if(scormName)$("#studentName").value=scormName;
  else if(savedName&&!$("#studentName").value)$("#studentName").value=savedName;
  syncFavBtn();showView("game");drawAttract();startLoop();
}
$("#backBtn").onclick=()=>{S=null;showView("home");renderCatalog()};
$("#anotherBtn").onclick=randomGame;
$("#favBtn").onclick=()=>toggleFav(currentGame.id);
$("#teacherFromGame").onclick=()=>showView("teacher");
let playModeSel="solo";
$$(".seg button[data-mode]").forEach(b=>b.onclick=()=>{
  playModeSel=b.dataset.mode;
  $$(".seg button[data-mode]").forEach(x=>{x.classList.toggle("on",x===b);
    x.setAttribute("aria-checked",x===b?"true":"false")});
  const cls=playModeSel==="class";
  $("#soloField").style.display=cls?"none":"";
  $("#teamField1").style.display=cls?"":"none";
  $("#teamField2").style.display=cls?"":"none";
});
function startLevel(){
  const sel=$("#levelSel").value;
  if(sel==="mix")return 2;
  return sel==="auto"?currentGame.diff:+sel;
}
function pickQuestions(){return shuffle(bank)}
function startGame(freeMode){
  const free=freeMode===true;
  if(!free&&!bank.length){toast("⚠️ بنك الأسئلة فارغ — أضف أسئلة من وضع المعلم أولًا");showView("teacher");return}
  const mode=free?"solo":playModeSel;
  const name=$("#studentName").value.trim();
  if(!free&&mode==="solo"&&!name){toast("✏️ اكتب اسم الطالب أولًا ليُسجَّل على بطاقة النتيجة");
    $("#studentName").focus();return}
  if(!free&&mode==="solo")store("barq_student_v1",name);
  S={mode,free,name:name||"بطل برق",
    teams:[$("#team1").value.trim()||"الفريق الأول",$("#team2").value.trim()||"الفريق الثاني"],
    teamScores:[0,0],teamCorrect:[0,0],turn:0,score:0,correct:0,wrong:0,gates:free?6:0,
    powers:{shield:1,boost:0,freeze:0},nextEventAt:14+Math.random()*8,challenge:null,doubleUntil:0,
    gateResults:[],questions:[],streakCount:0,bestStreak:0,pool:pickQuestions(),usedQ:new Set(),playTime:0,lastGateEnd:-10,finalStart:null,
    adapt:{level:startLevel(),streak:0,retries:[],skillStats:{},history:[]},
    startedAt:Date.now(),scormSent:false,finished:false};
  initEngine();
  $("#setupPanel").style.display="none";$("#hud").classList.add("on");
  $("#touchBtns").classList.add("on");paused=false;pausedByUser=false;
  $("#pauseBtn").textContent="⏸ إيقاف";
  showMsg(free?"🎮 لعب حر تجريبي — استمتع وتعرّف على التحكم، بلا أسئلة وبلا تسجيل رسمي":
    mode==="class"?"👥 دور "+S.teams[0]+" في اللعب والإجابة":"🚀 بالتوفيق يا "+S.name+"!");
  if(typeof sfx==="function")sfx("start");
  if(typeof guideSay==="function")guideSay("home","انطلق يا بطل! سأرافقك عند كل بوابة سؤال، وأعيد لك أي مهارة تتعثر فيها حتى تتقنها.");
  updateHUD();startLoop();
  $(".stage").scrollIntoView({block:"center"});
}
$("#startBtn").onclick=()=>startGame(false);
$("#pauseBtn").onclick=()=>{
  if(!S||S.finished)return;pausedByUser=!pausedByUser;paused=pausedByUser;
  $("#pauseBtn").textContent=pausedByUser?"▶ استئناف":"⏸ إيقاف";
  showMsg(pausedByUser?"⏸ توقف مؤقت":"▶ تابع اللعب");
};
$("#endBtn").onclick=()=>{
  if(!S||S.finished)return;
  if(!S.free&&S.gates<6)askConfirm("إنهاء الجولة الآن قبل إكمال بوابات الأسئلة الست؟ ستُسجَّل النتيجة الحالية.",()=>finishGame());
  else finishGame();
};
function showMsg(t,ms=2600){$("#msgBar").textContent=t;clearTimeout(showMsg._h);
  showMsg._h=setTimeout(()=>{if($("#msgBar").textContent===t)$("#msgBar").textContent=""},ms)}
function curScore(){return S.mode==="class"?S.teamScores[S.turn]:S.score}
function addPoints(n,x,y,label){
  if(!S)return;
  if(n>0&&x!==undefined&&S.doubleUntil&&S.playTime<S.doubleUntil)n*=2;
  if(S.mode==="class")S.teamScores[S.turn]=Math.max(0,S.teamScores[S.turn]+n);
  else S.score=Math.max(0,S.score+n);
  if(G&&x!==undefined)G.floats.push({x,y,text:(label||((n>0?"+":"")+n)),t:0,
    color:n>=0?"#fde68a":"#fda4af"});
  updateHUD();
}
function actionDone(n=1){if(!G)return;G.actions+=n;
  G.progress=clamp(Math.max(G.progress,G.actions/G.target),0,1)}
function collect(x,y,pts=20){addPoints(pts,x,y);actionDone(1);burst(x,y,"#fbbf24");
  if(typeof sfx==="function")sfx("coin")}
function hitPlayer(penalty=20,x,y){
  if(!G||G.invulnT>0)return;G.invulnT=1.1;
  const rm=typeof settings!=="undefined"&&settings.reduceMotion;
  G.shake=rm?0:8;G.flash=rm?0:.25;
  addPoints(-penalty,x??G.p.x,(y??G.p.y)-50);burst(G.p.x,G.p.y,"#fb7185");
}
function burst(x,y,color){if(!G)return;for(let i=0;i<12;i++)
  G.parts.push({x,y,vx:rnd(-190,190),vy:rnd(-230,60),t:0,color,r:rnd(2.5,5.5)})}
function updateHUD(){
  if(!S)return;
  const cls=S.mode==="class";
  $("#hudScore").style.display=cls?"none":"";
  $("#hudScore").textContent="⭐ "+S.score;
  $("#hudStreak").textContent=S.streakCount>=2?"🔥 سلسلة ×"+S.streakCount+" — مكافأة قادمة":"";
  [0,1].forEach(i=>{const el=$("#hudTeam"+(i+1));
    el.style.display=cls?"inline-flex":"none";
    el.textContent=(i?"🔴 ":"🔵 ")+S.teams[i]+": "+S.teamScores[i];
    el.classList.toggle("turn",cls&&S.turn===i);});
  $("#hudPips").innerHTML=Array.from({length:6},(_,i)=>
    `<span class="pip ${S.gateResults[i]===true?"done":S.gateResults[i]===false?"bad":""}"></span>`).join("");
  $("#progBar").style.width=Math.round((G?G.progress:0)*100)+"%";
}
function initEngine(){
  const m=currentGame.mech;
  G={mode:m.mode,t:0,progress:0,actions:0,target:16,ents:[],bullets:[],parts:[],floats:[],
    spawnT:.6,boostT:0,stunT:0,invulnT:0,shake:0,flash:0,actionQueued:false,taps:[],
    pointer:{x:W/2,y:H/2,down:false,sx:0,sy:0},
    p:{x:200,y:270,vx:0,vy:0,r:36,lane:1,grounded:false,rot:0,face:1}};
  const mod=MODES[G.mode];if(mod&&mod.init)mod.init(G,m);
}
function spd(){return G.freezeT>0?.35:G.boostT>0?1.35:G.stunT>0?.45:1}
function startLoop(){if(rafStarted)return;rafStarted=true;requestAnimationFrame(loop)}
function loop(ts){
  const dt=clamp((ts-lastTs)/1000||0,0,.05);lastTs=ts;
  if(!$("#view-game").classList.contains("on")){rafStarted=false;return}
  requestAnimationFrame(loop);
  if(S&&G&&!S.finished){
    if(!paused){
      S.playTime+=dt;G.t+=dt;
      G.boostT=Math.max(0,G.boostT-dt);G.stunT=Math.max(0,G.stunT-dt);G.freezeT=Math.max(0,(G.freezeT||0)-dt);
      G.invulnT=Math.max(0,G.invulnT-dt);G.shake=Math.max(0,G.shake-dt*26);
      G.flash=Math.max(0,G.flash-dt);
      const mod=MODES[G.mode];if(mod&&mod.update)mod.update(dt);
      G.taps.length=0;G.actionQueued=false;
      G.parts=G.parts.filter(p=>(p.t+=dt)<.7);
      G.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt});
      G.floats=G.floats.filter(f=>(f.t+=dt)<1.1);
      G.floats.forEach(f=>f.y-=46*dt);
      updateHUD();
      /* بوابات الأسئلة */
      if(!S.free&&S.gates<6&&S.playTime-S.lastGateEnd>4&&
         (G.progress>=GATE_AT[S.gates]||S.playTime-S.lastGateEnd>22))openQuestion();
      else if(S.free&&(G.progress>=1||S.playTime>150))finishGame();
      else if(!S.free&&S.gates>=6&&S.finalStart!==null&&
         (G.progress>=1||S.playTime-S.finalStart>12||S.playTime>175))finishGame();
    }
    drawScene();
  }
}
/* ---------- إدخال ---------- */
window.addEventListener("keydown",e=>{
  if(!S||paused||!$("#view-game").classList.contains("on"))return;
  const k=e.key.toLowerCase();
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();
  if(!keys[k]&&(k===" "||k==="enter"))G.actionQueued=true;
  keys[k]=true;
});
window.addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false});
function key(...names){return names.some(n=>keys[n])}
function axis(){return{x:(key("arrowleft","a")?1:0)-(key("arrowright","d")?1:0),
                     y:(key("arrowdown","s")?1:0)-(key("arrowup","w")?1:0)}}
/* ملاحظة اتجاه: في واجهة RTL الأسهم الفيزيائية ثابتة: يمين الشاشة = +x */
function moveAxis(){return{x:(key("arrowright","d")?1:0)-(key("arrowleft","a")?1:0),
                     y:(key("arrowdown","s")?1:0)-(key("arrowup","w")?1:0)}}
function canvasPos(e){const r=cv.getBoundingClientRect();
  return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}
cv.addEventListener("pointerdown",e=>{if(!G)return;const p=canvasPos(e);
  G.pointer={x:p.x,y:p.y,down:true,sx:p.x,sy:p.y};
  G.taps.push(p);G.actionQueued=true;cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!G)return;const p=canvasPos(e);
  G.pointer.x=p.x;G.pointer.y=p.y;
  const mod=MODES[G.mode];if(mod&&mod.drag&&S&&!paused)mod.drag(p.x,p.y)});
cv.addEventListener("pointerup",e=>{if(!G)return;const p=canvasPos(e);
  G.pointer.down=false;
  const mod=MODES[G.mode];if(mod&&mod.release&&S&&!paused)mod.release(p.x,p.y)});
$$(".tbtn").forEach(b=>{
  const k=b.dataset.k,map={right:"arrowright",left:"arrowleft",up:"arrowup",down:"arrowdown"};
  const on=e=>{e.preventDefault();if(k==="action"){if(G)G.actionQueued=true;keys[" "]=true}
    else keys[map[k]]=true};
  const off=e=>{e.preventDefault();if(k==="action")keys[" "]=false;else keys[map[k]]=false};
  b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);
  b.addEventListener("pointerleave",off);b.addEventListener("pointercancel",off);
});
/* ---------- رسم المشهد ---------- */
function drawEmoji(e,x,y,size,alpha=1){ctx.save();ctx.globalAlpha=alpha;
  ctx.font=size+"px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(e,x,y);ctx.restore()}
function drawBG(scroll=0){
  const w=currentGame.world;
  const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,w.sky1);gr.addColorStop(1,w.sky2);
  ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  /* نجوم/نقاط خلفية ثابتة المواضع */
  ctx.fillStyle="rgba(255,255,255,.5)";
  for(let i=0;i<42;i++){const x=((i*173-scroll*.25)%W+W)%W,y=(i*97)%330+18;
    ctx.beginPath();ctx.arc(x,y,i%5===0?2.4:1.3,0,7);ctx.fill()}
  /* مشهد العالم بتمرير متوازٍ */
  for(let i=0;i<7;i++){const x=((i*165-scroll*.55)%(W+180)+(W+180))%(W+180)-90;
    drawEmoji(w.scene[i%w.scene.length]||"⭐",x,432,54,.9)}
  ctx.fillStyle=w.ground;ctx.fillRect(0,H-64,W,64);
  ctx.fillStyle=w.accent;ctx.fillRect(0,H-64,W,5);
}
function drawPlayer(size=66){
  const p=G.p;
  if(G.invulnT>0&&Math.floor(G.t*14)%2===0&&G.stunT<=0)return;
  if(G.boostT>0){ctx.save();ctx.strokeStyle="#fbbf24";ctx.lineWidth=4;
    ctx.shadowColor="#f59e0b";ctx.shadowBlur=18;
    ctx.beginPath();ctx.arc(p.x,p.y,size*.62,0,7);ctx.stroke();ctx.restore();
    drawEmoji("⚡",p.x-size*.55,p.y-size*.55,30)}
  ctx.save();ctx.translate(p.x,p.y);if(p.rot)ctx.rotate(p.rot);
  if(p.face<0)ctx.scale(-1,1);
  ctx.font=size+"px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(currentGame.mech.hero,0,0);ctx.restore();
  if(G.stunT>0)drawEmoji("💫",p.x,p.y-size*.72,32);
}
function drawEnts(){G.ents.forEach(e=>{if(e.rot){ctx.save();ctx.translate(e.x,e.y);
  ctx.rotate(e.rot);ctx.font=(e.size||56)+"px 'Segoe UI Emoji',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(e.emoji,0,0);ctx.restore()}
  else drawEmoji(e.emoji,e.x,e.y,e.size||56,e.alpha??1);
  if(e.hp>1&&e.maxhp>1){ctx.fillStyle="rgba(0,0,0,.5)";ctx.fillRect(e.x-26,e.y-(e.size||56)*.72,52,7);
    ctx.fillStyle="#34d399";ctx.fillRect(e.x-26,e.y-(e.size||56)*.72,52*clamp(e.hp/e.maxhp,0,1),7)}})}
function drawBullets(){G.bullets.forEach(b=>drawEmoji(b.emoji||"•",b.x,b.y,b.size||30))}
function drawFx(){
  G.parts.forEach(p=>{ctx.save();ctx.globalAlpha=1-p.t/.7;ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();ctx.restore()});
  G.floats.forEach(f=>{ctx.save();ctx.globalAlpha=1-f.t/1.1;ctx.fillStyle=f.color;
    ctx.font="900 30px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
    ctx.shadowColor="#000";ctx.shadowBlur=6;ctx.fillText(f.text,f.x,f.y);ctx.restore()});
  if(G.flash>0){ctx.fillStyle="rgba(225,29,72,"+(G.flash*.9)+")";ctx.fillRect(0,0,W,H)}
  if(G.boostT>0){ctx.fillStyle="rgba(251,191,36,.10)";ctx.fillRect(0,0,W,H)}
}
function drawScene(){
  ctx.save();
  if(G.shake>0)ctx.translate(rnd(-G.shake,G.shake),rnd(-G.shake,G.shake));
  const mod=MODES[G.mode];
  if(mod&&mod.draw)mod.draw();else{drawBG(G.t*120);drawEnts();drawPlayer()}
  drawFx();ctx.restore();
  if(pausedByUser){ctx.fillStyle="rgba(3,6,20,.55)";ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#fff";ctx.font="900 44px 'Segoe UI',Tahoma,sans-serif";
    ctx.textAlign="center";ctx.fillText("⏸ إيقاف مؤقت",W/2,H/2)}
}
function drawAttract(){
  const g=currentGame,w=g.world;
  const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,w.sky1);gr.addColorStop(1,w.sky2);
  ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  for(let i=0;i<7;i++)drawEmoji(w.scene[i%w.scene.length]||"⭐",80+i*135,432,56,.95);
  ctx.fillStyle=w.ground;ctx.fillRect(0,H-64,W,64);
  ctx.fillStyle=w.accent;ctx.fillRect(0,H-64,W,5);
  drawEmoji(g.mech.hero,W/2,225,150);
  drawEmoji("⚡",W/2+105,150,54);drawEmoji(w.item,W/2-115,165,48);
  ctx.fillStyle="#fff";ctx.textAlign="center";
  ctx.font="900 40px 'Segoe UI',Tahoma,sans-serif";
  ctx.shadowColor="rgba(0,0,0,.6)";ctx.shadowBlur=10;
  ctx.fillText(g.name,W/2,360);
  ctx.font="700 24px 'Segoe UI',Tahoma,sans-serif";ctx.fillStyle="#fde68a";
  ctx.fillText("اضغط «ابدأ اللعب» — 6 بوابات أسئلة في الطريق ❓",W/2,402);
  ctx.shadowBlur=0;
}
const MODES={};
function spawnEnt(kind,emoji,x,y,vx,vy,extra){const e=Object.assign(
  {kind,emoji,x,y,vx:vx||0,vy:vy||0,r:34,size:56,hp:1,maxhp:1,t:0},extra||{});
  G.ents.push(e);return e}
function stepEnts(dt){G.ents.forEach(e=>{e.t+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;
  if(e.grav)e.vy+=e.grav*dt;if(e.spin)e.rot=(e.rot||0)+e.spin*dt});
  G.ents=G.ents.filter(e=>!e.dead&&e.x>-140&&e.x<W+160&&e.y>-160&&e.y<H+160)}
function collide(e,pad=0){const p=G.p;return Math.hypot(e.x-p.x,e.y-p.y)<(e.r+p.r)*.78+pad}

/* ================= محركات الآليات ================= */
/* --- مسارات: سيارات، دراجات، خيول، قوارب، مرور، قطار --- */
MODES.lanes={
 init(G,m){G.target=16;G.lanesY=[150,270,390];G.p.x=190;G.p.lane=1;G.p.y=270;G.dist=0;G.laneCool=0},
 update(dt){const m=currentGame.mech,o=m.opt,p=G.p;
  G.dist+=dt;G.progress=clamp(Math.max(G.progress,G.dist/85),0,1);
  G.laneCool-=dt;
  const mv=moveAxis();
  if(G.laneCool<=0&&mv.y!==0){p.lane=clamp(p.lane+mv.y,0,2);G.laneCool=.22}
  G.taps.forEach(t=>{p.lane=t.y<p.y-40?Math.max(0,p.lane-1):t.y>p.y+40?Math.min(2,p.lane+1):p.lane});
  p.y+=(G.lanesY[p.lane]-p.y)*Math.min(1,dt*9);
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=(o.spawn||.85)*rnd(.75,1.25)/spd();
    const lane=irnd(0,2),foe=Math.random()<(o.dense?.68:.58);
    spawnEnt(foe?"foe":"item",foe?foeEmoji():itemEmoji(),1010,G.lanesY[lane],
      -(o.speed||340)*spd()*rnd(.9,1.12),0,{r:36,size:62,lane});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    if(e.kind==="item")collect(e.x,e.y,20);else hitPlayer(25,e.x,e.y)}});
 },
 draw(){const w=currentGame.world;drawBG(G.t*420);
  ctx.fillStyle="rgba(15,23,42,.55)";ctx.fillRect(0,92,W,356);
  ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=4;ctx.setLineDash([42,34]);
  ctx.lineDashOffset=G.t*420;
  [210,330].forEach(y=>{ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()});
  ctx.setLineDash([]);
  [0,1,2].forEach(i=>{if(i!==G.p.lane)
    drawEmoji(currentGame.mech.hero,120+Math.sin(G.t*1.4+i*2)*46,G.lanesY[i],52,.55)});
  drawEnts();drawPlayer(72);
  if(G.boostT>0)drawEmoji("🔥",G.p.x-58,G.p.y+8,40);
 }};
/* --- تزلج منحدر --- */
MODES.ski={
 init(G){G.target=16;G.p.x=W/2;G.p.y=448;G.dist=0},
 update(dt){const p=G.p;G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/85),0,1);
  p.x=clamp(p.x+moveAxis().x*430*spd()*dt,60,W-60);
  if(G.pointer.down)p.x+=(G.pointer.x-p.x)*Math.min(1,dt*7);
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=.68*rnd(.7,1.2)/spd();
    const foe=Math.random()<.62;
    spawnEnt(foe?"foe":"item",foe?foeEmoji():"🚩",rnd(50,W-50),-50,0,390*spd(),{r:34,size:60});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,20):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(0);ctx.fillStyle="rgba(248,250,252,.88)";ctx.fillRect(0,70,W,H-70);
  ctx.strokeStyle="rgba(56,189,248,.5)";ctx.lineWidth=3;
  for(let i=0;i<6;i++){const y=((i*110+G.t*390)%(H+80))-40;
    ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y+26);ctx.stroke()}
  drawEnts();drawPlayer(70)}};
/* --- هروب الديناصور: جري وقفز --- */
MODES.runner={
 init(G){G.target=14;G.p.x=200;G.p.y=420;G.groundY=420;G.dist=0},
 update(dt){const p=G.p;G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/85),0,1);
  if((G.actionQueued||key("arrowup","w"))&&p.grounded){p.vy=-860;p.grounded=false;burst(p.x,p.y+40,"#fbbf24")}
  p.vy+=2100*dt;p.y+=p.vy*dt;
  if(p.y>=G.groundY){p.y=G.groundY;p.vy=0;p.grounded=true}
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.85,1.5)/spd();
    if(Math.random()<.6)spawnEnt("foe",foeEmoji(),1010,G.groundY+6,-380*spd(),0,{r:34,size:62});
    else for(let i=0;i<3;i++)spawnEnt("item",itemEmoji(),1010+i*62,G.groundY-120-Math.sin(i/2*Math.PI)*70,-380*spd(),0,{r:28,size:46});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,20):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(G.t*380);drawEnts();drawPlayer(76)}};
/* --- طائرة ورقية: رفرفة --- */
MODES.flyer={
 init(G){G.target=14;G.p.x=230;G.p.y=260;G.dist=0},
 update(dt){const p=G.p;G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/85),0,1);
  if(G.actionQueued)p.vy=-430;
  if(key(" ","arrowup","w"))p.vy-=1500*dt;
  p.vy+=980*dt;p.vy=clamp(p.vy,-520,560);p.y+=p.vy*dt;p.rot=clamp(p.vy/1400,-.4,.5);
  if(p.y<56){p.y=56;p.vy=60}if(p.y>H-110){p.y=H-110;p.vy=-260;hitPlayer(15)}
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.8,1.3)/spd();
    const foe=Math.random()<.5;
    spawnEnt(foe?"foe":"item",foe?foeEmoji():itemEmoji(),1010,rnd(80,420),-330*spd(),rnd(-30,30),{r:32,size:56});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,20):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(G.t*330);drawEnts();drawPlayer(70);
  ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=2;ctx.beginPath();
  ctx.moveTo(G.p.x-8,G.p.y+30);ctx.quadraticCurveTo(G.p.x-120,G.p.y+130,G.p.x-190,H-70);ctx.stroke()}};
/* --- غواصة: طفو --- */
MODES.swim={
 init(G){G.target=14;G.p.x=240;G.p.y=270;G.dist=0},
 update(dt){const p=G.p;G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/85),0,1);
  const thrust=key(" ","arrowup","w")||G.pointer.down;
  p.vy+=(thrust?-1500:760)*dt;p.vy=clamp(p.vy,-330,330);p.y+=p.vy*dt;
  p.rot=clamp(p.vy/1600,-.35,.35);
  const top=86+Math.sin(G.t*1.3)*22,bot=H-116+Math.sin(G.t*1.1+2)*22;
  if(p.y<top){p.y=top;p.vy=90;hitPlayer(12)}if(p.y>bot){p.y=bot;p.vy=-90;hitPlayer(12)}
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.85,1.4)/spd();
    const foe=Math.random()<.52;
    spawnEnt(foe?"foe":"item",foe?foeEmoji():"🫧",1010,rnd(110,420),-300*spd(),Math.sin(G.t*3)*36,{r:32,size:56});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,20):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(G.t*260);
  ctx.fillStyle="rgba(2,80,120,.45)";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(15,40,60,.9)";
  ctx.beginPath();ctx.moveTo(0,0);
  for(let x=0;x<=W;x+=40)ctx.lineTo(x,64+Math.sin(G.t*1.3+x/240)*22);
  ctx.lineTo(W,0);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,H);
  for(let x=0;x<=W;x+=40)ctx.lineTo(x,H-64+Math.sin(G.t*1.1+x/240+2)*22);
  ctx.lineTo(W,H);ctx.fill();
  drawEnts();
  const p=G.p,w=currentGame.world;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
  ctx.fillStyle=w.accent;ctx.strokeStyle="rgba(0,0,0,.35)";ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(0,0,62,30,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillRect(-14,-46,30,20);
  ctx.fillStyle="#bae6fd";
  [-34,-6,22].forEach(x=>{ctx.beginPath();ctx.arc(x,-2,10,0,7);ctx.fill();ctx.stroke()});
  ctx.fillStyle="#f59e0b";ctx.beginPath();
  ctx.moveTo(-58,0);ctx.lineTo(-84,-24);ctx.lineTo(-84,24);ctx.fill();
  ctx.restore();
  if(G.stunT>0)drawEmoji("💫",p.x,p.y-58,32);
  if(G.boostT>0)drawEmoji("⚡",p.x+58,p.y-40,30);
 }};
/* --- قراصنة: إبحار من أعلى --- */
MODES.sail={
 init(G){G.target=14;G.p.x=W/2;G.p.y=H/2;G.dist=0},
 update(dt){const p=G.p,mv=moveAxis();G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/90),0,1);
  p.x+=mv.x*300*spd()*dt;p.y+=mv.y*300*spd()*dt;
  if(G.pointer.down){const dx=G.pointer.x-p.x,dy=G.pointer.y-p.y,d=Math.hypot(dx,dy);
    if(d>14){p.x+=dx/d*310*spd()*dt;p.y+=dy/d*310*spd()*dt;p.face=dx<0?-1:1}}
  if(mv.x)p.face=mv.x;
  p.x=clamp(p.x,56,W-56);p.y=clamp(p.y,70,H-96);
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.8,1.3);
    const foe=Math.random()<.5,edge=irnd(0,3);
    const x=edge===0?-40:edge===1?W+40:rnd(60,W-60),
          y=edge===2?-40:edge===3?H+40:rnd(80,H-110);
    spawnEnt(foe?"foe":"item",foe?foeEmoji():itemEmoji(),x,y,
      rnd(-70,70),rnd(-50,50),{r:34,size:58});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,25):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(0);
  const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#0369a1");gr.addColorStop(1,"#0e7490");
  ctx.globalAlpha=.82;ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
  ctx.font="30px sans-serif";ctx.textAlign="center";
  for(let i=0;i<14;i++)drawEmoji("〰️",((i*149+G.t*36)%W),60+(i*83)%430,30,.5);
  drawEnts();drawPlayer(72)}};
/* --- تصويب جانبي: طائرات، فضاء، روبوتات، ساحر --- */
MODES.shooter={
 init(G){G.target=16;G.p.x=150;G.p.y=270;G.fireT=0;G.killN=0},
 update(dt){const p=G.p,mv=moveAxis(),o=currentGame.mech.opt;
  p.x=clamp(p.x+mv.x*360*spd()*dt,56,430);
  p.y=clamp(p.y+mv.y*380*spd()*dt,60,H-104);
  if(G.pointer.down){p.x+=(clamp(G.pointer.x,56,430)-p.x)*Math.min(1,dt*8);
    p.y+=(clamp(G.pointer.y,60,H-104)-p.y)*Math.min(1,dt*8)}
  G.fireT-=dt;
  if(G.fireT<=0){G.fireT=G.boostT>0?.13:.24;
    G.bullets.push({x:p.x+44,y:p.y,vx:660,vy:0,emoji:o.proj||"🔥",size:32,r:16,friendly:true});
    if(G.boostT>0){G.bullets.push({x:p.x+40,y:p.y-22,vx:640,vy:-90,emoji:o.proj||"🔥",size:28,r:14,friendly:true});
      G.bullets.push({x:p.x+40,y:p.y+22,vx:640,vy:90,emoji:o.proj||"🔥",size:28,r:14,friendly:true});}}
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.75,1.25)/spd();G.killN++;
    const big=o.big&&G.killN%6===0;
    spawnEnt("foe",currentGame.mech.foe,1010,rnd(80,430),-(o.speed||300)*spd()*rnd(.8,1.1),
      rnd(-36,36),{r:big?56:34,size:big?104:60,hp:big?6:2,maxhp:big?6:2});}
  stepEnts(dt);
  G.bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt});
  G.bullets=G.bullets.filter(b=>b.x<W+60&&b.y>-40&&b.y<H+40&&!b.dead);
  G.bullets.forEach(b=>G.ents.forEach(e=>{if(e.kind==="foe"&&!e.dead&&!b.dead&&
      Math.hypot(e.x-b.x,e.y-b.y)<e.r+16){b.dead=true;e.hp--;burst(b.x,b.y,"#fbbf24");
      if(e.hp<=0){e.dead=true;addPoints(30,e.x,e.y);actionDone(1);burst(e.x,e.y,"#f472b6");
        if(Math.random()<.45)spawnEnt("item",itemEmoji(),e.x,e.y,-170,0,{r:28,size:46});}}}));
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,20):hitPlayer(25,e.x,e.y)}});
 },
 draw(){drawBG(G.t*300);drawEnts();drawBullets();drawPlayer(72)}};
/* --- دفاع المجرة: تصويب عمودي --- */
MODES.vshooter={
 init(G){G.target=18;G.p.x=W/2;G.p.y=452;G.fireT=0;G.wave=0},
 update(dt){const p=G.p;
  p.x=clamp(p.x+moveAxis().x*460*spd()*dt,56,W-56);
  if(G.pointer.down)p.x+=(G.pointer.x-p.x)*Math.min(1,dt*9);
  G.fireT-=dt;
  if(G.fireT<=0){G.fireT=G.boostT>0?.14:.26;
    G.bullets.push({x:p.x,y:p.y-44,vx:0,vy:-640,emoji:"🔮",size:30,r:15,friendly:true});}
  if(!G.ents.some(e=>e.kind==="foe")){G.wave++;
    for(let r=0;r<3;r++)for(let c=0;c<6;c++)
      spawnEnt("foe",currentGame.mech.foe,190+c*116,70+r*66,0,26+G.wave*4,
        {r:32,size:54,hp:r===0?2:1,maxhp:r===0?2:1,phase:c});}
  G.ents.forEach(e=>{if(e.kind==="foe")e.x+=Math.sin(G.t*1.6+e.phase)*34*dt});
  stepEnts(dt);
  G.bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt});
  G.bullets=G.bullets.filter(b=>b.y>-50&&!b.dead);
  G.bullets.forEach(b=>G.ents.forEach(e=>{if(e.kind==="foe"&&!e.dead&&!b.dead&&
      Math.hypot(e.x-b.x,e.y-b.y)<e.r+15){b.dead=true;e.hp--;
      if(e.hp<=0){e.dead=true;addPoints(25,e.x,e.y);actionDone(1);burst(e.x,e.y,"#a78bfa")}}}));
  G.ents.forEach(e=>{if(e.kind==="foe"&&e.y>H-130){e.dead=true;hitPlayer(30,e.x,H-140);
    showMsg("⚠️ اخترق غازي الدفاع!")}});
 },
 draw(){drawBG(G.t*60);drawEnts();drawBullets();drawPlayer(70)}};
/* --- ساحة قتال: مقاتل، نينجا، ملاكمة، وحدات --- */
MODES.arena={
 init(G,m){G.target=m.opt.max===1?8:14;G.p.x=W/2;G.p.y=300;G.atkT=0;G.allyT=0},
 update(dt){const p=G.p,mv=moveAxis(),o=currentGame.mech.opt;
  p.x=clamp(p.x+mv.x*340*spd()*dt,60,W-60);
  p.y=clamp(p.y+mv.y*320*spd()*dt,84,H-104);
  if(G.pointer.down&&Math.hypot(G.pointer.x-p.x,G.pointer.y-p.y)>90){
    const dx=G.pointer.x-p.x,dy=G.pointer.y-p.y,d=Math.hypot(dx,dy);
    p.x+=dx/d*330*spd()*dt;p.y+=dy/d*330*spd()*dt;}
  if(mv.x)p.face=mv.x;
  G.atkT-=dt;
  const foes=G.ents.filter(e=>e.kind==="foe");
  if(foes.length<(o.max||3)){G.spawnT-=dt;
    if(G.spawnT<=0){G.spawnT=.9;const a=rnd(0,Math.PI*2);
      spawnEnt("foe",currentGame.mech.foe,W/2+Math.cos(a)*520,300+Math.sin(a)*300,0,0,
        {r:38,size:o.max===1?96:64,hp:o.hp||3,maxhp:o.hp||3,speed:rnd(95,150)});}}
  foes.forEach(e=>{const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;
    if(d>74){e.x+=dx/d*e.speed*dt;e.y+=dy/d*e.speed*dt}
    else{e.atkT=(e.atkT||0)-dt;if(e.atkT<=0){e.atkT=1.15;hitPlayer(14,e.x,e.y)}}});
  if((G.actionQueued||key(" "))&&G.atkT<=0){G.atkT=G.boostT>0?.2:.38;
    if(o.ranged){const t=foes.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];
      const a=t?Math.atan2(t.y-p.y,t.x-p.x):0;
      G.bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,
        emoji:o.proj||"✴️",size:32,r:16,friendly:true,spin:9});}
    else{burst(p.x+p.face*56,p.y,"#fbbf24");
      foes.forEach(e=>{if(Math.hypot(e.x-p.x,e.y-p.y)<128){e.hp-=(G.boostT>0?2:1);
        e.x+=(e.x-p.x)*.28;e.y+=(e.y-p.y)*.28;
        if(e.hp<=0&&!e.dead){e.dead=true;addPoints(o.max===1?120:40,e.x,e.y);actionDone(o.max===1?2:1);
          burst(e.x,e.y,"#f472b6");showMsg(o.max===1?"🥊 ضربة قاضية!":"💥 هزمت خصمًا!")}}});
  }}
  if(o.allies){G.allyT-=dt;
    if(G.allyT<=0&&foes.length){G.allyT=.85;
      const t=pick(foes),a=Math.atan2(t.y-p.y,t.x-p.x);
      G.bullets.push({x:p.x+rnd(-70,70),y:p.y+rnd(-50,50),vx:Math.cos(a)*520,
        vy:Math.sin(a)*520,emoji:"🏹",size:28,r:14,friendly:true});}}
  G.bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.spin)b.rot=(b.rot||0)+b.spin*dt});
  G.bullets=G.bullets.filter(b=>b.x>-50&&b.x<W+50&&b.y>-50&&b.y<H+50&&!b.dead);
  G.bullets.forEach(b=>foes.forEach(e=>{if(!e.dead&&!b.dead&&
      Math.hypot(e.x-b.x,e.y-b.y)<e.r+16){b.dead=true;e.hp--;
      if(e.hp<=0){e.dead=true;addPoints(40,e.x,e.y);actionDone(1);burst(e.x,e.y,"#f472b6")}}}));
  G.ents=G.ents.filter(e=>!e.dead);
 },
 draw(){drawBG(0);
  ctx.save();ctx.strokeStyle=currentGame.world.accent;ctx.lineWidth=5;
  ctx.fillStyle="rgba(0,0,0,.32)";
  ctx.beginPath();ctx.ellipse(W/2,302,430,196,0,0,7);ctx.fill();ctx.stroke();ctx.restore();
  if(currentGame.mech.opt.allies){drawEmoji("🛡️",G.p.x-76,G.p.y+34,48);
    drawEmoji("🏹",G.p.x+76,G.p.y+34,48);drawEmoji("⚔️",G.p.x,G.p.y+76,44)}
  drawEnts();drawBullets();drawPlayer(74)}};
/* --- منصات غابة --- */
MODES.platform={
 init(G){G.target=14;G.p.x=220;G.p.y=300;G.plats=[];G.cam=0;
  let x=0;for(let i=0;i<8;i++){G.plats.push({x,w:rnd(150,240),y:rnd(210,430),
    coin:Math.random()<.8,foe:Math.random()<.35});x+=rnd(230,320)}G.nextX=x},
 update(dt){const p=G.p,mv=moveAxis();
  p.vx=mv.x*330*spd();if(mv.x)p.face=mv.x;
  if(G.pointer.down)p.vx=(G.pointer.x>p.x?1:-1)*330*spd();
  if((G.actionQueued||key("arrowup","w"))&&p.grounded){p.vy=-840;p.grounded=false}
  p.vy+=2000*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  p.x=clamp(p.x,50,W-50);
  const scroll=(p.x>W*.55&&p.vx>0)?p.vx*.82:36*spd();
  G.cam+=scroll*dt;
  G.plats.forEach(pl=>pl.x-=scroll*dt);
  G.plats=G.plats.filter(pl=>pl.x+pl.w>-40);
  while(G.plats.length<8){const last=G.plats[G.plats.length-1];
    G.plats.push({x:last.x+last.w+rnd(70,150),w:rnd(140,240),y:rnd(200,435),
      coin:true,foe:Math.random()<.35});}
  p.grounded=false;
  G.plats.forEach(pl=>{
    if(p.vy>=0&&p.x>pl.x-16&&p.x<pl.x+pl.w+16&&Math.abs(p.y+36-pl.y)<26){
      p.y=pl.y-36;p.vy=0;p.grounded=true}
    if(pl.coin&&Math.hypot(p.x-(pl.x+pl.w/2),p.y-(pl.y-58))<52){
      pl.coin=false;collect(pl.x+pl.w/2,pl.y-58,20)}
    if(pl.foe&&Math.hypot(p.x-(pl.x+pl.w*.72),p.y-(pl.y-30))<54){
      pl.foe=false;if(p.vy>180){p.vy=-620;addPoints(40,pl.x+pl.w*.72,pl.y-60);actionDone(1)}
      else hitPlayer(25,pl.x+pl.w*.72,pl.y-40)}
  });
  if(p.y>H+30){const pl=G.plats[1]||G.plats[0];p.x=pl.x+pl.w/2;p.y=pl.y-90;p.vy=0;hitPlayer(20)}
  G.progress=clamp(Math.max(G.progress,G.cam/5200),0,1);
 },
 draw(){drawBG(G.cam);
  G.plats.forEach(pl=>{
    ctx.fillStyle="#7c4a21";ctx.beginPath();ctx.roundRect(pl.x,pl.y,pl.w,26,10);ctx.fill();
    ctx.fillStyle="#22c55e";ctx.beginPath();ctx.roundRect(pl.x,pl.y-8,pl.w,16,8);ctx.fill();
    if(pl.coin)drawEmoji(itemEmoji(),pl.x+pl.w/2,pl.y-58+Math.sin(G.t*4+pl.x)*5,44);
    if(pl.foe)drawEmoji(currentGame.mech.foe,pl.x+pl.w*.72,pl.y-32,50);});
  drawPlayer(68)}};
/* --- قافز عمودي --- */
MODES.vjump={
 init(G){G.target=14;G.p.x=W/2;G.p.y=360;G.p.vy=-900;G.plats=[];G.height=0;
  for(let i=0;i<9;i++)G.plats.push({x:rnd(90,W-90),y:H-40-i*66,w:118,coin:i%3===0});
  G.plats.push({x:W/2,y:452,w:170,coin:false})},
 update(dt){const p=G.p;
  p.x+=moveAxis().x*420*spd()*dt;
  if(G.pointer.down)p.x+=(G.pointer.x-p.x)*Math.min(1,dt*8);
  if(p.x<-30)p.x=W+30;if(p.x>W+30)p.x=-30;
  p.vy+=1650*dt;p.y+=p.vy*dt;
  if(p.vy>0)G.plats.forEach(pl=>{
    if(Math.abs(p.x-pl.x)<pl.w/2+22&&Math.abs(p.y+34-pl.y)<24){
      p.vy=-(G.boostT>0?1120:960);burst(p.x,pl.y,"#a7f3d0")}});
  if(p.y<210){const dy=210-p.y;p.y=210;G.height+=dy;
    G.plats.forEach(pl=>pl.y+=dy);
    G.progress=clamp(Math.max(G.progress,G.height/4200),0,1);}
  G.plats=G.plats.filter(pl=>pl.y<H+40);
  while(G.plats.length<10){const topY=Math.min(...G.plats.map(pl=>pl.y));
    G.plats.push({x:rnd(90,W-90),y:topY-rnd(58,84),w:rnd(96,138),coin:Math.random()<.4});}
  G.plats.forEach(pl=>{if(pl.coin&&Math.hypot(p.x-pl.x,p.y-(pl.y-44))<50){
    pl.coin=false;collect(pl.x,pl.y-44,20)}});
  if(p.y>H+40){p.y=H-130;p.vy=-980;p.x=W/2;hitPlayer(20)}
 },
 draw(){drawBG(G.height*.6);
  G.plats.forEach(pl=>{ctx.fillStyle="#16a34a";
    ctx.beginPath();ctx.roundRect(pl.x-pl.w/2,pl.y,pl.w,18,9);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.35)";ctx.fillRect(pl.x-pl.w/2,pl.y,pl.w,5);
    if(pl.coin)drawEmoji(itemEmoji(),pl.x,pl.y-44,42)});
  drawPlayer(66)}};
/* --- بطل شبكي: تأرجح بالخيوط --- */
MODES.swing={
 init(G){G.target=14;G.anchor={x:560,y:64};G.len=300;G.ang=-.85;G.angV=0;
  G.state="swing";G.p.x=300;G.p.y=300;G.dist=0},
 update(dt){const p=G.p;G.dist+=dt;
  G.progress=clamp(Math.max(G.progress,G.dist/90),0,1);
  if(G.state==="swing"){
    const acc=-(1500/G.len)*Math.sin(G.ang)*(G.boostT>0?1.25:1);
    G.angV+=acc*dt;G.angV*=.999;G.ang+=G.angV*dt;
    p.x=G.anchor.x+Math.sin(G.ang)*G.len;
    p.y=G.anchor.y+Math.cos(G.ang)*G.len;
    p.vx=Math.cos(G.ang)*G.angV*G.len;p.vy=-Math.sin(G.ang)*G.angV*G.len;
    p.rot=-G.ang*.7;
    if((G.actionQueued||key(" "))&&Math.abs(G.angV)>.55){
      G.state="fly";p.vx=Math.max(p.vx,300)*1.12;p.vy=Math.min(p.vy,-120);
      showMsg("🕸️ انطلاق! انقر للإمساك بخيط جديد",1400);}
  }else{
    p.vy+=1450*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot=clamp(p.vy/1600,-.5,.7);
    if(p.x>W-90){p.x=W-90;p.vx*=-.35}
    if(p.y>H-104){p.y=H-104;p.vy=-520;hitPlayer(18);this.reattach()}
    else if(G.actionQueued||key(" "))this.reattach();
  }
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.9,1.5);
    const foe=Math.random()<.34;
    spawnEnt(foe?"foe":"item",foe?foeEmoji():itemEmoji(),1010,rnd(130,400),-260*spd(),0,{r:30,size:52});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(collide(e)){e.dead=true;
    e.kind==="item"?collect(e.x,e.y,25):hitPlayer(25,e.x,e.y)}});
 },
 reattach(){const p=G.p;
  G.anchor={x:clamp(p.x+250,420,820),y:64};
  G.len=clamp(Math.hypot(p.x-G.anchor.x,p.y-G.anchor.y),220,360);
  G.ang=Math.asin(clamp((p.x-G.anchor.x)/G.len,-1,1));
  G.angV=clamp(p.vx/G.len,-2.4,2.4)||1.2;G.state="swing";burst(p.x,p.y-30,"#e0f2fe")},
 draw(){drawBG(G.t*240);
  ctx.fillStyle="rgba(10,16,40,.72)";
  for(let i=0;i<6;i++){const bx=((i*190-G.t*240)%(W+220)+(W+220))%(W+220)-110;
    ctx.fillRect(bx,190+(i%3)*46,128,H);
    ctx.fillStyle="rgba(253,224,71,.85)";
    for(let r=0;r<5;r++)for(let c=0;c<3;c++)
      if((i+r+c)%2===0)ctx.fillRect(bx+16+c*38,216+(i%3)*46+r*52,18,24);
    ctx.fillStyle="rgba(10,16,40,.72)";}
  drawEnts();
  if(G.state==="swing"){ctx.strokeStyle="#f8fafc";ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(G.anchor.x,G.anchor.y);ctx.lineTo(G.p.x,G.p.y-24);ctx.stroke();
    drawEmoji("🕸️",G.anchor.x,G.anchor.y,40)}
  drawPlayer(70)}};

/* --- كرة قدم: ركلات جزاء --- */
MODES.penalty={
 init(G){G.target=6;G.ball={x:W/2,y:452,vx:0,vy:0,flying:false};G.aim=0;G.goalie=W/2;G.resetT=0;G.p.x=W/2;G.p.y=452},
 update(dt){
  G.aim=Math.sin(G.t*2.1)*.62;
  G.goalie=W/2+Math.sin(G.t*1.7)*190;
  const b=G.ball;
  if(!b.flying&&(G.actionQueued||key(" "))){
    b.flying=true;b.vx=Math.sin(G.aim)*620;b.vy=-760;burst(b.x,b.y,"#fff")}
  if(b.flying){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=260*dt;
    if(b.y<128){const inGoal=b.x>W/2-215&&b.x<W/2+215;
      if(inGoal&&Math.abs(b.x-G.goalie)>86){addPoints(60,b.x,110,"⚽ هدف! +60");
        actionDone(1);burst(b.x,110,"#34d399");showMsg("⚽⚽ هدف رائع!")}
      else if(inGoal){addPoints(5,b.x,110,"🧤 تصدى الحارس!");showMsg("🧤 تصدى الحارس للكرة")}
      else{showMsg("😅 خارج المرمى!")}
      b.flying=false;b.x=W/2;b.y=452;b.vx=b.vy=0;}}
  G.p.x=b.x;G.p.y=b.y;
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(22,101,52,.75)";ctx.fillRect(0,120,W,H-120);
  ctx.strokeStyle="#fff";ctx.lineWidth=4;
  ctx.strokeRect(W/2-215,58,430,120);
  ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=1.5;
  for(let x=W/2-215;x<=W/2+215;x+=36){ctx.beginPath();ctx.moveTo(x,58);ctx.lineTo(x,178);ctx.stroke()}
  for(let y=58;y<=178;y+=30){ctx.beginPath();ctx.moveTo(W/2-215,y);ctx.lineTo(W/2+215,y);ctx.stroke()}
  ctx.strokeStyle="#fff";ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(W/2,452,190,44,0,0,7);ctx.stroke();
  drawEmoji("🧤",G.goalie,132,74);
  if(!G.ball.flying){ctx.strokeStyle="#fbbf24";ctx.lineWidth=5;ctx.setLineDash([12,10]);
    ctx.beginPath();ctx.moveTo(G.ball.x,G.ball.y-30);
    ctx.lineTo(G.ball.x+Math.sin(G.aim)*300,G.ball.y-330);ctx.stroke();ctx.setLineDash([])}
  drawEmoji("⚽",G.ball.x,G.ball.y,58);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("صوّب بعيدًا عن الحارس ثم انقر للتسديد",W/2,H-84);
 }};
/* --- كرة سلة: تصويب بقوس --- */
MODES.hoop={
 init(G){G.target=6;G.ball={x:190,y:430,vx:0,vy:0,flying:false};
  G.ang=.9;G.power=.6;G.hoopY=190;G.scored=false;G.p.x=190;G.p.y=430},
 update(dt){
  G.hoopY=205+Math.sin(G.t*1.25)*82;
  const b=G.ball;
  if(!b.flying){G.ang=.95+Math.sin(G.t*1.9)*.34;G.power=.62+Math.sin(G.t*2.6)*.3;
    if(G.actionQueued||key(" ")){b.flying=true;G.scored=false;
      const sp=620+G.power*430;b.vx=Math.cos(G.ang)*sp;b.vy=-Math.sin(G.ang)*sp}}
  else{const prevY=b.y;b.vy+=1250*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(!G.scored&&b.vy>0&&prevY<G.hoopY&&b.y>=G.hoopY&&Math.abs(b.x-796)<40){
      G.scored=true;addPoints(60,796,G.hoopY-30,"🏀 سلة! +60");actionDone(1);
      burst(796,G.hoopY,"#fb923c");showMsg("🏀 سلة رائعة!")}
    if(b.y>H-84||b.x>W+40){if(!G.scored)showMsg("😅 لم تدخل السلة، حاول مجددًا");
      b.flying=false;b.x=190;b.y=430;b.vx=b.vy=0}}
  G.p.x=b.x;G.p.y=b.y;
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(146,64,14,.8)";ctx.fillRect(0,H-64,W,64);
  ctx.strokeStyle="#fff";ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(W/2,H-64,150,26,0,Math.PI,0);ctx.stroke();
  ctx.fillStyle="#e2e8f0";ctx.fillRect(838,G.hoopY-74,14,110);
  ctx.strokeStyle="#f97316";ctx.lineWidth=6;
  ctx.beginPath();ctx.ellipse(796,G.hoopY,42,11,0,0,7);ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.8)";ctx.lineWidth=2;
  for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(796+i*18,G.hoopY+6);
    ctx.lineTo(796+i*10,G.hoopY+52);ctx.stroke()}
  drawEmoji("🧍",150,452,84);
  if(!G.ball.flying){ctx.strokeStyle="#fbbf24";ctx.lineWidth=4;ctx.setLineDash([10,9]);
    ctx.beginPath();let x=G.ball.x,y=G.ball.y;
    const sp=620+G.power*430;let vx=Math.cos(G.ang)*sp,vy=-Math.sin(G.ang)*sp;
    ctx.moveTo(x,y);
    for(let i=0;i<26;i++){vy+=1250*.045;x+=vx*.045;y+=vy*.045;ctx.lineTo(x,y)}
    ctx.stroke();ctx.setLineDash([])}
  drawEmoji("🏀",G.ball.x,G.ball.y,52);
 }};
/* --- تنس: تبادل --- */
MODES.tennis={
 init(G){G.target=8;G.p.x=110;G.p.y=280;G.aiY=280;
  G.ball={x:W/2,y:280,vx:-380,vy:190};G.rally=0},
 update(dt){const p=G.p,b=G.ball;
  p.y=clamp(p.y+moveAxis().y*520*spd()*dt,84,H-110);
  if(G.pointer.down)p.y+=(G.pointer.y-p.y)*Math.min(1,dt*10);
  G.aiY+=clamp(b.y-G.aiY,-1,1)*Math.min(Math.abs(b.y-G.aiY),330*dt);
  G.aiY=clamp(G.aiY,84,H-110);
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.y<66||b.y>H-96)b.vy*=-1;
  if(b.vx<0&&b.x<138&&Math.abs(b.y-p.y)<76){b.vx=Math.abs(b.vx)*1.04;
    b.vy=(b.y-p.y)*7.5;addPoints(10,b.x,b.y-40);burst(b.x,b.y,"#a3e635")}
  if(b.vx>0&&b.x>W-138&&Math.abs(b.y-G.aiY)<76){b.vx=-Math.abs(b.vx)*1.03;
    b.vy=(b.y-G.aiY)*7}
  if(b.x>W+30){addPoints(50,W-120,b.y,"🎾 نقطة! +50");actionDone(1);
    showMsg("🎾 نقطة لك!");b.x=W/2;b.y=280;b.vx=-380;b.vy=rnd(-220,220)}
  if(b.x<-30){hitPlayer(20,110,b.y);showMsg("😅 نقطة للخصم");
    b.x=W/2;b.y=280;b.vx=380;b.vy=rnd(-220,220)}
  b.vx=clamp(b.vx,-760,760);
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(21,128,61,.72)";ctx.fillRect(60,54,W-120,H-118);
  ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.strokeRect(60,54,W-120,H-118);
  ctx.setLineDash([14,12]);ctx.beginPath();ctx.moveTo(W/2,54);ctx.lineTo(W/2,H-64);ctx.stroke();
  ctx.setLineDash([]);
  drawEmoji("🏓",110,G.p.y,72);drawEmoji("🧍",76,G.p.y+8,64);
  drawEmoji("🏓",W-110,G.aiY,72);drawEmoji("🤖",W-72,G.aiY+8,64);
  drawEmoji("🎾",G.ball.x,G.ball.y,44);
 }};
/* --- مقلاع --- */
MODES.sling={
 init(G){G.target=6;G.anchor={x:210,y:392};G.bird={x:210,y:392,vx:0,vy:0,state:"ready"};
  G.dragging=false;this.newTargets();G.p.x=210;G.p.y=392},
 newTargets(){G.targets=[];
  for(let i=0;i<3;i++)G.targets.push({x:640+i*112,y:428-(i%2)*76,r:40,
    emoji:Math.random()<.6?currentGame.mech.foe:"🧱",hit:false});
  G.targets.push({x:700,y:300,r:34,emoji:itemEmoji(),hit:false,bonus:true})},
 update(dt){const b=G.bird;
  if(b.state==="fly"){b.vy+=1250*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=dt*4;
    G.targets.forEach(t=>{if(!t.hit&&Math.hypot(b.x-t.x,b.y-t.y)<t.r+26){
      t.hit=true;burst(t.x,t.y,"#fbbf24");
      if(t.bonus){addPoints(40,t.x,t.y-40);actionDone(1)}
      else{addPoints(50,t.x,t.y-46,"🎯 إصابة! +50");actionDone(1);showMsg("🎯 إصابة مباشرة!")}}});
    if(b.y>H-80||b.x>W+50){b.state="ready";b.x=G.anchor.x;b.y=G.anchor.y;b.vx=b.vy=0;b.rot=0;
      if(G.targets.every(t=>t.hit))this.newTargets();}}
  G.p.x=b.x;G.p.y=b.y;
 },
 drag(x,y){if(G.bird.state!=="ready")return;G.dragging=true;
  const dx=x-G.anchor.x,dy=y-G.anchor.y,d=Math.hypot(dx,dy),max=150;
  const s=d>max?max/d:1;G.bird.x=G.anchor.x+dx*s;G.bird.y=G.anchor.y+dy*s},
 release(x,y){if(G.bird.state!=="ready"||!G.dragging)return;G.dragging=false;
  const dx=G.anchor.x-G.bird.x,dy=G.anchor.y-G.bird.y;
  if(Math.hypot(dx,dy)<24){G.bird.x=G.anchor.x;G.bird.y=G.anchor.y;return}
  G.bird.vx=dx*6.4;G.bird.vy=dy*6.4;G.bird.state="fly";burst(G.bird.x,G.bird.y,"#fff")},
 draw(){drawBG(0);
  ctx.fillStyle="#7c4a21";ctx.fillRect(G.anchor.x-9,G.anchor.y,18,H-64-G.anchor.y);
  ctx.strokeStyle="#451a03";ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(G.anchor.x,G.anchor.y+6);ctx.lineTo(G.anchor.x-34,G.anchor.y-52);ctx.stroke();
  ctx.beginPath();ctx.moveTo(G.anchor.x,G.anchor.y+6);ctx.lineTo(G.anchor.x+34,G.anchor.y-52);ctx.stroke();
  if(G.dragging){ctx.strokeStyle="#dc2626";ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(G.anchor.x-34,G.anchor.y-52);ctx.lineTo(G.bird.x,G.bird.y);
    ctx.lineTo(G.anchor.x+34,G.anchor.y-52);ctx.stroke();
    ctx.strokeStyle="rgba(251,191,36,.8)";ctx.setLineDash([8,9]);ctx.lineWidth=3;
    ctx.beginPath();let x=G.bird.x,y=G.bird.y;
    let vx=(G.anchor.x-x)*6.4,vy=(G.anchor.y-y)*6.4;ctx.moveTo(x,y);
    for(let i=0;i<22;i++){vy+=1250*.05;x+=vx*.05;y+=vy*.05;ctx.lineTo(x,y)}
    ctx.stroke();ctx.setLineDash([])}
  G.targets.forEach(t=>{if(!t.hit){ctx.fillStyle="rgba(0,0,0,.3)";
    ctx.fillRect(t.x-42,t.y+34,84,10);drawEmoji(t.emoji,t.x,t.y,66)}});
  ctx.save();ctx.translate(G.bird.x,G.bird.y);ctx.rotate(G.bird.rot||0);
  ctx.font="58px 'Segoe UI Emoji',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(currentGame.mech.hero,0,0);ctx.restore();
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("اسحب الطائر للخلف ثم اتركه ليطير نحو الأهداف",W/2,52);
 }};
/* --- دفاع الحديقة --- */
MODES.garden={
 init(G){G.target=14;G.rows=[140,225,310,395];G.cols=[180,320,460,600];
  G.plants={};G.sun=3;G.sunT=0;G.p.x=120;G.p.y=270},
 update(dt){
  G.sunT+=dt;if(G.sunT>2.6){G.sunT=0;G.sun=Math.min(9,G.sun+1)}
  G.taps.forEach(t=>{
    const c=G.cols.findIndex(x=>Math.abs(t.x-x)<62);
    const r=G.rows.findIndex(y=>Math.abs(t.y-y)<42);
    if(c>=0&&r>=0){const k=r+"-"+c;
      if(!G.plants[k]&&G.sun>=2){G.sun-=2;G.plants[k]={r,c,fireT:rnd(.2,.7)};
        burst(G.cols[c],G.rows[r],"#fde68a");showMsg("🌻 زُرعت نبتة مدافعة!",1200)}
      else if(G.sun<2)showMsg("☀️ تحتاج شمسين للزراعة — انتظر قليلًا",1500)}});
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(1.5,2.4)/spd();
    const r=irnd(0,3);
    spawnEnt("foe",foeEmoji(),990,G.rows[r],-52*spd(),0,{r:34,size:58,hp:3,maxhp:3,row:r});}
  Object.values(G.plants).forEach(pl=>{pl.fireT-=dt;
    const foe=G.ents.find(e=>e.kind==="foe"&&e.row===pl.r&&e.x>G.cols[pl.c]);
    if(foe&&pl.fireT<=0){pl.fireT=.85;
      G.bullets.push({x:G.cols[pl.c]+34,y:G.rows[pl.r]-8,vx:520,vy:0,emoji:"🫛",size:28,r:14,friendly:true})}});
  stepEnts(dt);
  G.bullets.forEach(b=>b.x+=b.vx*dt);
  G.bullets=G.bullets.filter(b=>b.x<W+40&&!b.dead);
  G.bullets.forEach(b=>G.ents.forEach(e=>{if(!e.dead&&!b.dead&&
      Math.hypot(e.x-b.x,e.y-b.y)<e.r+14){b.dead=true;e.hp--;
      if(e.hp<=0){e.dead=true;addPoints(30,e.x,e.y);actionDone(1);G.sun=Math.min(9,G.sun+1);
        burst(e.x,e.y,"#86efac")}}}));
  G.ents.forEach(e=>{if(e.x<86){e.dead=true;hitPlayer(30,110,e.y);
    showMsg("⚠️ وصلت حشرة إلى البيت!")}});
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(22,101,52,.66)";ctx.fillRect(70,92,W-70,H-156);
  G.rows.forEach(y=>G.cols.forEach(x=>{
    ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=2;
    ctx.strokeRect(x-58,y-40,116,80)}));
  drawEmoji("🏠",52,270,84);
  Object.values(G.plants).forEach(pl=>drawEmoji("🌻",G.cols[pl.c],G.rows[pl.r],62));
  drawEnts();drawBullets();
  ctx.fillStyle="rgba(0,0,0,.5)";ctx.beginPath();ctx.roundRect(W-196,16,180,46,23);ctx.fill();
  ctx.fillStyle="#fde68a";ctx.font="900 26px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("☀️ الشمس: "+G.sun,W-106,40);
  ctx.fillStyle="#fff";ctx.font="800 20px 'Segoe UI',Tahoma";
  ctx.fillText("انقر خلية فارغة لزراعة نبتة (☀️×2)",330,40);
 }};
/* --- حبل وحلوى --- */
MODES.rope={
 init(G){G.target=5;G.anchor={x:W/2,y:56};G.len=250;G.ang=.95;G.angV=0;
  G.state="swing";G.candy={x:W/2,y:306,vx:0,vy:0};G.frogX=W/2;G.p.x=W/2;G.p.y=306},
 update(dt){const c=G.candy;
  G.frogX=W/2+Math.sin(G.t*.85)*230;
  if(G.state==="swing"){
    G.angV+=-(1400/G.len)*Math.sin(G.ang)*dt;G.ang+=G.angV*dt;
    c.x=G.anchor.x+Math.sin(G.ang)*G.len;c.y=G.anchor.y+Math.cos(G.ang)*G.len;
    c.vx=Math.cos(G.ang)*G.angV*G.len;c.vy=-Math.sin(G.ang)*G.angV*G.len;
    if(G.actionQueued||key(" ")){G.state="fall";showMsg("✂️ قُطع الحبل!",1100)}}
  else{c.vy+=1350*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;
    if(c.y>H-150){if(Math.abs(c.x-G.frogX)<76){addPoints(70,c.x,c.y-40,"🍬 لذيذ! +70");
        actionDone(1);burst(c.x,c.y,"#f9a8d4");showMsg("🐸 التقط الضفدع الحلوى!")}
      else{showMsg("😅 سقطت الحلوى بعيدًا عن الضفدع");addPoints(0,c.x,c.y-40,"أخطأت")}
      G.state="swing";G.ang=rnd(.75,1.05)*(Math.random()<.5?-1:1);G.angV=0;}}
  G.p.x=c.x;G.p.y=c.y;
 },
 draw(){drawBG(0);
  drawEmoji("🕷️",G.anchor.x,G.anchor.y,52);
  if(G.state==="swing"){ctx.strokeStyle="#f8fafc";ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(G.anchor.x,G.anchor.y+20);ctx.lineTo(G.candy.x,G.candy.y-24);ctx.stroke()}
  drawEmoji("🍬",G.candy.x,G.candy.y,62);
  ctx.fillStyle="rgba(2,132,199,.55)";ctx.fillRect(0,H-108,W,44);
  drawEmoji("🪷",G.frogX,H-96,74);drawEmoji("🐸",G.frogX,H-128,84);
  ctx.strokeStyle="#fbbf24";ctx.lineWidth=3;ctx.setLineDash([8,8]);
  ctx.beginPath();ctx.ellipse(G.frogX,H-150,76,20,0,0,7);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر لقطع الحبل حين تكون الحلوى فوق الضفدع",W/2,52);
 }};
/* --- تقطيع الفاكهة --- */
MODES.slice={
 init(G){G.target=18;G.trail=[];G.p.x=W/2;G.p.y=H/2},
 update(dt){
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.55,1.05)/spd();
    const bomb=Math.random()<.18;
    spawnEnt(bomb?"bomb":"fruit",bomb?"💣":pick(["🍉","🍎","🍊","🍋","🍓","🥝","🍍"]),
      rnd(120,W-120),H+40,rnd(-130,130),rnd(-980,-800),
      {r:38,size:66,grav:1250,spin:rnd(-2.4,2.4)});}
  stepEnts(dt);
  if(G.pointer.down){G.trail.push({x:G.pointer.x,y:G.pointer.y,t:0});
    G.ents.forEach(e=>{if(!e.dead&&Math.hypot(e.x-G.pointer.x,e.y-G.pointer.y)<e.r+18){
      e.dead=true;
      if(e.kind==="bomb"){hitPlayer(35,e.x,e.y);showMsg("💣 قنبلة! احذر")}
      else{addPoints(20,e.x,e.y);actionDone(1);
        burst(e.x,e.y,"#fda4af");burst(e.x,e.y,"#86efac")}}});}
  G.trail=G.trail.filter(p=>(p.t+=dt)<.22);
  G.p.x=G.pointer.x;G.p.y=G.pointer.y;
 },
 draw(){drawBG(0);drawEnts();
  if(G.trail.length>1){ctx.strokeStyle="#e0f2fe";ctx.lineWidth=7;ctx.lineCap="round";
    ctx.shadowColor="#38bdf8";ctx.shadowBlur=14;ctx.beginPath();
    ctx.moveTo(G.trail[0].x,G.trail[0].y);
    G.trail.forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke();ctx.shadowBlur=0}
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("اسحب بسيفك فوق الفاكهة 🍉 وتفادَ القنابل 💣",W/2,52);
 }};
/* --- توصيل المسارات --- */
MODES.connect={
 init(G){G.target=4;G.n=5;G.cell=82;G.ox=W/2-G.cell*2.5;G.oy=104;this.newBoard();G.p.x=W/2;G.p.y=270},
 newBoard(){const cols=["#ef4444","#3b82f6","#22c55e","#f59e0b"];
  const spots=[[0,0],[4,4],[4,0],[0,4],[0,2],[4,2],[2,0],[2,4]];
  G.pairs=cols.map((c,i)=>({color:c,a:spots[i*2],b:spots[i*2+1],path:[],done:false}));
  G.active=-1},
 cellAt(x,y){const c=Math.floor((x-G.ox)/G.cell),r=Math.floor((y-G.oy)/G.cell);
  return(c>=0&&c<G.n&&r>=0&&r<G.n)?[c,r]:null},
 update(dt){
  G.taps.forEach(t=>{const cell=this.cellAt(t.x,t.y);if(!cell)return;
    const[c,r]=cell;
    const startIdx=G.pairs.findIndex(p=>!p.done&&
      ((p.a[0]===c&&p.a[1]===r)||(p.b[0]===c&&p.b[1]===r)));
    if(startIdx>=0){G.active=startIdx;G.pairs[startIdx].path=[[c,r]];return}
    if(G.active<0)return;
    const pair=G.pairs[G.active],path=pair.path,last=path[path.length-1];
    if(!last)return;
    if(Math.abs(c-last[0])+Math.abs(r-last[1])!==1)return;
    const occupied=G.pairs.some((p,i)=>i!==G.active&&p.path.some(s=>s[0]===c&&s[1]===r));
    const isOtherEnd=G.pairs.some((p,i)=>i!==G.active&&
      ((p.a[0]===c&&p.a[1]===r)||(p.b[0]===c&&p.b[1]===r)));
    if(occupied||isOtherEnd){showMsg("⚠️ المسار مشغول، جرّب طريقًا آخر",1300);return}
    const back=path.findIndex(s=>s[0]===c&&s[1]===r);
    if(back>=0)path.length=back+1;else path.push([c,r]);
    const end=(pair.a[0]===path[0][0]&&pair.a[1]===path[0][1])?pair.b:pair.a;
    if(c===end[0]&&r===end[1]){pair.done=true;G.active=-1;
      addPoints(40,t.x,t.y-40,"🧩 وُصّل! +40");actionDone(1);
      burst(t.x,t.y,pair.color);
      if(G.pairs.every(p=>p.done)){showMsg("🎉 أكملت كل المسارات! لوحة جديدة");
        setTimeout(()=>{if(G&&G.mode==="connect")this.newBoard()},700)}}});
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(8,12,34,.78)";
  ctx.beginPath();ctx.roundRect(G.ox-18,G.oy-18,G.cell*G.n+36,G.cell*G.n+36,20);ctx.fill();
  for(let r=0;r<G.n;r++)for(let c=0;c<G.n;c++){
    ctx.strokeStyle="rgba(255,255,255,.22)";ctx.lineWidth=2;
    ctx.strokeRect(G.ox+c*G.cell,G.oy+r*G.cell,G.cell,G.cell)}
  G.pairs.forEach((p,i)=>{
    if(p.path.length>1){ctx.strokeStyle=p.color;ctx.lineWidth=26;ctx.lineCap="round";
      ctx.lineJoin="round";ctx.globalAlpha=.82;ctx.beginPath();
      p.path.forEach(([c,r],j)=>{const x=G.ox+c*G.cell+G.cell/2,y=G.oy+r*G.cell+G.cell/2;
        j?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.globalAlpha=1}
    [p.a,p.b].forEach(([c,r])=>{const x=G.ox+c*G.cell+G.cell/2,y=G.oy+r*G.cell+G.cell/2;
      ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,27,0,7);ctx.fill();
      ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.stroke();
      if(p.done)drawEmoji("✔",x,y,30)});});
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر نقطة ملونة ثم الخلايا المجاورة حتى تصل لتوأمها",W/2,58);
 }};

/* --- بطاقات الذاكرة --- */
MODES.memory={
 init(G){G.target=6;G.cols=4;G.rows=3;G.cw=128;G.ch=118;
  G.ox=W/2-G.cw*2;G.oy=92;this.newBoard();G.p.x=W/2;G.p.y=270},
 newBoard(){const icons=shuffle(["🍎","🚀","🐠","🌻","⚽","🎸","🦋","🍓","🚗","🌙","🐢","🍦"]).slice(0,6);
  G.cards=shuffle(icons.concat(icons)).map(e=>({emoji:e,open:false,done:false}));
  G.first=-1;G.lockT=0;G.pending=null},
 update(dt){
  if(G.lockT>0){G.lockT-=dt;
    if(G.lockT<=0&&G.pending){G.pending.forEach(i=>G.cards[i].open=false);G.pending=null}}
  G.taps.forEach(t=>{if(G.lockT>0)return;
    const c=Math.floor((t.x-G.ox)/G.cw),r=Math.floor((t.y-G.oy)/G.ch);
    if(c<0||c>=G.cols||r<0||r>=G.rows)return;
    const i=r*G.cols+c,card=G.cards[i];
    if(card.open||card.done)return;
    card.open=true;burst(t.x,t.y,"#93c5fd");
    if(G.first<0){G.first=i;return}
    const a=G.cards[G.first];
    if(a.emoji===card.emoji){a.done=card.done=true;G.first=-1;
      addPoints(40,t.x,t.y-50,"🃏 زوج! +40");actionDone(1);burst(t.x,t.y,"#34d399");
      if(G.cards.every(x=>x.done)){showMsg("🎉 وجدت كل الأزواج! لوحة جديدة");
        setTimeout(()=>{if(G&&G.mode==="memory")this.newBoard()},800)}}
    else{G.pending=[G.first,i];G.first=-1;G.lockT=.85;showMsg("🙈 ليسا زوجًا، تذكّر مكانيهما",1200)}});
 },
 draw(){drawBG(0);
  G.cards.forEach((card,i)=>{
    const c=i%G.cols,r=Math.floor(i/G.cols);
    const x=G.ox+c*G.cw+8,y=G.oy+r*G.ch+8,w=G.cw-16,h=G.ch-16;
    ctx.fillStyle=card.done?"rgba(52,211,153,.4)":card.open?"rgba(255,255,255,.94)":"#312e81";
    ctx.strokeStyle=card.done?"#34d399":"rgba(255,255,255,.5)";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.fill();ctx.stroke();
    drawEmoji(card.open||card.done?card.emoji:"⚡",x+w/2,y+h/2,56);});
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("اقلب بطاقتين وطابِق الأزواج المتشابهة",W/2,58);
 }};
/* --- المتاهة --- */
MODES.maze={
 init(G){G.target=3;G.cols=15;G.rows=9;G.cell=52;
  G.ox=W/2-G.cols*G.cell/2;G.oy=66;this.newMaze();G.moveCool=0},
 newMaze(){const C=G.cols,R=G.rows;
  G.walls=Array.from({length:R},()=>Array.from({length:C},()=>({n:1,s:1,e:1,w:1,v:0})));
  const stack=[[0,0]];G.walls[0][0].v=1;
  while(stack.length){const[c,r]=stack[stack.length-1];
    const nb=[[c,r-1,"n","s"],[c,r+1,"s","n"],[c+1,r,"e","w"],[c-1,r,"w","e"]]
      .filter(([x,y])=>x>=0&&x<C&&y>=0&&y<R&&!G.walls[y][x].v);
    if(!nb.length){stack.pop();continue}
    const[x,y,d,od]=pick(nb);
    G.walls[r][c][d]=0;G.walls[y][x][od]=0;G.walls[y][x].v=1;stack.push([x,y]);}
  G.pc=0;G.pr=0;G.stars=new Set();
  while(G.stars.size<5)G.stars.add(irnd(1,C-1)+","+irnd(0,R-1));
  G.p.x=G.ox+G.cell/2;G.p.y=G.oy+G.cell/2},
 tryMove(dc,dr){const cell=G.walls[G.pr][G.pc];
  if(dc===1&&cell.e||dc===-1&&cell.w||dr===1&&cell.s||dr===-1&&cell.n)return;
  G.pc+=dc;G.pr+=dr;
  const k=G.pc+","+G.pr;
  if(G.stars.has(k)){G.stars.delete(k);collect(G.ox+G.pc*G.cell+G.cell/2,G.oy+G.pr*G.cell+G.cell/2,25)}
  if(G.pc===G.cols-1&&G.pr===G.rows-1){
    addPoints(80,W/2,120,"🧀 وصلت! +80");actionDone(1);
    showMsg("🐭 وجد الفأر الجبن! متاهة جديدة");
    setTimeout(()=>{if(G&&G.mode==="maze")this.newMaze()},650)}},
 update(dt){G.moveCool-=dt;const mv=moveAxis();
  if(G.moveCool<=0&&(mv.x||mv.y)){this.tryMove(mv.x?Math.sign(mv.x):0,mv.x?0:Math.sign(mv.y));
    G.moveCool=.17}
  G.taps.forEach(t=>{
    const c=Math.floor((t.x-G.ox)/G.cell),r=Math.floor((t.y-G.oy)/G.cell);
    const dc=c-G.pc,dr=r-G.pr;
    if(Math.abs(dc)+Math.abs(dr)===1)this.tryMove(dc,dr)});
  const tx=G.ox+G.pc*G.cell+G.cell/2,ty=G.oy+G.pr*G.cell+G.cell/2;
  G.p.x+=(tx-G.p.x)*Math.min(1,dt*12);G.p.y+=(ty-G.p.y)*Math.min(1,dt*12);
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(8,12,34,.82)";
  ctx.fillRect(G.ox-10,G.oy-10,G.cols*G.cell+20,G.rows*G.cell+20);
  ctx.fillStyle="rgba(255,255,255,.07)";
  ctx.fillRect(G.ox,G.oy,G.cols*G.cell,G.rows*G.cell);
  G.stars.forEach(k=>{const[c,r]=k.split(",").map(Number);
    drawEmoji("⭐",G.ox+c*G.cell+G.cell/2,G.oy+r*G.cell+G.cell/2,30)});
  drawEmoji("🧀",G.ox+(G.cols-.5)*G.cell,G.oy+(G.rows-.5)*G.cell,42);
  ctx.strokeStyle=currentGame.world.accent;ctx.lineWidth=5;ctx.lineCap="round";
  for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cell=G.walls[r][c];
    const x=G.ox+c*G.cell,y=G.oy+r*G.cell,s=G.cell;
    ctx.beginPath();
    if(cell.n){ctx.moveTo(x,y);ctx.lineTo(x+s,y)}
    if(cell.s){ctx.moveTo(x,y+s);ctx.lineTo(x+s,y+s)}
    if(cell.w){ctx.moveTo(x,y);ctx.lineTo(x,y+s)}
    if(cell.e){ctx.moveTo(x+s,y);ctx.lineTo(x+s,y+s)}
    ctx.stroke()}
  drawPlayer(44);
 }};
/* --- فرقعة البالونات --- */
MODES.pop={
 init(G){G.target=18;G.p.x=W/2;G.p.y=H/2},
 update(dt){
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.5,.95)/spd();
    const bee=Math.random()<.16,gold=!bee&&Math.random()<.14;
    spawnEnt(bee?"bee":gold?"gold":"balloon",
      bee?"🐝":gold?"🌟":pick(["🎈","🎈","🪅","🎊"]),
      rnd(70,W-70),H+50,rnd(-36,36),rnd(-215,-150),
      {r:38,size:66,wob:rnd(0,6)});}
  G.ents.forEach(e=>e.x+=Math.sin(G.t*2.4+e.wob)*46*dt);
  stepEnts(dt);
  G.taps.forEach(t=>G.ents.forEach(e=>{if(!e.dead&&
      Math.hypot(e.x-t.x,e.y-t.y)<e.r+22){e.dead=true;
      if(e.kind==="bee"){hitPlayer(30,e.x,e.y);showMsg("🐝 لسعة نحلة!")}
      else if(e.kind==="gold"){addPoints(50,e.x,e.y,"🌟 +50");actionDone(1);burst(e.x,e.y,"#fde68a")}
      else{addPoints(15,e.x,e.y);actionDone(1);burst(e.x,e.y,"#f9a8d4")}}}));
 },
 draw(){drawBG(0);drawEnts();
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر البالونات لفرقعتها 🎈 وتفادَ النحل 🐝",W/2,52);
 }};
/* --- صائد النجوم --- */
MODES.catch={
 init(G){G.target=16;G.p.x=W/2;G.p.y=452},
 update(dt){const p=G.p;
  p.x=clamp(p.x+moveAxis().x*520*spd()*dt,64,W-64);
  if(G.pointer.down)p.x+=(G.pointer.x-p.x)*Math.min(1,dt*10);
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=rnd(.55,1)/spd();
    const foe=Math.random()<.24;
    spawnEnt(foe?"foe":"item",foe?"☄️":itemEmoji(),rnd(60,W-60),-40,
      rnd(-40,40),rnd(240,360)*spd(),{r:32,size:54,spin:foe?2:0});}
  stepEnts(dt);
  G.ents.forEach(e=>{if(Math.abs(e.x-p.x)<62&&Math.abs(e.y-p.y)<48&&!e.dead){
    e.dead=true;
    if(e.kind==="item")collect(e.x,e.y-30,20);
    else hitPlayer(30,e.x,e.y)}});
 },
 draw(){drawBG(0);drawEnts();drawPlayer(78)}};
/* --- برج التوازن --- */
MODES.stack={
 init(G){G.target=8;G.blocks=[{x:W/2-150,w:300}];G.level=0;
  G.cur={x:120,w:300,dir:1};G.baseY=H-84;G.bh=42;G.p.x=W/2;G.p.y=120},
 update(dt){const c=G.cur;
  c.x+=c.dir*(215+G.level*16)*spd()*dt;
  if(c.x<20){c.x=20;c.dir=1}if(c.x+c.w>W-20){c.x=W-20-c.w;c.dir=-1}
  if(G.actionQueued||key(" ")){
    const top=G.blocks[G.blocks.length-1];
    const left=Math.max(c.x,top.x),right=Math.min(c.x+c.w,top.x+top.w);
    const overlap=right-left;
    if(overlap<=8){showMsg("💥 سقطت الكتلة! ابدأ برجًا جديدًا");
      hitPlayer(15,W/2,140);G.blocks=[{x:W/2-150,w:300}];G.level=0;
      G.cur={x:120,w:300,dir:1};}
    else{const perfect=Math.abs(c.x-top.x)<14;
      G.blocks.push({x:left,w:overlap});G.level++;
      addPoints(perfect?60:35,left+overlap/2,G.baseY-G.level*G.bh-30,
        perfect?"🎯 مثالي! +60":"+35");
      actionDone(1);burst(left+overlap/2,G.baseY-G.level*G.bh,"#fbbf24");
      if(G.level>=9){showMsg("🏗️ برج شاهق! أحسنت، برج جديد");
        G.blocks=[{x:W/2-150,w:300}];G.level=0}
      G.cur={x:Math.random()<.5?30:W-30-overlap,w:overlap,dir:Math.random()<.5?1:-1};}}
  G.p.x=c.x+c.w/2;G.p.y=G.baseY-(G.level+1)*G.bh;
 },
 draw(){drawBG(0);
  const cols=["#f59e0b","#ec4899","#06b6d4","#22c55e","#a855f7","#ef4444","#3b82f6"];
  G.blocks.forEach((b,i)=>{ctx.fillStyle=cols[i%cols.length];
    ctx.strokeStyle="rgba(0,0,0,.35)";ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(b.x,G.baseY-(i+1)*G.bh,b.w,G.bh-4,8);ctx.fill();ctx.stroke();
    drawEmoji("🧱",b.x+b.w/2,G.baseY-(i+1)*G.bh+G.bh/2-2,30,.85)});
  const c=G.cur,y=G.baseY-(G.level+1)*G.bh;
  ctx.strokeStyle="rgba(255,255,255,.6)";ctx.setLineDash([6,8]);ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(c.x,y+G.bh);ctx.lineTo(c.x,G.baseY);ctx.stroke();
  ctx.beginPath();ctx.moveTo(c.x+c.w,y+G.bh);ctx.lineTo(c.x+c.w,G.baseY);ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle=cols[(G.level+1)%cols.length];
  ctx.beginPath();ctx.roundRect(c.x,y,c.w,G.bh-4,8);ctx.fill();
  drawEmoji("🏗️",c.x+c.w/2,y-34,44);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر لإسقاط الكتلة فوق البرج بدقة — الطوابق: "+G.level,W/2,52);
 }};
/* --- صيد السمك --- */
MODES.fishing={
 init(G){G.target=8;G.hook={x:W/2,y:150,state:"swing",fish:null};
  G.ang=.7;G.angV=0;G.fish=[];G.p.x=W/2;G.p.y=150;
  for(let i=0;i<7;i++)G.fish.push(this.makeFish())},
 makeFish(){const crab=Math.random()<.18;
  return{x:rnd(80,W-80),y:rnd(300,455),vx:rnd(60,150)*(Math.random()<.5?-1:1),
    emoji:crab?"🦀":pick(["🐟","🐠","🐡","🦐"]),crab,r:34}},
 update(dt){const h=G.hook;
  G.fish.forEach(f=>{if(h.fish!==f){f.x+=f.vx*dt;
    if(f.x<50||f.x>W-50)f.vx*=-1}});
  if(h.state==="swing"){
    G.angV+=-(900/240)*Math.sin(G.ang)*dt;G.ang+=G.angV*dt;
    h.x=W/2+Math.sin(G.ang)*240;h.y=128+Math.cos(G.ang)*120;
    if(G.actionQueued||key(" "))h.state="drop";}
  else if(h.state==="drop"){h.y+=430*dt;
    const f=G.fish.find(f=>Math.hypot(f.x-h.x,f.y-h.y)<48);
    if(f){h.fish=f;h.state="reel";showMsg(f.crab?"🦀 سلطعون!":"🎣 أمسكت سمكة!")}
    else if(h.y>H-92)h.state="reel";}
  else{h.y-=470*dt;h.x+=(W/2-h.x)*Math.min(1,dt*3);
    if(h.fish){h.fish.x=h.x;h.fish.y=h.y+26}
    if(h.y<=150){if(h.fish){const f=h.fish;
        if(f.crab)hitPlayer(25,h.x,190);
        else{addPoints(45,h.x,190,"🐟 +45");actionDone(1);burst(h.x,190,"#7dd3fc")}
        G.fish=G.fish.filter(x=>x!==f);G.fish.push(this.makeFish());h.fish=null}
      h.state="swing";G.ang=rnd(.55,.85)*(Math.random()<.5?-1:1);G.angV=0;}}
  G.p.x=h.x;G.p.y=h.y;
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(3,105,161,.72)";ctx.fillRect(0,238,W,H-238);
  ctx.strokeStyle="rgba(186,230,253,.8)";ctx.lineWidth=3;
  ctx.beginPath();for(let x=0;x<=W;x+=24)
    ctx.lineTo(x,238+Math.sin(G.t*2.4+x/90)*6);ctx.stroke();
  G.fish.forEach(f=>{ctx.save();ctx.translate(f.x,f.y);
    if(f.vx<0)ctx.scale(-1,1);
    ctx.font="52px 'Segoe UI Emoji',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(f.emoji,0,0);ctx.restore()});
  drawEmoji("⛵",W/2,196,92);drawEmoji("🧍",W/2,140,58);
  ctx.strokeStyle="#f8fafc";ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(W/2+18,128);ctx.lineTo(G.hook.x,G.hook.y);ctx.stroke();
  drawEmoji("🪝",G.hook.x,G.hook.y+8,38);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر لإنزال الصنارة فوق السمكة وتفادَ السلطعون 🦀",W/2,52);
 }};
/* --- هبوط الصاروخ --- */
MODES.lander={
 init(G){G.target=4;G.p.x=rnd(180,420);G.p.y=110;G.p.vx=rnd(-40,40);G.p.vy=0;
  G.padX=rnd(560,820);G.thrust=false},
 update(dt){const p=G.p;
  G.thrust=key(" ","arrowup","w")||G.pointer.down;
  p.vy+=330*dt;
  if(G.thrust){p.vy-=760*dt;burst(p.x+rnd(-8,8),p.y+44,"#fb923c")}
  p.vx+=moveAxis().x*300*dt;p.vx*=.995;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot=clamp(p.vx/900,-.4,.4);
  if(p.x<46){p.x=46;p.vx*=-.4}if(p.x>W-46){p.x=W-46;p.vx*=-.4}
  if(p.y<52){p.y=52;p.vy=Math.max(p.vy,0)}
  const groundY=H-96;
  if(p.y>=groundY){const onPad=Math.abs(p.x-G.padX)<74;
    const gentle=Math.abs(p.vy)<128&&Math.abs(p.vx)<110;
    if(onPad&&gentle){addPoints(90,p.x,groundY-70,"🚀 هبوط ناجح! +90");
      actionDone(1);burst(p.x,groundY,"#34d399");showMsg("🚀 هبوط مثالي على المنصة!")}
    else{hitPlayer(30,p.x,groundY-60);
      showMsg(onPad?"💥 هبوط عنيف! خفف السرعة قبل اللمس":"💥 هبطت خارج المنصة")}
    p.x=rnd(160,420);p.y=104;p.vx=rnd(-40,40);p.vy=0;G.padX=rnd(540,830);}
 },
 draw(){drawBG(0);
  ctx.fillStyle="rgba(30,41,59,.92)";ctx.fillRect(0,H-64,W,64);
  ctx.fillStyle="#334155";
  for(let i=0;i<9;i++){ctx.beginPath();
    ctx.ellipse(70+i*108,H-34,44,13,0,0,7);ctx.fill()}
  ctx.fillStyle="#22c55e";ctx.fillRect(G.padX-74,H-76,148,12);
  ctx.fillStyle="#14532d";ctx.fillRect(G.padX-74,H-64,148,8);
  drawEmoji("🎯",G.padX,H-104,40);
  ctx.strokeStyle="rgba(52,211,153,.65)";ctx.setLineDash([7,9]);ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(G.padX-74,H-76);ctx.lineTo(G.padX-74,120);ctx.stroke();
  ctx.beginPath();ctx.moveTo(G.padX+74,H-76);ctx.lineTo(G.padX+74,120);ctx.stroke();
  ctx.setLineDash([]);
  if(G.thrust)drawEmoji("🔥",G.p.x,G.p.y+52,52);
  drawPlayer(76);
  ctx.fillStyle="#fff";ctx.font="800 21px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("اضغط مطولًا للدفع واهبط ببطء على المنصة الخضراء — السرعة العمودية: "+
    Math.round(Math.abs(G.p.vy)),W/2,46);
 }};
/* --- حفر الكنز --- */
MODES.dig={
 init(G){G.target=8;G.cols=6;G.rows=4;G.cw=118;G.ch=96;
  G.ox=W/2-G.cols*G.cw/2;G.oy=96;this.newBoard();G.p.x=W/2;G.p.y=270},
 newBoard(){G.cells=[];
  const kinds=shuffle(["💎","💎","💎","🪙","🪙","🪙","🪙","🦂","🦂",
    ...Array(15).fill("🪨")]);
  for(let i=0;i<G.cols*G.rows;i++)G.cells.push({kind:kinds[i],open:false});
  G.gemsLeft=3},
 update(dt){
  G.taps.forEach(t=>{
    const c=Math.floor((t.x-G.ox)/G.cw),r=Math.floor((t.y-G.oy)/G.ch);
    if(c<0||c>=G.cols||r<0||r>=G.rows)return;
    const cell=G.cells[r*G.cols+c];if(cell.open)return;
    cell.open=true;const x=G.ox+c*G.cw+G.cw/2,y=G.oy+r*G.ch+G.ch/2;
    if(cell.kind==="💎"){addPoints(60,x,y-44,"💎 جوهرة! +60");actionDone(1);
      burst(x,y,"#67e8f9");G.gemsLeft--;
      if(G.gemsLeft<=0){showMsg("🎉 وجدت كل الجواهر! أرض جديدة");
        setTimeout(()=>{if(G&&G.mode==="dig")this.newBoard()},800)}}
    else if(cell.kind==="🪙"){addPoints(25,x,y-44,"🪙 +25");actionDone(1);burst(x,y,"#fde68a")}
    else if(cell.kind==="🦂"){hitPlayer(30,x,y);showMsg("🦂 عقرب تحت التراب!")}
    else burst(x,y,"#a8a29e");});
 },
 draw(){drawBG(0);
  G.cells.forEach((cell,i)=>{
    const c=i%G.cols,r=Math.floor(i/G.cols);
    const x=G.ox+c*G.cw+6,y=G.oy+r*G.ch+6,w=G.cw-12,h=G.ch-12;
    ctx.fillStyle=cell.open?"#451a03":"#92400e";
    ctx.strokeStyle=cell.open?"#78350f":"#f59e0b";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(x,y,w,h,14);ctx.fill();ctx.stroke();
    drawEmoji(cell.open?cell.kind:"⛏️",x+w/2,y+h/2,cell.open?52:38,cell.open?1:.75);});
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("احفر المربعات وابحث عن الجواهر 💎 والعملات 🪙 وتفادَ العقارب 🦂",W/2,58);
 }};
/* --- غوص بهلواني --- */
MODES.dive={
 init(G){G.target=5;G.state="ready";G.p.x=196;G.p.y=150;G.p.vx=0;G.p.vy=0;
  G.p.rot=0;G.flips=0;G.spinning=false},
 update(dt){const p=G.p;
  if(G.state==="ready"){
    if(G.actionQueued||key(" ")){G.state="fly";p.vx=300;p.vy=-430;G.flips=0;
      showMsg("🤸 انطلق! اضغط مطولًا للدوران",1500)}}
  else if(G.state==="fly"){
    G.spinning=key(" ")||G.pointer.down;
    if(G.spinning){const before=Math.floor(Math.abs(p.rot)/(Math.PI*2));
      p.rot+=7.4*dt;
      const after=Math.floor(Math.abs(p.rot)/(Math.PI*2));
      if(after>before){G.flips++;addPoints(25,p.x,p.y-56,"🤸 شقلبة! +25")}}
    else p.rot+=(Math.round(p.rot/(Math.PI*2))*Math.PI*2-p.rot)*Math.min(1,dt*5);
    p.vy+=1180*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.y>H-128){const norm=((p.rot%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
      const upright=Math.min(norm,Math.PI*2-norm);
      burst(p.x,H-116,"#7dd3fc");burst(p.x,H-116,"#fff");
      if(upright<.55){const pts=50+G.flips*20;
        addPoints(pts,p.x,H-190,"🏊 غوص مثالي! +"+pts);actionDone(1);
        showMsg("🏊 دخول مثالي إلى الماء! شقلبات: "+G.flips)}
      else{hitPlayer(15,p.x,H-190);showMsg("💦 رشقة كبيرة! استقم قبل لمس الماء")}
      G.state="ready";p.x=196;p.y=150;p.vx=p.vy=0;p.rot=0;}}
 },
 draw(){drawBG(0);
  ctx.fillStyle="#475569";ctx.fillRect(120,168,26,H-232);
  ctx.fillStyle="#f59e0b";ctx.fillRect(96,158,190,14);
  drawEmoji("🏊",150,120,54);
  ctx.fillStyle="rgba(2,132,199,.78)";ctx.fillRect(330,H-118,W-330,54);
  ctx.strokeStyle="rgba(186,230,253,.9)";ctx.lineWidth=3;
  ctx.beginPath();for(let x=330;x<=W;x+=24)
    ctx.lineTo(x,H-118+Math.sin(G.t*3+x/80)*5);ctx.stroke();
  drawEmoji("🛟",760,H-104,52);drawEmoji("🐠",560,H-92,40);
  drawPlayer(72);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText(G.state==="ready"?"انقر للقفز من اللوح":"اضغط مطولًا للدوران واترك للاستقامة قبل الماء",W/2,52);
 }};

/* ---------- بوابات الأسئلة ---------- */
let qTimerInt=null,pendingEffect=null,currentQ=null;
function openQuestion(){
  if(!S||S.finished||S.gates>=6)return;
  paused=true;currentQ=nextQuestion();if(!currentQ)return;
  const cls=S.mode==="class";
  $("#qTeam").style.display=cls?"block":"none";
  if(cls)$("#qTeam").textContent=(S.turn?"🔴":"🔵")+" دور "+S.teams[S.turn]+
    " في الإجابة — النقاط: "+S.teamScores[0]+" × "+S.teamScores[1];
  $("#qGateLabel").textContent="❓ بوابة السؤال "+(S.gates+1)+" من 6"+
    " · المستوى "+currentQ.level+" · 🎯 "+(currentQ.skill||"")+
    (currentQ._retry?" · 🔁 سؤال تثبيت للمهارة التي تعثرت فيها":"")+
    " · الصحيحة +150 ⚡ والخاطئة −75 ❄️";
  if(typeof guideSay==="function")guideSay("q",currentQ._retry?
    "هذا سؤال تثبيت لمهارة «"+currentQ.skill+"» بصيغة جديدة — أرني أنك أتقنتها!":
    "ركّز يا بطل في مهارة «"+(currentQ.skill||"")+"»، فكّر قبل أن تختار!");
  $("#qQuestion").textContent=currentQ.q;
  const L=["أ","ب","ج","د"];
  $("#qChoices").innerHTML=currentQ.choices.map((c,i)=>
    `<button class="choice" data-i="${i}"><span class="ltr">${L[i]}</span>${esc(c)}</button>`).join("");
  $$("#qChoices .choice").forEach(b=>b.onclick=()=>answerQuestion(+b.dataset.i));
  $("#qFeedback").className="";$("#qFeedback").style.display="none";
  $("#qNext").style.display="none";
  $("#qModal").classList.add("on");
  clearInterval(qTimerInt);
  if(cls){let left=20;$("#qTimerWrap").style.display="block";
    $("#qTimerBar").style.width="100%";
    qTimerInt=setInterval(()=>{left-=.1;
      $("#qTimerBar").style.width=clamp(left/20*100,0,100)+"%";
      if(left<=0){clearInterval(qTimerInt);answerQuestion(null)}},100);}
  else $("#qTimerWrap").style.display="none";
  if(typeof settings!=="undefined"&&settings.tts&&typeof readQuestionAloud==="function")
    setTimeout(readQuestionAloud,350);
}
function answerQuestion(idx){
  if(!currentQ)return;
  clearInterval(qTimerInt);
  const q=currentQ,timeout=idx===null,ok=!timeout&&idx===q.answer;
  const L=["أ","ب","ج","د"];
  $$("#qChoices .choice").forEach(b=>{b.disabled=true;const i=+b.dataset.i;
    if(i===q.answer)b.classList.add("right");
    if(i===idx&&!ok)b.classList.add("wrong")});
  S.gateResults[S.gates]=ok;
  let streakBonus=0;
  if(ok){S.correct++;if(S.mode==="class")S.teamCorrect[S.turn]++;
    S.streakCount=(S.streakCount||0)+1;S.bestStreak=Math.max(S.bestStreak||0,S.streakCount);
    streakBonus=S.streakCount>=3?75:S.streakCount===2?50:0;
    addPoints(150+streakBonus);pendingEffect="boost";
    if(streakBonus&&typeof confettiBurst==="function")confettiBurst();}
  else{S.wrong++;S.streakCount=0;if(!timeout)addPoints(-75);pendingEffect="stun";}
  const adaptNote=recordAnswer(q,idx,ok,timeout);
  if(typeof sfx==="function")sfx(ok?"correct":"wrong");
  if(ok&&typeof buzz==="function")buzz(60);
  if(typeof guideSay==="function")guideSay("q",ok?
    (q._retry?"أحسنت! أتقنت مهارة «"+q.skill+"» الآن 🎉":"رائع! إجابة صحيحة، واصل التقدم ⚡"):
    "لا بأس يا بطل، الخطأ خطوة للتعلم. اقرأ الشرح وسأعيد لك المهارة بصيغة أخرى.");
  const fb=$("#qFeedback");
  fb.className=ok?"good":"bad";fb.style.display="block";
  fb.innerHTML=(ok?"🎉 <b>إجابة صحيحة! +"+(150+streakBonus)+" نقطة</b>"+(streakBonus?" 🔥 مكافأة سلسلة "+S.streakCount+" إجابات صحيحة متتالية (+"+streakBonus+")":"")+" ودفعة قوة ⚡ داخل اللعبة."
    :timeout?"⏰ <b>انتهى الوقت!</b> الإجابة الصحيحة: <b>"+L[q.answer]+") "+esc(q.choices[q.answer])+"</b> — ينتقل الدور وتباطؤ قصير ❄️."
    :"❌ <b>إجابة خاطئة −75 نقطة</b> وتباطؤ ❄️. الصحيحة: <b>"+L[q.answer]+") "+esc(q.choices[q.answer])+"</b>.")+
    (q.explain?"<br>💡 <b>لماذا؟</b> "+esc(q.explain):"")+
    (!ok?"<br>🧭 <b>سبب الخطأ الشائع:</b> "+esc(q.mistake||
      ("الخلط بين «"+(idx!==null&&q.choices[idx]?q.choices[idx]:"الاختيار الخاطئ")+"» والصواب في مهارة «"+(q.skill||"")+"»؛ قارن بينهما ولاحظ الفرق قبل الاختيار.")):"")+
    (adaptNote?"<br>🧠 "+esc(adaptNote):"");
  S.gates++;currentQ=null;
  $("#qNext").textContent=S.gates>=6?"🏁 إلى خط النهاية":"متابعة اللعب ▶";
  $("#qNext").style.display="";$("#qNext").focus();
  updateHUD();
}
$("#qNext").onclick=()=>{
  $("#qModal").classList.remove("on");
  if(!S)return;
  paused=false;pausedByUser=false;$("#pauseBtn").textContent="⏸ إيقاف";
  S.lastGateEnd=S.playTime;
  if(pendingEffect==="boost"&&G){G.boostT=5;showMsg("⚡ دفعة قوة! سرعة وقوة مضاعفة")}
  if(pendingEffect==="stun"&&G){G.stunT=2.6;showMsg("❄️ تباطؤ مؤقت… ركّز في السؤال القادم")}
  pendingEffect=null;
  if(S.gates>=6&&S.finalStart===null){S.finalStart=S.playTime;
    showMsg("🏁 السبرنت الأخير نحو خط النهاية!")}
  else if(S.mode==="class"){S.turn=1-S.turn;
    showMsg((S.turn?"🔴":"🔵")+" دور "+S.teams[S.turn]+" الآن في اللعب والإجابة")}
  updateHUD();
};
/* ---------- إنهاء الجولة وبطاقة النتيجة ---------- */
let lastCardURL="",lastCardName="barq-score.png";
function drawCard(name,score,correct,wrong,percent){
  const c=document.createElement("canvas");c.width=1200;c.height=675;
  const x=c.getContext("2d"),w=currentGame.world;
  const gr=x.createLinearGradient(0,0,1200,675);
  gr.addColorStop(0,w.sky1);gr.addColorStop(1,w.sky2);
  x.fillStyle=gr;x.fillRect(0,0,1200,675);
  x.fillStyle="rgba(255,255,255,.16)";
  for(let i=0;i<46;i++){x.beginPath();
    x.arc((i*173)%1200,(i*97)%560+20,i%5===0?4:2.2,0,7);x.fill()}
  x.strokeStyle="#fbbf24";x.lineWidth=10;
  x.beginPath();x.roundRect(26,26,1148,623,36);x.stroke();
  x.textAlign="center";x.fillStyle="#fff";
  x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=12;
  x.font="900 54px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("⚡ ألعاب برق التعليمية",600,112);
  x.font="150px 'Segoe UI Emoji',sans-serif";
  x.fillText(currentGame.mech.icon,600,268);
  x.font="900 58px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#fde68a";
  x.fillText(name,600,382);
  x.font="800 38px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#fff";
  x.fillText(currentGame.name,600,440);
  const stars=percent>=83?"⭐⭐⭐":percent>=50?"⭐⭐":percent>0?"⭐":"💪";
  x.font="64px 'Segoe UI Emoji',sans-serif";x.fillText(stars,600,522);
  x.font="900 46px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#fde68a";
  x.fillText("النقاط: "+score+"   ·   صحيحة: "+correct+"   ·   خاطئة: "+wrong+"   ·   "+percent+"٪",600,592);
  x.font="700 28px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="rgba(255,255,255,.9)";
  x.fillText(new Date().toLocaleDateString("ar-EG",{year:"numeric",month:"long",day:"numeric"}),600,636);
  x.shadowBlur=0;
  return c.toDataURL("image/png");
}
function finishGame(){
  if(!S||S.finished)return;
  S.finished=true;paused=true;clearInterval(qTimerInt);
  $("#qModal").classList.remove("on");
  const cls=S.mode==="class";
  const percent=Math.round(S.correct/6*100);
  const winner=cls?(S.teamScores[0]===S.teamScores[1]?-1:S.teamScores[0]>S.teamScores[1]?0:1):-1;
  const recName=cls?S.teams[0]+" × "+S.teams[1]:S.name;
  const recScore=cls?Math.max(...S.teamScores):S.score;
  const skillSummary={};
  (S.adapt?S.adapt.history:[]).forEach(h=>{
    skillSummary[h.skill]=skillSummary[h.skill]||{c:0,w:0};
    h.ok?skillSummary[h.skill].c++:skillSummary[h.skill].w++;});
  results.push({name:recName,gameId:currentGame.id,gameName:currentGame.name,
    score:recScore,correct:S.correct,wrong:S.wrong,percent,mode:S.mode,
    skills:skillSummary,teams:cls?[...S.teams]:undefined,
    teamScores:cls?[...S.teamScores]:undefined,
    date:new Date().toLocaleString("ar-EG")});
  S._skillSummary=skillSummary;S._percent=percent;S._recScore=recScore;S._winner=winner;
  saveResults();renderCatalog();
  const scormOk=!cls&&scormSend(percent);
  $("#finishTitle").textContent=cls?"🏆 انتهت مباراة الفصل!":"🏁 انتهت الجولة يا "+S.name+"!";
  $("#finishBody").innerHTML=
    (cls?`<div class="winner">${winner<0?"🤝 تعادل رائع بين الفريقين!":
      "🎉 الفائز: "+(winner?"🔴":"🔵")+" "+esc(S.teams[winner])}</div>
      <div class="finishStats">
        <div><b>${S.teamScores[0]}</b>🔵 ${esc(S.teams[0])}</div>
        <div><b>${S.teamScores[1]}</b>🔴 ${esc(S.teams[1])}</div>
        <div><b>${S.correct}</b>إجابة صحيحة</div>
        <div><b>${S.wrong}</b>إجابة خاطئة</div>
      </div>`
    :`<div class="finishStats">
        <div><b>${S.score}</b>النقاط</div>
        <div><b>${S.correct} / 6</b>إجابات صحيحة</div>
        <div><b>${S.wrong}</b>إجابات خاطئة</div>
        <div><b>${percent}٪</b>النسبة</div>
      </div>`)+
    `<p class="muted" style="text-align:center">🎮 ${esc(currentGame.name)} ·
     سُجّلت النتيجة في سجل الطلاب على هذا الجهاز.
     ${scormOk?"<br>🎓 أُرسلت النتيجة إلى سجل درجات LMS بنجاح ✔":""}</p>`+
    (typeof finishExtrasHTML==="function"?finishExtrasHTML(cls):"");
  const cardName=cls?(winner<0?"الفريقان":S.teams[winner]):S.name;
  lastCardURL=drawCard(cardName,recScore,S.correct,S.wrong,percent);
  lastCardName="barq-"+currentGame.id+"-score.png";
  const img=$("#cardImg");img.src=lastCardURL;img.style.display="block";
  $("#finishModal").classList.add("on");
  $("#setupPanel").style.display="";
  burst(W/2,200,"#fbbf24");drawScene();
  if(typeof onFinishExtras==="function")onFinishExtras(cls,winner,percent);
}
$("#dlCard").onclick=()=>{const a=document.createElement("a");
  a.href=lastCardURL;a.download=lastCardName;a.click();
  toast("⬇ تُنزَّل بطاقة النتيجة كصورة PNG")};
$("#againBtn").onclick=()=>{$("#finishModal").classList.remove("on");startGame()};
function closeFinishTo(fn){$("#finishModal").classList.remove("on");
  $("#hud").classList.remove("on");$("#touchBtns").classList.remove("on");fn()}
$("#finishCatalog").onclick=()=>closeFinishTo(()=>{S=null;showView("home");renderCatalog()});
$("#finishRandom").onclick=()=>closeFinishTo(randomGame);

/* ---------- SCORM 1.2 ---------- */
let scormAPI=null,scormName="";
function findAPI(win){let n=0;
  while(win&&n<12){try{if(win.API)return win.API}catch(e){return null}
    if(win.parent===win)break;win=win.parent;n++}
  return null}
function scormInit(){
  try{scormAPI=findAPI(window)||(window.opener?findAPI(window.opener):null)}catch(e){scormAPI=null}
  if(!scormAPI)return;
  try{
    if(String(scormAPI.LMSInitialize(""))!=="true"){scormAPI=null;return}
    const raw=String(scormAPI.LMSGetValue("cmi.core.student_name")||"").trim();
    if(raw)scormName=raw.includes(",")?raw.split(",").map(s=>s.trim()).reverse().join(" "):raw;
    const chip=$("#scormChip");chip.style.display="inline-block";
    chip.textContent="🎓 متصل بسجل درجات LMS"+(scormName?" — "+scormName:"");
  }catch(e){scormAPI=null}
}
function scormSend(percent){
  if(!scormAPI||!S||S.scormSent)return false;
  try{
    const secs=Math.max(1,Math.round(S.playTime));
    const hh=String(Math.floor(secs/3600)).padStart(2,"0"),
          mm=String(Math.floor(secs%3600/60)).padStart(2,"0"),
          ss=String(secs%60).padStart(2,"0");
    scormAPI.LMSSetValue("cmi.core.score.raw",String(percent));
    scormAPI.LMSSetValue("cmi.core.score.min","0");
    scormAPI.LMSSetValue("cmi.core.score.max","100");
    scormAPI.LMSSetValue("cmi.core.lesson_status","completed");
    scormAPI.LMSSetValue("cmi.core.session_time",hh+":"+mm+":"+ss);
    const ok=String(scormAPI.LMSCommit(""))==="true";
    S.scormSent=true;
    const chip=$("#scormChip");chip.style.display="inline-block";
    chip.textContent="🎓 أُرسلت النتيجة إلى LMS ✔ "+percent+"٪";
    return ok;
  }catch(e){return false}
}
window.addEventListener("beforeunload",()=>{
  try{if(scormAPI)scormAPI.LMSFinish("")}catch(e){}});

/* ---------- تكامل الموقع والمنصة ---------- */
window.addEventListener("message",e=>{
  const d=e.data;if(!d||typeof d!=="object")return;
  if(d.type==="barq-questions"&&Array.isArray(d.questions)){
    const mapped=d.questions.map(q=>normQ({
      q:q.q||q.question||"",choices:q.choices||q.options||[],
      answer:q.answer??q.correct??0,explain:q.explain||q.explanation||"",
      level:q.level||1,skill:q.skill||"",lesson:q.lesson||"",
      bloom:q.bloom||"",mistake:q.mistake||""})).filter(validQ);
    if(mapped.length){
      bank=d.mode==="add"?bank.concat(mapped):mapped;
      saveBank();renderCatalog();renderTeacher();
      toast("📥 حُقنت "+mapped.length+" أسئلة درس في بنك الـ1500 لعبة");
      try{window.parent.postMessage({type:"barq-questions-ack",count:mapped.length},"*")}catch(err){}
    }
  }
  if(d.type==="barq-play"&&d.game)openGame(d.game);
});
window.BARQ_PLATFORM={
  catalog:window.BARQ_GAMES,
  openGame:id=>openGame(id),
  startGame:()=>startGame(),
  previewQuestion:()=>{if(S&&!paused&&S.gates<6)openQuestion()},
  getState:()=>({catalog:CATALOG.length,bank:bank.length,game:currentGame.id,
    playing:!!S&&!S.finished,gates:S?S.gates:0,
    score:S?curScore():null,results:results.length,favorites:favs.size,
    answers:answerLog.length,adaptLevel:S&&S.adapt?S.adapt.level:null})
};


/* ================= إضافات برق: تكيّف، صوت، إتاحة، مرشد، شارات ================= */
let settings=Object.assign({sound:true,music:false,fontScale:100,contrast:false,
  reduceMotion:false,tts:false,vibrate:true},store("barq_settings_v1")||{});
const saveSettings=()=>store("barq_settings_v1",settings);
function guideSVG(){return `<svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label="برق المرشد">
  <path d="M56 4 22 54h20L36 96 80 40H58L66 4z" fill="#fbbf24" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="46" cy="46" r="5" fill="#451a03"/><circle cx="64" cy="42" r="5" fill="#451a03"/>
  <path d="M46 62q9 8 18 0" fill="none" stroke="#451a03" stroke-width="4" stroke-linecap="round"/>
  <circle cx="38" cy="56" r="5" fill="#f472b6" opacity=".7"/><circle cx="72" cy="52" r="5" fill="#f472b6" opacity=".7"/></svg>`}
function guideSay(where,text){
  const el=where==="q"?$("#qGuideText"):$("#homeGuideText");
  if(el)el.textContent=text;
}
function applySettings(){
  document.body.classList.toggle("hc",!!settings.contrast);
  document.body.classList.toggle("rm",!!settings.reduceMotion);
  document.documentElement.style.fontSize=settings.fontScale+"%";
  $("#soundBtn").textContent=settings.sound?"🔊 الصوت":"🔇 صامت";
  $("#musicBtn").textContent=settings.music?"🎵 الموسيقى تعمل":"🎵 الموسيقى";
  const t=(id,on)=>{const b=$(id);if(b){b.textContent=on?"تشغيل":"إيقاف";b.setAttribute("aria-pressed",on?"true":"false")}};
  t("#hcToggle",settings.contrast);t("#rmToggle",settings.reduceMotion);
  t("#ttsToggle",settings.tts);t("#vibToggle",settings.vibrate);t("#sndToggle",settings.sound);
  if(!settings.music)stopMusic();
}
function buzz(ms){try{if(settings.vibrate&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

/* ---------- صوت مولّد محليًا WebAudio ---------- */
let audioCtx=null,musicTimer=null,musicStep=0,lastCoinSfx=0;
function ensureAudio(){
  if(!audioCtx){try{audioCtx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
  if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
  return audioCtx;
}
function tone(freq,dur,type,delay,vol){
  const ac=ensureAudio();if(!ac)return;
  const t0=ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(freq,t0);
  g.gain.setValueAtTime(vol||.12,t0);
  g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g).connect(ac.destination);o.start(t0);o.stop(t0+dur+.02);
}
function sfx(name){
  if(!settings.sound)return;
  if(name==="coin"){const now=Date.now();if(now-lastCoinSfx<180)return;lastCoinSfx=now;
    tone(1320,.09,"sine",0,.05);return}
  if(name==="correct")[523,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",i*.09,.14));
  else if(name==="wrong"){tone(220,.3,"sawtooth",0,.07);tone(165,.38,"sawtooth",.12,.07)}
  else if(name==="start")[392,523,659].forEach((f,i)=>tone(f,.18,"triangle",i*.08,.12));
  else if(name==="fanfare")[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.34,"triangle",i*.14,.15));
  else if(name==="click")tone(880,.06,"sine",0,.05);
}
const MUSIC_NOTES=[523,587,659,784,880,784,659,587,523,587,659,587,440,523,587,523];
function startMusic(){
  if(musicTimer||!settings.music)return;ensureAudio();
  musicTimer=setInterval(()=>{if(settings.music&&settings.sound)
    tone(MUSIC_NOTES[musicStep++%MUSIC_NOTES.length],.42,"triangle",0,.045)},430);
}
function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}}
function confettiBurst(){
  if(settings.reduceMotion)return;
  const box=$("#confetti");box.innerHTML="";box.style.display="block";
  const colors=["#fbbf24","#22d3ee","#f472b6","#34d399","#a78bfa"];
  for(let i=0;i<90;i++){const el=document.createElement("i");
    el.style.left=Math.random()*100+"vw";
    el.style.background=colors[i%colors.length];
    el.style.animationDuration=(2.2+Math.random()*1.8)+"s";
    el.style.animationDelay=(Math.random()*.5)+"s";
    el.style.transform="rotate("+(Math.random()*360)+"deg)";
    box.appendChild(el)}
  setTimeout(()=>{box.style.display="none";box.innerHTML=""},4600);
}

/* ---------- قراءة صوتية ---------- */
function readQuestionAloud(){
  if(!currentQ)return;
  if(!("speechSynthesis"in window)){toast("⚠️ القراءة الصوتية غير متاحة في هذا المتصفح");return}
  try{
    speechSynthesis.cancel();
    const L=["أ","ب","ج","د"];
    const text=currentQ.q+" ... "+currentQ.choices.map((c,i)=>"الاختيار "+L[i]+": "+c).join(" ... ");
    const u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.rate=.92;
    const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){toast("⚠️ تعذّرت القراءة الصوتية في هذا المتصفح")}
}

/* ---------- التعلّم التكيّفي ---------- */
function qKey(q){return q.q+"|"+(q.skill||"")}
function nextQuestion(){
  if(!S)return null;
  const gate=S.gates,ad=S.adapt;
  let chosen=null,isRetry=false;
  const dueIdx=ad.retries.findIndex(r=>gate>=r.dueGate);
  if(dueIdx>=0){
    const skill=ad.retries[dueIdx].skill;
    const cands=S.pool.filter(q=>q.skill===skill&&!S.usedQ.has(qKey(q)));
    if(cands.length){
      cands.sort((a,b)=>Math.abs(a.level-ad.level)-Math.abs(b.level-ad.level));
      chosen=cands[0];isRetry=true;ad.retries.splice(dueIdx,1);
    }else ad.retries.splice(dueIdx,1);
  }
  if(!chosen){
    let cands=S.pool.filter(q=>!S.usedQ.has(qKey(q)));
    if(!cands.length){S.usedQ.clear();cands=[...S.pool]}
    const exact=cands.filter(q=>q.level===ad.level);
    const near=cands.filter(q=>Math.abs(q.level-ad.level)===1);
    chosen=pick(exact.length?exact:near.length?near:cands);
  }
  S.usedQ.add(qKey(chosen));
  const q=Object.assign({},chosen,{_retry:isRetry});
  S.questions[gate]=q;
  return q;
}
function recordAnswer(q,idx,ok,timeout){
  const ad=S.adapt,skill=q.skill||"مهارة عامة";
  ad.skillStats[skill]=ad.skillStats[skill]||{c:0,w:0};
  ok?ad.skillStats[skill].c++:ad.skillStats[skill].w++;
  const entry={q:q.q,skill,lesson:q.lesson||"",level:q.level,ok,timeout:!!timeout,
    chosen:idx===null?"(انتهى الوقت)":q.choices[idx],correct:q.choices[q.answer],
    student:S.mode==="class"?S.teams[S.turn]:S.name,game:currentGame.name,
    date:new Date().toLocaleString("ar-EG")};
  ad.history.push(entry);answerLog.push(entry);saveAnswers();
  let note="";
  if(ok){
    ad.streak++;
    if(ad.streak>=2&&ad.level<3){ad.level++;ad.streak=0;
      note="أحسنت! رفعتُ صعوبة الأسئلة التالية إلى المستوى "+ad.level+" لأنك تتفوق."}
    else if(q._retry)note="أتقنت مهارة «"+skill+"» في سؤال التثبيت — هذا هو التعلم الحقيقي.";
  }else{
    ad.streak=0;
    if(ad.level>1){ad.level--;
      note="خفّضتُ صعوبة السؤال التالي إلى المستوى "+ad.level+" لتثبيت الأساس أولًا. "}
    if(S.gates+2<6&&!ad.retries.some(r=>r.skill===skill)){
      ad.retries.push({skill,dueGate:S.gates+2});
      note+="سأعيد طرح مهارة «"+skill+"» بعد سؤالين بصيغة أخرى حتى تتقنها.";
    }else if(S.gates+2>=6)note+="راجع مهارة «"+skill+"» مع معلمك، وستظهر في تحليلاته.";
  }
  return note;
}

/* ---------- ملف الطالب: نقاط خبرة وشارات ---------- */
const BADGES=[
  {id:"first",icon:"🌱",name:"أول جولة",test:p=>p.rounds>=1},
  {id:"five",icon:"🔥",name:"خمس جولات",test:p=>p.rounds>=5},
  {id:"perfect",icon:"💯",name:"علامة كاملة",test:p=>p.perfect>=1},
  {id:"sharp",icon:"🎯",name:"عشر إجابات صحيحة",test:p=>p.correct>=10},
  {id:"master",icon:"🧠",name:"خمسون إجابة صحيحة",test:p=>p.correct>=50},
  {id:"rich",icon:"💎",name:"٣٠٠٠ نقطة",test:p=>p.score>=3000},
  {id:"explorer",icon:"🗺️",name:"مستكشف العوالم",test:p=>p.games>=5},
  {id:"champion",icon:"🏆",name:"بطل برق",test:p=>p.level>=5}
];
function profileData(){
  const solo=results.filter(r=>r.mode!=="class");
  const score=solo.reduce((a,r)=>a+(r.score||0),0);
  const correct=answerLog.filter(a=>a.ok).length;
  const xp=score+correct*25;
  const level=Math.floor(Math.sqrt(xp/600))+1;
  const p={rounds:results.length,score,correct,xp,level,
    perfect:results.filter(r=>r.percent>=100).length,
    games:new Set(results.map(r=>r.gameId)).size};
  p.badges=BADGES.map(b=>Object.assign({},b,{on:b.test(p)}));
  p.nextXp=Math.pow(level,2)*600;
  p.prevXp=Math.pow(level-1,2)*600;
  return p;
}
function renderProfile(){
  const box=$("#profileBox");if(!box)return;
  const p=profileData();
  const pct=clamp(Math.round((p.xp-p.prevXp)/Math.max(1,p.nextXp-p.prevXp)*100),0,100);
  box.innerHTML=`<div style="margin-top:10px"><span style="font-size:2rem;vertical-align:middle">${["🌱","⭐","🚀","🦸","👑","🏆"][Math.min(5,p.level-1)]}</span> <b>⭐ مستواك ${p.level}</b> · نقاط الخبرة ${p.xp}
    · ${p.rounds} جولة · ${p.correct} إجابة صحيحة مسجلة
    <div class="xp-track"><div class="xp-fill" style="width:${pct}%"></div></div>
    <div class="badges-row">${p.badges.map(b=>
      `<span class="achv ${b.on?"on":""}" title="${b.on?"شارة محققة":"شارة لم تتحقق بعد"}">${b.icon} ${b.name}</span>`).join("")}</div></div>`;
}
function checkNewBadges(){
  const p=profileData();
  const seen=new Set(store("barq_badges_v1")||[]);
  const fresh=p.badges.filter(b=>b.on&&!seen.has(b.id));
  store("barq_badges_v1",p.badges.filter(b=>b.on).map(b=>b.id));
  return fresh;
}


/* ---------- مولّد البرومبت الذكي ---------- */
function buildAiPrompt(o){
  const lvl=o.level==="mix"?"وزّع المستويات بين 1 (أساسي) و2 (متوسط) و3 (متقدم)"
    :"اجعل كل الأسئلة من المستوى "+o.level+" من 3";
  const bloom=o.bloom==="mix"?"نوّع مستويات التفكير (تذكّر، فهم، تطبيق، تحليل)"
    :"اجعل مستوى التفكير: "+o.bloom;
  return "اكتب لي "+(o.count||12)+" سؤال اختيار من متعدد في مادة "+(o.subject||"اللغة العربية")+
    " عن درس: "+(o.lesson||"[اسم الدرس]")+" لطلاب "+(o.grade||"المرحلة الابتدائية/المتوسطة")+".\n"+
    (o.country?"البلد والمنهج: منهج "+o.country+" الرسمي، والتزم بمصطلحات كتاب المدرسة فيه.\n":"")+
    (o.stage?"المرحلة الدراسية: "+o.stage+".\n":"")+
    (o.game?"ستُستخدم الأسئلة داخل لعبة تعليمية اسمها «"+o.game+"» ببوابات أسئلة أثناء اللعب، فاجعلها واضحة وقصيرة ومناسبة لسرعة اللعب.\n":"")+
    (o.skill?"المهارة المستهدفة: "+o.skill+".\n":"")+
    lvl+"، و"+bloom+".\n"+
    "لكل سؤال أربعة اختيارات (أ، ب، ج، د) وإجابة صحيحة واحدة فقط، واختيارات خاطئة معقولة تكشف الأخطاء الشائعة.\n"+
    "استخدم هذه الصيغة حرفيًا دون أي مقدمة أو خاتمة أو ترقيم، وافصل بين الأسئلة بسطر فارغ:\n\n"+
    "س: نص السؤال؟\nأ) الاختيار الأول\nب) الاختيار الثاني\nج) الاختيار الثالث\nد) الاختيار الرابع\n"+
    "الإجابة: ب\nشرح: سبب صحة الإجابة في جملة واحدة.\nمهارة: المهارة التي يقيسها السؤال\nدرس: "+(o.lesson||"اسم الدرس")+
    "\nخطأ شائع: سبب اختيار الطلاب للإجابة الخاطئة غالبًا\nمستوى: 1"+(o.country?"\nبلد: "+o.country:"")+(o.stage?"\nمرحلة: "+o.stage:"")+(o.grade?"\nصف: "+o.grade:"")+(o.subject?"\nمادة: "+o.subject:"");
}
function aiOptions(){
  return{subject:$("#aiSubject").value.trim(),lesson:$("#aiLesson").value.trim(),
    grade:$("#aiGrade").value.trim(),skill:$("#aiSkill").value.trim(),
    count:clamp(parseInt($("#aiCount").value)||12,1,40),
    level:$("#aiLevel").value,bloom:$("#aiBloom").value};
}

/* ---------- مسودات للمراجعة قبل الإضافة ---------- */
let drafts=[];
let draftAreaSel="#draftArea";
function showDrafts(sourceLabel,areaSel){
  draftAreaSel=areaSel||"#draftArea";
  const area=$(draftAreaSel);
  if(!drafts.length){area.innerHTML="";return}
  const L=["أ","ب","ج","د"];
  area.innerHTML=`<h3>👁️ مسودة ${esc(sourceLabel)} — راجع وحرّر قبل الإضافة (${drafts.length} سؤالًا)</h3>
    <p class="muted">عدّل أي نص أو إجابة أو مهارة، واحذف ما لا يناسبك. لن يدخل البنك إلا ما تضغط إضافته.</p>`+
    drafts.map((q,i)=>`<div class="draft" data-draft="${i}">
      <h4>مسودة ${i+1} · 🎯 ${esc(q.skill)} · المستوى ${q.level}</h4>
      <div class="field"><label>السؤال</label><input type="text" aria-label="نص سؤال المسودة" data-f="q" value="${esc(q.q)}"></div>
      <div class="setupgrid">
        ${q.choices.map((c,j)=>`<div class="field"><label>الاختيار ${L[j]}</label>
          <input type="text" aria-label="اختيار المسودة ${L[j]}" data-f="c${j}" value="${esc(c)}"></div>`).join("")}
        <div class="field"><label>الإجابة الصحيحة</label>
          <select data-f="answer" aria-label="الإجابة الصحيحة للمسودة">${L.map((l,j)=>`<option value="${j}" ${j===q.answer?"selected":""}>${l}</option>`).join("")}</select></div>
        <div class="field"><label>المستوى</label>
          <select data-f="level" aria-label="مستوى المسودة">${[1,2,3].map(n=>`<option value="${n}" ${n===q.level?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="field"><label>المهارة</label><input type="text" aria-label="مهارة المسودة" data-f="skill" value="${esc(q.skill)}"></div>
        <div class="field"><label>الدرس</label><input type="text" aria-label="درس المسودة" data-f="lesson" value="${esc(q.lesson)}"></div>
      </div>
      <div class="field" style="margin-top:10px"><label>الشرح</label><input type="text" aria-label="شرح المسودة" data-f="explain" value="${esc(q.explain)}"></div>
      <div class="field" style="margin-top:10px"><label>سبب الخطأ الشائع</label><input type="text" aria-label="سبب الخطأ الشائع للمسودة" data-f="mistake" value="${esc(q.mistake||"")}"></div>
      <button class="btn danger small" data-deldraft="${i}" style="margin-top:10px">🗑 حذف هذه المسودة</button>
    </div>`).join("")+
    `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
       <button class="btn" id="draftAddBtn">✔ إضافة المسودات المراجعة إلى البنك</button>
       <button class="btn cyan" id="draftReplaceBtn">استبدال البنك بالمسودات</button>
       <button class="btn ghost" id="draftDiscardBtn">تجاهل المسودة كلها</button>
     </div><div class="errlist" id="draftErr"></div><div class="oklist" id="draftOk"></div>`;
  $$(draftAreaSel+" [data-deldraft]").forEach(b=>b.onclick=()=>{
    collectDrafts();drafts.splice(+b.dataset.deldraft,1);showDrafts(sourceLabel)});
  $("#draftDiscardBtn").onclick=()=>{drafts=[];showDrafts("");toast("تجاهلت المسودة")};
  $("#draftAddBtn").onclick=()=>commitDrafts(false);
  $("#draftReplaceBtn").onclick=()=>askConfirm(
    "استبدال بنك الأسئلة الحالي ("+bank.length+" سؤالًا) بالمسودات المراجعة؟",()=>commitDrafts(true));
  area.scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"start"});
}
function collectDrafts(){
  $$(draftAreaSel+" [data-draft]").forEach((el,i)=>{
    if(!drafts[i])return;
    const get=f=>{const n=el.querySelector('[data-f="'+f+'"]');return n?n.value.trim():""};
    drafts[i]=normQ({q:get("q"),choices:[get("c0"),get("c1"),get("c2"),get("c3")],
      answer:+get("answer"),level:+get("level"),skill:get("skill"),lesson:get("lesson"),
      explain:get("explain"),mistake:get("mistake"),bloom:drafts[i].bloom});
  });
}
function commitDrafts(replace){
  collectDrafts();
  const valid=drafts.filter(validQ),invalid=drafts.length-valid.length;
  const err=$("#draftErr"),ok=$("#draftOk");
  if(!valid.length){err.style.display="block";
    err.textContent="⚠️ لا توجد مسودة سليمة: تأكد من نص السؤال والاختيارات الأربعة.";return}
  bank=replace?valid:bank.concat(valid);
  saveBank();renderTeacher();renderCatalog();
  drafts=[];$(draftAreaSel).innerHTML=
    `<div class="oklist" style="display:block">✔ أُضيف <b>${valid.length}</b> سؤالًا مراجعًا إلى البنك، وأصبح ${bank.length} سؤالًا يخدم الـ1500 لعبة.`+
    (invalid?" وتُرك "+invalid+" مسودة غير سليمة.":"")+
    ` جرّبها فورًا بزر «معاينة فورية» أعلى وضع المعلم.</div>`;
  toast("✔ أُضيفت "+valid.length+" أسئلة إلى البنك");
  if(window.__draftAfterCommit)window.__draftAfterCommit(valid);
}

/* ---------- توليد محلي من نص الدرس ---------- */
const STOPWORDS=new Set("في من إلى على عن أن إن ما لا لم لن هو هي كان كانت يكون تكون هذا هذه ذلك تلك الذي التي مع عند بعد قبل بين غير كل أي أيضا ثم أو و يا له لها به بها فيه فيها عليه عليها منه منها الذي ما ماذا كيف لماذا متى أين هل قد لقد سوف يتم تم ذات نفس نحو لدى دون خلف أمام فوق تحت لدى إلا بل لكن حتى إذا لو لولا كي لكي لأن إذ حيث بينما".split(" "));
function cleanWords(t){return String(t).replace(/[«»"“”'()[\]{}:؛،.!؟?]/g," ").split(/\s+/)
  .map(w=>w.trim()).filter(w=>w.length>=3)}
function generateLocalQuestions(text,count,skill,lesson,level){
  const raw=String(text||"").replace(/\r/g,"").trim();
  const sentences=raw.split(/(?<=[.؟!؛])\s+|\n+/).map(s=>s.trim())
    .filter(s=>s.length>=25&&s.length<=260);
  const freq={};
  cleanWords(raw).forEach(w=>{if(!STOPWORDS.has(w)&&w.length>=4)freq[w]=(freq[w]||0)+1});
  const keywords=Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).slice(0,60);
  const out=[],usedQ=new Set();
  const push=q=>{const n=normQ(q);if(validQ(n)&&!usedQ.has(n.q)&&
    new Set(n.choices).size===n.choices.length){usedQ.add(n.q);out.push(n)}};
  const distractors=(answer,pool,n)=>{
    const c=shuffle(pool.filter(x=>x&&x!==answer&&!answer.includes(x)&&!x.includes(answer)));
    return c.slice(0,n)};
  /* تعريفات: X هو/هي Y ، يُعرَّف X بأنه ، يُسمى */
  const defs=[];
  sentences.forEach(s=>{
    let m=s.match(/^(.{2,40}?)\s+(?:هو|هي)\s+(.{8,160})$/);
    if(m&&!STOPWORDS.has(m[1].trim()))defs.push({term:m[1].replace(/[.:،]$/,"").trim(),def:m[2].replace(/[.]$/,"").trim(),src:s});
    m=s.match(/(?:يُعرَّف|يعرف|يُقصد بـ|يقصد بـ)\s*(.{2,40}?)\s*(?:بأنه|بأنها|أنه|أنها)\s*(.{8,160})$/);
    if(m)defs.push({term:m[1].trim(),def:m[2].replace(/[.]$/,"").trim(),src:s});
    m=s.match(/^(.{2,40}?)\s*[:：]\s*(.{10,160})$/);
    if(m&&cleanWords(m[1]).length<=5)defs.push({term:m[1].trim(),def:m[2].replace(/[.]$/,"").trim(),src:s});
  });
  defs.forEach(d=>{
    const others=distractors(d.def,defs.map(x=>x.def),3);
    if(others.length===3){
      const choices=shuffle([d.def,...others]);
      push({q:"ما تعريف «"+d.term+"» كما ورد في الدرس؟",choices,
        answer:choices.indexOf(d.def),level,skill:skill||"التعريفات",lesson,
        explain:"ورد في الدرس: "+d.src,
        mistake:"الخلط بين تعريف «"+d.term+"» وتعريفات مصطلحات أخرى في الدرس."});
    }
    const termOthers=distractors(d.term,defs.map(x=>x.term).concat(keywords),3);
    if(termOthers.length===3){
      const choices=shuffle([d.term,...termOthers]);
      push({q:"أي مصطلح يناسبه هذا التعريف: «"+d.def+"»؟",choices,
        answer:choices.indexOf(d.term),level,skill:skill||"التعريفات",lesson,
        explain:"ورد في الدرس: "+d.src,
        mistake:"الخلط بين المصطلحات المتقاربة؛ اربط كل مصطلح بكلماته المفتاحية في التعريف."});
    }
  });
  /* إكمال فراغ من الجمل */
  shuffle(sentences).forEach(s=>{
    if(out.length>=count*2)return;
    const words=cleanWords(s).filter(w=>keywords.includes(w)&&w.length>=4);
    if(!words.length)return;
    const answer=words.sort((a,b)=>(freq[b]||0)-(freq[a]||0))[0];
    const others=distractors(answer,keywords,3);
    if(others.length<3)return;
    const blanked=s.replace(answer,"______");
    if(blanked===s)return;
    const choices=shuffle([answer,...others]);
    push({q:"أكمل من نص الدرس: "+blanked,choices,answer:choices.indexOf(answer),
      level,skill:skill||"فهم المقروء",lesson,
      explain:"الجملة كاملة من الدرس: "+s,
      mistake:"اختيار كلمة مألوفة من الدرس دون قراءة سياق الجملة كاملًا."});
  });
  return shuffle(out).slice(0,count);
}

/* ---------- ربط API اختياري بمفتاح المعلم ---------- */
function loadApiSettings(){
  const a=store("barq_api_v1")||{};
  if(a.base)$("#apiBase").value=a.base;
  if(a.model)$("#apiModel").value=a.model;
  if(a.key)$("#apiKey").value=a.key;
}
async function generateViaApi(){
  const err=$("#apiErr"),ok=$("#apiOk");
  err.style.display=ok.style.display="none";
  const base=$("#apiBase").value.trim().replace(/\/+$/,""),
        model=$("#apiModel").value.trim(),key=$("#apiKey").value.trim();
  const fail=m=>{err.style.display="block";err.innerHTML="⚠️ "+esc(m)};
  if(!base||!model||!key){fail("أكمل رابط الخدمة واسم النموذج ومفتاح API أولًا — أو استخدم طريقة البرومبت دون مفتاح.");return}
  const btn=$("#apiGenBtn");btn.disabled=true;btn.textContent="⏳ جارٍ التوليد…";
  try{
    const res=await fetch(base+"/chat/completions",{method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
      body:JSON.stringify({model,temperature:.7,messages:[
        {role:"system",content:"أنت خبير أسئلة تعليمية عربية. التزم بالصيغة المطلوبة حرفيًا."},
        {role:"user",content:buildAiPrompt(aiOptions())}]})});
    if(!res.ok){
      let detail="";try{detail=(await res.text()).slice(0,220)}catch(e){}
      fail("رفضت الخدمة الطلب (رمز "+res.status+"). تحقق من المفتاح واسم النموذج ورصيد حسابك. "+detail);
      return;
    }
    const data=await res.json();
    const content=data&&data.choices&&data.choices[0]&&data.choices[0].message?
      data.choices[0].message.content:"";
    if(!content){fail("وصل رد فارغ من الخدمة. جرّب نموذجًا آخر أو طريقة البرومبت.");return}
    const parsed=parseBulk(content);
    if(!parsed.out.length){fail("وصل رد لكنه لم يطابق صيغة الأسئلة. جرّب مجددًا أو الصق الرد يدويًا في تبويب البرومبت.");return}
    drafts=parsed.out;showDrafts("الذكاء الاصطناعي بمفتاحك");
    ok.style.display="block";
    ok.textContent="✔ وُلّدت "+parsed.out.length+" مسودة. راجعها أسفل قبل إضافتها إلى البنك.";
  }catch(e){
    fail("تعذّر الاتصال بالخدمة من المتصفح. الأسباب الشائعة: لا إنترنت، أو رابط خاطئ، أو أن الخدمة تمنع الاتصال المباشر من المتصفح (CORS). طريقة البرومبت تعمل دائمًا دون مفتاح.");
  }finally{btn.disabled=false;btn.textContent="🤖 توليد الأسئلة الآن بمواصفات تبويب البرومبت"}
}

/* ---------- روابط الواجب والفصل (البيانات داخل الرابط) ---------- */
function encodePayload(obj){
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
    .replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodePayload(str){
  str=str.replace(/-/g,"+").replace(/_/g,"/");
  while(str.length%4)str+="=";
  return JSON.parse(decodeURIComponent(escape(atob(str))));
}
function payloadQuestions(level,count){
  let pool=[...bank];
  if(level!=="auto"&&level!=="mix"){
    const exact=pool.filter(q=>q.level===+level);
    pool=exact.concat(pool.filter(q=>q.level!==+level));
  }else pool=shuffle(pool);
  if(count>0)pool=pool.slice(0,count);
  /* صيغة مدمجة لتقصير الرابط: [سؤال، اختيارات، إجابة، شرح، مستوى، مهارة، درس، خطأ شائع] */
  return pool.map(q=>[q.q,q.choices,q.answer,q.explain||"",q.level,q.skill||"",q.lesson||"",q.mistake||""]);
}
function buildPayloadLink(base,kind,payload){
  const clean=String(base||"").trim();
  if(!/^https?:\/\//i.test(clean))return null;
  return clean.split("#")[0]+"#"+kind+"="+encodePayload(payload);
}
function setPlayMode(mode){
  playModeSel=mode;
  $$(".seg button[data-mode]").forEach(x=>{const on=x.dataset.mode===mode;
    x.classList.toggle("on",on);x.setAttribute("aria-checked",on?"true":"false")});
  $("#soloField").style.display=mode==="class"?"none":"";
  $("#teamField1").style.display=mode==="class"?"":"none";
  $("#teamField2").style.display=mode==="class"?"":"none";
}
let sessionInfo=null;
function applyHashPayload(){
  const m=location.hash.match(/^#(hw|class|barq)=([A-Za-z0-9_-]+)$/);
  if(!m)return false;
  try{
    const data=decodePayload(m[2]);
    if(!data||!Array.isArray(data.questions)||!data.questions.length)throw new Error("bad");
    const qs=data.questions.map(q=>normQ(Array.isArray(q)?
      {q:q[0],choices:q[1],answer:q[2],explain:q[3],level:q[4],skill:q[5],lesson:q[6],mistake:q[7]}:q))
      .filter(validQ);
    if(!qs.length)throw new Error("bad");
    bank=qs; /* في الذاكرة فقط لهذه الجلسة — لا تُحفظ فوق بنك الجهاز */
    sessionInfo=data;
    if(m[1]==="barq"){
      /* لعبة من الرابط (?game=) تُفتح كما هي، والأسئلة تبقى في البنك للجولة */
      const _w=(data.game&&gameById(data.game))?data.game:(new URLSearchParams(location.search).get("game")||"");
      if(_w&&gameById(_w))openGame(_w); else showView("home");
      const bn=$("#sessionBanner");bn.style.display="block";
      bn.innerHTML="📚 <b>أسئلة درسك من برق:</b> "+esc(data.title||"درس")+" · "+qs.length+" سؤالًا في بنك هذه الجولة فقط.<br>اختر أي لعبة من الألف والخمس مئة وستلعب بأسئلة درسك. بنك جهازك لم يُمسّ.";
      renderCatalog();
      return true;
    }

    openGame(data.game||currentGame.id);
    if(data.level)$("#levelSel").value=data.level;
    const banner=$("#sessionBanner");banner.style.display="block";
    if(m[1]==="hw"){
      setPlayMode("solo");
      const due=data.due?new Date(data.due):null;
      const late=due&&due.getTime()<Date.now();
      banner.innerHTML="🏠 <b>واجب منزلي:</b> "+esc(data.title||"واجب برق")+
        " · "+qs.length+" سؤالًا في بنك هذه الجولة"+
        (due?" · موعد التسليم: "+esc(due.toLocaleString("ar-EG")):"")+
        (late?"<br>⏰ تنبيه: موعد التسليم المحدد قد مضى — العب وأرسل نتيجتك لمعلمك على أي حال.":"")+
        "<br>اكتب اسمك والعب، ثم نزّل بطاقة النتيجة أو ملف النتيجة من شاشة النهاية وأرسله إلى معلمك.";
    }else{
      setPlayMode("class");
      if(data.teams){$("#team1").value=data.teams[0]||"الفريق الأول";
        $("#team2").value=data.teams[1]||"الفريق الثاني"}
      banner.innerHTML="👥 <b>جولة فصل</b>"+(data.code?" · رمز الفصل: <b dir=\"ltr\">"+esc(data.code)+"</b>":"")+
        " · "+qs.length+" سؤالًا في بنك هذه الجولة. اضغط «ابدأ اللعب» على شاشة الفصل.";
    }
    renderCatalog();
    return true;
  }catch(e){
    toast("⚠️ رابط الواجب/الفصل غير سليم أو ناقص — اطلب رابطًا جديدًا من المعلم");
    return false;
  }
}
function fillGameSelect(sel){
  const el=$(sel);if(!el||el.options.length)return;
  el.innerHTML=CATALOG.map(g=>`<option value="${g.id}">${g.mech.icon} ${esc(g.name)}</option>`).join("");
  el.value=currentGame.id;
}

/* ---------- تحليلات المعلم ---------- */
function analyticsData(){
  const skills={},errors={},students={};
  answerLog.forEach(a=>{
    skills[a.skill]=skills[a.skill]||{c:0,w:0};
    a.ok?skills[a.skill].c++:skills[a.skill].w++;
    if(!a.ok){const k=a.q;errors[k]=errors[k]||{q:a.q,skill:a.skill,n:0,chosen:{},correct:a.correct};
      errors[k].n++;errors[k].chosen[a.chosen]=(errors[k].chosen[a.chosen]||0)+1}
  });
  results.filter(r=>r.mode!=="class").forEach(r=>{
    students[r.name]=students[r.name]||{name:r.name,rounds:0,total:0,best:0,last:0,prev:null,score:0};
    const st=students[r.name];st.prev=st.rounds?st.last:null;
    st.rounds++;st.total+=r.percent;st.best=Math.max(st.best,r.percent);
    st.last=r.percent;st.score+=r.score||0;
  });
  return{skills,errors:Object.values(errors).sort((a,b)=>b.n-a.n),
    students:Object.values(students).sort((a,b)=>b.total/b.rounds-a.total/a.rounds)};
}
function renderAnalytics(){
  const w=$("#analyticsWrap");if(!w)return;
  const d=analyticsData();
  const totalAns=answerLog.length,totalOk=answerLog.filter(a=>a.ok).length;
  if(!totalAns&&!results.length){
    w.innerHTML='<div class="empty"><span class="big">📊</span>لا بيانات بعد. العب جولة واحدة على هذا الجهاز وستظهر هنا إتقانات المهارات وأكثر الأخطاء وتقدم الطلاب.</div>';
    return;
  }
  const skillRows=Object.entries(d.skills).map(([name,v])=>{
    const t=v.c+v.w,pct=t?Math.round(v.c/t*100):0;
    return{name,t,c:v.c,w:v.w,pct}}).sort((a,b)=>a.pct-b.pct);
  w.innerHTML=`
    <div class="kpis">
      <div class="stat"><b>${totalAns}</b><span>إجابة مسجلة</span></div>
      <div class="stat"><b>${totalAns?Math.round(totalOk/totalAns*100):0}٪</b><span>نسبة الإجابات الصحيحة</span></div>
      <div class="stat"><b>${results.length}</b><span>جولة مكتملة</span></div>
      <div class="stat"><b>${d.students.length}</b><span>طالبًا في السجل</span></div>
    </div>
    <h3>🎯 إتقان كل مهارة (الأضعف أولًا)</h3>
    ${skillRows.length?skillRows.map(r=>`<div class="bar-row">
      <span><b>${esc(r.name)}</b><br><span class="muted">✔ ${r.c} · ✖ ${r.w} من ${r.t}</span></span>
      <span class="bar-track"><span class="bar-fill ${r.pct<60?"low":""}" style="display:block;width:${r.pct}%"></span></span>
      <b>${r.pct}٪</b></div>`).join(""):'<p class="muted">لا إجابات مسجلة بعد.</p>'}
    <h3>⚠️ أكثر الأخطاء تكرارًا</h3>
    ${d.errors.length?`<div class="tablewrap"><table><thead><tr><th>السؤال</th><th>المهارة</th><th>مرات الخطأ</th><th>أكثر اختيار خاطئ</th><th>الصواب</th></tr></thead><tbody>
      ${d.errors.slice(0,15).map(e=>{
        const top=Object.entries(e.chosen).sort((a,b)=>b[1]-a[1])[0];
        return`<tr><td>${esc(e.q)}</td><td>${esc(e.skill)}</td><td><b>${e.n}</b></td>
          <td>${esc(top?top[0]:"")} (${top?top[1]:0})</td><td class="ans" style="color:#a7f3d0">${esc(e.correct)}</td></tr>`}).join("")}
      </tbody></table></div>`:'<p class="muted">لا أخطاء مسجلة — ممتاز! 🎉</p>'}
    <h3>👤 تقدم الطلاب</h3>
    ${d.students.length?`<div class="tablewrap"><table><thead><tr><th>الطالب</th><th>جولات</th><th>متوسط النسبة</th><th>الأفضل</th><th>آخر جولة</th><th>الاتجاه</th><th>مجموع النقاط</th></tr></thead><tbody>
      ${d.students.map(st=>`<tr><td><b>${esc(st.name)}</b></td><td>${st.rounds}</td>
        <td>${Math.round(st.total/st.rounds)}٪</td><td>${st.best}٪</td><td>${st.last}٪</td>
        <td>${st.prev===null?"—":st.last>st.prev?"📈 تحسّن":st.last<st.prev?"📉 تراجع":"➖ ثابت"}</td>
        <td>${st.score}</td></tr>`).join("")}
      </tbody></table></div>`:'<p class="muted">لا جولات فردية مسجلة بعد.</p>'}
    <p class="muted" style="margin-top:14px">للطباعة: نزّل تقرير HTML واطبعه من متصفحك، أو اطبع هذه الصفحة مباشرة (Ctrl+P) وستخرج نظيفة دون أزرار التنقل.</p>`;
}
function csvCell(c){return '"'+String(c??"").replace(/"/g,'""')+'"'}
function exportAnalyticsCsv(){
  const d=analyticsData(),rows=[["القسم","الاسم/السؤال","صحيحة/جولات","خاطئة/متوسط","النسبة/الأفضل","تفاصيل"]];
  Object.entries(d.skills).forEach(([name,v])=>{
    const t=v.c+v.w;rows.push(["إتقان مهارة",name,v.c,v.w,t?Math.round(v.c/t*100)+"٪":"",v.c+" صحيحة من "+t])});
  d.errors.forEach(e=>rows.push(["خطأ متكرر",e.q,"",e.n,"","المهارة: "+e.skill+" | الصواب: "+e.correct]));
  d.students.forEach(st=>rows.push(["طالب",st.name,st.rounds,Math.round(st.total/st.rounds)+"٪",st.best+"٪","آخر جولة "+st.last+"٪"]));
  download("barq-analytics.csv","﻿"+rows.map(r=>r.map(csvCell).join(",")).join("\n"),"text/csv;charset=utf-8");
  toast("⬇ نُزّلت تحليلات المعلم CSV");
}
function downloadAnalyticsReport(){
  const d=analyticsData();
  const html="<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\">"+
    "<title>تقرير تحليلات ألعاب برق</title><style>body{font-family:Tahoma,Arial,sans-serif;margin:32px;color:#111}"+
    "table{width:100%;border-collapse:collapse;margin:12px 0 28px}th,td{border:1px solid #999;padding:8px;text-align:right}"+
    "h1{color:#b45309}</style></head><body><h1>⚡ تقرير تحليلات ألعاب برق التعليمية</h1>"+
    "<p>تاريخ التقرير: "+esc(new Date().toLocaleString("ar-EG"))+" · إجابات مسجلة: "+answerLog.length+
    " · جولات: "+results.length+"</p>"+
    "<h2>إتقان المهارات</h2><table><tr><th>المهارة</th><th>صحيحة</th><th>خاطئة</th><th>الإتقان</th></tr>"+
    Object.entries(d.skills).map(([n,v])=>{const t=v.c+v.w;
      return"<tr><td>"+esc(n)+"</td><td>"+v.c+"</td><td>"+v.w+"</td><td>"+(t?Math.round(v.c/t*100):0)+"٪</td></tr>"}).join("")+"</table>"+
    "<h2>أكثر الأخطاء تكرارًا</h2><table><tr><th>السؤال</th><th>المهارة</th><th>مرات الخطأ</th><th>الصواب</th></tr>"+
    d.errors.slice(0,20).map(e=>"<tr><td>"+esc(e.q)+"</td><td>"+esc(e.skill)+"</td><td>"+e.n+"</td><td>"+esc(e.correct)+"</td></tr>").join("")+"</table>"+
    "<h2>تقدم الطلاب</h2><table><tr><th>الطالب</th><th>جولات</th><th>المتوسط</th><th>الأفضل</th><th>آخر جولة</th></tr>"+
    d.students.map(st=>"<tr><td>"+esc(st.name)+"</td><td>"+st.rounds+"</td><td>"+Math.round(st.total/st.rounds)+"٪</td><td>"+st.best+"٪</td><td>"+st.last+"٪</td></tr>").join("")+"</table>"+
    "</body></html>";
  download("barq-analytics-report.html",html,"text/html;charset=utf-8");
  toast("⬇ نُزّل تقرير التحليلات — افتحه واطبعه من المتصفح");
}

/* ---------- بطولة الفصل الإقصائية ---------- */
let tournament=store("barq_tournament_v1")||null,pendingMatch=null;
const saveTournament=()=>store("barq_tournament_v1",tournament);
function createTournament(){
  const err=$("#tourErr");err.style.display="none";
  const teams=$("#tourTeams").value.split("\n").map(t=>t.trim()).filter(Boolean);
  if(![4,8].includes(teams.length)){
    err.style.display="block";
    err.textContent="⚠️ أدخل 4 أو 8 فرق بالضبط (وجدت "+teams.length+"). فريق في كل سطر.";
    return;
  }
  if(new Set(teams).size!==teams.length){
    err.style.display="block";err.textContent="⚠️ أسماء الفرق يجب أن تكون مختلفة.";return;
  }
  const rounds=[];let cur=[];
  for(let i=0;i<teams.length;i+=2)cur.push({a:teams[i],b:teams[i+1],winner:null,sa:null,sb:null});
  rounds.push(cur);
  while(cur.length>1){const next=[];
    for(let i=0;i<cur.length;i+=2)next.push({a:null,b:null,winner:null,sa:null,sb:null});
    rounds.push(next);cur=next}
  tournament={game:$("#tourGame").value,teams,rounds,champion:null,
    created:new Date().toLocaleString("ar-EG")};
  saveTournament();renderTournament();
  toast("🏆 أُنشئ جدول البطولة — العب أول مباراة");
}
function renderTournament(){
  const w=$("#tourWrap");if(!w)return;
  if(!tournament){w.innerHTML='<div class="empty"><span class="big">🏆</span>لا بطولة جارية. أنشئ جدولًا من 4 أو 8 فرق وابدأ المنافسة على شاشة الفصل.</div>';return}
  const roundNames=tournament.rounds.length===3?["ربع النهائي","نصف النهائي","النهائي"]:["نصف النهائي","النهائي"];
  const board={};tournament.teams.forEach(t=>board[t]={wins:0,points:0,played:0});
  tournament.rounds.flat().forEach(m=>{
    if(m.winner&&board[m.winner])board[m.winner].wins++;
    if(m.sa!==null){if(board[m.a]){board[m.a].points+=m.sa;board[m.a].played++}
      if(board[m.b]){board[m.b].points+=m.sb;board[m.b].played++}}
  });
  const boardRows=Object.entries(board).sort((a,b)=>b[1].wins-a[1].wins||b[1].points-a[1].points);
  w.innerHTML=
    (tournament.champion?`<div class="winner">🏆 بطل البطولة: ${esc(tournament.champion)} 🎉</div>`:"")+
    tournament.rounds.map((round,ri)=>`<h3>${roundNames[ri]||"الدور "+(ri+1)}</h3>
      <div class="bracket">${round.map((m,mi)=>`<div class="match">
        <div class="team-line ${m.winner&&m.winner===m.a?"winner-line":""}"><span>🔵 ${esc(m.a||"بانتظار الفائز")}</span><b>${m.sa===null?"":m.sa}</b></div>
        <div class="vs">× ضد ×</div>
        <div class="team-line ${m.winner&&m.winner===m.b?"winner-line":""}"><span>🔴 ${esc(m.b||"بانتظار الفائز")}</span><b>${m.sb===null?"":m.sb}</b></div>
        ${m.winner?`<div class="winner-line" style="font-weight:900;margin-top:8px">✔ تأهل: ${esc(m.winner)}</div>`
          :(m.a&&m.b?`<button class="btn small" style="width:100%;margin-top:10px" data-match="${ri}:${mi}">▶ العب هذه المباراة</button>`
          :'<div class="muted" style="margin-top:8px">تُحسم بعد مباريات الدور السابق</div>')}
      </div>`).join("")}</div>`).join("")+
    `<h3>📋 لوحة صدارة البطولة</h3><div class="tablewrap"><table>
      <thead><tr><th>#</th><th>الفريق</th><th>انتصارات</th><th>مباريات</th><th>مجموع النقاط</th></tr></thead><tbody>
      ${boardRows.map(([name,v],i)=>`<tr><td>${i+1}</td><td><b>${esc(name)}</b></td>
        <td>${v.wins}</td><td>${v.played}</td><td>${v.points}</td></tr>`).join("")}
      </tbody></table></div>`;
  $$("#tourWrap [data-match]").forEach(b=>b.onclick=()=>{
    const[ri,mi]=b.dataset.match.split(":").map(Number);
    const m=tournament.rounds[ri][mi];
    pendingMatch={ri,mi};
    openGame(tournament.game);setPlayMode("class");
    $("#team1").value=m.a;$("#team2").value=m.b;
    toast("🏆 مباراة بطولة: "+m.a+" × "+m.b+" — اضغط ابدأ اللعب");
  });
}
function advanceTournament(winnerIdx){
  if(!pendingMatch||!tournament)return "";
  const{ri,mi}=pendingMatch,m=tournament.rounds[ri][mi];
  if(winnerIdx<0){pendingMatch=null;
    return "<p class=\"note\">🤝 انتهت مباراة البطولة بالتعادل — أعد لعبها من جدول البطولة لحسم التأهل.</p>"}
  m.winner=winnerIdx===0?m.a:m.b;m.sa=S.teamScores[0];m.sb=S.teamScores[1];
  let msg="<p class=\"note\">🏆 تأهل <b>"+esc(m.winner)+"</b> في البطولة";
  if(ri+1<tournament.rounds.length){
    const next=tournament.rounds[ri+1][Math.floor(mi/2)];
    if(mi%2===0)next.a=m.winner;else next.b=m.winner;
    msg+=" إلى الدور التالي.</p>";
  }else{tournament.champion=m.winner;msg+=" — وهو <b>بطل البطولة</b> 🎉</p>"}
  pendingMatch=null;saveTournament();
  return msg;
}

/* ---------- شهادة وملف نتيجة وخواتيم الجولة ---------- */
function drawCertificate(){
  const c=document.createElement("canvas");c.width=1400;c.height=990;
  const x=c.getContext("2d"),w=currentGame.world;
  const gr=x.createLinearGradient(0,0,1400,990);
  gr.addColorStop(0,"#0d1433");gr.addColorStop(1,w.sky1);
  x.fillStyle=gr;x.fillRect(0,0,1400,990);
  x.strokeStyle="#fbbf24";x.lineWidth=8;x.strokeRect(36,36,1328,918);
  x.strokeStyle="rgba(251,191,36,.5)";x.lineWidth=2;x.strokeRect(58,58,1284,874);
  x.textAlign="center";x.fillStyle="#fde68a";
  x.font="900 64px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("🎓 شهادة تقدير",700,170);
  x.fillStyle="#fff";x.font="700 34px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("تُمنح هذه الشهادة إلى البطل/ة",700,255);
  x.fillStyle="#fde68a";x.font="900 84px 'Segoe UI',Tahoma,sans-serif";
  x.fillText(S.mode==="class"?(S._winner<0?"الفريقان":S.teams[S._winner]):S.name,700,375);
  x.fillStyle="#fff";x.font="700 36px 'Segoe UI',Tahoma,sans-serif";
  x.fillText("لإتمامه جولة «"+currentGame.name+"» في منصة ألعاب برق التعليمية",700,465);
  x.font="900 52px 'Segoe UI',Tahoma,sans-serif";x.fillStyle="#a5f3fc";
  x.fillText("النقاط: "+S._recScore+"  ·  إجابات صحيحة: "+S.correct+"/6  ·  النسبة: "+S._percent+"٪",700,565);
  const stars=S._percent>=83?"⭐⭐⭐":S._percent>=50?"⭐⭐":"⭐";
  x.font="90px 'Segoe UI Emoji',sans-serif";x.fillText(stars,700,700);
  x.fillStyle="rgba(255,255,255,.92)";x.font="700 30px 'Segoe UI',Tahoma,sans-serif";
  x.fillText(new Date().toLocaleDateString("ar-EG",{year:"numeric",month:"long",day:"numeric"}),700,800);
  x.fillText("⚡ ألعاب برق التعليمية — تعلّم والعب وتألق",700,875);
  return c.toDataURL("image/png");
}
let finishTournamentMsg="";
function finishExtrasHTML(cls){
  const skills=S._skillSummary||{};
  const rows=Object.entries(skills).map(([name,v])=>{
    const t=v.c+v.w,pct=t?Math.round(v.c/t*100):0;
    return`<div class="bar-row"><span><b>🎯 ${esc(name)}</b></span>
      <span class="bar-track"><span class="bar-fill ${pct<60?"low":""}" style="display:block;width:${pct}%"></span></span>
      <b>${v.c}/${t}</b></div>`}).join("");
  return (rows?`<h3 style="text-align:center">مهارات هذه الجولة</h3>${rows}`:"")+
    `<div id="finishBadges"></div><div id="finishTourMsg"></div>`;
}
function onFinishExtras(cls,winner,percent){
  sfx("fanfare");buzz([80,60,120]);
  if(percent>=50||cls)confettiBurst();
  const fresh=checkNewBadges();
  const fb=$("#finishBadges");
  if(fb&&fresh.length)fb.innerHTML='<div class="note" style="text-align:center">🏅 شارة جديدة: '+
    fresh.map(b=>b.icon+" <b>"+esc(b.name)+"</b>").join(" · ")+"</div>";
  finishTournamentMsg=cls?advanceTournament(winner):"";
  const tm=$("#finishTourMsg");if(tm)tm.innerHTML=finishTournamentMsg;
  $("#finishTour").style.display=tournament?"":"none";
  guideSay("home",percent>=83?"أداء أسطوري يا بطل! شهادتك جاهزة للتنزيل 🎓":
    percent>=50?"جولة قوية! راجع المهارات التي تعثرت فيها وستصل للعلامة الكاملة.":
    "كل بطل يبدأ بخطوة. العب مجددًا وسأخفف الصعوبة وأعيد لك المهارات حتى تتقنها.");
  renderProfile();
}

/* ---------- تهيئة الإضافات وربط الواجهة ---------- */
function newClassCode(){
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code="";for(let i=0;i<6;i++)code+=chars[Math.floor(Math.random()*chars.length)];
  $("#classCode").value=code;return code;
}
function initExtras(){
  $$("[data-guide]").forEach(el=>el.innerHTML=guideSVG());
  applySettings();renderProfile();loadApiSettings();
  ["#hwGame","#classGame","#tourGame"].forEach(fillGameSelect);
  newClassCode();
  /* صوت وإتاحة */
  $("#soundBtn").onclick=()=>{settings.sound=!settings.sound;saveSettings();applySettings();
    if(settings.sound)sfx("click");toast(settings.sound?"🔊 المؤثرات الصوتية تعمل":"🔇 كُتمت المؤثرات الصوتية")};
  $("#musicBtn").onclick=()=>{settings.music=!settings.music;saveSettings();applySettings();
    if(settings.music){ensureAudio();startMusic();toast("🎵 الموسيقى تعمل — مولّدة محليًا دون إنترنت")}
    else toast("🎵 توقفت الموسيقى")};
  $("#a11yBtn").onclick=()=>$("#a11yModal").classList.add("on");
  $("#a11yClose").onclick=()=>$("#a11yModal").classList.remove("on");
  $("#fontUp").onclick=()=>{settings.fontScale=clamp(settings.fontScale+10,90,150);saveSettings();applySettings()};
  $("#fontDown").onclick=()=>{settings.fontScale=clamp(settings.fontScale-10,90,150);saveSettings();applySettings()};
  const tog=(id,key,msg)=>{$(id).onclick=()=>{settings[key]=!settings[key];saveSettings();applySettings();toast(msg(settings[key]))}};
  tog("#hcToggle","contrast",on=>on?"تباين عالٍ: تشغيل":"تباين عالٍ: إيقاف");
  tog("#rmToggle","reduceMotion",on=>on?"تقليل الحركة: تشغيل":"تقليل الحركة: إيقاف");
  tog("#ttsToggle","tts",on=>on?"القراءة الصوتية التلقائية: تشغيل":"القراءة الصوتية التلقائية: إيقاف");
  tog("#vibToggle","vibrate",on=>on?"اهتزاز الجوال: تشغيل":"اهتزاز الجوال: إيقاف");
  tog("#sndToggle","sound",on=>on?"المؤثرات الصوتية: تشغيل":"المؤثرات الصوتية: إيقاف");
  $("#qReadBtn").onclick=readQuestionAloud;
  /* تبويبات الاستوديو */
  $$("[data-aitab]").forEach(b=>b.onclick=()=>{
    $$("[data-aitab]").forEach(x=>x.classList.toggle("on",x===b));
    $$(".tabpane").forEach(p=>p.classList.toggle("on",p.id==="aitab-"+b.dataset.aitab));
  });
  /* أ) البرومبت الذكي */
  $("#genPromptBtn").onclick=()=>{
    $("#aiPromptOut").value=buildAiPrompt(aiOptions());
    toast("✨ وُلّد البرومبت — انسخه إلى أي ذكاء اصطناعي ثم الصق نتيجته هنا")};
  $("#copyAiPrompt").onclick=()=>{
    if(!$("#aiPromptOut").value)$("#aiPromptOut").value=buildAiPrompt(aiOptions());
    copyText($("#aiPromptOut").value,"📋 نُسخ البرومبت الذكي")};
  $("#aiPreviewBtn").onclick=()=>{
    const err=$("#aiPasteErr");err.style.display="none";
    const text=$("#aiPaste").value;
    if(!text.trim()){err.style.display="block";err.textContent="⚠️ الصق نتيجة الذكاء الاصطناعي أولًا.";return}
    const parsed=parseBulk(text);
    if(!parsed.out.length){err.style.display="block";
      err.innerHTML="<b>⚠️ لم أجد أسئلة سليمة في النص:</b><br>"+parsed.errs.map(esc).join("<br>");return}
    drafts=parsed.out;showDrafts("نتيجة الذكاء الاصطناعي");
    if(parsed.errs.length){err.style.display="block";
      err.innerHTML="<b>⚠️ "+parsed.errs.length+" سؤال لم يُحلَّل:</b><br>"+parsed.errs.map(esc).join("<br>")}
    toast("👁️ حُلّلت "+parsed.out.length+" أسئلة — راجعها قبل الإضافة");
  };
  /* ب) التوليد المحلي */
  $("#lessonFile").onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    f.text().then(t=>{$("#lessonText").value=t;toast("📄 حُمّل نص الدرس — اضغط توليد المسودة")})
      .catch(()=>toast("⚠️ تعذّرت قراءة الملف"));
    e.target.value="";
  };
  $("#localGenBtn").onclick=()=>{
    const err=$("#localErr"),ok=$("#localOk");
    err.style.display=ok.style.display="none";
    const text=$("#lessonText").value;
    if(text.trim().length<120){err.style.display="block";
      err.textContent="⚠️ نص الدرس قصير جدًا. الصق فقرات كاملة فيها تعريفات وجمل مكتملة (120 حرفًا على الأقل، وكلما طال كان أفضل).";return}
    const count=clamp(parseInt($("#localCount").value)||10,1,30);
    drafts=generateLocalQuestions(text,count,$("#localSkill").value.trim(),
      $("#localLesson").value.trim()||"درس المعلم",+$("#localLevel").value);
    if(!drafts.length){err.style.display="block";
      err.textContent="⚠️ لم أستخرج أسئلة من هذا النص. جرّب نصًا فيه تعريفات بصيغة «المصطلح هو…» وجمل مكتملة أطول.";return}
    ok.style.display="block";
    ok.textContent="✔ وُلّدت محليًا مسودة من "+drafts.length+" سؤالًا من نص الدرس. راجعها وحرّرها أسفل قبل الإضافة — التوليد المحلي مسودة آلية وليس بديلًا عن مراجعة المعلم.";
    showDrafts("التوليد المحلي من الدرس");
  };
  /* ج) API */
  $("#apiSaveBtn").onclick=()=>{
    store("barq_api_v1",{base:$("#apiBase").value.trim(),model:$("#apiModel").value.trim(),
      key:$("#apiKey").value.trim()});
    toast("💾 حُفظت إعدادات API على هذا الجهاز فقط")};
  $("#apiClearBtn").onclick=()=>{store("barq_api_v1",{});$("#apiKey").value="";
    toast("🗑 حُذف مفتاح API من هذا الجهاز")};
  $("#apiGenBtn").onclick=generateViaApi;
  /* الواجب المنزلي */
  $("#hwGenBtn").onclick=()=>{
    const err=$("#hwErr");err.style.display="none";
    if(!bank.length){err.style.display="block";err.textContent="⚠️ بنك الأسئلة فارغ.";return}
    const payload={v:1,kind:"hw",title:$("#hwTitle").value.trim()||"واجب برق",
      due:$("#hwDue").value||"",game:$("#hwGame").value,level:$("#hwLevel").value,
      questions:payloadQuestions($("#hwLevel").value,+$("#hwCount").value)};
    const link=buildPayloadLink($("#hwBase").value,"hw",payload);
    if(!link){err.style.display="block";
      err.textContent="⚠️ أدخل عنوان صفحتك المنشورة كاملًا بدءًا بـ https:// حيث ستضع ملف المنصة.";return}
    $("#hwOut").value=link;
    toast("🔗 وُلّد رابط الواجب ("+payload.questions.length+" سؤالًا داخل الرابط، طوله "+link.length+" حرفًا)");
  };
  $("#hwCopyBtn").onclick=()=>{
    if(!$("#hwOut").value){toast("ولّد رابط الواجب أولًا");return}
    copyText($("#hwOut").value,"📋 نُسخ رابط الواجب — أرسله لطلابك")};
  /* الفصل */
  $("#classCodeBtn").onclick=()=>{newClassCode();toast("🎲 رمز فصل جديد: "+$("#classCode").value)};
  $("#classGenBtn").onclick=()=>{
    if(!bank.length){toast("⚠️ بنك الأسئلة فارغ");return}
    const payload={v:1,kind:"class",code:$("#classCode").value||newClassCode(),
      game:$("#classGame").value,level:$("#classLevel").value,
      teams:[$("#classTeam1").value.trim()||"الفريق الأول",$("#classTeam2").value.trim()||"الفريق الثاني"],
      questions:payloadQuestions($("#classLevel").value,18)};
    const link=buildPayloadLink($("#classBase").value,"class",payload);
    if(!link){toast("⚠️ أدخل عنوان صفحتك المنشورة كاملًا بدءًا بـ https://");return}
    $("#classOut").value=link;
    toast("🔗 وُلّد رابط الفصل برمز "+payload.code);
  };
  $("#classCopyBtn").onclick=()=>{
    if(!$("#classOut").value){toast("ولّد رابط الفصل أولًا");return}
    copyText($("#classOut").value,"📋 نُسخ رابط الفصل")};
  /* البطولة */
  $("#tourCreateBtn").onclick=createTournament;
  $("#tourClearBtn").onclick=()=>askConfirm("إنهاء البطولة الحالية وحذف جدولها؟",()=>{
    tournament=null;pendingMatch=null;saveTournament();renderTournament();toast("🗑 انتهت البطولة")});
  renderTournament();
  /* التحليلات */
  $("#analyticsCsv").onclick=exportAnalyticsCsv;
  $("#analyticsReport").onclick=downloadAnalyticsReport;
  $("#clearAnswers").onclick=()=>askConfirm(
    "مسح سجل الإجابات ("+answerLog.length+" إجابة) الذي تُبنى عليه التحليلات؟",()=>{
      answerLog=[];saveAnswers();renderAnalytics();renderProfile();toast("🗑 مُسح سجل الإجابات")});
  /* شهادة وملف نتيجة */
  $("#dlCert").onclick=()=>{
    if(!S)return;const a=document.createElement("a");
    a.href=drawCertificate();a.download="barq-certificate.png";a.click();
    toast("🎓 تُنزَّل شهادة التقدير PNG")};
  $("#dlResultFile").onclick=()=>{
    if(!S)return;
    const lines=["⚡ نتيجة طالب — ألعاب برق التعليمية",
      "الاسم: "+(S.mode==="class"?S.teams.join(" × "):S.name),
      "اللعبة: "+currentGame.name,
      "النقاط: "+S._recScore,"إجابات صحيحة: "+S.correct+"/6",
      "إجابات خاطئة: "+S.wrong,"النسبة: "+S._percent+"٪",
      "التاريخ: "+new Date().toLocaleString("ar-EG"),"",
      "مهارات الجولة:"].concat(Object.entries(S._skillSummary||{})
        .map(([n,v])=>"- "+n+": "+v.c+" صحيحة، "+v.w+" خاطئة"));
    download("barq-result.txt",lines.join("\n"));
    toast("📄 نُزّل ملف النتيجة — أرسله إلى معلمك")};
  $("#finishTour").onclick=()=>closeFinishTo(()=>{S=null;showView("class")});
}


/* ================= الأكثر انتشارًا: محركات الآليات الجديدة ================= */
const CANDIES=["🍬","🍋","🍓","🍇","🍊","🫐"];
MODES.match3={
 init(G){G.target=10;G.n=6;G.cell=76;G.ox=W/2-G.n*G.cell/2;G.oy=56;G.sel=null;G.p.x=W/2;G.p.y=270;
  do{G.board=Array.from({length:G.n*G.n},()=>irnd(0,5))}while(this.matches().length)},
 matches(){const n=G.n,b=G.board,out=new Set();
  for(let r=0;r<n;r++)for(let c=0;c<n-2;c++){const v=b[r*n+c];
    if(v===b[r*n+c+1]&&v===b[r*n+c+2]){out.add(r*n+c);out.add(r*n+c+1);out.add(r*n+c+2)}}
  for(let c=0;c<n;c++)for(let r=0;r<n-2;r++){const v=b[r*n+c];
    if(v===b[(r+1)*n+c]&&v===b[(r+2)*n+c]){out.add(r*n+c);out.add((r+1)*n+c);out.add((r+2)*n+c)}}
  return[...out]},
 resolve(){let m=this.matches(),rounds=0;
  while(m.length&&rounds<8){rounds++;
    m.forEach(i=>{const c=i%G.n,r=Math.floor(i/G.n);
      burst(G.ox+c*G.cell+G.cell/2,G.oy+r*G.cell+G.cell/2,"#f472b6")});
    addPoints(m.length*15,W/2,70,"🍬 مطابقة ×"+m.length+" +"+(m.length*15));actionDone(1);
    m.forEach(i=>G.board[i]=-1);
    for(let c=0;c<G.n;c++){const col=[];
      for(let r=G.n-1;r>=0;r--)if(G.board[r*G.n+c]>=0)col.push(G.board[r*G.n+c]);
      for(let r=G.n-1;r>=0;r--)G.board[r*G.n+c]=col[G.n-1-r]??irnd(0,5);}
    m=this.matches();}
  if(rounds>1)showMsg("🔥 سلسلة مطابقات ×"+rounds+"!")},
 update(dt){G.taps.forEach(t=>{
   const c=Math.floor((t.x-G.ox)/G.cell),r=Math.floor((t.y-G.oy)/G.cell);
   if(c<0||c>=G.n||r<0||r>=G.n)return;const i=r*G.n+c;
   if(G.sel===null){G.sel=i;return}
   const sc=G.sel%G.n,sr=Math.floor(G.sel/G.n);
   if(Math.abs(sc-c)+Math.abs(sr-r)===1){
     [G.board[G.sel],G.board[i]]=[G.board[i],G.board[G.sel]];
     if(this.matches().length)this.resolve();
     else{[G.board[G.sel],G.board[i]]=[G.board[i],G.board[G.sel]];
       showMsg("🍋 لا مطابقة هنا — جرّب تبديلًا آخر",1400)}
     G.sel=null;
   }else G.sel=i;});},
 draw(){drawBG(0);
  G.board.forEach((v,i)=>{const c=i%G.n,r=Math.floor(i/G.n);
    const x=G.ox+c*G.cell+5,y=G.oy+r*G.cell+5;
    ctx.fillStyle=G.sel===i?"rgba(251,191,36,.55)":"rgba(0,0,0,.38)";
    ctx.strokeStyle=G.sel===i?"#fbbf24":"rgba(255,255,255,.35)";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(x,y,G.cell-10,G.cell-10,16);ctx.fill();ctx.stroke();
    drawEmoji(CANDIES[v],x+G.cell/2-5,y+G.cell/2-5,50)});
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("بدّل قطعتين متجاورتين لتطابق 3 حلوى أو أكثر 🍬",W/2,38)}};
MODES.snake={
 init(G){G.target=12;G.cols=24;G.rows=13;G.cell=40;G.ox=(W-G.cols*G.cell)/2;G.oy=34;
  this.reset()},
 reset(){G.snake=[{x:8,y:6},{x:7,y:6},{x:6,y:6}];G.dir={x:1,y:0};G.nextDir={x:1,y:0};
  G.tick=0;this.food();G.p.x=340;G.p.y=270},
 food(){do{G.food={x:irnd(0,G.cols-1),y:irnd(0,G.rows-1)}}
   while(G.snake.some(s=>s.x===G.food.x&&s.y===G.food.y))},
 update(dt){const mv=moveAxis();
  if(mv.x&&G.dir.x===0)G.nextDir={x:mv.x,y:0};
  if(mv.y&&G.dir.y===0)G.nextDir={x:0,y:mv.y};
  G.taps.forEach(t=>{const h=G.snake[0];
    const hx=G.ox+h.x*G.cell,hy=G.oy+h.y*G.cell;
    if(Math.abs(t.x-hx)>Math.abs(t.y-hy)){if(G.dir.x===0)G.nextDir={x:t.x>hx?1:-1,y:0}}
    else if(G.dir.y===0)G.nextDir={x:0,y:t.y>hy?1:-1}});
  G.tick-=dt;if(G.tick>0)return;G.tick=G.boostT>0?.11:.16;G.dir=G.nextDir;
  const head={x:G.snake[0].x+G.dir.x,y:G.snake[0].y+G.dir.y};
  if(head.x<0||head.y<0||head.x>=G.cols||head.y>=G.rows||
     G.snake.some(s=>s.x===head.x&&s.y===head.y)){
    hitPlayer(25,W/2,120);showMsg("🐍 اصطدمت! أفعى جديدة تبدأ");this.reset();return}
  G.snake.unshift(head);
  if(head.x===G.food.x&&head.y===G.food.y){
    addPoints(30,G.ox+head.x*G.cell,G.oy+head.y*G.cell-24,"🍎 +30");actionDone(1);
    burst(G.ox+head.x*G.cell+20,G.oy+head.y*G.cell+20,"#f87171");this.food();
  }else G.snake.pop();
  G.p.x=G.ox+head.x*G.cell+20;G.p.y=G.oy+head.y*G.cell+20;},
 draw(){drawBG(0);
  ctx.fillStyle="rgba(0,0,0,.4)";ctx.fillRect(G.ox-6,G.oy-6,G.cols*G.cell+12,G.rows*G.cell+12);
  drawEmoji("🍎",G.ox+G.food.x*G.cell+20,G.oy+G.food.y*G.cell+20,36);
  G.snake.forEach((s,i)=>{ctx.fillStyle=i===0?"#22c55e":"#16a34a";
    ctx.beginPath();ctx.roundRect(G.ox+s.x*G.cell+3,G.oy+s.y*G.cell+3,G.cell-6,G.cell-6,12);ctx.fill();
    if(i===0)drawEmoji("🐍",G.ox+s.x*G.cell+20,G.oy+s.y*G.cell+20,34)});
  ctx.fillStyle="#fff";ctx.font="800 21px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("كُل التفاح 🍎 لتنمو — الطول: "+G.snake.length,W/2,26)}};
MODES.cells={
 init(G){G.target=14;G.p.x=W/2;G.p.y=270;G.p.r=34;G.spawnT=0},
 update(dt){const p=G.p,mv=moveAxis();
  p.x=clamp(p.x+mv.x*330*spd()*dt,40,W-40);p.y=clamp(p.y+mv.y*330*spd()*dt,56,H-96);
  if(G.pointer.down){p.x+=(G.pointer.x-p.x)*Math.min(1,dt*4);p.y+=(G.pointer.y-p.y)*Math.min(1,dt*4)}
  G.spawnT-=dt;
  if(G.spawnT<=0){G.spawnT=.55;const big=Math.random()<.34;
    const r=big?rnd(p.r+10,p.r+34):rnd(13,Math.max(16,p.r-8));
    spawnEnt(big?"foe":"item",big?"🔴":"⭐",rnd(40,W-40),rnd(70,H-110),
      rnd(-70,70),rnd(-55,55),{r,size:r*1.7})}
  stepEnts(dt);
  G.ents.forEach(e=>{if(Math.hypot(e.x-p.x,e.y-p.y)<p.r+e.r*.7){e.dead=true;
    if(e.kind==="item"){p.r=Math.min(86,p.r+2.4);collect(e.x,e.y,20)}
    else{p.r=Math.max(26,p.r-9);hitPlayer(25,e.x,e.y);showMsg("🔴 خلية أكبر التهمت جزءًا منك!")}}});},
 draw(){drawBG(G.t*40);
  G.ents.forEach(e=>{ctx.save();ctx.globalAlpha=.9;
    ctx.fillStyle=e.kind==="foe"?"rgba(225,29,72,.75)":"rgba(52,211,153,.8)";
    ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=3;ctx.stroke();ctx.restore();
    drawEmoji(e.emoji,e.x,e.y,Math.max(24,e.r))});
  const p=G.p;ctx.save();
  ctx.fillStyle="rgba(37,99,235,.9)";ctx.shadowColor="#22d3ee";ctx.shadowBlur=22;
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();ctx.restore();
  drawEmoji("🔵",p.x,p.y,p.r*1.25);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("التهم الأخضر الأصغر ⭐ وتفادَ الأحمر الأكبر 🔴 — حجمك: "+Math.round(p.r),W/2,40)}};
MODES.blocks={
 init(G){G.target=8;G.cols=8;G.rows=10;G.cell=46;G.ox=W/2-G.cols*G.cell/2;G.oy=44;
  G.grid=Array(G.cols*G.rows).fill(0);G.fall=0;G.p.x=W/2;G.p.y=270;this.newPiece()},
 newPiece(){G.piece={c:irnd(0,G.cols-1),r:0,color:irnd(1,5)}},
 land(){const p=G.piece;G.grid[p.r*G.cols+p.c]=p.color;
  let cleared=0;
  for(let r=G.rows-1;r>=0;r--){
    if([...Array(G.cols)].every((_,c)=>G.grid[r*G.cols+c]>0)){
      cleared++;G.grid.splice(r*G.cols,G.cols);
      G.grid.unshift(...Array(G.cols).fill(0));r++;}}
  if(cleared){addPoints(cleared*80,W/2,70,"🧱 صف كامل! +"+(cleared*80));
    actionDone(cleared);burst(W/2,300,"#fbbf24");showMsg("🎉 مسحت "+cleared+" صف!")}
  else actionDone(.25);
  if(G.grid.slice(0,G.cols).some(v=>v>0)){
    hitPlayer(25,W/2,110);showMsg("🧱 امتلأ البرج! لوحة جديدة");
    G.grid=Array(G.cols*G.rows).fill(0)}
  this.newPiece()},
 update(dt){const mv=moveAxis();G.moveCool=(G.moveCool||0)-dt;
  if(mv.x&&G.moveCool<=0){G.piece.c=clamp(G.piece.c+mv.x,0,G.cols-1);G.moveCool=.16}
  G.taps.forEach(t=>{const c=Math.floor((t.x-G.ox)/G.cell);
    if(c>=0&&c<G.cols)G.piece.c=c});
  G.fall-=dt;const speed=(key("arrowdown","s")||G.actionQueued)?.045:.42;
  if(G.fall<=0){G.fall=speed;const p=G.piece;
    if(p.r>=G.rows-1||G.grid[(p.r+1)*G.cols+p.c]>0)this.land();else p.r++}},
 draw(){drawBG(0);const cols=["","#f59e0b","#22d3ee","#f472b6","#34d399","#a78bfa"];
  ctx.fillStyle="rgba(0,0,0,.45)";ctx.fillRect(G.ox-8,G.oy-8,G.cols*G.cell+16,G.rows*G.cell+16);
  const cellDraw=(c,r,v,alpha)=>{ctx.save();ctx.globalAlpha=alpha||1;ctx.fillStyle=cols[v];
    ctx.strokeStyle="rgba(0,0,0,.4)";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(G.ox+c*G.cell+3,G.oy+r*G.cell+3,G.cell-6,G.cell-6,9);
    ctx.fill();ctx.stroke();ctx.restore()};
  G.grid.forEach((v,i)=>{if(v)cellDraw(i%G.cols,Math.floor(i/G.cols),v)});
  cellDraw(G.piece.c,G.piece.r,G.piece.color);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("حرّك الكتلة ←→ أو انقر عمودًا، وأكمل صفًا كاملًا لمسحه 🧱",W/2,30)}};
const WORD_BANK=[["برق","ما يلمع في السماء وقت المطر"],["كتاب","نقرأ فيه الدروس"],["شمس","تشرق في النهار"],["قمر","يضيء الليل"],["بحر","ماء واسع مالح"],["جبل","مرتفع عالٍ من الأرض"],["نهر","ماء يجري بين الضفاف"],["مدرسة","مكان التعلم"],["حديقة","مكان فيه أشجار وأزهار"],["سفينة","تسير في البحر"]];
MODES.wordsearch={
 init(G){G.target=6;G.n=8;G.cell=58;G.ox=W/2-G.n*G.cell/2;G.oy=64;G.p.x=W/2;G.p.y=270;this.newWord()},
 newWord(){const[wf]=shuffle(WORD_BANK);G.word=wf[0];G.clue=wf[1];G.found=0;
  const letters="ابتثجحخدذرزسشصضطظعغفقكلمنهوية";
  G.grid=Array.from({length:G.n*G.n},()=>letters[irnd(0,letters.length-1)]);
  G.row=irnd(0,G.n-1);G.start=irnd(0,G.n-G.word.length);
  [...G.word].forEach((ch,i)=>G.grid[G.row*G.n+G.start+i]=ch);
  G.marked=new Set()},
 update(dt){G.taps.forEach(t=>{
   const c=Math.floor((t.x-G.ox)/G.cell),r=Math.floor((t.y-G.oy)/G.cell);
   if(c<0||c>=G.n||r<0||r>=G.n)return;
   const needC=G.start+G.found;
   if(r===G.row&&c===needC){G.marked.add(r*G.n+c);G.found++;
     burst(G.ox+c*G.cell+29,G.oy+r*G.cell+29,"#34d399");
     if(G.found>=G.word.length){addPoints(70,W/2,60,"🔤 وجدت «"+G.word+"» +70");
       actionDone(1);showMsg("🎉 وجدت الكلمة: "+G.word);this.newWord()}}
   else{hitPlayer(8,t.x,t.y);showMsg("🔤 ليس هذا الحرف التالي — ابحث عن «"+G.word[G.found]+"»",1500)}});},
 draw(){drawBG(0);
  G.grid.forEach((ch,i)=>{const c=i%G.n,r=Math.floor(i/G.n);
    const x=G.ox+c*G.cell+4,y=G.oy+r*G.cell+4;
    ctx.fillStyle=G.marked.has(i)?"rgba(52,211,153,.65)":"rgba(0,0,0,.42)";
    ctx.strokeStyle=G.marked.has(i)?"#34d399":"rgba(255,255,255,.35)";ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(x,y,G.cell-8,G.cell-8,12);ctx.fill();ctx.stroke();
    ctx.fillStyle="#fff";ctx.font="900 30px 'Segoe UI',Tahoma";ctx.textAlign="center";
    ctx.textBaseline="middle";ctx.fillText(ch,x+G.cell/2-4,y+G.cell/2-2)});
  ctx.fillStyle="#fff";ctx.font="900 26px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("ابحث عن كلمة من "+G.word.length+" حروف: "+G.clue,W/2,40);
  ctx.font="800 22px 'Segoe UI',Tahoma";ctx.fillStyle="#fde68a";
  ctx.fillText("وجدت "+G.found+" من "+G.word.length+" حروف — انقرها بالترتيب",W/2,H-26)}};
MODES.crossword={
 init(G){G.target=6;G.p.x=W/2;G.p.y=270;this.newWord()},
 newWord(){const[wf]=shuffle(WORD_BANK);G.word=wf[0];G.clue=wf[1];G.filled=[];
  const extra="ابتثجحخدذرزسشصضطظعغفقكلمنهوية";
  const tiles=[...G.word];
  while(tiles.length<G.word.length+4)tiles.push(extra[irnd(0,extra.length-1)]);
  G.tiles=shuffle(tiles).map(ch=>({ch,used:false}))},
 update(dt){G.taps.forEach(t=>{
   const tw=74,gap=10,total=G.tiles.length*(tw+gap)-gap,x0=W/2-total/2,y=392;
   const i=Math.floor((t.x-x0)/(tw+gap));
   if(t.y<y||t.y>y+tw||i<0||i>=G.tiles.length)return;
   const tile=G.tiles[i];if(tile.used)return;
   if(tile.ch===G.word[G.filled.length]){tile.used=true;G.filled.push(tile.ch);
     burst(x0+i*(tw+gap)+tw/2,y,"#34d399");
     if(G.filled.length>=G.word.length){
       addPoints(70,W/2,120,"✏️ «"+G.word+"» +70");actionDone(1);
       showMsg("🎉 أحسنت! الكلمة هي "+G.word);this.newWord()}}
   else{hitPlayer(8,t.x,t.y);showMsg("✏️ حرف غير صحيح في هذا الموضع",1400)}});},
 draw(){drawBG(0);
  ctx.fillStyle="#fff";ctx.font="900 30px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("✏️ التلميح: "+G.clue,W/2,86);
  const bw=84,gap=12,total=G.word.length*(bw+gap)-gap,x0=W/2-total/2;
  [...G.word].forEach((ch,i)=>{const x=x0+i*(bw+gap);
    ctx.fillStyle=G.filled[i]?"rgba(52,211,153,.6)":"rgba(0,0,0,.45)";
    ctx.strokeStyle=i===G.filled.length?"#fbbf24":"rgba(255,255,255,.5)";ctx.lineWidth=4;
    ctx.beginPath();ctx.roundRect(x,150,bw,bw,16);ctx.fill();ctx.stroke();
    if(G.filled[i]){ctx.fillStyle="#fff";ctx.font="900 52px 'Segoe UI',Tahoma";
      ctx.textBaseline="middle";ctx.fillText(G.filled[i],x+bw/2,150+bw/2)}});
  const tw=74,tgap=10,ttotal=G.tiles.length*(tw+tgap)-tgap,tx0=W/2-ttotal/2;
  G.tiles.forEach((tile,i)=>{const x=tx0+i*(tw+tgap);
    ctx.fillStyle=tile.used?"rgba(255,255,255,.12)":"rgba(251,191,36,.85)";
    ctx.beginPath();ctx.roundRect(x,392,tw,tw,16);ctx.fill();
    if(!tile.used){ctx.fillStyle="#451a03";ctx.font="900 44px 'Segoe UI',Tahoma";
      ctx.textBaseline="middle";ctx.fillText(tile.ch,x+tw/2,392+tw/2)}});
  ctx.fillStyle="#fde68a";ctx.font="800 22px 'Segoe UI',Tahoma";
  ctx.fillText("انقر الحروف بالترتيب لتكوين الكلمة",W/2,330)}};
MODES.archery={
 init(G){G.target=10;G.p.x=150;G.p.y=290;G.arrow=null;G.shots=0},
 update(dt){G.targetY=270+Math.sin(G.t*1.7)*150;G.targetX=790;
  if((G.actionQueued||key(" "))&&!G.arrow){
    G.arrow={x:205,y:G.p.y,vx:820,vy:rnd(-14,14)};G.shots++}
  if(G.arrow){const a=G.arrow;a.x+=a.vx*dt;a.y+=a.vy*dt;
    if(a.x>=G.targetX-14){const d=Math.abs(a.y-G.targetY);
      const pts=d<26?80:d<58?50:d<96?25:0;
      if(pts){addPoints(pts,G.targetX,G.targetY-90,"🏹 +"+pts);actionDone(1);
        burst(G.targetX,G.targetY,"#fbbf24");
        showMsg(d<26?"🎯 إصابة في القلب!":d<58?"🏹 إصابة رائعة!":"🏹 أصبت الهدف")}
      else{hitPlayer(10,G.targetX,G.targetY);showMsg("🏹 أخطأت الهدف — راقب حركته")}
      G.arrow=null;}}},
 draw(){drawBG(G.t*30);
  ctx.strokeStyle="#92400e";ctx.lineWidth=10;ctx.beginPath();
  ctx.arc(150,290,86,-1.15,1.15);ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=3;ctx.beginPath();
  ctx.moveTo(150+Math.cos(-1.15)*86,290+Math.sin(-1.15)*86);
  ctx.lineTo(150+Math.cos(1.15)*86,290+Math.sin(1.15)*86);ctx.stroke();
  drawEmoji("🧍",108,356,72);
  [[96,"#f8fafc"],[66,"#38bdf8"],[40,"#f472b6"],[20,"#fbbf24"]].forEach(([r,c])=>{
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(G.targetX,G.targetY,r,0,7);ctx.fill();
    ctx.strokeStyle="rgba(0,0,0,.35)";ctx.lineWidth=3;ctx.stroke()});
  drawEmoji("🎯",G.targetX,G.targetY,44);
  if(G.arrow){ctx.strokeStyle="#fde68a";ctx.lineWidth=6;ctx.beginPath();
    ctx.moveTo(G.arrow.x-52,G.arrow.y);ctx.lineTo(G.arrow.x,G.arrow.y);ctx.stroke();
    drawEmoji("🏹",G.arrow.x+8,G.arrow.y,34)}
  else drawEmoji("➡️",236,290,40);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("انقر أو مسافة لإطلاق السهم حين يمر الهدف أمامك 🎯",W/2,42)}};
MODES.bowling={
 init(G){G.target=6;G.state="aim";G.ball={x:W/2,y:452};G.p.x=W/2;G.p.y=452;this.pins()},
 pins(){G.pinList=[];const rows=[1,2,3,4];
  rows.forEach((n,r)=>{for(let i=0;i<n;i++)
    G.pinList.push({x:W/2+(i-(n-1)/2)*56,y:118+r*44,down:false})})},
 update(dt){const b=G.ball;
  if(G.state==="aim"){b.x=clamp(b.x+moveAxis().x*380*dt,250,W-250);
    if(G.pointer.down)b.x=clamp(G.pointer.x,250,W-250);
    if(G.actionQueued||key(" "))G.state="roll"}
  else{b.y-=520*dt;
    G.pinList.forEach(pn=>{if(!pn.down&&Math.hypot(pn.x-b.x,pn.y-b.y)<46){
      pn.down=true;burst(pn.x,pn.y,"#f8fafc")}});
    if(b.y<76){const down=G.pinList.filter(p=>p.down).length;
      const pts=down*12+(down===10?60:0);
      addPoints(pts,W/2,90,(down===10?"🎳 سترايك! ":"🎳 أسقطت "+down+" ")+"+"+pts);
      actionDone(1);showMsg(down===10?"🎳 سترايك! كل القوارير سقطت":"🎳 أسقطت "+down+" من 10");
      G.state="aim";b.x=W/2;b.y=452;this.pins()}}
  G.p.x=b.x;G.p.y=b.y;},
 draw(){drawBG(0);
  ctx.fillStyle="#b45309";ctx.fillRect(210,54,W-420,H-118);
  ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=3;
  for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(210+i*(W-420)/6,54);
    ctx.lineTo(210+i*(W-420)/6,H-64);ctx.stroke()}
  G.pinList.forEach(pn=>drawEmoji(pn.down?"💥":"🎳",pn.x,pn.y,pn.down?34:52,pn.down?.55:1));
  drawEmoji("🎳",G.ball.x,G.ball.y,64);
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText(G.state==="aim"?"حرّك ←→ للتصويب ثم انقر أو مسافة للدحرجة":"🎳 الكرة تتدحرج…",W/2,36)}};
MODES.golf={
 init(G){G.target=5;G.state="angle";G.ball={x:150,y:430,vx:0,vy:0};G.hole={x:rnd(650,850),y:rnd(300,440)};
  G.p.x=150;G.p.y=430;G.strokes=0},
 update(dt){const b=G.ball;
  if(G.state==="angle"){G.ang=-.35+Math.sin(G.t*2.2)*.55;
    if(G.actionQueued||key(" "))G.state="power"}
  else if(G.state==="power"){G.power=.25+Math.abs(Math.sin(G.t*3.1))*.75;
    if(G.actionQueued||key(" ")){const sp=340+G.power*620;
      b.vx=Math.cos(G.ang)*sp;b.vy=Math.sin(G.ang)*sp;G.state="roll";G.strokes++}}
  else{b.vy+=760*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.y>452){b.y=452;b.vy*=-.42;b.vx*=.78;if(Math.abs(b.vy)<60)b.vy=0}
    if(b.x<36){b.x=36;b.vx*=-.6}if(b.x>W-36){b.x=W-36;b.vx*=-.6}
    if(Math.hypot(b.x-G.hole.x,b.y-G.hole.y)<30&&Math.hypot(b.vx,b.vy)<430){
      const pts=Math.max(30,110-G.strokes*15);
      addPoints(pts,G.hole.x,G.hole.y-70,"⛳ في الحفرة! +"+pts);actionDone(1);
      burst(G.hole.x,G.hole.y,"#34d399");showMsg("⛳ أحسنت! أدخلتها في "+G.strokes+" ضربات");
      b.x=150;b.y=430;b.vx=b.vy=0;G.strokes=0;
      G.hole={x:rnd(650,850),y:rnd(300,440)};G.state="angle";return}
    if(Math.abs(b.vx)<14&&b.y>=452&&b.vy===0){G.state="angle";
      showMsg("⛳ ضربة أخرى نحو الحفرة")}}
  G.p.x=b.x;G.p.y=b.y;},
 draw(){drawBG(0);
  ctx.fillStyle="#15803d";ctx.fillRect(0,452,W,H-452);
  ctx.fillStyle="#052e16";ctx.beginPath();ctx.ellipse(G.hole.x,458,30,11,0,0,7);ctx.fill();
  ctx.strokeStyle="#f8fafc";ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(G.hole.x,458);ctx.lineTo(G.hole.x,G.hole.y-70);ctx.stroke();
  drawEmoji("🚩",G.hole.x+24,G.hole.y-72,44);
  if(G.state!=="roll"){const b=G.ball;
    ctx.strokeStyle="#fbbf24";ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();
    ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+Math.cos(G.ang||-.35)*150,b.y+Math.sin(G.ang||-.35)*150);
    ctx.stroke();ctx.setLineDash([]);
    if(G.state==="power"){ctx.fillStyle="rgba(0,0,0,.5)";ctx.fillRect(W/2-160,60,320,24);
      ctx.fillStyle="#f59e0b";ctx.fillRect(W/2-160,60,320*(G.power||0),24)}}
  drawEmoji("🏌️",G.ball.x-44,420,64);
  ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(G.ball.x,G.ball.y,15,0,7);ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,.4)";ctx.stroke();
  ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText(G.state==="angle"?"انقر لتثبيت زاوية الضربة ⛳":
    G.state==="power"?"انقر لتثبيت القوة":"⛳ الكرة تطير…",W/2,40)}};
MODES.slide={
 init(G){G.target=5;G.n=3;G.cell=128;G.ox=W/2-G.n*G.cell/2;G.oy=82;G.p.x=W/2;G.p.y=270;
  G.tiles=[1,2,3,4,5,6,7,8,0];G.moves=0;
  let last=-1;
  for(let k=0;k<60;k++){const blank=G.tiles.indexOf(0);
    const opts=this.neighbors(blank).filter(i=>i!==last);
    const pickI=opts[irnd(0,opts.length-1)];
    [G.tiles[blank],G.tiles[pickI]]=[G.tiles[pickI],G.tiles[blank]];last=blank}
  if(this.solved())this.init(G)},
 neighbors(i){const c=i%G.n,r=Math.floor(i/G.n),out=[];
  if(c>0)out.push(i-1);if(c<G.n-1)out.push(i+1);
  if(r>0)out.push(i-G.n);if(r<G.n-1)out.push(i+G.n);return out},
 solved(){return G.tiles.every((v,i)=>v===(i+1)%9)},
 correctCount(){return G.tiles.filter((v,i)=>v!==0&&v===i+1).length},
 update(dt){G.taps.forEach(t=>{
   const c=Math.floor((t.x-G.ox)/G.cell),r=Math.floor((t.y-G.oy)/G.cell);
   if(c<0||c>=G.n||r<0||r>=G.n)return;const i=r*G.n+c,blank=G.tiles.indexOf(0);
   if(!this.neighbors(blank).includes(i)){showMsg("🧩 حرّك قطعة مجاورة للمربع الفارغ",1300);return}
   [G.tiles[blank],G.tiles[i]]=[G.tiles[i],G.tiles[blank]];G.moves++;
   const cc=this.correctCount();
   G.progress=clamp(Math.max(G.progress,cc/16),0,1);
   if(this.solved()){const pts=Math.max(50,160-G.moves*2);
     addPoints(pts,W/2,64,"🧩 اكتملت الصورة! +"+pts);actionDone(2);
     burst(W/2,270,"#fbbf24");showMsg("🎉 رتّبت الصورة في "+G.moves+" حركة!");
     setTimeout(()=>{if(G&&G.mode==="slide")this.init(G)},900)}});},
 draw(){drawBG(0);const icons=["","🌟","🌙","☀️","🌈","⚡","🍎","🦋","🚀"];
  G.tiles.forEach((v,i)=>{const c=i%G.n,r=Math.floor(i/G.n);
    const x=G.ox+c*G.cell+6,y=G.oy+r*G.cell+6;
    if(v===0){ctx.fillStyle="rgba(0,0,0,.35)";
      ctx.beginPath();ctx.roundRect(x,y,G.cell-12,G.cell-12,18);ctx.fill();return}
    const ok=v===i+1;
    ctx.fillStyle=ok?"rgba(52,211,153,.75)":"rgba(251,191,36,.88)";
    ctx.strokeStyle=ok?"#34d399":"#f59e0b";ctx.lineWidth=4;
    ctx.beginPath();ctx.roundRect(x,y,G.cell-12,G.cell-12,18);ctx.fill();ctx.stroke();
    drawEmoji(icons[v],x+G.cell/2-6,y+G.cell/2-22,56);
    ctx.fillStyle="#451a03";ctx.font="900 30px 'Segoe UI',Tahoma";ctx.textAlign="center";
    ctx.fillText(v,x+G.cell/2-6,y+G.cell-38)});
  ctx.fillStyle="#fff";ctx.font="800 22px 'Segoe UI',Tahoma";ctx.textAlign="center";
  ctx.fillText("رتّب القطع 1 إلى 8 — الصحيحة خضراء · الحركات: "+G.moves,W/2,52)}};

/* ================= معالج إعداد الأسئلة ================= */
const WZ_COUNTRIES=["مصر","السعودية","الإمارات","الكويت","قطر","عُمان","الأردن","فلسطين","العراق","المغرب","الجزائر","تونس","ليبيا","السودان","اليمن","سوريا","لبنان","البحرين","موريتانيا","منهج عام"];
const WZ_GRADES={"روضة":["المستوى الأول","المستوى الثاني","المستوى الثالث"],
 "ابتدائية":["الصف الأول الابتدائي","الصف الثاني الابتدائي","الصف الثالث الابتدائي","الصف الرابع الابتدائي","الصف الخامس الابتدائي","الصف السادس الابتدائي"],
 "إعدادية / متوسطة":["الصف الأول الإعدادي / المتوسط","الصف الثاني الإعدادي / المتوسط","الصف الثالث الإعدادي / المتوسط"],
 "ثانوية":["الصف الأول الثانوي","الصف الثاني الثانوي","الصف الثالث الثانوي"]};
let wzLastQuestions=[];
function wzGame(){return gameById($("#wzMech").value+"-"+$("#wzWorld").value)||currentGame}
function wzMeta(){const g=wzGame();return{game:g,gameId:g.id,gameName:g.name,
 country:$("#wzCountry").value,stage:$("#wzStage").value,grade:$("#wzGrade").value,
 subject:$("#wzSubject").value,lesson:$("#wzLesson").value.trim(),
 skill:$("#wzSkill").value.trim(),count:clamp(parseInt($("#wzCount").value)||12,1,40),
 level:$("#wzLevel").value,bloom:$("#wzBloom").value}}
function wzSummary(){const m=wzMeta();
 $("#wzSummary").innerHTML="🎮 اللعبة: <b>"+esc(m.gameName)+"</b> · 🌍 "+esc(m.country)+
  " · 🎓 "+esc(m.stage)+" — "+esc(m.grade)+" · 📚 "+esc(m.subject)+
  (m.lesson?" · 📖 الدرس: <b>"+esc(m.lesson)+"</b>":" · ⚠️ اكتب اسم الدرس كاملًا")+
  " · ❓ "+m.count+" سؤالًا"+(m.skill?" · 🎯 "+esc(m.skill):"")}
function wzErr(msg){const e=$("#wzErr");e.style.display=msg?"block":"none";
 if(msg)e.innerHTML="⚠️ "+msg}
function wzOk(msg){const e=$("#wzOk");e.style.display=msg?"block":"none";
 if(msg)e.innerHTML="✔ "+msg}
function wzValidate(){const m=wzMeta();
 if(!m.lesson){wzErr("اكتب <b>اسم الدرس كاملًا</b> أولًا في الخطوة 3.");$("#wzLesson").focus();return null}
 wzErr("");return m}
function wzTag(list,m){return list.map(q=>normQ(Object.assign({},q,{
 lesson:m.lesson,subject:m.subject,country:m.country,stage:m.stage,grade:m.grade,
 gameId:m.gameId,gameName:m.gameName,
 skill:q.skill&&q.skill!=="مهارة عامة"?q.skill:(m.skill||q.skill),
 level:m.level==="mix"?q.level:+m.level,bloom:m.bloom==="mix"?q.bloom:m.bloom})))}
function wzShowDrafts(list,label,m){
 if(!list.length){wzErr("لم أجد أسئلة سليمة. راجع الصيغة وحاول مجددًا.");return}
 drafts=wzTag(list,m);
 window.__draftAfterCommit=wzAfterCommit;
 wzOk("حُلّلت <b>"+drafts.length+"</b> مسودة موسومة باللعبة والبلد والمرحلة والصف والدرس. راجعها وحرّرها أسفل، ثم احفظها في البنك.");
 showDrafts(label,"#wzDraftArea");
 $$("#view-wizard .step").forEach((st,i)=>st.classList.toggle("on",i<5));
}
function wzAfterCommit(valid){
 wzLastQuestions=valid;const m=wzMeta();
 $("#wzDoneArea").innerHTML=`<div class="note" style="text-align:center">
  🎉 حُفظت <b>${valid.length}</b> أسئلة في البنك موسومة بـ: ${esc(m.gameName)} · ${esc(m.country)} · ${esc(m.grade)} · ${esc(m.lesson)}<br>
  <span style="display:inline-flex;gap:10px;flex-wrap:wrap;margin-top:12px;justify-content:center">
  <button class="btn" id="wzPlayNow">▶ العب الآن بهذه الأسئلة</button>
  <button class="btn cyan" id="wzCopyHw">🔗 انسخ رابط الواجب</button></span></div>`;
 $("#wzPlayNow").onclick=()=>{openGame(m.gameId);
   toast("🎮 العب «"+m.gameName+"» بأسئلة درس «"+m.lesson+"»")};
 $("#wzCopyHw").onclick=()=>{
   const payload={v:1,kind:"hw",title:"واجب: "+m.lesson,game:m.gameId,level:m.level,
     questions:valid.map(q=>[q.q,q.choices,q.answer,q.explain||"",q.level,q.skill||"",q.lesson||"",q.mistake||""])};
   const link=buildPayloadLink("https://barq-noor.github.io/barq-library/games/","hw",payload);
   if(link)copyText(link,"🔗 نُسخ رابط الواجب بأسئلة الدرس — أرسله لطلابك")};
 $("#wzDoneArea").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"center"});
}
function wzPromptText(m){return buildAiPrompt({subject:m.subject,lesson:m.lesson,
 grade:m.grade+" ("+m.stage+")",skill:m.skill,count:m.count,level:m.level,
 bloom:m.bloom,country:m.country,stage:m.stage,game:m.gameName})}
function initWizard(){
 $("#wzCountry").innerHTML=WZ_COUNTRIES.map(c=>`<option>${c}</option>`).join("");
 $("#wzMech").innerHTML=MECHS.map(m=>`<option value="${m.id}">${m.icon} ${esc(m.name)}${m.opt.pop?" 🔥":""}</option>`).join("");
 $("#wzWorld").innerHTML=WORLDS.map(w=>`<option value="${w.id}">${w.icon} ${esc(w.name)}</option>`).join("");
 $("#wzMech").value="snake";$("#wzWorld").value="forest";
 $("#wzGameList").innerHTML=CATALOG.map(g=>`<option value="${esc(g.name)}" label="${g.id}"></option>`).join("");
 const fillGrades=()=>{$("#wzGrade").innerHTML=
   WZ_GRADES[$("#wzStage").value].map(g=>`<option>${g}</option>`).join("")};
 fillGrades();
 $("#wzStage").onchange=()=>{fillGrades();wzSummary()};
 ["#wzMech","#wzWorld","#wzCountry","#wzGrade","#wzSubject","#wzLesson","#wzSkill",
  "#wzCount","#wzLevel","#wzBloom"].forEach(sel=>{
   $(sel).addEventListener("input",wzSummary);$(sel).addEventListener("change",wzSummary)});
 $("#wzGameSearch").addEventListener("change",e=>{
   const v=e.target.value.trim();
   const g=CATALOG.find(x=>x.name===v||x.id===v);
   if(g){$("#wzMech").value=g.mech.id;$("#wzWorld").value=g.world.id;wzSummary();
     toast("🎮 اخترت لعبة «"+g.name+"»")}
   else if(v)wzErr("لم أجد لعبة بهذا الاسم في الكتالوج — اختر من الاقتراحات أو من قائمتي الآلية والعالم.")});
 $$("[data-wzsrc]").forEach(b=>b.onclick=()=>{
   $$("[data-wzsrc]").forEach(x=>x.classList.toggle("on",x===b));
   $$("#view-wizard .tabpane").forEach(pn=>pn.classList.toggle("on",pn.id==="wzsrc-"+b.dataset.wzsrc));
   $$("#view-wizard .step").forEach((st,i)=>st.classList.toggle("on",i<4));});
 $("#wzGenPrompt").onclick=()=>{const m=wzValidate();if(!m)return;
   $("#wzPromptOut").value=wzPromptText(m);
   wzOk("وُلّد البرومبت الكامل من اختياراتك — انسخه إلى أي موقع ذكاء اصطناعي، ثم الصق نتيجته أسفل.")};
 $("#wzCopyPrompt").onclick=()=>{const m=wzValidate();if(!m)return;
   if(!$("#wzPromptOut").value)$("#wzPromptOut").value=wzPromptText(m);
   copyText($("#wzPromptOut").value,"📋 نُسخ برومبت التوليد الكامل")};
 const parseInto=(text,label)=>{
   const m=wzValidate();if(!m)return;
   if(!text.trim()){wzErr("الصق النص أولًا.");return}
   const parsed=parseBulk(text);
   if(!parsed.out.length){wzErr("لم أجد أسئلة سليمة:<br>"+parsed.errs.map(esc).join("<br>"));return}
   wzShowDrafts(parsed.out.slice(0,m.count),label,m);
   if(parsed.errs.length)wzErr(parsed.errs.length+" سؤال لم يُحلَّل:<br>"+parsed.errs.map(esc).join("<br>"));};
 $("#wzPromptPreview").onclick=()=>parseInto($("#wzPromptPaste").value,"ناتج الذكاء الاصطناعي الخارجي");
 $("#wzPastePreview").onclick=()=>parseInto($("#wzPaste").value,"الإلصاق المباشر");
 $("#wzBookFile").onchange=e=>{const f=e.target.files[0];if(!f)return;
   f.text().then(t=>{$("#wzBookText").value=t;wzOk("حُمّل نص الكتاب — اضغط توليد المسودة.")})
    .catch(()=>wzErr("تعذّرت قراءة الملف. إن كان PDF، انسخ نص صفحاته والصقه يدويًا."));
   e.target.value=""};
 $("#wzBookGen").onclick=()=>{const m=wzValidate();if(!m)return;
   const text=$("#wzBookText").value;
   if(text.trim().length<120){wzErr("نص الكتاب قصير جدًا. الصق صفحات الدرس كاملة (120 حرفًا على الأقل). إن كان PDF، حدّد نص الصفحات وانسخه ثم الصقه هنا.");return}
   const list=generateLocalQuestions(text,m.count,m.skill,m.lesson,
     m.level==="mix"?2:+m.level);
   if(!list.length){wzErr("لم أستخرج أسئلة من هذا النص. جرّب نصًا فيه تعريفات «المصطلح هو…» وجمل مكتملة أطول.");return}
   wzShowDrafts(list,"كتاب المدرسة (توليد محلي)",m)};
 const api=store("barq_api_v1")||{};
 if(api.base)$("#wzApiBase").value=api.base;
 if(api.model)$("#wzApiModel").value=api.model;
 if(api.key)$("#wzApiKey").value=api.key;
 $("#wzApiSave").onclick=()=>{store("barq_api_v1",{base:$("#wzApiBase").value.trim(),
   model:$("#wzApiModel").value.trim(),key:$("#wzApiKey").value.trim()});
   $("#apiBase").value=$("#wzApiBase").value;$("#apiModel").value=$("#wzApiModel").value;
   $("#apiKey").value=$("#wzApiKey").value;
   toast("💾 حُفظت إعدادات API على هذا الجهاز فقط")};
 $("#wzApiClear").onclick=()=>{store("barq_api_v1",{});$("#wzApiKey").value="";$("#apiKey").value="";
   toast("🗑 حُذف مفتاح API من هذا الجهاز")};
 $("#wzApiGen").onclick=async()=>{const m=wzValidate();if(!m)return;
   const base=$("#wzApiBase").value.trim().replace(/\/+$/,""),
     model=$("#wzApiModel").value.trim(),key=$("#wzApiKey").value.trim();
   if(!base||!model||!key){wzErr("أكمل رابط الخدمة واسم النموذج ومفتاح API — أو استخدم طريقة البرومبت دون مفتاح.");return}
   const btn=$("#wzApiGen");btn.disabled=true;btn.textContent="⏳ جارٍ التوليد…";
   try{
     const res=await fetch(base+"/chat/completions",{method:"POST",
       headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
       body:JSON.stringify({model,temperature:.7,messages:[
         {role:"system",content:"أنت خبير أسئلة تعليمية عربية. التزم بالصيغة المطلوبة حرفيًا."},
         {role:"user",content:wzPromptText(m)}]})});
     if(!res.ok){wzErr("رفضت الخدمة الطلب (رمز "+res.status+"). تحقق من المفتاح والنموذج والرصيد.");return}
     const data=await res.json();
     const content=data&&data.choices&&data.choices[0]&&data.choices[0].message?
       data.choices[0].message.content:"";
     const parsed=parseBulk(content||"");
     if(!parsed.out.length){wzErr("وصل رد لكنه لم يطابق صيغة الأسئلة. جرّب مجددًا أو طريقة البرومبت.");return}
     wzShowDrafts(parsed.out.slice(0,m.count),"الذكاء الاصطناعي المباشر",m);
   }catch(e){wzErr("تعذّر الاتصال بالخدمة من المتصفح (إنترنت أو CORS). طريقة البرومبت تعمل دائمًا دون مفتاح.")}
   finally{btn.disabled=false;btn.textContent="🤖 توليد الأسئلة الآن من اختيارات المعالج"}};
 wzSummary();
}

/* ================= المشهد القصصي المتحرك ================= */
settings.introOff=!!settings.introOff;settings.introVoice=!!settings.introVoice;
let introTimers=[],introDone=null;
function storyLines(g){
 const m=g.mech,w=g.world;
 return[
  "في عالم "+w.name+" "+w.icon+"، تبدأ مغامرة «"+g.name+"»… وبطلنا "+m.hero+" يستعد لمهمة كبيرة!",
  "المهمة: "+m.obj+". لكن احذر "+m.foe+" والعوائق في الطريق، واجمع "+m.item+" لتكسب النقاط.",
  "وفي الطريق 6 بوابات أسئلة من درسك: الإجابة الصحيحة +150 ودفعة قوة ⚡، وسلسلة الإجابات الصحيحة تمنحك مكافآت إضافية 🔥. التحكم: "+m.ctl+". هيا بنا يا بطل!"];
}
function speakLine(text){
 if(!settings.introVoice||!("speechSynthesis"in window))return;
 try{speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.rate=.95;
  const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));
  if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}
}
function endIntro(){
 introTimers.forEach(clearTimeout);introTimers=[];
 try{if("speechSynthesis"in window)speechSynthesis.cancel()}catch(e){}
 $("#introOverlay").classList.remove("on");
 const cb=introDone;introDone=null;if(cb)cb();
}
function playIntro(onDone){
 const g=currentGame,w=g.world,m=g.mech,lines=storyLines(g);
 introDone=onDone||null;
 $("#introTitle").textContent="🎬 قصة «"+g.name+"»";
 $("#introLayer").style.background="linear-gradient(165deg,"+w.sky1+","+w.sky2+")";
 $("#introGround").style.background=w.ground;
 $("#introGround").style.borderTop="6px solid "+w.accent;
 $("#introIcons").innerHTML=w.scene.map(e=>"<span>"+e+"</span>").join("");
 $("#introHero").textContent=m.hero;$("#introFoe").textContent=m.foe;
 $("#introItem").textContent=w.item;
 $("#introHero").style.insetInlineStart="8%";
 $("#introHero").style.transform="scale(1)";
 $("#introNever").checked=settings.introOff;
 $("#introVoiceBtn").textContent=settings.introVoice?"🔊 التعليق الصوتي: تشغيل":"🔊 التعليق الصوتي: إيقاف";
 $("#introOverlay").classList.add("on");
 if(typeof sfx==="function")sfx("start");
 const per=settings.reduceMotion?1400:2300;
 lines.forEach((line,i)=>{
   introTimers.push(setTimeout(()=>{
     $("#introLine").textContent=line;speakLine(line);
     $("#introBarFill").style.width=Math.round((i+1)/lines.length*100)+"%";
     $("#introHero").style.insetInlineStart=(8+i*24)+"%";
     $("#introHero").style.transform="scale("+(1+i*.12)+")";
     $("#introLayer").style.transform="scale("+(1+i*.05)+")";
   },i*per));
 });
 introTimers.push(setTimeout(endIntro,lines.length*per+500));
 $("#introSkip").focus();
}
$("#introSkip").onclick=endIntro;
$("#introVoiceBtn").onclick=()=>{
 settings.introVoice=!settings.introVoice;saveSettings();syncIntroToggles();
 $("#introVoiceBtn").textContent=settings.introVoice?"🔊 التعليق الصوتي: تشغيل":"🔊 التعليق الصوتي: إيقاف";
 if(settings.introVoice)speakLine($("#introLine").textContent);
 else try{speechSynthesis.cancel()}catch(e){}
};
$("#introNever").onchange=e=>{settings.introOff=e.target.checked;saveSettings();syncIntroToggles();
 if(settings.introOff)toast("🎬 أُوقفت المقدمات القصصية — فعّلها من شاشة تجهيز الجولة")};
function syncIntroToggles(){
 const t=$("#introToggle"),v=$("#introVoiceToggle");
 if(t)t.checked=!settings.introOff;
 if(v)v.checked=settings.introVoice;
}
$("#introToggle").onchange=e=>{settings.introOff=!e.target.checked;saveSettings()};
$("#introVoiceToggle").onchange=e=>{settings.introVoice=e.target.checked;saveSettings()};
$("#storyBtn").onclick=()=>playIntro(null);
const origStartGame=startGame;
startGame=function(freeMode){
 if(freeMode===true){origStartGame(true);return}
 const name=$("#studentName").value.trim();
 if(!bank.length||(playModeSel==="solo"&&!name)||settings.introOff){origStartGame(false);return}
 playIntro(()=>origStartGame(false));
};
$("#startBtn").onclick=()=>startGame(false);
$("#againBtn").onclick=()=>{$("#finishModal").classList.remove("on");startGame(!!(S&&S.free))};

/* ================= الأكثر انتشارًا + تحدّي اليوم ================= */
function bindCards(scope){
 $$(scope+" [data-play]").forEach(b=>b.onclick=()=>openGame(b.dataset.play));
 $$(scope+" [data-free]").forEach(b=>b.onclick=()=>{openGame(b.dataset.free);startGame(true)});
 $$(scope+" [data-fav]").forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav));
}
function dailyGame(){
 const d=new Date(),key=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
 let h=0;for(const ch of key)h=(h*31+ch.charCodeAt(0))>>>0;
 return{game:CATALOG[h%CATALOG.length],key};
}
function renderPopularDaily(){
 const pops=MECHS.filter(m=>m.opt.pop);
 const games=pops.slice(0,10).map((m,i)=>gameById(m.id+"-"+WORLDS[(i*2+3)%25].id));
 $("#popularGrid").innerHTML=games.map(cardHTML).join("");
 bindCards("#popularGrid");
 const{game,key}=dailyGame();
 const done=store("barq_daily_done")===key;
 $("#dailyCard").innerHTML=`<span class="big">${game.mech.icon}</span>
  <div style="flex:1;min-width:220px"><b style="font-size:1.25rem">📅 تحدّي اليوم: ${esc(game.name)}</b>
  <div class="muted">${esc(game.mech.obj)} · أكمل الجولة اليوم واجمع سلسلة إجابات صحيحة 🔥 لمكافآت إضافية.</div>
  ${done?'<b style="color:#a7f3d0">✔ أنجزت تحدّي اليوم — عد غدًا لتحدٍّ جديد!</b>':""}</div>
  <button class="btn" id="dailyPlayBtn">▶ العب تحدّي اليوم</button>`;
 $("#dailyPlayBtn").onclick=()=>openGame(game.id);
}
$("#popularAllBtn").onclick=()=>{
 F.cat="الأكثر انتشارًا";F.page=1;$("#fCat").value="الأكثر انتشارًا";
 renderCatalog();$("#grid").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth"})};
$("#heroWizardBtn").onclick=()=>showView("wizard");
$("#heroPopularBtn").onclick=()=>$("#popularHead").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth"});
$("#heroDailyBtn").onclick=()=>$("#dailyCard").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"center"});
const origOnFinishExtras=onFinishExtras;
onFinishExtras=function(cls,winner,percent){
 origOnFinishExtras(cls,winner,percent);
 const{game,key}=dailyGame();
 if(currentGame.id===game.id){store("barq_daily_done",key);renderPopularDaily()}
 if(S&&S.bestStreak>=2){
   const fb=$("#finishBadges");
   if(fb)fb.innerHTML+='<div class="note" style="text-align:center">🔥 أطول سلسلة إجابات صحيحة في هذه الجولة: <b>'+S.bestStreak+'</b></div>';
 }
};
initWizard();
renderPopularDaily();
syncIntroToggles();

/* ---------- بدء التشغيل ---------- */
scormInit();
fillFilters();
$("#stGames").textContent=CATALOG.length;
renderCatalog();
initExtras();
(function initFromURL(){
  const params=new URLSearchParams(location.search);
  if(params.get("embed")==="1")document.body.classList.add("embed");
  if(applyHashPayload())return;
  const wanted=params.get("game")||window.__DEFAULT_GAME;
  if(wanted&&gameById(wanted))openGame(wanted);
  else if(wanted)toast("⚠️ لم أجد لعبة بالمعرّف "+wanted+" — تصفح الكتالوج");
})();

/* ================= مركز تصدير التطبيق: PWA + أندرويد + SCORM + HTML5 ================= */
/*EXPORT-CORE-START*/
const CRC_TABLE=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;
  for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)
  c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zipDosTime(d){d=d||new Date();const time=((d.getHours()&31)<<11)|((d.getMinutes()&63)<<5)|((Math.floor(d.getSeconds()/2))&31);
  const date=(((Math.max(1980,d.getFullYear())-1980)&127)<<9)|(((d.getMonth()+1)&15)<<5)|(d.getDate()&31);
  return{time,date}}
/* كاتب ZIP بسيط بطريقة store دون أي مكتبة خارجية.
   files: [{name, data:Uint8Array|string}] -> Uint8Array */
function makeZip(files){
  const enc=new TextEncoder();const chunks=[];const central=[];let offset=0;
  const{time,date}=zipDosTime(new Date());
  for(const f of files){
    const nameBytes=enc.encode(f.name);
    const data=typeof f.data==="string"?enc.encode(f.data):f.data;
    const crc=crc32(data);
    const local=new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);
    local.setUint16(6,0x0800,true);local.setUint16(8,0,true);
    local.setUint16(10,time,true);local.setUint16(12,date,true);
    local.setUint32(14,crc,true);local.setUint32(18,data.length,true);
    local.setUint32(22,data.length,true);local.setUint16(26,nameBytes.length,true);
    local.setUint16(28,0,true);
    chunks.push(new Uint8Array(local.buffer),nameBytes,data);
    const cen=new DataView(new ArrayBuffer(46));
    cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);
    cen.setUint16(8,0x0800,true);cen.setUint16(10,0,true);
    cen.setUint16(12,time,true);cen.setUint16(14,date,true);
    cen.setUint32(16,crc,true);cen.setUint32(20,data.length,true);
    cen.setUint32(24,data.length,true);cen.setUint16(28,nameBytes.length,true);
    cen.setUint32(42,offset,true);
    central.push(new Uint8Array(cen.buffer),nameBytes);
    offset+=30+nameBytes.length+data.length;
  }
  const centralSize=central.reduce((s,c)=>s+c.length,0);
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
  end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
  const all=[...chunks,...central,new Uint8Array(end.buffer)];
  const out=new Uint8Array(all.reduce((s,c)=>s+c.length,0));
  let pos=0;for(const c of all){out.set(c,pos);pos+=c.length}
  return out;
}
/*EXPORT-CORE-END*/

const APP_BG="#070b1f";
let exportIconChoice="bolt";
let uploadedIconImg=null;
let deferredInstallPrompt=null;

function exportSettings(){
  return{
    name:($("#appName").value||"").trim()||"ألعاب برق التعليمية",
    short:($("#appShortName").value||"").trim()||"ألعاب برق",
    site:($("#appSiteUrl").value||"").trim(),
    pkg:($("#appPackageId").value||"").trim(),
    verName:($("#appVersionName").value||"").trim()||"1.0.0",
    verCode:Math.max(1,parseInt($("#appVersionCode").value,10)||1),
    bankMode:$("#appBankMode").value,
    color:$("#appThemeColor").value||"#f59e0b",
    icon:exportIconChoice
  };
}
function saveExportSettings(){store("barq_export_settings_v1",exportSettings())}
function siteBase(site){
  const u=new URL(site);
  let path=u.pathname;
  if(!path.endsWith("/"))path=path.slice(0,path.lastIndexOf("/")+1);
  return{url:u,base:u.origin+path,path};
}
function validateExport(kind){
  const s=exportSettings();const errs=[];
  if(!s.name)errs.push("اكتب اسم التطبيق.");
  let base=null;
  try{base=siteBase(s.site);
    if(base.url.protocol!=="https:"&&base.url.protocol!=="http:")
      errs.push("رابط الموقع يجب أن يبدأ بـ https://");
    if((kind==="pwa"||kind==="android")&&base.url.protocol!=="https:")
      errs.push("التثبيت كتطبيق PWA وتطبيق أندرويد يحتاجان رابط موقع https:// — عدّل رابط الموقع.");
  }catch(e){if(kind==="pwa"||kind==="android")errs.push("رابط الموقع غير صالح — مثال: https://barq-noor.github.io/barq-library/games/")}
  if(kind==="android"&&!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(s.pkg))
    errs.push("معرّف حزمة أندرويد غير صالح — حروف إنجليزية صغيرة ونقاط فقط، مثال: io.github.barqnoor.games");
  if(exportIconChoice==="upload"&&!uploadedIconImg)
    errs.push("اخترت أيقونة مرفوعة لكن لم ترفع صورة بعد — ارفع صورة أو اختر أيقونة جاهزة.");
  const errBox=$("#exportErr");
  if(errs.length){errBox.style.display="block";
    errBox.innerHTML=errs.map(e=>"⚠️ "+esc(e)).join("<br>");return null}
  errBox.style.display="none";errBox.innerHTML="";
  saveExportSettings();
  return{settings:s,base};
}
function downloadBlob(name,blob){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),6000);
}
function showExportResult(title,fileName,blob,entries,extra){
  const panel=$("#exportResultPanel");panel.style.display="";
  const kb=Math.max(1,Math.round(blob.size/1024));
  $("#exportResult").innerHTML=
    `<p style="line-height:1.9;margin-top:0">تم توليد <b>${esc(title)}</b> وتنزيله الآن:
     <code dir="ltr">${esc(fileName)}</code> — الحجم <b>${kb} كيلوبايت</b>.
     ${extra?esc(extra):""}</p>`+
    (entries&&entries.length?`<div class="fileList">محتويات الملف:<br>`+
      entries.map(n=>`<code dir="ltr">${esc(n)}</code>`).join("<br>")+`</div>`:"");
  const ok=$("#exportOk");ok.style.display="block";
  ok.textContent="✅ اكتمل التصدير: "+fileName+" ("+kb+" كيلوبايت)";
  panel.scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"center"});
}

/* ---------- رسم أيقونة التطبيق محليًا ---------- */
const ICON_EMOJI={gamepad:"🎮",rocket:"🚀",trophy:"🏆",book:"📚"};
function drawAppIcon(size,maskable){
  const s=exportSettings();
  const cv2=document.createElement("canvas");cv2.width=size;cv2.height=size;
  const c=cv2.getContext("2d");
  const grad=c.createLinearGradient(0,0,size,size);
  grad.addColorStop(0,s.color);grad.addColorStop(.55,"#1e2a6e");grad.addColorStop(1,APP_BG);
  c.fillStyle=grad;c.fillRect(0,0,size,size);
  c.fillStyle="rgba(255,255,255,.16)";
  [[.16,.14,.10],[.86,.2,.07],[.78,.84,.12],[.12,.82,.06]].forEach(([x,y,r])=>{
    c.beginPath();c.arc(x*size,y*size,r*size,0,Math.PI*2);c.fill()});
  c.fillStyle="rgba(255,255,255,.85)";c.font="700 "+Math.round(size*.07)+"px sans-serif";
  c.textAlign="center";c.textBaseline="middle";
  c.fillText("✦",size*.2,size*.78);c.fillText("✦",size*.82,size*.3);
  const scale=maskable?.76:1;
  c.save();c.translate(size/2,size/2);c.scale(scale,scale);c.translate(-size/2,-size/2);
  if(exportIconChoice==="upload"&&uploadedIconImg){
    const img=uploadedIconImg;
    const side=Math.min(img.naturalWidth,img.naturalHeight);
    const sx=(img.naturalWidth-side)/2,sy=(img.naturalHeight-side)/2;
    c.drawImage(img,sx,sy,side,side,0,0,size,size);
  }else if(exportIconChoice==="bolt"){
    const u=size/24;
    c.beginPath();
    c.moveTo(13.4*u,1.6*u);c.lineTo(4.2*u,13.8*u);c.lineTo(10.6*u,13.8*u);
    c.lineTo(9.2*u,22.4*u);c.lineTo(19.8*u,9.2*u);c.lineTo(13*u,9.2*u);
    c.closePath();
    c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=size*.05;c.shadowOffsetY=size*.02;
    c.fillStyle="#ffffff";c.fill();
    c.shadowColor="transparent";
    c.lineWidth=size*.012;c.strokeStyle="rgba(0,0,0,.28)";c.stroke();
  }else{
    c.font=Math.round(size*.58)+"px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
    c.textAlign="center";c.textBaseline="middle";
    c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=size*.04;c.shadowOffsetY=size*.015;
    c.fillText(ICON_EMOJI[exportIconChoice]||"🎮",size/2,size*.54);
  }
  c.restore();
  return cv2;
}
function iconPngBytes(size,maskable){
  return new Promise((resolve,reject)=>{
    drawAppIcon(size,maskable).toBlob(b=>{
      if(!b){reject(new Error("تعذّر رسم الأيقونة"));return}
      b.arrayBuffer().then(buf=>resolve(new Uint8Array(buf)),reject);
    },"image/png");
  });
}
async function appIconFiles(){
  const[i192,i512,iMask,iApple]=await Promise.all([
    iconPngBytes(192,false),iconPngBytes(512,false),
    iconPngBytes(512,true),iconPngBytes(180,false)]);
  return[
    {name:"icons/icon-192.png",data:i192},
    {name:"icons/icon-512.png",data:i512},
    {name:"icons/icon-maskable-512.png",data:iMask},
    {name:"icons/apple-touch-icon.png",data:iApple}
  ];
}
function refreshIconPreview(){
  try{$("#appIconPreview").src=drawAppIcon(256,false).toDataURL("image/png")}catch(e){}
  const info=$("#appBankInfo");
  if(info)info.innerHTML="بنك أسئلتك الحالي: <b>"+bank.length+" سؤالًا</b> — "+
    (exportSettings().bankMode==="include"?"سيُضمَّن كما هو في التصدير.":
     exportSettings().bankMode==="empty"?"لن يُضمَّن، وسيبدأ التطبيق فارغًا بانتظار أسئلة المعلم.":
     "لن يُضمَّن، وستُستخدم الأسئلة الافتراضية الـ36.");
}

/* ---------- بناء نسخة المنصة المصدّرة ---------- */
function buildPlatformHTML(opts){
  const s=exportSettings();
  const clone=document.documentElement.cloneNode(true);
  const q=sel=>clone.querySelector(sel);
  const qa=sel=>[...clone.querySelectorAll(sel)];
  /* تنظيف الحالة الحية حتى تبدأ النسخة المصدّرة نظيفة */
  qa("section.view").forEach(sec=>sec.classList.toggle("on",sec.id==="view-home"));
  qa("nav.main button[data-view]").forEach(b=>b.classList.toggle("on",b.dataset.view==="home"));
  qa(".modal,#introOverlay").forEach(m=>m.classList.remove("on"));
  ["#grid","#popularGrid","#dailyCard","#qList","#resultsWrap","#analyticsWrap",
   "#tourWrap","#lessonGrid","#leaderboardWrap","#lessonDetail","#profileBox","#sessionBanner","#draftArea","#wzDraftArea","#wzDoneArea",
   "#exportResult","#msgBar","#finishBadges","#finishTourMsg","#finishBody","#qTeam","#qQuestion","#qChoices",
   "#qFeedback","#qGuideText","#hudTeam1","#hudTeam2","#hudStreak","#hudChallenge",
   "#gameBadges","#introLine"].forEach(sel=>{const el=q(sel);if(el)el.innerHTML=""});
  const finTitle=q("#finishTitle");if(finTitle)finTitle.textContent="🏁 انتهت الجولة!";
  const cardImg=q("#cardImg");
  if(cardImg){cardImg.removeAttribute("src");cardImg.style.display="none"}
  const iconPrev=q("#appIconPreview");if(iconPrev)iconPrev.removeAttribute("src");
  ["#team1","#team2","#classTeam1","#classTeam2","#hwTitle","#classCode",
   "#qText","#qC1","#qC2","#qC3","#qC4"].forEach(sel=>{
     const el=q(sel);if(el)el.removeAttribute("value")});
  const resultPanel=q("#exportResultPanel");if(resultPanel)resultPanel.style.display="none";
  const toastEl=q("#toast");if(toastEl){toastEl.classList.remove("on");toastEl.textContent=""}
  qa("textarea").forEach(t=>{t.textContent=""});
  const tourTeamsEl=q("#tourTeams");
  if(tourTeamsEl)tourTeamsEl.textContent="فريق الصقور\nفريق الأسود\nفريق النجوم\nفريق الأبطال";
  qa("input[type=password]").forEach(i=>i.removeAttribute("value"));
  ["#studentName","#apiKey","#wzApiKey"].forEach(sel=>{const el=q(sel);if(el)el.removeAttribute("value")});
  const oldSeed=q("#barq-seed");if(oldSeed)oldSeed.remove();
  /* الهوية */
  const head=q("head");
  const title=q("title");if(title)title.textContent=s.name+" — 1500 لعبة تعليمية";
  const setMeta=(name,content)=>{
    let m=head.querySelector('meta[name="'+name+'"]');
    if(!m){m=document.createElement("meta");m.setAttribute("name",name);head.appendChild(m)}
    m.setAttribute("content",content);return m};
  setMeta("theme-color",s.color);
  setMeta("description",s.name+": 1500 لعبة تعليمية بأسئلة درسك، وضع فردي وجماعي، وتعلّم تكيّفي.");
  const oldManifest=head.querySelector('link[rel="manifest"]');
  if(oldManifest)oldManifest.remove();
  const oldMarker=head.querySelector('meta[name="barq-pwa"]');
  if(oldMarker)oldMarker.remove();
  const oldApple=head.querySelector('link[rel="apple-touch-icon"]');
  if(oldApple)oldApple.remove();
  if(opts.pwa){
    const link=document.createElement("link");
    link.setAttribute("rel","manifest");link.setAttribute("href","manifest.webmanifest");
    head.appendChild(link);
    setMeta("barq-pwa","1");
    setMeta("mobile-web-app-capable","yes");
    setMeta("apple-mobile-web-app-capable","yes");
    setMeta("apple-mobile-web-app-status-bar-style","black-translucent");
    setMeta("apple-mobile-web-app-title",s.short);
    const apple=document.createElement("link");
    apple.setAttribute("rel","apple-touch-icon");
    apple.setAttribute("href","icons/apple-touch-icon.png");
    head.appendChild(apple);
  }
  /* بذرة بنك الأسئلة: تُزرع مرة واحدة لكل إصدار مصدّر، ثم تبقى تعديلات الجهاز */
  let seedVersion,seedBody;
  if(s.bankMode==="include"){
    const json=JSON.stringify(bank);
    seedVersion="bank-"+crc32(new TextEncoder().encode(json)).toString(16)+"-"+bank.length;
    seedBody='localStorage.setItem("barq_questions_v1",'+
      JSON.stringify(json).replace(/</g,"\\u003c")+");";
  }else if(s.bankMode==="empty"){
    seedVersion="empty-1";
    seedBody='localStorage.removeItem("barq_questions_v1");';
  }else{
    seedVersion="default-1";
    seedBody='localStorage.removeItem("barq_questions_v1");';
  }
  const seed=document.createElement("script");
  seed.id="barq-seed";
  seed.textContent="(function(){try{window.__BARQ_EMPTY_BANK="+
    (s.bankMode==="empty"?"true":"false")+
    ';var v='+JSON.stringify(seedVersion)+
    ';if(localStorage.getItem("barq_seed_version")!==v){'+seedBody+
    'localStorage.setItem("barq_seed_version",v);}}catch(e){}})();';
  const scripts=qa("script");
  const mainScript=scripts[scripts.length-1];
  if(mainScript&&mainScript.parentNode)mainScript.parentNode.insertBefore(seed,mainScript);
  else clone.querySelector("body").appendChild(seed);
  return"<!doctype html>\n"+clone.outerHTML;
}

/* ---------- صفحات الشرح العربية داخل الحزم ---------- */
function guidePage(title,bodyHtml){
  return "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\">"+
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"+
  "<title>"+esc(title)+"</title><style>"+
  "body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;background:#0b1130;color:#f8fafc;"+
  "line-height:1.95;margin:0;padding:28px 18px}main{max-width:820px;margin:auto}"+
  "h1{color:#fbbf24}h2{color:#22d3ee;margin-top:32px}code{background:#0008;border:1px solid #ffffff33;"+
  "border-radius:6px;padding:1px 8px;direction:ltr;display:inline-block}"+
  "pre{background:#0009;border:1px solid #ffffff33;border-radius:12px;padding:14px;overflow:auto;direction:ltr;text-align:left}"+
  ".note{background:#f59e0b22;border:1px solid #f59e0b;border-radius:12px;padding:12px 16px}"+
  "a{color:#22d3ee}li{margin:6px 0}</style></head><body><main>"+
  "<h1>"+esc(title)+"</h1>"+bodyHtml+
  "<p style=\"color:#b8c2e8\">⚡ ألعاب برق التعليمية — وُلّدت هذه الحزمة من مركز تصدير التطبيق داخل المنصة نفسها.</p>"+
  "</main></body></html>";
}
function bankModeText(s){
  return s.bankMode==="include"?"تضمّن هذه الحزمة بنك أسئلتك الحالي ("+bank.length+" سؤالًا) كما كان وقت التصدير.":
   s.bankMode==="empty"?"تبدأ هذه الحزمة ببنك أسئلة فارغ؛ يضيف المعلم أسئلته من وضع المعلم أو معالج الأسئلة.":
   "تضمّن هذه الحزمة الأسئلة الافتراضية الـ36.";
}
function pwaGuide(s,base){
  return guidePage("شرح تثبيت تطبيق "+s.name+" ‏(PWA)",
  "<p>"+esc(bankModeText(s))+"</p>"+
  "<h2>1) ارفع الملفات إلى موقعك</h2><ol>"+
  "<li>فك ضغط هذا الملف.</li>"+
  "<li>ارفع <b>كل</b> محتوياته كما هي إلى مجلد موقعك: <code dir=\"ltr\">"+esc(base.base)+"</code> — بحيث تكون الملفات <code>index.html</code> و<code>manifest.webmanifest</code> و<code>sw.js</code> ومجلد <code>icons</code> بجانب بعضها في نفس المجلد.</li>"+
  "<li>على GitHub Pages: ارفعها إلى مستودع موقعك في نفس مجلد الألعاب، وانتظر دقيقة حتى يُنشر التحديث.</li>"+
  "<li>يجب أن يعمل الرابط عبر <code>https://</code> حتى يقبل المتصفح التثبيت والعمل بلا إنترنت.</li></ol>"+
  "<h2>2) ثبّت التطبيق على الهاتف</h2><ul>"+
  "<li><b>أندرويد (Chrome):</b> افتح الرابط، ثم زر «تثبيت التطبيق» داخل المنصة أو قائمة ⋮ ← «تثبيت التطبيق».</li>"+
  "<li><b>آيفون (Safari):</b> افتح الرابط في Safari، ثم زر المشاركة ⬆️ ← «إضافة إلى الشاشة الرئيسية» ← «إضافة».</li>"+
  "<li><b>كمبيوتر (Chrome/Edge):</b> أيقونة التثبيت في شريط العنوان.</li></ul>"+
  "<p>بعد أول فتح ناجح يعمل التطبيق <b>بلا إنترنت</b> بفضل ملف <code>sw.js</code>، وتُحفظ الأسئلة والنتائج على جهاز الطالب.</p>"+
  "<h2>3) عند تحديث الأسئلة أو التطبيق</h2>"+
  "<p>صدّر حزمة جديدة من مركز التصدير وارفعها فوق القديمة. بنك الأسئلة الجديد المضمّن في الحزمة يحل محل البنك المحفوظ على الجهاز عند أول فتح بعد التحديث، فانتبه: تعديلات أُجريت على جهاز الطالب نفسه ستُستبدل ببنك الحزمة الجديدة.</p>"+
  "<div class=\"note\">ملاحظة: التثبيت لا يحتاج متجر تطبيقات ولا حساب مطوّر، وكل تحديث ترفعه لموقعك يصل للطلاب عند فتحهم التطبيق مع وجود إنترنت.</div>");
}
function androidGuide(s,base){
  return guidePage("شرح بناء تطبيق أندرويد — "+s.name,
  "<p>هذا المشروع يغلّف موقعك المنشور كتطبيق أندرويد حقيقي بتقنية Trusted Web Activity عبر أداة Bubblewrap الرسمية من فريق Chrome. "+esc(bankModeText(s))+" (الأسئلة تُقرأ من نسخة الموقع المنشورة، فاحرص أن تكون حزمة PWA مرفوعة ومحدّثة على موقعك أولًا.)</p>"+
  "<div class=\"note\"><b>بصراحة كاملة:</b> بناء ملف APK/AAB موقّع نهائي لا يمكن أن يتم داخل صفحة HTML في المتصفح؛ يحتاج أدوات أندرويد ومفتاح توقيع خاص بك على كمبيوترك. هذه الحزمة تجهّز الإعدادات والأيقونات والشرح، والبناء نفسه خطوات على جهازك كما يلي.</div>"+
  "<h2>قبل البدء</h2><ul>"+
  "<li>ارفع حزمة PWA إلى موقعك وتأكد أن الرابط يعمل: <code dir=\"ltr\">"+esc(base.base)+"</code></li>"+
  "<li>ثبّت على كمبيوترك: Node.js إصدار 18 أو أحدث، وJDK 17. أداة Bubblewrap تستطيع تنزيل Android SDK بنفسها عند أول تشغيل.</li></ul>"+
  "<h2>خطوات البناء</h2><ol>"+
  "<li>فك ضغط هذه الحزمة في مجلد فارغ.</li>"+
  "<li>ثبّت أداة Bubblewrap مرة واحدة:</li></ol>"+
  "<pre>npm install -g @bubblewrap/cli</pre>"+
  "<ol start=\"3\"><li>من داخل مجلد الحزمة، حدّث المشروع من إعداداته الجاهزة ثم ابنِه (أو شغّل سكربت <code>build-android.sh</code> / <code>build-android.bat</code> المرفق):</li></ol>"+
  "<pre>bubblewrap update --skipVersionUpgrade\nbubblewrap build</pre>"+
  "<ol start=\"4\"><li>عند أول بناء ستطلب الأداة إنشاء مفتاح توقيع (keystore) باسم <code>android.keystore</code> والاسم المستعار <code>barq</code>. اختر كلمة مرور قوية واحفظ الملف وكلمة المرور في مكان آمن — <b>بدونهما لا تستطيع تحديث التطبيق على Google Play أبدًا</b>.</li>"+
  "<li>الناتج: <code>app-release-signed.apk</code> للتثبيت المباشر على الهواتف، و<code>app-release-bundle.aab</code> للرفع إلى Google Play.</li></ol>"+
  "<h2>ربط التطبيق بموقعك (إزالة شريط المتصفح)</h2>"+
  "<p>حتى يفتح التطبيق بملء الشاشة دون شريط عنوان، يجب نشر ملف <code>assetlinks.json</code> على نطاق موقعك ببصمة مفتاح توقيعك:</p><ol>"+
  "<li>اعرف بصمة SHA-256 لمفتاحك:</li></ol>"+
  "<pre>keytool -list -v -keystore android.keystore -alias barq</pre>"+
  "<ol start=\"2\"><li>افتح ملف <code>assetlinks.json</code> المرفق واستبدل <code>REPLACE_WITH_YOUR_SHA256_FINGERPRINT</code> بالبصمة.</li>"+
  "<li>ارفعه ليكون متاحًا على: <code dir=\"ltr\">https://"+esc(base.url.hostname)+"/.well-known/assetlinks.json</code></li></ol>"+
  "<div class=\"note\">تنبيه مهم لمواقع GitHub Pages الفرعية: ملف assetlinks يجب أن يكون في <b>جذر النطاق</b> لا داخل مجلد المشروع. إن كان موقعك <code dir=\"ltr\">"+esc(base.url.hostname)+"</code> بمجلد فرعي، ضع الملف في مستودع موقعك الرئيسي داخل مجلد <code>.well-known</code> في الجذر، أو استخدم نطاقًا خاصًا بك. وإن نشرت على Google Play، أضف أيضًا بصمة مفتاح توقيع Play (من Play Console ← إعدادات ← سلامة التطبيق) إلى نفس الملف.</div>"+
  "<h2>بديل دون أدوات: PWABuilder</h2>"+
  "<p>افتح <a href=\"https://www.pwabuilder.com/\" target=\"_blank\" rel=\"noopener\">pwabuilder.com</a> والصق رابط موقعك <code dir=\"ltr\">"+esc(base.base)+"</code>، ثم «Package for stores» ← Android، فيولّد لك حزمة جاهزة مع مفتاح توقيع. احفظ المفتاح الذي يعطيك إياه بأمان.</p>"+
  "<h2>معلومات مشروعك</h2><ul>"+
  "<li>اسم التطبيق: "+esc(s.name)+" (المختصر: "+esc(s.short)+")</li>"+
  "<li>معرّف الحزمة: <code dir=\"ltr\">"+esc(s.pkg)+"</code> — لا تغيّره بعد أول نشر.</li>"+
  "<li>الإصدار: "+esc(s.verName)+" (رمز "+s.verCode+") — زد رمز الإصدار مع كل تحديث تنشره.</li></ul>");
}
function scormGuide(s){
  return guidePage("شرح رفع حزمة SCORM — "+s.name,
  "<p>هذه حزمة <b>SCORM 1.2</b> قياسية. "+esc(bankModeText(s))+
  " عند انتهاء الطالب من أي جولة فردية، تُرسل نتيجته تلقائيًا إلى سجل درجات منصة التعلم (LMS)، ويُقرأ اسمه منها إن وفرته.</p>"+
  "<h2>الرفع إلى المنصة</h2><ol>"+
  "<li>لا تفك ضغط الملف؛ ارفعه كما هو ملفًا مضغوطًا ZIP.</li>"+
  "<li><b>Moodle:</b> داخل المقرر فعّل التحرير ← «إضافة نشاط أو مورد» ← «حزمة SCORM» ← ارفع ملف ZIP، واضبط الدرجة القصوى 100.</li>"+
  "<li><b>منصات أخرى</b> (Blackboard، Canvas عبر SCORM، TalentLMS…): ابحث عن «رفع SCORM» أو «استيراد حزمة» وارفع الملف نفسه.</li>"+
  "<li>جرّب الحزمة بحساب طالب تجريبي أولًا وتأكد أن النتيجة تصل سجل الدرجات.</li></ol>"+
  "<div class=\"note\">ملاحظة صادقة: بُنيت الحزمة وفق مواصفة SCORM 1.2 ورُوجع كود إرسال النتيجة برمجيًا، لكن كل منصة لها إعداداتها؛ التجربة بحساب تجريبي على منصتك هي الحكم النهائي. الوضع الجماعي للفصل لا يرسل درجة فردية إلى السجل.</div>"+
  "<h2>تحديث الأسئلة</h2><p>عدّل الأسئلة في المنصة ثم صدّر حزمة SCORM جديدة من مركز التصدير واستبدل الحزمة في المنصة. بنك الحزمة الجديدة يحل محل المحفوظ على الجهاز عند أول فتح.</p>");
}

/* ---------- المخرجات الأربعة ---------- */
async function buildPwaZip(){
  const v=validateExport("pwa");if(!v)return null;
  const{settings:s,base}=v;
  const manifest={
    name:s.name,short_name:s.short,lang:"ar",dir:"rtl",
    description:s.name+": 1500 لعبة تعليمية بأسئلة درسك، وضع فردي وجماعي، وتعلّم تكيّفي.",
    start_url:".",scope:".",display:"standalone",orientation:"any",
    background_color:APP_BG,theme_color:s.color,
    icons:[
      {src:"icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},
      {src:"icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},
      {src:"icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}
    ]
  };
  const cacheVersion="barq-app-"+s.verName+"-"+Date.now().toString(36);
  const sw=[
    "/* ألعاب برق — عامل خدمة للعمل بلا إنترنت */",
    "const CACHE="+JSON.stringify(cacheVersion)+";",
    "const ASSETS=['./','./index.html','./manifest.webmanifest',",
    "  './icons/icon-192.png','./icons/icon-512.png',",
    "  './icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];",
    "self.addEventListener('install',e=>{e.waitUntil(",
    "  caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});",
    "self.addEventListener('activate',e=>{e.waitUntil(",
    "  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE)",
    "    .map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});",
    "self.addEventListener('fetch',e=>{",
    "  if(e.request.method!=='GET')return;",
    "  const url=new URL(e.request.url);",
    "  if(url.origin!==self.location"+".origin)return;",
    "  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(cached=>{",
    "    const network=fetch(e.request).then(res=>{",
    "      if(res&&res.ok){const copy=res.clone();",
    "        caches.open(CACHE).then(c=>c.put(e.request,copy));}",
    "      return res;}).catch(()=>cached||caches.match('./index.html'));",
    "    return cached||network;",
    "  }));",
    "});",""].join("\n");
  const files=[
    {name:"index.html",data:buildPlatformHTML({pwa:true})},
    {name:"manifest.webmanifest",data:JSON.stringify(manifest,null,2)},
    {name:"sw.js",data:sw},
    ...(await appIconFiles()),
    {name:"guide-ar.html",data:pwaGuide(s,base)},
    {name:".nojekyll",data:""}
  ];
  return{fileName:"barq-app-pwa.zip",
    blob:new Blob([makeZip(files)],{type:"application/zip"}),
    entries:files.map(f=>f.name)};
}
async function buildAndroidZip(){
  const v=validateExport("android");if(!v)return null;
  const{settings:s,base}=v;
  const twa={
    packageId:s.pkg,host:base.url.hostname,
    name:s.name,launcherName:s.short,
    display:"standalone",themeColor:s.color,
    navigationColor:APP_BG,navigationColorDark:APP_BG,
    navigationDividerColor:APP_BG,navigationDividerColorDark:APP_BG,
    backgroundColor:APP_BG,enableNotifications:false,
    startUrl:base.path,
    iconUrl:base.base+"icons/icon-512.png",
    maskableIconUrl:base.base+"icons/icon-maskable-512.png",
    splashScreenFadeOutDuration:300,
    signingKey:{path:"./android.keystore",alias:"barq"},
    appVersionName:s.verName,appVersionCode:s.verCode,
    shortcuts:[],generatorApp:"barq-export-center",
    webManifestUrl:base.base+"manifest.webmanifest",
    fallbackType:"customtabs",features:{},
    alphaDependencies:{enabled:false},
    enableSiteSettingsShortcut:true,isChromeOSOnly:false,isMetaQuest:false,
    fullScopeUrl:base.base,minSdkVersion:21,orientation:"any",
    fingerprints:[],additionalTrustedOrigins:[],retainedBundles:[]
  };
  const assetlinks=[{
    relation:["delegate_permission/common.handle_all_urls"],
    target:{namespace:"android_app",package_name:s.pkg,
      sha256_cert_fingerprints:["REPLACE_WITH_YOUR_SHA256_FINGERPRINT"]}
  }];
  const sh="#!/bin/sh\n# بناء تطبيق أندرويد — ألعاب برق (Bubblewrap)\nset -e\n"+
    "command -v bubblewrap >/dev/null 2>&1 || npm install -g @bubblewrap/cli\n"+
    "bubblewrap update --skipVersionUpgrade\nbubblewrap build\n"+
    "echo \"Done: app-release-signed.apk / app-release-bundle.aab\"\n";
  const bat="@echo off\r\nrem بناء تطبيق أندرويد — ألعاب برق (Bubblewrap)\r\n"+
    "where bubblewrap >nul 2>nul || npm install -g @bubblewrap/cli\r\n"+
    "call bubblewrap update --skipVersionUpgrade\r\ncall bubblewrap build\r\n"+
    "echo Done: app-release-signed.apk / app-release-bundle.aab\r\npause\r\n";
  const files=[
    {name:"twa-manifest.json",data:JSON.stringify(twa,null,2)},
    {name:"assetlinks.json",data:JSON.stringify(assetlinks,null,2)},
    ...(await appIconFiles()),
    {name:"build-android.sh",data:sh},
    {name:"build-android.bat",data:bat},
    {name:"guide-android-ar.html",data:androidGuide(s,base)}
  ];
  return{fileName:"barq-android-project.zip",
    blob:new Blob([makeZip(files)],{type:"application/zip"}),
    entries:files.map(f=>f.name)};
}
async function buildScormZip(){
  const v=validateExport("scorm");if(!v)return null;
  const{settings:s}=v;
  const xmlEsc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const manifest='<?xml version="1.0" encoding="UTF-8"?>\n'+
  '<manifest identifier="BARQ-GAMES-'+xmlEsc(s.verName)+'" version="1.2"\n'+
  '  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"\n'+
  '  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"\n'+
  '  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n'+
  '  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd\n'+
  '    http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd\n'+
  '    http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">\n'+
  '  <metadata>\n    <schema>ADL SCORM</schema>\n    <schemaversion>1.2</schemaversion>\n  </metadata>\n'+
  '  <organizations default="ORG-BARQ">\n'+
  '    <organization identifier="ORG-BARQ">\n'+
  '      <title>'+xmlEsc(s.name)+'</title>\n'+
  '      <item identifier="ITEM-BARQ" identifierref="RES-BARQ" isvisible="true">\n'+
  '        <title>'+xmlEsc(s.name)+' — 1500 لعبة تعليمية</title>\n'+
  '      </item>\n    </organization>\n  </organizations>\n'+
  '  <resources>\n'+
  '    <resource identifier="RES-BARQ" type="webcontent" adlcp:scormtype="sco" href="index.html">\n'+
  '      <file href="index.html"/>\n      <file href="guide-ar.html"/>\n'+
  '    </resource>\n  </resources>\n</manifest>\n';
  const files=[
    {name:"imsmanifest.xml",data:manifest},
    {name:"index.html",data:buildPlatformHTML({pwa:false})},
    {name:"guide-ar.html",data:scormGuide(s)}
  ];
  return{fileName:"barq-scorm12.zip",
    blob:new Blob([makeZip(files)],{type:"application/zip"}),
    entries:files.map(f=>f.name)};
}
function buildHtml5File(){
  const v=validateExport("html");if(!v)return null;
  return{fileName:"barq-games.html",
    blob:new Blob([buildPlatformHTML({pwa:false})],{type:"text/html;charset=utf-8"}),
    entries:["barq-games.html (ملف واحد مستقل)"]};
}
async function runExport(kind,builder,title){
  const btn={pwa:"#exportPwaBtn",android:"#exportAndroidBtn",
    scorm:"#exportScormBtn",html:"#exportHtmlBtn"}[kind];
  const el=$(btn);const oldText=el.textContent;
  el.disabled=true;el.textContent="⏳ جارٍ التوليد…";
  try{
    const out=await builder();
    if(out){downloadBlob(out.fileName,out.blob);
      showExportResult(title,out.fileName,out.blob,out.entries,
        kind==="android"?"اتبع صفحة الشرح داخل الحزمة لبناء APK/AAB وتوقيعه.":"");
      toast("⬇ نُزّل "+out.fileName)}
  }catch(e){
    const errBox=$("#exportErr");errBox.style.display="block";
    errBox.textContent="⚠️ تعذّر التصدير: "+(e&&e.message?e.message:e);
  }finally{el.disabled=false;el.textContent=oldText}
}

/* ---------- التثبيت وPWA على هذه الصفحة ---------- */
function isStandalone(){
  return window.matchMedia("(display-mode: standalone)").matches||
    window.navigator.standalone===true;
}
function updatePwaStatus(){
  const el=$("#pwaStatus");if(!el)return;
  const hasManifest=!!document.querySelector('link[rel="manifest"]');
  if(isStandalone()){
    el.innerHTML="✅ أنت تستخدم التطبيق المثبّت الآن بملء الشاشة — يعمل بلا إنترنت.";
    $("#installAppBtn").textContent="✅ التطبيق مثبّت على هذا الجهاز";
  }else if(deferredInstallPrompt){
    el.innerHTML="📲 هذا المتصفح يدعم التثبيت المباشر — اضغط زر التثبيت أدناه.";
  }else if(hasManifest){
    el.innerHTML="📲 ملفات التطبيق موجودة بجانب هذه الصفحة. إن لم يظهر زر تثبيت مباشر، اتبع خطوات جهازك أدناه (في آيفون: مشاركة ← إضافة إلى الشاشة الرئيسية).";
  }else{
    el.innerHTML="ℹ️ هذه النسخة لا تجاورها ملفات PWA بعد، فلا يظهر تثبيت مباشر منها. صدّر حزمة PWA أعلاه وارفعها إلى موقعك، ثم افتح رابط موقعك من هاتفك وثبّته من هناك.";
  }
}
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();deferredInstallPrompt=e;
  const nav=$("#installNavBtn");if(nav)nav.classList.add("show");
  updatePwaStatus();
});
window.addEventListener("appinstalled",()=>{
  deferredInstallPrompt=null;
  const nav=$("#installNavBtn");if(nav)nav.classList.remove("show");
  toast("🎉 ثُبّت التطبيق على جهازك بنجاح");
  updatePwaStatus();
});
async function requestInstall(){
  if(isStandalone()){toast("✅ التطبيق مثبّت ويعمل الآن بملء الشاشة");return}
  if(deferredInstallPrompt){
    deferredInstallPrompt["prompt"](); /* واجهة تثبيت PWA الرسمية */
    try{const choice=await deferredInstallPrompt.userChoice;
      if(choice&&choice.outcome==="accepted")toast("🎉 جارٍ تثبيت التطبيق…");
    }catch(e){}
    deferredInstallPrompt=null;
    const nav=$("#installNavBtn");if(nav)nav.classList.remove("show");
    updatePwaStatus();return;
  }
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  toast(ios?"🍎 في Safari: زر المشاركة ⬆️ ← «إضافة إلى الشاشة الرئيسية»":
    "📲 لا تثبيت مباشر من هذه النسخة — ارفع حزمة PWA إلى موقعك وافتح رابطه، أو اتبع الخطوات أسفل",5200);
  updatePwaStatus();
}
function initPwaRuntime(){
  /* تسجيل عامل الخدمة فقط عندما تكون ملفات PWA بجانب الصفحة فعلًا
     (النسخة المصدّرة تحمل وسم barq-pwa ورابط manifest) */
  const hasManifest=!!document.querySelector('link[rel="manifest"]');
  if(hasManifest&&"serviceWorker" in navigator&&
     (location.protocol==="https:"||location.hostname==="localhost")){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
  updatePwaStatus();
}

/* ---------- ربط واجهة مركز التصدير ---------- */
function initExportCenter(){
  const saved=store("barq_export_settings_v1")||{};
  if(saved.name)$("#appName").value=saved.name;
  if(saved.short)$("#appShortName").value=saved.short;
  if(saved.site)$("#appSiteUrl").value=saved.site;
  if(saved.pkg)$("#appPackageId").value=saved.pkg;
  if(saved.verName)$("#appVersionName").value=saved.verName;
  if(saved.verCode)$("#appVersionCode").value=saved.verCode;
  if(saved.bankMode)$("#appBankMode").value=saved.bankMode;
  if(saved.color)$("#appThemeColor").value=saved.color;
  if(saved.icon&&saved.icon!=="upload")exportIconChoice=saved.icon;
  const syncColor=()=>{
    $("#appThemeHex").textContent=$("#appThemeColor").value;
    $$(".swatch").forEach(sw=>sw.classList.toggle("on",
      sw.dataset.color.toLowerCase()===$("#appThemeColor").value.toLowerCase()));
    refreshIconPreview();saveExportSettings();
  };
  const syncIcons=()=>{
    $$(".iconOpt[data-icon]").forEach(b=>{
      const on=b.dataset.icon===exportIconChoice;
      b.classList.toggle("on",on);b.setAttribute("aria-checked",on?"true":"false")});
    refreshIconPreview();saveExportSettings();
  };
  $$(".swatch").forEach(sw=>sw.onclick=()=>{
    $("#appThemeColor").value=sw.dataset.color;syncColor()});
  $("#appThemeColor").addEventListener("input",syncColor);
  $$(".iconOpt[data-icon]").forEach(b=>b.onclick=()=>{
    exportIconChoice=b.dataset.icon;syncIcons()});
  $("#appIconUpload").onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{
      const img=new Image();
      img.onload=()=>{uploadedIconImg=img;exportIconChoice="upload";
        $("#appIconUploadName").textContent=f.name;
        syncIcons();toast("🖼️ ستُستخدم صورتك أيقونةً للتطبيق في كل التصديرات")};
      img.onerror=()=>toast("⚠️ تعذّرت قراءة الصورة — جرّب PNG أو JPG أخرى");
      img.src=reader.result;
    };
    reader.readAsDataURL(f);e.target.value="";
  };
  ["#appName","#appShortName","#appSiteUrl","#appPackageId","#appVersionName",
   "#appVersionCode","#appBankMode"].forEach(sel=>{
    $(sel).addEventListener("input",()=>{refreshIconPreview();saveExportSettings()});
    $(sel).addEventListener("change",()=>{refreshIconPreview();saveExportSettings()});
  });
  $("#exportPwaBtn").onclick=()=>runExport("pwa",buildPwaZip,"حزمة PWA القابلة للتثبيت");
  $("#exportAndroidBtn").onclick=()=>runExport("android",buildAndroidZip,"مشروع تطبيق أندرويد");
  $("#exportScormBtn").onclick=()=>runExport("scorm",buildScormZip,"حزمة SCORM 1.2");
  $("#exportHtmlBtn").onclick=()=>runExport("html",buildHtml5File,"ملف HTML5 المستقل");
  $("#installAppBtn").onclick=requestInstall;
  const navBtn=$("#installNavBtn");if(navBtn)navBtn.onclick=requestInstall;
  $("#copySiteUrlBtn").onclick=()=>{
    const s=exportSettings();
    copyText(s.site,"📋 نُسخ رابط موقعك — افتحه من هاتفك بعد رفع حزمة PWA")};
  $("#openPwaBuilderBtn").onclick=()=>{
    const v=validateExport("android");if(!v)return;
    copyText(v.base.base,"📋 نُسخ رابط موقعك — الصقه في PWABuilder");
    window.open("https://www.pwabuilder.com/","_blank","noopener");
    toast("🌐 فُتح PWABuilder — الصق رابط موقعك واختر Package for stores ← Android",5200);
  };
  syncColor();syncIcons();initPwaRuntime();
}
window.__BARQ_EXPORT__={makeZip,crc32,buildPwaZip,buildAndroidZip,buildScormZip,buildHtml5File};

/* ================= دروس جاهزة + واجهة فصل + روابط عميقة ================= */
function normAr(t){return String(t||"").toLowerCase()
  .replace(/[ً-ٰٟ]/g,"").replace(/[إأآ]/g,"ا").replace(/ة/g,"ه")
  .replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").trim()}
/* دروس جاهزة: المادة، المرحلة، نطاق الصفوف داخل المرحلة، الدرس، المهارة، آلية مقترحة، عالم، وصف */
const L=(subject,stage,from,to,lesson,skill,mech,world,desc,country)=>
  ({subject,stage,from,to,lesson,skill,mech,world,desc,country:country||""});
const LESSON_CATALOG=[
L("اللغة العربية","روضة",1,3,"الحروف الهجائية وأصواتها","تمييز الحروف","memory","school","بطاقات ذاكرة للحروف وأصواتها مع كلمات مصورة."),
L("الرياضيات","روضة",1,3,"الأعداد من 1 إلى 10","العد والترتيب","catch","garden","التقط النجوم وعدّها حتى عشرة."),
L("اللغة العربية","ابتدائية",1,2,"الحروف والكلمات الأولى","القراءة المبكرة","wordsearch","school","ابحث عن حروف الكلمات الأولى في الشبكة."),
L("اللغة العربية","ابتدائية",1,3,"الجملة الاسمية والفعلية","أنواع الجمل","snake","forest","ميّز الجملة الاسمية من الفعلية أثناء نمو الأفعى."),
L("اللغة العربية","ابتدائية",3,4,"المفرد والمثنى والجمع","الجموع والمثنى","match3","garden","طابِق الكلمات بمثناها وجمعها."),
L("اللغة العربية","ابتدائية",4,6,"كان وأخواتها","النواسخ","endless","city","ادخل كان وأخواتها على الجملة الاسمية ولاحظ تغيّر الخبر."),
L("اللغة العربية","ابتدائية",4,6,"إنَّ وأخواتها","النواسخ","archery","castle","صوّب على الجملة الصحيحة بعد دخول إنَّ وأخواتها."),
L("اللغة العربية","ابتدائية",5,6,"الفاعل والمفعول به","الجملة الفعلية","football","stadium","حدّد الفاعل والمفعول به وسجّل هدفًا."),
L("اللغة العربية","ابتدائية",3,6,"حروف الجر والاسم المجرور","حروف الجر والإضافة","maze","oasis","اعبر المتاهة باختيار حرف الجر المناسب."),
L("اللغة العربية","إعدادية / متوسطة",1,3,"الحال والتمييز","المنصوبات والتوابع","drift","city","ميّز الحال من التمييز بسرعة الانجراف."),
L("اللغة العربية","إعدادية / متوسطة",1,3,"النعت والبدل والتوكيد","التوابع","towers","castle","ابنِ أبراجك بإجابات التوابع الصحيحة."),
L("اللغة العربية","ثانوية",1,3,"التشبيه والاستعارة","البلاغة","wizard","moon","واجه التنانين بتمييز صور البيان."),
L("اللغة العربية","ثانوية",1,3,"الطباق والجناس والمحسنات البديعية","البلاغة","crossword","museum","حلّ تلميحات المحسنات البديعية حرفًا حرفًا."),
L("الرياضيات","ابتدائية",1,2,"الجمع والطرح حتى 100","العمليات الأساسية","catch","market","التقط ناتج الجمع والطرح الصحيح."),
L("الرياضيات","ابتدائية",3,4,"جدول الضرب والقسمة","الضرب والقسمة","car","city","سابق بسرعة جدول الضرب."),
L("الرياضيات","ابتدائية",4,6,"الكسور العادية والعشرية","الكسور","slice","island","قطّع الفاكهة إلى كسور متساوية."),
L("الرياضيات","ابتدائية",5,6,"المحيط والمساحة","الهندسة والقياس","blocks","school","رتّب الكتل واحسب المحيط والمساحة."),
L("الرياضيات","إعدادية / متوسطة",1,3,"الأعداد الصحيحة والعمليات عليها","الأعداد الصحيحة","submarine","sea","اغُص واصعد على خط الأعداد."),
L("الرياضيات","إعدادية / متوسطة",2,3,"المعادلات الخطية","الجبر","rocket","space","اهبط بالصاروخ بحل المعادلة."),
L("الرياضيات","ثانوية",1,3,"الدوال والتمثيل البياني","الدوال","flyer","sky","حلّق مع منحنى الدالة."),
L("الرياضيات","ثانوية",2,3,"الاحتمالات والإحصاء","الاحتمالات","bowling","stadium","احسب احتمال إسقاط القوارير."),
L("العلوم","ابتدائية",1,3,"أجزاء النبات ووظائفها","النباتات","farmgame","farm","ازرع محاصيلك وتعرّف أجزاء النبات."),
L("العلوم","ابتدائية",3,5,"دورة الماء في الطبيعة","الماء والطقس","boats","river","أبحر مع قطرة الماء في دورتها."),
L("العلوم","ابتدائية",4,6,"المجموعة الشمسية والكواكب","الفلك","spaceship","space","حلّق بين الكواكب ورتّبها."),
L("العلوم","ابتدائية",5,6,"جسم الإنسان وأجهزته","جسم الإنسان","cells","lab","التهم الخلايا وتعرّف أجهزة الجسم."),
L("العلوم","إعدادية / متوسطة",1,3,"الخلية ووظائف العضيات","الخلية","cells","lab","كبّر خليتك بإجابات العضيات."),
L("العلوم","إعدادية / متوسطة",1,3,"القوى والحركة","الفيزياء","train","city","قُد القطار بقوانين الحركة."),
L("العلوم","ثانوية",1,3,"الوراثة والحمض النووي","الوراثة","dig","cave","احفر عن أسرار الوراثة."),
L("الدراسات الاجتماعية","ابتدائية",3,6,"الخرائط والاتجاهات الأصلية","الجغرافيا","maze","desert","اعبر المتاهة بالاتجاهات الأصلية."),
L("الدراسات الاجتماعية","ابتدائية",4,6,"أفلاج عُمان والمياه","جغرافيا عُمان","boats","oasis","رحلة مع مياه الأفلاج العمانية العريقة: أنواعها وتوزيعها.","عُمان"),
L("الدراسات الاجتماعية","ابتدائية",4,6,"حصون عُمان وقلاعها: نزوى وبهلا","تاريخ عُمان وتراثها","towers","castle","ابنِ دفاع الحصن وتعرّف حصون نزوى وبهلا وتراث عُمان.","عُمان"),
L("الدراسات الاجتماعية","ابتدائية",3,6,"سلاحف رأس الجنز وخريف صلالة","بيئة عُمان","pirates","sea","أبحر مع سلاحف رأس الجنز إلى خريف صلالة الأخضر.","عُمان"),
L("الدراسات الاجتماعية","ابتدائية",4,6,"سفينة الغنجة وقوافل اللبان","تراث عُمان البحري","pirates","port","أبحر بالغنجة العمانية وتتبّع قوافل اللبان.","عُمان"),
L("الدراسات الاجتماعية","إعدادية / متوسطة",1,3,"المسجد الأقصى ومعالم القدس","معالم وتاريخ","maze","castle","رحلة معرفية بين أبواب القدس وساحات الأقصى وقبة الصخرة: معالم وتاريخ موثق.","فلسطين"),
L("الدراسات الاجتماعية","إعدادية / متوسطة",1,3,"الحضارات العربية القديمة","التاريخ","dig","museum","احفر عن آثار الحضارات العربية."),
L("الدراسات الاجتماعية","ثانوية",1,3,"التغير المناخي والبيئة","الجغرافيا البيئية","survival","island","اصمد في الجزيرة وواجه تحديات المناخ."),
L("اللغة الإنجليزية","ابتدائية",1,3,"Colors and Numbers","Vocabulary","balloons","rainbow","فرقع بالونات الألوان والأعداد بالإنجليزية."),
L("اللغة الإنجليزية","ابتدائية",4,6,"Present Simple Tense","Grammar","endless","city","اجرِ مع زمن المضارع البسيط."),
L("اللغة الإنجليزية","إعدادية / متوسطة",1,3,"Past Tense and Storytelling","Grammar","wordsearch","forest","ابحث عن أفعال الماضي في القصة."),
L("اللغة الإنجليزية","ثانوية",1,3,"Reading Comprehension Skills","Reading","crossword","school","مهارات فهم المقروء بالحروف المتقاطعة."),
L("التربية الإسلامية","ابتدائية",1,3,"أركان الإسلام الخمسة","العقيدة والعبادة","stars","moon","اجمع نجوم أركان الإسلام."),
L("التربية الإسلامية","ابتدائية",4,6,"قصص الأنبياء والعبر منها","السيرة والقصص","jumper","oasis","اقفز بين محطات قصص الأنبياء."),
L("التربية الإسلامية","إعدادية / متوسطة",1,3,"أخلاق المسلم وآدابه","الأخلاق","garden","garden","ازرع أخلاقًا حسنة في حديقتك."),
L("الحاسوب","ابتدائية",3,6,"مكونات الحاسوب الأساسية","عتاد الحاسوب","robots","lab","تعرّف مكونات الحاسوب مع الروبوتات."),
L("الحاسوب","إعدادية / متوسطة",1,3,"مقدمة في البرمجة والخوارزميات","البرمجة","connect","lab","صِل خطوات الخوارزمية بمسارات صحيحة."),
L("الحاسوب","ثانوية",1,3,"الذكاء الاصطناعي وأخلاقياته","تقنيات حديثة","galaxy","space","دافع عن المجرة بأسئلة الذكاء الاصطناعي.")
];
function lessonGameId(entry){return entry.mech+"-"+entry.world}
function bankLessons(){
  const map=new Map();
  bank.forEach(q=>{
    if(!q.lesson||q.lesson==="اللغة العربية")return;
    const key=[q.country,q.stage,q.grade,q.subject,q.lesson].join("|");
    if(!map.has(key))map.set(key,{subject:q.subject||"اللغة العربية",
      stage:q.stage||"ابتدائية",gradeName:q.grade||"",lesson:q.lesson,
      skill:q.skill||"",mech:"snake",world:"forest",
      desc:"درس من بنك أسئلتك الحالي موسوم بالبلد والصف والمادة.",
      country:q.country||"",fromBank:true,count:0,
      gameId:q.gameId||""});
    map.get(key).count++;
  });
  return[...map.values()];
}
function lessonBankCount(entry){
  return bank.filter(q=>normAr(q.lesson)===normAr(entry.lesson)).length;
}
function currentLessonFilters(){
  return{country:$("#lsCountry").value,stage:$("#lsStage").value,
    grade:$("#lsGrade").value,gradeIdx:$("#lsGrade").selectedIndex+1,
    subject:$("#lsSubject").value,search:normAr($("#lsSearch").value)};
}
function filteredLessons(){
  const f=currentLessonFilters();
  let list=LESSON_CATALOG.filter(e=>{
    if(e.country&&f.country!=="منهج عام"&&e.country!==f.country)return false;
    if(e.stage!==f.stage)return false;
    if(f.gradeIdx<e.from||f.gradeIdx>e.to)return false;
    if(f.subject&&e.subject!==f.subject)return false;
    return true;
  }).map(e=>({...e,gameId:lessonGameId(e),count:lessonBankCount(e)}));
  const bankList=bankLessons().filter(e=>{
    if(e.country&&f.country!=="منهج عام"&&e.country!==f.country)return false;
    if(e.stage&&e.stage!==f.stage)return false;
    if(e.gradeName&&e.gradeName!==f.grade)return false;
    if(f.subject&&e.subject&&e.subject!==f.subject)return false;
    return true;
  });
  const seen=new Set(list.map(e=>normAr(e.lesson)));
  bankList.forEach(e=>{if(!seen.has(normAr(e.lesson)))list.push(e)});
  if(f.search){
    const all=[...LESSON_CATALOG.map(e=>({...e,gameId:lessonGameId(e),
        count:lessonBankCount(e)})),...bankLessons()];
    const uniq=new Map();
    all.forEach(e=>{const k=normAr(e.lesson)+"|"+e.subject;
      if(!uniq.has(k))uniq.set(k,e)});
    list=[...uniq.values()].filter(e=>
      normAr(e.lesson+" "+e.subject+" "+e.skill+" "+(e.country||"")+" "+e.desc)
        .includes(f.search));
  }
  return list;
}
function lessonDeepLink(entry){
  const f=currentLessonFilters();
  const base=($("#appSiteUrl")&&$("#appSiteUrl").value.trim())||
    "https://barq-noor.github.io/barq-library/games/";
  const clean=base.split("#")[0].split("?")[0];
  const p=new URLSearchParams({
    country:entry.country||f.country,stage:entry.stage,
    grade:entry.gradeName||f.grade,subject:entry.subject,
    lesson:entry.lesson,game:entry.gameId||lessonGameId(entry)});
  return clean+"?"+p.toString();
}
function setPageMeta(title,desc){
  document.title=title;
  const set=(sel,val)=>{const m=document.querySelector(sel);
    if(m)m.setAttribute("content",val)};
  set('meta[name="description"]',desc);
  set('meta[property="og:title"]',title);
  set('meta[property="og:description"]',desc);
  set('meta[name="twitter:title"]',title);
  set('meta[name="twitter:description"]',desc);
}
function openLessonDetail(entry){
  const f=currentLessonFilters();
  const game=gameById(entry.gameId||lessonGameId(entry))||CATALOG[0];
  const count=entry.count!=null?entry.count:lessonBankCount(entry);
  const country=entry.country||f.country;
  const grade=entry.gradeName||f.grade;
  setPageMeta(entry.lesson+" — "+entry.subject+" | ألعاب برق التعليمية",
    "درس «"+entry.lesson+"» في "+entry.subject+" لـ"+grade+" ("+country+
    ") بلعبة «"+game.name+"» وأسئلة تفاعلية من منصة ألعاب برق التعليمية.");
  $("#lessonDetail").innerHTML=
   `<div class="dailyCard" style="margin:14px 0">
     <span class="big">${game.mech.icon}</span>
     <div style="flex:1;min-width:230px">
       <b style="font-size:1.3rem">📖 ${esc(entry.lesson)}</b>
       <div class="muted" style="line-height:1.9">${esc(entry.desc||"")}<br>
       🌍 ${esc(country)} · 🎓 ${esc(entry.stage)} — ${esc(grade)} · 📚 ${esc(entry.subject)}
       ${entry.skill?" · 🎯 المهارة: "+esc(entry.skill):""}<br>
       🎮 اللعبة المقترحة: <b>${esc(game.name)}</b>
       ${count?" · ❓ في بنكك الآن <b>"+count+"</b> سؤالًا لهذا الدرس":" · ❓ لا أسئلة لهذا الدرس في بنكك بعد — جهّزها بالمعالج"}</div>
     </div>
     <div style="display:flex;gap:10px;flex-wrap:wrap">
       <button class="btn" id="lsPlayBtn">▶ العب الآن</button>
       <button class="btn cyan" id="lsWizardBtn">🧙 جهّز أسئلة الدرس</button>
       <button class="btn ghost" id="lsCopyLinkBtn">🔗 انسخ رابط الدرس</button>
     </div>
   </div>`;
  $("#lsPlayBtn").onclick=()=>{
    openGame(game.id);
    toast("🎮 «"+game.name+"» — درس «"+entry.lesson+"»"+
      (count?" بأسئلة بنكك":" — جهّز أسئلة الدرس من المعالج لتظهر بواباته"))};
  $("#lsWizardBtn").onclick=()=>prefillWizard(entry,game);
  $("#lsCopyLinkBtn").onclick=()=>copyText(lessonDeepLink(entry),
    "🔗 نُسخ رابط الدرس العميق — شاركه مع طلابك أو زملائك");
  $("#lessonDetail").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"center"});
}
function prefillWizard(entry,game){
  const f=currentLessonFilters();
  const country=entry.country||f.country;
  if(WZ_COUNTRIES.includes(country))$("#wzCountry").value=country;
  $("#wzStage").value=entry.stage;
  $("#wzStage").dispatchEvent(new Event("change"));
  const grade=entry.gradeName||f.grade;
  const gradeOpts=[...$("#wzGrade").options].map(o=>o.value);
  if(gradeOpts.includes(grade))$("#wzGrade").value=grade;
  const subjOpts=[...$("#wzSubject").options].map(o=>o.value);
  if(subjOpts.includes(entry.subject))$("#wzSubject").value=entry.subject;
  $("#wzLesson").value=entry.lesson;
  if(entry.skill)$("#wzSkill").value=entry.skill;
  $("#wzMech").value=game.mech.id;$("#wzWorld").value=game.world.id;
  $("#wzGameSearch").value=game.name;
  wzSummary();showView("wizard");
  toast("🧙 ضُبط المعالج على: "+country+" · "+grade+" · "+entry.lesson);
}
function renderLessons(){
  const f=currentLessonFilters();
  $("#lsCrumb").innerHTML=
    `<b>🌍 ${esc(f.country)}</b><span class="sep">←</span><b>${esc(f.stage)}</b>`+
    `<span class="sep">←</span><b>${esc(f.grade)}</b><span class="sep">←</span>`+
    `<b>${esc(f.subject||"كل المواد")}</b>`+
    (f.search?`<span class="sep">·</span><span>بحث: «${esc($("#lsSearch").value)}»</span>`:"");
  const list=filteredLessons();
  const grid=$("#lessonGrid");
  if(!list.length){
    grid.innerHTML='<div class="empty"><span class="big">📚</span>'+
      'لا دروس جاهزة لهذا الاختيار بعد. جرّب مادة أخرى أو ابحث بالعربية، '+
      'أو جهّز درسك بنفسك في معالج الأسئلة وسيظهر هنا موسومًا بمنهجك.</div>';
    return;
  }
  grid.innerHTML=list.map((e,i)=>{
    const game=gameById(e.gameId||lessonGameId(e))||CATALOG[0];
    const w=game.world;
    return `<article class="card lessonCard">
      <div class="art" style="background:linear-gradient(160deg,${w.sky1},${w.sky2})">
        <span class="wid">${esc(e.subject)}</span>
        <span class="big">${game.mech.icon}</span>
        <span class="scene"><span>${w.scene[0]||""}</span><span>${w.scene[1]||""}</span></span>
      </div>
      <div class="body">
        <h3>${esc(e.lesson)}</h3>
        <div class="meta">${esc(e.desc||"")}</div>
        <div class="badges">
          <span class="badge">${esc(e.stage)}</span>
          ${e.country?`<span class="badge cls">🌍 ${esc(e.country)}</span>`:""}
          ${e.skill?`<span class="badge">🎯 ${esc(e.skill)}</span>`:""}
          ${e.count?`<span class="badge diff1">❓ ${e.count} سؤالًا في بنكك</span>`:
            `<span class="badge diff2">🧙 جهّز أسئلته</span>`}
        </div>
        <div class="meta">🎮 اللعبة المقترحة: <b>${esc(game.name)}</b></div>
        <div class="playRow">
          <button class="btn small" data-lesson-open="${i}">📖 صفحة الدرس</button>
          <button class="btn cyan small" data-lesson-play="${i}">▶ العب</button>
        </div>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-lesson-open]").forEach(b=>
    b.onclick=()=>openLessonDetail(list[+b.dataset.lessonOpen]));
  grid.querySelectorAll("[data-lesson-play]").forEach(b=>
    b.onclick=()=>{const e=list[+b.dataset.lessonPlay];
      const game=gameById(e.gameId||lessonGameId(e))||CATALOG[0];
      openGame(game.id);toast("🎮 «"+game.name+"» — درس «"+e.lesson+"»")});
}
function renderLeaderboard(){
  const wrap=$("#leaderboardWrap");if(!wrap)return;
  if(!results.length){
    wrap.innerHTML='<div class="empty"><span class="big">🥇</span>لا نتائج بعد — العب أول جولة فردية أو جماعية وستظهر لوحة الصدارة هنا.</div>';
    return;
  }
  const top=[...results].sort((a,b)=>b.score-a.score).slice(0,10);
  const medals=["🥇","🥈","🥉"];
  wrap.innerHTML=top.map((r,i)=>
    `<div class="leaderRow"><span class="rank">${medals[i]||(i+1)}</span>
     <span><b>${esc(r.name)}</b>${r.mode==="class"?' <span class="badge cls">جماعي</span>':""}
     <span class="muted"> · ${esc(r.gameName)} · ${r.percent}٪</span></span>
     <span class="pts">⭐ ${r.score}</span></div>`).join("");
}
function initLessons(){
  $("#lsCountry").innerHTML=WZ_COUNTRIES.map(c=>`<option>${c}</option>`).join("");
  $("#lsCountry").value="عُمان";
  const fillGrades=()=>{
    $("#lsGrade").innerHTML=WZ_GRADES[$("#lsStage").value]
      .map(g=>`<option>${g}</option>`).join("");
    if($("#lsStage").value==="ابتدائية")$("#lsGrade").selectedIndex=3;
  };
  fillGrades();
  $("#lsStage").addEventListener("change",()=>{fillGrades();
    $("#lessonDetail").innerHTML="";renderLessons()});
  ["#lsCountry","#lsGrade","#lsSubject"].forEach(sel=>
    $(sel).addEventListener("change",()=>{$("#lessonDetail").innerHTML="";renderLessons()}));
  let searchTimer=null;
  $("#lsSearch").addEventListener("input",()=>{
    clearTimeout(searchTimer);searchTimer=setTimeout(renderLessons,160)});
  $$("[data-goto]").forEach(b=>b.onclick=()=>showView(b.dataset.goto));
  const hwBtn=$("#hubHomeworkBtn");
  if(hwBtn)hwBtn.onclick=()=>{showView("teacher");
    setTimeout(()=>$("#homeworkPanel").scrollIntoView(
      {behavior:settings.reduceMotion?"auto":"smooth",block:"center"}),60)};
  renderLessons();renderLeaderboard();
}
function applyLessonDeepLink(){
  const p=new URLSearchParams(location.search);
  const lesson=p.get("lesson");
  if(!lesson&&!p.get("country")&&!p.get("subject"))return false;
  const country=p.get("country"),stage=p.get("stage"),
    grade=p.get("grade"),subject=p.get("subject"),gameId=p.get("game");
  if(country&&WZ_COUNTRIES.includes(country))$("#lsCountry").value=country;
  if(stage&&WZ_GRADES[stage]){$("#lsStage").value=stage;
    $("#lsStage").dispatchEvent(new Event("change"))}
  if(grade){const opts=[...$("#lsGrade").options].map(o=>o.value);
    if(opts.includes(grade))$("#lsGrade").value=grade}
  if(subject){const opts=[...$("#lsSubject").options].map(o=>o.value);
    if(opts.includes(subject))$("#lsSubject").value=subject}
  renderLessons();showView("lessons");
  if(lesson){
    const entry=LESSON_CATALOG.find(e=>normAr(e.lesson)===normAr(lesson))||
      bankLessons().find(e=>normAr(e.lesson)===normAr(lesson))||
      {subject:subject||"اللغة العربية",stage:stage||$("#lsStage").value,
       gradeName:grade||"",lesson,skill:"",mech:"snake",world:"forest",
       desc:"درس من رابط عميق — العب بلعبته المقترحة أو جهّز أسئلته في المعالج.",
       country:country||"",count:lessonBankCount({lesson})};
    if(gameId&&gameById(gameId))entry.gameId=gameId;
    openLessonDetail(entry);
  }
  return true;
}
/* ربط العروض الجديدة بالتنقل */
const __origShowView=showView;
showView=function(name){
  __origShowView(name);
  if(name==="lessons")renderLessons();
  if(name==="classroom")renderLeaderboard();
  if(name==="export"){refreshIconPreview();updatePwaStatus()}
};
initExportCenter();
initLessons();
applyLessonDeepLink();
const __heroLessons=$("#heroLessonsBtn");if(__heroLessons)__heroLessons.onclick=()=>showView("lessons");
const __heroExport=$("#heroExportBtn");if(__heroExport)__heroExport.onclick=()=>showView("export");


/* ================= فرصة يلعب + ضد الملل =================
   لعب حر تجريبي، فرصة ثانية بتلميح، أحداث مفاجئة، قوى خاصة،
   تحديات قصيرة، صيغ أسئلة متنوعة، عدّ تنازلي للعودة للعب، خريطة تقدم. */
let chanceSettings=Object.assign({enabled:true,chances:1,formats:true},
  store("barq_second_chance_v1")||{});
const saveChanceSettings=()=>store("barq_second_chance_v1",chanceSettings);
let qDisplay=null,qAttempts=0,qReturnInt=null,qSecondInt=null;
const POWER_INFO={shield:{icon:"🛡️",name:"درع"},boost:{icon:"⚡",name:"دفعة قوة"},
  freeze:{icon:"❄️",name:"تجميد"}};

function initFunSettings(){
  const en=$("#scEnabled"),ch=$("#scChances"),fm=$("#qFormatsEnabled");
  if(en){en.checked=!!chanceSettings.enabled;
    en.onchange=()=>{chanceSettings.enabled=en.checked;saveChanceSettings();
      toast(en.checked?"💛 فُعّلت الفرصة الثانية عند الخطأ":"أُوقفت الفرصة الثانية — الخطأ يُخصم كاملًا فورًا")}}
  if(ch){ch.value=String(chanceSettings.chances||1);
    ch.onchange=()=>{chanceSettings.chances=+ch.value;saveChanceSettings();
      toast("💛 عدد الفرص الإضافية لكل سؤال: "+ch.value)}}
  if(fm){fm.checked=chanceSettings.formats!==false;
    fm.onchange=()=>{chanceSettings.formats=fm.checked;saveChanceSettings();
      toast(fm.checked?"🎲 فُعّل تنويع صيغ الأسئلة":"ستظهر الأسئلة اختيارًا من متعدد فقط")}}
  const freeBtn=$("#freePlayBtn");
  if(freeBtn)freeBtn.onclick=()=>startGame(true);
  const hudQ=$("#hudQuestionsBtn");
  if(hudQ)hudQ.onclick=switchToQuestionsMode;
  const finQ=$("#finishQuestionsBtn");
  if(finQ)finQ.onclick=()=>{$("#finishModal").classList.remove("on");switchToQuestionsMode()};
  $$(".powerBtn").forEach(b=>b.onclick=()=>usePower(b.dataset.power));
  const hold=$("#qHoldBtn");
  if(hold)hold.onclick=()=>{clearInterval(qReturnInt);hold.style.display="none";
    const nx=$("#qNext");nx.textContent=nx.textContent.replace(/\s*\(\d+\)\s*$/,"")+" ▶"};
  $("#qNext").addEventListener("click",()=>{clearInterval(qReturnInt);
    const h=$("#qHoldBtn");if(h)h.style.display="none"});
}
function switchToQuestionsMode(){
  S=null;paused=false;
  $("#hud").classList.remove("on");$("#touchBtns").classList.remove("on");
  $("#setupPanel").style.display="";
  $("#setupPanel").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth",block:"center"});
  const name=$("#studentName");
  if(playModeSel==="solo"&&name&&!name.value.trim())name.focus();
  toast("❓ وضع الأسئلة: اكتب الاسم واضغط «ابدأ اللعب» — 6 بوابات أسئلة ونقاط رسمية وبطاقة نتيجة");
}
function usePower(kind){
  if(!S||!G||S.finished||paused)return;
  if(!S.powers||!S.powers[kind]){toast("لا تملك هذه القوة بعد — اكسبها بإجابة صحيحة أو حدث مفاجئ");return}
  S.powers[kind]--;
  if(kind==="shield"){G.invulnT=Math.max(G.invulnT,7);showMsg("🛡️ درع برق! حماية من الاصطدام 7 ثوانٍ")}
  if(kind==="boost"){G.boostT=Math.max(G.boostT,6);showMsg("⚡ دفعة قوة! سرعة وقوة 6 ثوانٍ")}
  if(kind==="freeze"){G.freezeT=5;showMsg("❄️ تجميد! تباطأ الخصوم والعوائق 5 ثوانٍ")}
  if(typeof sfx==="function")sfx("correct");
  if(typeof buzz==="function")buzz(50);
  updateHUD();
}
function earnPower(){
  if(!S)return null;
  S.powers=S.powers||{shield:0,boost:0,freeze:0};
  const kinds=["shield","boost","freeze"];
  const kind=kinds[(S.correct+S.gates)%3];
  S.powers[kind]=(S.powers[kind]||0)+1;
  return kind;
}
/* أحداث مفاجئة وتحديات قصيرة أثناء اللعب */
function funTick(){
  if(!S||!G||S.finished||paused||S._funTicking)return;
  if(!$("#view-game").classList.contains("on"))return;
  S._funTicking=true;
  try{
    if(S.nextEventAt===undefined)S.nextEventAt=14+Math.random()*8;
    if(S.challenge){
      const c=S.challenge;
      if(G.actions-c.startActions>=c.need){
        S.challenge=null;
        addPoints(c.reward,G.p.x,G.p.y-80,"🎯 +"+c.reward);
        const kind=earnPower();
        showMsg("🎯 أنجزت التحدي القصير! +"+c.reward+" نقطة وقوة "+POWER_INFO[kind].icon+" "+POWER_INFO[kind].name,3400);
        if(typeof confettiBurst==="function")confettiBurst();
        if(typeof sfx==="function")sfx("fanfare");
      }else if(S.playTime>c.deadline){
        S.challenge=null;
        showMsg("⏰ انتهى وقت التحدي القصير — تحدٍّ جديد قادم قريبًا!",2600);
      }
    }
    if(S.playTime>=S.nextEventAt){
      S.nextEventAt=S.playTime+20+Math.random()*14;
      if(!S.challenge&&Math.random()<.45){
        const need=4+Math.floor(Math.random()*4);
        S.challenge={need,startActions:G.actions,deadline:S.playTime+16,reward:100};
        showMsg("🎯 تحدٍّ قصير: حقّق "+need+" إنجازات في اللعب خلال 16 ثانية واكسب +100 وقوة خاصة!",3800);
      }else{
        const events=[
          ()=>{S.doubleUntil=S.playTime+10;showMsg("🌈 قوس المكافأة! نقاط اللعب مضاعفة ×2 لمدة 10 ثوانٍ",3400)},
          ()=>{G.invulnT=Math.max(G.invulnT,6);showMsg("🛡️ حدث مفاجئ: درع حماية 6 ثوانٍ!",3200)},
          ()=>{G.boostT=Math.max(G.boostT,5);showMsg("⏩ حدث مفاجئ: دفعة سرعة وقوة!",3200)},
          ()=>{addPoints(80,G.p.x,G.p.y-80,"🎁 +80");showMsg("🎁 صندوق مفاجأة! +80 نقطة",3200)},
          ()=>{const k=earnPower();showMsg("⭐ نجمة الحظ! كسبت قوة "+POWER_INFO[k].icon+" "+POWER_INFO[k].name+" — فعّلها من أزرار القوى أعلى اللعبة",3600)},
          ()=>{G.freezeT=4;showMsg("🌨️ موجة برد مفاجئة! تباطأ الخصوم 4 ثوانٍ",3200)}
        ];
        pick(events)();
        if(typeof sfx==="function")sfx("coin");
        burst(G.p.x,G.p.y-40,"#fbbf24");
      }
    }
    const chEl=$("#hudChallenge");
    if(chEl)chEl.textContent=S.challenge?
      "🎯 التحدي: "+Math.min(S.challenge.need,G.actions-S.challenge.startActions)+
      "/"+S.challenge.need+" · "+Math.max(0,Math.ceil(S.challenge.deadline-S.playTime))+"ث":
      (S.doubleUntil&&S.playTime<S.doubleUntil?"🌈 نقاط ×2":"");
  }finally{S._funTicking=false}
}
const __origUpdateHUD=updateHUD;
updateHUD=function(){
  __origUpdateHUD();
  if(!S)return;
  const badge=$("#hudFreeBadge");
  if(badge)badge.classList.toggle("on",!!S.free);
  const hudQ=$("#hudQuestionsBtn");
  if(hudQ)hudQ.style.display=S.free?"":"none";
  const pips=$("#hudPips");if(pips)pips.style.display=S.free?"none":"";
  $$(".powerBtn").forEach(b=>{
    const n=S.powers?S.powers[b.dataset.power]||0:0;
    b.textContent=POWER_INFO[b.dataset.power].icon+" "+POWER_INFO[b.dataset.power].name+" ×"+n;
    b.disabled=!n||paused;
  });
  funTick();
};
/* إنهاء اللعب الحر دون تسجيل رسمي */
const __origFinishGame=finishGame;
finishGame=function(){
  if(S&&S.free){
    S.finished=true;paused=true;clearInterval(qTimerInt);
    $("#qModal").classList.remove("on");
    $("#finishTitle").textContent="🎮 أحسنت يا بطل! انتهت جولة اللعب الحر";
    $("#finishBody").innerHTML=
      `<div class="finishStats">
        <div><b>${S.score}</b>نقاط اللعب الحر</div>
        <div><b>${Math.round((G?G.progress:0)*100)}٪</b>تقدمك في اللعبة</div>
        <div><b>${Math.round(S.playTime)}ث</b>زمن اللعب</div>
      </div>
      <p class="muted" style="text-align:center">🎮 ${esc(currentGame.name)} — لعب حر تجريبي:
      لم تُسجَّل أي نتيجة رسمية ولم تُطرح أسئلة. جاهز الآن للعب بالأسئلة وكسب النقاط وبطاقة النتيجة؟</p>`;
    const img=$("#cardImg");img.style.display="none";img.removeAttribute("src");
    ["#dlCard","#dlCert","#dlResultFile","#finishTour"].forEach(sel=>{
      const el=$(sel);if(el)el.style.display="none"});
    const fq=$("#finishQuestionsBtn");if(fq)fq.style.display="";
    $("#againBtn").textContent="🔁 العب حرًا مجددًا";
    $("#finishModal").classList.add("on");
    $("#setupPanel").style.display="";
    burst(W/2,200,"#34d399");drawScene();
    if(typeof sfx==="function")sfx("fanfare");
    return;
  }
  ["#dlCard","#dlCert","#dlResultFile"].forEach(sel=>{
    const el=$(sel);if(el)el.style.display=""});
  const fq=$("#finishQuestionsBtn");if(fq)fq.style.display="none";
  $("#againBtn").textContent="🔁 العب مجددًا";
  __origFinishGame();
};
/* خريطة تقدم العوالم القابلة للفتح */
const __origRenderProfile=renderProfile;
renderProfile=function(){
  __origRenderProfile();
  const box=$("#profileBox");if(!box)return;
  const p=profileData();
  const unlocked=clamp(1+Math.floor(p.correct/8),1,WORLDS.length);
  const map=document.createElement("div");
  map.innerHTML=`<div style="margin-top:14px"><b>🗺️ خريطة تقدم العوالم:</b>
    فتحت <b>${unlocked}</b> من ${WORLDS.length} عالمًا — كل 8 إجابات صحيحة تفتح عالمًا جديدًا.
    انقر عالمًا مفتوحًا لعرض ألعابه.</div>
    <div class="worldMap">${WORLDS.map((w,i)=>
      `<button type="button" class="worldNode ${i<unlocked?"":"locked"} ${i===unlocked-1?"current":""}"
        data-world-node="${w.id}" ${i<unlocked?"":"disabled"}
        title="${i<unlocked?"عالم "+esc(w.name)+" — مفتوح":"عالم "+esc(w.name)+" — يُفتح عند "+((i)*8)+" إجابة صحيحة"}"
        aria-label="عالم ${esc(w.name)} ${i<unlocked?"مفتوح":"مقفل"}">${i<unlocked?w.icon:"🔒"}</button>`).join("")}</div>`;
  box.appendChild(map);
  map.querySelectorAll("[data-world-node]").forEach(b=>b.onclick=()=>{
    F.world=b.dataset.worldNode;F.page=1;$("#fWorld").value=b.dataset.worldNode;
    renderCatalog();
    $("#grid").scrollIntoView({behavior:settings.reduceMotion?"auto":"smooth"});
    toast("🗺️ ألعاب عالم "+(WORLDS.find(w=>w.id===b.dataset.worldNode)||{}).name);
  });
};

/* ---------- صيغ أسئلة متنوعة + فرصة ثانية ---------- */
function qHint(q){
  if(q.mistake)return q.mistake;
  return "ركّز في مهارة «"+(q.skill||"الدرس")+"» وقارن الاختيارات ببعضها، واستبعد ما لا يناسب السؤال.";
}
function buildQDisplay(q,gate){
  const mcq={type:"mcq",label:"اختيار من متعدد",prompt:q.q,
    choices:q.choices,answer:q.answer};
  if(chanceSettings.formats===false)return mcq;
  const rotation=["mcq","tf","fill","order","match","mcq"];
  const wanted=rotation[gate%rotation.length];
  if(wanted==="tf"&&q.choices.length>=2){
    const truthful=Math.random()<.5;
    const shown=truthful?q.choices[q.answer]:
      pick(q.choices.filter((c,i)=>i!==q.answer));
    return{type:"tf",label:"صح أم خطأ؟",
      prompt:"صح أم خطأ؟ الإجابة الصحيحة عن السؤال التالي هي: «"+shown+"»\n"+q.q,
      choices:["✔ صح","✖ خطأ"],answer:truthful?0:1,
      correctText:q.choices[q.answer]};
  }
  if(wanted==="fill"){
    return{type:"fill",label:"إكمال فراغ",
      prompt:q.q.replace(/[؟?]\s*$/,"")+" … الإجابة: ______",
      choices:q.choices,answer:q.answer};
  }
  if(wanted==="order"){
    const correct=q.choices[q.answer];
    let tokens=correct.trim().split(/\s+/).filter(Boolean);
    if(tokens.length<2)tokens=[...correct.trim()];
    if(tokens.length>=3&&tokens.length<=8&&new Set(tokens).size===tokens.length){
      return{type:"order",label:"ترتيب",
        prompt:"رتّب "+(correct.includes(" ")?"كلمات":"حروف")+
          " الإجابة الصحيحة عن السؤال التالي بالضغط عليها بالترتيب:\n"+q.q,
        tokens,correctText:correct};
    }
    return mcq;
  }
  if(wanted==="match"&&S&&S.pool){
    const others=shuffle(S.pool.filter(x=>x!==q&&
      x.choices[x.answer]!==q.choices[q.answer]&&x.q!==q.q));
    const seen=new Set([q.choices[q.answer]]);const pairs=[q];
    for(const o of others){
      const ans=o.choices[o.answer];
      if(seen.has(ans))continue;
      seen.add(ans);pairs.push(o);
      if(pairs.length>=3)break;
    }
    if(pairs.length>=3){
      return{type:"match",label:"مطابقة",
        prompt:"طابِق كل سؤال بإجابته الصحيحة: اختر سؤالًا ثم إجابته.",
        pairs:pairs.map(x=>({q:x.q,a:x.choices[x.answer]})),
        correctText:q.choices[q.answer]};
    }
    return mcq;
  }
  return mcq;
}
function startQTimer(seconds,onTimeout){
  clearInterval(qTimerInt);clearInterval(qSecondInt);
  let left=seconds;
  $("#qTimerWrap").style.display="block";
  $("#qTimerBar").style.width="100%";
  qTimerInt=setInterval(()=>{left-=.1;
    $("#qTimerBar").style.width=clamp(left/seconds*100,0,100)+"%";
    if(left<=0){clearInterval(qTimerInt);onTimeout()}},100);
}
openQuestion=function(){
  if(!S||S.finished||S.free||S.gates>=6)return;
  paused=true;currentQ=nextQuestion();if(!currentQ)return;
  qAttempts=0;
  qDisplay=buildQDisplay(currentQ,S.gates);
  const cls=S.mode==="class";
  $("#qTeam").style.display=cls?"block":"none";
  if(cls)$("#qTeam").textContent=(S.turn?"🔴":"🔵")+" دور "+S.teams[S.turn]+
    " في الإجابة — النقاط: "+S.teamScores[0]+" × "+S.teamScores[1];
  $("#qGateLabel").innerHTML="❓ بوابة السؤال "+(S.gates+1)+" من 6"+
    " · المستوى "+currentQ.level+" · 🎯 "+esc(currentQ.skill||"")+
    (currentQ._retry?" · 🔁 سؤال تثبيت للمهارة التي تعثرت فيها":"")+
    " · الصحيحة +150 ⚡ والخاطئة −75 ❄️"+
    (chanceSettings.enabled?" · 💛 عندك فرصة ثانية بتلميح (+75)":"")+
    '<br><span class="qFormatBadge">🎲 صيغة السؤال: '+esc(qDisplay.label)+"</span>";
  if(typeof guideSay==="function")guideSay("q",currentQ._retry?
    "هذا سؤال تثبيت لمهارة «"+currentQ.skill+"» بصيغة جديدة — أرني أنك أتقنتها!":
    "ركّز يا بطل في مهارة «"+(currentQ.skill||"")+"»، فكّر قبل أن تختار!");
  $("#qQuestion").textContent=qDisplay.prompt;
  $("#qFeedback").className="";$("#qFeedback").style.display="none";
  $("#qNext").style.display="none";
  const hold=$("#qHoldBtn");if(hold)hold.style.display="none";
  renderQChoices();
  $("#qModal").classList.add("on");
  clearInterval(qTimerInt);
  if(cls)startQTimer(qDisplay.type==="match"||qDisplay.type==="order"?35:20,
    ()=>finalizeAnswer(null,false,true));
  else $("#qTimerWrap").style.display="none";
  if(typeof settings!=="undefined"&&settings.tts&&typeof readQuestionAloud==="function")
    setTimeout(readQuestionAloud,350);
};
function renderQChoices(){
  const box=$("#qChoices");const L=["أ","ب","ج","د"];
  if(qDisplay.type==="order"){
    qDisplay.picked=[];
    box.innerHTML=`<div class="orderSeq" id="orderSeq">اضغط ${qDisplay.correctText.includes(" ")?"الكلمات":"الحروف"} بالترتيب…</div>
      <div class="orderTokens">${shuffle(qDisplay.tokens.map((t,i)=>({t,i})))
        .map(o=>`<button class="orderToken" data-token="${o.i}">${esc(o.t)}</button>`).join("")}</div>
      <div style="margin-top:12px"><button class="btn ghost small" id="orderReset">↩ إعادة الترتيب</button></div>`;
    box.querySelectorAll("[data-token]").forEach(b=>b.onclick=()=>{
      b.disabled=true;qDisplay.picked.push(+b.dataset.token);
      const sep=qDisplay.correctText.includes(" ")?" ":"";
      $("#orderSeq").textContent=qDisplay.picked.map(i=>qDisplay.tokens[i]).join(sep);
      if(qDisplay.picked.length===qDisplay.tokens.length){
        const ok=qDisplay.picked.every((v,i)=>v===i);
        if(ok)finalizeAnswer(qDisplay.picked,true,false);
        else secondChanceOrFinalize(qDisplay.picked,()=>{
          qDisplay.picked=[];
          box.querySelectorAll("[data-token]").forEach(x=>x.disabled=false);
          $("#orderSeq").textContent="حاول الترتيب من جديد بالتلميح أعلاه…";
        });
      }
    });
    $("#orderReset").onclick=()=>{qDisplay.picked=[];
      box.querySelectorAll("[data-token]").forEach(x=>x.disabled=false);
      $("#orderSeq").textContent="اضغط بالترتيب…"};
    return;
  }
  if(qDisplay.type==="match"){
    qDisplay.matched=new Set();qDisplay.selected=null;qDisplay.mistakes=0;
    const rights=shuffle(qDisplay.pairs.map((p,i)=>({a:p.a,i})));
    box.innerHTML=`<div class="matchGrid">
      <div class="matchCol">${qDisplay.pairs.map((p,i)=>
        `<button class="matchBtn" data-match-q="${i}">❓ ${esc(p.q)}</button>`).join("")}</div>
      <div class="matchCol">${rights.map(r=>
        `<button class="matchBtn" data-match-a="${r.i}">💡 ${esc(r.a)}</button>`).join("")}</div>
    </div>`;
    const refresh=()=>{
      box.querySelectorAll("[data-match-q]").forEach(b=>{
        const i=+b.dataset.matchQ;
        b.classList.toggle("done",qDisplay.matched.has(i));
        b.classList.toggle("sel",qDisplay.selected===i);
        b.disabled=qDisplay.matched.has(i)});
      box.querySelectorAll("[data-match-a]").forEach(b=>{
        const i=+b.dataset.matchA;
        b.classList.toggle("done",qDisplay.matched.has(i));
        b.disabled=qDisplay.matched.has(i)});
    };
    box.querySelectorAll("[data-match-q]").forEach(b=>b.onclick=()=>{
      qDisplay.selected=+b.dataset.matchQ;refresh()});
    box.querySelectorAll("[data-match-a]").forEach(b=>b.onclick=()=>{
      if(qDisplay.selected===null){toast("اختر سؤالًا أولًا ثم إجابته");return}
      const qi=qDisplay.selected,ai=+b.dataset.matchA;
      if(qi===ai){
        qDisplay.matched.add(qi);qDisplay.selected=null;refresh();
        if(typeof sfx==="function")sfx("coin");
        if(qDisplay.matched.size===qDisplay.pairs.length)
          finalizeAnswer(qDisplay.pairs.map(p=>p.a),
            qDisplay.mistakes<=(chanceSettings.enabled?1:0),false);
      }else{
        qDisplay.mistakes++;qAttempts=Math.max(qAttempts,1);b.classList.add("bad");
        setTimeout(()=>b.classList.remove("bad"),700);
        if(typeof sfx==="function")sfx("wrong");
        if(!chanceSettings.enabled||qDisplay.mistakes>1)
          finalizeAnswer(qDisplay.pairs[qi].a,false,false);
        else showHintFeedback("هذه ليست إجابة السؤال المختار. "+
          qHint(currentQ)+" — عندك محاولة مطابقة أخرى دون خصم كامل.");
      }
    });
    return;
  }
  box.innerHTML=qDisplay.choices.map((c,i)=>
    `<button class="choice" data-i="${i}"><span class="ltr">${L[i]}</span>${esc(c)}</button>`).join("");
  box.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{
    const idx=+b.dataset.i;
    if(idx===qDisplay.answer)finalizeAnswer(idx,true,false);
    else secondChanceOrFinalize(idx,()=>{
      b.disabled=true;b.classList.add("wrong");
    });
  });
}
function showHintFeedback(text){
  const fb=$("#qFeedback");
  fb.className="bad";fb.style.display="block";
  fb.innerHTML="💛 <b>فرصة ثانية!</b> "+esc(text)+
    "<br>أجب الآن خلال <b>12 ثانية</b>: الصحيحة <b>+"+(qAttempts>=2?40:75)+
    " نقطة</b>، والخطأ مجددًا خصم مخفف فقط.";
  if(typeof guideSay==="function")
    guideSay("q","لا تستسلم يا بطل! خذ التلميح وحاول مرة أخرى 💛");
}
function secondChanceOrFinalize(wrongIdx,resetUI){
  const q=currentQ;if(!q)return;
  const maxChances=chanceSettings.enabled?(chanceSettings.chances||1):0;
  const remainingChoices=qDisplay.choices?qDisplay.choices.length:99;
  if(qAttempts<maxChances&&remainingChoices>2){
    qAttempts++;
    if(resetUI)resetUI();
    if(typeof sfx==="function")sfx("wrong");
    showHintFeedback("تلميح: "+qHint(q));
    startQTimer(12,()=>finalizeAnswer(null,false,true));
    return;
  }
  finalizeAnswer(wrongIdx,false,false);
}
function finalizeAnswer(idx,ok,timeout){
  if(!currentQ)return;
  clearInterval(qTimerInt);clearInterval(qSecondInt);
  const q=currentQ,L=["أ","ب","ج","د"];
  const attempt=qAttempts;
  const pointsTable=[150,75,40],penaltyTable=[75,35,20];
  if(qDisplay&&(qDisplay.type==="mcq"||qDisplay.type==="fill"||qDisplay.type==="tf")){
    $$("#qChoices .choice").forEach(b=>{b.disabled=true;const i=+b.dataset.i;
      if(i===qDisplay.answer)b.classList.add("right");
      if(i===idx&&!ok)b.classList.add("wrong")});
  }else{
    $$("#qChoices button").forEach(b=>b.disabled=true);
  }
  S.gateResults[S.gates]=ok;
  let streakBonus=0,earned=null;
  if(ok){
    S.correct++;if(S.mode==="class")S.teamCorrect[S.turn]++;
    if(attempt===0){
      S.streakCount=(S.streakCount||0)+1;
      streakBonus=S.streakCount>=3?75:S.streakCount===2?50:0;
    }else S.streakCount=Math.max(1,S.streakCount||0);
    S.bestStreak=Math.max(S.bestStreak||0,S.streakCount);
    addPoints(pointsTable[Math.min(attempt,2)]+streakBonus);
    pendingEffect="boost";
    earned=earnPower();
    if(streakBonus&&typeof confettiBurst==="function")confettiBurst();
  }else{
    S.wrong++;S.streakCount=0;
    if(!(timeout&&attempt===0))addPoints(-penaltyTable[Math.min(attempt,2)]);
    pendingEffect="stun";
  }
  const recordIdx=(qDisplay&&(qDisplay.type==="mcq"||qDisplay.type==="fill")&&
    typeof idx==="number")?idx:(ok?q.answer:q.choices.findIndex((c,i)=>i!==q.answer));
  const adaptNote=recordAnswer(q,timeout?null:recordIdx,ok,timeout);
  if(typeof sfx==="function")sfx(ok?"correct":"wrong");
  if(ok&&typeof buzz==="function")buzz(60);
  if(typeof guideSay==="function")guideSay("q",ok?
    (attempt>0?"أحسنت! استفدت من الفرصة الثانية وأتقنتها 💛":
     q._retry?"أحسنت! أتقنت مهارة «"+q.skill+"» الآن 🎉":
     "رائع! إجابة صحيحة، واصل التقدم ⚡"):
    "لا بأس يا بطل، الخطأ خطوة للتعلم. اقرأ الشرح وسأعيد لك المهارة بصيغة أخرى.");
  const correctText=qDisplay&&qDisplay.correctText?qDisplay.correctText:q.choices[q.answer];
  const fb=$("#qFeedback");
  fb.className=ok?"good":"bad";fb.style.display="block";
  fb.innerHTML=(ok?
    "🎉 <b>إجابة صحيحة"+(attempt>0?" في الفرصة الثانية":"")+"! +"+
      (pointsTable[Math.min(attempt,2)]+streakBonus)+" نقطة</b>"+
      (streakBonus?" 🔥 مكافأة سلسلة "+S.streakCount+" إجابات متتالية (+"+streakBonus+")":"")+
      " ودفعة قوة ⚡ داخل اللعبة."+
      (earned?"<br>🎁 كسبت قوة خاصة: "+POWER_INFO[earned].icon+" <b>"+
        POWER_INFO[earned].name+"</b> — فعّلها من أزرار القوى أعلى اللعبة متى احتجتها.":"")
    :timeout&&attempt===0?
      "⏰ <b>انتهى الوقت!</b> الإجابة الصحيحة: <b>"+esc(correctText)+"</b> — ينتقل الدور وتباطؤ قصير ❄️."
    :timeout?
      "⏰ <b>انتهت مهلة الفرصة الثانية!</b> خصم مخفف −"+penaltyTable[Math.min(attempt,2)]+
      " فقط. الصحيحة: <b>"+esc(correctText)+"</b>."
    :"❌ <b>إجابة خاطئة −"+penaltyTable[Math.min(attempt,2)]+" نقطة</b> وتباطؤ ❄️. الصحيحة: <b>"+
      esc(correctText)+"</b>.")+
    (q.explain?"<br>💡 <b>لماذا؟</b> "+esc(q.explain):"")+
    (!ok?"<br>🧭 <b>سبب الخطأ الشائع:</b> "+esc(q.mistake||
      ("الخلط بين الاختيارات في مهارة «"+(q.skill||"")+"»؛ قارن بينها ولاحظ الفرق قبل الاختيار.")):"")+
    (adaptNote?"<br>🧠 "+esc(adaptNote):"");
  S.gates++;currentQ=null;qDisplay=null;qAttempts=0;
  const next=$("#qNext");
  next.style.display="";next.focus();
  updateHUD();
  /* عدّ تنازلي واضح للعودة السريعة إلى اللعب */
  let left=6;
  const label=S.gates>=6?"🏁 إلى خط النهاية":"متابعة اللعب ▶";
  next.textContent=label+" ("+left+")";
  const hold=$("#qHoldBtn");if(hold)hold.style.display="";
  clearInterval(qReturnInt);
  qReturnInt=setInterval(()=>{
    left--;
    if(left<=0){clearInterval(qReturnInt);next.click()}
    else next.textContent=label+" ("+left+")";
  },1000);
}
initFunSettings();
renderProfile();