"use strict";
/* ============ helpers ============ */
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function rnd(a,b){return a+Math.random()*(b-a)}
var store={
  get:function(k,d){try{var v=localStorage.getItem("barq-oman-aqsa:"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set:function(k,v){try{localStorage.setItem("barq-oman-aqsa:"+k,JSON.stringify(v))}catch(e){}}
};
/* ============ SVG scene art (original, drawn in code) ============ */
function sceneSVG(kind,c1,c2,label){
  var mid="";
  if(kind==="falaj"){mid='<path d="M0 210 Q160 150 320 205 T640 195 V300 H0Z" fill="#2e7d4f"/><path d="M-10 235 Q180 175 340 228 T650 218" stroke="#39c6c0" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M-10 235 Q180 175 340 228 T650 218" stroke="#bff3ee" stroke-width="5" fill="none" stroke-linecap="round"/>'+palms(70,215)+palms(520,205)+'<rect x="285" y="120" width="70" height="62" rx="6" fill="#d9c49a"/><path d="M278 122 L320 92 L362 122Z" fill="#a9713d"/>'}
  else if(kind==="fort"){mid='<path d="M0 240 L140 165 L300 225 L470 150 L640 230 V300 H0Z" fill="#8a6a45"/><g fill="#e3cf9f"><rect x="235" y="105" width="170" height="130" rx="8"/><rect x="215" y="80" width="52" height="155" rx="8"/><rect x="373" y="80" width="52" height="155" rx="8"/></g><g fill="#b08c55">'+[0,1,2,3,4].map(function(i){return '<rect x="'+(245+i*32)+'" y="92" width="18" height="20"/>'}).join("")+'</g><path d="M300 235 v-55 a20 20 0 0 1 40 0 v55Z" fill="#5c3d1e"/><rect x="315" y="38" width="5" height="48" fill="#5c3d1e"/><path d="M320 40 h44 l-10 12 10 12 h-44Z" fill="#c8402e"/>'}
  else if(kind==="ship"||kind==="harbor"){mid='<path d="M0 215 Q80 198 160 215 T320 215 T480 215 T640 215 V300 H0Z" fill="#146b7d"/><path d="M0 240 Q80 224 160 240 T320 240 T480 240 T640 240" stroke="#39c6c0" stroke-width="6" fill="none"/>'+(kind==="harbor"?'<path d="M0 215 L90 150 L180 215Z" fill="#7a5c38"/><rect x="52" y="112" width="42" height="52" fill="#e3cf9f"/><path d="M640 215 L545 145 L460 215Z" fill="#7a5c38"/><rect x="535" y="105" width="42" height="55" fill="#e3cf9f"/>':'')+'<g class="float"><path d="M205 218 Q320 252 445 214 L418 184 H240Z" fill="#7a4a22"/><rect x="316" y="78" width="7" height="112" fill="#5c3d1e"/><path d="M326 82 Q405 118 330 176Z" fill="#f7ecd4"/><path d="M312 92 Q252 124 310 172Z" fill="#e8c98a"/><circle cx="320" cy="205" r="9" fill="#f2b84b"/></g>'}
  else if(kind==="turtle"){mid='<path d="M0 225 Q200 195 420 222 T640 215 V300 H0Z" fill="#e8c98a"/><path d="M0 255 Q160 235 330 255 T640 250 V300 H0Z" fill="#1b8aa5"/><g class="float"><ellipse cx="320" cy="222" rx="72" ry="34" fill="#2e8b57"/><ellipse cx="320" cy="214" rx="50" ry="24" fill="#57b87a"/><circle cx="398" cy="214" r="17" fill="#57b87a"/><ellipse cx="262" cy="246" rx="24" ry="10" fill="#2e8b57"/><ellipse cx="378" cy="246" rx="24" ry="10" fill="#2e8b57"/><circle cx="404" cy="210" r="3.5" fill="#123"/></g><circle cx="150" cy="238" r="10" fill="#fff7e6"/><circle cx="182" cy="244" r="10" fill="#fff7e6"/><circle cx="490" cy="240" r="10" fill="#fff7e6"/>'}
  else if(kind==="salalah"){mid='<path d="M0 300 L0 190 Q150 90 300 165 T640 130 V300Z" fill="#2e7d4f"/><path d="M0 300 L0 240 Q200 165 400 225 T640 205 V300Z" fill="#1f5c3a"/><g fill="#ffffff" opacity=".55"><ellipse cx="170" cy="120" rx="130" ry="30"/><ellipse cx="470" cy="95" rx="150" ry="34"/></g><path d="M415 150 q8 60 -4 118" stroke="#bff3ee" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M415 268 q40 14 82 2" stroke="#39c6c0" stroke-width="9" fill="none" stroke-linecap="round"/>'+palms(110,235)+palms(545,225)}
  else if(kind==="jabal"){mid='<path d="M0 300 L170 105 L330 215 L470 80 L640 230 V300Z" fill="#6b5a72"/><path d="M0 300 L170 105 L330 215 L470 80 L640 230 V300Z" fill="none"/><g stroke="#a8d08d" stroke-width="9" stroke-linecap="round"><path d="M95 228 h130"/><path d="M135 192 h120"/><path d="M385 190 h125"/><path d="M425 152 h110"/></g><g class="float"><circle cx="320" cy="238" r="27" fill="#c8402e"/><path d="M306 216 l7 -13 8 10 8 -10 7 13Z" fill="#8f2a20"/><circle cx="310" cy="230" r="6" fill="#ff9d8a" opacity=".8"/></g>'}
  else if(kind==="dunes"){mid='<circle cx="520" cy="72" r="34" fill="#f6c453"/><path d="M0 235 Q170 150 350 225 T640 205 V300 H0Z" fill="#e0aa5e"/><path d="M0 270 Q220 200 430 262 T640 252 V300 H0Z" fill="#c98d3e"/><path d="M40 262 Q230 205 420 258" stroke="#fff0c9" stroke-width="5" fill="none"/><g class="float"><path d="M268 232 q14 -26 38 -18 q10 -20 32 -14 q24 6 28 24 l16 4 -4 14 h-96Z" fill="#8a5a2b"/><rect x="300" y="196" width="34" height="16" rx="4" fill="#c8402e"/></g>'}
  else if(kind==="souq"){mid='<g fill="#d9c49a"><rect x="40" y="120" width="130" height="150"/><rect x="255" y="100" width="130" height="170"/><rect x="470" y="120" width="130" height="150"/></g><g fill="#5c3d1e"><path d="M75 270 v-70 a30 30 0 0 1 60 0 v70Z"/><path d="M290 270 v-80 a30 30 0 0 1 60 0 v80Z"/><path d="M505 270 v-70 a30 30 0 0 1 60 0 v70Z"/></g><path d="M30 122 L320 66 L610 122 L585 148 L320 96 L55 148Z" fill="#c8402e"/><g><circle cx="140" cy="252" r="17" fill="#f2b84b"/><circle cx="320" cy="252" r="17" fill="#1fae9b"/><circle cx="500" cy="252" r="17" fill="#c8402e"/></g>'}
  else if(kind==="palms"){mid='<path d="M0 252 Q320 222 640 252 V300 H0Z" fill="#c98d3e"/>'+palms(110,250)+palms(320,258)+palms(530,250)+'<g fill="#8a4a1d"><circle cx="285" cy="196" r="10"/><circle cx="308" cy="206" r="10"/><circle cx="332" cy="196" r="10"/><circle cx="308" cy="222" r="10"/></g>'}
  else if(kind==="wadi"){mid='<path d="M0 300 L0 120 L150 200 L230 110 L400 205 L500 105 L640 195 V300Z" fill="#9a7a52"/><path d="M60 300 Q180 240 320 272 T620 262 V300Z" fill="#1b8aa5"/><ellipse cx="320" cy="272" rx="150" ry="24" fill="#39c6c0"/><path d="M300 150 q10 45 -2 82" stroke="#dffaf6" stroke-width="12" fill="none" stroke-linecap="round"/>'+palms(95,225)+palms(548,218)}
  else if(kind==="frank"){mid='<path d="M0 240 Q200 175 400 228 T640 212 V300 H0Z" fill="#d9a95e"/><g stroke="#6b4a26" stroke-width="8" stroke-linecap="round"><path d="M120 238 q6 -52 -18 -82"/><path d="M122 200 q34 -22 58 -8"/><path d="M520 232 q6 -52 -18 -82"/><path d="M522 194 q34 -22 58 -8"/></g><g fill="#f7ecd4"><circle cx="100" cy="150" r="9"/><circle cx="150" cy="142" r="8"/><circle cx="500" cy="144" r="9"/><circle cx="550" cy="136" r="8"/></g><g class="float"><ellipse cx="320" cy="228" rx="52" ry="26" fill="#a9713d"/><circle cx="378" cy="204" r="15" fill="#a9713d"/><path d="M362 216 q14 -22 8 -38" stroke="#a9713d" stroke-width="13" fill="none"/><rect x="292" y="192" width="52" height="22" rx="6" fill="#f7ecd4"/></g>'}
  else if(kind==="aqsa"){mid='<path d="M0 262 H640 V300 H0Z" fill="#cbb287"/><rect x="70" y="196" width="500" height="68" fill="#d9c49a"/><g fill="#b08c55">'+[0,1,2,3,4,5,6,7,8,9].map(function(i){return '<rect x="'+(86+i*50)+'" y="178" width="26" height="20"/>'}).join("")+'</g><rect x="238" y="158" width="164" height="44" fill="#e8dcc0"/><path d="M232 160 Q320 62 408 160Z" fill="#1b8aa5"/><path d="M232 160 Q320 62 408 160" fill="none" stroke="#f2b84b" stroke-width="6"/><rect x="316" y="52" width="7" height="34" fill="#f2b84b"/><circle cx="320" cy="46" r="9" fill="#f2b84b"/><g fill="#5c7a3a"><ellipse cx="140" cy="212" rx="34" ry="42"/><ellipse cx="505" cy="212" rx="34" ry="42"/></g><rect x="455" y="86" width="26" height="116" fill="#d9c49a"/><path d="M450 88 L468 56 L486 88Z" fill="#7a5c38"/>'}
  else{mid='<path d="M0 235 Q200 170 400 225 T640 210 V300 H0Z" fill="#2e7d4f"/>'+palms(320,235)}
  return '<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="'+esc(label||"")+'"><defs><linearGradient id="g'+kind+c1.replace('#','')+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="640" height="300" fill="url(#g'+kind+c1.replace('#','')+')"/><circle cx="84" cy="58" r="27" fill="#f6c453" opacity=".92"/>'+mid+'</svg>';
}
function palms(x,y){return '<g><path d="M'+x+' '+y+' q6 -52 -4 -88" stroke="#7a4a22" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#2e8b57" stroke-width="8" stroke-linecap="round" fill="none"><path d="M'+(x-4)+' '+(y-88)+' q-42 -24 -68 -4"/><path d="M'+(x-4)+' '+(y-88)+' q-20 -40 -48 -44"/><path d="M'+(x-4)+' '+(y-88)+' q22 -40 52 -42"/><path d="M'+(x-4)+' '+(y-88)+' q44 -20 66 4"/></g></g>'}
function heroSVG(){
  return '<svg class="hero-art" viewBox="0 0 1240 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="مشهد يجمع حصون عُمان ونخيلها وقبة الصخرة">'
  +'<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d4a5e"/><stop offset=".55" stop-color="#0a2e40"/><stop offset="1" stop-color="#274a2e"/></linearGradient></defs>'
  +'<rect width="1240" height="300" fill="url(#hg)"/><circle cx="1080" cy="62" r="38" fill="#f6c453"/>'
  +'<path d="M0 252 Q240 190 470 238 T900 232 T1240 240 V300 H0Z" fill="#123f31"/>'
  +'<path d="M0 272 Q320 232 640 264 T1240 260 V300 H0Z" fill="#0b2c22"/>'
  +'<g fill="#e3cf9f"><rect x="120" y="132" width="150" height="112" rx="8"/><rect x="100" y="104" width="46" height="140" rx="8"/><rect x="244" y="104" width="46" height="140" rx="8"/></g>'
  +'<path d="M172 244 v-48 a23 23 0 0 1 46 0 v48Z" fill="#5c3d1e"/><rect x="190" y="58" width="5" height="48" fill="#5c3d1e"/><path d="M195 60 h48 l-11 13 11 13 h-48Z" fill="#c8402e"/>'
  +palms(390,252)+palms(470,258)
  +'<path d="M500 252 Q620 226 740 250" stroke="#39c6c0" stroke-width="13" fill="none" stroke-linecap="round"/>'
  +'<g><rect x="800" y="196" width="330" height="52" fill="#d9c49a"/><rect x="888" y="162" width="154" height="38" fill="#e8dcc0"/><path d="M882 164 Q965 74 1048 164Z" fill="#1b8aa5"/><path d="M882 164 Q965 74 1048 164" fill="none" stroke="#f2b84b" stroke-width="6"/><rect x="961" y="62" width="7" height="30" fill="#f2b84b"/><circle cx="965" cy="56" r="9" fill="#f2b84b"/></g>'
  +'<g fill="#fff7e6" opacity=".85"><circle cx="620" cy="58" r="3"/><circle cx="700" cy="88" r="2.5"/><circle cx="560" cy="105" r="2.5"/><circle cx="760" cy="48" r="3"/></g>'
  +'</svg>';
}

/* ============ games data ============ */
var GAMES=[
{id:"aflaj-oman",title:"أفلاج عُمان",region:"الداخلية",mech:"توجيه الماء",kind:"falaj",c1:"#8fd8e8",c2:"#eaf7e2",mode:"catch",collect:"قطرة ماء",hazard:"حجر جاف",player:"بوابة الفلج",
 desc:"حرّك بوابة الفلج ووجّه قطرات الماء إلى المزارع، وتجنّب الحجارة الجافة التي تسدّ القناة.",
 story:"في قرية عُمانية قديمة يجري الفلج منذ مئات السنين، والمزارع تنتظر دورها من الماء. أنت حارس الفلج اليوم: افتح البوابات في وقتها ووزّع الماء بعدل بين النخيل والحقول.",
 objective:"اجمع قطرات الماء ببوابة الفلج، وكل أربع قطرات تفتح بوابة سؤال."},
{id:"forts-oman",title:"حصون وقلاع",region:"نزوى وبهلا",mech:"دفاع وترميم",kind:"fort",c1:"#f2c98a",c2:"#f7e3c2",mode:"catch",collect:"حجر ترميم",hazard:"صخرة متدحرجة",player:"درع الحصن",
 desc:"رمّم أسوار حصن نزوى وبهلا: التقط أحجار الترميم بدرعك وصدّ الصخور المتدحرجة.",
 story:"بعد موسم أمطار يحتاج سور الحصن إلى ترميم قبل وصول القوافل. فريق البنّائين يرسل الأحجار من الأعلى، ومهمتك التقاطها وصدّ الصخور حتى يعود الحصن شامخًا.",
 objective:"التقط أحجار الترميم، وتجنّب الصخور المتدحرجة، وافتح بوابات الأسئلة الست."},
{id:"ghanjah-oman",title:"سفينة الغنجة",region:"صور والشرقية",mech:"إبحار",kind:"ship",c1:"#7fd0e0",c2:"#dff3f2",mode:"sail",collect:"كيس لبان",hazard:"صخرة بحرية",player:"الغنجة",
 desc:"أبحر بسفينة عُمانية تقليدية واجمع أكياس اللبان والبضائع بين الأمواج والصخور.",
 story:"من ميناء صور تبحر الغنجة ذات الشراع المثلث حاملة اللبان والتمور إلى موانئ بعيدة. الريح مواتية، لكن الصخور البحرية تختبئ قرب الساحل.",
 objective:"قُد الغنجة بالأسهم أو السحب، اجمع أكياس اللبان وتجنّب الصخور."},
{id:"turtles-ras-al-jinz",title:"سلاحف رأس الجنز",region:"رأس الجنز",mech:"حماية الطبيعة",kind:"turtle",c1:"#a8e0d8",c2:"#fdf3d8",mode:"sail",collect:"سلحفاة صغيرة",hazard:"سرطان شاطئ",player:"حارس الشاطئ",
 desc:"احمِ صغار السلاحف البحرية وأوصلها إلى البحر متجنّبًا سرطانات الشاطئ.",
 story:"في محمية رأس الجنز تفقس صغار السلاحف الخضراء ليلًا وتزحف نحو ضوء البحر. أنت حارس المحمية: اجمع الصغار التائهة وأبعدها عن الخطر حتى تصل الماء.",
 objective:"اجمع صغار السلاحف واتجه بها نحو البحر في أسفل الشاشة، وتجنّب السرطانات."},
{id:"salalah-khareef",title:"خريف صلالة",region:"ظفار",mech:"مغامرة جبلية",kind:"salalah",c1:"#bfe3d0",c2:"#eef7ea",mode:"climb",collect:"ثمرة موز",hazard:"صخرة زلقة",player:"المستكشف",
 desc:"تسلّق جبال ظفار الخضراء في موسم الخريف بين الضباب والشلالات واجمع ثمار الموز والنارجيل.",
 story:"حين يأتي الخريف تلبس جبال ظفار الأخضر ويغطيها الضباب وتجري الشلالات. رحلتك عبر المدرجات والعيون بحثًا عن كنوز الموسم.",
 objective:"اقفز بين المنصات بالمسافة أو زر التفاعل، واجمع الثمار وتجنّب الصخور الزلقة."},
{id:"jabal-akhdar",title:"الجبل الأخضر",region:"الداخلية",mech:"تسلّق ومدرجات",kind:"jabal",c1:"#cdb8e0",c2:"#f2e8f7",mode:"climb",collect:"رمانة",hazard:"حجر متساقط",player:"المتسلّق",
 desc:"تسلّق مدرجات الجبل الأخضر الزراعية واجمع الرمان والورد في القمم الباردة.",
 story:"على ارتفاع يزيد على ألفي متر، زرع الأهالي المدرجات بالرمان والمشمش والورد. الصعود طويل والهواء نقي، وكل مدرج يقربك من القمة.",
 objective:"اصعد المنصات واجمع الرمان، واحذر الحجارة المتساقطة من الأعلى."},
{id:"wahiba-sands",title:"رمال وهيبة",region:"الشرقية",mech:"عبور صحراء",kind:"dunes",c1:"#f7d9a0",c2:"#fdf0d2",mode:"drive",collect:"نجمة الطريق",hazard:"كثيب حاد",player:"سيارة الدفع الرباعي",
 desc:"اعبر رمال وهيبة الذهبية بسيارة دفع رباعي، واجمع نجوم الطريق تحت سماء الصحراء.",
 story:"تمتد رمال وهيبة بلونها الذهبي إلى الأفق، والبدو يعرفون دروبها بالنجوم. اعبر الكثبان بحذر حتى مخيم الليل.",
 objective:"بدّل المسارات يمينًا ويسارًا، اجمع النجوم وتجنّب قمم الكثبان الحادة."},
{id:"mutrah-souq",title:"سوق مطرح",region:"مسقط",mech:"جمع وتجارة",kind:"souq",c1:"#f2c98a",c2:"#fbeed6",mode:"catch",collect:"بضاعة السوق",hazard:"صندوق ثقيل",player:"عربة السوق",
 desc:"اجمع بضائع سوق مطرح التقليدي: لبان وفضيات وبخور وأقمشة، قبل إغلاق السوق.",
 story:"أزقة سوق مطرح ضيقة وعطرة برائحة اللبان والبخور، والتجار ينادون على بضائعهم. عربتك جاهزة لجولة شراء سريعة لهدايا العائلة.",
 objective:"حرّك العربة والتقط البضائع المتساقطة من الأكشاك، وتجنّب الصناديق الثقيلة."},
{id:"dates-oman",title:"نخيل وتمور",region:"الباطنة والداخلية",mech:"قطاف وتصنيف",kind:"palms",c1:"#a8dcb0",c2:"#fdf3d8",mode:"catch",collect:"عذق تمر",hazard:"شوكة نخيل",player:"سلة القطاف",
 desc:"اقطف أعذاق التمر العُماني في موسم القيظ وصنّفها في سلتك متجنّبًا أشواك النخيل.",
 story:"في موسم القيظ تنضج التمور: خلاص وخصاب وفرض. الصاعدون على النخيل يرمون الأعذاق الناضجة، وسلتك تنتظر في الأسفل.",
 objective:"التقط أعذاق التمر بالسلة، وتجنّب أشواك النخيل المتساقطة."},
{id:"wadi-shab",title:"وادي شاب",region:"الشرقية",mech:"سباحة وقفز",kind:"wadi",c1:"#8fd8e8",c2:"#e2f4ea",mode:"sail",collect:"لؤلؤة الوادي",hazard:"صخرة الوادي",player:"السبّاح",
 desc:"اسبح في برك وادي شاب الفيروزية واجمع اللآلئ بين الصخور والشلالات.",
 story:"بين الجبال الصخرية تختبئ برك وادي شاب الصافية، وفي آخره كهف يخفي شلالًا. اسبح بحذر واجمع ما خبأه الماء.",
 objective:"حرّك السبّاح في البركة، اجمع اللآلئ وتجنّب صخور الوادي."},
{id:"frankincense-trail",title:"اللبان والحوجري",region:"ظفار",mech:"قوافل",kind:"frank",c1:"#f7d9a0",c2:"#fbeed6",mode:"drive",collect:"دمعة لبان",hazard:"عاصفة رملية",player:"قافلة الجمال",
 desc:"قُد قافلة اللبان من أشجار الحوجري في ظفار عبر دروب الصحراء القديمة.",
 story:"منذ آلاف السنين تسافر قوافل اللبان من ظفار إلى العالم، ودموع الحوجري أثمن ما تحمله الجمال. الطريق طويل والعواصف الرملية تتربص بالقافلة.",
 objective:"قُد القافلة بين المسارات، اجمع دموع اللبان وتجنّب العواصف الرملية."},
{id:"old-muscat",title:"مسقط القديمة",region:"مسقط",mech:"جولة معالم",kind:"harbor",c1:"#a8d4e8",c2:"#f7ecd4",mode:"drive",collect:"معلم تاريخي",hazard:"موجة الميناء",player:"قارب الجولة",
 desc:"جولة بين قلعتي الجلالي والميراني وميناء مسقط القديم تجمع فيها معالم المدينة.",
 story:"تحرس قلعتا الجلالي والميراني مدخل ميناء مسقط منذ قرون، وبينهما بيوت بيضاء وسفن راسية. جولتك البحرية تجمع حكايات المدينة القديمة.",
 objective:"وجّه قارب الجولة واجمع نجوم المعالم التاريخية متجنّبًا موجات الميناء."}
];

var CHAPTERS=[
{id:"aqsa-ch1",n:1,title:"الطريق إلى القدس",desc:"اعبر الطريق الجبلي واجمع أول بطاقات المعلومات عن المدينة.",story:"بدأت رحلتك من التلال المحيطة بالقدس تحمل دفترًا وخريطة قديمة. هدفك ليس القتال، بل المعرفة: أن تجمع بطاقات معلومات موثّقة عن المدينة والأقصى وتعود بها سالمة. الدوريات تجوب الطريق، فاختبئ خلف الأشجار والصخور وراقب مساراتها من نقطة المراقبة.",weak:"ثغرة توقيت بين دوريتين",weakDesc:"لاحظت من نقطة المراقبة أن الدوريتين تبتعدان معًا لحظات عند منعطف الطريق، فيخلو الممر تمامًا."},
{id:"aqsa-ch2",n:2,title:"أبواب القدس",desc:"ادخل من أبواب السور القديم واكتشف الباب الأقل مراقبة.",story:"أمامك سور القدس العظيم بأبوابه التاريخية: باب العمود وباب الخليل وباب الأسباط وغيرها. الحراس عند كل باب، لكن بطاقات المعلومات ستخبرك أي الأبواب يخلو لحظيًا حين تتبدل النوبات.",weak:"باب جانبي غير مراقب لحظيًا",weakDesc:"عند تبديل النوبة يخلو الباب الجانبي الصغير دقيقة كاملة، وهو مدخلك الآمن إلى الأزقة."},
{id:"aqsa-ch3",n:3,title:"ساحات الأقصى",desc:"تجول بين المصاطب والأشجار واجمع بطاقات الساحات والقباب.",story:"وصلت إلى ساحات المسجد الأقصى الواسعة بأشجارها ومصاطبها وقبابها الصغيرة. الدوريات تعبر الساحة بخطوط مستقيمة، والزوايا العمياء خلف الأعمدة والمصاطب هي ملاذك.",weak:"زاوية عمياء خلف المصطبة",weakDesc:"خلف المصطبة الحجرية زاوية لا تصلها أنظار الدورية أبدًا، ومنها تعبر إلى القسم التالي."},
{id:"aqsa-ch4",n:4,title:"قبة الصخرة",desc:"اقترب من القبة الذهبية ووثّق معالمها دون أن تنكشف.",story:"تلمع قبة الصخرة الذهبية فوق الساحة، وحولها البوائك والقباب الصغيرة. وثّق في دفترك تاريخ بنائها وزخارفها، وانتظر لحظة انشغال الحراس بمرور مجموعة زوار.",weak:"مصدر إلهاء: مرور الزوار",weakDesc:"حين تمر مجموعة الزوار تلتفت الدورية نحوهم، فتلك لحظتك للعبور بهدوء خلف البائكة."},
{id:"aqsa-ch5",n:5,title:"المكتبة والمخطوطات",desc:"ابحث في المكتبة عن مخطوطات توثّق تاريخ الأقصى.",story:"في مكتبة الأقصى مخطوطات ووثائق تحكي قرونًا من التاريخ. بين الرفوف الضيقة تتحرك الدورية ببطء، والظلال بين الخزائن تخفيك إن أحسنت التوقيت.",weak:"ثغرة توقيت بين الرفوف",weakDesc:"الدورية تتوقف طويلًا عند نافذة المكتبة كل جولة، فيخلو الممر الخلفي بين الرفوف."},
{id:"aqsa-ch6",n:6,title:"العودة بالمعلومات",desc:"اخرج بالخريطة المكتملة وسلّم سجل المعلومات بأمان.",story:"اكتملت خريطتك وامتلأ دفترك ببطاقات المعلومات ونقاط الضعف المكتشفة. الآن رحلة العودة عبر الأزقة والباب الجانبي، والسرية أهم من السرعة: أوصل المعرفة إلى أهلها.",weak:"الزاوية العمياء الأخيرة",weakDesc:"عند آخر منعطف في الزقاق زاوية عمياء عرفتها من بطاقاتك، ومنها تخرج إلى الطريق الآمن."}
];
var INFO_CARDS=[
["باب العمود","من أشهر أبواب سور القدس، يقع في الجهة الشمالية ويؤدي إلى أسواق المدينة القديمة."],
["باب الأسباط","يقع في السور الشرقي للقدس، وهو أقرب الأبواب إلى المسجد الأقصى من جهة الشرق."],
["سور القدس","بنى السلطان سليمان القانوني سور القدس الحالي في القرن السادس عشر الميلادي."],
["قبة الصخرة","بناها الخليفة الأموي عبد الملك بن مروان عام 72 هجرية فوق الصخرة المشرفة."],
["المسجد القبلي","يقع في جنوب ساحات الأقصى، وقبته رصاصية اللون، وهو أول ما بني في الساحة."],
["مساحة الأقصى","تبلغ مساحة المسجد الأقصى نحو 144 دونمًا، تشمل الساحات والقباب والمصاطب."],
["المصاطب","في ساحات الأقصى مصاطب حجرية للجلوس وحلقات العلم، منها مصطبة سبيل قايتباي."],
["سبيل قايتباي","من أجمل أسبلة الماء في الأقصى، بناه السلطان المملوكي الأشرف قايتباي."],
["مكتبة الأقصى","تضم مكتبة المسجد الأقصى آلاف المخطوطات والكتب في التاريخ والفقه والأدب."],
["القدس القديمة","تبلغ مساحة البلدة القديمة في القدس نحو كيلومتر مربع واحد داخل السور."],
["جبل الزيتون","يطل جبل الزيتون على القدس والأقصى من جهة الشرق عبر وادي قدرون."],
["أبواب الأقصى","للمسجد الأقصى أبواب كثيرة منها باب المغاربة وباب السلسلة وباب القطانين."],
["باب المغاربة","يقع في الجهة الجنوبية الغربية من سور الأقصى قرب حائط البراق."],
["باب السلسلة","من أبواب الأقصى الغربية، ويؤدي إلى سوق السلسلة في البلدة القديمة."],
["المئذنة","في الأقصى أربع مآذن تاريخية منها مئذنة باب المغاربة ومئذنة باب السلسلة."],
["الزخارف","تشتهر قبة الصخرة بزخارف الفسيفساء والقيشاني الأزرق الذي يغطي جدرانها."],
["الطريق الجبلي","ترتفع القدس نحو 750 مترًا فوق سطح البحر بين جبال فلسطين الوسطى."],
["وادي قدرون","يفصل وادي قدرون بين سور القدس الشرقي وجبل الزيتون."]
];
/* ============ question bank ============ */
/* [cat, level, skill, question, [options], correctIndex, explanation] */
var RAW_Q=[
["oman",1,"جغرافيا عُمان","ما عاصمة سلطنة عُمان؟",["مسقط","صلالة","نزوى","صحار"],0,"مسقط هي العاصمة وأكبر مدن سلطنة عُمان."],
["oman",1,"بيئة عُمان","ما الفلج في عُمان؟",["قناة ماء تقليدية","نوع من السفن","جبل مرتفع","سوق قديم"],0,"الأفلاج قنوات ماء تقليدية تروي المزارع منذ مئات السنين."],
["oman",1,"جغرافيا عُمان","في أي محافظة تقع مدينة صلالة؟",["ظفار","مسقط","الداخلية","البريمي"],0,"صلالة عاصمة محافظة ظفار في جنوب عُمان."],
["oman",1,"تراث عُمان","ما اللبان المشهور في ظفار؟",["صمغ عطري من شجرة الحوجري","نوع من التمر","حجر كريم","قماش تقليدي"],0,"يُستخرج اللبان من أشجار الحوجري في ظفار واشتهر عالميًا."],
["oman",1,"بيئة عُمان","أين تعشش السلاحف البحرية الخضراء في عُمان؟",["رأس الجنز","الجبل الأخضر","رمال وهيبة","سوق مطرح"],0,"محمية رأس الجنز من أهم مواقع تعشيش السلاحف الخضراء."],
["oman",1,"تراث عُمان","ما اسم السفينة العُمانية التقليدية ذات الشراع المثلث؟",["الغنجة","الباخرة","الغواصة","اليخت"],0,"الغنجة سفينة عُمانية تقليدية اشتهرت في مدينة صور."],
["oman",2,"تاريخ عُمان","في أي مدينة يقع الحصن الدائري الشهير ببرجه الضخم؟",["نزوى","عبري","خصب","الرستاق"],0,"حصن نزوى مشهور ببرجه الدائري الضخم وبناه الإمام سلطان بن سيف."],
["oman",2,"جغرافيا عُمان","ما أعلى جبل في سلطنة عُمان؟",["جبل شمس","الجبل الأخضر","جبل حارم","جبل سمحان"],0,"جبل شمس في الداخلية هو أعلى قمة في عُمان."],
["oman",2,"بيئة عُمان","متى يأتي موسم الخريف في صلالة؟",["في الصيف","في الشتاء","في الربيع","لا يوجد خريف"],0,"يأتي خريف صلالة صيفًا مع الرياح الموسمية والضباب والأمطار الخفيفة."],
["oman",2,"تراث عُمان","ما القلعتان اللتان تحرسان مدخل ميناء مسقط القديم؟",["الجلالي والميراني","نزوى وبهلا","الحزم والرستاق","جبرين والشهباء"],0,"قلعتا الجلالي والميراني تطلان على ميناء مسقط القديم."],
["oman",2,"جغرافيا عُمان","ما المضيق الذي يفصل عُمان عن إيران؟",["مضيق هرمز","مضيق باب المندب","قناة السويس","مضيق جبل طارق"],0,"يقع مضيق هرمز بين عُمان وإيران عند مدخل الخليج العربي."],
["oman",2,"بيئة عُمان","بماذا تشتهر رمال وهيبة؟",["كثبان رملية ذهبية واسعة","شلالات عالية","غابات كثيفة","بحيرات عذبة"],0,"رمال وهيبة صحراء كثبان ذهبية في محافظة الشرقية."],
["oman",3,"تاريخ عُمان","أي موقع عُماني أُدرج في قائمة التراث العالمي لليونسكو لقلعته وواحته؟",["بهلا","مطرح","صور","الدقم"],0,"قلعة بهلا وواحتها من مواقع التراث العالمي لليونسكو."],
["oman",3,"بيئة عُمان","ما الحيوان الذي يعدّ رمزًا لجبال عُمان ويعيش في وادي السرين؟",["المها العربية","الأسد","الفيل","الباندا"],0,"محمية المها العربية في الوسطى من جهود حماية الحياة الفطرية."],
["oman",3,"جغرافيا عُمان","ما أطول وادٍ مشهور ببركه الفيروزية قرب صور؟",["وادي شاب","وادي بني خالد","وادي العربيين","وادي الطائيين"],0,"يشتهر وادي شاب ببركه الصافية وكهفه وشلاله."],
["oman",3,"تراث عُمان","ما اسم نظام توزيع مياه الفلج بالتناوب الزمني بين المزارعين؟",["الأثر والبادة","المسقاة","الطوي","الخريجة"],0,"يوزع ماء الفلج بحصص زمنية تسمى الأثر تُدار بالبادة وهي ساعة شمسية."],
["oman",2,"بيئة عُمان","بماذا يشتهر الجبل الأخضر زراعيًا؟",["الرمان والمشمش والورد","الأرز والقمح","الموز فقط","القطن"],0,"تشتهر مدرجات الجبل الأخضر بالرمان والمشمش وورد الجبل."],
["oman",1,"تراث عُمان","ما السوق التقليدي الشهير في مسقط قرب الميناء؟",["سوق مطرح","سوق نزوى","سوق الحافة","سوق صحار"],0,"سوق مطرح من أقدم أسواق عُمان ويقع قرب كورنيش مسقط."],
["aqsa",1,"الأقصى والقدس","أين يقع المسجد الأقصى؟",["القدس","دمشق","بغداد","القاهرة"],0,"يقع المسجد الأقصى في البلدة القديمة بمدينة القدس."],
["aqsa",1,"الأقصى والقدس","ما لون قبة الصخرة المشرفة؟",["ذهبي","أحمر","أسود","أبيض"],0,"تغطي قبة الصخرة صفائح ذهبية اللون تلمع فوق الساحة."],
["aqsa",1,"الأقصى والقدس","من أولى القبلتين في الإسلام؟",["المسجد الأقصى","المسجد النبوي","مسجد قباء","المسجد الحرام"],0,"كان المسجد الأقصى أولى القبلتين قبل تحويل القبلة إلى الكعبة."],
["aqsa",2,"الأقصى والقدس","من بنى قبة الصخرة؟",["عبد الملك بن مروان","هارون الرشيد","صلاح الدين","سليمان القانوني"],0,"بناها الخليفة الأموي عبد الملك بن مروان عام 72 هجرية."],
["aqsa",2,"الأقصى والقدس","من بنى سور القدس الحالي؟",["سليمان القانوني","عمر بن الخطاب","صلاح الدين الأيوبي","نابليون"],0,"أمر السلطان العثماني سليمان القانوني ببناء سور القدس في القرن السادس عشر."],
["aqsa",2,"الأقصى والقدس","كم تبلغ مساحة المسجد الأقصى تقريبًا؟",["144 دونمًا","10 دونمات","500 دونم","50 دونمًا"],0,"مساحة الأقصى نحو 144 دونمًا تشمل الساحات والقباب والمصاطب."],
["aqsa",2,"الأقصى والقدس","أي باب من أبواب القدس يقع في الجهة الشمالية؟",["باب العمود","باب المغاربة","باب الخليل","باب النبي داود"],0,"باب العمود في السور الشمالي ويؤدي إلى أسواق البلدة القديمة."],
["aqsa",3,"الأقصى والقدس","ما اسم السبيل الشهير الذي بناه سلطان مملوكي في ساحات الأقصى؟",["سبيل قايتباي","سبيل الرشيد","سبيل الناصر","سبيل الأمويين"],0,"سبيل قايتباي من أجمل أسبلة الماء في الأقصى وبناه الأشرف قايتباي."],
["aqsa",3,"الأقصى والقدس","أين يقع المسجد القبلي داخل ساحات الأقصى؟",["في الجنوب","في الشمال","في الشرق","في الوسط تمامًا"],0,"يقع المسجد القبلي ذو القبة الرصاصية في جنوب الساحات."],
["aqsa",3,"الأقصى والقدس","ما الوادي الذي يفصل القدس عن جبل الزيتون؟",["وادي قدرون","وادي الأردن","وادي النيل","وادي حنيفة"],0,"يمر وادي قدرون بين السور الشرقي وجبل الزيتون."],
["aqsa",1,"الأقصى والقدس","ما الجبل الذي يطل على الأقصى من الشرق؟",["جبل الزيتون","جبل شمس","جبل أحد","جبل الطور بسيناء"],0,"يطل جبل الزيتون على القدس والأقصى من جهة الشرق."],
["aqsa",2,"الأقصى والقدس","كم مئذنة تاريخية في المسجد الأقصى؟",["أربع مآذن","مئذنة واحدة","عشر مآذن","لا توجد مآذن"],0,"للأقصى أربع مآذن تاريخية منها مئذنتا باب المغاربة وباب السلسلة."],
["arabic",1,"نحو","ما الفاعل في جملة: كتبَ الطالبُ الدرسَ؟",["الطالبُ","الدرسَ","كتبَ","لا فاعل"],0,"الطالب هو من قام بالفعل فهو الفاعل المرفوع."],
["arabic",1,"إملاء","أي كلمة كُتبت صحيحة؟",["مدرسة","مدرصه","مدرست","مدرصة"],0,"تكتب مدرسة بالتاء المربوطة."],
["arabic",1,"مفردات","ما مرادف كلمة «شامخ»؟",["مرتفع عالٍ","صغير","سريع","قديم"],0,"شامخ تعني مرتفعًا عاليًا كالحصن الشامخ."],
["arabic",2,"نحو","ما إعراب كلمة «الماءَ» في: شربتُ الماءَ؟",["مفعول به منصوب","فاعل مرفوع","مبتدأ","خبر"],0,"الماء وقع عليه فعل الشرب فهو مفعول به منصوب."],
["arabic",2,"بلاغة","ما نوع الأسلوب في: يا طالبَ العلمِ اجتهدْ؟",["نداء","استفهام","نفي","تعجب"],0,"بدأت الجملة بأداة النداء يا فالأسلوب نداء."],
["arabic",2,"مفردات","ما جمع كلمة «حصن»؟",["حصون","حصنات","أحصنة","حصين"],0,"جمع حصن حصون مثل حصون عُمان."],
["arabic",3,"نحو","ما علامة رفع المثنى؟",["الألف","الواو","الضمة","الياء"],0,"يرفع المثنى بالألف وينصب ويجر بالياء."],
["arabic",3,"أدب","من الشاعر العُماني صاحب ديوان مشهور في الأدب العربي القديم؟",["ابن دريد","المتنبي","امرؤ القيس","حسان بن ثابت"],0,"ابن دريد لغوي وشاعر عُماني الأصل صاحب الجمهرة والمقصورة."],
["arabic",2,"إملاء","أين الهمزة الصحيحة؟",["سأل","سالَ بمعنى استفسر","سئلَ للماضي المبني للمعلوم","سؤل"],0,"تكتب سأل بهمزة على الألف."],
["arabic",3,"نحو","في جملة «إنَّ العلمَ نافعٌ» ما خبر إنَّ؟",["نافعٌ","العلمَ","إنَّ","محذوف"],0,"خبر إن مرفوع وهو كلمة نافع."],
["oman",2,"تراث عُمان","ما اسم الخنجر العُماني التقليدي الذي يلبسه الرجال؟",["الخنجر العُماني","السيف الدمشقي","الرمح","القوس"],0,"الخنجر جزء من الزي العُماني التقليدي ورمز للتراث."],
["oman",1,"بيئة عُمان","ما الشجرة الأكثر انتشارًا في واحات عُمان؟",["النخلة","الصنوبر","الزيتون","التفاح"],0,"النخلة شجرة الواحات الأولى في عُمان وتمورها غذاء أساسي."]
];
function defaultQuestions(){return RAW_Q.map(function(r,i){return{id:"q"+i,cat:r[0],level:r[1],skill:r[2],q:r[3],opts:r[4].slice(),correct:r[5],explain:r[6]}})}
var bank=store.get("bank",null);
if(!bank||!bank.length){bank=defaultQuestions()}
var records=store.get("records",[]);
var progress=store.get("progress",{doneGames:{},chapters:{},intel:[],weaknesses:[],xp:0,totalCorrect:0,badges:{}});
if(!progress.doneGames)progress={doneGames:{},chapters:{},intel:[],weaknesses:[],xp:0,totalCorrect:0,badges:{}};
progress.xp=progress.xp||0;progress.totalCorrect=progress.totalCorrect||0;progress.badges=progress.badges||{};
var settings=store.get("settings",{mode:"solo",diff:2,name:"",cls:"",school:"",team1:"فريق الأفلاج",team2:"فريق الغنجة",sound:true,bigfont:false,secondChance:true,secondPoints:75,secondPenalty:25,fastPace:true});
if(settings.secondChance===undefined)settings.secondChance=true;
if(!settings.secondPoints)settings.secondPoints=75;
if(settings.secondPenalty===undefined)settings.secondPenalty=25;
if(settings.fastPace===undefined)settings.fastPace=true;
function saveAll(){store.set("bank",bank);store.set("records",records);store.set("progress",progress);store.set("settings",settings)}
var BADGES=[
 {id:"first-card",label:"أول بطاقة معلومات",hint:"اجمع بطاقة من رحلة الأقصى"},
 {id:"info-collector",label:"جامع المعلومات",hint:"اجمع 10 بطاقات معلومات"},
 {id:"aqsa-explorer",label:"مستكشف الأقصى",hint:"أكمل فصلًا من رحلة الأقصى"},
 {id:"turtle-guardian",label:"حارس السلاحف",hint:"أكمل لعبة سلاحف رأس الجنز"},
 {id:"frankincense",label:"صائد اللبان",hint:"أكمل لعبة اللبان والحوجري"},
 {id:"question-hero",label:"بطل الأسئلة",hint:"أجب عن 20 سؤالًا صحيحًا"},
 {id:"oman-explorer",label:"مستكشف عُمان",hint:"أكمل 6 ألعاب عُمانية"},
 {id:"treasure",label:"صائد الكنوز",hint:"افتح صندوق كنز مفاجئ"}];
function playerLevel(){return Math.floor((progress.xp||0)/300)+1}
function awardXP(n){if(!n)return;var before=playerLevel();progress.xp=(progress.xp||0)+n;
  if(playerLevel()>before){toast("صعدت إلى المستوى "+playerLevel()+"! قوة خاصة إضافية لك");
    if(G){G.powers.shield++;G.powers.double++;updatePowers()}}
  saveAll();renderBadges()}
function unlockBadge(id){if(progress.badges[id])return;progress.badges[id]=1;saveAll();renderBadges();
  var b=BADGES.filter(function(x){return x.id===id})[0];
  if(b)toast("شارة جديدة: "+b.label)}
function renderBadges(){var el=$("badgeRow");if(!el)return;
  var lvl=playerLevel(),into=(progress.xp||0)%300;
  el.innerHTML='<span class="badge">مستوى الطالب '+lvl+' · خبرة '+into+' / 300</span>'+
    BADGES.map(function(b){var has=progress.badges[b.id];
      return '<span class="badge'+(has?"":" locked")+'" title="'+esc(b.hint)+'">'+(has?"★ ":"☆ ")+esc(b.label)+'</span>'}).join("");}
/* ============ sound & speech ============ */
var audioCtx=null;
function beep(freq,dur,type){if(!settings.sound)return;try{
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==="suspended")audioCtx.resume();
  var o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type||"sine";o.frequency.value=freq;
  g.gain.setValueAtTime(.14,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+(dur||.18));
  o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+(dur||.18));
}catch(e){}}
function sndGood(){beep(660,.15);setTimeout(function(){beep(880,.2)},110)}
function sndBad(){beep(190,.3,"sawtooth")}
function sndPick(){beep(990,.09,"triangle")}
function speak(text){try{if(!window.speechSynthesis)return;speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.rate=.92;speechSynthesis.speak(u);}catch(e){}}

/* ============ SCORM 1.2 + embedding API ============ */
var scormAPI=null;
function findSCORM(win){var n=0;while(win&&n<8){try{if(win.API)return win.API;if(win.parent===win)break;win=win.parent}catch(e){break}n++}return null}
try{scormAPI=findSCORM(window)||(window.opener?findSCORM(window.opener):null);
  if(scormAPI&&scormAPI.LMSInitialize)scormAPI.LMSInitialize("");
}catch(e){}
function scormReport(score,maxScore,passed){try{if(!scormAPI)return;
  if(scormAPI.LMSSetValue){scormAPI.LMSSetValue("cmi.core.score.raw",String(Math.max(0,Math.round(score))));
    scormAPI.LMSSetValue("cmi.core.score.max",String(maxScore||1000));
    scormAPI.LMSSetValue("cmi.core.score.min","0");
    scormAPI.LMSSetValue("cmi.core.lesson_status",passed?"passed":"completed");}
  if(scormAPI.LMSCommit)scormAPI.LMSCommit("");
}catch(e){}}
window.addEventListener("beforeunload",function(){try{if(scormAPI&&scormAPI.LMSFinish)scormAPI.LMSFinish("")}catch(e){}});

/* ============ app state ============ */
var state={filterRegion:"",filterMech:"",search:"",pendingGame:null,pendingChapter:null,draft:[]};
var G=null; /* active game session */

function gameById(id){for(var i=0;i<GAMES.length;i++)if(GAMES[i].id===id)return GAMES[i];return null}
function chapterById(id){for(var i=0;i<CHAPTERS.length;i++)if(CHAPTERS[i].id===id)return CHAPTERS[i];return null}

/* ============ render library ============ */
function renderStats(){$("statQ").textContent=bank.length;
  var done=Object.keys(progress.doneGames).length+Object.keys(progress.chapters).length;
  $("statDone").textContent=done;}
function renderFilters(){
  var regions=[];GAMES.forEach(function(g){if(regions.indexOf(g.region)<0)regions.push(g.region)});
  $("regionSel").innerHTML='<option value="">كل المناطق</option>'+regions.map(function(r){return '<option'+(state.filterRegion===r?" selected":"")+'>'+esc(r)+'</option>'}).join("");
  var mechs=[];GAMES.forEach(function(g){if(mechs.indexOf(g.mech)<0)mechs.push(g.mech)});
  $("mechChips").innerHTML='<button class="chip'+(!state.filterMech?" on":"")+'" data-mech="">كل الآليات</button>'+
    mechs.map(function(m){return '<button class="chip'+(state.filterMech===m?" on":"")+'" data-mech="'+esc(m)+'">'+esc(m)+'</button>'}).join("");
  Array.prototype.forEach.call($("mechChips").querySelectorAll("[data-mech]"),function(b){
    b.onclick=function(){state.filterMech=b.getAttribute("data-mech");renderFilters();renderCards()};});
}
function renderCards(){
  var list=GAMES.filter(function(g){
    if(state.filterRegion&&g.region!==state.filterRegion)return false;
    if(state.filterMech&&g.mech!==state.filterMech)return false;
    if(state.search&&(g.title+g.region+g.desc+g.mech).indexOf(state.search)<0)return false;
    return true;});
  $("noGames").classList.toggle("hidden",list.length>0);
  $("gameCards").innerHTML=list.map(function(g){
    var done=progress.doneGames[g.id];
    return '<article class="gcard"><div class="art">'+sceneSVG(g.kind,g.c1,g.c2,g.title)+
      '<span class="tag">'+esc(g.region)+'</span>'+(done?'<span class="done">أكملتها · '+done+' نقطة</span>':'')+'</div>'+
      '<div class="body"><h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p>'+
      '<div class="meta"><span>'+esc(g.mech)+'</span><span>6 بوابات أسئلة</span><span>'+esc(g.collect)+'</span></div>'+
      '<div class="btnrow"><button class="play btn-gold" data-play="'+g.id+'">العب رسميًا</button>'+
      '<button class="play btn-free" data-free="'+g.id+'">لعب حر دون أسئلة</button></div></div></article>';}).join("");
  Array.prototype.forEach.call($("gameCards").querySelectorAll("[data-play]"),function(b){
    b.onclick=function(){openStory(gameById(b.getAttribute("data-play")),null,false)};});
  Array.prototype.forEach.call($("gameCards").querySelectorAll("[data-free]"),function(b){
    b.onclick=function(){openStory(gameById(b.getAttribute("data-free")),null,true)};});
}
function renderChapters(){
  $("chapterGrid").innerHTML=CHAPTERS.map(function(ch){
    var done=progress.chapters[ch.id];
    var unlocked=ch.n===1||progress.chapters[CHAPTERS[ch.n-2].id];
    return '<article class="chapter'+(unlocked?"":" locked")+'">'+
      '<b>الفصل '+ch.n+': '+esc(ch.title)+'</b><span>'+esc(ch.desc)+'</span>'+
      '<span class="st">'+(done?("مكتمل · "+done+" نقطة · نقطة الضعف: "+esc(ch.weak)):(unlocked?"جاهز للعب":"يُفتح رسميًا بعد إكمال الفصل السابق — واللعب الحر متاح دائمًا"))+'</span>'+
      '<div class="btnrow"><button class="btn-gold" data-chapter="'+ch.id+'">ابدأ الفصل رسميًا</button>'+
      '<button class="btn-free" data-chapter-free="'+ch.id+'">لعب حر</button></div></article>';}).join("");
  Array.prototype.forEach.call($("chapterGrid").querySelectorAll("[data-chapter]"),function(b){
    b.onclick=function(){openStory(null,chapterById(b.getAttribute("data-chapter")),false)};});
  Array.prototype.forEach.call($("chapterGrid").querySelectorAll("[data-chapter-free]"),function(b){
    b.onclick=function(){openStory(null,chapterById(b.getAttribute("data-chapter-free")),true)};});
  renderIntel();
}
function renderIntel(){
  var html="";
  if(progress.intel.length){html+="<p style='margin:.2em 0'><b style='color:var(--turq)'>بطاقات المعلومات ("+progress.intel.length+"):</b></p><ul>"+
    progress.intel.map(function(c){return "<li><b>"+esc(c[0])+":</b> "+esc(c[1])+"</li>"}).join("")+"</ul>";}
  if(progress.weaknesses.length){html+="<p style='margin:.4em 0 .2em'><b style='color:var(--gold)'>نقاط ضعف التغطية المكتشفة داخل اللعبة:</b></p><ul>"+
    progress.weaknesses.map(function(w){return "<li><b>"+esc(w)+"</b></li>"}).join("")+"</ul>";}
  $("intelBody").innerHTML=html||"<p style='color:var(--muted);margin:.2em 0'>لم تجمع أي بطاقة بعد. ابدأ الفصل الأول: الطريق إلى القدس.</p>";
}

/* ============ setup bindings ============ */
function applySettings(){
  $("studentName").value=settings.name||"";$("studentClass").value=settings.cls||"";$("schoolName").value=settings.school||"";
  $("team1").value=settings.team1;$("team2").value=settings.team2;
  $("modeSolo").classList.toggle("on",settings.mode==="solo");
  $("modeTeam").classList.toggle("on",settings.mode==="team");
  $("soloFields").classList.toggle("hidden",settings.mode!=="solo");
  $("teamFields").classList.toggle("hidden",settings.mode!=="team");
  Array.prototype.forEach.call(document.querySelectorAll("[data-diff]"),function(b){
    b.classList.toggle("on",+b.getAttribute("data-diff")===settings.diff);});
  document.body.classList.toggle("bigfont",!!settings.bigfont);
  $("soundBtn").textContent=settings.sound?"الصوت: يعمل":"الصوت: صامت";
}
function readSettings(){
  settings.name=$("studentName").value.trim();settings.cls=$("studentClass").value.trim();settings.school=$("schoolName").value.trim();
  settings.team1=$("team1").value.trim()||"الفريق الأول";settings.team2=$("team2").value.trim()||"الفريق الثاني";
  saveAll();
}
$("modeSolo").onclick=function(){settings.mode="solo";applySettings();saveAll()};
$("modeTeam").onclick=function(){settings.mode="team";applySettings();saveAll()};
Array.prototype.forEach.call(document.querySelectorAll("[data-diff]"),function(b){
  b.onclick=function(){settings.diff=+b.getAttribute("data-diff");applySettings();saveAll()};});
["studentName","studentClass","schoolName","team1","team2"].forEach(function(id){$(id).addEventListener("change",readSettings)});
$("fontBtn").onclick=function(){settings.bigfont=!settings.bigfont;applySettings();saveAll()};
$("soundBtn").onclick=function(){settings.sound=!settings.sound;applySettings();saveAll();if(settings.sound)sndPick()};
$("searchBox").addEventListener("input",function(){state.search=this.value.trim();renderCards()});
$("regionSel").addEventListener("change",function(){state.filterRegion=this.value;renderCards()});
Array.prototype.forEach.call(document.querySelectorAll("[data-go]"),function(b){
  b.onclick=function(){var el=$(b.getAttribute("data-go"));if(el)el.scrollIntoView({behavior:"smooth"})};});
$("teacherBtn").onclick=function(){var t=$("teacherSection");t.classList.toggle("hidden");
  if(!t.classList.contains("hidden")){renderBank();renderRecords();makePrompt();applyTeacherSettings();t.scrollIntoView({behavior:"smooth"})}};
$("downloadLog").onclick=function(){
  var txt="سجل معلومات رحلة الأقصى\n\nبطاقات المعلومات:\n"+progress.intel.map(function(c){return "- "+c[0]+": "+c[1]}).join("\n")+
    "\n\nنقاط ضعف التغطية المكتشفة داخل اللعبة:\n"+progress.weaknesses.map(function(w){return "- "+w}).join("\n");
  downloadBlob(new Blob([txt],{type:"text/plain;charset=utf-8"}),"سجل-معلومات-الأقصى.txt");};
$("resetProgress").onclick=function(){progress.chapters={};progress.intel=[];progress.weaknesses=[];saveAll();renderChapters();renderStats()};
function downloadBlob(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
/* ============ story intro ============ */
function openStory(game,chapter,free){
  readSettings();
  state.pendingGame=game;state.pendingChapter=chapter;state.pendingFree=!!free;
  if(chapter){
    $("storyArt").innerHTML=sceneSVG("aqsa","#f7d9a0","#fbeed6","قبة الصخرة وساحات الأقصى");
    $("storyTag").textContent="رحلة الأقصى · الفصل "+chapter.n+" من 6";
    $("storyRegion").textContent="القدس · تسلّل معرفي";
    $("storyTitle").textContent=chapter.title;
    $("storyText").textContent=chapter.story;
    $("storyObjective").textContent=(free?"وضع اللعب الحر: استكشف وتسلل دون بوابات أسئلة ودون نقاط رسمية. ":"")+"المهمة: اجمع 3 بطاقات معلومات، راقب الدوريات من نقطة المراقبة، اكتشف نقطة ضعف التغطية، ثم اعبر إلى المخرج. حافظ على السرية فوق الصفر.";
  }else{
    $("storyArt").innerHTML=sceneSVG(game.kind,game.c1,game.c2,game.title);
    $("storyTag").textContent=game.mech;$("storyRegion").textContent=game.region+" · سلطنة عُمان";
    $("storyTitle").textContent=game.title;
    $("storyText").textContent=game.story;
    $("storyObjective").textContent="المهمة: "+game.objective+(free?" وضع اللعب الحر: اجمع 24 عنصرًا أو العب 90 ثانية، دون أسئلة ودون نقاط رسمية.":" ست بوابات أسئلة في الجولة: الصحيحة +150، وعند الخطأ فرصة ثانية بتلميح.");
  }
  $("storyModal").classList.remove("hidden");
  $("storyStart").focus();
}
$("storyCancel").onclick=function(){$("storyModal").classList.add("hidden");try{speechSynthesis.cancel()}catch(e){}};
$("storyListen").onclick=function(){speak($("storyTitle").textContent+". "+$("storyText").textContent+" "+$("storyObjective").textContent)};
function beginPending(free){$("storyModal").classList.add("hidden");try{speechSynthesis.cancel()}catch(e){}
  startSession(state.pendingGame,state.pendingChapter,free===undefined?state.pendingFree:free);}
$("storyStart").onclick=function(){beginPending(false)};
$("storyFree").onclick=function(){beginPending(true)};
$("storySkip").onclick=function(){beginPending()};

/* ============ question selection & gates ============ */
function pickQuestions(isAqsa){
  var _sess=window.__BARQ_SESSION_Q;
  var cats=isAqsa?["aqsa","arabic","custom"]:["oman","arabic","custom"];
  var pool=_sess&&_sess.length?_sess.slice():bank.filter(function(q){return cats.indexOf(q.cat)>=0});
  if(!_sess&&pool.length<6)pool=bank.slice();
  var byLevel={1:[],2:[],3:[]};
  shuffle(pool).forEach(function(q){(byLevel[q.level]||byLevel[2]).push(q)});
  var want=[1,1,2,2,3,3],out=[],used={};
  want.forEach(function(lv){
    var cand=null;
    [lv,2,1,3].forEach(function(l){if(!cand&&byLevel[l]&&byLevel[l].length)cand=byLevel[l].shift()});
    if(cand&&!used[cand.id]){used[cand.id]=1;out.push(cand)}
  });
  var rest=shuffle(pool);
  while(out.length<6&&rest.length){var q=rest.shift();if(!used[q.id]){used[q.id]=1;out.push(q)}}
  return out;
}
var qTimerInt=null,qAutoInt=null;
function askQuestion(contextLabel,onDone){
  if(!G){if(onDone)onDone(true);return}
  if(G.freeMode){if(onDone)onDone(true);return}
  if(G.gatesDone>=6){if(onDone)onDone(true);return}
  G.paused=true;G.inQuestion=true;
  var q=G.questions[G.gatesDone];
  var gateNo=G.gatesDone+1;
  var format=gateNo===2||gateNo===5?"truefalse":(gateNo===4?"fill":(gateNo===6?"speed":"mcq"));
  var formatLabel={mcq:"اختيار من متعدد",truefalse:"صح أم خطأ",fill:"أكمل واختر",speed:"تحدي سريع"}[format];
  $("qGateLabel").textContent=(contextLabel||"بوابة سؤال")+" · "+gateNo+" من 6 · "+formatLabel;
  $("qSkill").textContent=q.skill||"معرفة عامة";
  $("qLevel").textContent="المستوى: "+(["","سهل","متوسط","متقدم"][q.level]||"متوسط");
  var turnName=settings.mode==="team"?(G.turn===0?settings.team1:settings.team2):(settings.name||"الطالب");
  $("qTurn").textContent=settings.mode==="team"?("دور: "+turnName):turnName;
  var correctText=q.opts[q.correct];
  var display=[];
  if(format==="truefalse"){
    var shownIdx=Math.floor(Math.random()*4);
    var isTrue=shownIdx===q.correct;
    $("qText").textContent=q.q+" — هل الإجابة التالية صحيحة؟ «"+q.opts[shownIdx]+"»";
    display=[{t:"صح",correct:isTrue},{t:"خطأ",correct:!isTrue}];
  }else{
    $("qText").textContent=(format==="fill"?"أكمل باختيار الإجابة المناسبة: ":"")+q.q+
      (format==="speed"?" (أجب بسرعة لمكافأة إضافية +30)":"");
    display=shuffle(q.opts.map(function(o,i){return{t:o,correct:i===q.correct}}));
  }
  $("qFeedback").className="feedback hidden";$("qContinue").classList.add("hidden");
  clearInterval(qAutoInt);
  $("qOpts").innerHTML=display.map(function(o,idx){
    return '<button class="qopt" data-pos="'+idx+'">'+["أ","ب","ج","د"][idx]+" · "+esc(o.t)+'</button>';}).join("");
  var attempts=0,answered=false,timeLeftMs=0;
  function startTimer(seconds){
    clearInterval(qTimerInt);
    if(!seconds){$("qTimerWrap").classList.add("hidden");return}
    $("qTimerWrap").classList.remove("hidden");
    timeLeftMs=seconds*1000;$("qTimerBar").style.width="100%";
    qTimerInt=setInterval(function(){timeLeftMs-=100;
      $("qTimerBar").style.width=Math.max(0,timeLeftMs/(seconds*10))+"%";
      if(timeLeftMs<=0){clearInterval(qTimerInt);attempt(null,true)}},100);
  }
  function showContinue(){
    var btn=$("qContinue");btn.classList.remove("hidden");btn.focus();
    clearInterval(qAutoInt);
    if(settings.fastPace){
      var left=6;btn.textContent="متابعة اللعب ("+left+")";
      qAutoInt=setInterval(function(){left--;
        if(left<=0){clearInterval(qAutoInt);btn.click()}
        else btn.textContent="متابعة اللعب ("+left+")";},1000);
    }else btn.textContent="متابعة اللعب";
    btn.onclick=function(){
      clearInterval(qAutoInt);clearInterval(qTimerInt);
      $("qModal").classList.add("hidden");G.inQuestion=false;G.paused=false;G.lastTime=performance.now();
      if(onDone)onDone(lastCorrect);
      checkRoundEnd();
    };
  }
  var lastCorrect=false;
  function attempt(btn,timedOut){
    if(answered)return;
    var chosenCorrect=btn?display[+btn.getAttribute("data-pos")].correct:false;
    if(chosenCorrect){
      answered=true;lastCorrect=true;clearInterval(qTimerInt);
      Array.prototype.forEach.call($("qOpts").querySelectorAll(".qopt"),function(b){
        b.disabled=true;if(display[+b.getAttribute("data-pos")].correct)b.classList.add("correct");});
      G.gatesDone++;G.correctCount++;progress.totalCorrect=(progress.totalCorrect||0)+1;
      if(progress.totalCorrect>=20)unlockBadge("question-hero");
      var pts=attempts===0?150:settings.secondPoints;
      var bonus=(format==="speed"&&attempts===0&&timeLeftMs>8000)?30:0;
      var added=addScore(pts+bonus);sndGood();awardXP(40);
      if(G.isAqsa)G.secrecy=clamp(G.secrecy+12,0,100);
      $("qFeedback").innerHTML=(attempts===0?"إجابة صحيحة! ":"أحسنت في الفرصة الثانية! ")+"+"+added+" نقطة"+
        (bonus?" (منها مكافأة سرعة +30)":"")+". "+esc(q.explain||"");
      $("qFeedback").className="feedback ok";
      logSide("بوابة "+gateNo+" ("+formatLabel+"): إجابة صحيحة (+"+added+") — "+esc(q.skill||""));
      if(settings.mode==="team")G.turn=1-G.turn;
      updateHUD();showContinue();return;
    }
    /* wrong */
    if(btn){btn.classList.add("wrong");btn.disabled=true}
    if(attempts===0&&settings.secondChance){
      attempts=1;sndBad();
      if(G.isAqsa)G.secrecy=clamp(G.secrecy-5,0,100);
      /* eliminate one other wrong option */
      var others=Array.prototype.filter.call($("qOpts").querySelectorAll(".qopt"),function(b){
        return !b.disabled&&!display[+b.getAttribute("data-pos")].correct});
      if(display.length>2&&others.length){others[0].disabled=true;others[0].classList.add("eliminated")}
      var hint="تلميح: فكّر في «"+(q.skill||"الدرس")+"»، والإجابة الصحيحة تبدأ بحرف «"+
        correctText.charAt(0)+"». استُبعد خيار خاطئ، ولك فرصة ثانية بـ"+settings.secondPoints+" نقطة.";
      $("qFeedback").innerHTML=(timedOut?"انتهى الوقت، لكن لا بأس! ":"ليست هذه الإجابة، لكن لا بأس! ")+"<b>فرصة ثانية:</b> "+esc(hint);
      $("qFeedback").className="feedback ok";
      logSide("بوابة "+gateNo+": خطأ أول — فرصة ثانية مع تلميح");
      updateHUD();
      if(settings.mode==="team"||format==="speed")startTimer(15);
      return;
    }
    answered=true;lastCorrect=false;clearInterval(qTimerInt);
    Array.prototype.forEach.call($("qOpts").querySelectorAll(".qopt"),function(b){
      b.disabled=true;if(display[+b.getAttribute("data-pos")].correct)b.classList.add("correct");});
    G.gatesDone++;
    var penalty=attempts>0?settings.secondPenalty:75;
    addScore(-penalty);sndBad();
    if(G.isAqsa)G.secrecy=clamp(G.secrecy-(attempts>0?5:10),0,100);
    G.penaltyUntil=performance.now()+2200;
    $("qFeedback").innerHTML=(timedOut?"انتهى الوقت! ":"إجابة غير صحيحة. ")+
      (penalty?"−"+penalty+" نقطة. ":"دون خصم هذه المرة. ")+
      "الإجابة الصحيحة: <b>"+esc(correctText)+"</b>. "+esc(q.explain||"");
    $("qFeedback").className="feedback no";
    logSide("بوابة "+gateNo+": إجابة خاطئة (−"+penalty+") — الصحيحة: "+esc(correctText));
    if(settings.mode==="team")G.turn=1-G.turn;
    updateHUD();showContinue();
  }
  Array.prototype.forEach.call($("qOpts").querySelectorAll(".qopt"),function(b){
    b.onclick=function(){attempt(b,false)};});
  $("qListen").onclick=function(){speak($("qText").textContent+". الخيارات: "+display.map(function(o){return o.t}).join("، "))};
  if(settings.mode==="team")startTimer(30);
  else if(format==="speed")startTimer(20);
  else startTimer(0);
  $("qModal").classList.remove("hidden");
}
function addScore(n){
  if(!G)return 0;
  if(n>0&&G.doubleUntil&&performance.now()<G.doubleUntil)n=n*2;
  if(settings.mode==="team"){G.teamScores[G.turn]+=n;G.score=G.teamScores[0]+G.teamScores[1]}
  else G.score+=n;
  return n;
}
function logSide(html){
  var ul=$("sideLog");
  if(ul.children.length===1&&ul.textContent.indexOf("ابدأ اللعب")>=0)ul.innerHTML="";
  var li=document.createElement("li");li.innerHTML=html;ul.insertBefore(li,ul.firstChild);
  while(ul.children.length>9)ul.removeChild(ul.lastChild);
}
var toastTimer=null;
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},2600)}
/* ============ session ============ */
var canvas=$("stage"),ctx=canvas.getContext("2d");
var W=960,H=540;
function startSession(game,chapter,free){
  readSettings();
  var isAqsa=!!chapter;
  G={game:game,chapter:chapter,isAqsa:isAqsa,freeMode:!!free,score:0,teamScores:[0,0],turn:0,
     powers:{shield:1,magnet:1,double:1,freeze:1},shieldUntil:0,magnetUntil:0,doubleUntil:0,freezeUntil:0,
     speedUntil:0,eventT:16,challenge:null,impulse:null,pointerUntil:0,freeTime:0,
     gatesDone:0,correctCount:0,questions:pickQuestions(isAqsa),
     paused:false,inQuestion:false,finished:false,lastTime:performance.now(),
     collected:0,sinceGate:0,secrecy:100,penaltyUntil:0,spawnT:0,time:0,
     player:{x:W/2,y:isAqsa?H-70:H-90,vx:0,vy:0,r:26,face:1,onGround:false},
     items:[],hazards:[],particles:[],keys:{},pointer:null,
     cards:[],weaknessFound:false,observed:false,distractUntil:0,exitOpen:false,seen:false,
     sessionLog:[],startAt:Date.now()};
  if(isAqsa)setupStealth(chapter);
  $("hudTitle").textContent=(isAqsa?("رحلة الأقصى · "+chapter.title):game.title)+(G.freeMode?" · لعب حر":"");
  $("gateBtn").classList.toggle("hidden",G.freeMode);
  $("eventBanner").classList.add("hidden");$("hudChallenge").classList.add("hidden");
  updatePowers();
  $("hudSecrecyPill").classList.toggle("hidden",!isAqsa);
  $("hudCardsPill").classList.toggle("hidden",!isAqsa);
  $("secrecyBarWrap").classList.toggle("hidden",!isAqsa);
  $("progLabel").textContent=isAqsa?"بطاقات وخريطة المعلومات":"بوابات الأسئلة والتقدّم";
  $("objectiveText").innerHTML=G.freeMode
    ?"<b>لعب حر تجريبي:</b> العب واستمتع دون بوابات أسئلة ودون نقاط رسمية."+(isAqsa?" اجمع بطاقات المعلومات واكتشف نقطة الضعف واخرج من الباب الأخضر.":" اجمع 24 عنصرًا أو العب 90 ثانية، وجرّب القوى الخاصة والأحداث المفاجئة.")
    :(isAqsa
    ?"<b>المهمة:</b> اجمع 3 بطاقات معلومات ذهبية، قف على نقطة المراقبة الزرقاء بعد بطاقتين لكشف نقطة ضعف التغطية، اعبر نقطة الضعف البنفسجية، ثم اخرج من الباب الأخضر. اختبئ في المناطق الخضراء الداكنة حين تقترب الدوريات."
    :"<b>المهمة:</b> "+esc(game.objective)+" اجمع <b>"+esc(game.collect)+"</b> (+20) وتجنّب <b>"+esc(game.hazard)+"</b> (−30).");
  $("sideLogTitle").textContent=isAqsa?"سجل المعلومات داخل اللعبة":"سجلّ المهمة";
  $("sideLog").innerHTML="<li>ابدأ اللعب واجمع العناصر لتفتح بوابات الأسئلة.</li>";
  $("hintList").innerHTML=G.freeMode
    ?"<li>لا أسئلة ولا نقاط رسمية في اللعب الحر: جرّب وتدرّب بحرية.</li><li>القوى الخاصة بالأسفل: درع ومغناطيس ومضاعفة وتجميد.</li><li>أحداث مفاجئة وصناديق كنز وتحديات قصيرة أثناء اللعب.</li>"
    :(isAqsa
    ?"<li>مخروط الرؤية الأصفر أمام كل حارس: لا تعبره مكشوفًا.</li><li>الاختباء في الشجيرات والأعمدة يوقف نقص السرية.</li><li>نقطة المراقبة تكشف مسارات الدوريات ونقطة ضعف التغطية.</li><li>الإجابة الصحيحة ترفع السرية +12 والخاطئة تنقصها 10.</li>"
    :"<li>كل 4 عناصر تجمعها تفتح بوابة سؤال بصيغ متنوعة.</li><li>عند الخطأ فرصة ثانية بتلميح ونقاط أقل وخصم مخفف.</li><li>قوى خاصة وأحداث مفاجئة وصناديق كنز أثناء اللعب.</li><li>حرّك بالأسهم أو WASD أو النقر والسحب على الشاشة.</li>");
  $("gameScreen").classList.remove("hidden");
  document.body.style.overflow="hidden";
  updateHUD();
  toast(isAqsa?"الفصل "+chapter.n+": "+chapter.title:"ابدأ جمع "+game.collect);
  requestAnimationFrame(loop);
}
function updateHUD(){
  if(!G)return;
  $("hudScore").textContent=settings.mode==="team"?(G.teamScores[0]+" : "+G.teamScores[1]):G.score;
  $("hudTeam").textContent=settings.mode==="team"
    ?(settings.team1+" ضد "+settings.team2+" · الدور: "+(G.turn===0?settings.team1:settings.team2))
    :(settings.name||"طالب");
  $("hudGates").textContent=G.freeMode?"لعب حر":(G.gatesDone+" / 6");
  $("hudLevel").textContent=playerLevel();
  if(G.isAqsa){$("hudSecrecy").textContent=Math.round(G.secrecy);
    $("hudCards").textContent=G.cards.length+" / 3";
    $("secrecyBar").style.width=G.secrecy+"%";
    var steps=G.cards.length+(G.observed?1:0)+(G.weaknessFound?1:0);
    $("progBar").style.width=(steps/5*100)+"%";
  }else if(G.freeMode){$("progBar").style.width=Math.min(100,Math.max(G.collected/24,G.freeTime/90)*100)+"%"}
  else{$("progBar").style.width=(G.gatesDone/6*100)+"%"}
}
function updatePowers(){
  if(!G)return;
  [["powShield","shield"],["powMagnet","magnet"],["powDouble","double"],["powFreeze","freeze"]].forEach(function(pair){
    var b=$(pair[0]);if(!b)return;
    b.disabled=G.powers[pair[1]]<=0;
    var span=b.querySelector("[data-pow]");if(span)span.textContent="×"+G.powers[pair[1]];
  });
}
function usePower(kind){
  if(!G||G.finished||G.inQuestion||G.powers[kind]<=0)return;
  G.powers[kind]--;var now=performance.now();
  if(kind==="shield"){G.shieldUntil=now+9000;toast("درع الحماية مفعّل 9 ثوانٍ: لا خصم ولا انكشاف")}
  if(kind==="magnet"){G.magnetUntil=now+9000;toast(G.isAqsa?"كشف مسارات الدوريات 9 ثوانٍ":"المغناطيس يجذب العناصر إليك 9 ثوانٍ")}
  if(kind==="double"){G.doubleUntil=now+15000;toast("مضاعفة النقاط ×2 لمدة 15 ثانية")}
  if(kind==="freeze"){G.freezeUntil=now+6000;toast(G.isAqsa?"تجميد الدوريات 6 ثوانٍ":"تجميد العوائق 6 ثوانٍ")}
  sndPick();updatePowers();logSide("قوة خاصة: "+kind);
}
$("powShield").onclick=function(){usePower("shield")};
$("powMagnet").onclick=function(){usePower("magnet")};
$("powDouble").onclick=function(){usePower("double")};
$("powFreeze").onclick=function(){usePower("freeze")};
function showEvent(msg){
  var b=$("eventBanner");b.textContent=msg;b.classList.remove("hidden");
  toast(msg);logSide("<b>حدث مفاجئ:</b> "+esc(msg));
  clearTimeout(showEvent._t);showEvent._t=setTimeout(function(){b.classList.add("hidden")},6000);
}
function triggerEvent(){
  if(!G||G.finished)return;
  var kinds=G.isAqsa?["treasure","freezeGift","stealthChallenge","powerGift"]
                     :["starRain","treasure","collectChallenge","powerGift","speed"];
  var kind=kinds[Math.floor(Math.random()*kinds.length)];
  if(kind==="starRain"){for(var i=0;i<8;i++){var o={x:rnd(50,W-50),y:-30-i*36,r:21,vy:rnd(130,190),vx:0,hazard:false,rot:0};G.items.push(o)}
    showEvent("مطر النجوم! عناصر إضافية تتساقط الآن، اجمع أكبر عدد منها");}
  else if(kind==="treasure"){
    if(G.isAqsa){G.treasureSpot={x:rnd(120,W-120),y:rnd(110,H-110),taken:false};
      showEvent("ظهر صندوق كنز ذهبي في الخريطة! اعثر عليه قبل أن يختفي");}
    else{G.items.push({x:rnd(80,W-80),y:-34,r:26,vy:105,vx:0,hazard:false,rot:0,treasure:true});
      showEvent("صندوق كنز مفاجئ يتساقط! التقطه لجائزة كبيرة");}
  }
  else if(kind==="collectChallenge"){G.challenge={type:"collect",need:5,got:0,until:performance.now()+20000};
    showEvent("تحدٍّ قصير: اجمع 5 عناصر في 20 ثانية لجائزة +120");}
  else if(kind==="stealthChallenge"){G.challenge={type:"stealth",until:performance.now()+15000,failed:false};
    showEvent("تحدٍّ قصير: ابقَ غير مكشوف 15 ثانية لجائزة +120");}
  else if(kind==="freezeGift"){G.freezeUntil=performance.now()+5000;
    showEvent("هدية مفاجئة: تجميد الدوريات والعوائق 5 ثوانٍ");}
  else if(kind==="speed"){G.speedUntil=performance.now()+10000;
    showEvent("رياح مواتية! سرعتك أعلى لمدة 10 ثوانٍ");}
  else{var pk=["shield","magnet","double","freeze"][Math.floor(Math.random()*4)];
    G.powers[pk]++;updatePowers();showEvent("جائزة مفاجئة: قوة خاصة إضافية في جعبتك");}
}
function updateEvents(dt){
  if(!G||G.finished)return;
  G.eventT-=dt;
  if(G.eventT<=0){triggerEvent();G.eventT=rnd(26,40)}
  var ch=G.challenge;
  if(ch){
    var left=Math.max(0,Math.ceil((ch.until-performance.now())/1000));
    var pill=$("hudChallenge");pill.classList.remove("hidden");
    pill.textContent=ch.type==="collect"?("تحدٍّ: اجمع "+ch.got+" / "+ch.need+" · "+left+" ث"):("تحدٍّ التخفي: "+left+" ث");
    if(ch.type==="stealth"&&G.seen)ch.failed=true;
    if(performance.now()>=ch.until){
      if(ch.type==="collect"&&ch.got>=ch.need||ch.type==="stealth"&&!ch.failed){
        var added=addScore(120);awardXP(30);sndGood();
        showEvent("أنجزت التحدي القصير! جائزة +"+added+" نقطة");
      }else showEvent("انتهى التحدي القصير، وستأتي فرصة أخرى قريبًا");
      G.challenge=null;pill.classList.add("hidden");updateHUD();
    }
  }
}
function exitToLibrary(){
  if(G)G.finished=true;G=null;
  $("gameScreen").classList.add("hidden");$("qModal").classList.add("hidden");$("resultModal").classList.add("hidden");
  document.body.style.overflow="";
  renderCards();renderChapters();renderStats();renderBadges();
}
$("exitGameBtn").onclick=exitToLibrary;
$("pauseBtn").onclick=function(){if(!G||G.inQuestion)return;G.paused=!G.paused;
  this.textContent=G.paused?"استئناف":"إيقاف مؤقت";if(!G.paused)G.lastTime=performance.now()};
$("gateBtn").onclick=function(){if(G&&!G.inQuestion&&!G.finished)askQuestion("بوابة سؤال",null)};
$("actionBtn").onclick=function(){doAction()};
function doAction(){if(!G||G.paused)return;
  if(G.game&&G.game.mode==="climb"&&G.player.onGround){G.player.vy=-560;G.player.onGround=false;beep(520,.1,"triangle")}
  else if(G.isAqsa){tryInteract()}
  else beep(520,.08,"triangle");
}
function checkRoundEnd(){
  if(!G||G.finished)return;
  if(!G.isAqsa&&G.gatesDone>=6)finishRound();
  if(G.isAqsa&&G.gatesDone>=6&&G.exitOpen)finishRound();
}

/* ============ input ============ */
var keyMap={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};
function dirActive(d){return !!(G&&(G.keys[d]||(G.impulse&&G.impulse.dir===d&&performance.now()<G.impulse.until)))}
function impulse(d){if(G)G.impulse={dir:d,until:performance.now()+380}}
document.addEventListener("keydown",function(e){
  if(!G||$("gameScreen").classList.contains("hidden"))return;
  if(e.code==="Space"){e.preventDefault();doAction();return}
  if(e.code==="KeyE"){tryInteract();return}
  if(["Digit1","Digit2","Digit3","Digit4"].indexOf(e.code)>=0){usePower(["shield","magnet","double","freeze"][+e.code.slice(-1)-1]);return}
  var d=keyMap[e.code];if(d){G.keys[d]=true;impulse(d);e.preventDefault()}
});
document.addEventListener("keyup",function(e){if(!G)return;var d=keyMap[e.code];if(d)G.keys[d]=false});
Array.prototype.forEach.call(document.querySelectorAll(".dpad [data-dir]"),function(b){
  var d=b.getAttribute("data-dir");
  function on(e){e.preventDefault();if(G){G.keys[d]=true;impulse(d)}}
  function off(e){e.preventDefault();if(G)G.keys[d]=false}
  b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);
  b.addEventListener("click",function(){impulse(d)});
  b.addEventListener("pointerleave",off);b.addEventListener("pointercancel",off);
});
function canvasPos(e){var r=canvas.getBoundingClientRect();
  return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}
canvas.addEventListener("pointerdown",function(e){if(G){G.pointer=canvasPos(e);G.pointerUntil=performance.now()+1800;try{canvas.setPointerCapture(e.pointerId)}catch(err){}}});
canvas.addEventListener("pointermove",function(e){if(G&&G.pointer){G.pointer=canvasPos(e);G.pointerUntil=performance.now()+1800}});
canvas.addEventListener("pointerup",function(){if(G)G.pointerUntil=performance.now()+1300});
canvas.addEventListener("pointercancel",function(){if(G)G.pointerUntil=performance.now()+600});

/* ============ main loop ============ */
function loop(now){
  if(!G||G.finished)return;
  var dt=Math.min(.05,(now-G.lastTime)/1000);G.lastTime=now;
  if(!isFinite(dt)||dt<0)dt=0;
  if(!G.paused&&!G.inQuestion){G.time+=dt;
    if(G.pointer&&performance.now()>G.pointerUntil)G.pointer=null;
    if(G.isAqsa)updateStealth(dt);else updateArcade(dt);
    updateEvents(dt);
  }
  draw();
  requestAnimationFrame(loop);
}
function burst(x,y,color){for(var i=0;i<14;i++)G.particles.push({x:x,y:y,vx:rnd(-160,160),vy:rnd(-200,40),life:.7,color:color})}

/* ============ arcade mechanics (Omani games) ============ */
var PLATFORMS=[{x:60,y:430,w:200},{x:330,y:370,w:200},{x:600,y:430,w:200},{x:180,y:290,w:190},{x:520,y:290,w:190},{x:350,y:205,w:220}];
function spawnArcade(){
  var g=G.game;
  var isHazard=Math.random()<.3;
  var obj={x:rnd(50,W-50),y:-30,r:isHazard?24:21,vy:rnd(120,190)+settings.diff*28,vx:rnd(-25,25),hazard:isHazard,rot:rnd(0,6)};
  if(g.mode==="drive"){obj.y=-30;obj.x=[W*.28,W*.5,W*.72][Math.floor(Math.random()*3)]+rnd(-30,30)}
  if(g.mode==="climb"&&!isHazard){var p=PLATFORMS[Math.floor(Math.random()*PLATFORMS.length)];
    obj.x=p.x+rnd(25,p.w-25);obj.y=p.y-34;obj.vy=0;obj.vx=0;obj.still=true}
  (isHazard?G.hazards:G.items).push(obj);
}
function updateArcade(dt){
  var g=G.game,p=G.player;
  var slow=performance.now()<G.penaltyUntil?.45:1;
  var speed=330*slow*(performance.now()<G.speedUntil?1.45:1);
  var dx=(dirActive("right")?1:0)-(dirActive("left")?1:0);
  var dy=(dirActive("down")?1:0)-(dirActive("up")?1:0);
  if(G.freeMode){G.freeTime+=dt;updateHUD();
    if(G.collected>=24||G.freeTime>=90){finishRound();return}}
  if(dx)p.face=dx;
  if(g.mode==="catch"||g.mode==="drive"){
    p.x+=dx*speed*dt;p.y=H-82;
    if(G.pointer)p.x+=(G.pointer.x-p.x)*Math.min(1,dt*10);
  }else if(g.mode==="climb"){
    p.x+=dx*speed*dt;
    if(G.pointer){p.x+=(G.pointer.x-p.x)*Math.min(1,dt*8);
      if(G.pointer.y<p.y-70&&p.onGround){p.vy=-560;p.onGround=false}}
    p.vy+=1450*dt;p.y+=p.vy*dt;p.onGround=false;
    PLATFORMS.concat([{x:0,y:H-46,w:W}]).forEach(function(pl){
      if(p.vy>=0&&p.x>pl.x-14&&p.x<pl.x+pl.w+14&&p.y+p.r>=pl.y&&p.y+p.r<=pl.y+26){
        p.y=pl.y-p.r;p.vy=0;p.onGround=true}});
    if(p.y>H-46-p.r){p.y=H-46-p.r;p.vy=0;p.onGround=true}
  }else{ /* sail */
    p.x+=dx*speed*dt;p.y+=dy*speed*dt;
    if(G.pointer){p.x+=(G.pointer.x-p.x)*Math.min(1,dt*7);p.y+=(G.pointer.y-p.y)*Math.min(1,dt*7)}
  }
  p.x=clamp(p.x,36,W-36);p.y=clamp(p.y,52,H-40);
  G.spawnT-=dt;
  var interval=Math.max(.55,1.05-settings.diff*.16);
  if(G.spawnT<=0){spawnArcade();G.spawnT=interval}
  function step(o){if(!o.still){
      var vy=o.vy*(g.mode==="drive"?1.35:1);
      if(o.hazard&&performance.now()<G.freezeUntil)vy*=.22;
      o.y+=vy*dt;o.x+=o.vx*dt;o.rot+=dt*2;
      if(!o.hazard&&performance.now()<G.magnetUntil){
        var mdx=p.x-o.x,mdy=p.y-o.y,md=Math.hypot(mdx,mdy);
        if(md>8&&md<300){o.x+=mdx/md*340*dt;o.y+=mdy/md*340*dt}}}
    o.x=clamp(o.x,26,W-26)}
  G.items.forEach(step);G.hazards.forEach(step);
  G.items=G.items.filter(function(o){
    if(o.y>H+40)return false;
    if(Math.hypot(o.x-p.x,o.y-p.y)<o.r+p.r+4){
      if(o.treasure){var tAdded=addScore(100);sndGood();burst(o.x,o.y,"#f2b84b");
        if(!G.freeMode){unlockBadge("treasure");awardXP(30)}
        toast("صندوق كنز! +"+tAdded+" نقطة");logSide("فتحت صندوق كنز مفاجئ (+"+tAdded+")");updateHUD();return false}
      G.collected++;addScore(20);sndPick();burst(o.x,o.y,"#f2b84b");
      if(G.challenge&&G.challenge.type==="collect")G.challenge.got++;
      if(G.freeMode){updateHUD();toast("جمعت "+g.collect+" · "+G.collected+" من 24 في اللعب الحر")}
      else{G.sinceGate++;updateHUD();
        toast("جمعت "+g.collect+" (+20) · "+G.sinceGate+" من 4 نحو بوابة السؤال");
        if(G.sinceGate>=4&&G.gatesDone<6){G.sinceGate=0;askQuestion("بوابة سؤال",null)}}
      return false}
    return true});
  G.hazards=G.hazards.filter(function(o){
    if(o.y>H+40)return false;
    if(Math.hypot(o.x-p.x,o.y-p.y)<o.r+p.r-2){
      if(performance.now()<G.shieldUntil){burst(o.x,o.y,"#39c6c0");toast("الدرع صدّ "+g.hazard+" دون خصم");return false}
      addScore(-30);sndBad();burst(o.x,o.y,"#e0785f");G.penaltyUntil=performance.now()+1200;updateHUD();
      toast(g.hazard+"! −30 نقطة");return false}
    return true});
  G.particles=G.particles.filter(function(pt){pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.vy+=420*dt;pt.life-=dt;return pt.life>0});
}
/* ============ Aqsa stealth engine ============ */
function setupStealth(chapter){
  var n=chapter.n;
  var layouts=[
    [{x:180,y:120,w:26,h:190},{x:430,y:230,w:26,h:200},{x:680,y:110,w:26,h:190},{x:300,y:330,w:230,h:24}],
    [{x:150,y:210,w:240,h:26},{x:560,y:210,w:240,h:26},{x:455,y:80,w:26,h:150},{x:455,y:330,w:26,h:140}],
    [{x:200,y:100,w:170,h:26},{x:590,y:100,w:170,h:26},{x:200,y:390,w:170,h:26},{x:590,y:390,w:170,h:26},{x:455,y:215,w:60,h:90}],
    [{x:330,y:90,w:300,h:26},{x:330,y:400,w:300,h:26},{x:180,y:220,w:26,h:150},{x:755,y:220,w:26,h:150}],
    [{x:170,y:80,w:26,h:330},{x:390,y:140,w:26,h:330},{x:610,y:80,w:26,h:330},{x:760,y:200,w:150,h:24}],
    [{x:240,y:60,w:26,h:250},{x:480,y:230,w:26,h:250},{x:700,y:60,w:26,h:250},{x:240,y:350,w:240,h:24}]
  ];
  G.walls=layouts[n-1];
  G.hides=[{x:70,y:90,r:52},{x:880,y:120,r:52},{x:110,y:430,r:52},{x:850,y:430,r:52},{x:480,y:120,r:46}];
  var base=(n-1)*3;
  G.infoSpots=[{x:130,y:110,card:INFO_CARDS[base%INFO_CARDS.length],taken:false},
               {x:830,y:100,card:INFO_CARDS[(base+1)%INFO_CARDS.length],taken:false},
               {x:480,y:300,card:INFO_CARDS[(base+2)%INFO_CARDS.length],taken:false}];
  if(n===3)G.infoSpots[2]={x:480,y:170,card:INFO_CARDS[(base+2)%INFO_CARDS.length],taken:false};
  G.observeSpot={x:480,y:478};
  G.weakSpot={x:880,y:470};
  G.exitSpot={x:880,y:60};
  G.player.x=80;G.player.y=478;
  var spd=62+settings.diff*16+n*4;
  G.guards=[
    {x:250,y:170,path:[{x:250,y:170},{x:720,y:170}],t:0,dir:1,speed:spd,angle:0},
    {x:720,y:360,path:[{x:720,y:360},{x:250,y:360}],t:0,dir:1,speed:spd*.9,angle:Math.PI},
    {x:480,y:90,path:[{x:480,y:90},{x:480,y:250}],t:0,dir:1,speed:spd*.8,angle:Math.PI/2}
  ];
  if(n>=4)G.guards.push({x:140,y:270,path:[{x:140,y:270},{x:820,y:270}],t:0,dir:1,speed:spd*.75,angle:0});
}
function guardStep(gd,dt){
  if(!isFinite(gd.x)||!isFinite(gd.y)||gd.x<-60||gd.x>W+60||gd.y<-60||gd.y>H+60){
    gd.x=gd.path[0].x;gd.y=gd.path[0].y;gd.dir=1;}
  if(!isFinite(gd.speed)||gd.speed<=0)gd.speed=90;
  if(performance.now()<G.distractUntil||performance.now()<G.freezeUntil)return;
  var target=gd.path[gd.dir===1?1:0];
  var dx=target.x-gd.x,dy=target.y-gd.y,d=Math.hypot(dx,dy);
  if(d<6){gd.dir*=-1;return}
  gd.angle=Math.atan2(dy,dx);
  gd.x+=dx/d*gd.speed*dt;gd.y+=dy/d*gd.speed*dt;
}
function inHide(p){return G.hides.some(function(h){return Math.hypot(p.x-h.x,p.y-h.y)<h.r})}
function updateStealth(dt){
  var p=G.player;
  if(!isFinite(p.x)||!isFinite(p.y)){p.x=80;p.y=478}
  var slow=performance.now()<G.penaltyUntil?.5:1;
  var speed=245*slow*(performance.now()<G.speedUntil?1.4:1);
  var dx=(dirActive("right")?1:0)-(dirActive("left")?1:0);
  var dy=(dirActive("down")?1:0)-(dirActive("up")?1:0);
  if(G.pointer){var ddx=G.pointer.x-p.x,ddy=G.pointer.y-p.y,dd=Math.hypot(ddx,ddy);
    if(dd>14){dx=ddx/dd;dy=ddy/dd}else{dx=0;dy=0}}
  var len=Math.hypot(dx,dy)||1;
  var nx=p.x+dx/len*speed*dt*(dx||dy?1:0),ny=p.y+dy/len*speed*dt*(dx||dy?1:0);
  if(dx)p.face=dx>0?1:-1;
  function blocked(x,y){return G.walls.some(function(w){return x>w.x-20&&x<w.x+w.w+20&&y>w.y-20&&y<w.y+w.h+20})}
  if(!blocked(nx,p.y))p.x=clamp(nx,30,W-30);
  if(!blocked(p.x,ny))p.y=clamp(ny,36,H-30);
  G.guards.forEach(function(gd){guardStep(gd,dt)});
  /* detection */
  var hidden=inHide(p),seen=false;
  if(!hidden&&performance.now()>=G.distractUntil&&performance.now()>=G.freezeUntil&&performance.now()>=G.shieldUntil){
    G.guards.forEach(function(gd){
      var d=Math.hypot(p.x-gd.x,p.y-gd.y);
      if(d<165){var ang=Math.atan2(p.y-gd.y,p.x-gd.x);
        var diff=Math.abs(((ang-gd.angle+Math.PI*3)%(Math.PI*2))-Math.PI);
        if(diff<.62||d<44)seen=true;}
    });
  }
  G.seen=seen;G.hiddenNow=hidden;
  if(seen){G.secrecy=clamp(G.secrecy-20*dt,0,100);
    if(Math.random()<dt*2)beep(320,.08,"square");
    if(G.secrecy<=0){G.secrecy=55;addScore(-100);p.x=80;p.y=478;sndBad();
      toast("انكشفت! عدت إلى نقطة البداية وخسرت 100 نقطة، والسرية 55");
      logSide("انكشاف كامل: عودة لنقطة البداية (−100)");updateHUD();}
    updateHUD();
  }else if(hidden&&G.secrecy<100){G.secrecy=clamp(G.secrecy+3*dt,0,100);updateHUD()}
  /* pickups & zones (auto on proximity, action button also works) */
  G.infoSpots.forEach(function(s){
    if(!s.taken&&Math.hypot(p.x-s.x,p.y-s.y)<42){s.taken=true;collectInfo(s)}
  });
  if(G.treasureSpot&&!G.treasureSpot.taken&&Math.hypot(p.x-G.treasureSpot.x,p.y-G.treasureSpot.y)<44){
    G.treasureSpot.taken=true;var trAdded=addScore(100);sndGood();
    burst(G.treasureSpot.x,G.treasureSpot.y,"#f2b84b");
    if(!G.freeMode){unlockBadge("treasure");awardXP(30)}
    toast("صندوق كنز! +"+trAdded+" نقطة");logSide("فتحت صندوق كنز مفاجئ (+"+trAdded+")");updateHUD();
  }
  if(!G.observed&&G.cards.length>=2&&Math.hypot(p.x-G.observeSpot.x,p.y-G.observeSpot.y)<46)doObserve();
  if(G.observed&&!G.weaknessFound&&Math.hypot(p.x-G.weakSpot.x,p.y-G.weakSpot.y)<46)doWeakness();
  if(G.exitOpen&&Math.hypot(p.x-G.exitSpot.x,p.y-G.exitSpot.y)<48)reachExit();
  else if(!G.exitOpen&&Math.hypot(p.x-G.exitSpot.x,p.y-G.exitSpot.y)<48&&!G.exitHintAt||(!G.exitOpen&&Math.hypot(p.x-G.exitSpot.x,p.y-G.exitSpot.y)<48&&performance.now()-G.exitHintAt>4000)){
    G.exitHintAt=performance.now();
    toast(G.cards.length<3?"المخرج مغلق: اجمع بطاقات المعلومات الثلاث أولًا":(!G.observed?"المخرج مغلق: راقب الدوريات من نقطة المراقبة الزرقاء":"المخرج مغلق: اعبر نقطة ضعف التغطية البنفسجية أولًا"));
  }
  G.particles=G.particles.filter(function(pt){pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.vy+=420*dt;pt.life-=dt;return pt.life>0});
}
function tryInteract(){
  if(!G||!G.isAqsa||G.inQuestion)return;
  var p=G.player;
  if(!G.observed&&Math.hypot(p.x-G.observeSpot.x,p.y-G.observeSpot.y)<70){
    if(G.cards.length>=2)doObserve();else toast("اجمع بطاقتي معلومات أولًا لتعرف ما تراقبه");}
  else if(G.observed&&!G.weaknessFound&&Math.hypot(p.x-G.weakSpot.x,p.y-G.weakSpot.y)<70)doWeakness();
  else toast(G.hiddenNow?"أنت مختبئ الآن، السرية تتعافى ببطء":"اقترب من بطاقة ذهبية أو نقطة المراقبة الزرقاء");
}
function collectInfo(spot){
  burst(spot.x,spot.y,"#f2b84b");sndPick();
  askQuestion("بطاقة معلومات: "+spot.card[0],function(correct){
    G.cards.push(spot.card);addScore(60);
    if(!progress.intel.some(function(c){return c[0]===spot.card[0]}))progress.intel.push(spot.card);
    if(!G.freeMode){unlockBadge("first-card");
      if(progress.intel.length>=10)unlockBadge("info-collector");awardXP(25)}
    saveAll();renderIntel();
    logSide("<b>بطاقة معلومات:</b> "+esc(spot.card[0])+" — "+esc(spot.card[1]));
    G.sessionLog.push("بطاقة: "+spot.card[0]);
    toast("بطاقة معلومات جديدة: "+spot.card[0]+" (+60)"+(G.cards.length===2?" · توجّه الآن إلى نقطة المراقبة الزرقاء":""));
    updateHUD();
  });
}
function doObserve(){
  if(G.observed||G.inQuestion)return;
  G.observed=true;
  askQuestion("نقطة مراقبة الدوريات",function(correct){
    logSide("<b>مراقبة:</b> رصدت مسارات الدوريات. نقطة ضعف التغطية: <b>"+esc(G.chapter.weak)+"</b> — "+esc(G.chapter.weakDesc));
    toast("كشفت نقطة ضعف التغطية: "+G.chapter.weak+" · اتبع العلامة البنفسجية");
    burst(G.observeSpot.x,G.observeSpot.y,"#39c6c0");updateHUD();
  });
}
function doWeakness(){
  if(G.weaknessFound||G.inQuestion)return;
  G.weaknessFound=true;
  askQuestion("عبور نقطة الضعف: "+G.chapter.weak,function(correct){
    if(correct){G.distractUntil=performance.now()+9000;addScore(80);
      toast("عبرت بنجاح! الدوريات مشتتة 9 ثوانٍ، والمخرج الأخضر مفتوح (+80)");
    }else{toast("تعثر العبور لكنك وصلت، والمخرج الأخضر مفتوح الآن")}
    G.exitOpen=true;
    if(progress.weaknesses.indexOf(G.chapter.weak)<0)progress.weaknesses.push(G.chapter.weak);
    saveAll();renderIntel();
    logSide("<b>نقطة ضعف مستخدمة:</b> "+esc(G.chapter.weak)+" — "+esc(G.chapter.weakDesc));
    G.sessionLog.push("نقطة ضعف: "+G.chapter.weak);
    updateHUD();
  });
}
function reachExit(){
  if(G.inQuestion||G.finished)return;
  if(G.gatesDone<6){
    askQuestion("بوابة الخروج الأخيرة",function(){finishRound()});
  }else finishRound();
}
/* ============ drawing ============ */
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawBackground(){
  var t=G.time;
  if(G.isAqsa){
    var grd=ctx.createLinearGradient(0,0,0,H);grd.addColorStop(0,"#2a2118");grd.addColorStop(1,"#171310");
    ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="rgba(217,196,154,.13)";ctx.lineWidth=2;
    for(var x=0;x<=W;x+=64){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
    for(var y=0;y<=H;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
    /* dome silhouette backdrop */
    ctx.fillStyle="rgba(27,138,165,.20)";
    ctx.beginPath();ctx.arc(W/2,86,72,Math.PI,0);ctx.fill();
    ctx.fillRect(W/2-96,86,192,26);
    ctx.fillStyle="rgba(242,184,75,.5)";ctx.beginPath();ctx.arc(W/2,8,7,0,7);ctx.fill();
    return;
  }
  var g=G.game,kind=g.kind;
  var sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,g.c1);sky.addColorStop(1,g.c2);
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#f6c453";ctx.beginPath();ctx.arc(858,66,34,0,7);ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.75)";
  [140,430,700].forEach(function(cx,i){var ox=((cx+t*(8+i*4))%(W+220))-110;
    ctx.beginPath();ctx.ellipse(ox,62+i*30,58,19,0,0,7);ctx.ellipse(ox+42,54+i*30,42,16,0,0,7);ctx.fill()});
  if(kind==="falaj"||kind==="palms"){
    ctx.fillStyle="#2e7d4f";ctx.fillRect(0,H-120,W,120);
    ctx.strokeStyle="#39c6c0";ctx.lineWidth=26;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(-20,H-58);ctx.quadraticCurveTo(W/2,H-118,W+20,H-52);ctx.stroke();
    ctx.strokeStyle="#bff3ee";ctx.lineWidth=7;
    ctx.beginPath();ctx.moveTo(-20,H-58);ctx.quadraticCurveTo(W/2,H-118,W+20,H-52);ctx.stroke();
    drawPalm(90,H-96);drawPalm(850,H-96);drawPalm(700,H-80);
  }else if(kind==="fort"||kind==="souq"){
    ctx.fillStyle="#c9a86a";ctx.fillRect(0,H-92,W,92);
    ctx.fillStyle="#e3cf9f";ctx.fillRect(330,120,300,330);ctx.fillRect(292,84,74,366);ctx.fillRect(594,84,74,366);
    ctx.fillStyle="#b08c55";for(var i=0;i<7;i++)ctx.fillRect(348+i*40,96,24,28);
    ctx.fillStyle="#5c3d1e";ctx.beginPath();ctx.moveTo(448,450);ctx.lineTo(448,356);ctx.arc(480,356,32,Math.PI,0);ctx.lineTo(512,450);ctx.fill();
    ctx.fillStyle="#c8402e";ctx.beginPath();ctx.moveTo(483,34);ctx.lineTo(540,48);ctx.lineTo(483,64);ctx.fill();
    ctx.fillStyle="#5c3d1e";ctx.fillRect(479,30,6,70);
    if(kind==="souq"){ctx.fillStyle="#c8402e";ctx.beginPath();ctx.moveTo(60,180);ctx.lineTo(480,96);ctx.lineTo(900,180);ctx.lineTo(860,214);ctx.lineTo(480,140);ctx.lineTo(100,214);ctx.fill()}
  }else if(kind==="ship"||kind==="harbor"||kind==="wadi"||kind==="turtle"){
    if(kind==="turtle"){ctx.fillStyle="#e8c98a";ctx.fillRect(0,H-210,W,210)}
    ctx.fillStyle="#146b7d";ctx.fillRect(0,kind==="turtle"?H-118:250,W,H);
    ctx.strokeStyle="rgba(57,198,192,.75)";ctx.lineWidth=5;ctx.lineCap="round";
    for(var r2=0;r2<4;r2++){ctx.beginPath();
      for(var wx=0;wx<=W;wx+=32){var wy=(kind==="turtle"?H-96:286)+r2*52+Math.sin(wx/58+t*2.4+r2)*7;
        if(wx===0)ctx.moveTo(wx,wy);else ctx.lineTo(wx,wy)}ctx.stroke()}
    if(kind==="wadi"){ctx.fillStyle="#9a7a52";
      ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,120);ctx.lineTo(190,300);ctx.lineTo(150,H);ctx.fill();
      ctx.beginPath();ctx.moveTo(W,H);ctx.lineTo(W,110);ctx.lineTo(770,300);ctx.lineTo(810,H);ctx.fill();
      ctx.strokeStyle="#dffaf6";ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(480,150);ctx.quadraticCurveTo(492,240,480,330);ctx.stroke()}
    if(kind==="harbor"){ctx.fillStyle="#7a5c38";
      ctx.beginPath();ctx.moveTo(0,300);ctx.lineTo(150,180);ctx.lineTo(280,300);ctx.fill();
      ctx.beginPath();ctx.moveTo(W,300);ctx.lineTo(810,170);ctx.lineTo(680,300);ctx.fill();
      ctx.fillStyle="#e3cf9f";ctx.fillRect(96,128,58,72);ctx.fillRect(806,118,58,72)}
  }else if(kind==="salalah"||kind==="jabal"){
    ctx.fillStyle=kind==="salalah"?"#2e7d4f":"#6b5a72";
    ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,240);ctx.lineTo(260,120);ctx.lineTo(520,240);ctx.lineTo(760,110);ctx.lineTo(W,230);ctx.lineTo(W,H);ctx.fill();
    if(kind==="salalah"){ctx.fillStyle="rgba(255,255,255,.5)";
      ctx.beginPath();ctx.ellipse(240,120,190,34,0,0,7);ctx.ellipse(700,92,210,38,0,0,7);ctx.fill();
      ctx.strokeStyle="#bff3ee";ctx.lineWidth=14;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(640,190);ctx.quadraticCurveTo(652,320,638,450);ctx.stroke()}
    PLATFORMS.forEach(function(pl){ctx.fillStyle="#8a6a45";rr(pl.x,pl.y,pl.w,18,8);ctx.fill();
      ctx.fillStyle="#57b87a";rr(pl.x,pl.y,pl.w,8,4);ctx.fill()});
    ctx.fillStyle="#5c4a33";ctx.fillRect(0,H-46,W,46);
    ctx.fillStyle="#57b87a";ctx.fillRect(0,H-46,W,9);
  }else{ /* dunes / frank */
    ctx.fillStyle="#e0aa5e";ctx.beginPath();ctx.moveTo(0,330);ctx.quadraticCurveTo(300,230,600,320);ctx.quadraticCurveTo(800,370,W,320);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
    ctx.fillStyle="#c98d3e";ctx.beginPath();ctx.moveTo(0,430);ctx.quadraticCurveTo(340,350,680,425);ctx.quadraticCurveTo(840,455,W,425);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
    if(G.game.mode==="drive"){ctx.fillStyle="rgba(92,61,30,.35)";
      ctx.beginPath();ctx.moveTo(W*.16,H);ctx.lineTo(W*.42,300);ctx.lineTo(W*.58,300);ctx.lineTo(W*.84,H);ctx.fill();
      ctx.strokeStyle="#fff0c9";ctx.lineWidth=6;ctx.setLineDash([26,30]);ctx.lineDashOffset=-t*190;
      [W*.39,W*.61].forEach(function(lx){ctx.beginPath();ctx.moveTo(lx+(lx<W/2?-90:90),H);ctx.lineTo(lx,300);ctx.stroke()});
      ctx.setLineDash([])}
    if(kind==="frank"){drawFrankTree(110,420);drawFrankTree(850,410)}
  }
}
function drawPalm(x,y){
  ctx.strokeStyle="#7a4a22";ctx.lineWidth=11;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+8,y-58,x-4,y-100);ctx.stroke();
  ctx.strokeStyle="#2e8b57";ctx.lineWidth=8;
  [[-66,-112],[-44,-134],[44,-134],[66,-110]].forEach(function(o){
    ctx.beginPath();ctx.moveTo(x-4,y-100);ctx.quadraticCurveTo(x+o[0]/2,y-126,x+o[0],y+o[1]+34);ctx.stroke()});
}
function drawFrankTree(x,y){
  ctx.strokeStyle="#6b4a26";ctx.lineWidth=10;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+8,y-60,x-22,y-104);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+4,y-52);ctx.quadraticCurveTo(x+42,y-82,x+70,y-76);ctx.stroke();
  ctx.fillStyle="#f7ecd4";
  [[-26,-112],[66,-84],[8,-96]].forEach(function(o){ctx.beginPath();ctx.arc(x+o[0],y+o[1],9,0,7);ctx.fill()});
}
function drawItem(o){
  var g=G.game;
  ctx.save();ctx.translate(o.x,o.y);
  if(o.hazard){
    ctx.fillStyle="#6e6259";ctx.beginPath();
    for(var i=0;i<7;i++){var a=i/7*Math.PI*2+o.rot;var rad=o.r*(i%2?.78:1);
      if(i===0)ctx.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}
    ctx.closePath();ctx.fill();
    ctx.fillStyle="#8d8175";ctx.beginPath();ctx.arc(-6,-7,7,0,7);ctx.fill();
  }else if(o.treasure){
    ctx.fillStyle="#8a5a2b";rr(-27,-16,54,38,7);ctx.fill();
    ctx.fillStyle="#f2b84b";rr(-27,-25,54,17,7);ctx.fill();ctx.fillRect(-5,-12,10,17);
    ctx.fillStyle="#fff0c9";ctx.beginPath();ctx.arc(0,-4,5,0,7);ctx.fill();
  }else{
    var bob=Math.sin(G.time*4+o.x)*3;ctx.translate(0,bob);
    if(g.kind==="falaj"||g.kind==="wadi"){
      ctx.fillStyle="#39c6c0";ctx.beginPath();ctx.moveTo(0,-24);
      ctx.quadraticCurveTo(17,2,12,13);ctx.quadraticCurveTo(6,24,0,24);
      ctx.quadraticCurveTo(-14,20,-13,6);ctx.quadraticCurveTo(-11,-6,0,-24);ctx.fill();
      ctx.fillStyle="#dffaf6";ctx.beginPath();ctx.arc(-4,8,4.5,0,7);ctx.fill();
    }else if(g.kind==="jabal"||g.kind==="salalah"){
      ctx.fillStyle="#c8402e";ctx.beginPath();ctx.arc(0,4,19,0,7);ctx.fill();
      ctx.fillStyle="#8f2a20";ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(-4,-24);ctx.lineTo(2,-14);ctx.lineTo(8,-24);ctx.lineTo(11,-11);ctx.fill();
      ctx.fillStyle="rgba(255,200,180,.85)";ctx.beginPath();ctx.arc(-7,-2,5,0,7);ctx.fill();
    }else if(g.kind==="turtle"){
      ctx.fillStyle="#2e8b57";ctx.beginPath();ctx.ellipse(0,2,22,15,0,0,7);ctx.fill();
      ctx.fillStyle="#57b87a";ctx.beginPath();ctx.ellipse(0,-1,14,9,0,0,7);ctx.fill();
      ctx.beginPath();ctx.arc(24,-2,8,0,7);ctx.fill();
    }else if(g.kind==="palms"){
      ctx.fillStyle="#8a4a1d";
      [[-10,-8],[9,-10],[0,4],[-12,10],[12,10],[0,18]].forEach(function(c){
        ctx.beginPath();ctx.ellipse(c[0],c[1],8,11,0,0,7);ctx.fill()});
      ctx.strokeStyle="#2e8b57";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-14);ctx.quadraticCurveTo(8,-26,20,-28);ctx.stroke();
    }else if(g.kind==="dunes"||g.kind==="harbor"){
      ctx.fillStyle="#f2b84b";ctx.beginPath();
      for(var s=0;s<10;s++){var aa=s/10*Math.PI*2-Math.PI/2;var rr2=s%2?9:21;
        if(s===0)ctx.moveTo(Math.cos(aa)*rr2,Math.sin(aa)*rr2);else ctx.lineTo(Math.cos(aa)*rr2,Math.sin(aa)*rr2)}
      ctx.closePath();ctx.fill();ctx.strokeStyle="#c98d3e";ctx.lineWidth=2;ctx.stroke();
    }else{ /* sack / stone / goods / frankincense */
      ctx.fillStyle="#f7ecd4";rr(-17,-14,34,34,11);ctx.fill();
      ctx.strokeStyle="#c98d3e";ctx.lineWidth=3;rr(-17,-14,34,34,11);ctx.stroke();
      ctx.fillStyle="#c8402e";ctx.fillRect(-17,-5,34,8);
      ctx.fillStyle="#8a5a2b";ctx.beginPath();ctx.arc(0,-18,8,0,7);ctx.fill();
    }
  }
  ctx.restore();
}
function drawPlayer(){
  var p=G.player,g=G.game;
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.face,1);
  /* shadow */
  ctx.fillStyle="rgba(0,0,0,.22)";ctx.beginPath();ctx.ellipse(0,30,30,8,0,0,7);ctx.fill();
  if(G.isAqsa){
    ctx.fillStyle="#274a63";rr(-15,-8,30,38,12);ctx.fill(); /* cloak */
    ctx.fillStyle="#e8c39a";ctx.beginPath();ctx.arc(0,-20,13,0,7);ctx.fill();
    ctx.fillStyle="#f7ecd4";ctx.beginPath();ctx.arc(0,-25,14,Math.PI,0);ctx.fill();
    ctx.fillRect(-14,-27,28,7);
    ctx.fillStyle="#f2b84b";rr(10,4,17,21,3);ctx.fill(); /* notebook */
    ctx.fillStyle="#8a5a2b";ctx.fillRect(14,9,9,3);ctx.fillRect(14,15,9,3);
    if(G.hiddenNow){ctx.strokeStyle="#57c98a";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,2,36,0,7);ctx.stroke()}
  }else if(g.kind==="ship"||g.kind==="harbor"){
    ctx.fillStyle="#7a4a22";ctx.beginPath();ctx.moveTo(-46,14);ctx.quadraticCurveTo(0,36,48,10);ctx.lineTo(34,-6);ctx.lineTo(-32,-6);ctx.fill();
    ctx.strokeStyle="#5c3d1e";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,-58);ctx.stroke();
    ctx.fillStyle="#f7ecd4";ctx.beginPath();ctx.moveTo(4,-56);ctx.quadraticCurveTo(42,-34,6,-10);ctx.fill();
    ctx.fillStyle="#e8c98a";ctx.beginPath();ctx.moveTo(-4,-50);ctx.quadraticCurveTo(-34,-32,-5,-12);ctx.fill();
  }else if(g.mode==="drive"&&g.kind==="dunes"){
    ctx.fillStyle="#c8402e";rr(-42,-16,84,30,10);ctx.fill();
    ctx.fillStyle="#8f2a20";rr(-24,-34,48,22,8);ctx.fill();
    ctx.fillStyle="#bfe3f2";rr(-18,-31,15,15,4);ctx.fill();rr(4,-31,15,15,4);ctx.fill();
    ctx.fillStyle="#222";[-26,26].forEach(function(wx){ctx.beginPath();ctx.arc(wx,16,12,0,7);ctx.fill();
      ctx.fillStyle="#ddd";ctx.beginPath();ctx.arc(wx,16,5,0,7);ctx.fill();ctx.fillStyle="#222"});
  }else if(g.mode==="drive"){ /* caravan */
    ctx.fillStyle="#a9713d";ctx.beginPath();ctx.ellipse(0,2,38,21,0,0,7);ctx.fill();
    ctx.strokeStyle="#a9713d";ctx.lineWidth=13;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(30,-4);ctx.quadraticCurveTo(46,-22,42,-38);ctx.stroke();
    ctx.fillStyle="#a9713d";ctx.beginPath();ctx.ellipse(50,-40,13,9,0,0,7);ctx.fill();
    ctx.fillStyle="#f7ecd4";rr(-22,-28,44,20,6);ctx.fill();
    ctx.strokeStyle="#8a5a2b";ctx.lineWidth=7;
    [-24,24].forEach(function(lx){ctx.beginPath();ctx.moveTo(lx,18);ctx.lineTo(lx-4,36);ctx.stroke()});
  }else if(g.mode==="catch"){
    ctx.fillStyle="#8a5a2b";ctx.beginPath();ctx.moveTo(-42,-12);ctx.lineTo(42,-12);ctx.lineTo(30,26);ctx.lineTo(-30,26);ctx.fill();
    ctx.strokeStyle="#6b4a26";ctx.lineWidth=4;
    [-22,0,22].forEach(function(lx){ctx.beginPath();ctx.moveTo(lx,-12);ctx.lineTo(lx*.72,26);ctx.stroke()});
    ctx.fillStyle="#2e8b57";rr(-46,-24,92,14,7);ctx.fill();
    ctx.fillStyle="#e8c39a";ctx.beginPath();ctx.arc(0,-38,13,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(0,-44,14,Math.PI,0);ctx.fill();ctx.fillRect(-14,-46,28,6);
  }else{ /* climber / swimmer / guardian */
    ctx.fillStyle=g.kind==="wadi"?"#1b8aa5":"#c8402e";rr(-14,-10,28,34,11);ctx.fill();
    ctx.fillStyle="#e8c39a";ctx.beginPath();ctx.arc(0,-24,13,0,7);ctx.fill();
    ctx.fillStyle="#f7ecd4";ctx.beginPath();ctx.arc(0,-29,14,Math.PI,0);ctx.fill();ctx.fillRect(-14,-31,28,6);
    ctx.strokeStyle="#e8c39a";ctx.lineWidth=8;ctx.lineCap="round";
    var swing=Math.sin(G.time*9)*10;
    ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(28,10+swing);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(-28,10-swing);ctx.stroke();
  }
  ctx.restore();
  /* label */
  ctx.fillStyle="rgba(7,21,28,.78)";var label=G.isAqsa?"الرحّالة":g.player;
  ctx.font="bold 15px Tahoma,sans-serif";var tw=ctx.measureText(label).width+20;
  rr(p.x-tw/2,p.y+38,tw,24,12);ctx.fill();
  ctx.fillStyle="#f7ecd4";ctx.textAlign="center";ctx.fillText(label,p.x,p.y+55);
}
function drawStealth(){
  /* patrol paths after observation */
  if(G.observed||performance.now()<G.magnetUntil){ctx.strokeStyle="rgba(57,198,192,.65)";ctx.lineWidth=3;ctx.setLineDash([9,9]);
    G.guards.forEach(function(gd){ctx.beginPath();ctx.moveTo(gd.path[0].x,gd.path[0].y);ctx.lineTo(gd.path[1].x,gd.path[1].y);ctx.stroke()});
    ctx.setLineDash([])}
  /* hide zones */
  G.hides.forEach(function(h){
    ctx.fillStyle="rgba(46,139,87,.4)";ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,7);ctx.fill();
    ctx.fillStyle="#2e8b57";
    [[-22,6],[0,-14],[24,8],[-8,20],[16,-22]].forEach(function(o){
      ctx.beginPath();ctx.ellipse(h.x+o[0],h.y+o[1],19,26,0,0,7);ctx.fill()});
    ctx.fillStyle="#dff3e2";ctx.font="bold 13px Tahoma";ctx.textAlign="center";ctx.fillText("مختبأ",h.x,h.y+h.r-4);
  });
  /* walls */
  G.walls.forEach(function(w){ctx.fillStyle="#d9c49a";rr(w.x,w.y,w.w,w.h,7);ctx.fill();
    ctx.strokeStyle="#a98a58";ctx.lineWidth=3;rr(w.x,w.y,w.w,w.h,7);ctx.stroke();
    ctx.strokeStyle="rgba(169,138,88,.55)";ctx.lineWidth=2;
    for(var yy=w.y+22;yy<w.y+w.h-6;yy+=26){ctx.beginPath();ctx.moveTo(w.x+4,yy);ctx.lineTo(w.x+w.w-4,yy);ctx.stroke()}});
  /* observe spot */
  var ob=G.observeSpot,obActive=G.cards.length>=2&&!G.observed;
  ctx.fillStyle=obActive?"rgba(57,198,192,.9)":"rgba(57,198,192,.35)";
  ctx.beginPath();ctx.arc(ob.x,ob.y,30+Math.sin(G.time*4)*4,0,7);ctx.fill();
  ctx.fillStyle="#04262b";ctx.font="bold 15px Tahoma";ctx.textAlign="center";
  ctx.fillText("مراقبة",ob.x,ob.y+5);
  ctx.fillStyle="#bff3ee";ctx.font="bold 13px Tahoma";
  ctx.fillText(G.observed?"رصدت الدوريات":(obActive?"قف هنا لرصد الدوريات":"تحتاج بطاقتين"),ob.x,ob.y-42);
  /* weakness spot */
  if(G.observed&&!G.weaknessFound){
    var ws=G.weakSpot;
    ctx.fillStyle="rgba(150,90,220,.9)";ctx.beginPath();ctx.arc(ws.x,ws.y,32+Math.sin(G.time*5)*5,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font="bold 14px Tahoma";ctx.fillText("نقطة ضعف",ws.x,ws.y-2);
    ctx.font="bold 12px Tahoma";ctx.fillText(G.chapter.weak,ws.x,ws.y+16);
  }
  /* exit */
  var ex=G.exitSpot;
  ctx.fillStyle=G.exitOpen?"#2e8b57":"#5c5648";rr(ex.x-32,ex.y-36,64,76,10);ctx.fill();
  ctx.strokeStyle=G.exitOpen?"#7fe3a8":"#8d8574";ctx.lineWidth=4;rr(ex.x-32,ex.y-36,64,76,10);ctx.stroke();
  ctx.fillStyle="#fff";ctx.font="bold 16px Tahoma";ctx.fillText(G.exitOpen?"المخرج":"مغلق",ex.x,ex.y+6);
  /* info cards */
  G.infoSpots.forEach(function(s){if(s.taken)return;
    var bob=Math.sin(G.time*3.4+s.x)*5;
    ctx.save();ctx.translate(s.x,s.y+bob);ctx.rotate(Math.sin(G.time*2+s.x)*.08);
    ctx.fillStyle="#f2b84b";rr(-21,-28,42,56,7);ctx.fill();
    ctx.strokeStyle="#fff0c9";ctx.lineWidth=3;rr(-21,-28,42,56,7);ctx.stroke();
    ctx.fillStyle="#7a4a00";ctx.font="bold 24px Tahoma";ctx.fillText("؟",0,9);
    ctx.restore();
    ctx.fillStyle="#ffe1a0";ctx.font="bold 13px Tahoma";ctx.fillText("بطاقة معلومات",s.x,s.y+48+bob);
  });
  if(G.treasureSpot&&!G.treasureSpot.taken){
    var ts=G.treasureSpot,bob2=Math.sin(G.time*4)*4;
    ctx.fillStyle="#8a5a2b";rr(ts.x-26,ts.y-16+bob2,52,36,7);ctx.fill();
    ctx.fillStyle="#f2b84b";rr(ts.x-26,ts.y-24+bob2,52,16,7);ctx.fill();
    ctx.fillRect(ts.x-5,ts.y-12+bob2,10,16);
    ctx.fillStyle="#ffe1a0";ctx.font="bold 13px Tahoma";ctx.textAlign="center";
    ctx.fillText("صندوق كنز",ts.x,ts.y+42+bob2);
  }
  /* guards + vision */
  var distracted=performance.now()<G.distractUntil;
  G.guards.forEach(function(gd){
    if(!distracted){
      ctx.fillStyle=G.seen?"rgba(200,64,46,.34)":"rgba(242,184,75,.26)";
      ctx.beginPath();ctx.moveTo(gd.x,gd.y);
      ctx.arc(gd.x,gd.y,165,gd.angle-.62,gd.angle+.62);ctx.closePath();ctx.fill();
    }
    ctx.save();ctx.translate(gd.x,gd.y);
    ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(0,28,26,7,0,0,7);ctx.fill();
    ctx.fillStyle=distracted?"#7a7a6a":"#6b4a2f";rr(-14,-8,28,38,11);ctx.fill();
    ctx.strokeStyle="#f2b84b";ctx.lineWidth=2.5;rr(-14,-8,28,38,11);ctx.stroke();
    ctx.fillStyle="#e8c39a";ctx.beginPath();ctx.arc(0,-20,12,0,7);ctx.fill();
    ctx.fillStyle="#2c2118";ctx.beginPath();ctx.arc(0,-26,13,Math.PI,0);ctx.fill();ctx.fillRect(-13,-28,26,6);
    ctx.fillStyle="#f2b84b";ctx.beginPath();ctx.arc(0,6,5,0,7);ctx.fill();
    ctx.restore();
    ctx.fillStyle=distracted?"#c9d8d2":"#ffd98a";ctx.font="bold 13px Tahoma";ctx.textAlign="center";
    ctx.fillText(distracted?"مشتّت":"حارس دورية",gd.x,gd.y+50);
    if(G.seen&&!distracted){ctx.fillStyle="#ff6b52";ctx.font="bold 30px Tahoma";ctx.fillText("!",gd.x,gd.y-44)}
  });
  if(G.seen){ctx.strokeStyle="rgba(200,64,46,.85)";ctx.lineWidth=10;ctx.strokeRect(5,5,W-10,H-10);
    ctx.fillStyle="#ffb3a3";ctx.font="bold 20px Tahoma";ctx.textAlign="center";
    ctx.fillText("مكشوف! السرية تنقص — اختبئ في الشجيرات",W/2,34)}
}
function draw(){
  if(!G)return;
  ctx.clearRect(0,0,W,H);
  drawBackground();
  if(G.isAqsa){drawStealth()}
  else{G.items.forEach(drawItem);G.hazards.forEach(drawItem)}
  drawPlayer();
  G.particles.forEach(function(pt){ctx.globalAlpha=Math.max(0,pt.life);ctx.fillStyle=pt.color;
    ctx.beginPath();ctx.arc(pt.x,pt.y,5,0,7);ctx.fill()});
  ctx.globalAlpha=1;
  if(G.paused&&!G.inQuestion){ctx.fillStyle="rgba(3,10,14,.55)";ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#fff";ctx.font="bold 40px Tahoma";ctx.textAlign="center";ctx.fillText("إيقاف مؤقت",W/2,H/2)}
}
/* ============ finish & results ============ */
function playerDisplayName(){
  if(settings.mode==="team")return settings.team1+" ضد "+settings.team2;
  return settings.name||"طالب برق";
}
function finishRound(){
  if(!G||G.finished)return;
  G.finished=true;
  var isAqsa=G.isAqsa;
  var finalScore=settings.mode==="team"?Math.max(G.teamScores[0],G.teamScores[1]):G.score;
  var winner=settings.mode==="team"
    ?(G.teamScores[0]===G.teamScores[1]?"تعادل الفريقان!":"الفائز: "+(G.teamScores[0]>G.teamScores[1]?settings.team1:settings.team2))
    :"";
  var title=isAqsa?("رحلة الأقصى · "+G.chapter.title):G.game.title;
  var passed=G.correctCount>=3;
  if(!G.freeMode){
    if(isAqsa){progress.chapters[G.chapter.id]=Math.max(progress.chapters[G.chapter.id]||0,finalScore);
      unlockBadge("aqsa-explorer")}
    else{progress.doneGames[G.game.id]=Math.max(progress.doneGames[G.game.id]||0,finalScore);
      if(G.game.id==="turtles-ras-al-jinz")unlockBadge("turtle-guardian");
      if(G.game.id==="frankincense-trail")unlockBadge("frankincense");
      if(Object.keys(progress.doneGames).length>=6)unlockBadge("oman-explorer");}
    records.unshift({name:playerDisplayName(),game:title,score:finalScore,correct:G.correctCount,
      date:new Date().toLocaleDateString("ar-EG")});
    records=records.slice(0,80);saveAll();awardXP(100);
    scormReport(clamp(finalScore,0,1000),1000,passed);
    try{parent.postMessage({type:"BARQ_GAME_RESULT",game:isAqsa?G.chapter.id:G.game.id,
      title:title,score:finalScore,correct:G.correctCount,gates:G.gatesDone,
      secrecy:isAqsa?Math.round(G.secrecy):null}, "*")}catch(e){}
  }
  sndGood();setTimeout(sndGood,220);
  var stars=G.correctCount>=5?"★★★":(G.correctCount>=3?"★★☆":"★☆☆");
  $("resStars").textContent=stars;
  $("resTitle").textContent=G.freeMode?"انتهت الجولة التجريبية، استمتعت باللعب!"
    :(isAqsa?"أكملت الفصل وحملت المعرفة بسلام!":(passed?"أحسنت يا بطل!":"محاولة جيدة، واصل التدريب!"));
  $("resSub").textContent=title+" · "+playerDisplayName()+(settings.cls?" · "+settings.cls:"")+(winner?" · "+winner:"")+
    (G.freeMode?" · لعب حر: النقاط تجريبية ولا تُسجل رسميًا":" · المستوى "+playerLevel());
  $("resScore").textContent=settings.mode==="team"?(G.teamScores[0]+" : "+G.teamScores[1]):G.score;
  $("resDetail").textContent=(G.freeMode?"جولة حرة دون أسئلة. ":"إجابات صحيحة: "+G.correctCount+" من "+G.gatesDone+" بوابات")+
    (isAqsa?(" · بطاقات المعلومات: "+G.cards.length+" · السرية النهائية: "+Math.round(G.secrecy)+" · نقطة الضعف: "+G.chapter.weak)
           :(" · عناصر جمعتها: "+G.collected));
  var logItems=isAqsa
    ?G.cards.map(function(c){return "<li><b>"+esc(c[0])+":</b> "+esc(c[1])+"</li>"}).concat(["<li><b>نقطة ضعف التغطية:</b> "+esc(G.chapter.weak)+" — "+esc(G.chapter.weakDesc)+"</li>"])
    :["<li>لعبة "+esc(G.game.title)+" في "+esc(G.game.region)+" — جمعت "+G.collected+" من "+esc(G.game.collect)+".</li>",
      "<li>بوابات الأسئلة: "+G.correctCount+" إجابات صحيحة من "+G.gatesDone+".</li>"];
  $("resLog").innerHTML=logItems.join("");
  $("resultModal").classList.remove("hidden");
  renderCards();renderChapters();renderStats();
}
$("resHome").onclick=exitToLibrary;
$("resReplay").onclick=function(){var g=G?G.game:null,c=G?G.chapter:null,f=G?G.freeMode:false;
  $("resultModal").classList.add("hidden");startSession(g,c,f)};
function makeCardImage(certificate){
  var c=document.createElement("canvas");c.width=1200;c.height=800;var x=c.getContext("2d");
  var grd=x.createLinearGradient(0,0,1200,800);
  grd.addColorStop(0,"#0d3547");grd.addColorStop(.6,"#0a2536");grd.addColorStop(1,"#274a2e");
  x.fillStyle=grd;x.fillRect(0,0,1200,800);
  x.strokeStyle="#f2b84b";x.lineWidth=8;x.strokeRect(34,34,1132,732);
  x.strokeStyle="rgba(57,198,192,.7)";x.lineWidth=3;x.strokeRect(56,56,1088,688);
  /* dome + fort silhouettes */
  x.fillStyle="rgba(27,138,165,.85)";x.beginPath();x.arc(600,238,96,Math.PI,0);x.fill();
  x.fillRect(478,238,244,34);x.fillStyle="#f2b84b";x.beginPath();x.arc(600,128,13,0,7);x.fill();
  x.fillRect(596,132,8,24);
  x.fillStyle="#e3cf9f";x.fillRect(120,196,110,76);x.fillRect(104,172,36,100);x.fillRect(240,172,36,100);
  x.fillStyle="#c8402e";x.beginPath();x.moveTo(178,120);x.lineTo(228,134);x.lineTo(178,150);x.fill();
  x.fillStyle="#5c3d1e";x.fillRect(174,116,6,58);
  x.textAlign="center";x.direction="rtl";
  x.fillStyle="#f2b84b";x.font="bold 54px Tahoma,sans-serif";
  x.fillText(certificate?"شهادة تقدير":"بطاقة نتيجة",600,356);
  x.fillStyle="#fff7e6";x.font="bold 40px Tahoma,sans-serif";
  var title=G?(G.isAqsa?("رحلة الأقصى · "+G.chapter.title):G.game.title):"ألعاب برق";
  x.fillText(title,600,422);
  x.font="34px Tahoma,sans-serif";x.fillStyle="#c9d8d2";
  x.fillText((certificate?"تُمنح هذه الشهادة إلى: ":"الطالب: ")+playerDisplayName()+(settings.cls?" · "+settings.cls:""),600,482);
  if(settings.school)x.fillText(settings.school,600,528);
  x.fillStyle="#f2b84b";x.font="bold 92px Tahoma,sans-serif";
  var score=settings.mode==="team"&&G?(G.teamScores[0]+" : "+G.teamScores[1]):(G?G.score:0);
  x.fillText(String(score),600,636);
  x.font="30px Tahoma,sans-serif";x.fillStyle="#c9d8d2";
  x.fillText(G?("إجابات صحيحة: "+G.correctCount+" من "+G.gatesDone+" · "+new Date().toLocaleDateString("ar-EG")):"",600,692);
  x.font="bold 26px Tahoma,sans-serif";x.fillStyle="#39c6c0";
  x.fillText("ألعاب بَرْق التعليمية · البيئة العُمانية ورحلة الأقصى",600,736);
  return c;
}
$("dlScore").onclick=function(){makeCardImage(false).toBlob(function(b){downloadBlob(b,"نتيجة-"+playerDisplayName()+".png")},"image/png")};
$("dlCert").onclick=function(){makeCardImage(true).toBlob(function(b){downloadBlob(b,"شهادة-"+playerDisplayName()+".png")},"image/png")};
/* ============ teacher: wizard & prompt ============ */
function fillWizard(){
  $("wGrade").innerHTML=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر"]
    .map(function(g,i){return '<option'+(i===4?" selected":"")+'>الصف '+g+'</option>'}).join("");
  $("wGame").innerHTML='<option value="all">كل الألعاب (بنك عام)</option>'+
    GAMES.map(function(g){return '<option value="'+g.id+'">'+esc(g.title)+'</option>'}).join("")+
    '<option value="aqsa-journey">رحلة إلى المسجد الأقصى</option>';
}
function applyTeacherSettings(){
  $("tSecond").value=settings.secondChance?"1":"0";
  $("tSecondPoints").value=String(settings.secondPoints);
  $("tSecondPenalty").value=String(settings.secondPenalty);
  $("tFast").value=settings.fastPace?"1":"0";
}
["tSecond","tSecondPoints","tSecondPenalty","tFast"].forEach(function(id){
  document.addEventListener("change",function(e){
    if(e.target.id!==id)return;
    settings.secondChance=$("tSecond").value==="1";
    settings.secondPoints=+$("tSecondPoints").value;
    settings.secondPenalty=+$("tSecondPenalty").value;
    settings.fastPace=$("tFast").value==="1";
    saveAll();
  });
});
function wizardData(){
  return{game:$("wGame").options[$("wGame").selectedIndex].text,country:$("wCountry").value,
    stage:$("wStage").value,grade:$("wGrade").value,subject:$("wSubject").value,
    lesson:$("wLesson").value.trim()||"(اكتب اسم الدرس كاملًا)",count:$("wCount").value,
    level:$("wLevel").options[$("wLevel").selectedIndex].text};
}
function makePrompt(){
  var d=wizardData();
  $("promptOut").value=
"أنت خبير في إعداد أسئلة تعليمية للطلاب. أعدّ "+d.count+" سؤال اختيار من متعدد باللغة العربية الفصيحة المبسطة.\n"+
"البلد والمنهج: "+d.country+"\nالمرحلة الدراسية: "+d.stage+"\nالصف: "+d.grade+"\nالمادة: "+d.subject+
"\nاسم الدرس كاملًا: "+d.lesson+"\nاللعبة التعليمية: "+d.game+"\nالمستوى: "+d.level+"\n"+
"الشروط:\n- كل سؤال له 4 خيارات، واحد فقط صحيح، والخيارات الخاطئة معقولة وقريبة.\n"+
"- راعِ بيئة الطالب في "+d.country+" وأمثلة من حياته وتراثه.\n"+
"- أضف شرحًا قصيرًا لسبب صحة الإجابة يعالج الخطأ الشائع.\n"+
"- لا تكتب أي مقدمة أو ترقيم، واكتب كل سؤال في سطر واحد فقط بهذه الصيغة حرفيًا:\n"+
"السؤال | الخيار الأول | الخيار الثاني | الخيار الثالث | الخيار الرابع | رقم الإجابة الصحيحة من 1 إلى 4 | الشرح";
}
$("makePrompt").onclick=makePrompt;
["wGame","wCountry","wStage","wGrade","wSubject","wLesson","wCount","wLevel"].forEach(function(id){
  $(id).addEventListener("change",makePrompt);$(id).addEventListener("input",makePrompt)});
$("copyPrompt").onclick=function(){
  makePrompt();var t=$("promptOut");t.select();
  function done(){$("copyMsg").textContent="نُسخ البرومبت، الصقه في موقع الذكاء الاصطناعي ثم الصق الناتج بالأسفل."}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(done,function(){document.execCommand("copy");done()});
  else{document.execCommand("copy");done()}
};

/* ============ question parsing (bulk / paste / import) ============ */
function parseQuestions(text){
  text=(text||"").trim();if(!text)return[];
  if(text.charAt(0)==="["){
    try{var arr=JSON.parse(text);return arr.map(function(o){
      var opts=o.opts||o.options||[o.a,o.b,o.c,o.d];
      var correct=(typeof o.correct==="number")?o.correct:0;
      if(correct>=1&&correct<=4&&o.correctIsOneBased)correct--;
      return{q:o.q||o.question||"",opts:opts,correct:clamp(correct,0,3),
        explain:o.explain||o.explanation||"",skill:o.skill||"أسئلة المعلم",level:o.level||2,cat:"custom"};
    }).filter(validQ)}catch(e){}
  }
  var out=[],lines=text.split(/\r?\n/);
  lines.forEach(function(line){
    line=line.trim();if(!line)return;
    var parts=line.split("|").map(function(s){return s.trim()});
    if(parts.length>=6){
      var correct=parseInt(parts[5],10);
      if(isNaN(correct)){correct=parts[1]===parts[5]?0:1}
      out.push({q:parts[0].replace(/^(سؤال|س)\s*[:：.-]?\s*/,""),opts:parts.slice(1,5),
        correct:clamp(correct-1,0,3),explain:parts[6]||"",skill:"أسئلة المعلم",level:2,cat:"custom"});
    }
  });
  if(out.length)return out.filter(validQ);
  /* numbered format: س: ... then أ) ب) ج) د) then الإجابة: ب */
  var blocks=text.split(/\n(?=\s*(?:سؤال|س)\s*[:：])/);
  blocks.forEach(function(block){
    var qm=block.match(/(?:سؤال|س)\s*[:：]\s*(.+)/);
    if(!qm)return;
    var opts=[];var re=/[أبجد]\s*[).\-:]\s*([^\n]+)/g,m;
    while((m=re.exec(block))&&opts.length<4)opts.push(m[1].trim());
    var am=block.match(/الإجابة(?: الصحيحة)?\s*[:：]\s*([أبجد1-4])/);
    var correct=0;
    if(am){var map={"أ":0,"ب":1,"ج":2,"د":3,"1":0,"2":1,"3":2,"4":3};correct=map[am[1]]||0}
    var em=block.match(/الشرح\s*[:：]\s*([^\n]+)/);
    out.push({q:qm[1].trim(),opts:opts,correct:correct,explain:em?em[1].trim():"",
      skill:"أسئلة المعلم",level:2,cat:"custom"});
  });
  return out.filter(validQ);
}
function validQ(q){return q&&q.q&&q.opts&&q.opts.length===4&&q.opts.every(function(o){return o})}
function showDraft(list,sourceLabel){
  if(!list.length){alertBox("لم أجد أسئلة صالحة في "+sourceLabel+". تأكد من الصيغة: السؤال | خيار1 | خيار2 | خيار3 | خيار4 | رقم الصحيحة | الشرح");return}
  var d=wizardData();
  list.forEach(function(q){q.skill=d.lesson!=="(اكتب اسم الدرس كاملًا)"?d.lesson:(q.skill||"أسئلة المعلم");
    if(+$("wLevel").value)q.level=+$("wLevel").value;});
  state.draft=list;
  $("draftBox").classList.remove("hidden");
  $("draftList").innerHTML=list.map(function(q,i){
    return '<div class="qitem"><b>'+(i+1)+". "+esc(q.q)+'</b><div class="opts">'+
      q.opts.map(function(o,j){return (j===q.correct?"✔ ":"")+esc(o)}).join(" · ")+
      (q.explain?'<br>الشرح: '+esc(q.explain):"")+'</div>'+
      '<div class="row"><button class="btn-sm btn-danger" data-del-draft="'+i+'">حذف من المسودة</button></div></div>';}).join("");
  Array.prototype.forEach.call($("draftList").querySelectorAll("[data-del-draft]"),function(b){
    b.onclick=function(){state.draft.splice(+b.getAttribute("data-del-draft"),1);showDraft(state.draft,"المسودة")};});
  $("draftBox").scrollIntoView({behavior:"smooth"});
}
function alertBox(msg){
  var box=$("draftBox");box.classList.remove("hidden");
  $("draftList").innerHTML='<div class="feedback no">'+esc(msg)+"</div>";
  state.draft=[];
}
$("parsePaste").onclick=function(){showDraft(parseQuestions($("pasteBox").value),"النص الملصق")};
$("importFile").addEventListener("change",function(){
  var f=this.files[0];if(!f)return;
  var reader=new FileReader();
  reader.onload=function(){$("pasteBox").value=String(reader.result||"");
    showDraft(parseQuestions($("pasteBox").value),"الملف المستورد")};
  reader.readAsText(f,"utf-8");
});
$("saveDraft").onclick=function(){
  if(!state.draft.length)return;
  state.draft.forEach(function(q,i){q.id="custom-"+Date.now()+"-"+i;bank.unshift(q)});
  saveAll();state.draft=[];$("draftBox").classList.add("hidden");$("pasteBox").value="";
  renderBank();renderStats();
  alertBox("حُفظت الأسئلة في البنك وستظهر في بوابات الألعاب فورًا، وتبقى محفوظة على هذا الجهاز.");
};
$("discardDraft").onclick=function(){state.draft=[];$("draftBox").classList.add("hidden")};

/* local generation from textbook text */
$("genLocal").onclick=function(){
  var text=$("lessonText").value.trim();
  if(text.length<80){alertBox("الصق نصًا أطول من كتاب المدرسة (فقرة كاملة على الأقل) لتوليد مسودة منه.");return}
  var sentences=text.replace(/\s+/g," ").split(/[.!؟。]/).map(function(s){return s.trim()})
    .filter(function(s){return s.split(" ").length>=6});
  var words={};
  text.split(/[^؀-ۿ]+/).forEach(function(w){if(w.length>=4)words[w]=(words[w]||0)+1});
  var vocab=Object.keys(words).sort(function(a,b){return words[b]-words[a]});
  var out=[];
  shuffle(sentences).slice(0,Math.min(12,sentences.length)).forEach(function(s){
    var candidates=s.split(" ").filter(function(w){return w.length>=4&&vocab.indexOf(w)>=0});
    if(!candidates.length)return;
    var target=candidates.sort(function(a,b){return b.length-a.length})[0].replace(/[،؛:«»"()]/g,"");
    var distract=shuffle(vocab.filter(function(w){return w!==target&&Math.abs(w.length-target.length)<=3})).slice(0,3);
    if(distract.length<3)return;
    var opts=shuffle([target].concat(distract));
    out.push({q:"أكمل الفراغ من نص الدرس: "+s.replace(target,"……"),opts:opts,
      correct:opts.indexOf(target),explain:"الكلمة الصحيحة من نص الدرس هي: "+target,
      skill:"من كتاب المدرسة",level:2,cat:"custom"});
  });
  showDraft(out,"نص الدرس");
};

/* manual add */
$("addManual").onclick=function(){
  var q={id:"custom-"+Date.now(),cat:"custom",level:+$("mLevel").value,
    skill:$("mSkill").value.trim()||"أسئلة المعلم",q:$("mQ").value.trim(),
    opts:[$("mA").value.trim(),$("mB").value.trim(),$("mC").value.trim(),$("mD").value.trim()],
    correct:+$("mCorrect").value-1,explain:$("mExplain").value.trim()};
  if(!validQ(q)){$("manualMsg").textContent="املأ السؤال والخيارات الأربعة كلها.";return}
  bank.unshift(q);saveAll();renderBank();renderStats();
  $("manualMsg").textContent="أُضيف السؤال إلى البنك.";
  ["mQ","mA","mB","mC","mD","mExplain"].forEach(function(id){$(id).value=""});
};

/* bank list */
function renderBank(){
  $("bankCount").textContent=bank.length;
  var f=$("bankFilter").value;
  var list=bank.filter(function(q){return !f||q.cat===f}).slice(0,60);
  $("bankList").innerHTML=list.map(function(q){
    return '<div class="qitem"><b>'+esc(q.q)+'</b> <span style="color:var(--muted)">('+esc(q.skill||"")+" · مستوى "+q.level+")</span>"+
      '<div class="opts">'+q.opts.map(function(o,j){return (j===q.correct?"✔ ":"")+esc(o)}).join(" · ")+
      (q.explain?"<br>الشرح: "+esc(q.explain):"")+'</div>'+
      '<div class="row"><button class="btn-sm" data-edit-q="'+q.id+'">تحرير</button>'+
      '<button class="btn-sm btn-danger" data-del-q="'+q.id+'">حذف</button></div></div>';}).join("")
    ||"<p class='sub'>لا أسئلة في هذا التصنيف.</p>";
  Array.prototype.forEach.call($("bankList").querySelectorAll("[data-del-q]"),function(b){
    b.onclick=function(){bank=bank.filter(function(q){return q.id!==b.getAttribute("data-del-q")});
      saveAll();renderBank();renderStats()};});
  Array.prototype.forEach.call($("bankList").querySelectorAll("[data-edit-q]"),function(b){
    b.onclick=function(){
      var q=null;bank.forEach(function(x){if(x.id===b.getAttribute("data-edit-q"))q=x});
      if(!q)return;
      $("mQ").value=q.q;$("mSkill").value=q.skill||"";
      $("mA").value=q.opts[0];$("mB").value=q.opts[1];$("mC").value=q.opts[2];$("mD").value=q.opts[3];
      $("mCorrect").value=String(q.correct+1);$("mLevel").value=String(q.level);$("mExplain").value=q.explain||"";
      bank=bank.filter(function(x){return x.id!==q.id});saveAll();renderBank();renderStats();
      $("manualMsg").textContent="عدّل السؤال في خانة الإضافة اليدوية ثم اضغط «إضافة السؤال» لحفظه.";
      $("mQ").scrollIntoView({behavior:"smooth"});};});
}
$("bankFilter").addEventListener("change",renderBank);
$("exportBank").onclick=function(){downloadBlob(new Blob([JSON.stringify(bank,null,2)],{type:"application/json"}),"بنك-الأسئلة.json")};
$("resetBank").onclick=function(){bank=defaultQuestions();saveAll();renderBank();renderStats()};
function renderRecords(){
  $("recordsBody").innerHTML=records.length?records.slice(0,30).map(function(r){
    return "<tr><td>"+esc(r.name)+"</td><td>"+esc(r.game)+"</td><td>"+r.score+"</td><td>"+r.correct+" / 6</td><td>"+esc(r.date)+"</td></tr>"}).join("")
    :"<tr><td colspan='5'>لا نتائج بعد.</td></tr>";
}
$("exportCsv").onclick=function(){
  var csv="﻿الطالب,اللعبة,النقاط,إجابات صحيحة,التاريخ\n"+records.map(function(r){
    return [r.name,r.game,r.score,r.correct,r.date].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
  downloadBlob(new Blob([csv],{type:"text/csv;charset=utf-8"}),"سجل-النتائج.csv");};
$("clearRecords").onclick=function(){records=[];saveAll();renderRecords()};

/* ============ public API & URL params ============ */
window.BARQ_GAMES={
  version:"oman-aqsa-1.0",
  games:GAMES.map(function(g){return{id:g.id,title:g.title,region:g.region,mechanic:g.mech}}),
  aqsaChapters:CHAPTERS.map(function(c){return{id:c.id,title:c.title,weakness:c.weak}}),
  start:function(id,free){
    var g=gameById(id),c=chapterById(id);
    if(id==="aqsa-journey")c=CHAPTERS[0];
    if(g||c){openStory(g,c,!!free);return true}return false},
  setQuestions:function(list){
    var parsed=Array.isArray(list)?parseQuestions(JSON.stringify(list)):parseQuestions(String(list||""));
    if(parsed.length){parsed.forEach(function(q,i){q.id="custom-api-"+Date.now()+"-"+i;bank.unshift(q)});
      saveAll();renderStats();return parsed.length}
    return 0},
  getBank:function(){return bank.slice()},
  getProgress:function(){return progress}
};
window.addEventListener("message",function(e){
  var d=e.data;if(!d||typeof d!=="object")return;
  if(d.type==="BARQ_SET_QUESTIONS")window.BARQ_GAMES.setQuestions(d.questions);
  if(d.type==="BARQ_START_GAME")window.BARQ_GAMES.start(d.game);
});

/* ============ init ============ */
$("heroArt").innerHTML=heroSVG();
$("aqsaArt").innerHTML=sceneSVG("aqsa","#f7d9a0","#fbeed6","قبة الصخرة وساحات المسجد الأقصى");
fillWizard();applySettings();applyTeacherSettings();renderFilters();renderCards();renderChapters();renderStats();renderBadges();makePrompt();
(function(){
  var params=new URLSearchParams(location.search);
  if(params.get("embed")==="1")document.body.classList.add("embed");
  var gid=params.get("game");
  if(gid){var g=gameById(gid),c=chapterById(gid);
    if(gid==="aqsa-journey")c=CHAPTERS[0];
    if(g||c)setTimeout(function(){openStory(g,c)},350);}
})();