/* برق — عبارات تشجيع عربية تظهر كفقاعة، مع الصوت */
(function (global) {
  'use strict';
  var GOOD = ['أحسنت! ', 'رائع! ', 'ممتاز! ', 'إجابة صحيحة! ', 'واصل التألق! ', 'عبقري! ', 'برافو عليك! ', 'مذهل! '];
  var TRY = ['لا بأس، حاول مجددًا ', 'قريب! ركّز أكثر ', 'المحاولة أول التعلم ', 'ستصيب في المرة القادمة '];
  function toast(text, kind) {
    var t = document.createElement('div');
    t.textContent = text;
    t.style.cssText = 'position:fixed;top:70px;right:50%;transform:translateX(50%) scale(.6);z-index:99;' +
      'background:' + (kind === 'good' ? '#1e9e5a' : '#b08968') + ';color:#fff;font-weight:800;font-size:18px;' +
      'padding:12px 26px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:0;transition:all .25s ease;font-family:inherit';
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = '1'; t.style.transform = 'translateX(50%) scale(1)'; });
    setTimeout(function () { t.style.opacity = '0'; t.style.transform = 'translateX(50%) scale(.8)'; }, 1400);
    setTimeout(function () { t.remove(); }, 1750);
  }
  global.BarqCheer = {
    good: function () { toast(GOOD[Math.floor(Math.random() * GOOD.length)], 'good'); if (global.BarqSound) BarqSound.correct(); },
    tryAgain: function () { toast(TRY[Math.floor(Math.random() * TRY.length)], 'try'); if (global.BarqSound) BarqSound.wrong(); }
  };
})(window);
