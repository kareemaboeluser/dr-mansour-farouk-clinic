(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* quiet stepper: one paragraph at a time */
  var tabs=$$('.stp__b'), panes=$$('.stp__t');
  function pick(k,focus){
    tabs.forEach(function(b){
      var on=b.getAttribute('data-k')===k;
      b.classList.toggle('is-on',on);
      b.setAttribute('aria-selected',on?'true':'false');
      b.tabIndex=on?0:-1;
      if(on&&focus)b.focus();
    });
    panes.forEach(function(p){ p.classList.toggle('is-on',p.getAttribute('data-k')===k); });
  }
  tabs.forEach(function(b,i){
    b.tabIndex=i===0?0:-1;
    b.addEventListener('click',function(){ pick(b.getAttribute('data-k'),false); });
    b.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowLeft'||e.key==='ArrowDown')n=(i+1)%tabs.length;
      else if(e.key==='ArrowRight'||e.key==='ArrowUp')n=(i-1+tabs.length)%tabs.length;
      else if(e.key==='Home')n=0; else if(e.key==='End')n=tabs.length-1;
      if(n!==null){e.preventDefault();pick(tabs[n].getAttribute('data-k'),true)}
    });
  });

  /* consultation panel */
  var panel=$('#panel'), open=$('#openForm'), close=$('#closeForm'), frm=$('#frm'), msg=$('#frmMsg');
  open.addEventListener('click',function(){
    panel.hidden=false;
    panel.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
    var f=$('input[name=name]',frm); if(f) setTimeout(function(){f.focus()},400);
  });
  close.addEventListener('click',function(){ panel.hidden=true; open.focus(); });
  frm.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(frm);
    var name=(d.get('name')||'').toString().trim();
    var phone=(d.get('phone')||'').toString().trim();
    if(!name||!phone){ msg.textContent='اكتب الاسم والموبايل الأول.'; return; }
    var text='طلب استشارة — د. منصور فاروق البهواشي\nالاسم: '+name+'\nالموبايل: '+phone+'\nالخدمة: '+(d.get('service')||'')+'\nملاحظات: '+((d.get('note')||'').toString().trim()||'لا يوجد');
    msg.textContent='الرسالة جاهزة، وهنفتح واتساب على رقم عيادة مدينة نصر المنشور. مفيش حاجة اتبعتت من الصفحة.';
    window.open('https://wa.me/201006529298?text='+encodeURIComponent(text),'_blank','noopener');
  });

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero .col,.stp,.svc__i,.cred__l li,.clin__c').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
