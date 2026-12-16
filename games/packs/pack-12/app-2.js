'use strict';
/* ================= واجهة البداية والمعلم والنتائج ================= */
var mode='solo', activeCat='الكل';
function setMode(m){
  mode=m;
  $('modeSolo').classList.toggle('active',m==='solo');
  $('modeGroup').classList.toggle('active',m==='group');
  $('fieldStudent').classList.toggle('hidden',m!=='solo');
  $('fieldTeamA').classList.toggle('hidden',m!=='group');
  $('fieldTeamB').classList.toggle('hidden',m!=='group');
  $('fieldAnswerTimer').classList.toggle('hidden',m!=='group');
}
$('modeSolo').onclick=function(){setMode('solo');};
$('modeGroup').onclick=function(){setMode('group');};

function renderCats(){
  var box=$('cats');box.innerHTML='';
  CATS.forEach(function(c){
    var b=document.createElement('button');b.type='button';b.textContent=c;
    if(c===activeCat)b.classList.add('active');
    b.onclick=function(){activeCat=c;renderCats();renderGrid();};
    box.appendChild(b);
  });
}
function renderGrid(){
  var grid=$('gameGrid');grid.innerHTML='';
  GAMES.filter(function(g){return activeCat==='الكل'||g.cat===activeCat;}).forEach(function(g){
    var card=document.createElement('article');card.className='gameCard';
    var cv=document.createElement('canvas');cv.width=480;cv.height=270;cv.setAttribute('aria-hidden','true');
    drawThumb(cv.getContext('2d'),g.id,480,270);
    var body=document.createElement('div');body.className='body';
    body.innerHTML='<span class="cat">'+esc(g.cat)+'</span><h4>'+esc(g.title)+'</h4><p>'+esc(g.desc)+'</p><div class="ctrl">'+esc(g.how)+'</div>';
    var btn=document.createElement('button');btn.type='button';btn.className='btn primary';btn.textContent='العب الآن';
    btn.onclick=function(){startRound(g.id);};
    body.appendChild(btn);
    card.appendChild(cv);card.appendChild(body);grid.appendChild(card);
  });
}

/* المعلم */
function openModal(id){$(id).classList.remove('hidden');}
function closeModal(id){$(id).classList.add('hidden');}
document.querySelectorAll('[data-close]').forEach(function(b){b.onclick=function(){closeModal(b.getAttribute('data-close'));};});
document.querySelectorAll('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m&&m.id!=='confirmModal')m.classList.add('hidden');});});
$('btnTeacherTop').onclick=function(){openModal('teacherModal');renderQList();$('exportText').value=questionsToText(bank);};
$('btnResultsTop').onclick=function(){renderResults();openModal('resultsModal');};
$('teacherTabs').addEventListener('click',function(e){
  var b=e.target.closest('button[data-tab]');if(!b)return;
  document.querySelectorAll('#teacherTabs button').forEach(function(x){x.classList.toggle('active',x===b);});
  document.querySelectorAll('[data-pane]').forEach(function(p){p.classList.toggle('hidden',p.getAttribute('data-pane')!==b.getAttribute('data-tab'));});
  if(b.getAttribute('data-tab')==='export')$('exportText').value=questionsToText(bank);
  if(b.getAttribute('data-tab')==='list')renderQList();
});
function showTeacherTab(tab){document.querySelector('#teacherTabs button[data-tab="'+tab+'"]').click();}
function renderQList(){
  var search=($('qSearch').value||'').trim(), lvl=parseInt($('qFilterLevel').value,10);
  var list=bank.filter(function(q){return(!lvl||q.level===lvl)&&(!search||q.q.indexOf(search)>=0);});
  $('qCount').textContent='يعرض '+list.length+' من '+bank.length+' سؤالًا في البنك المشترك.';
  var box=$('qList');box.innerHTML='';
  if(!list.length){box.innerHTML='<p class="msg info">لا أسئلة مطابقة. جرّب بحثًا آخر أو أضف سؤالًا من تبويب «إضافة / تحرير».</p>';return;}
  list.forEach(function(q){
    var d=document.createElement('div');d.className='qItem';
    d.innerHTML='<b>'+esc(q.q)+'</b><div class="meta">المستوى: '+levelName(q.level)+' — الإجابة الصحيحة: '+esc(q.choices[q.answer])+'<br>الاختيارات: '+q.choices.map(esc).join('، ')+(q.explanation?'<br>الشرح: '+esc(q.explanation):'')+'</div>';
    var acts=document.createElement('div');acts.className='acts';
    var be=document.createElement('button');be.type='button';be.className='btn small';be.textContent='تحرير';
    be.onclick=function(){fillEdit(q);showTeacherTab('edit');};
    var bd=document.createElement('button');bd.type='button';bd.className='btn small danger';bd.textContent='حذف';
    bd.onclick=function(){
      askConfirm('حذف السؤال','سيُحذف هذا السؤال من البنك المشترك نهائيًا: «'+q.q+'»').then(function(ok){
        if(!ok)return;
        bank=bank.filter(function(x){return x.id!==q.id;});saveBank();renderQList();toast('حُذف السؤال.');
      });
    };
    acts.appendChild(be);acts.appendChild(bd);d.appendChild(acts);box.appendChild(d);
  });
}
$('qSearch').addEventListener('input',renderQList);
$('qFilterLevel').addEventListener('change',renderQList);
function fillEdit(q){
  $('editId').value=q?q.id:'';$('fQ').value=q?q.q:'';
  for(var i=0;i<4;i++)$('fC'+i).value=q&&q.choices[i]?q.choices[i]:'';
  $('fAnswer').value=q?String(q.answer):'0';
  $('fLevel').value=q?String(q.level):'2';
  $('fExplain').value=q?q.explanation:'';
  $('editMsg').innerHTML='';
}
$('btnNewQ').onclick=function(){fillEdit(null);};
$('btnSaveQ').onclick=function(){
  var choices=[0,1,2,3].map(function(i){return $('fC'+i).value.trim();}).filter(Boolean);
  var answer=parseInt($('fAnswer').value,10);
  var problems=[];
  if(!$('fQ').value.trim())problems.push('نص السؤال فارغ.');
  if(choices.length<2)problems.push('أدخل اختيارين على الأقل.');
  if(answer>=choices.length)problems.push('الإجابة الصحيحة المحددة لا يقابلها اختيار مكتوب.');
  if(problems.length){$('editMsg').innerHTML='<p class="msg err">'+esc(problems.join('\n'))+'</p>';return;}
  var data={id:$('editId').value||uid(),q:$('fQ').value.trim(),choices:choices,answer:answer,explanation:$('fExplain').value.trim(),level:parseInt($('fLevel').value,10)};
  var idx=bank.findIndex(function(x){return x.id===data.id;});
  if(idx>=0)bank[idx]=data;else bank.push(data);
  saveBank();
  $('editMsg').innerHTML='<p class="msg ok">حُفظ السؤال في البنك المشترك ('+bank.length+' سؤالًا الآن) وسيظهر في كل ألعاب الحزمة.</p>';
  fillEdit(null);renderQList();
};
$('promptText').value=PROMPT_TEXT;
$('btnCopyPrompt').onclick=function(){copyText(PROMPT_TEXT,'نُسخ البرومبت. الصقه في أي ذكاء اصطناعي مع اسم درسك.');};
function doImport(text){
  var parsed=parseQuestions(text);
  var replace=document.querySelector('input[name=importMode]:checked').value==='replace';
  var box=$('importMsg');
  if(!parsed.questions.length){
    box.innerHTML='<p class="msg err">لم يُدرج أي سؤال.\n'+esc(parsed.errors.join('\n'))+'</p>';
    return;
  }
  function apply(){
    if(replace)bank=parsed.questions;else bank=bank.concat(parsed.questions);
    saveBank();renderQList();$('exportText').value=questionsToText(bank);
    var msg='أُدرج '+parsed.questions.length+' سؤالًا '+(replace?'بدل الأسئلة السابقة':'إلى البنك')+'، وأصبح في البنك '+bank.length+' سؤالًا.';
    if(parsed.errors.length)msg+='\nتُخطّي '+parsed.errors.length+' مقطعًا فيه مشكلة:\n'+parsed.errors.join('\n');
    box.innerHTML='<p class="msg '+(parsed.errors.length?'info':'ok')+'">'+esc(msg)+'</p>';
    toast('أُدرج '+parsed.questions.length+' سؤالًا في البنك المشترك.');
  }
  if(replace){
    askConfirm('استبدال كل الأسئلة','سيُحذف '+bank.length+' سؤالًا حاليًا ويحل محلها '+parsed.questions.length+' سؤالًا جديدًا. هل تتابع؟').then(function(ok){if(ok)apply();else box.innerHTML='<p class="msg info">أُلغي الاستبدال وبقيت الأسئلة الحالية كما هي.</p>';});
  }else apply();
}
$('btnImport').onclick=function(){doImport($('importText').value);};
$('importFile').addEventListener('change',function(e){
  var f=e.target.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){$('importText').value=String(r.result||'');doImport($('importText').value);};
  r.onerror=function(){$('importMsg').innerHTML='<p class="msg err">تعذّرت قراءة الملف. تأكد أنه ملف نصي ثم حاول مرة أخرى.</p>';};
  r.readAsText(f,'UTF-8');
  e.target.value='';
});
$('btnCopyExport').onclick=function(){$('exportText').value=questionsToText(bank);copyText($('exportText').value,'نُسخت أسئلة البنك كلها.');};
$('btnDownloadExport').onclick=function(){
  downloadBlob(new Blob(['\ufeff'+questionsToText(bank)],{type:'text/plain;charset=utf-8'}),'barq-questions.txt');
  $('exportMsg').innerHTML='<p class="msg ok">نُزّل ملف الأسئلة. يمكن استيراده من تبويب «إدراج جماعي» في أي جهاز.</p>';
};
$('btnResetBank').onclick=function(){
  askConfirm('استعادة الأسئلة الجاهزة','ستُحذف أسئلة البنك الحالية ('+bank.length+') وتعود أسئلة اللغة العربية الجاهزة ('+SEED.length+'). هل تتابع؟').then(function(ok){
    if(!ok)return;
    bank=SEED.map(normalizeQuestion);saveBank();renderQList();$('exportText').value=questionsToText(bank);
    $('exportMsg').innerHTML='<p class="msg ok">استُعيدت الأسئلة الجاهزة.</p>';
  });
};

/* النتائج */
function renderResults(){
  var rows=loadResults(),body=$('resultsBody');body.innerHTML='';
  $('resultsEmpty').classList.toggle('hidden',rows.length>0);
  rows.slice().reverse().forEach(function(r){
    var tr=document.createElement('tr');
    tr.innerHTML='<td><b>'+esc(r.name)+'</b></td><td>'+esc(r.game)+'</td><td>'+r.score+'</td><td>'+r.correct+'</td><td>'+r.wrong+'</td><td>'+r.seconds+' ث</td><td>'+esc(r.date)+'</td>';
    body.appendChild(tr);
  });
}
$('btnCsv').onclick=function(){
  var rows=loadResults();
  var csv='الاسم,اللعبة,النقاط,صحيحة,خاطئة,الوقت بالثواني,التاريخ\n'+rows.map(function(r){
    return [r.name,r.game,r.score,r.correct,r.wrong,r.seconds,r.date].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');
  }).join('\n');
  downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),'barq-results.csv');
};
$('btnClearResults').onclick=function(){
  askConfirm('مسح سجل النتائج','سيُمسح سجل النتائج كله من هذا الجهاز ولا يمكن التراجع. هل تتابع؟').then(function(ok){
    if(!ok)return;saveResults([]);renderResults();toast('مُسح سجل النتائج.');
  });
};