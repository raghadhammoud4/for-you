/* Two page changes. Travel.bunny({onSwap,onDone}): a bunny pulls a gingham cloth over the screen, then a heart opens in it.
   Travel.cat(page,{onDone}): a kitten rides a prize capsule and rolls the page up. Times in seconds. */
window.Travel=(()=>{
const OUT='#94687e',FUR='#fffaf0',cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,ph=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)},PI=Math.PI;
const HEART='M0,40 C-20,24 -50,4 -50,-20 C-50,-40 -36,-50 -23,-50 C-11,-50 -3,-42 0,-33 C3,-42 11,-50 23,-50 C36,-50 50,-40 50,-20 C50,4 20,24 0,40Z';
const eyes=c=>`<g id="tvOpen" stroke="none"><g id="tvY1"><ellipse rx="8" ry="11" fill="${c}"/><circle cx="2.5" cy="-4.5" r="3.4" fill="#fff"/><circle cx="-2.5" cy="4" r="1.7" fill="#fff" opacity=".8"/></g><g id="tvY2"><ellipse rx="8" ry="11" fill="${c}"/><circle cx="2.5" cy="-4.5" r="3.4" fill="#fff"/><circle cx="-2.5" cy="4" r="1.7" fill="#fff" opacity=".8"/></g></g>`;
const cheeks=`<g fill="#f7b4c6" stroke="none"><ellipse cx="-47" cy="-27" rx="13" ry="8"/><ellipse cx="47" cy="-27" rx="13" ry="8"/></g>`;
const limb=(id,c)=>`<g id="${id}" fill="none"><path stroke-width="27"/><path stroke="${c}" stroke-width="21.5"/></g>`;
function stage(svg,z){const el=document.createElement('div');el.setAttribute('aria-hidden','true');el.style.cssText='position:fixed;inset:0;overflow:hidden;z-index:'+z;el.innerHTML='<svg style="position:absolute;inset:0;width:100%;height:100%;display:block">'+svg+'</svg>';document.body.append(el);
 const $=i=>el.querySelector('#'+i);return{el,$,set(i,o){const n=$(i);for(const k in o)n.setAttribute(k,o[k])},limb(i,d){for(const p of $(i).children)p.setAttribute('d',d)}}}
function run(end,draw,finish,at){let t0=0;const stop=()=>finish();if(at){draw(0);return{seek:draw,stop}}
 draw(0);requestAnimationFrame(function f(n){t0=t0||n;const t=(n-t0)/1000;if(t>=end)return stop();draw(t);requestAnimationFrame(f)})}

function bunny({onSwap=()=>{},onDone=()=>{},at=false}={}){
 const T={pause:.95,tug:1.3,out:2.55,swap:2.65,peek:2.75,open:3.25,end:4.05};
 const st=stage(`<defs><pattern id="tvG" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#ffeaf2"/><rect width="28" height="56" fill="#f5a9c6" opacity=".5"/><rect width="56" height="28" fill="#f5a9c6" opacity=".5"/></pattern></defs>
 <path id="tvLace" fill="#fffafc" stroke="#dc9ab6" stroke-width="2.5"/><path id="tvCloth" fill="url(#tvG)" fill-rule="evenodd"/><path id="tvRim" d="${HEART}" fill="none" stroke="#fffafc" stroke-width="16" vector-effect="non-scaling-stroke" stroke-dasharray="1 17" stroke-linecap="round"/>
 <ellipse id="tvSh" fill="#000"/><g id="tvPuff" fill="#fff6fa"></g>
 <g id="tvB" stroke="${OUT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="-46" cy="-44" r="17" fill="${FUR}"/>${limb('tvA1',FUR)}
 <ellipse id="tvF1" rx="24" ry="12" fill="${FUR}"/><ellipse id="tvF2" rx="24" ry="12" fill="${FUR}"/>
 <g transform="translate(0,-15)"><path d="M-34,-94 C-48,-66 -56,-34 -50,-16 Q0,0 50,-16 C56,-34 48,-66 34,-94Z" fill="#c9e3d0"/><path d="M-50,-17 q8,9 16.6,3 q8,8 16.6,2 q8,8 16.8,1 q8,7 16.6,-1 q8,5 16.6,-3 q9,3 16.8,-5" fill="none" stroke="#fffafc" stroke-width="5"/></g>
 <g id="tvH"><g id="tvE1"><path d="M-15,0 C-24,-40 -16,-88 0,-88 C16,-88 24,-40 15,0Z" fill="${FUR}"/><path d="M-7,-8 C-12,-40 -8,-70 0,-70 C8,-70 12,-40 7,-8Z" fill="#f5b3c9" stroke="none"/></g><g id="tvE2"><path d="M-15,0 C-24,-40 -16,-88 0,-88 C16,-88 24,-40 15,0Z" fill="${FUR}"/><path d="M-7,-8 C-12,-40 -8,-70 0,-70 C8,-70 12,-40 7,-8Z" fill="#f5b3c9" stroke="none"/></g>
 <path d="M0,-108 C46,-108 76,-84 76,-50 C76,-14 44,4 0,4 C-44,4 -76,-14 -76,-50 C-76,-84 -46,-108 0,-108Z" fill="${FUR}"/>
 <g id="tvFace">${cheeks}${eyes('#4e3345')}<path id="tvShut" d="M-37,-42 q10,-11 20,0 M17,-42 q10,-11 20,0" fill="none" stroke="#4e3345" stroke-width="4"/><path d="M-6,-32 h12 q0,7 -6,7 q-6,0 -6,-7Z" fill="#e07f9f" stroke="none"/><path d="M-10,-20 q10,4 20,0 q-1,14 -10,14 q-9,0 -10,-14Z" fill="#e07f9f"/></g>
 <g transform="translate(34,-100) rotate(20)" fill="#ee86ab" stroke="#b9557d"><path d="M0,0 C-12,-24 -40,-26 -38,-4 C-38,18 -14,16 0,0Z"/><path d="M0,0 C12,-24 40,-26 38,-4 C38,18 14,16 0,0Z"/><circle r="9" fill="#f7a9c4"/></g></g>${limb('tvA2',FUR)}</g>`,30);
 let swapped=false;const swap=()=>{if(!swapped){swapped=true;onSwap()}};
 return run(T.end,t=>{
  const W=innerWidth,H=innerHeight,s=Math.min(1.3,W/420,H/560),fl=H*.8,x0=-90*s,x1=W*.36,x2=W+170*s,n=Math.max(3,Math.round((x2-x1)/(150*s)));
  const a=cl(t/T.pause),b=cl((t-T.tug)/(T.out-T.tug)),b2=b*b*(1.6-.6*b);
  const x=t<T.tug?mix(x0,x1,a):mix(x1,x2,b2),hp=t<T.tug?a*2:b2*n,q=hp%1,hop=Math.sin(q*PI)*(t<T.tug?44:58),air=hop/58,moving=(a>0&&a<1)||b>0;
  const tug=ph(t,T.pause,T.pause+.2)*(1-ph(t,T.tug,T.tug+.12)),land=moving?Math.max(0,1-Math.min(q,1-q)*7)*.12:0,sq=1-land+air*.05-tug*.06;
  st.set('tvB',{transform:`translate(${x},${fl-hop*s}) scale(${s}) rotate(${(moving?9:0)-air*5+tug*17}) scale(${2-sq},${sq})`,opacity:1});
  st.set('tvF1',{cx:-22-air*14,cy:-9,transform:`rotate(${air*24} -22 -9)`});st.set('tvF2',{cx:22-air*10,cy:-9,transform:`rotate(${air*24} 22 -9)`});
  st.set('tvH',{transform:`translate(0,-86) rotate(${-6-tug*8+air*3})`});const fp=-air*24+(moving?Math.cos(q*2*PI)*9:0)-tug*12;
  st.set('tvE1',{transform:`translate(-38,-88) rotate(${-15+fp})`});st.set('tvE2',{transform:`translate(20,-98) rotate(${7+fp})`});
  const bl=tug>.4||Math.abs(t-.5)<.07;st.set('tvFace',{transform:'translate(7,0)'});st.set('tvOpen',{opacity:bl?0:1});st.set('tvShut',{opacity:bl?1:0});st.set('tvY1',{transform:'translate(-25,-46)'});st.set('tvY2',{transform:'translate(29,-46)'});
  st.limb('tvA1','M-30,-76 Q-58,-88 -78,-84');st.limb('tvA2','M24,-74 Q-20,-52 -76,-66');
  st.set('tvSh',{cx:x,cy:fl+4*s,rx:(58-air*22)*s,ry:8*s,opacity:.22});
  let p='';for(let i=1;i<6;i++){const k=hp-i*.34;if(k<0||!moving)continue;const f=i/6,px=x-(i*46+40)*s;p+=`<path d="${HEART}" transform="translate(${px},${fl-(20+f*90+(i%2)*26)*s}) scale(${(.3-f*.16)*s*1.3}) rotate(${i*31})" fill="${i%2?'#f08fb2':'#fff6fa'}" opacity="${1-f}"/>`}st.$('tvPuff').innerHTML=p;
  if(t<T.swap){const e=x-84*s,r=20*s,edge=o=>{let d=`M-80,-60 H${e+o}`;for(let y=-60,i=0;y<H+60;y+=2*r,i++){const w=Math.sin(i*.55-t*7)*7*s*(moving?1:.4);d+=` L${e+o+w},${y} a${r},${r} 0 0 1 0,${2*r}`}return d+` L-80,${H+90}Z`};
   st.set('tvLace',{d:edge(0)});st.set('tvCloth',{d:edge(-13*s)});st.set('tvRim',{opacity:0})}
  else{swap();const big=Math.hypot(W,H)/46,pk=ph(t,T.peek,T.peek+.25)*(1+Math.sin(cl((t-T.peek)/.42)*PI)*.18),k=.9*s*pk+big*Math.pow(cl((t-T.open)/(T.end-T.open-.04)),2.6),cx=W/2,cy=H*.46,S=v=>v.replace(/(-?[\d.]+),(-?[\d.]+)/g,(m,u,w)=>`${cx+u*k},${cy+w*k}`);
   st.set('tvLace',{d:''});st.set('tvCloth',{d:`M-9,-9H${W+9}V${H+9}H-9Z `+(k>.01?S(HEART):'')});st.set('tvRim',{opacity:k>.05?1:0,transform:`translate(${cx},${cy}) scale(${Math.max(k,.001)})`});st.set('tvSh',{opacity:0})}
 },()=>{swap();st.el.remove();onDone()},at);
}

function cat(page,{onDone=()=>{},at=false}={}){
 const T={stop:1.05,go:1.95,end:3.55},O='#f3b277',st=stage(`<defs><linearGradient id="tvR"><stop offset="0" stop-color="#e7a9c2"/><stop offset=".35" stop-color="#fffafc"/><stop offset=".7" stop-color="#fbdce8"/><stop offset="1" stop-color="#cf86a6"/></linearGradient><linearGradient id="tvD"><stop offset="0" stop-color="#8c4a6c" stop-opacity=".35"/><stop offset="1" stop-color="#8c4a6c" stop-opacity="0"/></linearGradient><clipPath id="tvC"><circle r="74"/></clipPath></defs>
 <rect id="tvDrop" y="0" height="100%" fill="url(#tvD)"/><rect id="tvRoll" y="-5" fill="url(#tvR)" stroke="#c98aa8" stroke-width="2"/><ellipse id="tvSh" fill="#8c4a6c" opacity=".28"/>
 <g id="tvAll" stroke-linejoin="round" stroke-linecap="round"><g id="tvBall" clip-path="url(#tvC)"><circle r="74" fill="#fff6e6"/><rect x="-80" y="0" width="160" height="80" fill="#a9d3e6"/><g fill="#fff" opacity=".75"><circle cx="-34" cy="26" r="7"/><circle cx="2" cy="48" r="7"/><circle cx="36" cy="24" r="7"/></g><path d="${HEART}" transform="translate(0,-34) scale(.42)" fill="#ee86ab"/><rect x="-80" y="-6" width="160" height="12" fill="#ee9dbb" stroke="${OUT}" stroke-width="2.5"/></g><circle r="74" fill="none" stroke="${OUT}" stroke-width="3.5"/><path d="M-52,-30 A60,60 0 0 1 -22,-55" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/>
 <g id="tvK" stroke="${OUT}" stroke-width="3"><g id="tvTail" fill="none"><path stroke-width="23"/><path stroke="${O}" stroke-width="17.5"/></g>
 <ellipse id="tvF1" rx="20" ry="12" fill="${FUR}"/><ellipse id="tvF2" rx="20" ry="12" fill="${FUR}"/>
 <path d="M-34,-92 C-50,-60 -50,-22 -36,-15 Q0,-5 36,-15 C50,-22 50,-60 34,-92Z" fill="${FUR}"/><path d="M43,-62 C52,-34 46,-20 36,-15 Q28,-12 20,-11 C14,-34 22,-58 43,-62Z" fill="${O}" stroke="none"/><path d="M-34,-92 C-50,-60 -50,-22 -36,-15 Q0,-5 36,-15 C50,-22 50,-60 34,-92" fill="none"/>
 ${limb('tvA1',FUR)}${limb('tvA2',O)}
 <g id="tvH"><g id="tvE1"><path d="M-30,16 L-20,-42 Q-16,-50 -8,-43 L32,2Z" fill="${O}"/><path d="M-17,4 L-12,-26 L10,0Z" fill="#f5a9bf" stroke="none"/></g><g id="tvE2"><path d="M30,16 L20,-42 Q16,-50 8,-43 L-32,2Z" fill="${FUR}"/><path d="M17,4 L12,-26 L-10,0Z" fill="#f5a9bf" stroke="none"/></g>
 <path id="tvHd" d="M0,-102 C48,-102 80,-80 80,-46 C80,-12 46,4 0,4 C-46,4 -80,-12 -80,-46 C-80,-80 -48,-102 0,-102Z" fill="${FUR}"/><path d="M-8,-101 C-50,-101 -79,-80 -79,-50 C-60,-52 -16,-66 -8,-101Z" fill="${O}" stroke="none"/><path d="M0,-102 C48,-102 80,-80 80,-46 C80,-12 46,4 0,4 C-46,4 -80,-12 -80,-46 C-80,-80 -48,-102 0,-102Z" fill="none"/>
 <g stroke="#cf8a55" stroke-width="5"><path d="M6,-99 v14 M20,-97 v10"/></g><g fill="none" stroke-width="2.5"><path d="M-64,-34 l-27,-6 M-64,-25 l-27,3 M64,-34 l27,-6 M64,-25 l27,3"/></g>
 <g id="tvFace">${cheeks}${eyes('#5a4138')}<path id="tvShut" d="M-37,-42 q10,-11 20,0 M17,-42 q10,-11 20,0" fill="none" stroke="#5a4138" stroke-width="4"/><path d="M-6,-32 h12 q0,7 -6,7 q-6,0 -6,-7Z" fill="#e07f9f" stroke="none"/><path id="tvTng" d="M-6,-17 q6,3 12,0 v4 q0,9 -6,9 q-6,0 -6,-9Z" fill="#f08fa9" stroke-width="2.5"/><path d="M-15,-20 q7,8 15,0 q8,8 15,0" fill="none"/></g></g>
 <path d="M-34,-85 Q0,-68 34,-85" fill="none" stroke="#b9557d" stroke-width="13"/><path d="M-34,-85 Q0,-68 34,-85" fill="none" stroke="#ee86ab" stroke-width="8"/><g transform="translate(0,-68)"><circle r="10" fill="#ffd978" stroke="#b98a3e"/><path d="M-5,2 h10 M0,2 v5" stroke="#b98a3e" stroke-width="2.5"/></g></g></g><g id="tvLove"></g>`,30);
 page.style.zIndex=3;page.style.pointerEvents='none';
 return run(T.end,t=>{
  const W=innerWidth,H=innerHeight,s=Math.min(1.25,W/420,H/560),R=74*s,fl=H-10*s,x0=-120*s,x1=W*.36,x2=W+130*s;
  const a=1-Math.pow(1-cl(t/T.stop),2.2),b=cl((t-T.go)/(T.end-T.go-.05)),x=t<T.go?mix(x0,x1,a):mix(x1,x2,b*b*(1.5-.5*b)),d=(x-x0)/R,mv=t<T.go?1-ph(t,T.stop-.3,T.stop):ph(t,T.go,T.go+.25);
  const wob=Math.sin((t-T.stop)*13)*9*(t>T.stop?Math.exp(-(t-T.stop)*3.2):0)+Math.sin(d*2.4)*4*mv+b*7,rl=(16+cl(x/W)*34)*s;
  page.style.clipPath=`inset(0 0 0 ${cl(x,0,W+9)}px)`;st.set('tvRoll',{x:x-rl/2,width:rl,height:H+10,rx:rl/3});st.set('tvDrop',{x:x+rl/2-2,width:26*s});
  st.set('tvSh',{cx:x,cy:fl+2,rx:60*s,ry:7*s});st.set('tvAll',{transform:`translate(${x},${fl-R}) scale(${s})`});st.set('tvBall',{transform:`rotate(${d*180/PI})`});
  const bob=Math.abs(Math.sin(d*2.4))*5*mv,joy=ph(t,T.stop+.15,T.stop+.35)*(1-ph(t,T.go-.15,T.go+.05));
  st.set('tvK',{transform:`rotate(${wob*.35}) translate(0,${-72-bob}) rotate(${wob*.75})`});
  // on top of a ball rolling right, planted feet travel right with its surface
  const ft=o=>{const L=68,q=((d*74/L+o)%1+1)%1,A=17;return q<.5?[A*(4*q-1),0]:[A*(3-4*q),Math.sin((q-.5)*2*PI)*14]};
  [['tvF1',-19,0],['tvF2',19,.5]].forEach(([i,X,o])=>{const f=ft(o),px=X+f[0]*mv;st.set(i,{cx:px,cy:-7-f[1]*mv+px*px/150+bob})});
  st.set('tvH',{transform:`translate(0,-84) rotate(${-wob*.7+joy*7})`});const tw=Math.sin(t*9)*3;st.set('tvE1',{transform:`translate(-44,-86) rotate(${-10-tw*mv})`});st.set('tvE2',{transform:`translate(44,-86) rotate(${10+tw*mv})`});
  const bl=Math.abs(t-.6)<.07||Math.abs(t-2.5)<.07;st.set('tvOpen',{opacity:bl?0:1});st.set('tvShut',{opacity:bl||joy>.5?1:0});
  if(joy>.5&&!bl){st.set('tvShut',{d:'M17,-42 q10,-11 20,0'});st.set('tvY2',{opacity:0})}else{st.set('tvShut',{d:'M-37,-42 q10,-11 20,0 M17,-42 q10,-11 20,0'});st.set('tvY2',{opacity:1})}
  st.set('tvY1',{transform:`translate(-27,-45)`});st.set('tvY2',{transform:`translate(27,-45)`});st.set('tvFace',{transform:`translate(${mv*5},0)`});st.set('tvTng',{opacity:joy>.3?1:0});
  const w=Math.sin(t*12)*12*(mv*.6+.25)+wob;st.limb('tvA1',`M-32,-74 Q-56,-78 -76,${-92-w}`);st.limb('tvA2',mixArm(joy,w));
  const g=Math.sin(t*6)*14;st.limb('tvTail',`M-34,-30 C-78,-22 -92,-60 ${-82+g*.4},-88 Q${-78+g},-112 ${-94+g},-122`);
  let h='';if(t>T.stop+.2)for(let i=0;i<4;i++){const k=cl((t-T.stop-.2-i*.12)/.9);if(k>0&&k<1)h+=`<path d="${HEART}" fill="${i%2?'#f7a9c4':'#ee6f9b'}" transform="translate(${x+(70+i*22+Math.sin(k*6+i)*9)*s},${fl-R*2-(150+k*110-i*14)*s}) scale(${(.2+.12*(i%2))*s*Math.sin(Math.min(1,k*3)*PI/2)})" opacity="${1-k*k}"/>`}st.$('tvLove').innerHTML=h;
 },()=>{st.el.remove();page.style.clipPath=page.style.zIndex=page.style.pointerEvents='';onDone()},at);
 function mixArm(j,w){return `M32,-74 Q${mix(56,64,j)},${mix(-78,-84,j)} ${mix(76,66,j)},${mix(-92+w,-128,j)}`}
}
return{bunny,cat}})();
