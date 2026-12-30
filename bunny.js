/* Sleepy bunny scene. BunnyScene.play({onSky, onDone}) : one timeline, all times in seconds. */
window.BunnyScene=(()=>{
const T={walk:.3,stop:3,reach:3.2,touch:3.75,flip:3.82,off:3.95,back:4.25,hug:4.8,crouch:6.5,jump:6.95,release:7.12,burst:8.1,sky:8.25,fade:8.5,end:10.3};
const OUT='#94687e',FUR='#fffaf0',PINK='#f8c9d8';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k;
const ph=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const mp=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)];
const star=(r,n=.5)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*n:r;return(Math.cos(a)*q).toFixed(1)+','+(Math.sin(a)*q).toFixed(1)}).join(' ');
const css=`.bs{position:fixed;inset:0;z-index:1000;overflow:hidden;background:none;touch-action:none}
.bs svg,.bs canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`;
const html=`<svg aria-hidden="true"><defs>
<radialGradient id="bsWall"><stop offset="0" stop-color="#fffaf5"/><stop offset="1" stop-color="#f9d9e8"/></radialGradient>
<radialGradient id="bsGlow"><stop offset="0" stop-color="#fff3b8" stop-opacity=".95"/><stop offset=".3" stop-color="#ffdf86" stop-opacity=".45"/><stop offset="1" stop-color="#ffd76e" stop-opacity="0"/></radialGradient>
<radialGradient id="bsShade" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5a3a10" stop-opacity=".08"/><stop offset=".35" stop-color="#1d1430" stop-opacity=".42"/><stop offset="1" stop-color="#080a17" stop-opacity=".93"/></radialGradient>
<linearGradient id="bsCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5b1ec"/><stop offset="1" stop-color="#a68fd8"/></linearGradient>
<linearGradient id="bsStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffcf63"/></linearGradient>
<pattern id="bsDots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="3" fill="#fff" opacity=".65"/><circle cx="33" cy="33" r="3" fill="#fff" opacity=".65"/></pattern></defs>
<g id="bsRoom"><rect id="bsW" width="100%" height="100%" fill="url(#bsWall)"/><rect width="100%" height="100%" fill="url(#bsDots)"/><g id="bsFloor"><rect width="100%" height="4000" fill="#f3c3d6"/><rect width="100%" height="12" fill="#fff4f8"/><rect y="12" width="100%" height="5" fill="#e3a7c0" opacity=".6"/></g>
<g id="bsSwitch"><rect x="-23" y="-34" width="50" height="74" rx="11" fill="#dba9c0"/><rect x="-26" y="-38" width="52" height="74" rx="11" fill="#fffaf2" stroke="${OUT}" stroke-width="2.5"/><rect x="-13" y="-23" width="26" height="44" rx="6" fill="#e58fb1" stroke="${OUT}" stroke-width="2"/><rect id="bsRock" x="-11" width="22" height="20" rx="5" fill="#ffc6da"/></g></g>
<rect id="bsDark" width="100%" height="100%" fill="#080a17" opacity="0"/>
<ellipse id="bsShadow" fill="#8c4a6c"/>
<g id="bsB" stroke="${OUT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<circle cx="-46" cy="-44" r="16" fill="${FUR}"/>
<g id="bsF1"><ellipse rx="23" ry="12" fill="${FUR}"/></g><g id="bsF2"><ellipse rx="23" ry="12" fill="${FUR}"/></g>
<g id="bsBody"><path d="M-36,-94 C-52,-60 -52,-20 -38,-14 Q0,-4 38,-14 C52,-20 52,-60 36,-94Z" fill="${PINK}"/><path d="M0,-28 c-16,-11 -11,-22 -4,-21 q3,1 4,5 q1,-4 4,-5 c7,-1 12,10 -4,21Z" fill="#e88fae" stroke="none"/>
<g id="bsHead"><g id="bsE1"><path d="M-15,0 C-24,-40 -16,-84 0,-84 C16,-84 24,-40 15,0Z" fill="${FUR}"/><path d="M-7,-8 C-12,-40 -8,-68 0,-68 C8,-68 12,-40 7,-8Z" fill="#f5b3c9" stroke="none"/></g>
<g id="bsE2"><path d="M-15,0 C-24,-40 -16,-84 0,-84 C16,-84 24,-40 15,0Z" fill="${FUR}"/><path d="M-7,-8 C-12,-40 -8,-68 0,-68 C8,-68 12,-40 7,-8Z" fill="#f5b3c9" stroke="none"/></g>
<path d="M0,-108 C46,-108 76,-84 76,-50 C76,-14 44,4 0,4 C-44,4 -76,-14 -76,-50 C-76,-84 -46,-108 0,-108Z" fill="${FUR}"/>
<g id="bsFace" stroke-width="3.5"><ellipse cx="-46" cy="-28" rx="13" ry="8" fill="#f7b4c6" stroke="none"/><ellipse cx="46" cy="-28" rx="13" ry="8" fill="#f7b4c6" stroke="none"/>
<g id="bsOpen" stroke="none"><g id="bsY1"><ellipse rx="7.5" ry="10" fill="#4e3345"/><circle cx="2.5" cy="-4" r="3" fill="#fff"/></g><g id="bsY2"><ellipse rx="7.5" ry="10" fill="#4e3345"/><circle cx="2.5" cy="-4" r="3" fill="#fff"/></g></g>
<path id="bsShut" d="M-36,-44 q9,7 18,0 M18,-44 q9,7 18,0" fill="none" stroke="#4e3345"/>
<path d="M-6,-32 h12 q0,7 -6,7 q-6,0 -6,-7Z" fill="#e07f9f" stroke="none"/><path id="bsMouth" fill="none"/></g>
<path id="bsCone" fill="url(#bsCap)" stroke="#7d65ae"/><g fill="#fff3bf" stroke="none"><polygon points="${star(8,.45)}" transform="translate(16,-124) rotate(12)"/><polygon points="${star(6,.45)}" transform="translate(-22,-138) rotate(-14)"/></g>
<path d="M-60,-86 Q0,-118 60,-86" fill="none" stroke="#7d65ae" stroke-width="24"/><path d="M-60,-86 Q0,-118 60,-86" fill="none" stroke="#e6dbfa" stroke-width="19"/>
<circle id="bsPom" r="14" fill="#fff3c9" stroke="#c9a961"/></g></g>
<g id="bsA1" fill="none"><path stroke-width="28"/><path stroke="${FUR}" stroke-width="22.5"/></g></g>
<g id="bsB2" stroke="${OUT}" stroke-linecap="round" fill="none"><g id="bsA2"><path stroke-width="28"/><path stroke="${FUR}" stroke-width="22.5"/></g></g>
<rect id="bsLit" width="100%" height="100%" fill="url(#bsShade)" opacity="0"/>
<g id="bsTrail" fill="#ffe9a6"></g>
<g id="bsS"><circle id="bsG" r="100" fill="url(#bsGlow)"/><polygon points="${star(24,.52)}" fill="url(#bsStar)" stroke="#ffd874" stroke-width="5" stroke-linejoin="round"/></g></svg><canvas aria-hidden="true"></canvas>`;
let busy=false;
function play({onSky=()=>{},onDone=()=>{},at=null}={}){
 if(busy)return;busy=true;
 if(!document.getElementById('bsCss')){const s=document.createElement('style');s.id='bsCss';s.textContent=css;document.head.append(s)}
 const el=document.createElement('div');el.className='bs';el.innerHTML=html;document.body.append(el);
 const $=i=>el.querySelector('#'+i),svg=el.querySelector('svg'),cv=el.querySelector('canvas'),cx=cv.getContext('2d');
 const set=(i,o)=>{const n=$(i);for(const k in o)n.setAttribute(k,o[k])};
 let W,H,s,floor,stopX,sw,raf=0,t0=0,sky=false,done=false;
 function size(){W=innerWidth;H=innerHeight;s=Math.min(1.25,W/400,H/560);floor=H*.74;stopX=W/2-52*s;sw=[stopX+124*s,floor-132*s];
  const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  set('bsFloor',{transform:`translate(0,${floor-28*s})`});set('bsSwitch',{transform:`translate(${sw}) scale(${s})`})}
 const bits=Array.from({length:360},(_,i)=>({x:Math.random(),y:Math.random(),r:i%12?0.8+Math.random()*1.7:3+Math.random()*3,x4:i%12===0,d:Math.random()*.25,v:1.1+Math.random()*.7,p:Math.random()*6,c:['#fff7e7','#f8c7eb','#ddcbff','#bce6ff'][i%4]}));
 const arm=(id,a,e,h)=>{const d=`M${a} Q${e} ${h}`;for(const p of $(id).children)p.setAttribute('d',d)};
 function draw(t){
  // walk: foot moves back at exactly body speed while planted, so it never slides
  const wk=cl((t-T.walk)/(T.stop-T.walk)),ease=wk<.8?wk/.9:(.8+(wk-.8)*(1-(wk-.8)/.4))/.9,from=-130*s,x=mix(from,stopX,Math.min(1,ease));
  const L=76,cyc=((x-stopX)/s)/L,mv=1-ph(t,T.stop-.25,T.stop+.1);
  const foot=o=>{const q=((cyc+o)%1+1)%1,A=L/4;return q<.5?[A*(1-4*q),0]:[A*(4*q-3),Math.sin((q-.5)*2*Math.PI)*15]};
  const f1=foot(.25),f2=foot(.75),bob=Math.abs(Math.sin(cyc*2*Math.PI))*6*mv;
  const cr=ph(t,T.crouch,T.jump-.05)*(1-ph(t,T.jump,T.release)),jt=cl((t-T.jump)/.62),hop=t>T.jump?Math.sin(jt*Math.PI)*34:0,land=t>T.jump+.6?Math.sin(cl((t-T.jump-.6)/.3)*Math.PI)*.07:0;
  const sq=1-cr*.17-land+Math.sin(t*2.6)*.008+(hop>4?.05:0);
  const B=`translate(${x},${floor-hop*s}) scale(${s})`;set('bsB',{transform:B});set('bsB2',{transform:B});
  set('bsF1',{transform:`translate(${-20+f1[0]*mv},${-9-f1[1]*mv})`});set('bsF2',{transform:`translate(${21+f2[0]*mv},${-9-f2[1]*mv})`});
  const lean=2.5*mv+ph(t,T.reach,T.touch)*(1-ph(t,T.back,T.hug))*4,sway=Math.sin(cyc*2*Math.PI)*2.5*mv;
  set('bsBody',{transform:`translate(0,${-bob}) rotate(${lean}) scale(${2-sq},${sq})`});
  const down=ph(t,T.back+.1,T.hug)*(1-ph(t,T.crouch,T.jump)),up=ph(t,T.jump,T.release+.1),reach=ph(t,T.reach,T.touch)*(1-ph(t,T.back,T.hug));
  set('bsHead',{transform:`translate(0,${-88+down*3}) rotate(${sway-down*3-up*7})`});
  const flap=Math.sin(cyc*4*Math.PI-.8)*6*mv+Math.sin(t*1.8)*1.2+cr*8-(hop/34)*9;
  set('bsE1',{transform:`translate(-60,-66) rotate(${-46-flap})`});set('bsE2',{transform:`translate(46,-82) rotate(${22+flap})`});
  set('bsFace',{transform:`translate(${5*mv+reach*6-down*2},${down*6-up*9})`});
  const blink=[1.1,1.35,2.4,4.75,5.9].some(b=>Math.abs(t-b)<.085)?1:0,wide=1-.28*(1-up)*(1-reach*.5);
  set('bsOpen',{opacity:1-blink});set('bsShut',{opacity:blink});
  const gx=reach*3-down*1.5+mv*2,gy=down*3-up*3;for(const [i,X] of [['bsY1',-27],['bsY2',27]])set(i,{transform:`translate(${X+gx},${-46+gy}) scale(1,${wide})`});
  const sm=Math.max(down,up);set('bsMouth',{d:up>.4?'M-9,-20 q9,4 18,0 q-1,13 -9,13 q-8,0 -9,-13Z':`M${-7-sm*4},-20 q${7+sm*4},${5+sm*6} ${14+sm*8},0`,fill:up>.4?'#e07f9f':'none'});
  // cap: tip trails behind the walk and swings after the jump
  const sg=Math.sin(cyc*4*Math.PI-1.4)*7*mv+(hop/34)*-26+Math.sin(t*2)*2+(t>T.stop?Math.sin((t-T.stop)*7)*12*Math.exp(-(t-T.stop)*2.2):0);
  const tx=-104+sg*.4-mv*5,ty=-84+sg-cr*8;
  set('bsCone',{d:`M-60,-88 C-58,-118 -74,-140 ${tx+4},${ty-8} C${tx-6},${ty-46} -70,-192 -8,-182 C38,-174 58,-130 60,-88 Q0,-118 -60,-88Z`});set('bsPom',{cx:tx,cy:ty+4});
  // arms, in bunny coordinates
  const by=v=>-88+(v+88)*sq-bob;
  let sp=[-22,by(-58)],R=[30+Math.sin(cyc*2*Math.PI)*12*mv,by(-52)];
  R=mp(R,[(sw[0]-x)/s-7,(sw[1]-floor)/s+2+ph(t,T.touch,T.flip)*8],reach);
  sp=mp(sp,[0,by(-62)],ph(t,T.back,T.hug));R=mp(R,[20,by(-54)],ph(t,T.back,T.hug));let Lh=[sp[0]-mix(4,18,ph(t,T.back,T.hug)),sp[1]+10];
  const lift=Math.sin(cl((t-T.hug)/1.7)*Math.PI)*7;sp[1]-=lift;Lh[1]-=lift;if(t>T.hug)R[1]-=lift;
  if(cr>0){sp[1]+=cr*14;R[1]+=cr*14;Lh[1]+=cr*14}
  const drop=ph(t,T.burst-.1,T.burst+.5),upL=mp([-62,-196],[-52,-62],drop),upR=mp([84,-180],[52,-62],drop);
  if(up>0){Lh=mp(Lh,upL,up);R=mp(R,upR,up);sp=mp(sp,[14,-226],up)}
  arm('bsA1',[-34,by(-80)],[-54,mix(-62,-120,up*(1-drop))],Lh);arm('bsA2',[34,by(-80)],[mix(52,60,reach),mix(-60,-84,reach)-up*(1-drop)*60],R);
  // star, in screen coordinates
  const toS=p=>[x+p[0]*s,floor-hop*s+p[1]*s],end=[W/2,H*.2],rel=[x+14*s,floor-(226+26)*s],fl=k=>{const e=1-Math.pow(1-k,2),c=[W/2+70*s,Math.min(end[1],rel[1])-50*s];return[0,1].map(i=>(1-e)**2*rel[i]+2*e*(1-e)*c[i]+e*e*end[i])};
  const k=cl((t-T.release)/(T.burst-T.release)),S=t<T.release?toS(sp):fl(k),pop=ph(t,T.burst-.12,T.burst+.18),dk=ph(t,T.flip+.04,T.off+.04);
  set('bsS',{transform:`translate(${S}) scale(${s*(1+pop*2.2)}) rotate(${Math.sin(t*2)*6+k*540})`,opacity:1-ph(t,T.burst+.02,T.burst+.3)});
  set('bsG',{r:mix(52,118,dk)*(1+Math.sin(t*4)*.05),opacity:mix(.7,1,dk)});
  let tr='';if(k>0&&t<T.burst+.6)for(let i=1;i<22;i++){const q=k-i*.026-(t>T.burst?(t-T.burst)*.4:0);if(q<=0)break;const p=fl(Math.min(1,q)),j=Math.sin(i*47)*i*.9*s;tr+=`<circle cx="${p[0]+j}" cy="${p[1]+i*i*.05*s}" r="${(4.6-i*.18)*s}" opacity="${(1-i/22)*(1-cl((t-T.burst)/.5))}"/>`}$('bsTrail').innerHTML=tr;
  set('bsRock',{y:mix(-21,0,ph(t,T.touch+.02,T.flip))});set('bsDark',{opacity:dk});set('bsLit',{opacity:dk*.97});
  set('bsShade',{cx:S[0],cy:S[1],r:240*s});
  set('bsShadow',{cx:x,cy:floor+3*s,rx:(64-hop*.6)*s,ry:9*s,opacity:.26*(1-dk*.9)});
  svg.style.opacity=1*ph(t,0,.35)*(1-ph(t,T.fade,T.fade+1.1));
  cx.clearRect(0,0,W,H);
  if(t>T.burst){const a=t-T.burst,o=1-ph(t,T.end-.7,T.end);for(const b of bits){const q=cl((a-b.d*.3)/(.45+b.v*.95*Math.hypot(b.x*W-end[0],b.y*H-end[1])/Math.hypot(W,H))),e=1-Math.pow(1-q,3);if(q<=0)continue;const px=mix(end[0],b.x*W,e),py=mix(end[1],b.y*H,e)+(1-e)*0,r=b.r*(1+(1-e)*.9);
   cx.globalAlpha=o*(.65+.35*Math.sin(t*5+b.p));cx.fillStyle=b.c;cx.beginPath();if(b.x4){cx.moveTo(px,py-r*1.7);cx.quadraticCurveTo(px,py,px+r*1.7,py);cx.quadraticCurveTo(px,py,px,py+r*1.7);cx.quadraticCurveTo(px,py,px-r*1.7,py);cx.quadraticCurveTo(px,py,px,py-r*1.7)}else cx.arc(px,py,r,0,7);cx.fill()}cx.globalAlpha=1}
 }
 function openSky(){if(!sky){sky=true;onSky()}}
 function finish(){if(done)return;done=true;openSky();cancelAnimationFrame(raf);removeEventListener('resize',size);el.remove();busy=false;onDone()}
 function tick(n){if(!t0)t0=n;const t=(n-t0)/1000;if(t>=T.sky)openSky();if(t>=T.end)return finish();draw(t);raf=requestAnimationFrame(tick)}
 addEventListener('resize',size);size();draw(0);
 if(at!==null){return{seek(t){if(t>=T.sky)openSky();draw(t)},finish}}
 raf=requestAnimationFrame(tick);
}
return{play}})();
