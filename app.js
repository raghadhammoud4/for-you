const opening=document.getElementById('opening');
const envelope=document.getElementById('openEnvelope');
const reveal=document.getElementById('reveal');
let opened=false;
envelope.addEventListener('click',()=>{
 if(opened)return;opened=true;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 envelope.classList.add('open');envelope.setAttribute('aria-disabled','true');
 setTimeout(()=>{
  reveal.hidden=false;opening.classList.add('fade');
  requestAnimationFrame(()=>requestAnimationFrame(()=>reveal.classList.add('visible')));
  setTimeout(()=>{opening.hidden=true},reduce?0:650);
 },reduce?0:1000)
});

const nextScene=document.getElementById('nextScene');
const nextPage=document.getElementById('nextPage');
const previousPage=document.getElementById('previousPage');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let transitioning=false;
nextPage.addEventListener('click',()=>{
 if(transitioning)return;
 transitioning=true;nextPage.disabled=true;
 const onSwap=()=>{reveal.hidden=true;nextScene.hidden=false;nextScene.scrollTop=0},onDone=()=>{nextPage.disabled=false;transitioning=false;previousPage.focus({preventScroll:true})};
 if(calm.matches){onSwap();onDone()}else Travel.bunny({onSwap,onDone});
});
previousPage.addEventListener('click',()=>{
 nextScene.hidden=true;
 reveal.hidden=false;
 nextPage.focus({preventScroll:true});
});


const calendar=document.getElementById('decemberCalendar');
for(const day of ['M','T','W','T','F','S','S']){const cell=document.createElement('span');cell.className='day-name';cell.textContent=day;calendar.appendChild(cell)}
calendar.appendChild(document.createElement('span'));
for(let day=1;day<=31;day++){const cell=document.createElement('span');cell.textContent=day;if(day===31){cell.className='new-year';cell.title='New Year’s Eve'}calendar.appendChild(cell)}
const disc=document.getElementById('spinDisc'),discControl=document.getElementById('discControl');
function toggleDisc(){const playing=disc.getAttribute('aria-pressed')==='true';disc.setAttribute('aria-pressed',String(!playing));disc.setAttribute('aria-label',playing?'Spin CD':'Pause CD spin');disc.classList.toggle('paused',playing);discControl.textContent=playing?'Spin CD':'Pause spin'}
disc.addEventListener('click',toggleDisc);discControl.addEventListener('click',toggleDisc);
const heartButton=document.getElementById('sendHeart'),heartMessage=document.getElementById('heartMessage');let hearts=0;
heartButton.addEventListener('click',()=>{hearts++;heartMessage.textContent=hearts===1?'A hug for you! ♡':hearts+' hugs for you! ♡';const heart=document.createElement('span');heart.className='floating-heart';heart.textContent='♡';heartButton.appendChild(heart);setTimeout(()=>heart.remove(),1000)});

const scrapNext=document.getElementById('scrapNext'),thirdScene=document.getElementById('thirdScene'),thirdBack=document.getElementById('thirdBack');
let catMoving=false;
scrapNext.addEventListener('click',()=>{
 if(catMoving)return;
 catMoving=true;scrapNext.disabled=true;thirdBack.disabled=true;thirdScene.hidden=false;thirdScene.scrollTop=0;
 const onDone=()=>{nextScene.hidden=true;scrapNext.disabled=false;thirdBack.disabled=false;catMoving=false;thirdBack.focus({preventScroll:true})};
 if(calm.matches)onDone();else Travel.cat(nextScene,{onDone});
});
thirdBack.addEventListener('click',()=>{thirdScene.hidden=true;nextScene.hidden=false;scrapNext.focus({preventScroll:true})});
