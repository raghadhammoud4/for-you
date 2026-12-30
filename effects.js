(() => {
 const glitter=document.getElementById('glitter'),flowers=document.getElementById('flowers');
 const shades=['#fff6fa','#fdb8db','#cdb9ff','#f7d59e'];
 // Fixed positions, individually timed animation. Keep sparkle behind the sculpture.
 for(let i=0;i<100;i++){
  const star=document.createElement('i'),size=i%8===0?5+Math.random()*4:1+Math.random()*2.8;
  star.className='glint'+(i%8===0?' cross':'');
  star.style.cssText='--x:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;--s:'+size+'px;--t:'+(2+Math.random()*5)+'s;--d:-'+Math.random()*8+'s;--color:'+shades[i%shades.length];
  glitter.appendChild(star);
 }
 for(let i=0;i<24;i++){
  const flower=document.createElement('span');flower.className='falling-flower '+(i%3===0?'petal':'blossom');
  if(i%3!==0)for(let j=0;j<5;j++){const petal=document.createElement('i');petal.style.setProperty('--r',j*72+'deg');flower.appendChild(petal)}
  flower.style.cssText='--x:'+Math.random()*100+'%;--size:'+(12+Math.random()*20)+'px;--duration:'+(10+Math.random()*12)+'s;--delay:-'+Math.random()*20+'s;--sway:'+(Math.random()*120-60)+'px;--turn:'+(Math.random()*360+110)+'deg;--hue:'+(320+Math.random()*26);
  flowers.appendChild(flower);
 }
})();
