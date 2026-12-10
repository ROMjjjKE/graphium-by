
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';document.body.style.overflow=on?'hidden':'';}
  function open(){if(!d)return;d.classList.add('is-open');lock(true);if(b)b.setAttribute('aria-expanded','true');var f=d.querySelector('a');if(f)f.focus();}
  function close(){if(!d)return;d.classList.remove('is-open');lock(false);if(b)b.setAttribute('aria-expanded','false');if(b)b.focus();}
  if(b)b.addEventListener('click',function(){d.classList.contains('is-open')?close():open();});
  if(d)d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d&&d.classList.contains('is-open'))close();});
  if(d)d.addEventListener('keydown',function(e){
    if(e.key!=='Tab')return;
    var f=d.querySelectorAll('a,button'),first=f[0],last=f[f.length-1];
    if(!f.length)return;
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  });
})();
(function(){
  var box=document.getElementById('brf'); if(!box) return;
  var TYPES=['фасадная вывеска','световой короб','объёмные буквы','штендер','оклейка витрины','печать баннера','пилон или конструкция','другое'];
  var LIGHT=['без подсветки','лицевая','контражур','не решил'];
  var MOUNT=['нужен монтаж','своими силами','не решил'];
  var WHEN=['на этой неделе','в течение месяца','пока считаю'];
  var st={t:TYPES[0],l:LIGHT[3],m:MOUNT[2],w:WHEN[1],wid:3.2,h:0.6};
  function chips(attr,arr,cur){
    return arr.map(function(v){return '<button class="chip" type="button" '+attr+'="'+v+'" aria-pressed="'+(v===cur?'true':'false')+'">'+v+'</button>';}).join('');
  }
  function draw(){
    var t=box.querySelector('[data-t]'), l=box.querySelector('[data-l]'), m=box.querySelector('[data-m]'), w=box.querySelector('[data-w]');
    if(t)t.innerHTML=chips('data-v',TYPES,st.t);
    if(l)l.innerHTML=chips('data-v',LIGHT,st.l);
    if(m)m.innerHTML=chips('data-v',MOUNT,st.m);
    if(w)w.innerHTML=chips('data-v',WHEN,st.w);
    var out=box.querySelector('[data-out]');
    var size=(st.wid&&st.h)?('размер примерно '+String(st.wid).replace('.',',')+' × '+String(st.h).replace('.',',')+' м'):'размер уточним по месту';
    var txt='Здравствуйте! Нужна наружная реклама в Бресте.\n'
      +'Что нужно: '+st.t+'.\n'
      +'Размер: '+size+'.\n'
      +'Подсветка: '+st.l+'.\n'
      +'Монтаж: '+st.m+'.\n'
      +'Когда: '+st.w+'.\n'
      +'Пришлите, пожалуйста, бесплатный эскиз и стоимость.';
    if(out)out.textContent=txt;
    var cp=box.querySelector('[data-copy]');
    if(cp)cp.textContent='Скопировать текст';
  }
  box.addEventListener('click',function(e){
    var btn=e.target.closest('button[data-v]');
    if(!btn)return;
    var g=btn.parentNode, v=btn.getAttribute('data-v');
    if(g.hasAttribute('data-t'))st.t=v;
    else if(g.hasAttribute('data-l'))st.l=v;
    else if(g.hasAttribute('data-m'))st.m=v;
    else if(g.hasAttribute('data-w'))st.w=v;
    draw();
  });
  box.addEventListener('input',function(e){
    if(e.target.id==='brf-w'){st.wid=parseFloat(e.target.value)||0;}
    if(e.target.id==='brf-h'){st.h=parseFloat(e.target.value)||0;}
    draw();
  });
  var copy=box.querySelector('[data-copy]');
  if(copy)copy.addEventListener('click',function(){
    var out=box.querySelector('[data-out]'), txt=out?out.textContent:'';
    function done(){copy.textContent='Скопировано';setTimeout(function(){copy.textContent='Скопировать текст';},1800);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fb);}else fb();
    function fb(){
      var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');done();}catch(e){}
      document.body.removeChild(ta);
    }
  });
  draw();
})();
