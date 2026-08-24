const DATA = window.TRUELOVE_DEMO || {};
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];

function hydrateCommon(){
  $$('[data-recipient]').forEach(e=>e.textContent=DATA.recipient||'Someone Special');
  $$('[data-sender]').forEach(e=>e.textContent=DATA.sender||'Someone');
  $$('[data-nickname]').forEach(e=>e.textContent=DATA.nickname||'Sayang');
}
hydrateCommon();

// Shared audio control
const audio=$('#demoAudio'), musicBtn=$('#musicBtn');
if(audio && DATA.music) audio.src=DATA.music;
if(musicBtn && audio){
  musicBtn.addEventListener('click',async()=>{
    if(audio.paused){try{await audio.play();musicBtn.classList.add('playing');musicBtn.querySelector('.label')&&(musicBtn.querySelector('.label').textContent='Pause')}catch(e){}}
    else{audio.pause();musicBtn.classList.remove('playing');musicBtn.querySelector('.label')&&(musicBtn.querySelector('.label').textContent='Music')}
  });
}

function burstHearts(count=16){
  let layer=$('.floating-hearts'); if(!layer){layer=document.createElement('div');layer.className='floating-hearts';document.body.appendChild(layer)}
  for(let i=0;i<count;i++){
    const el=document.createElement('i'); el.textContent=i%4===0?'✦':'♥';
    el.style.left=Math.random()*100+'%';el.style.fontSize=(12+Math.random()*18)+'px';el.style.setProperty('--d',(3+Math.random()*3)+'s');
    layer.appendChild(el);setTimeout(()=>el.remove(),6500);
  }
}
function confetti(count=50){
  let layer=$('.confetti-layer'); if(!layer){layer=document.createElement('div');layer.className='confetti-layer';document.body.appendChild(layer)}
  const colors=['#8c3650','#d77e98','#d0a55f','#f3d8df','#5f8e7d'];
  for(let i=0;i<count;i++){
    const el=document.createElement('i');el.style.left=Math.random()*100+'%';el.style.setProperty('--d',(2.3+Math.random()*2)+'s');el.style.setProperty('--c',colors[i%colors.length]);el.style.transform=`rotate(${Math.random()*360}deg)`;layer.appendChild(el);setTimeout(()=>el.remove(),4700)
  }
}

// Dear You
if(document.body.dataset.demo==='dear-you'){
  const env=$('#bigEnvelope');
  $('#letterTitle').textContent=DATA.letter.title;
  $('#letterBody').textContent=DATA.letter.body;
  $('#letterClosing').textContent=DATA.letter.closing;
  $('#openEnvelope')?.addEventListener('click',()=>{env.classList.add('open');burstHearts(12);setTimeout(()=>$('#memories')?.scrollIntoView({behavior:'smooth'}),1100)});
  const carousel=$('#memoryCarousel');
  DATA.photos.slice(0,6).forEach((src,i)=>{const d=document.createElement('figure');d.className='polaroid';d.style.setProperty('--r',(i%2?2:-3)+'deg');d.innerHTML=`<img src="${src}" alt="Customer photo placeholder ${i+1}"><small>${['our little favorite','one ordinary day','this smile','still my favorite','a memory worth keeping','us, again'][i]}</small>`;carousel.appendChild(d)});
  const reasonGrid=$('#reasonGrid');DATA.reasons.forEach((txt,i)=>{const b=document.createElement('button');b.className='reason-card';b.innerHTML=`<span class="reason-inner"><span class="reason-face reason-front">0${i+1}</span><span class="reason-face reason-back">${txt}</span></span>`;b.onclick=()=>b.classList.toggle('flipped');reasonGrid.appendChild(b)});
  const openGrid=$('#openGrid');DATA.openWhen.forEach(x=>{const b=document.createElement('button');b.className='open-card';b.innerHTML=`<b>${x.title}</b><p>${x.text}</p>`;b.onclick=()=>b.classList.toggle('open');openGrid.appendChild(b)});
  $('#secretQuestion').textContent=DATA.secret.question;
  $('#secretBtn').onclick=()=>{const ok=$('#secretInput').value.trim().toLowerCase()===String(DATA.secret.answer).toLowerCase();const r=$('#secretResult');r.textContent=ok?DATA.secret.text:'Belum tepat. Coba ingat tanggal spesial kalian ✦';r.classList.add('show');if(ok){burstHearts(24);confetti(25)}};
  $('#finalPhoto').src=DATA.photos[5];
}

// Our Story
if(document.body.dataset.demo==='our-story'){
  const start=new Date(DATA.relationshipDate), now=new Date(); const days=Math.max(0,Math.floor((now-start)/86400000));
  $('#dayCount').textContent=days.toLocaleString('id-ID');
  $('#timelineCount').textContent=DATA.timeline.length;
  const wrap=$('#storyTimeline');DATA.timeline.forEach((x,i)=>{const n=document.createElement('article');n.className='story-node';n.innerHTML=`<img src="${DATA.photos[x.photo]}" alt="Memory placeholder"><div><small>${x.date}</small><h3>${x.title}</h3><p>${x.text}</p></div>`;wrap.appendChild(n)});
  const gallery=$('#storyGallery');DATA.photos.slice(6,12).forEach((src,i)=>{const f=document.createElement('figure');f.className='polaroid';f.style.setProperty('--r',(i%2?3:-2)+'deg');f.innerHTML=`<img src="${src}" alt="Gallery placeholder"><small>memory ${i+1}</small>`;gallery.appendChild(f)});
  $('#futureBtn').onclick=()=>{const p=$('#futureText');p.hidden=false;burstHearts(18);$('#futureBtn').hidden=true};
}

// Wrapped
if(document.body.dataset.demo==='love-wrapped'){
  const w=DATA.wrapped; const slides=$$('.wrapped-slide'), bars=$$('.wrapped-progress i'); let index=0;
  $('[data-w-days]').textContent=w.days;$('[data-w-dates]').textContent=w.dates;$('[data-w-fights]').textContent=w.sillyFights;$('[data-w-photos]').textContent=w.photos.toLocaleString('id-ID');
  $('[data-w-nickname]').textContent=w.nickname;$('[data-w-phrase]').textContent='“'+w.topPhrase+'”';$('[data-w-language]').textContent=w.loveLanguage;$('[data-w-award]').textContent=w.award;$('[data-w-moment]').textContent=w.favoriteMoment;$('[data-w-final]').textContent=w.final;$('#wrappedPhoto').src=DATA.photos[4];
  function show(n){index=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>s.classList.toggle('active',i===index));bars.forEach((b,i)=>b.classList.toggle('active',i<=index));if(index===slides.length-1)confetti(45)} show(0);
  $('#wrappedPrev').onclick=()=>show(index-1);$('#wrappedNext').onclick=()=>show(index+1);
  let sx=0;$('#wrappedStage').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('#wrappedStage').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)show(index+(dx<0?1:-1))},{passive:true});
}

// Love Quest
if(document.body.dataset.demo==='love-quest'){
  const missions=$$('.mission'), meter=$('#questMeter span');let current=0,score=0;
  function update(){missions.forEach((m,i)=>m.classList.toggle('active',i===current));meter.style.width=(Math.min(current,missions.length)/missions.length*100)+'%';$('#questStep').textContent=`${Math.min(current+1,missions.length)} / ${missions.length}`}
  function pass(){score++;confetti(12);setTimeout(()=>{current++;if(current>=missions.length){$('#missionsWrap').hidden=true;$('#reward').hidden=false;meter.style.width='100%';$('#rewardText').textContent=DATA.quest.reward;confetti(70)}else update()},500)}
  $$('.q-choice').forEach((b,i)=>b.onclick=()=>{if(Number(b.dataset.answer)===1){b.classList.add('correct');pass()}else b.classList.add('wrong')});
  $$('.photo-choice').forEach(b=>b.onclick=()=>{if(Number(b.dataset.answer)===1){b.classList.add('correct');pass()}else b.classList.add('wrong')});
  $('#codeBtn').onclick=()=>{if($('#questCode').value.trim()===DATA.quest.missions[2].answer)pass();else{$('#questCode').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:280})}};
  $('#hiddenHeart').onclick=()=>{burstHearts(20);pass()};
  $('#rewardPhoto').src=DATA.photos[7];update();
}

// Museum
if(document.body.dataset.demo==='memory-museum'){
  const nav=$('#museumNav'), shell=$('#museumRooms');
  DATA.museum.rooms.forEach((room,idx)=>{
    const b=document.createElement('button');b.textContent=room.name;b.classList.toggle('active',idx===0);b.onclick=()=>showRoom(idx);nav.appendChild(b);
    const sec=document.createElement('section');sec.className='museum-room'+(idx===0?' active':'');sec.innerHTML=`<div class="room-intro"><small>${room.name}</small><h2>${room.subtitle}</h2><p>${room.text}</p></div><div class="gallery-wall"></div><button class="museum-object" type="button">✦ Tap the museum object</button><div class="museum-note">This little object holds a note: “Some memories are too important to leave only inside a camera roll.”</div>${idx===DATA.museum.rooms.length-1?'<div class="museum-end"><small>THE EXHIBITION CONTINUES</small><h3 class="serif">There is still room for what comes next.</h3><p>This final room is intentionally unfinished — because the story is not done yet.</p></div>':''}`;
    const wall=$('.gallery-wall',sec);room.photos.forEach((pi,j)=>{const f=document.createElement('figure');f.className='gallery-frame';f.style.setProperty('--r',(j%2?2:-2)+'deg');f.innerHTML=`<img src="${DATA.photos[pi]}" alt="Museum photo placeholder"><figcaption class="museum-plaque">MEMORY ${String(j+1).padStart(2,'0')} · Replace with customer caption</figcaption>`;wall.appendChild(f)});
    $('.museum-object',sec).onclick=()=>$('.museum-note',sec).classList.toggle('show');shell.appendChild(sec);
  });
  function showRoom(i){$$('#museumNav button').forEach((b,j)=>b.classList.toggle('active',j===i));$$('.museum-room',shell).forEach((r,j)=>r.classList.toggle('active',j===i));shell.scrollIntoView({behavior:'smooth',block:'start'});if(i===DATA.museum.rooms.length-1)burstHearts(16)}
}
