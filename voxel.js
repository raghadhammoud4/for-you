/* Every occupied point is one actual little cube in 3D space.
   The renderer projects exposed cube faces with depth and lighting. No images. */
(() => {
const canvas=document.getElementById('couple'),ctx=canvas.getContext('2d');
const voxels=new Map();
const key=(x,y,z)=>x+','+y+','+z;
const color={
skin:'#f3c4a3',skinShadow:'#d9a184',skinLight:'#ffdbb7',blush:'#e99b9b',
brown:'#75462f',brownDark:'#4d3025',brownLight:'#9b6244',brownHi:'#ac7653',
black:'#25232b',blackDark:'#171922',blackLight:'#383744',blackHi:'#41414c',
blue:'#28516b',blueShade:'#1d3b51',blueLight:'#366782',cream:'#e8e2d6',creamShade:'#c1beb5',creamLight:'#f5f0e6',
navy:'#242b3d',navyLight:'#344056',navyDark:'#1d2231',white:'#f5f2ea',shoeShade:'#aaa9a5',sole:'#898b8e',
eye:'#53382b',eyeDark:'#30252c',eyeLight:'#ad7652',mouth:'#a45e60'};
function v(x,y,z,c){x=Math.round(x);y=Math.round(y);z=Math.round(z);voxels.set(key(x,y,z),{x,y,z,c:color[c]||c})}
function cuboid(x1,x2,y1,y2,z1,z2,c){for(let x=x1;x<=x2;x++)for(let y=y1;y<=y2;y++)for(let z=z1;z<=z2;z++)v(x,y,z,c)}
function ellipsoid(cx,cy,cz,rx,ry,rz,c){for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){if(((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1.02)v(x,y,z,c)}}
function head(cx,base,girl){
 const hair=girl?'brown':'black',dark=girl?'brownDark':'blackDark',light=girl?'brownLight':'blackLight',hi=girl?'brownHi':'blackHi';
 for(let Y=0;Y<15;Y++){
  let radius=Y===0?4:Y===1?5:Y===2?6:Y===14?4:Y===13?6:7;
  for(let X=-radius;X<=radius;X++)for(let z=-6;z<=5;z++){
   // Beveled square head silhouette, formed by discrete cubes, not smoothed.
   if((Math.abs(X)>=radius&&Math.abs(z)>=5)||(Y===0&&Math.abs(z)>=4)||(Y===14&&Math.abs(z)>=4))continue;
   let c='skin';
   if(z<0 || Y>=12 || Math.abs(X)>=6 && Y>=5 || Y>=10 && z<4)c=hair;
   if(Y===0||Y===1&&Math.abs(X)>=4)c='skinShadow';
   if(c===hair){
    if(z<0&&Y<7)c=dark;
    else if((X+Y*2+z*3+100)%9===0)c=light;
   }
   // Sculpt the asymmetrical fringe matching the reference.
   if(z>=4){
    const fringe=girl?(X< -3?8+Math.floor((X+7)/2):X<1?11:X<4?10:8):(X< -3?7:X<0?9:X<3?11:9);
    if(Y>=fringe){c=hair;if((X+Y+20)%5===0)c=light}
    else if(Math.abs(X)<=5&&Y>=2)c='skin';
   }
   v(cx+X,base+Y,z,c)
  }
 }
 // Hair cap in stepped layers.
 for(let X=-6;X<=6;X++)for(let Y=12;Y<=15;Y++){
  if(Math.abs(X)+Math.max(0,Y-13)>7)continue;
  for(let z=-5;z<=4;z++)if(Math.abs(z)<5||Math.abs(X)<=4)v(cx+X,base+Y,z,((X+Y+20)%6===0)?light:hair)
 }
 if(girl){
  // High chestnut ponytail/bun, swept to her left.
  ellipsoid(cx-3,base+16,-3,5,4,4,'brownDark');
  ellipsoid(cx-3,base+17,-1,4,3,4,'brown');
  for(let i=0;i<3;i++)cuboid(cx-6+i,cx-5+i,base+17+i%2,base+18+i%2,1,2,'brownLight');
  cuboid(cx-5,cx-1,base+14,base+15,-6,-3,'brownLight');
  // Side strands around cheeks.
  for(let y=5;y<=10;y++){v(cx-7,base+y,3,'brownDark');v(cx-6,base+y,4,'brown')}
  for(let y=6;y<=10;y++){v(cx+6,base+y,5,'brown');v(cx+7,base+y,2,'brownDark')}
  // Forward swooping strand.
  for(let i=0;i<6;i++){let y=13-Math.floor(i*.75);v(cx-5+i,base+y,6,'brownLight');v(cx-5+i,base+y+1,6,'brown')}
 }else{
  // Kou's uneven charcoal spikes and thick diagonal bangs.
  cuboid(cx-7,cx-6,base+9,base+13,-1,3,'black');
  cuboid(cx+6,cx+7,base+9,base+13,-3,2,'black');
  cuboid(cx-5,cx-2,base+15,base+16,-3,1,'black');
  cuboid(cx+1,cx+3,base+15,base+16,-3,1,'blackLight');
  v(cx-6,base+15,0,'black');v(cx+5,base+15,-1,'black');v(cx+7,base+13,-1,'black');
  for(let i=0;i<7;i++){let y=13-Math.floor(i*.82);v(cx+2-i,base+y,6,'blackLight');v(cx+2-i,base+y+1,6,'black')}
  for(let i=0;i<4;i++)v(cx+5-i,base+11+i,6,'black')
 }
 // Small ears and hair behind them.
 for(let sign of [-1,1]){cuboid(cx+sign*7,cx+sign*7,base+4,base+6,0,3,'skinShadow');v(cx+sign*7,base+5,4,'skin');}
 // Flat, expressive eyes colored on the front face; no protruding pupils.
 for(const side of [-1,1]){
  const X=cx+side*3;
  if(girl){
   // Rounded little brown eyes, warm glints, and a fine lash edge.
   const rows=[['skin','eyeDark','eyeDark','skin'],['creamLight','eyeLight','eye','eyeDark'],['creamLight','eyeLight','eye','eyeDark'],['skin','eyeLight','eye','skin']];
   rows.forEach((row,j)=>row.forEach((c,i)=>v(X+i-2,base+8-j,5,c)));
   v(X-1,base+7,5,'creamLight');
   v(X+side,base+4,5,'blush');
  }else{
   // Kou has narrower eyes and a softer, neutral expression.
   const rows=[['skin','eyeDark','eyeDark','eyeDark'],['creamLight','blackLight','eyeDark','creamLight'],['skin','blackLight','eyeDark','skin']];
   rows.forEach((row,j)=>row.forEach((c,i)=>v(X+i-2,base+7-j,5,c)));
   if(side===1)v(X,base+9,5,'blackDark');
  }
 }
 v(cx,base+4,5,'skinLight');
 if(girl){v(cx-1,base+2,5,'#bf7773');v(cx,base+2,5,'#bf7773');v(cx+1,base+3,5,'#bf7773')}
 else {v(cx-1,base+2,5,'#b98776');v(cx,base+2,5,'#b98776')}

}
function torso(cx,base,top,girl){
 for(let y=base;y<=top;y++){
  let w=y>=top-1?5:6;for(let x=-w;x<=w;x++)for(let z=-3;z<=3;z++){
   if(Math.abs(x)===w&&Math.abs(z)===3)continue;
   let c='cream';
   if(Math.abs(x)>=5||y>=top-2&&Math.abs(x)>=2)c='blue';
   if(z<0)c=Math.abs(x)>=4?'blueShade':'creamShade';
   if(z===3&&x===0&&y<top-1)c='creamShade';
   if(y===base)c=Math.abs(x)>=5?'blueShade':'creamShade';
   v(cx+x,y,z,c)
  }
 }
 // High, open blue collar; dark undershirt at the neckline.
 cuboid(cx-2,cx+2,top,top+1,1,3,'navyDark');
 cuboid(cx-4,cx-3,top-1,top+2,3,4,'blueLight');
 cuboid(cx+3,cx+4,top-1,top+2,3,4,'blue');
 cuboid(cx-2,cx+2,top+2,top+3,-1,2,'skin');
 // Jacket pockets and zip.
 for(let i=0;i<3;i++){v(cx-4+i,base+3+i,4,'creamShade');v(cx+4-i,base+3+i,4,'creamShade')}
}
function legs(cx,base){
 for(let side of [-1,1]){
  let X=cx+side*3;
  for(let y=3;y<base;y++)for(let dx=-2;dx<=2;dx++)for(let z=-3;z<=2;z++){
   if(Math.abs(dx)===2&&z===-3)continue;
   v(X+dx,y,z,dx===side*2?'navyLight':z<0?'navyDark':'navy');
  }
  // White sneakers built from cubes and projecting toes.
  cuboid(X-2,X+2,0,0,-3,5,'sole');
  cuboid(X-2,X+2,1,2,-3,5,'white');
  cuboid(X-2,X+2,3,3,-2,2,'shoeShade');
  cuboid(X-1,X+1,3,3,3,4,'white');
  for(let i=-1;i<=1;i++)v(X+i,3,5,'creamShade')
 }
}
function armPath(points,c){
 // Rectangular sleeve cross-sections interpolate from shoulder to wrist.
 for(let i=0;i<points.length-1;i++){
  const [x,y,z]=points[i], [a,b,d]=points[i+1];let n=Math.max(Math.abs(a-x),Math.abs(b-y),Math.abs(d-z),1);
  for(let j=0;j<=n;j++){let q=j/n,X=Math.round(x+(a-x)*q),Y=Math.round(y+(b-y)*q),Z=Math.round(z+(d-z)*q);cuboid(X-1,X+1,Y-1,Y+1,Z-2,Z+2,c);cuboid(X-1,X+1,Y-1,Y+1,Z+2,Z+2,'blueLight')}
 }
}
const F=-12,K=12;
// The shorter Futaba, taller Kou: identical track jackets and their connected inner hands.
legs(F,15);torso(F,15,27,true);head(F,30,true);
legs(K,18);torso(K,18,31,false);head(K,35,false);
armPath([[F-6,25,0],[F-8,20,0],[F-8,15,1]],'blue');
cuboid(F-9,F-7,12,14,-1,3,'skin');cuboid(F-9,F-7,14,14,-1,3,'blueShade');
armPath([[K+6,29,0],[K+8,23,0],[K+8,18,1]],'blue');
cuboid(K+7,K+9,15,17,-1,3,'skin');cuboid(K+7,K+9,17,17,-1,3,'blueShade');
armPath([[F+6,25,0],[F+8,20,1],[-3,18,3]],'blue');
armPath([[K-6,29,0],[K-8,23,1],[3,18,3]],'blue');
cuboid(-3,-2,17,19,1,5,'blueShade');cuboid(2,3,17,19,1,5,'blueShade');
cuboid(-2,0,16,18,2,5,'skin');cuboid(0,2,16,18,2,5,'skinShadow');cuboid(-1,1,17,18,5,5,'skinLight');
const faceDefs=[
 {n:[1,0,0],c:[[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5],[.5,-.5,.5]],shade:.72},
 {n:[-1,0,0],c:[[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5],[-.5,-.5,-.5]],shade:.70},
 {n:[0,1,0],c:[[-.5,.5,-.5],[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5]],shade:1.12},
 {n:[0,-1,0],c:[[-.5,-.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5]],shade:.51},
 {n:[0,0,1],c:[[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,.5]],shade:1},
 {n:[0,0,-1],c:[[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5],[.5,-.5,-.5]],shade:.76}
];
function shade(hex,s){let num=parseInt(hex.slice(1),16);return 'rgb('+[num>>16,(num>>8)&255,num&255].map(v=>Math.round(Math.min(255,v*s))).join(',')+')'}
const faces=[];
for(const {x,y,z,c} of voxels.values())for(const f of faceDefs){const [a,b,d]=f.n;if(!voxels.has(key(x+a,y+b,z+d)))faces.push({x,y,z,n:f.n,pts:f.c.map(([a,b,d])=>[x+a,y+b,z+d]),fill:shade(c,f.shade),edge:shade(c,f.shade*.88)})}
let w=1,h=1,scale=1,zoom=1,yaw=-.13,pitch=.12,drag=false,lastX=0,lastY=0,lastFrame=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const dpr=Math.min(devicePixelRatio||1,2);w=rect.width;h=rect.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);scale=Math.min(w/49,h/62);
}
new ResizeObserver(resize).observe(canvas);
function render(t){
 if(!document.getElementById('reveal').hidden && w>1){
  const elapsed=lastFrame?Math.min(t-lastFrame,100):0;
  if(!reduced)yaw=(yaw+elapsed*Math.PI*2/18000)%(Math.PI*2);
  const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  function tr(x,y,z){const X=x*cy-z*sy,Z=x*sy+z*cy,Y=y-24;return [X,Y*cp-Z*sp,Y*sp+Z*cp]}
  function pr(x,y,z){const [a,b,c]=tr(x,y,z);return [w/2+a*scale*zoom,h*.54-b*scale*zoom,c]}
  const drawn=[];
  for(const f of faces){const [a,b,d]=f.n;let n=(a*sy+d*cy)*cp+b*sp;if(n<=.001)continue;const p=f.pts.map(([a,b,d])=>pr(a,b,d)),depth=p.reduce((sum,k)=>sum+k[2],0)/4;drawn.push({p,depth,fill:f.fill,edge:f.edge})}
  drawn.sort((a,b)=>a.depth-b.depth);ctx.clearRect(0,0,w,h);ctx.lineJoin='round';ctx.lineWidth=Math.max(.3,scale*zoom*.065);
  for(const {p,fill,edge} of drawn){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<4;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=edge;ctx.stroke()}
  // Place the names just above the heads, following their three-dimensional positions.
  for(const [cls,x,y] of [['fofo',F,51],['rory',K,55]]){const el=document.querySelector('.'+cls);const p=pr(x,y,0);el.style.left=p[0]+'px';el.style.top=p[1]+'px'}
 }
 lastFrame=t;
 requestAnimationFrame(render);
}
const range=document.getElementById('zoomRange'),zoomValue=document.getElementById('zoomValue');
function setZoom(next){zoom=Math.max(.5,Math.min(1.7,next));const p=Math.round(zoom*100);range.value=p;zoomValue.textContent=p+'%';document.getElementById('zoomOut').disabled=zoom<=.5;document.getElementById('zoomIn').disabled=zoom>=1.7}
range.addEventListener('input',()=>setZoom(Number(range.value)/100));
document.getElementById('zoomOut').onclick=()=>setZoom(zoom-.1);
document.getElementById('zoomIn').onclick=()=>setZoom(zoom+.1);
document.getElementById('zoomReset').onclick=()=>setZoom(1);
canvas.addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.0016))},{passive:false});
const touches=new Map();let pinch=0;
function distance(){let [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.addEventListener('pointerdown',e=>{
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
 if(touches.size===2){pinch=distance();drag=false;return}
 drag=true;lastX=e.clientX;lastY=e.clientY;
});
canvas.addEventListener('pointermove',e=>{
 if(!touches.has(e.pointerId))return;touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===2){let now=distance();if(pinch>0)setZoom(zoom*now/pinch);pinch=now;return}
 if(!drag)return;yaw+=(e.clientX-lastX)*.008;pitch=Math.max(-.16,Math.min(.38,pitch-(e.clientY-lastY)*.005));lastX=e.clientX;lastY=e.clientY
});
function end(e){touches.delete(e.pointerId);pinch=0;drag=false}
canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end);
canvas.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.12:.12}
 if(e.key==='+'||e.key==='='){e.preventDefault();setZoom(zoom+.1)}
 if(e.key==='-'){e.preventDefault();setZoom(zoom-.1)}
});
setZoom(1);
resize();requestAnimationFrame(render);
})();
