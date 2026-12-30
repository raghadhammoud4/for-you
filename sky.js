(()=>{
 const scene=document.getElementById('skyScene'),third=document.getElementById('thirdScene'),next=document.getElementById('skyNext'),back=document.getElementById('skyBack'),stars=document.getElementById('nightStars'),count=document.getElementById('wishCount'),card=document.getElementById('wishCard'),title=document.getElementById('wishTitle'),message=document.getElementById('wishText'),finale=document.getElementById('skyFinale'),canvas=document.getElementById('fireworksCanvas'),replay=document.getElementById('replayFireworks');
 const wishes=[
  ['Dreams','2027 is your year, Fofo! I hope every little dream on your list becomes a beautiful memory you get to live.'],
  ['Happiness','More good news, more favorite songs, more laughing until your stomach hurts — and way fewer bad days, please.'],
  ['Peace','On the days when the world feels too loud, I hope life gives you a soft place to land. You deserve time to breathe.'],
  ['Courage','Don’t ever underestimate yourself. Even when things get hard, I believe in you — and I’m always in your corner.'],
  ['Love','If you ever forget how special you are, consider this your tiny reminder: you are so, so loved, just as you are.'],
  ['Us','My wish for us? More silly conversations, more shared obsessions, and finally a real hug instead of a virtual one. ♡']
 ];
 const visited=new Set(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 for(let i=0;i<165;i++){
  const e=document.createElement('i');e.className='night-dot'+(i%9===0?' cross':'');
  const size=i%9===0?4+Math.random()*3:1+Math.random()*2;
  e.style.cssText='--x:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;--size:'+size+'px;--tw:'+ (2+Math.random()*5)+'s;--wait:-'+Math.random()*5+'s;--tone:'+['#fff7e7','#f8c7eb','#ddcbff','#bce6ff'][i%4];stars.appendChild(e);
 }
 function resize(){const r=scene.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);canvas.style.width=r.width+'px';canvas.style.height=r.height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);w=r.width;h=r.height}
 let w=0,h=0,raf=0,fireworkTimer=0,particles=[],bursts=[],start=0,last=0;const ctx=canvas.getContext('2d');
 const palette=['#f9a4d2','#fff1b9','#d0b7ff','#f7f5ff','#a9dbf9'];
 function burst(x,y,color){for(let i=0;i<62;i++){const a=2*Math.PI*i/62+Math.random()*.14,vel=1.5+Math.random()*3.7;particles.push({x,y,vx:Math.cos(a)*vel,vy:Math.sin(a)*vel,life:70+Math.random()*45,max:115,color,size:1+Math.random()*2})}}
 function render(t){if(scene.hidden){stopFireworks();return}if(!start){start=t;last=t}const dt=Math.min((t-last)/16.67,2);last=t;const elapsed=t-start;
  while(bursts.length&&elapsed>=bursts[0].t){const b=bursts.shift();burst(b.x*w,b.y*h,b.color)}
  ctx.clearRect(0,0,w,h);for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.045*dt;p.vx*=Math.pow(.985,dt);p.life-=dt;const alpha=Math.max(0,p.life/p.max);ctx.globalAlpha=alpha;ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=7;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
  ctx.shadowBlur=0;ctx.globalAlpha=1;particles=particles.filter(p=>p.life>0);if(bursts.length||particles.length)raf=requestAnimationFrame(render);else raf=0;
 }
 function stopFireworks(){cancelAnimationFrame(raf);raf=0;particles=[];bursts=[];start=0;last=0;if(w&&h)ctx.clearRect(0,0,w,h)}
 function launch(){stopFireworks();if(reduce.matches){scene.classList.add('quiet-celebration');return}resize();for(let i=0;i<10;i++)bursts.push({t:i*370,x:.14+Math.random()*.72,y:.13+Math.random()*.42,color:palette[i%palette.length]});raf=requestAnimationFrame(render)}
 function openSky(){third.hidden=true;scene.hidden=false;scene.scrollTop=0;resize()}
 let playing=false;
 next.addEventListener('click',()=>{
  if(playing)return;
  if(reduce.matches){openSky();back.focus({preventScroll:true});return}
  playing=true;next.disabled=true;third.inert=true;
  BunnyScene.play({onSky:openSky,onDone(){playing=false;third.inert=false;next.disabled=false;back.focus({preventScroll:true})}});
 });
 back.addEventListener('click',()=>{clearTimeout(fireworkTimer);stopFireworks();if(visited.size===wishes.length)finale.hidden=false;scene.hidden=true;third.hidden=false;next.focus({preventScroll:true})});
 scene.querySelectorAll('.wish-star-btn').forEach(button=>button.addEventListener('click',()=>{
  const i=Number(button.dataset.wish),first=!visited.has(i);visited.add(i);button.setAttribute('aria-pressed','true');title.textContent=wishes[i][0];message.textContent=wishes[i][1];
  card.classList.remove('wish-appear');void card.offsetWidth;card.classList.add('wish-appear');count.textContent=visited.size+' / '+wishes.length;
  if(first&&visited.size===wishes.length){fireworkTimer=setTimeout(()=>{if(!scene.hidden){finale.hidden=false;scene.classList.add('finale-active');finale.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'nearest'});launch()}},reduce.matches?0:900)}
 }));
 replay.addEventListener('click',launch);
 window.addEventListener('resize',()=>{if(!scene.hidden)resize()});
})();
