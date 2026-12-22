'use strict';
(()=>{
const records=[
 ['anonymous','group','Anonymous era — the six','band-anonymous.png'],
 ['riven','portraits','Riven · Drums','band-anonymous.png'],
 ['zarek','portraits','Zarek · Lead guitar','band-anonymous.png'],
 ['veyron','portraits','Veyron · Lead vocals','band-anonymous.png'],
 ['kairo','portraits','Kairo · Rhythm guitar','band-anonymous.png'],
 ['drax','portraits','Drax · Bass','band-anonymous.png'],
 ['kaizen','portraits','Kaizen · Keys / Multi-instrumentalist','band-anonymous.png'],
 ['fallen-angel-male','artwork','The Fallen Angel — engraved armor','posters/fallen-angel-male.webp'],
 ['raven','artwork','The Raven','posters/raven.webp'],
 ['crown','artwork','Crown of Thorns','posters/crown.webp'],
 ['cathedral','artwork','The Hollow Cathedral','posters/cathedral.webp'],
 ['eclipse','artwork','The Black Eclipse','posters/eclipse.webp'],
 ['shield','artwork','The Echo Shield','posters/shield.webp'],
 ['marble','artwork','Shattered Marble','posters/marble.webp'],
 ['beautiful-chaos','artwork','Beautiful Chaos','beautiful-chaos.webp','beautiful-chaos.png'],
 ['echo-sigil','artwork','Echo Sigil','echo-sigil.png'],
 ['fallen-angel','artwork','The Fallen Angel — first emblem','fallen-angel.webp'],
 ['lookbook','merchandise','Collection lookbook','echo-lookbook.webp'],
 ['apparel','merchandise','Apparel designs','products/collections.webp'],
 ['accessories','merchandise','Accessories & collectibles','products/accessories.webp'],
 ['crest','merchandise','Crest designs','products/crest.webp'],
].map(([id,category,title,src,download])=>({id,category,title,src:'../assets/'+src,download:'../assets/'+(download||src)}));
const $=s=>document.querySelector(s), filters=[...document.querySelectorAll('[data-category]')];
const categories={group:'Band artwork',portraits:'Character portrait',artwork:'Artwork',merchandise:'Merchandise design'};
const grid=$('#full-gallery-grid'),dialog=$('#gallery-dialog');
let filter=new URLSearchParams(location.search).get('filter')||'all', active=null,lastFocus;
if(!filters.some(b=>b.dataset.category===filter))filter='all';
function visible(){return records.filter(r=>filter==='all'||r.category===filter)}
function render(){
 const items=visible();
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===filter)));
 $('#gallery-count').textContent=items.length+' images';
 grid.replaceChildren(...items.map(r=>{
  const button=document.createElement('button');button.type='button';button.className='gallery-tile tile-'+r.category;button.id=r.id;
  const img=document.createElement(r.category==='portraits'?'div':'img');if(r.category==='portraits'){img.className='portrait-crop portrait-'+r.id;img.setAttribute('role','img');img.setAttribute('aria-label',r.title+' — group portrait detail')}else{img.src=r.src;img.alt=r.title;img.loading='lazy';}
  const title=document.createElement('strong');title.textContent=r.title;
  const category=document.createElement('small');category.textContent=categories[r.category];
  button.append(img,title,category);button.addEventListener('click',()=>open(r));return button;
 }));
}
function open(record){
 active=record;
 if(!dialog.open){lastFocus=document.activeElement;dialog.showModal();document.body.style.overflow='hidden'}
 $('#gallery-dialog-title').textContent=record.title;
 const img=$('#gallery-dialog-image'),crop=$('#gallery-dialog-portrait');const portrait=record.category==='portraits';img.hidden=portrait;crop.hidden=!portrait;crop.className='portrait-crop portrait-'+record.id;crop.setAttribute('aria-label',record.title);if(!portrait){img.src=record.download;img.alt=record.title;}
 const download=$('#gallery-download');download.href=record.download;download.textContent=portrait?'Download group photo':'Download';download.download='LnBe-'+record.id+'.'+record.download.split('.').pop();
 const items=visible();$('#gallery-dialog-count').textContent=(items.indexOf(record)+1)+' / '+items.length;
 $('#gallery-prev').disabled=items.length<2;$('#gallery-next').disabled=items.length<2;
}
function step(delta){const items=visible();if(active&&items.length>1)open(items[(items.indexOf(active)+delta+items.length)%items.length])}
filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.category;render();try{const u=new URL(location.href);u.searchParams.set('filter',filter);u.hash='';history.replaceState(null,'',u)}catch{}}));
$('#gallery-prev').addEventListener('click',()=>step(-1));$('#gallery-next').addEventListener('click',()=>step(1));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';lastFocus?.focus({preventScroll:true})});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
render();
const target=records.find(r=>'#'+r.id===location.hash);
if(target&&visible().includes(target)){requestAnimationFrame(()=>document.getElementById(target.id)?.scrollIntoView({block:'center'}))}
})();
