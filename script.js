const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];

$('#year').textContent = new Date().getFullYear();

const menuBtn = $('#menuBtn'), nav = $('#mainNav');
menuBtn.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open)});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.13});
$$('.reveal').forEach(el=>observer.observe(el));

window.addEventListener('pointermove',e=>{const glow=$('#cursorGlow');glow.style.setProperty('--x',e.clientX+'px');glow.style.setProperty('--y',e.clientY+'px')});

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced && matchMedia('(pointer:fine)').matches){
  $$('.tilt-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform=`perspective(1000px) rotateX(${(0.5-py)*8}deg) rotateY(${(px-0.5)*8}deg) translateY(-4px)`});
    card.addEventListener('pointerleave',()=>card.style.transform='perspective(1000px) rotateX(0) rotateY(0) translateY(0)');
  });
  $$('.magnetic').forEach(btn=>{
    btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.08}px)`});
    btn.addEventListener('pointerleave',()=>btn.style.transform='');
  });
}

const recs={
  anniversary:['BEST MATCH FOR ANNIVERSARY','Our Story + Love Wrapped','Gabungkan sisi emosional dan fun: perjalanan hubungan + statistik lucu yang bisa di-swipe.','Anniversary'],
  birthday:['BEST MATCH FOR BIRTHDAY','Dear You + Love Quest','Mulai dengan pesan personal, lalu buat recipient menyelesaikan quest sebelum hadiah akhirnya terbuka.','Birthday'],
  justbecause:['BEST MATCH FOR JUST BECAUSE','Dear You','Simple, intimate, dan terasa sangat personal tanpa perlu menunggu tanggal spesial.','Just Because'],
  ldr:['BEST MATCH FOR LONG DISTANCE','Our Story + Future Message','Bawa kembali memori favorit dan tambahkan pesan yang baru bisa dibuka di tanggal tertentu.','Long Distance'],
  sorry:['BEST MATCH FOR I\'M SORRY','Dear You + Secret Page','Sampaikan pesan secara lebih tenang, personal, dan berikan hidden page untuk hal yang paling sulit diucapkan.','I\'m Sorry'],
  graduation:['BEST MATCH FOR PROUD OF YOU','Love Wrapped + Dear You','Rayakan pencapaian mereka dengan recap perjalanan dan pesan "I’m proud of you" yang personal.','Proud of You']
};
$$('.occasion-card').forEach(btn=>btn.addEventListener('click',()=>{
  $$('.occasion-card').forEach(x=>x.classList.remove('active'));btn.classList.add('active');
  const [k,h,p,select]=recs[btn.dataset.occasion];
  $('#recommendation').innerHTML=`<div><small>${k}</small><h3>${h}</h3><p>${p}</p></div><a href="#experiences" class="text-link">Explore experiences →</a>`;
  $('#occasionSelect').value=select;
}));

function selectProduct(name){$('#productSelect').value=name;location.hash='order';setTimeout(()=>$('#senderName').focus(),450)}
$$('.choose-product').forEach(btn=>btn.addEventListener('click',()=>selectProduct(btn.closest('[data-product]').dataset.product)));
$$('.choose-price').forEach(btn=>btn.addEventListener('click',()=>selectProduct(btn.dataset.product)));

const modal=$('#demoModal'), scenes=$$('.demo-scene',modal), progress=$('#demoProgress');let scene=0;
function showScene(n){scene=Math.max(0,Math.min(n,scenes.length-1));scenes.forEach((s,i)=>s.classList.toggle('active',i===scene));progress.style.width=((scene+1)/scenes.length*100)+'%'}
function openDemo(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';showScene(0);$('#bigEnvelope').classList.remove('open');$$('.flip-card',modal).forEach(c=>c.classList.remove('flipped'))}
function closeDemo(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
$$('[data-open-demo]').forEach(b=>b.addEventListener('click',openDemo));$$('[data-close-demo]').forEach(b=>b.addEventListener('click',closeDemo));$$('[data-next-scene]').forEach(b=>b.addEventListener('click',()=>showScene(scene+1)));
$('#openEnvelopeBtn').addEventListener('click',()=>{const env=$('#bigEnvelope');if(!env.classList.contains('open')){env.classList.add('open');$('#openEnvelopeBtn').textContent='Continue →'}else showScene(2)});
$$('.flip-card').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('flipped')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeDemo()});

$('#orderForm').addEventListener('submit',e=>{
  e.preventDefault();
  const sender=$('#senderName').value.trim(),recipient=$('#recipientName').value.trim(),occasion=$('#occasionSelect').value,product=$('#productSelect').value,theme=$('#themeSelect').value,story=$('#storyInput').value.trim();
  const msg=`Halo TRUELOVE! Aku mau buat digital love gift.%0A%0A*Nama:* ${encodeURIComponent(sender)}%0A*Untuk:* ${encodeURIComponent(recipient)}%0A*Occasion:* ${encodeURIComponent(occasion)}%0A*Experience:* ${encodeURIComponent(product)}%0A*Vibe:* ${encodeURIComponent(theme)}%0A*Gambaran singkat:* ${encodeURIComponent(story||'-')}%0A%0ABoleh dibantu lanjut untuk proses ordernya?`;
  window.open(`https://wa.me/6285872205813?text=${msg}`,'_blank','noopener');
});
