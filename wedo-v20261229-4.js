(() => {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('#main-nav');
  if(toggle&&menu){const close=()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')};toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});menu.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
  if('IntersectionObserver' in window&&!reduced.matches){
    const items=[...document.querySelectorAll('.reveal')];document.documentElement.classList.add('js-motion');
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -20px 0px'});
    items.forEach(el=>io.observe(el));
    const journey=document.querySelector('.journey-line');if(journey){const ji=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){journey.querySelector('.journey-progress').style.width='100%';ji.disconnect()}}),{threshold:.2});ji.observe(journey)}
  }else{document.querySelectorAll('.journey-progress').forEach(el=>el.style.width='100%')}
  const marquee=document.querySelector('.marquee-shell');
  if(marquee){const group=marquee.querySelector('.logo-group'),track=marquee.querySelector('.marquee-track'),button=document.querySelector('.marquee-toggle');const clone=group.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.querySelectorAll('img').forEach(i=>i.alt='');track.append(clone);marquee.classList.add('is-ready');button.addEventListener('click',()=>{const isPaused=marquee.classList.toggle('is-paused');button.setAttribute('aria-pressed',String(isPaused));button.setAttribute('aria-label',isPaused?'Referans animasyonunu başlat':'Referans animasyonunu durdur');button.textContent=isPaused?'▶':'Ⅱ'});}
  const hero=document.querySelector('#hero'),visual=document.querySelector('#interactive-visual');
  if(hero&&visual){
    let raf=0,pt=null;
    if(!reduced.matches&&window.matchMedia('(pointer: fine)').matches){
      hero.addEventListener('pointermove',e=>{pt={x:e.clientX,y:e.clientY};if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const h=hero.getBoundingClientRect(),v=visual.getBoundingClientRect();const mx=(pt.x-h.left)/h.width*100,my=(pt.y-h.top)/h.height*100;const x=Math.max(-1,Math.min(1,(pt.x-v.left-v.width/2)/(v.width/2))),y=Math.max(-1,Math.min(1,(pt.y-v.top-v.height/2)/(v.height/2)));hero.style.setProperty('--mx',mx+'%');hero.style.setProperty('--my',my+'%');hero.style.setProperty('--rx',(-y*4.4)+'deg');hero.style.setProperty('--ry',(x*5.2)+'deg')})});
      hero.addEventListener('pointerleave',()=>{if(raf){cancelAnimationFrame(raf);raf=0}hero.style.setProperty('--rx','0deg');hero.style.setProperty('--ry','0deg');hero.style.setProperty('--mx','70%');hero.style.setProperty('--my','48%')});
    }
    const slides=[
      ['galeri/redbull-dijital.jpg','Duo Bar','NEON TABELA · MEKÂN','Duo Bar neon tabela uygulaması'],
      ['galeri/royal-canin.jpg','Royal Canin','TABELA · VİTRİN','Royal Canin tabela ve vitrin uygulaması'],
      ['galeri/tuborg-stand.jpg','Tuborg','STAND · SERGİLEME','Işıklı stand ve sergileme alanı'],
      ['galeri/watsons-vitrin.jpg','Watsons','VİTRİN · UYGULAMA','Watsons vitrin uygulaması'],
      ['galeri/illy-afis.jpg','Royal Canin','ARAÇ · GİYDİRME','Royal Canin araç giydirme uygulaması'],
      ['galeri/dardanel-arac.jpg','Red Bull','ETKİNLİK · UYGULAMA','Red Bull Summer Vibes etkinlik uygulaması']
    ];
    let i=0,sequence=0;const img=document.querySelector('#showcase-img'),caption=document.querySelector('#showcase-name'),type=document.querySelector('#showcase-type'),counter=document.querySelector('.showcase-counter');
    const choose=j=>{const token=++sequence;i=(j+slides.length)%slides.length;const s=slides[i];img.classList.add('is-switching');const next=new Image();const done=()=>{if(token!==sequence)return;img.src=s[0];img.alt=s[3];caption.textContent=s[1];const period=document.createElement('span');period.textContent='.';caption.append(period);type.textContent=s[2];counter.textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');img.classList.remove('is-switching')};next.onload=()=>{setTimeout(done,reduced.matches?0:170)};next.onerror=()=>{img.classList.remove('is-switching')};next.src=s[0]};
    document.querySelector('#prev-slide').addEventListener('click',()=>choose(i-1));document.querySelector('#next-slide').addEventListener('click',()=>choose(i+1));
  }
  const form=document.querySelector('#contact-form');
  if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body='Ad Soyad: '+d.get('name')+'\nE-posta: '+d.get('email')+'\nTelefon: '+(d.get('phone')||'Belirtilmedi')+'\n\nMesaj:\n'+d.get('message');location.href='mailto:hello@wedocreative.net?subject='+encodeURIComponent('Wedo Creative | Proje talebi')+'&body='+encodeURIComponent(body)});
  const dialog=document.querySelector('#lightbox');if(dialog){
    const cards=[...document.querySelectorAll('button.work-card')];let active=cards,index=0,last;
    const show=j=>{index=(j+active.length)%active.length;const b=active[index],source=b.querySelector('img');dialog.querySelector('img').src=source.src;dialog.querySelector('img').alt=source.alt;dialog.querySelector('#lightbox-title').textContent=b.querySelector('h3').textContent+' · '+(index+1)+' / '+active.length};
    const open=b=>{last=b;show(active.indexOf(b));if(!dialog.open)dialog.showModal()};cards.forEach(b=>b.addEventListener('click',()=>open(b)));
    dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.modal-prev').addEventListener('click',()=>show(index-1));dialog.querySelector('.modal-next').addEventListener('click',()=>show(index+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>last?.focus());
    const filterBar=document.querySelector('.filter-bar');if(filterBar){filterBar.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.filter;filterBar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));cards.forEach(card=>{card.hidden=value!=='all'&&card.dataset.category!==value});active=cards.filter(c=>!c.hidden);document.querySelector('#gallery-count').textContent=active.length+' proje gösteriliyor';}));}
    const linked=cards.find(b=>'#'+b.id===location.hash);if(linked)open(linked);
  }
})();
