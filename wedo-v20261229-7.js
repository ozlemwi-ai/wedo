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
    const slides=[["project-070.webp", "%100", "MEKÂN & SERGİLEME", "Zorlu PSM · Işıklı bar cephesi"], ["project-094.webp", "Royal Canin", "TABELA & CEPHE", "Metro Pet Market · Işıklı cephe"], ["project-123.webp", "Red Bull", "MEKÂN & SERGİLEME", "Bar · Neon logo uygulaması"], ["project-002.webp", "Gaming.Gen.TR", "TABELA & CEPHE", "MSI · Mağaza dış cephe grafiği"], ["project-021.webp", "Aperitif Time", "ETKİNLİK & STAND", "Açık hava marka aktivasyonu"], ["project-127.webp", "Halkbank", "TABELA & CEPHE", "Totem tabela"]];
    let i=0,sequence=0;const img=document.querySelector('#showcase-img'),caption=document.querySelector('#showcase-name'),type=document.querySelector('#showcase-type'),counter=document.querySelector('.showcase-counter');
    const choose=j=>{const token=++sequence;i=(j+slides.length)%slides.length;const s=slides[i];img.classList.add('is-switching');const next=new Image();const done=()=>{if(token!==sequence)return;img.src=s[0];img.alt=s[3];caption.textContent=s[1];const period=document.createElement('span');period.textContent='.';caption.append(period);type.textContent=s[2];counter.textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');img.classList.remove('is-switching')};next.onload=()=>{setTimeout(done,reduced.matches?0:170)};next.onerror=()=>{img.classList.remove('is-switching')};next.src=s[0]};
    document.querySelector('#prev-slide').addEventListener('click',()=>choose(i-1));document.querySelector('#next-slide').addEventListener('click',()=>choose(i+1));
  }
  const form=document.querySelector('#contact-form');
  if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body='Ad Soyad: '+d.get('name')+'\nE-posta: '+d.get('email')+'\nTelefon: '+(d.get('phone')||'Belirtilmedi')+'\n\nMesaj:\n'+d.get('message');location.href='mailto:hello@wedocreative.net?subject='+encodeURIComponent('Wedo Creative | Proje talebi')+'&body='+encodeURIComponent(body)});
  const dialog=document.querySelector('#lightbox');
  if(dialog){
    const groups=[...document.querySelectorAll('.brand-group')],cards=[...document.querySelectorAll('button.work-card')],select=document.querySelector('#brand-select'),bar=document.querySelector('.filter-bar'),count=document.querySelector('#gallery-count');let category='all',active=[],index=0,last,brand='all';
    const expanded=new Set();
    const render=()=>{
      active=cards.filter(c=>(brand==='all'||c.dataset.brand===brand)&&(category==='all'||c.dataset.category===category));
      let visibleGroups=0;
      groups.forEach(group=>{
        const key=group.dataset.brandGroup,matched=active.filter(c=>c.dataset.brand===key),showAll=brand!=='all'||category!=='all'||expanded.has(key);
        group.hidden=matched.length===0;if(matched.length)visibleGroups++;
        group.querySelectorAll('.work-card').forEach(c=>{c.hidden=!matched.includes(c)||(!showAll&&matched.indexOf(c)>=6)});
        group.querySelector('.brand-count').textContent=matched.length+' proje';
        const more=group.querySelector('.brand-more');
        if(more){more.hidden=matched.length<=6||brand!=='all'||category!=='all';more.setAttribute('aria-expanded',String(expanded.has(key)));more.innerHTML=expanded.has(key)?'Daha az göster <span aria-hidden="true">↑</span>':'Tüm '+matched.length+' projeyi göster <span aria-hidden="true">↓</span>';}
      });
      count.textContent=active.length+' proje · '+visibleGroups+' marka';
      document.querySelector('.gallery-empty').hidden=active.length>0;
    };
    const updateURL=()=>{let u=new URL(location.href);if(brand==='all')u.searchParams.delete('brand');else u.searchParams.set('brand',brand);u.hash='';history.replaceState(null,'',u)};
    const initial=new URL(location.href).searchParams.get('brand');if([...select.options].some(o=>o.value===initial))brand=initial;
    select.value=brand;
    select.addEventListener('change',()=>{brand=select.value;updateURL();render()});
    bar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;bar.querySelectorAll('button').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));render()}));
    groups.forEach(g=>g.querySelector('.brand-more')?.addEventListener('click',()=>{const key=g.dataset.brandGroup;expanded.has(key)?expanded.delete(key):expanded.add(key);render()}));
    const show=j=>{
      if(!active.length)return;
      index=(j+active.length)%active.length;const b=active[index],source=b.querySelector('img');dialog.querySelector('img').src=source.src;dialog.querySelector('img').alt=source.alt;dialog.querySelector('#lightbox-title').textContent=source.alt+' · '+(index+1)+' / '+active.length;
    };
    const open=b=>{last=b;show(active.indexOf(b));if(!dialog.open)dialog.showModal()};cards.forEach(b=>b.addEventListener('click',()=>open(b)));
    dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.modal-prev').addEventListener('click',()=>show(index-1));dialog.querySelector('.modal-next').addEventListener('click',()=>show(index+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{if(last&&!last.hidden)last.focus()});
    render();
    const aliases={'royal-canin':'brand-royal-canin','royal-canin-arac':'project-027','tuborg':'project-012','duo-bar':'project-070','watsons':'project-004','redbull':'brand-red-bull'};
    const target=aliases[location.hash.slice(1)]||location.hash.slice(1),linked=cards.find(c=>c.id===target);if(linked){brand=linked.dataset.brand;select.value=brand;render();open(linked)}else if(target.startsWith('brand-')){const group=document.getElementById(target);if(group&&!group.hidden)setTimeout(()=>group.scrollIntoView({block:'start'}),150)}
  }
})();