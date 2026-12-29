const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('#main-nav');
if(toggle&&menu){const close=()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')};toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});menu.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
const form=document.querySelector('#contact-form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject='Wedo Creative | Proje talebi';const body='Ad Soyad: '+d.get('name')+'\nE-posta: '+d.get('email')+'\nTelefon: '+(d.get('phone')||'Belirtilmedi')+'\n\nMesaj:\n'+d.get('message');location.href='mailto:hello@wedocreative.net?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
const dialog=document.querySelector('#lightbox');
if(dialog){
  const cards=[...document.querySelectorAll('button.work-card')];let index=0,last;
  const show=i=>{index=(i+cards.length)%cards.length;const b=cards[index],source=b.querySelector('img');dialog.querySelector('img').src=source.src;dialog.querySelector('img').alt=source.alt;dialog.querySelector('#lightbox-title').textContent=b.querySelector('h3').textContent+' · '+(index+1)+' / '+cards.length;};
  const open=i=>{last=cards[i];show(i);if(!dialog.open)dialog.showModal();};
  cards.forEach((b,i)=>b.addEventListener('click',()=>open(i)));
  dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());
  dialog.querySelector('.modal-prev').addEventListener('click',()=>show(index-1));
  dialog.querySelector('.modal-next').addEventListener('click',()=>show(index+1));
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>last?.focus());
  const fromLink=cards.findIndex(b=>'#'+b.id===location.hash);if(fromLink!==-1){open(fromLink)}
}
