/* برق — أصوات بسيطة عبر WebAudio، بلا ملفات، مع زر كتم */
(function (global) {
  'use strict';
  var ctx = null, muted = localStorage.getItem('barq-games-muted') === '1';
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    return ctx;
  }
  function tone(freq, t0, dur, type, gain) {
    if (muted) return;
    var a = ac(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, a.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, a.currentTime + t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
  }
  global.BarqSound = {
    isMuted: function () { return muted; },
    toggle: function () { muted = !muted; localStorage.setItem('barq-games-muted', muted ? '1' : '0'); return muted; },
    click: function () { tone(660, 0, 0.08, 'triangle', 0.07); },
    tick: function () { tone(880, 0, 0.05, 'square', 0.04); },
    correct: function () { tone(523, 0, 0.12, 'sine'); tone(784, 0.1, 0.18, 'sine'); },
    wrong: function () { tone(196, 0, 0.25, 'sawtooth', 0.08); },
    end: function () { tone(880,0,0.18,'square',0.09); tone(660,0.2,0.18,'square',0.09); tone(440,0.4,0.4,'square',0.09); },
    win: function () { tone(523, 0, 0.12); tone(659, 0.12, 0.12); tone(784, 0.24, 0.12); tone(1046, 0.36, 0.25); }
  };
  // زر كتم موحد
  global.BarqSound.button = function () {
    var b = document.createElement('button');
    b.className = 'btn ghost';
    b.style.cssText = 'padding:6px 12px;font-size:12.5px;border-radius:999px';
    function paint() { b.innerHTML = (muted ? '<svg width="16" height="16" viewBox="0 0 24 24" style="vertical-align:middle;margin-inline-end:5px"><path d="M3 9v6h4l5 4V5L7 9z" fill="#1a3a6b"/><path d="M16 9l6 6M22 9l-6 6" stroke="#d64545" stroke-width="2"/></svg>الصوت مكتوم' : '<svg width="16" height="16" viewBox="0 0 24 24" style="vertical-align:middle;margin-inline-end:5px"><path d="M3 9v6h4l5 4V5L7 9z" fill="#1a3a6b"/><path d="M16 8a5 5 0 010 8M18.5 5a9 9 0 010 14" stroke="#1a3a6b" stroke-width="2" fill="none"/></svg>الصوت يعمل'); }
    b.addEventListener('click', function () { global.BarqSound.toggle(); paint(); });
    paint();
    return b;
  };
})(window);
