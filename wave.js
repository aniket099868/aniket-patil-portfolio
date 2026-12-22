(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),hero=document.getElementById('home'),control=document.getElementById('pause'),media=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,t=0,px=0,py=0,tx=0,ty=0,visible=true,playing=!media.matches,frame=0,last=0;
const {sin,cos,exp,PI}=Math;
function height(x,z){
 let u=x+px*.025*z, v=z+py*.025;
 const hill=(a,b,c,d)=>exp(-(((u-a)/c)**2+((v-b)/d)**2));
 return .44*hill(.68,.36,.115,.225)+.23*hill(.44,.48,.125,.21)+.29*hill(.97,.49,.175,.22)+.19*hill(.78,.72,.22,.14)+.08*hill(.33,.76,.23,.2)+.046*sin(13*u-6*v+t)*cos(v*7+t*.4)+.021*sin(19*v+21*u-t*.85)+.015*cos(u*33-v*17+t)
}
function Y(x,z){return (.532+.42*z*z-height(x,z)+py*.015)*h}
let seed=17;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const stars=Array.from({length:260},()=>[rand(),rand(),rand()]);
function paint(){
 const light=document.documentElement.classList.contains('light');
 ctx.clearRect(0,0,w,h);
 const fade=ctx.createLinearGradient(0,0,w,0);
 const pal=light?['#106bad','#008c89','#006498','#00a483']:['#345cde','#2ac8ff','#74ffe1','#27bccd'];
 pal.forEach((a,i)=>fade.addColorStop([0,.4,.68,1][i],a));
 ctx.fillStyle=fade;
 for(let [x,y,r] of stars){ctx.globalAlpha=(.34+.23*sin(8*x+t+y*8))*r;ctx.fillRect(w*x,h*y,1+r,1+r)}
 ctx.lineWidth=.65;ctx.strokeStyle=fade;
 for(let i=0;i<12;i++){let x=(i+.7)*w/12;ctx.globalAlpha=.095;ctx.beginPath();ctx.moveTo(x,.15*h);ctx.lineTo(x,.86*h);ctx.stroke()}
 const N=w<700?115:180,rows=w<700?58:79;
 for(let j=0;j<rows;j++){
  let z=j/rows,k=sin(PI*z)**.5,alpha=(1-z**3)*(.32+.61*k),step=w/N*(1+.2*z),offset=step*((j%2)/2-.4*z);
  ctx.beginPath();
  for(let i=-2;i<=N+2;i++){
   let x=i*step+offset,y=Y(x/w,z);
   ctx.lineTo(x,y)
  }
  ctx.strokeStyle=fade;ctx.globalAlpha=alpha*(j%5===0?.45:.17);ctx.lineWidth=j%5===0?1:.7;ctx.stroke();
  ctx.lineTo(w+15,h*1.3);ctx.lineTo(-15,h*1.3);ctx.closePath();ctx.globalAlpha=.15;ctx.fillStyle=light?'#f4fbff':'#060e19';ctx.fill();
  ctx.globalAlpha=alpha;ctx.fillStyle=fade;
  for(let i=0;i<=N;i++){
   let x=i*step+offset,y=Y(x/w,z),r=(.75+.56*z+.85*k)*(.88+.22*sin(i*.22+j*.18+t));
   ctx.fillRect(x,y,r,r)
  }
 }
 for(let [x,z,b] of [[.43,.47,0],[.68,.345,1],[.85,.67,2],[.565,.75,3],[.953,.45,4]]){
  let y=Y(x,z),xx=x*w,c=light?'#00746d':'#80ffed';ctx.globalAlpha=.52;ctx.strokeStyle=c;ctx.lineWidth=1;
  ctx.beginPath();ctx.arc(xx,y,6+2*sin(t*2+b),0,2*PI);ctx.stroke();
  ctx.fillStyle=c;ctx.globalAlpha=1;ctx.shadowBlur=13;ctx.shadowColor=c;ctx.beginPath();ctx.arc(xx,y,3,0,PI*2);ctx.fill();ctx.shadowBlur=0;
 }
 ctx.globalAlpha=1
}
function resize(){let r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);paint()}
function loop(now){if(!playing||!visible)return;if(now-last>35){t+=Math.min(now-last,60)*.00038;last=now;px+=(tx-px)*.065;py+=(ty-py)*.065;paint()}frame=requestAnimationFrame(loop)}
function reset(){cancelAnimationFrame(frame);control.setAttribute('aria-label',playing?'Pause animation':'Play animation');control.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(playing?'M8 6v12M16 6v12':'M7 5l11 7-11 7z')+'"/></svg>';if(visible&&playing)frame=requestAnimationFrame(loop)}
hero.onpointermove=e=>{tx=e.clientX/innerWidth-.5;ty=(e.clientY-hero.getBoundingClientRect().top)/h-.5};hero.onpointerleave=()=>tx=ty=0;
control.onclick=()=>{playing=!playing;reset()};media.onchange=()=>{playing=!media.matches;reset()};window.redraw=paint;
new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;reset()}).observe(hero);resize();reset()
})()
