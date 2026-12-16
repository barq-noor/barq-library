"use strict";
/* ============ icons (original inline SVG) ============ */
function ic(paths){return '<svg viewBox="0 0 64 64" fill="none" stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';}
var ICONS={
ship:ic('<path d="M10 44h44l-6 10H18z" fill="#8a5a2b" stroke="#5b3a17"/><path d="M32 44V12"/><path d="M32 14l16 12H32z" fill="#f6d67c"/><path d="M32 20L19 31h13z" fill="#fff3d6"/><path d="M6 58c5-4 10-4 15 0s10 4 15 0 10-4 15 0 6 3 8 1" stroke="#7dd3fc"/>'),
map:ic('<path d="M10 14l14-5 16 5 14-5v36l-14 5-16-5-14 5z" fill="#e8d5a3" stroke="#a87b12"/><path d="M24 9v36M40 14v36" stroke="#a87b12"/><path d="M16 40c6-8 10-2 14-9" stroke="#b45309" stroke-dasharray="3 4"/><path d="M42 22l8 8M50 22l-8 8" stroke="#dc2626" stroke-width="4"/>'),
ghost:ic('<path d="M18 54V30a14 14 0 0 1 28 0v24l-7-6-7 6-7-6z" fill="#e0e7ff" stroke="#818cf8"/><circle cx="26" cy="30" r="2.6" fill="#312e81" stroke="none"/><circle cx="38" cy="30" r="2.6" fill="#312e81" stroke="none"/><path d="M27 40c3-3 7-3 10 0" stroke="#312e81"/><path d="M12 16l3 3M52 12l-3 3M32 6v5" stroke="#f6d67c"/>'),
city:ic('<circle cx="32" cy="18" r="8" fill="#f6d67c" stroke="#d99a16"/><path d="M14 56V36h8v20M26 56V28h12v28M42 56V38h8v18" fill="#e3b94e" stroke="#a87b12"/><path d="M8 56h48" stroke="#a87b12"/><path d="M30 36h4M30 44h4" stroke="#7c5a08"/>'),
pyramid:ic('<path d="M32 10L56 52H8z" fill="#e8c877" stroke="#a87b12"/><path d="M32 10L40 52H24z" fill="#d9b45c" stroke="#a87b12"/><path d="M28 52v-9a4 4 0 0 1 8 0v9" fill="#5b3a17" stroke="#5b3a17"/><circle cx="50" cy="14" r="5" fill="#f6d67c" stroke="#d99a16"/>'),
atlantis:ic('<path d="M32 8v34M22 12v10a10 10 0 0 0 20 0V12" stroke="#7dd3fc"/><path d="M22 12l-3-6M42 12l3-6M32 8V4" stroke="#7dd3fc"/><path d="M24 50h16l-8 8z" fill="#2dd4bf" stroke="#0f766e"/><path d="M8 30c4-3 8-3 12 0M44 36c4-3 8-3 12 0" stroke="#38bdf8"/>'),
castle:ic('<path d="M16 56V24h8v-6h6v6h4v-6h6v6h8v32z" fill="#c7d2fe" stroke="#6366f1"/><path d="M28 56V44a4 4 0 0 1 8 0v12" fill="#312e81" stroke="#312e81"/><path d="M32 18V8l10 3-10 3" fill="#fb7185" stroke="#e11d48"/><path d="M10 56h44" stroke="#6366f1"/>'),
lamp:ic('<path d="M10 42c10-8 26-9 38-2l8-6-2 10c-12 8-32 8-44-2z" fill="#e3b94e" stroke="#a87b12"/><path d="M26 34a6 6 0 0 1 12 0" stroke="#a87b12"/><circle cx="32" cy="24" r="3" fill="#f6d67c" stroke="#a87b12"/><path d="M20 52h24M14 14l2 4M50 12l-2 4M32 6v5" stroke="#f6d67c"/>'),
compass:ic('<circle cx="32" cy="32" r="24" fill="#123a6b" stroke="#e3b94e"/><path d="M32 14l5 18-5 18-5-18z" fill="#fb7185" stroke="#e11d48"/><path d="M14 32h36" stroke="#7dd3fc" stroke-dasharray="2 5"/><circle cx="32" cy="32" r="3.5" fill="#f6d67c" stroke="none"/>'),
kraken:ic('<path d="M18 30a14 14 0 0 1 28 0c0 6-3 8-6 8s-4-3-8-3-5 3-8 3-6-2-6-8z" fill="#a78bfa" stroke="#7c3aed"/><circle cx="26" cy="28" r="2.6" fill="#2e1065" stroke="none"/><circle cx="38" cy="28" r="2.6" fill="#2e1065" stroke="none"/><path d="M18 44c-4 6 2 10 6 6M32 46c0 7 8 8 10 2M46 44c4 6-2 10-6 6" stroke="#7c3aed"/><path d="M6 58c5-4 10-4 15 0s10 4 15 0 10-4 15 0" stroke="#38bdf8"/>'),
cave:ic('<path d="M8 56V34a24 24 0 0 1 48 0v22" fill="#78716c" stroke="#44403c"/><path d="M22 56V38a10 10 0 0 1 20 0v18z" fill="#1c1917" stroke="#1c1917"/><circle cx="32" cy="46" r="3" fill="#f6d67c" stroke="none"/><path d="M14 24l4 6M50 24l-4 6M32 12v7" stroke="#d6d3d1"/>'),
phoenix:ic('<path d="M32 54c-8-6-10-16-4-24 2 4 4 6 7 7-1-8 2-16 9-22 0 8 2 13 6 17 6 7 4 17-4 22-4 3-10 3-14 0z" fill="#fb923c" stroke="#ea580c"/><path d="M32 50c-4-4-4-10 0-15 4 5 4 11 0 15z" fill="#f6d67c" stroke="#d99a16"/><path d="M12 20c5 1 8 4 10 8M52 14c-4 2-6 5-7 9" stroke="#fbbf24"/>')
};
/* ============ games ============ */
var GAMES=[
{id:"sindbad",name:"سندباد والبحار السبعة",cat:"sea",mode:"steer",icon:"ship",grad:"linear-gradient(135deg,#0c4a6e,#0e7490)",
 mech:"إبحار وتوجيه السفينة",goal:5,unit:"نجمة بحرية",
 desc:"قُد سفينتك بين الصخور والأمواج واجمع نجوم البحر في رحلة عبر البحار السبعة.",
 hint:"حرّك السفينة بالأسهم أو اللمس أو الفأرة، واجمع النجوم وتجنّب الصخور.",
 story:["في ميناءٍ بعيد، رفع سندباد شراعه من جديد، وخريطته القديمة تشير إلى كنزٍ وراء البحار السبعة.",
 "لكن الصخور الحادة تختبئ تحت الأمواج، ولا يرشد السفينة إلا نجوم البحر المضيئة.",
 "اجمع النجوم، وتفادَ الصخور، واعبر كل بوابة بسؤالٍ يفتح لك الطريق."]},
{id:"treasure-island",name:"جزيرة الكنز وخريطة القراصنة",cat:"treasure",mode:"dig",icon:"map",grad:"linear-gradient(135deg,#713f12,#b45309)",
 mech:"حفر وبحث في الرمال",goal:4,unit:"صندوق كنز",
 desc:"علامة X على الخريطة… احفر في الرمال بحكمة، فبعض الحفر تخفي سرطانات غاضبة!",
 hint:"انقر أكوام الرمال للحفر. اعثر على صناديق الكنز وتجنّب السرطانات.",
 story:["وجدتَ خريطة قرصانٍ عتيقة، وعلامة حمراء ترتجف فوق جزيرةٍ لا تظهر إلا عند الفجر.",
 "رمال الجزيرة مليئة بالأكوام، وبعضها يخفي ذهبًا… وبعضها يخفي سرطانات لا تحب الضيوف.",
 "احفر بذكاء، واجمع الصناديق، واجب عن أسئلة البوابات لتقترب من الكنز الكبير."]},
{id:"ghost-ship",name:"سفينة الأشباح",cat:"sea",mode:"lantern",icon:"ghost",grad:"linear-gradient(135deg,#1e1b4b,#4c1d95)",
 mech:"بحث بالفانوس في الظلام",goal:5,unit:"جوهرة مضيئة",
 desc:"سفينة صامتة في الضباب… حرّك فانوسك في الظلام واعثر على الجواهر المضيئة.",
 hint:"حرّك الفانوس بالفأرة أو اللمس، والمس الجواهر المضيئة لالتقاطها.",
 story:["في ليلةٍ بلا قمر، ظهرت سفينة صامتة تطفو فوق الضباب، أشرعتها ممزقة ومصباحها وحيد.",
 "يقال إن جواهر مضيئة متناثرة على سطحها، لا تراها إلا عينٌ تحمل فانوسًا شجاعًا.",
 "حرّك فانوسك ببطء، واجمع الجواهر، ولا تدع الأشباح تشتت انتباهك عن الأسئلة."]},
{id:"golden-city",name:"مدينة الذهب المفقودة",cat:"treasure",mode:"runner",icon:"city",grad:"linear-gradient(135deg,#854d0e,#ca8a04)",
 mech:"ركض وقفز فوق الفخاخ",goal:5,unit:"عملة ذهبية",
 desc:"اركض في شوارع مدينة من ذهب، اقفز فوق الفخاخ واجمع العملات اللامعة.",
 hint:"اضغط مسافة أو انقر أو زر القفز للقفز فوق الفخاخ وجمع العملات.",
 story:["خلف الجبال الرملية، لمعت قباب مدينةٍ كاملة من الذهب تحت شمس الظهيرة.",
 "لكن شوارعها مليئة بفخاخ قديمة تحرس كنوزها منذ مئات السنين.",
 "اركض واقفز واجمع العملات، وكل بوابة سؤالٍ تقرّبك من قلب المدينة."]},
{id:"pharaoh-tomb",name:"مقبرة الفراعنة والألغاز",cat:"treasure",mode:"doors",icon:"pyramid",grad:"linear-gradient(135deg,#78350f,#92400e)",
 mech:"ألغاز أبواب وذاكرة",goal:2,unit:"باب مفتوح",
 desc:"أبواب حجرية تحمل رموزًا قديمة… راقب ترتيب إضاءتها ثم كرّره لتفتح المقبرة.",
 hint:"راقب ترتيب إضاءة الأبواب، ثم انقرها بنفس الترتيب.",
 story:["تحت هرمٍ عظيم، وجد علماء الآثار بابًا لم يُفتح منذ ثلاثة آلاف عام.",
 "على الأبواب رموز مضيئة تتوهج بترتيبٍ سري، ومن يخطئ يعود إلى البداية.",
 "ركّز جيدًا، وكرّر الترتيب، واجب عن الأسئلة لتكشف سر الفراعنة."]},
{id:"atlantis",name:"أطلانتس الغارقة",cat:"legend",mode:"swim",icon:"atlantis",grad:"linear-gradient(135deg,#164e63,#155e75)",
 mech:"غوص وسباحة بين الشعاب",goal:5,unit:"لؤلؤة",
 desc:"اغُص إلى مدينة تحت الماء، اجمع اللآلئ وتفادَ قناديل البحر اللاسعة.",
 hint:"اضغط مطولًا أو انقر للصعود، واترك لتنزل. اجمع اللآلئ وتجنّب القناديل.",
 story:["في أعماق المحيط، ترقد مدينة أطلانتس الأسطورية بين الشعاب المرجانية.",
 "لآلئها المضيئة متناثرة في التيارات، وقناديل البحر تحرس ممراتها.",
 "اسبح بخفة، واجمع اللآلئ، واعبر بوابات الأسئلة إلى قصر البحر."]},
{id:"castle-dragon",name:"فرسان القلعة والتنين",cat:"legend",mode:"cannon",icon:"castle",grad:"linear-gradient(135deg,#312e81,#6d28d9)",
 mech:"رماية مدافع القلعة",goal:4,unit:"إصابة",
 desc:"تنين يحوّم فوق القلعة… صوّب مدفعك وأصبه قبل أن ينفث ناره على الأبراج.",
 hint:"انقر مكان التنين لإطلاق قذيفة المدفع نحوه. راقب حركته وصوّب أمامه قليلًا.",
 story:["عند الغروب، ظهر تنين ضخم يحوّم فوق أبراج القلعة، وعيناه تلمعان كالجمر.",
 "الفرسان يعتمدون عليك وعلى مدفع القلعة القديم لحماية المدينة.",
 "صوّب بدقة، وأصب التنين، واجب عن الأسئلة لتشحن مدفعك بقوى خاصة."]},
{id:"magic-lamp",name:"مصباح الأمنيات",cat:"legend",mode:"rub",icon:"lamp",grad:"linear-gradient(135deg,#701a3d,#9d174d)",
 mech:"فرك المصباح وجمع الأمنيات",goal:3,unit:"أمنية",
 desc:"افرك المصباح السحري ذهابًا وإيابًا حتى يتوهج، واجمع نجوم الأمنيات المتساقطة.",
 hint:"اسحب فوق المصباح ذهابًا وإيابًا لفركه، ثم المس النجوم المتساقطة لجمعها.",
 story:["في سوقٍ قديم، اشتريتَ مصباحًا نحاسيًا يلمع كأنه يخفي سرًا.",
 "يقال إن من يفركه بصدقٍ تتناثر حوله نجوم الأمنيات الذهبية.",
 "افرك المصباح، واجمع النجوم، واجب عن الأسئلة لتتحقق أمنية المعرفة."]},
{id:"compass",name:"بوصلة الكنز والجزر",cat:"sea",mode:"compass",icon:"compass",grad:"linear-gradient(135deg,#134e4a,#0f766e)",
 mech:"توجيه بوصلة نحو الجزر",goal:4,unit:"جزيرة",
 desc:"بوصلة سحرية تشير إلى جزر الكنز… وجّه إبرتها نحو الهدف وثبّتها حتى تصل.",
 hint:"أدر الإبرة بالأسهم أو السحب نحو الجزيرة المضيئة، وثبّتها لحظة لتصل.",
 story:["بوصلة جدّك البحّار لا تشير إلى الشمال… بل إلى أقرب كنز!",
 "كل جزيرة تظهر في اتجاهٍ جديد، والإبرة ترتجف شوقًا للوصول.",
 "وجّه الإبرة بدقة، وثبّتها على الهدف، واجب عن الأسئلة بين جزيرة وأخرى."]},
{id:"sea-monster",name:"وحش البحر العملاق",cat:"sea",mode:"shoot",icon:"kraken",grad:"linear-gradient(135deg,#3b0764,#7e22ce)",
 mech:"رماية مدافع السفينة",goal:6,unit:"مجسّ مصاب",
 desc:"مجسّات عملاقة تحيط بسفينتك… أطلق مدافعك عليها قبل أن تسحب السفينة!",
 hint:"انقر المجسّات حين تظهر فوق الماء لإصابتها قبل أن تختفي.",
 story:["في عرض المحيط، اهتزت السفينة فجأة… مجسّات عملاقة تصعد من الأعماق!",
 "وحش البحر الأسطوري يريد سحب سفينتك، ومدافعك جاهزة على الجانبين.",
 "أصب المجسّات بسرعة، واجب عن الأسئلة لتشحن مدافعك من جديد."]},
{id:"ali-baba-cave",name:"كهف علي بابا والألغاز",cat:"legend",mode:"dodge",icon:"cave",grad:"linear-gradient(135deg,#292524,#57534e)",
 mech:"هروب من فخاخ الكهف",goal:5,unit:"جوهرة",
 desc:"داخل الكهف السري تتساقط الصخور والجواهر معًا… تحرّك بسرعة واجمع الكنز.",
 hint:"تحرّك يمينًا ويسارًا بالأسهم أو اللمس، واجمع الجواهر وتفادَ الصخور.",
 story:["بكلمة سرٍّ قديمة انفتح باب الكهف، ولمع الكنز في أعماقه المظلمة.",
 "لكن الكهف يحمي كنزه: صخور تتساقط من السقف كلما اقتربتَ من الجواهر.",
 "تحرّك بخفة، واجمع الجواهر، واجب عن الألغاز لتخرج سالمًا غانمًا."]},
{id:"phoenix",name:"أسطورة العنقاء والجبال",cat:"legend",mode:"flap",icon:"phoenix",grad:"linear-gradient(135deg,#7c2d12,#c2410c)",
 mech:"تحليق عبر الحلقات",goal:5,unit:"حلقة نارية",
 desc:"حلّق بطائر العنقاء فوق قمم الجبال واعبر الحلقات النارية دون أن تصطدم.",
 hint:"انقر أو اضغط مسافة لرفرفة الجناحين، واعبر منتصف الحلقات النارية.",
 story:["كل ألف عام، يولد طائر العنقاء من رماده ويحلّق فوق أعلى جبال العالم.",
 "حلقات نارية سحرية تطفو بين القمم، ومن يعبرها ينال ريشة الحكمة.",
 "ارفرف بتوازن، واعبر الحلقات، واجب عن الأسئلة لتشتعل قوتك من جديد."]}
];
/* ============ question bank: [level, subject, q, options, answer, explanation, hint] ============ */
var BANK=[
[1,"لغة عربية","ما جمع كلمة «كتاب»؟",["كتابات","كُتُب","كاتبون","مكتبات"],1,"جمع كتاب هو كُتُب، وهو جمع تكسير.","فكّر في جمع التكسير على وزن فُعُل."],
[1,"لغة عربية","أيّ كلمة هي فعل؟",["المدرسة","يكتب","جميل","في"],1,"«يكتب» فعل مضارع يدل على حدث.","الفعل يدل على حدث مرتبط بزمن."],
[1,"لغة عربية","ما ضد كلمة «سريع»؟",["قوي","بطيء","طويل","قريب"],1,"ضد سريع هو بطيء.","ابحث عن عكس المعنى."],
[1,"جغرافيا","ما أكبر محيطات العالم؟",["الأطلسي","الهندي","الهادئ","المتجمد الشمالي"],2,"المحيط الهادئ هو الأكبر مساحة على الأرض.","اسمه يوحي بالهدوء."],
[1,"جغرافيا","في أي قارة تقع مصر؟",["آسيا","أفريقيا","أوروبا","أمريكا الجنوبية"],1,"مصر تقع في شمال شرق قارة أفريقيا.","قارة النيل والصحراء الكبرى."],
[1,"تاريخ","من بنى الأهرامات في الجيزة؟",["الرومان","الفراعنة المصريون","الإغريق","الفينيقيون"],1,"بنى المصريون القدماء (الفراعنة) أهرامات الجيزة مقابر لملوكهم.","أصحاب حضارة النيل القديمة."],
[1,"جغرافيا","ما عاصمة سلطنة عُمان؟",["صلالة","نزوى","مسقط","صحار"],2,"مسقط هي عاصمة سلطنة عُمان.","مدينة ساحلية على بحر عُمان."],
[1,"لغة عربية","ما مرادف كلمة «سعيد»؟",["حزين","مسرور","متعب","غاضب"],1,"مرادف سعيد هو مسرور.","كلمة تعني الفرح."],
[1,"تاريخ","أين وُلد النبي محمد ﷺ؟",["المدينة المنورة","مكة المكرمة","الطائف","القدس"],1,"وُلد النبي ﷺ في مكة المكرمة عام الفيل.","فيها الكعبة المشرفة."],
[1,"جغرافيا","ما أطول أنهار العالم؟",["الأمازون","النيل","الفرات","الدانوب"],1,"نهر النيل هو الأطول، نحو 6650 كم.","يجري في مصر والسودان."],
[1,"لغة عربية","أكمل: ذهبَ الطالبُ إلى…",["المدرسةِ","المدرسةَ","المدرسةُ","مدرسةٍ"],0,"بعد حرف الجر «إلى» يأتي الاسم مجرورًا: المدرسةِ.","حروف الجر تجرّ ما بعدها."],
[1,"جغرافيا","ما أكبر صحاري العالم الحارة؟",["الربع الخالي","الصحراء الكبرى","صحراء غوبي","صحراء كالاهاري"],1,"الصحراء الكبرى في شمال أفريقيا هي الأكبر حارة.","تمتد عبر شمال أفريقيا."],
[2,"لغة عربية","ما إعراب «العلمُ» في: العلمُ نورٌ؟",["خبر","مبتدأ مرفوع","فاعل","مفعول به"],1,"العلمُ مبتدأ مرفوع بالضمة، ونورٌ خبره.","الجملة تبدأ باسم."],
[2,"لغة عربية","أيّ جملة فيها فاعل؟",["كُتب الدرسُ","كتبَ الطالبُ الدرسَ","الدرسُ مكتوبٌ","في الحقيبةِ كتابٌ"],1,"الطالبُ فاعل لأنه من قام بالكتابة.","اسأل: من الذي فعل؟"],
[2,"تاريخ","في أي عام كانت الهجرة النبوية إلى المدينة؟",["610م","622م","632م","570م"],1,"كانت الهجرة سنة 622م وبداية التقويم الهجري.","بداية السنة الهجرية الأولى."],
[2,"جغرافيا","أيّ بحر يفصل بين أفريقيا وأوروبا؟",["البحر الأحمر","البحر المتوسط","بحر العرب","بحر قزوين"],1,"البحر الأبيض المتوسط يفصل القارتين.","تطل عليه مصر وتركيا وإيطاليا."],
[2,"تاريخ","من قائد المسلمين في معركة عين جالوت؟",["صلاح الدين","الظاهر بيبرس","خالد بن الوليد","طارق بن زياد"],1,"قاد الظاهر بيبرس وقطز المسلمين ضد المغول سنة 1260م.","مملوكي هزم المغول."],
[2,"جغرافيا","ما أعلى قمة جبلية في العالم؟",["كليمنجارو","إفرست","الألب","أطلس"],1,"قمة إفرست في الهملايا هي الأعلى، نحو 8849م.","في سلسلة الهملايا."],
[2,"لغة عربية","ما نوع «ما» في: ما أجملَ السماءَ!؟",["نافية","تعجبية","استفهامية","موصولة"],1,"هي ما التعجبية في أسلوب التعجب.","الجملة تعبّر عن الاندهاش."],
[2,"تاريخ","أين تقع مدينة البتراء الأثرية؟",["سوريا","الأردن","العراق","لبنان"],1,"البتراء مدينة الأنباط في جنوب الأردن.","مدينة منحوتة في الصخر الوردي."],
[2,"جغرافيا","ما المضيق الذي يربط البحر الأحمر بخليج عدن؟",["هرمز","باب المندب","جبل طارق","البوسفور"],1,"مضيق باب المندب بين اليمن وجيبوتي.","اسمه يعني باب الدموع."],
[2,"لغة عربية","جمع «مدرسة» جمع مؤنث سالم هو:",["مدارس","مدرسات","مدرسون","مداريس"],1,"جمع المؤنث السالم ينتهي بألف وتاء: مدرسات.","أضف «ات» إلى المفرد."],
[2,"تاريخ","من أول من طار وحاول الطيران في الأندلس؟",["ابن خلدون","عباس بن فرناس","الخوارزمي","ابن سينا"],1,"عباس بن فرناس حاول الطيران في قرطبة بالقرن التاسع.","عالم أندلسي متعدد المواهب."],
[2,"جغرافيا","أيّ دولة يمر بها خط الاستواء؟",["مصر","كينيا","تركيا","المغرب"],1,"يمر خط الاستواء بكينيا في شرق أفريقيا.","دولة أفريقية على المحيط الهندي."],
[3,"لغة عربية","ما وزن كلمة «استخرج»؟",["افتعل","استفعل","انفعل","تفعّل"],1,"استخرج على وزن استفعل، من الفعل خرج.","عدّ الحروف الزائدة في أولها."],
[3,"لغة عربية","في قولنا «إنَّ العلمَ نافعٌ» اسم إنَّ هو:",["نافعٌ","العلمَ","إنَّ","محذوف"],1,"العلمَ اسم إنَّ منصوب، ونافعٌ خبرها مرفوع.","إنَّ تنصب الاسم وترفع الخبر."],
[3,"تاريخ","متى سقطت بغداد بيد المغول؟",["1258م","1099م","1492م","1517م"],0,"سقطت بغداد سنة 1258م على يد هولاكو.","في القرن الثالث عشر الميلادي."],
[3,"جغرافيا","ما أكبر جزيرة في العالم؟",["مدغشقر","غرينلاند","بورنيو","سومطرة"],1,"غرينلاند هي أكبر جزيرة، تتبع الدنمارك.","جزيرة جليدية شمال الأطلسي."],
[3,"تاريخ","من مؤسس الدولة الأموية؟",["عمر بن الخطاب","معاوية بن أبي سفيان","هارون الرشيد","عبد الملك بن مروان"],1,"أسس معاوية بن أبي سفيان الدولة الأموية سنة 661م.","اتخذ دمشق عاصمة."],
[3,"جغرافيا","أيّ نهر يجري في العراق مع الفرات؟",["النيل","دجلة","العاصي","الليطاني"],1,"نهرا دجلة والفرات يشكلان بلاد الرافدين.","تمر بغداد على ضفافه."],
[3,"لغة عربية","ما المحسّن البديعي في: «العلم في الصِّغَر كالنقش على الحجر»؟",["طباق","تشبيه","جناس","سجع"],1,"شبّه العلم في الصغر بالنقش على الحجر، فهو تشبيه.","فيه أداة تشبيه هي الكاف."],
[3,"تاريخ","أين وقّعت أول معاهدة سلام مكتوبة معروفة؟",["بين مصر والحيثيين","بين روما وفارس","بين اليونان ومصر","بين بابل وآشور"],0,"معاهدة قادش بين رمسيس الثاني والحيثيين نحو 1259 ق.م.","بعد معركة قادش الشهيرة."],
[3,"جغرافيا","ما عاصمة أستراليا؟",["سيدني","كانبرا","ملبورن","بيرث"],1,"كانبرا هي العاصمة، لا سيدني أكبر مدنها.","مدينة مخططة داخلية."],
[3,"لغة عربية","«لن ينجحَ الكسولُ» علامة نصب «ينجحَ» هي:",["الفتحة","حذف النون","السكون","الكسرة"],0,"ينجحَ فعل مضارع منصوب بلن وعلامته الفتحة.","فعل صحيح الآخر."],
[3,"تاريخ","من الرحالة الذي جاب العالم وكتب «تحفة النظار»؟",["المسعودي","ابن بطوطة","الإدريسي","ابن جبير"],1,"ابن بطوطة رحالة مغربي زار بلدانًا كثيرة في القرن 14.","من طنجة إلى الصين."],
[3,"جغرافيا","أيّ محيط يقع بين أمريكا وآسيا؟",["الأطلسي","الهادئ","الهندي","المتجمد"],1,"المحيط الهادئ يفصل الأمريكتين عن آسيا وأوقيانوسيا.","الأكبر والأعمق."]
];

/* ============ storage & state ============ */
var LS_KEY="barq-legends-v1";
var store={custom:[],results:[],settings:{sound:true,secondChance:true,qTime:30},progress:{},badges:[]};
try{var raw=localStorage.getItem(LS_KEY);if(raw){var p=JSON.parse(raw);for(var k in p)store[k]=p[k];}}catch(e){}
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(store));}catch(e){}}
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var toastT=null;
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show");},2600);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;}
function post(type,data){try{window.parent.postMessage(Object.assign({source:"barq-legends",type:type},data||{}),"*");}catch(e){}}

/* sound */
var AC=null;
function beep(f,d,type){if(!store.settings.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
 var o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;
 g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.15));
 o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(d||.15));}catch(e){}}
function sndGood(){beep(660,.12);setTimeout(function(){beep(880,.16);},110);}
function sndBad(){beep(180,.25,"sawtooth");}
function sndCoin(){beep(1180,.09,"triangle");}

/* ============ home ============ */
var mode="solo",filter="all",pendingGame=null;
function gameById(id){for(var i=0;i<GAMES.length;i++)if(GAMES[i].id===id)return GAMES[i];return null;}
function renderGrid(){
 var g=$("grid");g.innerHTML="";
 GAMES.filter(function(x){return filter==="all"||x.cat===filter;}).forEach(function(x){
  var prog=store.progress[x.id];
  var card=document.createElement("article");card.className="card";
  card.innerHTML='<div class="art" style="background:'+x.grad+'"><span class="tag">'+esc(x.mech)+'</span>'+ICONS[x.icon]+
   (prog?'<span class="lvl">أفضل نتيجة: '+prog+'</span>':'')+'</div>'+
   '<div class="body"><h3>'+esc(x.name)+'</h3><p>'+esc(x.desc)+'</p>'+
   '<div class="acts"><button class="btn" data-play="'+x.id+'">العب المغامرة</button>'+
   '<button class="btn ghost" data-free="'+x.id+'">لعب حر</button></div></div>';
  g.appendChild(card);
 });
 g.querySelectorAll("[data-play]").forEach(function(b){b.onclick=function(){openSetup(b.dataset.play,false);};});
 g.querySelectorAll("[data-free]").forEach(function(b){b.onclick=function(){startGame(b.dataset.free,{free:true});};});
}
function dailyChallenge(){
 var d=new Date(),seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();
 var g=GAMES[seed%GAMES.length];
 $("dailyBox").innerHTML="تحدي اليوم: أكمل جولة <b>"+esc(g.name)+"</b> واجب عن بواباتها الست لتحصل على شارة «بطل اليوم». "+
  '<button class="btn" style="padding:6px 16px;min-height:36px" id="dailyBtn">العب التحدي</button>';
 $("dailyBtn").onclick=function(){openSetup(g.id,false);};
}
$("modeSeg").querySelectorAll("button").forEach(function(b){b.onclick=function(){
 mode=b.dataset.mode;$("modeSeg").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});
 toast(mode==="team"?"الوضع الجماعي: فريقان يتناوبان على البوابات":mode==="free"?"اللعب الحر: بلا أسئلة وبلا ضغط":"الوضع الفردي: باسمك وبطاقتك وشهادتك");
};});
$("filterChips").querySelectorAll("button").forEach(function(b){b.onclick=function(){
 filter=b.dataset.f;$("filterChips").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});renderGrid();};});
$("soundBtn").onclick=function(){store.settings.sound=!store.settings.sound;save();syncSound();};
function syncSound(){$("soundBtn").textContent="الصوت: "+(store.settings.sound?"يعمل":"صامت");}
document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){$(b.dataset.close).classList.remove("open");};});

/* ============ setup & story ============ */
function openSetup(id,free){
 pendingGame=gameById(id);
 if(free||mode==="free"){startGame(id,{free:true});return;}
 $("setupTitle").textContent=pendingGame.name;
 $("setupSub").textContent=pendingGame.desc;
 $("soloFields").style.display=mode==="team"?"none":"block";
 $("teamFields").style.display=mode==="team"?"block":"none";
 $("setupOv").classList.add("open");
}
$("startBtn").onclick=function(){
 var opts={free:false,level:$("levelSel").value};
 if(mode==="team"){opts.teams=[$("team1").value.trim()||"الفريق الأول",$("team2").value.trim()||"الفريق الثاني"];}
 else{opts.name=$("studentName").value.trim()||"بطل برق";}
 $("setupOv").classList.remove("open");
 showStory(pendingGame,function(){startGame(pendingGame.id,opts);});
};
var storyIdx=0,storyDone=null,storyGame=null;
function showStory(g,done){
 storyGame=g;storyDone=done;storyIdx=0;
 $("storyArt").style.background=g.grad;
 $("storyIcon").innerHTML=ICONS[g.icon];
 $("storyTitle").textContent=g.name;
 renderStory();$("storyOv").classList.add("open");
}
function renderStory(){
 $("storyText").textContent=storyGame.story[storyIdx];
 $("storyDots").innerHTML=storyGame.story.map(function(_,i){return '<i class="'+(i===storyIdx?"on":"")+'"></i>';}).join("");
 $("storyNext").textContent=storyIdx>=storyGame.story.length-1?"ابدأ اللعب":"التالي";
}
$("storyNext").onclick=function(){beep(520,.08);
 if(storyIdx>=storyGame.story.length-1){endStory();}else{storyIdx++;renderStory();}};
$("storySkip").onclick=endStory;
function endStory(){$("storyOv").classList.remove("open");try{speechSynthesis.cancel();}catch(e){}
 if(storyDone){var f=storyDone;storyDone=null;f();}}
$("storyVoice").onclick=function(){try{
 speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(storyGame.story.join(" "));
 u.lang="ar-SA";u.rate=.95;speechSynthesis.speak(u);}catch(e){toast("التعليق الصوتي غير متاح في هذا المتصفح");}};

/* ============ game engine ============ */
var cv=$("cv"),ctx=cv.getContext("2d"),W=960,H=540;
var S=null; /* session */
var keys={},pointer={x:W/2,y:H/2,down:false};
function startGame(id,opts){
 opts=opts||{};var g=gameById(id);if(!g)return;
 var pool=buildPool(opts.level||"mix");
 S={game:g,free:!!opts.free,teams:opts.teams||null,name:opts.name||"بطل برق",
   score:0,teamScore:[0,0],turn:0,gate:0,gates:6,correct:0,wrong:0,streak:0,bestStreak:0,
   coins:0,level:1,pool:pool,paused:false,over:false,startAt:Date.now(),shield:false,double:false,
   seg:0,segGoal:g.goal,entities:[],t:0,spawn:0,msg:"",msgT:0,surprise:0};
 resetSegment();
 $("homeScreen").style.display="none";$("gameScreen").style.display="block";
 window.scrollTo(0,0);buildPad();renderHud();
 $("hintLine").textContent=g.hint+(S.free?" — لعب حر: اجمع وتقدّم في المستويات بلا أسئلة.":"");
 post("barq:game-start",{game:id,free:S.free});
 if(!S.raf)S.raf=requestAnimationFrame(loop);
}
function buildPool(level){
 var _sess=(window.__BARQ_SESSION_Q||[]).map(function(q){return{level:q.level||2,subject:q.subject||"درس المعلم",q:q.q,opts:q.opts,ans:q.ans,exp:q.exp||"",hint:q.hint||"فكّر بهدوء وراجع الدرس."};});
  var _useSess=_sess.length>=6;
  var all=(_useSess?_sess:_sess.concat(BANK.map(function(q){return{level:q[0],subject:q[1],q:q[2],opts:q[3],ans:q[4],exp:q[5],hint:q[6]};}))
   .concat(store.custom.map(function(q){return{level:q.level||2,subject:q.subject||"درس المعلم",q:q.q,opts:q.opts,ans:q.ans,exp:q.exp||"",hint:q.hint||"فكّر بهدوء وراجع الدرس."};})));
  var custom=(!_useSess&&store.custom.length)?all.slice(BANK.length):[];
 var pick=[];
 if(level==="mix"){pick=shuffle(all.filter(function(q){return q.level===1;})).slice(0,2)
   .concat(shuffle(all.filter(function(q){return q.level===2;})).slice(0,2))
   .concat(shuffle(all.filter(function(q){return q.level===3;})).slice(0,2));}
 else{pick=shuffle(all.filter(function(q){return q.level===+level;})).slice(0,6);}
 if(custom.length&&pick.length>=2){pick[0]=shuffle(custom)[0];if(custom.length>1)pick[3]=shuffle(custom)[0];}
 while(pick.length<6)pick.push(shuffle(all)[0]);
 return pick.slice(0,6);
}
function resetSegment(){
 S.seg=0;S.entities=[];S.spawn=0;S.t=0;
 S.px=140;S.py=H/2;S.vy=0;S.angle=-Math.PI/2;S.target=Math.random()*Math.PI*2;S.hold=0;
 S.rub=0;S.lastX=null;S.seq=[];S.seqIdx=0;S.seqShow=0;S.balls=[];S.dragon={x:700,y:150,t:0};
 S.mounds=[];for(var i=0;i<12;i++)S.mounds.push({x:150+(i%4)*190,y:170+Math.floor(i/4)*130,dug:0,kind:Math.random()<.45?"coin":"crab"});
 if(S.game.mode==="doors")newSequence();
}
function newSequence(){S.seq=[0,1,2].sort(function(){return Math.random()-.5;});S.seqIdx=0;S.seqShow=150;}
function renderHud(){
 var h="";
 if(S.teams){h+='<span class="pill'+(S.turn===0?" turn":"")+'">'+esc(S.teams[0])+': <b>'+S.teamScore[0]+'</b></span>'+
  '<span class="pill'+(S.turn===1?" turn":"")+'">'+esc(S.teams[1])+': <b>'+S.teamScore[1]+'</b></span>';}
 else h+='<span class="pill">'+esc(S.free?"لعب حر":S.name)+' — النقاط: <b>'+S.score+'</b></span>';
 h+='<span class="pill">'+esc(S.game.name)+'</span>';
 if(!S.free)h+='<span class="pill">البوابة: <b>'+Math.min(S.gate+1,6)+' / 6</b></span>';
 h+='<span class="pill">المستوى: <b>'+S.level+'</b></span>';
 h+='<span class="pill">عملات: <b>'+S.coins+'</b></span>';
 if(S.streak>=2)h+='<span class="pill">سلسلة إجابات: <b>'+S.streak+'</b></span>';
 if(S.shield)h+='<span class="pill">درع حماية</span>';
 if(S.double)h+='<span class="pill">نقاط مضاعفة</span>';
 $("hud").innerHTML=h;
 $("progBar").style.width=Math.min(100,S.seg/S.segGoal*100)+"%";
}
function buildPad(){
 var m=S.game.mode,pad=$("pad");pad.innerHTML="";
 var defs=[];
 if(m==="steer"||m==="swim"||m==="flap")defs=[["▲","up"],["▼","down"]];
 else if(m==="dodge"||m==="compass")defs=[["◀","left"],["▶","right"]];
 else if(m==="runner")defs=[["⤒ قفز","jump"]];
 else defs=[];
 defs.forEach(function(d){var b=document.createElement("button");b.textContent=d[0];b.setAttribute("aria-label",d[0]);
  var on=function(e){e.preventDefault();keys[d[1]]=true;if(d[1]==="jump")doJump();};
  var off=function(){keys[d[1]]=false;};
  b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);
  b.addEventListener("pointerleave",off);b.addEventListener("pointercancel",off);
  pad.appendChild(b);});
}
function doJump(){if(S&&S.game.mode==="runner"&&S.py>=H-150){S.vy=-17;beep(500,.08);}}
document.addEventListener("keydown",function(e){
 if(!S||S.over)return;
 var map={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"};
 if(map[e.key]){keys[map[e.key]]=true;e.preventDefault();}
 if(e.key===" "){keys.jump=true;doJump();e.preventDefault();}
});
document.addEventListener("keyup",function(e){
 var map={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"};
 if(map[e.key])keys[map[e.key]]=false;if(e.key===" ")keys.jump=false;
});
function cvPos(e){var r=cv.getBoundingClientRect();
 return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
cv.addEventListener("pointerdown",function(e){if(!S)return;var p=cvPos(e);pointer.x=p.x;pointer.y=p.y;pointer.down=true;
 if(S.paused||S.over)return;onTap(p);});
cv.addEventListener("pointermove",function(e){if(!S)return;var p=cvPos(e);pointer.x=p.x;pointer.y=p.y;});
window.addEventListener("pointerup",function(){pointer.down=false;if(S)S.lastX=null;});
$("pauseBtn").onclick=function(){if(!S)return;S.paused=!S.paused;$("pauseBtn").textContent=S.paused?"استئناف":"إيقاف مؤقت";};
$("quitBtn").onclick=function(){if(S&&!S.free&&S.gate>0)finishGame(true);else goHome();};
function goHome(){if(S){S.over=true;}S=null;$("gameScreen").style.display="none";$("homeScreen").style.display="block";
 $("resultOv").classList.remove("open");renderGrid();window.scrollTo(0,0);}
$("homeBtn").onclick=goHome;
$("againBtn").onclick=function(){$("resultOv").classList.remove("open");if(S)openSetup(S.game.id,false);};

function gain(n,label){
 S.seg+=n;S.coins+=n;sndCoin();
 if(label)flash(label);
 renderHud();
 if(S.seg>=S.segGoal&&!S.over)segmentDone();
}
function flash(m){S.msg=m;S.msgT=110;}
function hurt(label){
 if(S.shield){S.shield=false;flash("الدرع حماك!");beep(740,.15);renderHud();return;}
 sndBad();flash(label||"أخ! انتبه");
 if(!S.free){addScore(-25);} S.stun=45;renderHud();
}
function addScore(n){
 if(S.double&&n>0){n*=2;S.double=false;}
 if(S.teams)S.teamScore[S.turn]+=n;else S.score+=n;
}
function segmentDone(){
 if(S.free){S.level++;S.segGoal=S.game.goal+Math.floor(S.level/2);
  var bonus=50*S.level;S.score+=bonus;toast("أحسنت! المستوى "+S.level+" ومكافأة "+bonus+" نقطة");
  sndGood();maybeSurprise();resetSegment();renderHud();return;}
 S.paused=true;openQuestion();
}
function maybeSurprise(){
 if(Math.random()<.45){var r=Math.random();
  if(r<.34){S.shield=true;toast("حدث مفاجئ: حصلت على درع حماية!");}
  else if(r<.67){S.double=true;toast("حدث مفاجئ: نقاطك القادمة مضاعفة!");}
  else{S.coins+=10;S.score+=100;toast("صندوق كنز مفاجئ: +100 نقطة و10 عملات!");}
  renderHud();}
}

function onTap(p){
 var m=S.game.mode;
 if(m==="runner"||m==="flap"){if(m==="flap")S.vy=-9.5;else doJump();return;}
 if(m==="dig"){
  for(var i=0;i<S.mounds.length;i++){var md=S.mounds[i];
   if(!md.dug&&Math.abs(p.x-md.x)<72&&Math.abs(p.y-md.y)<52){md.dug=1;
    if(md.kind==="coin"){gain(1,"وجدت صندوق كنز!");}else{hurt("سرطان غاضب!");}
    if(S.mounds.every(function(x){return x.dug;}))resetSegmentKeep();
    return;}}
  return;}
 if(m==="doors"){
  if(S.seqShow>0)return;
  for(var d=0;d<3;d++){var dx=230+d*250;
   if(Math.abs(p.x-dx)<85&&p.y>150&&p.y<430){
    if(d===S.seq[S.seqIdx]){S.seqIdx++;beep(600+S.seqIdx*120,.12);flash("رمز صحيح…");
     if(S.seqIdx>=3){gain(1,"فُتح الباب الحجري!");if(S.seg<S.segGoal)newSequence();}}
    else{hurt("ترتيب خاطئ! راقب من جديد");newSequence();}
    return;}}
  return;}
 if(m==="cannon"){
  if(S.reload>0)return;S.reload=40;beep(140,.2,"square");
  S.balls.push({x:150,y:430,vx:(p.x-150)/26,vy:(p.y-430)/26-6,t:0});return;}
 if(m==="shoot"){
  beep(160,.15,"square");
  for(var i2=0;i2<S.entities.length;i2++){var e=S.entities[i2];
   if(e.kind==="tent"&&Math.abs(p.x-e.x)<55&&p.y>e.y-130&&p.y<e.y+30){e.dead=true;gain(1,"إصابة مباشرة!");return;}}
  flash("أخطأت الهدف… صوّب على المجسّ");return;}
}
function resetSegmentKeep(){var seg=S.seg;resetSegment();S.seg=seg;}

/* ============ drawing helpers ============ */
function bg(c1,c2){var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function stars(n,seed){ctx.fillStyle="rgba(255,233,168,.8)";
 for(var i=0;i<n;i++){var x=(i*173+seed*37)%W,y=(i*97+seed*53)%(H*.6);
  ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill();}}
function waves(y,color,t){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,H);
 for(var x=0;x<=W;x+=24)ctx.lineTo(x,y+Math.sin(x/70+t/18)*9);
 ctx.lineTo(W,H);ctx.closePath();ctx.fill();}
function coin(x,y,r){ctx.fillStyle="#f6d67c";ctx.strokeStyle="#b8860b";ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle="#b8860b";ctx.font="bold "+r+"px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
 ctx.fillText("✦",x,y+1);}
function boat(x,y,s,ghost){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle=ghost?"#c7d2fe":"#8a5a2b";ctx.beginPath();
 ctx.moveTo(-46,14);ctx.lineTo(46,14);ctx.lineTo(32,34);ctx.lineTo(-32,34);ctx.closePath();ctx.fill();
 ctx.strokeStyle=ghost?"#818cf8":"#5b3a17";ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(0,-52);ctx.stroke();
 ctx.fillStyle=ghost?"rgba(224,231,255,.85)":"#fff3d6";ctx.beginPath();
 ctx.moveTo(2,-50);ctx.lineTo(38,-14);ctx.lineTo(2,-14);ctx.closePath();ctx.fill();
 ctx.fillStyle="#e11d48";ctx.beginPath();ctx.moveTo(0,-52);ctx.lineTo(20,-46);ctx.lineTo(0,-40);ctx.closePath();ctx.fill();
 ctx.restore();}
function rock(x,y,r){ctx.fillStyle="#475569";ctx.beginPath();
 ctx.moveTo(x-r,y+r*.7);ctx.lineTo(x-r*.4,y-r);ctx.lineTo(x+r*.5,y-r*.6);ctx.lineTo(x+r,y+r*.7);ctx.closePath();ctx.fill();
 ctx.fillStyle="#64748b";ctx.beginPath();ctx.arc(x-r*.2,y-r*.2,r*.3,0,7);ctx.fill();}
function hero(x,y,color){ctx.fillStyle=color||"#f59e0b";
 ctx.beginPath();ctx.arc(x,y-26,13,0,7);ctx.fill();
 ctx.fillStyle="#1d4ed8";ctx.fillRect(x-11,y-14,22,30);
 ctx.strokeStyle="#1e3a8a";ctx.lineWidth=7;ctx.lineCap="round";
 ctx.beginPath();ctx.moveTo(x-6,y+16);ctx.lineTo(x-12,y+36);ctx.moveTo(x+6,y+16);ctx.lineTo(x+14,y+34);ctx.stroke();}
function drawMsg(){
 if(S.msgT>0){S.msgT--;ctx.fillStyle="rgba(0,0,0,.55)";
  var w=ctx.measureText(S.msg).width;
  ctx.font="bold 30px 'Segoe UI',Tahoma,sans-serif";w=ctx.measureText(S.msg).width+48;
  ctx.beginPath();ctx.roundRect(W/2-w/2,26,w,52,16);ctx.fill();
  ctx.fillStyle="#ffe9a8";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(S.msg,W/2,53);}
 ctx.fillStyle="rgba(0,0,0,.45)";ctx.beginPath();ctx.roundRect(16,H-58,360,44,12);ctx.fill();
 ctx.fillStyle="#fff";ctx.font="bold 27px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";
 ctx.fillText("التقدم: "+Math.min(S.seg,S.segGoal)+" / "+S.segGoal+" "+S.game.unit,W-30,H-35);
 if(S.paused&&$("qOv").classList.contains("open")===false){
  ctx.fillStyle="rgba(0,0,0,.5)";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#ffe9a8";ctx.font="bold 44px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText("إيقاف مؤقت",W/2,H/2);}
}

/* ============ per-mode update/draw ============ */
function spawnEvery(n,fn){S.spawn++;if(S.spawn>=n){S.spawn=0;fn();}}
function loop(){
 requestAnimationFrame(loop);
 if(!S||S.over)return;
 if(!S.paused){S.t++;if(S.stun>0)S.stun--;if(S.reload>0)S.reload--;update();}
 draw();
}
function update(){
 var m=S.game.mode,sp=3+S.level*.35;
 if(m==="steer"){
  if(keys.up)S.py-=5;if(keys.down)S.py+=5;
  if(pointer.down)S.py+=(pointer.y-S.py)*.18;
  S.py=Math.max(80,Math.min(H-110,S.py));
  spawnEvery(55,function(){var star=Math.random()<.62;
   S.entities.push({kind:star?"star":"rock",x:W+40,y:90+Math.random()*(H-210),r:star?23:38});});
  S.entities.forEach(function(e){e.x-=sp+1.5;
   if(!e.dead&&Math.abs(e.x-170)<52&&Math.abs(e.y-S.py)<46){e.dead=true;
    if(e.kind==="star")gain(1,"نجمة بحرية!");else hurt("اصطدمت بصخرة!");}});
 }
 else if(m==="swim"){
  S.vy+=(keys.up||pointer.down)?-.55:.42;S.vy*=.94;S.py+=S.vy;
  S.py=Math.max(60,Math.min(H-70,S.py));
  spawnEvery(58,function(){var pearl=Math.random()<.65;
   S.entities.push({kind:pearl?"pearl":"jelly",x:W+40,y:70+Math.random()*(H-150),r:pearl?15:26,ph:Math.random()*7});});
  S.entities.forEach(function(e){e.x-=sp+1;e.y+=Math.sin(S.t/16+e.ph)*1.1;
   if(!e.dead&&Math.abs(e.x-180)<48&&Math.abs(e.y-S.py)<44){e.dead=true;
    if(e.kind==="pearl")gain(1,"لؤلؤة أطلانتس!");else hurt("لسعة قنديل!");}});
 }
 else if(m==="lantern"){
  S.px+=(pointer.x-S.px)*.16;S.py+=(pointer.y-S.py)*.16;
  if(!S.entities.length)for(var i=0;i<7;i++)
   S.entities.push({kind:"gem",x:90+Math.random()*(W-180),y:90+Math.random()*(H-180),r:16});
  S.entities.forEach(function(e){
   if(!e.dead&&Math.hypot(e.x-S.px,e.y-S.py)<52){e.dead=true;gain(1,"جوهرة مضيئة!");
    if(S.seg<S.segGoal)S.entities.push({kind:"gem",x:90+Math.random()*(W-180),y:90+Math.random()*(H-180),r:16});}});
 }
 else if(m==="runner"){
  S.vy+=.9;S.py+=S.vy;var ground=H-110;
  if(S.py>ground){S.py=ground;S.vy=0;}
  spawnEvery(62,function(){var c=Math.random()<.55;
   S.entities.push({kind:c?"coin":"trap",x:W+40,y:c?ground-70-Math.random()*90:ground+18,r:c?17:26});});
  S.entities.forEach(function(e){e.x-=sp+2.4;
   if(!e.dead&&Math.abs(e.x-190)<46&&Math.abs(e.y-(S.py-10))<52){e.dead=true;
    if(e.kind==="coin")gain(1,"عملة ذهبية!");else hurt("وقع في فخ!");}});
 }
 else if(m==="doors"){if(S.seqShow>0)S.seqShow--;}
 else if(m==="cannon"){
  S.dragon.t++;S.dragon.x=680+Math.sin(S.dragon.t/46)*190;S.dragon.y=150+Math.cos(S.dragon.t/34)*72;
  S.balls.forEach(function(b){b.t++;b.x+=b.vx;b.y+=b.vy;b.vy+=.32;
   if(!b.dead&&Math.hypot(b.x-S.dragon.x,b.y-S.dragon.y)<58){b.dead=true;gain(1,"أصبت التنين!");}});
  S.balls=S.balls.filter(function(b){return !b.dead&&b.y<H+40&&b.x<W+40;});
 }
 else if(m==="rub"){
  if(pointer.down&&Math.abs(pointer.x-W/2)<230&&Math.abs(pointer.y-330)<130){
   if(S.lastX!==null){S.rub+=Math.abs(pointer.x-S.lastX);
    if(S.rub>900){S.rub=0;for(var i2=0;i2<6;i2++)
      S.entities.push({kind:"wish",x:140+Math.random()*(W-280),y:-30-Math.random()*160,vy:2+Math.random()*2,r:16});
     flash("توهّج المصباح! اجمع النجوم");beep(990,.2,"triangle");}}
   S.lastX=pointer.x;}
  S.entities.forEach(function(e){e.y+=e.vy;
   if(!e.dead&&Math.hypot(e.x-pointer.x,e.y-pointer.y)<56){e.dead=true;S.coins++;sndCoin();renderHud();
    S.wishGot=(S.wishGot||0)+1;if(S.wishGot>=4){S.wishGot=0;gain(1,"تحققت أمنية!");}}});
 }
 else if(m==="compass"){
  if(keys.left)S.angle-=.045;if(keys.right)S.angle+=.045;
  if(pointer.down){var want=Math.atan2(pointer.y-H/2,pointer.x-W/2);
   var diff=((want-S.angle+Math.PI*3)%(Math.PI*2))-Math.PI;S.angle+=diff*.12;}
  var d=Math.abs(((S.target-S.angle+Math.PI*3)%(Math.PI*2))-Math.PI);
  if(d<.14){S.hold++;if(S.hold>42){S.hold=0;S.target=Math.random()*Math.PI*2;gain(1,"وصلت إلى جزيرة الكنز!");}}
  else S.hold=Math.max(0,S.hold-2);
 }
 else if(m==="shoot"){
  spawnEvery(52,function(){if(S.entities.filter(function(e){return !e.dead;}).length<4)
   S.entities.push({kind:"tent",x:110+Math.random()*(W-220),y:H-96,life:150+Math.random()*60,r:34});});
  S.entities.forEach(function(e){e.life--;if(e.life<=0)e.dead=true;});
 }
 else if(m==="dodge"){
  if(keys.left)S.px-=6.5;if(keys.right)S.px+=6.5;
  if(pointer.down)S.px+=(pointer.x-S.px)*.2;
  S.px=Math.max(50,Math.min(W-50,S.px));
  spawnEvery(46,function(){var gem=Math.random()<.5;
   S.entities.push({kind:gem?"gem":"rockfall",x:60+Math.random()*(W-120),y:-30,vy:3+Math.random()*2.4+S.level*.3,r:gem?16:24});});
  S.entities.forEach(function(e){e.y+=e.vy;
   if(!e.dead&&Math.abs(e.x-S.px)<46&&Math.abs(e.y-(H-120))<56){e.dead=true;
    if(e.kind==="gem")gain(1,"جوهرة الكهف!");else hurt("صخرة ساقطة!");}});
 }
 else if(m==="flap"){
  S.vy+=.48;S.py+=S.vy;
  if(S.py<50){S.py=50;S.vy=0;}
  if(S.py>H-60){S.py=H-60;S.vy=0;if(!S.stun)hurt("لامست القمم!");}
  spawnEvery(105,function(){S.entities.push({kind:"ring",x:W+60,y:130+Math.random()*(H-260),r:62,passed:false});});
  S.entities.forEach(function(e){e.x-=sp+1.2;
   if(!e.passed&&e.x<200){e.passed=true;
    if(Math.abs(e.y-S.py)<e.r)gain(1,"عبرت الحلقة النارية!");else hurt("فاتتك الحلقة!");}});
 }
 S.entities=S.entities.filter(function(e){return !e.dead&&e.x>-90&&e.y<H+90;});
}

function draw(){
 var m=S.game.mode,t=S.t;
 if(m==="steer"){bg("#082f49","#0e7490");stars(26,3);
  ctx.fillStyle="#fef3c7";ctx.beginPath();ctx.arc(850,80,34,0,7);ctx.fill();
  waves(H-120,"rgba(14,116,144,.75)",t);waves(H-78,"rgba(8,145,178,.9)",t+30);
  S.entities.forEach(function(e){if(e.kind==="star")coin(e.x,e.y+Math.sin(t/14+e.x)*5,e.r);else rock(e.x,e.y,e.r);});
  boat(170,S.py+Math.sin(t/16)*6,1.55,false);}
 else if(m==="swim"){bg("#083344","#155e75");
  for(var i=0;i<14;i++){ctx.strokeStyle="rgba(165,243,252,.35)";ctx.lineWidth=2;
   ctx.beginPath();ctx.arc((i*149+t)%W,H-((i*83+t*1.4)%H),4+(i%4),0,7);ctx.stroke();}
  ctx.fillStyle="#0f766e";for(var c=0;c<8;c++){var cx=c*130+40;
   ctx.beginPath();ctx.moveTo(cx,H);ctx.lineTo(cx+22,H-56-(c%3)*22);ctx.lineTo(cx+44,H);ctx.closePath();ctx.fill();}
  S.entities.forEach(function(e){
   if(e.kind==="pearl"){ctx.fillStyle="#fdf4ff";ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.fill();
    ctx.fillStyle="#f0abfc";ctx.beginPath();ctx.arc(e.x-5,e.y-5,5,0,7);ctx.fill();}
   else{ctx.fillStyle="rgba(244,114,182,.85)";ctx.beginPath();ctx.arc(e.x,e.y,e.r,Math.PI,0);ctx.fill();
    ctx.strokeStyle="#f472b6";ctx.lineWidth=3;
    for(var j=-1;j<2;j++){ctx.beginPath();ctx.moveTo(e.x+j*13,e.y);
     ctx.quadraticCurveTo(e.x+j*13+Math.sin(t/9+j)*7,e.y+22,e.x+j*13,e.y+40);ctx.stroke();}}});
  ctx.save();ctx.translate(180,S.py);ctx.rotate(Math.max(-.4,Math.min(.4,S.vy*.05)));
  hero(0,0,"#fbbf24");ctx.restore();}
 else if(m==="lantern"){bg("#0b0620","#1e1b4b");stars(40,7);
  boat(W/2,H-150,2.6,true);waves(H-96,"rgba(49,46,129,.85)",t);
  S.entities.forEach(function(e){var pulse=1+Math.sin(t/10+e.x)*.18;
   ctx.fillStyle="#2dd4bf";ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.PI/4);
   ctx.fillRect(-11*pulse,-11*pulse,22*pulse,22*pulse);ctx.restore();});
  var grd=ctx.createRadialGradient(S.px,S.py,30,S.px,S.py,240);
  grd.addColorStop(0,"rgba(0,0,0,0)");grd.addColorStop(.55,"rgba(2,0,16,.55)");grd.addColorStop(1,"rgba(2,0,16,.93)");
  ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.arc(S.px,S.py,15,0,7);ctx.fill();
  ctx.strokeStyle="#b8860b";ctx.lineWidth=4;ctx.strokeRect(S.px-15,S.py-24,30,42);
  ctx.beginPath();ctx.arc(S.px,S.py-30,9,Math.PI,0);ctx.stroke();}
 else if(m==="runner"){bg("#451a03","#92400e");stars(16,5);
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.arc(120,90,40,0,7);ctx.fill();
  ctx.fillStyle="rgba(227,185,78,.5)";
  for(var b2=0;b2<6;b2++){var bx=((b2*210-t*1.2)%(W+220)+W+220)%(W+220)-110;
   ctx.fillRect(bx,H-260-(b2%3)*46,86,150+(b2%3)*46);
   ctx.beginPath();ctx.arc(bx+43,H-260-(b2%3)*46,34,Math.PI,0);ctx.fill();}
  ctx.fillStyle="#78350f";ctx.fillRect(0,H-92,W,92);
  ctx.fillStyle="#f6d67c";for(var s2=0;s2<12;s2++)ctx.fillRect(((s2*110-t*4)%(W+110)+W+110)%(W+110)-55,H-60,54,7);
  S.entities.forEach(function(e){
   if(e.kind==="coin")coin(e.x,e.y,e.r);
   else{ctx.fillStyle="#292524";ctx.beginPath();ctx.moveTo(e.x-30,e.y+22);ctx.lineTo(e.x,e.y-26);
    ctx.lineTo(e.x+30,e.y+22);ctx.closePath();ctx.fill();
    ctx.fillStyle="#fb7185";ctx.beginPath();ctx.arc(e.x,e.y+4,6,0,7);ctx.fill();}});
  ctx.save();ctx.translate(190,S.py-8);ctx.scale(1.5,1.5);hero(0,0,"#fbbf24");ctx.restore();}
 else if(m==="dig"){bg("#fbbf24","#fde68a");
  ctx.fillStyle="#0ea5e9";ctx.fillRect(0,0,W,74);
  ctx.fillStyle="#38bdf8";ctx.beginPath();ctx.moveTo(0,74);
  for(var wx=0;wx<=W;wx+=24)ctx.lineTo(wx,74+Math.sin(wx/70+t/18)*7);
  ctx.lineTo(W,96);ctx.lineTo(0,96);ctx.closePath();ctx.fill();
  ctx.fillStyle="#fef3c7";ctx.beginPath();ctx.arc(880,52,30,0,7);ctx.fill();
  ctx.strokeStyle="#16a34a";ctx.lineWidth=9;ctx.lineCap="round";
  [[70,120],[890,130]].forEach(function(p){ctx.beginPath();ctx.moveTo(p[0],p[1]+90);
   ctx.quadraticCurveTo(p[0]+8,p[1]+30,p[0],p[1]);ctx.stroke();
   for(var lf=0;lf<5;lf++){var a=-.4-lf*.55;ctx.beginPath();ctx.moveTo(p[0],p[1]);
    ctx.quadraticCurveTo(p[0]+Math.cos(a)*52,p[1]+Math.sin(a)*30-16,p[0]+Math.cos(a)*78,p[1]+Math.sin(a)*44+8);ctx.stroke();}});
  S.mounds.forEach(function(md){
   if(!md.dug){ctx.fillStyle="#d97706";ctx.beginPath();ctx.ellipse(md.x,md.y+16,66,34,0,Math.PI,0);ctx.fill();
    ctx.fillStyle="#b45309";ctx.font="bold 30px sans-serif";ctx.textAlign="center";ctx.fillText("✕",md.x,md.y+4);}
   else if(md.kind==="coin"){ctx.fillStyle="#92400e";ctx.fillRect(md.x-34,md.y-16,68,42);
    ctx.fillStyle="#b45309";ctx.fillRect(md.x-38,md.y-30,76,20);coin(md.x,md.y+4,13);}
   else{ctx.fillStyle="#dc2626";ctx.beginPath();ctx.ellipse(md.x,md.y+8,30,20,0,0,7);ctx.fill();
    ctx.beginPath();ctx.arc(md.x-38,md.y-8,13,0,7);ctx.arc(md.x+38,md.y-8,13,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(md.x-10,md.y,5,0,7);ctx.arc(md.x+10,md.y,5,0,7);ctx.fill();}});
  ctx.fillStyle="#451a03";ctx.font="bold 24px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText("احفر عند علامات ✕ واعثر على الصناديق",W/2,132);}
 else if(m==="doors"){bg("#292524","#44403c");
  ctx.fillStyle="#78716c";for(var w2=0;w2<10;w2++)ctx.fillRect(w2*100,H-70,92,60);
  var syms=["☀","☾","✦"],cols=["#f59e0b","#818cf8","#2dd4bf"];
  for(var d=0;d<3;d++){var dx=230+d*250;
   var lit=S.seqShow>0&&S.seq[Math.floor((150-S.seqShow)/50)]===d;
   ctx.fillStyle=lit?cols[d]:"#57534e";ctx.strokeStyle=lit?"#ffe9a8":"#292524";ctx.lineWidth=6;
   ctx.beginPath();ctx.roundRect(dx-82,150,164,280,18);ctx.fill();ctx.stroke();
   ctx.fillStyle=lit?"#1c1917":"#e7e5e4";ctx.font="bold 76px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillText(syms[d],dx,272);
   if(S.seqIdx>0&&S.seq.slice(0,S.seqIdx).indexOf(d)>-1&&S.seqShow<=0){
    ctx.fillStyle="#4ade80";ctx.font="bold 30px sans-serif";ctx.fillText("✓",dx,392);}}
  ctx.fillStyle="#ffe9a8";ctx.font="bold 26px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText(S.seqShow>0?"راقب ترتيب إضاءة الرموز…":"الآن انقر الأبواب بنفس الترتيب",W/2,104);}
 else if(m==="cannon"){bg("#1e1b4b","#4338ca");stars(34,9);
  ctx.fillStyle="#312e81";ctx.fillRect(60,300,150,240);
  ctx.fillStyle="#4338ca";for(var tw=0;tw<3;tw++)ctx.fillRect(60+tw*54,262,36,44);
  ctx.fillStyle="#f6d67c";ctx.fillRect(112,356,26,38);
  ctx.save();ctx.translate(150,430);ctx.rotate(-.5);
  ctx.fillStyle="#1c1917";ctx.fillRect(0,-13,86,26);ctx.restore();
  ctx.fillStyle="#292524";ctx.beginPath();ctx.arc(150,448,24,0,7);ctx.fill();
  var dr=S.dragon;ctx.save();ctx.translate(dr.x,dr.y);
  ctx.fillStyle="#dc2626";ctx.beginPath();ctx.ellipse(0,0,54,30,0,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(58,-16,22,0,7);ctx.fill();
  ctx.fillStyle="#f97316";var flap=Math.sin(t/7)*20;
  ctx.beginPath();ctx.moveTo(-6,-16);ctx.lineTo(-52,-66-flap);ctx.lineTo(22,-34);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-48,6);ctx.quadraticCurveTo(-104,26,-92,58);ctx.lineTo(-52,26);ctx.closePath();ctx.fill();
  ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(64,-22,6,0,7);ctx.fill();
  ctx.fillStyle="#1c1917";ctx.beginPath();ctx.arc(66,-22,3,0,7);ctx.fill();
  if(t%90<26){ctx.fillStyle="rgba(249,115,22,.85)";ctx.beginPath();
   ctx.moveTo(78,-12);ctx.lineTo(150,-2+Math.sin(t)*8);ctx.lineTo(78,4);ctx.closePath();ctx.fill();}
  ctx.restore();
  S.balls.forEach(function(b){ctx.fillStyle="#1c1917";ctx.beginPath();ctx.arc(b.x,b.y,11,0,7);ctx.fill();});
  ctx.fillStyle="#ffe9a8";ctx.font="bold 23px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText("انقر على التنين لإطلاق المدفع",W/2,52);}
 else if(m==="rub"){bg("#500724","#831843");stars(30,11);
  ctx.fillStyle="#701a3d";ctx.fillRect(0,H-90,W,90);
  ctx.save();ctx.translate(W/2,330);
  var glow=S.rub/900;ctx.shadowColor="#f6d67c";ctx.shadowBlur=18+glow*46;
  ctx.fillStyle="#e3b94e";ctx.beginPath();
  ctx.moveTo(-170,26);ctx.quadraticCurveTo(-60,-34,90,-16);ctx.lineTo(178,-58);ctx.lineTo(160,4);
  ctx.quadraticCurveTo(40,58,-170,26);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle="#a87b12";ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();ctx.arc(-6,-34,34,Math.PI,0);ctx.stroke();
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.arc(-6,-76,13,0,7);ctx.fill();
  ctx.restore();
  ctx.fillStyle="rgba(0,0,0,.4)";ctx.beginPath();ctx.roundRect(W/2-190,448,380,22,11);ctx.fill();
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.roundRect(W/2-190,448,380*Math.min(1,S.rub/900),22,11);ctx.fill();
  S.entities.forEach(function(e){coin(e.x,e.y,e.r);});
  ctx.fillStyle="#ffe9a8";ctx.font="bold 25px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText("اسحب فوق المصباح ذهابًا وإيابًا لفركه",W/2,96);}
 else if(m==="compass"){bg("#042f2e","#115e59");stars(24,13);
  waves(H-70,"rgba(13,148,136,.6)",t);
  var tx=W/2+Math.cos(S.target)*330,ty=H/2+Math.sin(S.target)*205;
  ctx.fillStyle="#fde68a";ctx.beginPath();ctx.ellipse(tx,ty+16,58,18,0,0,7);ctx.fill();
  ctx.strokeStyle="#16a34a";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(tx,ty+14);
  ctx.quadraticCurveTo(tx+6,ty-26,tx,ty-44);ctx.stroke();
  for(var lf2=0;lf2<5;lf2++){var a2=-.4-lf2*.55;ctx.beginPath();ctx.moveTo(tx,ty-44);
   ctx.quadraticCurveTo(tx+Math.cos(a2)*38,ty-44+Math.sin(a2)*22-10,tx+Math.cos(a2)*56,ty-44+Math.sin(a2)*32+6);ctx.stroke();}
  ctx.fillStyle="#123a6b";ctx.strokeStyle="#e3b94e";ctx.lineWidth=8;
  ctx.beginPath();ctx.arc(W/2,H/2,128,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle="#ffe9a8";ctx.font="bold 24px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("N",W/2,H/2-102);ctx.fillText("S",W/2,H/2+104);
  ctx.fillText("E",W/2+104,H/2);ctx.fillText("W",W/2-104,H/2);
  ctx.save();ctx.translate(W/2,H/2);ctx.rotate(S.angle);
  ctx.fillStyle="#fb7185";ctx.beginPath();ctx.moveTo(0,-96);ctx.lineTo(17,0);ctx.lineTo(-17,0);ctx.closePath();ctx.fill();
  ctx.fillStyle="#e2e8f0";ctx.beginPath();ctx.moveTo(0,96);ctx.lineTo(17,0);ctx.lineTo(-17,0);ctx.closePath();ctx.fill();
  ctx.restore();
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.arc(W/2,H/2,14,0,7);ctx.fill();
  if(S.hold>0){ctx.strokeStyle="#4ade80";ctx.lineWidth=9;ctx.beginPath();
   ctx.arc(W/2,H/2,146,-Math.PI/2,-Math.PI/2+S.hold/42*Math.PI*2);ctx.stroke();}
  ctx.fillStyle="#ccfbf1";ctx.font="bold 24px 'Segoe UI',Tahoma,sans-serif";
  ctx.fillText("وجّه الإبرة الحمراء نحو الجزيرة وثبّتها",W/2,54);}
 else if(m==="shoot"){bg("#082f49","#0c4a6e");stars(20,15);
  waves(H-150,"rgba(14,116,144,.8)",t);waves(H-104,"rgba(8,145,178,.92)",t+24);
  boat(W/2,H-170,1.5,false);
  S.entities.forEach(function(e){var rise=Math.min(1,(170-e.life)/26)*Math.min(1,e.life/30);
   ctx.strokeStyle="#7c3aed";ctx.lineWidth=30;ctx.lineCap="round";
   ctx.beginPath();ctx.moveTo(e.x,H-70);
   ctx.quadraticCurveTo(e.x+Math.sin(t/11+e.x)*26,H-70-95*rise,e.x+Math.sin(t/9+e.x)*38,H-70-150*rise);ctx.stroke();
   ctx.fillStyle="#c4b5fd";for(var su=1;su<4;su++){ctx.beginPath();
    ctx.arc(e.x+Math.sin(t/10+e.x)*su*9,H-70-42*su*rise,7,0,7);ctx.fill();}});
  ctx.strokeStyle="#ffe9a8";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(pointer.x,pointer.y,20,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(pointer.x-30,pointer.y);ctx.lineTo(pointer.x+30,pointer.y);
  ctx.moveTo(pointer.x,pointer.y-30);ctx.lineTo(pointer.x,pointer.y+30);ctx.stroke();
  ctx.fillStyle="#e0f2fe";ctx.font="bold 24px 'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  ctx.fillText("انقر المجسّات لإصابتها بمدافع السفينة",W/2,54);}
 else if(m==="dodge"){bg("#1c1917","#44403c");
  ctx.fillStyle="#57534e";for(var st=0;st<9;st++){var sx=st*118+30;
   ctx.beginPath();ctx.moveTo(sx-34,0);ctx.lineTo(sx,86+(st%3)*30);ctx.lineTo(sx+34,0);ctx.closePath();ctx.fill();}
  ctx.fillStyle="#292524";ctx.fillRect(0,H-72,W,72);
  coin(120,H-96,17);coin(W-120,H-96,17);coin(W/2+210,H-96,14);
  S.entities.forEach(function(e){
   if(e.kind==="gem"){ctx.fillStyle="#2dd4bf";ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.PI/4);
    ctx.fillRect(-13,-13,26,26);ctx.restore();}
   else rock(e.x,e.y,e.r);});
  ctx.save();ctx.translate(S.px,H-118);ctx.scale(1.5,1.5);hero(0,0,"#fbbf24");ctx.restore();}
 else if(m==="flap"){bg("#431407","#9a3412");stars(18,17);
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.arc(840,86,38,0,7);ctx.fill();
  ctx.fillStyle="#7c2d12";for(var mt=0;mt<5;mt++){var mx=((mt*260-t*1.1)%(W+300)+W+300)%(W+300)-150;
   ctx.beginPath();ctx.moveTo(mx-150,H);ctx.lineTo(mx,H-210-(mt%3)*60);ctx.lineTo(mx+150,H);ctx.closePath();ctx.fill();
   ctx.fillStyle="#fff7ed";ctx.beginPath();ctx.moveTo(mx-26,H-176-(mt%3)*60);
   ctx.lineTo(mx,H-210-(mt%3)*60);ctx.lineTo(mx+26,H-176-(mt%3)*60);ctx.closePath();ctx.fill();ctx.fillStyle="#7c2d12";}
  S.entities.forEach(function(e){ctx.strokeStyle="#f97316";ctx.lineWidth=11;
   ctx.shadowColor="#fb923c";ctx.shadowBlur=18;
   ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,7);ctx.stroke();ctx.shadowBlur=0;});
  ctx.save();ctx.translate(200,S.py);ctx.rotate(Math.max(-.45,Math.min(.6,S.vy*.045)));
  ctx.fillStyle="#fb923c";ctx.beginPath();ctx.ellipse(0,0,36,20,0,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(36,-12,15,0,7);ctx.fill();
  ctx.fillStyle="#f6d67c";ctx.beginPath();ctx.moveTo(48,-14);ctx.lineTo(68,-8);ctx.lineTo(48,-2);ctx.closePath();ctx.fill();
  var wf=Math.sin(t/6)*22;ctx.fillStyle="#ea580c";
  ctx.beginPath();ctx.moveTo(-4,-8);ctx.quadraticCurveTo(-34,-52-wf,-72,-40-wf);
  ctx.quadraticCurveTo(-36,-12,-16,6);ctx.closePath();ctx.fill();
  ctx.strokeStyle="#fbbf24";ctx.lineWidth=6;ctx.lineCap="round";
  for(var tl=0;tl<3;tl++){ctx.beginPath();ctx.moveTo(-32,4+tl*5);
   ctx.quadraticCurveTo(-66,16+tl*10,-88,4+tl*14+Math.sin(t/8+tl)*6);ctx.stroke();}
  ctx.fillStyle="#1c1917";ctx.beginPath();ctx.arc(40,-16,3.4,0,7);ctx.fill();
  ctx.restore();}
 drawMsg();
}

/* ============ question gates ============ */
var Q=null,qTimerInt=null;
function openQuestion(){
 var q=S.pool[S.gate];
 Q={q:q,tried:false,left:store.settings.qTime||30,done:false};
 var who=S.teams?("دور "+S.teams[S.turn]):S.name;
 $("qMeta").innerHTML='<span class="pill">بوابة '+(S.gate+1)+' من 6</span>'+
  '<span class="pill">'+esc(q.subject)+'</span>'+
  '<span class="pill">'+["","سهل","متوسط","صعب"][q.level]+'</span>'+
  '<span class="pill turn">'+esc(who)+'</span>';
 $("qText").textContent=q.q;
 $("qFeedback").style.display="none";$("qContinue").style.display="none";
 var opts=shuffle(q.opts.map(function(o,i){return{t:o,ok:i===q.ans};}));
 var box=$("qOpts");box.innerHTML="";
 opts.forEach(function(o){var b=document.createElement("button");b.className="opt";b.textContent=o.t;
  b.onclick=function(){answer(b,o.ok);};box.appendChild(b);});
 $("qOv").classList.add("open");startQTimer();
}
function startQTimer(){
 clearInterval(qTimerInt);var total=store.settings.qTime||30;
 $("qTimer").style.width="100%";
 qTimerInt=setInterval(function(){Q.left-=.1;
  $("qTimer").style.width=Math.max(0,Q.left/total*100)+"%";
  if(Q.left<=0){clearInterval(qTimerInt);if(!Q.done)answer(null,false,true);}},100);
}
function answer(btn,ok,timeout){
 if(Q.done)return;
 var fb=$("qFeedback");fb.style.display="block";
 if(ok){
  Q.done=true;clearInterval(qTimerInt);
  if(btn)btn.classList.add("right");
  document.querySelectorAll("#qOpts .opt").forEach(function(b){b.disabled=true;});
  var pts=Q.tried?75:150;
  S.streak++;S.bestStreak=Math.max(S.bestStreak,S.streak);S.correct++;
  addScore(pts);sndGood();
  var bonus="";
  if(S.streak===3){S.shield=true;bonus=" سلسلة 3 إجابات: حصلت على درع حماية!";}
  else if(S.streak===5){S.double=true;bonus=" سلسلة 5 إجابات: نقاطك القادمة مضاعفة!";}
  else if(!Q.tried){S.coins+=5;bonus=" ومكافأة 5 عملات ذهبية.";}
  fb.innerHTML='<span class="big" style="color:var(--green)">إجابة صحيحة! +'+pts+' نقطة</span><br>'+
   esc(Q.q.exp)+esc(bonus);
  $("qContinue").style.display="block";renderHud();return;
 }
 if(!Q.tried&&store.settings.secondChance&&!timeout){
  Q.tried=true;if(btn){btn.classList.add("wrong");btn.disabled=true;}
  sndBad();
  fb.innerHTML='<span class="big" style="color:var(--gold)">ليست هذه… فرصة ثانية!</span><br>تلميح: '+esc(Q.q.hint)+
   '<br>إن أصبت الآن تحصل على +75 نقطة.';
  return;
 }
 Q.done=true;clearInterval(qTimerInt);sndBad();
 if(btn)btn.classList.add("wrong");
 document.querySelectorAll("#qOpts .opt").forEach(function(b){b.disabled=true;
  if(b.textContent===Q.q.opts[Q.q.ans])b.classList.add("right");});
 S.streak=0;S.wrong++;addScore(-75);
 fb.innerHTML='<span class="big" style="color:var(--rose)">'+(timeout?"انتهى الوقت!":"إجابة خاطئة")+' −75 نقطة</span><br>'+
  'الإجابة الصحيحة: <b>'+esc(Q.q.opts[Q.q.ans])+'</b><br>'+esc(Q.q.exp)+
  '<br>عقوبة: ستخسر عملتين وتبدأ المرحلة التالية ببطء.';
 S.coins=Math.max(0,S.coins-2);
 $("qContinue").style.display="block";renderHud();
}
$("qContinue").onclick=function(){
 $("qOv").classList.remove("open");
 S.gate++;
 if(S.teams)S.turn=1-S.turn;
 if(S.gate>=S.gates){finishGame(false);return;}
 S.level=1+Math.floor(S.gate/2);
 maybeSurprise();resetSegment();S.paused=false;renderHud();
 toast(S.teams?("الآن دور "+S.teams[S.turn]):("البوابة التالية: "+(S.gate+1)+" من 6"));
};

/* ============ finish / result / certificate ============ */
function finishGame(early){
 S.over=true;S.paused=true;
 var secs=Math.round((Date.now()-S.startAt)/1000);
 var finalScore=S.teams?Math.max(S.teamScore[0],S.teamScore[1]):S.score;
 var title,detail;
 if(S.teams){
  var win=S.teamScore[0]===S.teamScore[1]?null:(S.teamScore[0]>S.teamScore[1]?0:1);
  title=win===null?"تعادل مثير!":("الفائز: "+S.teams[win]);
  detail=S.teams[0]+": "+S.teamScore[0]+" نقطة — "+S.teams[1]+": "+S.teamScore[1]+" نقطة. "+
   "إجابات صحيحة "+S.correct+" وخاطئة "+S.wrong+" في "+secs+" ثانية.";
 }else{
  title="أحسنت يا "+S.name+"!";
  detail="أكملت مغامرة «"+S.game.name+"» — إجابات صحيحة "+S.correct+" من "+(S.correct+S.wrong)+
   "، عملات "+S.coins+"، أفضل سلسلة "+S.bestStreak+"، في "+secs+" ثانية."+(early?" (أنهيت الجولة مبكرًا)":"");
 }
 var ratio=(S.correct+S.wrong)?S.correct/(S.correct+S.wrong):0;
 var stars=ratio>=.83?3:ratio>=.5?2:1;
 $("resTitle").textContent=title;
 $("resStars").textContent="★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars);
 $("resScore").textContent=(S.teams?S.teamScore[0]+" — "+S.teamScore[1]:S.score+" نقطة");
 $("resDetail").textContent=detail;
 S.result={game:S.game.id,gameName:S.game.name,name:S.teams?S.teams.join(" ضد "):S.name,
  score:S.teams?finalScore:S.score,teamScore:S.teams?S.teamScore.slice():null,
  correct:S.correct,wrong:S.wrong,coins:S.coins,secs:secs,stars:stars,
  date:new Date().toISOString()};
 store.results.unshift(S.result);store.results=store.results.slice(0,200);
 var prev=store.progress[S.game.id]||0;
 if(S.result.score>prev)store.progress[S.game.id]=S.result.score;
 var d=new Date(),seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();
 if(GAMES[seed%GAMES.length].id===S.game.id&&!early&&store.badges.indexOf("daily-"+d.toDateString())<0){
  store.badges.push("daily-"+d.toDateString());toast("شارة جديدة: بطل اليوم!");}
 if(S.bestStreak>=4&&store.badges.indexOf("streak4")<0){store.badges.push("streak4");toast("شارة جديدة: سلسلة نارية!");}
 save();sndGood();setTimeout(sndGood,250);
 $("resultOv").classList.add("open");
 post("barq:finish",{game:S.game.id,score:S.result.score,correct:S.correct,wrong:S.wrong,stars:stars});
 scormReport(S.result);
}
function drawCard(cert){
 var c=document.createElement("canvas");c.width=1000;c.height=700;var x=c.getContext("2d");
 var g=x.createLinearGradient(0,0,1000,700);g.addColorStop(0,"#0d1b4c");g.addColorStop(1,"#0b5e63");
 x.fillStyle=g;x.fillRect(0,0,1000,700);
 x.strokeStyle="#e3b94e";x.lineWidth=8;x.strokeRect(28,28,944,644);
 x.strokeStyle="rgba(227,185,78,.5)";x.lineWidth=2;x.strokeRect(48,48,904,604);
 x.textAlign="center";x.fillStyle="#f6d67c";
 x.font="bold 46px 'Segoe UI',Tahoma,sans-serif";
 x.fillText(cert?"شهادة تقدير":"بطاقة نتيجة المغامرة",500,130);
 x.fillStyle="#fff";x.font="30px 'Segoe UI',Tahoma,sans-serif";
 x.fillText(cert?"تُمنح هذه الشهادة إلى البطل":"ألعاب الأساطير والقراصنة والكنز",500,196);
 x.fillStyle="#ffe9a8";x.font="bold 58px 'Segoe UI',Tahoma,sans-serif";
 x.fillText(S.result.name,500,286);
 x.fillStyle="#dbe4ff";x.font="30px 'Segoe UI',Tahoma,sans-serif";
 x.fillText("في لعبة: "+S.result.gameName,500,350);
 x.fillStyle="#f6d67c";x.font="bold 84px 'Segoe UI',Tahoma,sans-serif";
 x.fillText(S.result.score+" نقطة",500,462);
 x.fillStyle="#fff";x.font="28px 'Segoe UI',Tahoma,sans-serif";
 x.fillText("إجابات صحيحة: "+S.result.correct+"  •  خاطئة: "+S.result.wrong+"  •  عملات: "+S.result.coins,500,532);
 x.fillStyle="#f6d67c";x.font="52px sans-serif";
 x.fillText("★★★".slice(0,S.result.stars)+"☆☆☆".slice(0,3-S.result.stars),500,606);
 x.fillStyle="#b9c0dd";x.font="22px 'Segoe UI',Tahoma,sans-serif";
 x.fillText(new Date(S.result.date).toLocaleDateString("ar-EG")+" — ألعاب برق التعليمية",500,652);
 return c;
}
function downloadCanvas(c,name){var a=document.createElement("a");
 a.download=name;a.href=c.toDataURL("image/png");a.click();}
$("dlCard").onclick=function(){if(S&&S.result)downloadCanvas(drawCard(false),"barq-result.png");};
$("dlCert").onclick=function(){if(S&&S.result)downloadCanvas(drawCard(true),"barq-certificate.png");};

/* ============ SCORM 1.2 runtime ============ */
var scormAPI=null;
function findSCORM(win){var tries=0;
 while(win&&tries<12){if(win.API)return win.API;
  if(win.parent===win)break;win=win.parent;tries++;}return null;}
try{scormAPI=findSCORM(window)||(window.opener?findSCORM(window.opener):null);}catch(e){}
if(scormAPI){try{scormAPI.LMSInitialize("");
 scormAPI.LMSSetValue("cmi.core.lesson_status","incomplete");scormAPI.LMSCommit("");}catch(e){}}
function scormReport(r){
 if(!scormAPI)return;
 try{var pct=Math.max(0,Math.min(100,Math.round(r.correct/6*100)));
  scormAPI.LMSSetValue("cmi.core.score.raw",String(pct));
  scormAPI.LMSSetValue("cmi.core.score.min","0");
  scormAPI.LMSSetValue("cmi.core.score.max","100");
  scormAPI.LMSSetValue("cmi.core.lesson_status",pct>=50?"passed":"completed");
  scormAPI.LMSSetValue("cmi.core.session_time",
   "00:"+String(Math.floor(r.secs/60)).padStart(2,"0")+":"+String(r.secs%60).padStart(2,"0"));
  scormAPI.LMSCommit("");}catch(e){}
}
window.addEventListener("beforeunload",function(){
 if(scormAPI){try{scormAPI.LMSCommit("");scormAPI.LMSFinish("");}catch(e){}}});

/* ============ teacher ============ */
$("teacherBtn").onclick=function(){$("teacherOv").classList.add("open");renderTeacher("wizard");};
$("teacherTabs").querySelectorAll("button").forEach(function(b){b.onclick=function(){renderTeacher(b.dataset.t);};});
function renderTeacher(tab){
 $("teacherTabs").querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.t===tab);});
 ["wizard","bank","results","export"].forEach(function(t){$("tab-"+t).style.display=t===tab?"block":"none";});
 if(tab==="wizard")renderWizard();if(tab==="bank")renderBank();
 if(tab==="results")renderResults();if(tab==="export")renderExport();
}
var COUNTRIES=["سلطنة عُمان","السعودية","الإمارات","الكويت","قطر","البحرين","مصر","الأردن","فلسطين","العراق","سوريا","لبنان","اليمن","المغرب","الجزائر","تونس","ليبيا","السودان","أخرى"];
var STAGES=["المرحلة الابتدائية (حلقة أولى)","المرحلة الابتدائية (حلقة ثانية)","المرحلة الإعدادية / المتوسطة","المرحلة الثانوية"];
function opts(list,sel){return list.map(function(x){return '<option'+(x===sel?" selected":"")+'>'+esc(x)+'</option>';}).join("");}
function renderWizard(){
 var el=$("tab-wizard");
 el.innerHTML=
 '<div class="frow"><div><label class="f">اللعبة</label><select id="wzGame">'+
  GAMES.map(function(g){return '<option value="'+g.id+'">'+esc(g.name)+'</option>';}).join("")+'</select></div>'+
 '<div><label class="f">البلد / المنهج</label><select id="wzCountry">'+opts(COUNTRIES,"سلطنة عُمان")+'</select></div></div>'+
 '<div class="frow"><div><label class="f">المرحلة الدراسية</label><select id="wzStage">'+opts(STAGES)+'</select></div>'+
 '<div><label class="f">الصف</label><select id="wzGrade">'+opts(["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر"])+'</select></div></div>'+
 '<div class="frow"><div><label class="f">المادة</label><select id="wzSubject">'+opts(["اللغة العربية","التاريخ","الجغرافيا","الدراسات الاجتماعية","التربية الإسلامية","العلوم","الرياضيات","اللغة الإنجليزية"])+'</select></div>'+
 '<div><label class="f">اسم الدرس كاملًا</label><input type="text" id="wzLesson" placeholder="مثال: رحلات سندباد البحرية"></div></div>'+
 '<div class="frow"><div><label class="f">عدد الأسئلة</label><select id="wzCount">'+opts(["6","10","12","18","24"])+'</select></div>'+
 '<div><label class="f">المستوى</label><select id="wzLevel"><option value="mix">مختلط متدرج</option><option value="1">سهل</option><option value="2">متوسط</option><option value="3">صعب</option></select></div></div>'+
 '<div class="acts"><button class="btn" id="wzPrompt">انسخ برومبت التوليد الذكي</button>'+
 '<button class="btn teal" id="wzFromText">ولّد محليًا من نص الدرس</button></div>'+
 '<label class="f">نص الدرس (من كتاب المدرسة) — للتوليد المحلي</label>'+
 '<textarea id="wzText" placeholder="الصق هنا فقرات الدرس من الكتاب، وسيحوّلها المولّد المحلي إلى أسئلة إكمال واختيار من متعدد تراجعها قبل الحفظ."></textarea>'+
 '<label class="f">الصق الأسئلة الجاهزة أو ناتج الذكاء الاصطناعي هنا</label>'+
 '<pre class="fmt">question | option1 | option2 | option3 | option4 | correct-number | explanation</pre>'+
 '<textarea id="wzPaste" placeholder="مثال: ما عاصمة عُمان؟ | صلالة | مسقط | نزوى | صحار | 2 | مسقط هي العاصمة"></textarea>'+
 '<div id="wzMsg"></div>'+
 '<div class="acts"><button class="btn" id="wzImport">مراجعة وإضافة إلى البنك</button>'+
 '<label class="btn ghost" style="display:grid;place-items:center">استيراد ملف نصي<input type="file" id="wzFile" accept=".txt,.json,.csv" hidden></label></div>';
 $("wzPrompt").onclick=function(){
  var p=buildPrompt();
  copyText(p,"تم نسخ البرومبت! الصقه في أي موقع ذكاء اصطناعي ثم الصق الناتج هنا.");
 };
 $("wzFromText").onclick=function(){
  var qs=generateFromText($("wzText").value);
  if(!qs.length){wzMsg("الصق نص درس أطول (فقرات كاملة بجمل واضحة) ليتمكن المولّد المحلي من صياغة أسئلة.",true);return;}
  $("wzPaste").value=qs.map(qToLine).join("\n");
  wzMsg("وُلّدت "+qs.length+" أسئلة محليًا من نص الدرس. راجعها وعدّلها ثم اضغط «مراجعة وإضافة».");
 };
 $("wzImport").onclick=function(){importQuestions($("wzPaste").value);};
 $("wzFile").onchange=function(e){var f=e.target.files[0];if(!f)return;
  var r=new FileReader();r.onload=function(){$("wzPaste").value=String(r.result);
   wzMsg("تم تحميل الملف. راجع الأسئلة ثم اضغط «مراجعة وإضافة».");};r.readAsText(f);};
}
function wzMsg(m,isErr){$("wzMsg").innerHTML='<p class="'+(isErr?"err":"note")+'">'+esc(m)+'</p>';}
function buildPrompt(){
 var g=gameById($("wzGame").value);
 return "أنت خبير في إعداد أسئلة تعليمية تفاعلية. أعدّ "+$("wzCount").value+" سؤال اختيار من متعدد "+
 "لطلاب "+$("wzStage").value+"، الصف "+$("wzGrade").value+"، في مادة "+$("wzSubject").value+
 "، وفق منهج "+$("wzCountry").value+"، عن درس: «"+($("wzLesson").value||"—")+"». "+
 "ستُستخدم الأسئلة داخل لعبة تعليمية اسمها «"+g.name+"». "+
 "المستوى: "+$("wzLevel").selectedOptions[0].textContent+". "+
 "لكل سؤال أربعة خيارات، واحد صحيح فقط، وخيارات خاطئة معقولة، وشرح قصير للإجابة الصحيحة. "+
 "أخرج الأسئلة فقط، كل سؤال في سطر واحد، بهذا التنسيق الدقيق دون أي نص إضافي:\n"+
 "نص السؤال | الخيار الأول | الخيار الثاني | الخيار الثالث | الخيار الرابع | رقم الخيار الصحيح (1-4) | شرح الإجابة";
}
function copyText(t,msg){
 function done(){toast(msg||"تم النسخ");}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){fallback();});
 else fallback();
 function fallback(){var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);
  ta.select();try{document.execCommand("copy");done();}catch(e){toast("انسخ النص يدويًا من المربع");}ta.remove();}
}
function qToLine(q){return [q.q].concat(q.opts).concat([q.ans+1,q.exp||""]).join(" | ");}
function parseQuestions(text){
 var out=[],errors=[];
 text=String(text||"").trim();
 if(!text)return{qs:out,errors:["لا توجد أسئلة في المربع."]};
 if(text[0]==="["||text[0]==="{"){
  try{var data=JSON.parse(text);var arr=Array.isArray(data)?data:(data.questions||[]);
   arr.forEach(function(q,i){
    if(q&&q.q&&Array.isArray(q.opts)&&q.opts.length>=2&&typeof q.ans==="number")
     out.push({q:q.q,opts:q.opts.slice(0,4),ans:Math.min(q.ans,q.opts.length-1),exp:q.exp||"",level:q.level||2,subject:q.subject||"درس المعلم"});
    else errors.push("عنصر JSON رقم "+(i+1)+" ناقص (يحتاج q و opts و ans).");});
   return{qs:out,errors:errors};
  }catch(e){errors.push("تعذّرت قراءة JSON: "+e.message);return{qs:out,errors:errors};}
 }
 text.split(/\r?\n/).forEach(function(line,i){
  line=line.trim();if(!line)return;
  var parts=line.split("|").map(function(s){return s.trim();});
  if(parts.length<6){errors.push("السطر "+(i+1)+": يحتاج سؤالًا و4 خيارات ورقم الإجابة الصحيحة مفصولة بـ |");return;}
  var ans=parseInt(parts[5],10);
  if(!(ans>=1&&ans<=4)){errors.push("السطر "+(i+1)+" («"+parts[0].slice(0,30)+"…»): رقم الإجابة الصحيحة يجب أن يكون من 1 إلى 4.");return;}
  if(parts.slice(1,5).some(function(o){return !o;})){errors.push("السطر "+(i+1)+": أحد الخيارات فارغ.");return;}
  out.push({q:parts[0],opts:parts.slice(1,5),ans:ans-1,exp:parts[6]||"",level:2,subject:"درس المعلم"});
 });
 return{qs:out,errors:errors};
}
function importQuestions(text){
 var r=parseQuestions(text);
 if(!r.qs.length){wzMsg("لم تُضف أي أسئلة.\n"+r.errors.join("\n"),true);return;}
 var lesson=$("wzLesson")?$("wzLesson").value.trim():"";
 var lvl=$("wzLevel")?$("wzLevel").value:"2";
 r.qs.forEach(function(q){q.subject=lesson||($("wzSubject")?$("wzSubject").value:q.subject);
  q.level=lvl==="mix"?2:+lvl;q.hint="راجع درس: "+(lesson||q.subject);store.custom.push(q);});
 save();
 wzMsg("أُضيفت "+r.qs.length+" أسئلة إلى بنك المعلم وستظهر في بوابات الألعاب."+
  (r.errors.length?"\nوتُركت أسطر بها مشكلات:\n"+r.errors.join("\n"):""));
 if(r.errors.length)$("wzMsg").firstChild.className="err";
 toast("أُضيفت "+r.qs.length+" أسئلة");
}
function generateFromText(text){
 var sentences=String(text||"").replace(/\s+/g," ").split(/[.!؟?؛\n]/)
  .map(function(s){return s.trim();}).filter(function(s){return s.split(" ").length>=6;});
 var qs=[];
 sentences.slice(0,14).forEach(function(s){
  var words=s.split(" ").filter(function(w){return w.length>=4;});
  if(words.length<3)return;
  var target=words[Math.floor(words.length/2)].replace(/[،.:«»()]/g,"");
  if(!target)return;
  var distractors=shuffle(words.filter(function(w){return w.replace(/[،.:«»()]/g,"")!==target;})).slice(0,3)
   .map(function(w){return w.replace(/[،.:«»()]/g,"");});
  while(distractors.length<3)distractors.push(["الدرس","الكتاب","المدرسة"][distractors.length]);
  var options=shuffle([target].concat(distractors));
  qs.push({q:"أكمل من نص الدرس: "+s.replace(target,"……")+"؟",opts:options,
   ans:options.indexOf(target),exp:"الكلمة الصحيحة من نص الدرس: "+target,level:2,subject:"درس المعلم"});
 });
 return qs;
}
function renderBank(){
 var el=$("tab-bank");
 var html='<p class="sub">البنك الجاهز: '+BANK.length+' سؤالًا في اللغة العربية والتاريخ والجغرافيا بثلاثة مستويات. '+
  'أسئلة المعلم المضافة: <b>'+store.custom.length+'</b> — تظهر أولًا في بوابات الألعاب.</p>';
 if(!store.custom.length)html+='<p class="note">لا أسئلة مضافة بعد. أضفها من معالج إعداد الأسئلة أو يدويًا من الأسفل.</p>';
 store.custom.forEach(function(q,i){
  html+='<div class="qitem"><b>'+(i+1)+'. '+esc(q.q)+'</b><br>'+
   q.opts.map(function(o,j){return (j===q.ans?"✓ ":"")+esc(o);}).join(" • ")+
   '<br><small>'+esc(q.subject||"")+(q.exp?" — "+esc(q.exp):"")+'</small>'+
   '<div class="acts"><button class="btn ghost" data-del="'+i+'">حذف</button></div></div>';
 });
 html+='<h3>إضافة سؤال يدويًا</h3>'+
 '<label class="f">نص السؤال</label><input type="text" id="mq" placeholder="اكتب السؤال">'+
 '<div class="frow"><div><label class="f">الخيار الأول</label><input type="text" id="mo1"></div>'+
 '<div><label class="f">الخيار الثاني</label><input type="text" id="mo2"></div></div>'+
 '<div class="frow"><div><label class="f">الخيار الثالث</label><input type="text" id="mo3"></div>'+
 '<div><label class="f">الخيار الرابع</label><input type="text" id="mo4"></div></div>'+
 '<div class="frow"><div><label class="f">رقم الإجابة الصحيحة</label><select id="mans"><option>1</option><option>2</option><option>3</option><option>4</option></select></div>'+
 '<div><label class="f">المادة / الدرس</label><input type="text" id="msub" placeholder="مثال: اللغة العربية"></div></div>'+
 '<label class="f">شرح الإجابة</label><input type="text" id="mexp" placeholder="لماذا هذه الإجابة صحيحة؟">'+
 '<div class="acts"><button class="btn" id="mAdd">أضف السؤال</button>'+
 '<button class="btn ghost" id="bankExport">انسخ أسئلة المعلم</button>'+
 '<button class="btn rose" id="bankClear">حذف كل أسئلة المعلم</button></div>';
 el.innerHTML=html;
 el.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){
  store.custom.splice(+b.dataset.del,1);save();renderBank();toast("حُذف السؤال");};});
 $("mAdd").onclick=function(){
  var q=$("mq").value.trim(),os=[$("mo1").value.trim(),$("mo2").value.trim(),$("mo3").value.trim(),$("mo4").value.trim()];
  if(!q||os.some(function(o){return !o;})){toast("أكمل السؤال والخيارات الأربعة");return;}
  store.custom.push({q:q,opts:os,ans:+$("mans").value-1,exp:$("mexp").value.trim(),
   subject:$("msub").value.trim()||"درس المعلم",level:2,hint:"فكّر بهدوء وراجع الدرس."});
  save();renderBank();toast("أُضيف السؤال إلى البنك");};
 $("bankExport").onclick=function(){
  copyText(store.custom.map(qToLine).join("\n"),"نُسخت أسئلة المعلم — الصقها في أي مكان لحفظها أو مشاركتها");};
 $("bankClear").onclick=function(){
  if(!store.custom.length)return;
  if(!this.dataset.arm){this.dataset.arm="1";
   this.textContent="اضغط مجددًا لتأكيد حذف "+store.custom.length+" سؤالًا";return;}
  store.custom=[];save();renderBank();toast("حُذفت أسئلة المعلم");};
}
function renderResults(){
 var el=$("tab-results");
 if(!store.results.length){el.innerHTML='<p class="note">لا نتائج مسجلة بعد. أكمل جولة واحدة وستظهر نتيجتها هنا.</p>';return;}
 var html='<div style="overflow:auto"><table><tr><th>الطالب / الفريقان</th><th>اللعبة</th><th>النقاط</th><th>صحيحة</th><th>خاطئة</th><th>الوقت</th><th>التاريخ</th></tr>';
 store.results.forEach(function(r){
  html+='<tr><td>'+esc(r.name)+'</td><td>'+esc(r.gameName)+'</td><td><b>'+r.score+'</b></td><td>'+r.correct+
   '</td><td>'+r.wrong+'</td><td>'+r.secs+' ث</td><td>'+new Date(r.date).toLocaleDateString("ar-EG")+'</td></tr>';});
 html+='</table></div><div class="acts"><button class="btn" id="resCsv">تنزيل النتائج CSV</button>'+
  '<button class="btn rose" id="resClear">مسح كل النتائج</button></div>';
 el.innerHTML=html;
 $("resCsv").onclick=function(){
  var csv="الاسم,اللعبة,النقاط,صحيحة,خاطئة,الوقت بالثواني,التاريخ\n"+store.results.map(function(r){
   return [r.name,r.gameName,r.score,r.correct,r.wrong,r.secs,r.date].map(function(v){
    return '"'+String(v).replace(/"/g,'""')+'"';}).join(",");}).join("\n");
  downloadBlob(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),"barq-results.csv");};
 $("resClear").onclick=function(){
  if(!this.dataset.arm){this.dataset.arm="1";this.textContent="اضغط مجددًا لتأكيد مسح كل النتائج";return;}
  store.results=[];save();renderResults();toast("مُسحت النتائج");};
}
function downloadBlob(blob,name){var a=document.createElement("a");
 a.download=name;a.href=URL.createObjectURL(blob);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);},4000);}
function renderExport(){
 var el=$("tab-export");
 el.innerHTML=
 '<h3>تصدير الحزمة</h3><p class="sub">ملف واحد بلا موارد خارجية يعمل بلا إنترنت، وحزمة SCORM 1.2 جاهزة للرفع إلى منصة التعلم، وتشمل أسئلة المعلم الحالية.</p>'+
 '<div class="acts"><button class="btn" id="expHtml">تنزيل HTML5 (ملف واحد)</button>'+
 '<button class="btn teal" id="expScorm">تنزيل حزمة SCORM 1.2</button></div>'+
 '<h3 style="margin-top:22px">إعدادات اللعب</h3>'+
 '<label class="f">فرصة ثانية بتلميح عند الخطأ</label><select id="setSecond">'+
  '<option value="1"'+(store.settings.secondChance?" selected":"")+'>مفعّلة</option>'+
  '<option value="0"'+(!store.settings.secondChance?" selected":"")+'>معطّلة</option></select>'+
 '<label class="f">مؤقّت السؤال (ثانية)</label><select id="setTime">'+
  [20,30,45,60].map(function(n){return '<option'+(store.settings.qTime===n?" selected":"")+'>'+n+'</option>';}).join("")+'</select>'+
 '<label class="f">الصوت</label><select id="setSound">'+
  '<option value="1"'+(store.settings.sound?" selected":"")+'>يعمل</option>'+
  '<option value="0"'+(!store.settings.sound?" selected":"")+'>صامت</option></select>'+
 '<div class="acts"><button class="btn" id="setSave">حفظ الإعدادات</button></div>'+
 '<h3 style="margin-top:22px">روابط الدمج في موقعك</h3>'+
 '<p class="sub">افتح لعبة مباشرة بمعامل <b dir="ltr">?game=sindbad</b>، أو ادمجها بإطار <b dir="ltr">?embed=1&amp;game=compass</b>. '+
 'تُرسل النتائج إلى الصفحة الأب عبر postMessage، وتتوفر قائمة الألعاب في <b dir="ltr">window.BARQ_GAMES</b>.</p>'+
 '<pre class="fmt">'+GAMES.map(function(g){return "?game="+g.id;}).join("\n")+'</pre>';
 $("expHtml").onclick=function(){
  downloadBlob(new Blob([standaloneHTML()],{type:"text/html;charset=utf-8"}),"barq-legends.html");
  toast("نُزّل ملف HTML5 المستقل");};
 $("expScorm").onclick=function(){
  downloadBlob(makeScormZip(),"barq-legends-scorm12.zip");
  toast("نُزّلت حزمة SCORM 1.2 — ارفعها كما هي إلى منصتك");};
 $("setSave").onclick=function(){
  store.settings.secondChance=$("setSecond").value==="1";
  store.settings.qTime=+$("setTime").value;
  store.settings.sound=$("setSound").value==="1";
  save();syncSound();toast("حُفظت الإعدادات");};
}
function standaloneHTML(){
 var clone=document.documentElement.cloneNode(true);
 var seed=document.createElement("script");
 seed.textContent="try{localStorage.setItem("+JSON.stringify(LS_KEY)+","+
  JSON.stringify(JSON.stringify(store))+");}catch(e){}";
 clone.querySelector("head").appendChild(seed);
 return "<!doctype html>\n"+clone.outerHTML;
}
/* minimal stored-ZIP writer for SCORM export */
var CRC_TABLE=null;
function crc32(bytes){
 if(!CRC_TABLE){CRC_TABLE=[];for(var n=0;n<256;n++){var c=n;
  for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC_TABLE[n]=c>>>0;}}
 var crc=0xFFFFFFFF;
 for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&255]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0;
}
function makeZip(files){
 var enc=new TextEncoder(),chunks=[],central=[],offset=0;
 files.forEach(function(f){
  var name=enc.encode(f.name),data=typeof f.data==="string"?enc.encode(f.data):f.data;
  var crc=crc32(data);
  var head=new DataView(new ArrayBuffer(30));
  head.setUint32(0,0x04034b50,true);head.setUint16(4,20,true);
  head.setUint16(8,0,true);head.setUint32(14,crc,true);
  head.setUint32(18,data.length,true);head.setUint32(22,data.length,true);
  head.setUint16(26,name.length,true);
  chunks.push(new Uint8Array(head.buffer),name,data);
  var cen=new DataView(new ArrayBuffer(46));
  cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);
  cen.setUint32(16,crc,true);cen.setUint32(20,data.length,true);cen.setUint32(24,data.length,true);
  cen.setUint16(28,name.length,true);cen.setUint32(42,offset,true);
  central.push(new Uint8Array(cen.buffer),name);
  offset+=30+name.length+data.length;
 });
 var cenSize=central.reduce(function(a,c){return a+c.length;},0);
 var end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);
 end.setUint16(10,files.length,true);end.setUint32(12,cenSize,true);
 end.setUint32(16,offset,true);
 return new Blob(chunks.concat(central,[new Uint8Array(end.buffer)]),{type:"application/zip"});
}
function makeScormZip(){
 var manifest='<?xml version="1.0" encoding="UTF-8"?>\n'+
 '<manifest identifier="barq-legends" version="1.2" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" '+
 'xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">\n'+
 '<organizations default="org"><organization identifier="org"><title>ألعاب الأساطير والقراصنة والكنز</title>'+
 '<item identifier="item1" identifierref="res1"><title>الأساطير والقراصنة والكنز</title></item>'+
 '</organization></organizations>\n'+
 '<resources><resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="index.html">'+
 '<file href="index.html"/></resource></resources>\n</manifest>';
 return makeZip([{name:"imsmanifest.xml",data:manifest},{name:"index.html",data:standaloneHTML()}]);
}

/* ============ public API & URL params ============ */
window.BARQ_GAMES={
 version:"1.0.0",
 pack:"legends-pirates-treasure",
 games:GAMES.map(function(g){return{id:g.id,name:g.name,mechanic:g.mech,category:g.cat};}),
 start:function(id,opts){opts=opts||{};
  if(opts.free){startGame(id,{free:true});return true;}
  var g=gameById(id);if(!g)return false;
  showStory(g,function(){startGame(id,opts);});return true;},
 questions:function(){return BANK.length+store.custom.length;}
};
(function init(){
 syncSound();renderGrid();dailyChallenge();
 var params=new URLSearchParams(location.search);
 var gid=params.get("game");
 if(params.get("embed")==="1"){document.querySelector(".hero").style.display="none";}
 if(gid&&gameById(gid)){
  if(params.get("free")==="1")startGame(gid,{free:true});
  else openSetup(gid,false);
 }
 post("barq:ready",{games:window.BARQ_GAMES.games.map(function(g){return g.id;})});
})();