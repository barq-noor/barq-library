/* برق — مسار الذكاء الاصطناعي في الصانع
   طريقان: (١) برومبت جاهز ينسخه المعلم إلى أي روبوت مجاني ثم يلصق الجواب — بلا مفتاح.
            (٢) توليد مباشر بمفتاح المعلم من صفحة الصانع، والمفتاح يبقى في متصفحه.
   الملف js/llm.js نسخة حرفية من src/shared/llm.js في الأداة (NoorLLM)، ولا يستدعي chrome. */
(function (global) {
  'use strict';

  var LS_KEY = 'barq-maker-ai';
  var llmPromise = null;

  function loadLLM() {
    if (global.NoorLLM) return Promise.resolve(global.NoorLLM);
    if (llmPromise) return llmPromise;
    llmPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/llm.js';
      s.onload = function () { global.NoorLLM ? resolve(global.NoorLLM) : reject(new Error('لم يُحمّل محرّك الذكاء الاصطناعي.')); };
      s.onerror = function () { reject(new Error('تعذّر تحميل js/llm.js.')); };
      document.head.appendChild(s);
    });
    return llmPromise;
  }

  function readCfg() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveCfg(cfg) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  /* ---------- بناء البرومبت ---------- */
  function buildPrompt(o) {
    var subject = (o.subject || '').trim() || 'المادة';
    var grade = (o.grade || '').trim() || 'الصف';
    var topic = (o.topic || '').trim();
    var count = Math.max(1, Math.min(40, parseInt(o.count, 10) || 10));
    var notes = (o.notes || '').trim();
    var lines = [];
    lines.push('أنت تُعدّ أسئلة اختيار من متعدد لدرس مدرسي في سلطنة عُمان.');
    lines.push('المادة: ' + subject + '.');
    lines.push('الصف: ' + grade + '.');
    if (topic) lines.push('الدرس أو الموضوع: ' + topic + '.');
    lines.push('اكتب ' + count + ' سؤالاً مختلفاً عن بعضه.');
    lines.push('');
    lines.push('القواعد:');
    lines.push('١) كل سؤال له أربعة خيارات، واحد فقط صحيح، والباقي خطأ واضح لا يحتمل تأويلين.');
    lines.push('٢) نص السؤال كامل بذاته: لا تحُل إلى صفحة أو شكل أو جدول أو صورة، ولا تكتب «في الشكل المقابل».');
    lines.push('٣) لا أسئلة سطحية ولا مكرّرة، ولا خيارات مثل «كل ما سبق».');
    lines.push('٤) مستوى متوسط يناسب ' + grade + '، بلغة عربية فصيحة مبسطة.');
    lines.push('٥) الخيارات قصيرة ومتوازية في الطول، والصحيح لا يكون دائماً الأول ولا أطول الخيارات.');
    if (notes) lines.push('٦) ملاحظات المعلم: ' + notes);
    lines.push('');
    lines.push('أخرج JSON فقط بلا أي كلام قبله أو بعده، بهذا الشكل تماماً:');
    lines.push('{"title":"عنوان مختصر للنشاط","questions":[{"q":"نص السؤال","options":["الخيار الأول","الخيار الثاني","الخيار الثالث","الخيار الرابع"],"answer":0}]}');
    lines.push('حيث answer هو ترتيب الخيار الصحيح ويبدأ من ٠.');
    return lines.join('\n');
  }

  /* ---------- التوليد المباشر ---------- */
  function generate(cfg, prompt, onProgress) {
    return loadLLM().then(function (LLM) {
      if (!cfg.apiKey) throw new Error('لا يوجد مفتاح محفوظ. الصق مفتاحك أولاً، أو استخدم طريق البرومبت الجاهز بلا مفتاح.');
      var providers = LLM.PROVIDERS || {};
      var p = providers[cfg.provider] || providers.gemini || {};
      var model = (cfg.model || '').trim() || p.model;
      if (!model) throw new Error('حدّد النموذج.');
      return LLM.call({
        provider: cfg.provider || 'gemini',
        apiKey: cfg.apiKey,
        model: model,
        prompt: prompt,
        json: true,
        temperature: 0.6,
        timeoutMs: 90000,
        onProgress: onProgress
      });
    });
  }

  global.MakerAI = {
    loadLLM: loadLLM,
    readCfg: readCfg,
    saveCfg: saveCfg,
    buildPrompt: buildPrompt,
    generate: generate,
    clearCfg: function () { try { localStorage.removeItem(LS_KEY); } catch (e) {} }
  };
})(window);
