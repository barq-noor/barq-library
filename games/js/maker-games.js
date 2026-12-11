/* برق — مكتبة الألعاب المتاحة في الصانع
   كل مدخل يوصف كيف يُبنى: عائلة العرض، ووصف قصير، والصور التي يحتاجها، وأقل عدد أسئلة.
   المعرّفات هنا هي نفس معرّفات محرّكات scorm.js وscorm2.js وscorm3.js حرفياً.
   الأيقونات SVG مرسومة هنا لا رموزاً تعبيرية، لتعمل على ويندوز ٧ وأي جهاز. */
(function (global) {
  'use strict';

  var BLUE = '#12294d', YEL = '#ffd22e', GOLD = '#c98a00';

  function svg(inner, extra) {
    return '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" ' + (extra || '') + '>' + inner + '</svg>';
  }

  var ICONS = {
    bolt: svg('<path d="M13 2 L5 13 h5 l-1 9 8-11 h-5 z" fill="' + YEL + '" stroke="' + BLUE + '" stroke-width="1.2"/>'),
    map: svg('<rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="#e8f0fb" stroke="' + BLUE + '" stroke-width="1.6"/>' +
      '<path d="M7 9 l3 6 M12 8 l4 7" stroke="#9bb4d6" stroke-width="1.4" fill="none"/>' +
      '<path d="M15 10 l3 3 M18 10 l-3 3" stroke="' + GOLD + '" stroke-width="1.8"/>'),
    lock: svg('<rect x="4" y="10" width="16" height="11" rx="2.5" fill="' + BLUE + '"/>' +
      '<path d="M8 10 V7.5 a4 4 0 0 1 8 0 V10" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<circle cx="12" cy="15.5" r="1.7" fill="' + YEL + '"/>'),
    search: svg('<circle cx="10.5" cy="10.5" r="6" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<path d="M15 15 L21 21" stroke="' + BLUE + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="10.5" cy="10.5" r="2.2" fill="' + YEL + '"/>'),
    compass: svg('<circle cx="12" cy="12" r="9" fill="#fff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
      '<path d="M15.5 8.5 L13.6 13.6 8.5 15.5 10.4 10.4 Z" fill="' + GOLD + '"/>'),
    crown: svg('<path d="M4 17 h16 l1.5-8-5 3-4.5-6-4.5 6-5-3 z" fill="' + YEL + '" stroke="' + BLUE + '" stroke-width="1.4"/>' +
      '<rect x="4" y="17.5" width="16" height="3" rx="1" fill="' + BLUE + '"/>'),
    cage: svg('<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<path d="M8 3 V21 M12 3 V21 M16 3 V21" stroke="' + BLUE + '" stroke-width="1.3"/>' +
      '<circle cx="12" cy="12" r="2" fill="' + YEL + '"/>'),
    car: svg('<path d="M3 15 h18 v3 h-18 z" fill="' + BLUE + '"/>' +
      '<path d="M6 15 l2-5 h8 l2 5 z" fill="#2a5298"/>' +
      '<circle cx="7.5" cy="18.5" r="2" fill="#333"/><circle cx="16.5" cy="18.5" r="2" fill="#333"/>' +
      '<circle cx="12" cy="11" r="1.4" fill="' + YEL + '"/>'),
    plane: svg('<path d="M12 2 L14 11 L22 14 L14 15 L12 22 L10 15 L2 14 L10 11 Z" fill="' + BLUE + '"/>' +
      '<circle cx="12" cy="12" r="1.6" fill="' + YEL + '"/>'),
    tank: svg('<rect x="3" y="13" width="15" height="5" rx="1.5" fill="' + BLUE + '"/>' +
      '<rect x="6" y="9" width="8" height="4" rx="1.5" fill="#2a5298"/>' +
      '<path d="M14 10 h7" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      '<circle cx="6" cy="19" r="1.8" fill="#333"/><circle cx="11" cy="19" r="1.8" fill="#333"/><circle cx="16" cy="19" r="1.8" fill="#333"/>'),
    rope: svg('<path d="M3 17 C7 8, 17 8, 21 17" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="3" cy="17" r="2" fill="' + BLUE + '"/><circle cx="21" cy="17" r="2" fill="' + BLUE + '"/>'),
    ball: svg('<circle cx="12" cy="12" r="9" fill="#fff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
      '<path d="M12 7 l4 3 -1.5 4.5 h-5 L8 10 z" fill="' + BLUE + '"/>'),
    pin: svg('<path d="M12 3 a4 4 0 0 1 4 4 c0 3-1.5 4-1.5 6 h-5 C9.5 11 8 10 8 7 a4 4 0 0 1 4-4z" fill="#fff" stroke="' + BLUE + '" stroke-width="1.7"/>' +
      '<path d="M9.5 13 h5 l0.8 8 h-6.6 z" fill="' + BLUE + '"/>' +
      '<path d="M10 5 h4" stroke="' + GOLD + '" stroke-width="1.6"/>'),
    basket: svg('<circle cx="12" cy="12" r="9" fill="' + GOLD + '" stroke="' + BLUE + '" stroke-width="1.6"/>' +
      '<path d="M3 12 h18 M12 3 v18 M6 6 a12 12 0 0 0 0 12 M18 6 a12 12 0 0 1 0 12" stroke="' + BLUE + '" stroke-width="1.2" fill="none"/>'),
    tower: svg('<rect x="5" y="15" width="14" height="4" fill="' + BLUE + '"/>' +
      '<rect x="7" y="10" width="10" height="4" fill="#2a5298"/>' +
      '<rect x="9" y="5" width="6" height="4" fill="' + YEL + '"/>'),
    palm: svg('<path d="M12 21 V11" stroke="' + GOLD + '" stroke-width="2.4"/>' +
      '<path d="M12 11 C8 6, 4 8, 3 10 C7 9, 10 10, 12 11 C12 6, 16 5, 19 6 C16 8, 14 9, 12 11 Z" fill="#1e9e5a"/>' +
      '<circle cx="12" cy="12" r="1.6" fill="' + GOLD + '"/>'),
    check: svg('<circle cx="12" cy="12" r="9" fill="#1e9e5a"/><path d="M7.5 12.5 l3 3 6-7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>'),
    grid: svg('<rect x="3" y="3" width="18" height="18" rx="2.5" fill="#fff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
      '<path d="M9 3 V21 M15 3 V21 M3 9 H21 M3 15 H21" stroke="' + BLUE + '" stroke-width="1.2"/>' +
      '<rect x="3.6" y="3.6" width="4.8" height="4.8" fill="' + YEL + '"/>'),
    rocket: svg('<path d="M12 2 c4 3 5 7 5 11 l-5 4 -5-4 c0-4 1-8 5-11z" fill="' + BLUE + '"/>' +
      '<circle cx="12" cy="10" r="2" fill="' + YEL + '"/>' +
      '<path d="M9 17 l-2 5 4-2 M15 17 l2 5 -4-2" fill="' + GOLD + '"/>'),
    letters: svg('<rect x="3" y="4" width="18" height="16" rx="3" fill="#fff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
      '<path d="M8 16 L12 8 L16 16 M9.6 13.5 h4.8" stroke="' + BLUE + '" stroke-width="1.9" fill="none"/>'),
    numbers: svg('<rect x="3" y="3" width="8" height="8" rx="2" fill="' + YEL + '"/>' +
      '<rect x="13" y="3" width="8" height="8" rx="2" fill="#2a5298"/>' +
      '<rect x="3" y="13" width="8" height="8" rx="2" fill="#2a5298"/>' +
      '<rect x="13" y="13" width="8" height="8" rx="2" fill="' + YEL + '"/>'),
    swords: svg('<path d="M4 3 l7 7 -2 2 -7-7 z" fill="' + BLUE + '"/><path d="M20 3 l-7 7 2 2 7-7 z" fill="#2a5298"/>' +
      '<path d="M7 15 l4 4 M17 15 l-4 4" stroke="' + GOLD + '" stroke-width="2.4" stroke-linecap="round"/>'),
    trophy: svg('<path d="M7 4 h10 v5 a5 5 0 0 1 -10 0 z" fill="' + YEL + '" stroke="' + BLUE + '" stroke-width="1.4"/>' +
      '<path d="M7 5 H4 v2 a3 3 0 0 0 3 3 M17 5 h3 v2 a3 3 0 0 1 -3 3" fill="none" stroke="' + BLUE + '" stroke-width="1.4"/>' +
      '<rect x="10.5" y="14" width="3" height="4" fill="' + BLUE + '"/><rect x="7" y="18" width="10" height="3" rx="1" fill="' + BLUE + '"/>'),
    handshake: svg('<path d="M2 12 l5-4 5 3 5-3 5 4" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<circle cx="7" cy="15" r="2.2" fill="' + YEL + '"/><circle cx="17" cy="15" r="2.2" fill="' + GOLD + '"/>')
  };

  var MAPS = [
    'map_muscat.png', 'map_dhofar.png', 'map_ad_dakhiliyah.png', 'map_al_batinah_north.png',
    'map_ash_sharqiyah_north.png', 'map_ash_sharqiyah_south.png', 'map_ad_dhahirah.png',
    'map_al_wusta.png', 'map_al_buraymi.png', 'map_musandam.png'
  ];
  var OMAN = ['nizwa.jpg', 'wadishab.jpg', 'jebelshams.jpg', 'wahiba.jpg', 'sur.jpg', 'bahla.jpg',
    'jabrin.jpg', 'rustaq.jpg', 'mosque.jpg', 'misfat.jpg', 'sohar.jpg', 'khanjar.jpg'];

  var GAMES = [
    /* ---- مغامرات وقصص ---- */
    { id: 'treasure', fam: 'adv', name: 'كنز الأجداد', ic: 'map',
      ds: 'خريطة وكنز بين حصون عُمان ووديانها', imgs: OMAN, minQ: 3 },
    { id: 'escape', fam: 'adv', name: 'الهروب من الحصن', ic: 'lock',
      ds: 'افتح الأقفال قبل الفجر', imgs: OMAN, minQ: 3 },
    { id: 'mystery', fam: 'adv', name: 'لغز مخطوطة مطرح', ic: 'search',
      ds: 'اجمع الأدلة وحدّد الفاعل', imgs: OMAN, minQ: 3 },
    { id: 'map', fam: 'adv', name: 'رحلة محافظات عُمان', ic: 'compass',
      ds: 'محافظة جديدة مع كل إجابة صحيحة', imgs: MAPS, minQ: 3 },
    { id: 'arc_treasure', fam: 'adv', name: 'البحث عن الكنز', ic: 'map',
      ds: 'تتبّع الخريطة حتى صندوق الكنز', imgs: MAPS, minQ: 2 },
    { id: 'arc_pirate_oman', fam: 'adv', name: 'كنز القراصنة: عُمان', ic: 'compass',
      ds: 'أبحر بين مدن السلطنة واجمع قطع اللغز', imgs: [], minQ: 3 },
    { id: 'arc_pirate_pal', fam: 'adv', name: 'كنز القراصنة: فلسطين', ic: 'compass',
      ds: 'أبحر بين مدن فلسطين واجمع قطع اللغز', imgs: [], minQ: 3 },
    { id: 'arc_pirate_arab', fam: 'adv', name: 'كنز القراصنة: العواصم العربية', ic: 'compass',
      ds: 'أبحر بين العواصم العربية', imgs: [], minQ: 3 },
    { id: 'arc_story', fam: 'adv', name: 'حكاية الأميرة والقصر', ic: 'crown',
      ds: 'عربة نحو القصر قبل منتصف الليل', imgs: [], minQ: 3 },
    { id: 'arc_rescue', fam: 'adv', name: 'أنقذ الشخصية', ic: 'cage',
      ds: 'اكسر الأقفال قبل أن يمتلئ القفص', imgs: [], minQ: 3 },

    /* ---- حركة ورياضة ---- */
    { id: 'arc_race', fam: 'sport', name: 'سباق سيارات 3D', ic: 'car',
      ds: 'النيترو للإجابة الصحيحة، والخطأ يبطّئك', imgs: [], minQ: 3 },
    { id: 'arc_plane', fam: 'sport', name: 'معركة الطائرات', ic: 'plane',
      ds: 'كل إجابة صحيحة صاروخ يسقط الهدف', imgs: [], minQ: 3 },
    { id: 'arc_tank', fam: 'sport', name: 'ساحة الدبابات', ic: 'tank',
      ds: 'دبابتك ضد دبابة العدو', imgs: [], minQ: 3 },
    { id: 'arc_tug', fam: 'sport', name: 'شد الحبل', ic: 'rope',
      ds: 'اسحب الخصم بالإجابات الصحيحة', imgs: ['scene_tug.jpg'], minQ: 3 },
    { id: 'arc_penalty', fam: 'sport', name: 'ركلات الترجيح', ic: 'ball',
      ds: 'سدّد في الزاوية بالإجابة الصحيحة', imgs: ['scene_penalty.jpg'], minQ: 3 },
    { id: 'arc_bowl', fam: 'sport', name: 'البولينج', ic: 'pin',
      ds: 'الإجابة الصحيحة تُسقط كل الدبابيس', imgs: ['scene_bowl.jpg'], minQ: 3 },
    { id: 'arc_basket', fam: 'sport', name: 'كرة السلة', ic: 'basket',
      ds: 'الإجابة الصحيحة تدخل السلة', imgs: ['scene_basket.jpg'], minQ: 3 },
    { id: 'arc_tower', fam: 'sport', name: 'بناء البرج', ic: 'tower',
      ds: 'كل إجابة صحيحة تضيف دوراً', imgs: ['scene_tower.jpg'], minQ: 3 },
    { id: 'arc_dates', fam: 'sport', name: 'جني التمر', ic: 'palm',
      ds: 'التمرة في السلة مع كل إجابة صحيحة', imgs: ['scene_dates.jpg'], minQ: 3 },

    /* ---- سريعة ---- */
    { id: 'tf', fam: 'fast', name: 'صح أم خطأ', ic: 'check',
      ds: 'إجابة مقترحة لكل سؤال، احكم بسرعة', imgs: [], minQ: 3 },
    { id: 'cmap', fam: 'fast', name: 'خريطة المفاهيم', ic: 'map',
      ds: 'كل سؤال عقدة على خريطة تُضيء مع الإجابات', imgs: [], minQ: 3, own: true },
    { id: 'race', fam: 'fast', name: 'سباق ضد الروبوت', ic: 'rocket',
      ds: '٢٠ ثانية للسؤال، والروبوت يتقدّم', imgs: [], minQ: 3 },
    { id: 'hang', fam: 'fast', name: 'خمّن الكلمة', ic: 'letters',
      ds: 'تلميح وحروف ومحاولات — محرّك مصحَّح للعربية', imgs: [], minQ: 2, own: true },
    { id: 'arc_board', fam: 'fast', name: 'لوحة الأرقام', ic: 'numbers',
      ds: 'اختر رقماً واكشف الصورة المخبأة', imgs: ['nizwa.jpg', 'sur.jpg', 'mosque.jpg', 'bahla.jpg', 'wahiba.jpg', 'jebelshams.jpg'], minQ: 4 },

    /* ---- وضع جماعي ---- */
    { id: 'teams', fam: 'group', name: 'تحدي الفريقين', ic: 'swords',
      ds: 'فريقان أو أربعة، دور لكل فريق، ولوحة نقاط', imgs: [], minQ: 4, group: true }
  ];

  var BY_ID = {};
  GAMES.forEach(function (g) { BY_ID[g.id] = g; });

  global.MakerGames = {
    list: GAMES,
    byId: function (id) { return BY_ID[id] || null; },
    svg: function (key) { return ICONS[key] || ICONS.bolt; },
    icons: ICONS,
    families: {
      adv: 'مغامرات وقصص',
      sport: 'ألعاب حركة ورياضة',
      fast: 'ألعاب سريعة',
      group: 'وضع جماعي'
    }
  };
})(window);
