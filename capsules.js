(()=>{
 const machine=document.getElementById('capsuleMachine'),balls=document.getElementById('machineBalls'),handle=document.getElementById('turnHandle'),drop=document.getElementById('droppedCapsule'),display=document.getElementById('prizeDisplay'),collection=document.getElementById('prizeCollection'),counter=document.getElementById('prizeCounter'),status=document.getElementById('machineStatus'),reset=document.getElementById('resetCapsules');
 const prizes=[
  {name:'Us',icon:'♡',color:'#e7a1c5',body:'<img class="gift-photo" src="gift-one.gif" alt="A surprise GIF chosen just for Fofo">'},
  {name:'Matching besties',icon:'✿',color:'#a9cbb9',body:'<img class="gift-photo" src="gift-two.webp" alt="A cute photo chosen for Fofo">'},
  {name:'Our little world',icon:'♫',color:'#b6a3e6',body:'<img class="gift-photo" src="gift-three.webp" alt="A cute photo chosen for Fofo">'},
  {name:'A ticket to Rori',icon:'✈',color:'#a6cbdc',body:'<div class="boarding-ticket"><div class="boarding-main"><div class="boarding-brand"><span>♡</span><strong>Bestie Airlines</strong><small>BOARDING PASS</small></div><div class="boarding-fields"><span>PASSENGER<strong>FOFO</strong></span><span>FLIGHT<strong>RF 2027</strong></span><span>DATE<strong>Someday ♡</strong></span></div><div class="boarding-route"><div><small>FROM</small><strong>FOFO</strong><span>Where you are</span></div><i>✈</i><div><small>TO</small><strong>RORI</strong><span>Where I am</span></div></div><div class="boarding-fields bottom"><span>GATE<strong>♡ 01</strong></span><span>SEAT<strong>Next to me</strong></span><span>CLASS<strong>First Class</strong></span></div><p>One day, no more screens between us.</p></div><div class="boarding-stub"><small>KEEP THIS</small><span>FOFO</span><i>✈</i><span>RORI</span><div class="party-barcode"></div></div></div>'},
  {name:'Unlimited hugs',icon:'♡',color:'#f2b4c1',body:'<div class="hug-coupon"><div class="coupon-perforation"></div><small>RORI’S HUG SHOP ♡</small><img src="hug-plushies.webp" alt="Two Mimi and Momo plushies"><h3>Unlimited virtual hugs</h3><p>Redeem whenever you miss me.</p><span class="coupon-stamp">Never expires ♡</span></div>'},
  {name:'A wish for 2027',icon:'✦',color:'#e0bc87',body:'<div class="wish-card"><span class="wish-star">✧</span><h3>2027 is your year.</h3><p>I hope 2027 brings you closer to every dream you have. May everything you have been working for finally fall into place, and may you find happiness in the little things along the way.</p><p>Believe in yourself, even when it feels hard. I believe in you, always. ♡</p><strong>You can do this, Fofo!</strong></div>'},
  {name:'Favorite person',icon:'♛',color:'#d5a9d4',body:'<div class="favorite-certificate"><span class="certificate-bow">୨୧</span><small>CERTIFICATE OF VERY IMPORTANT BESTIE STATUS</small><h3>Officially Rori’s<br>Favorite Person</h3><p>Presented to</p><strong class="cert-name">Fofo</strong><p>For being irreplaceable, absolutely iconic, and just being you.</p><div class="cert-seal">♡</div><span class="cert-sign">With love, Rori</span></div>'},
  {name:'The golden capsule',icon:'★',color:'#e8bc55',body:'<div class="golden-letter"><span class="golden-spark">✦ ♡ ✦</span><small>A LETTER FROM RORI</small><h3>My dearest Fofo,</h3><p>If I could choose one thing to take with me into 2027, it would be you.</p><p>Even with all the distance between us, you have a special place in my heart. I hope this year brings you everything you’ve ever wished for, because you deserve so many beautiful things.</p><p>I hope one day we get to do all the things we talk about, take silly pictures together, and finally hug each other for real.</p><p>I hope this new chapter gives us more memories to keep and more reasons to smile together.</p><strong>Happy New Year, my favorite girl. ♡</strong><span class="letter-sign">Love, Rori.</span></div>'}
 ];
 let opened=0,busy=false;
 const isPhoto=p=>p.body.startsWith('<img');
 function shufflePrizes(){
  // Keep the gold capsule for last, and ensure a mix rather than three photos at the start.
  for(let i=6;i>0;i--){const j=Math.floor(Math.random()*(i+1));[prizes[i],prizes[j]]=[prizes[j],prizes[i]]}
  if(prizes.slice(0,3).every(isPhoto)){
   const i=Math.floor(Math.random()*3),j=3+Math.floor(Math.random()*4);
   [prizes[i],prizes[j]]=[prizes[j],prizes[i]];
  }
 }
 shufflePrizes();
 const positions=[[.09,.66],[.39,.67],[.67,.65],[.23,.40],[.54,.40],[.05,.15],[.43,.13],[.72,.13]];
 function renderBalls(){
  balls.replaceChildren();
  for(let i=opened;i<prizes.length;i++){
   const capsule=document.createElement('i');capsule.className='glass-capsule'+(i===7?' golden-ball':'');const [x,y]=positions[i-opened];capsule.style.cssText='--ball:'+prizes[i].color+';--x:'+x*100+'%;--y:'+y*100+'%;--tilt:'+((i%3-1)*25)+'deg;--delay:'+i*.075+'s';balls.appendChild(capsule);
  }
 }
 function openPrize(i){
  if(i>=opened)return;const p=prizes[i];
  display.innerHTML='<div class="prize-reveal'+(i===7?' final-prize':'')+'"><div class="prize-title"><span>'+p.icon+'</span><h2>'+p.name+'</h2></div>'+p.body+'</div>';
  collection.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('selected',j===i));
 }
 function renderCollection(){
  collection.replaceChildren();
  prizes.forEach((p,i)=>{
   const b=document.createElement('button');b.className='collection-slot'+(i===7?' gold-slot':'');b.style.setProperty('--slot-color',p.color);b.disabled=i>=opened;
   b.innerHTML='<span class="slot-ball">'+(i<opened?p.icon:'?')+'</span><span class="slot-label">'+(i<opened?p.name:(i===7?'Golden surprise':'Mystery'))+'</span>';
   b.setAttribute('aria-label',i<opened?'View '+p.name:'Locked surprise '+(i+1));b.addEventListener('click',()=>openPrize(i));collection.appendChild(b);
  });
  counter.textContent=opened+' / 8';reset.hidden=opened<8;document.getElementById('skyNext').hidden=opened<8;
 }
 handle.addEventListener('click',()=>{
  if(busy||opened>=prizes.length)return;busy=true;handle.disabled=true;status.textContent='A capsule is on its way…';
  const index=opened,p=prizes[index],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  machine.classList.add('dispensing');drop.hidden=true;drop.style.setProperty('--ball',p.color);
  setTimeout(()=>{drop.hidden=false;machine.classList.add('drop-active');},reduce?0:650);
  setTimeout(()=>{
   opened++;renderBalls();renderCollection();openPrize(index);machine.classList.remove('dispensing','drop-active');drop.hidden=true;busy=false;handle.disabled=opened>=8;
   status.textContent=opened===8?'All eight surprises are yours! ♡':opened===7?'Your golden capsule is ready! ✦':'Turn again for another surprise ♡';
  },reduce?50:1550);
 });
 reset.addEventListener('click',()=>{if(busy)return;opened=0;shufflePrizes();handle.disabled=false;display.innerHTML='<div class="empty-prize"><span>♡</span><p>Your capsule will open here.</p></div>';status.textContent='Your first surprise is waiting ♡';renderBalls();renderCollection()});
 renderBalls();renderCollection();
})();
