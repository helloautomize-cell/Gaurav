// @ts-nocheck
"use client";
// Page behaviour, animations, interactive tools and menus.
import { useEffect } from "react";
import { createRuntime } from "@/lib/runtime";

function run() {
  const __rt = createRuntime();
  const document = __rt.doc;
  const addEventListener = __rt.onWindow;
  const requestAnimationFrame = __rt.raf;
  const setInterval = __rt.setInterval;
  const setTimeout = __rt.setTimeout;
  const IntersectionObserver = __rt.IO;
  const __FM = __rt.monoFont;
  try {
{
const d=document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
d.documentElement.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer:fine)').matches;
const WA='https://wa.me/917009521950?text=';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* text size */
const tA=$('#tA'),tB=$('#tB');
const setSz=b=>{d.documentElement.classList.toggle('big',b);tA.setAttribute('aria-pressed',!b);tB.setAttribute('aria-pressed',b)};
tA.onclick=()=>setSz(false);tB.onclick=()=>setSz(true);
const CFG={"tool": "brachy", "session": [["Preparation and anaesthesia", 20], ["Applicator placed", 15], ["Scan and plan check", 30], ["Source treatment", 10], ["Applicator removed, recovery", 30]]};
/* ===== interactive instrument ===== */
const cvT=$('#tool'),g=cvT.getContext('2d'),W=600;
const fit=()=>{const dpr=Math.min(2,devicePixelRatio||1),r=cvT.getBoundingClientRect();cvT.width=Math.round(r.width*dpr);cvT.height=Math.round(r.width*dpr);g.setTransform(cvT.width/W,0,0,cvT.width/W,0,0)};
fit();addEventListener('resize',()=>{fit();draw&&draw()});
const P=e=>{const r=cvT.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*W]};
const setV=el=>el.style.setProperty('--v',((el.value-el.min)/(el.max-el.min)*100)+'%');
const RD=k=>$('#r'+k);
let toolVis=true;new IntersectionObserver(es=>{toolVis=es[0].isIntersecting}).observe(cvT);
/* dose colour scale: navy > blue > sky > pale > warm */
const STOPS=[[0,[5,8,32,0]],[.2,[34,101,163,.55]],[.5,[43,181,225,.75]],[.8,[187,231,245,.85]],[1,[242,193,78,.85]],[1.3,[255,236,180,.95]]];
const cmap=v=>{for(let i=1;i<STOPS.length;i++){const[a,c0]=STOPS[i-1],[b,c1]=STOPS[i];if(v<=b){const t=clamp((v-a)/(b-a));return c0.map((x,j)=>x+(c1[j]-x)*t)}}return STOPS[STOPS.length-1][1]};
const off=document.createElement('canvas'),og=off.getContext('2d');
const paintGrid=(N,f)=>{off.width=off.height=N;const im=og.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=f((x+.5)*W/N,(y+.5)*W/N);const c=cmap(v),k=(y*N+x)*4;im.data[k]=c[0];im.data[k+1]=c[1];im.data[k+2]=c[2];im.data[k+3]=c[3]*255}og.putImageData(im,0,0);g.imageSmoothingEnabled=true;g.drawImage(off,0,0,W,W)};
const gridLines=()=>{g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=1;for(let i=50;i<W;i+=50){g.beginPath();g.moveTo(i,0);g.lineTo(i,W);g.moveTo(0,i);g.lineTo(W,i);g.stroke()}};
const label=(t,x,y,c='#8B93BC',al='left')=>{g.font='500 13px '+__FM;g.fillStyle=c;g.textAlign=al;g.fillText(t,x,y)};
let draw=null;

if(CFG.tool==='mlc'){
 const N=34,top=96,h=(W-2*top)/N;let L=Array(N).fill(300),R=Array(N).fill(300);
 let ang=0,mode='vmat',auto=true,beam=true,stepT=0;const rng=$('#ang');
 const blob=a=>{const pts=[];for(let i=0;i<120;i++){const t=i/120*Math.PI*2;const r=118*(1+.2*Math.sin(2*t+a)+.12*Math.cos(3*t-1.5*a));pts.push([300+r*Math.cos(t)*(1+.15*Math.cos(a)),300+r*Math.sin(t)*.9])}return pts};
 const ext=(pts,y)=>{let mn=1e9,mx=-1e9;for(let i=0;i<pts.length;i++){const[a1,b1]=pts[i],[a2,b2]=pts[(i+1)%pts.length];if((b1-y)*(b2-y)<=0&&b1!==b2){const x=a1+(y-b1)/(b2-b1)*(a2-a1);mn=Math.min(mn,x);mx=Math.max(mx,x)}}return mn<mx?[mn,mx]:null};
 $$('.seg2 button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('.seg2 button').forEach(x=>x.setAttribute('aria-pressed',x===b));auto=true;RD('m').textContent=mode==='vmat'?'Continuous arc':'7 fixed angles'});
 rng.oninput=()=>{auto=false;ang=+rng.value;setV(rng);beam=true};
 draw=()=>{const a=ang*Math.PI/180,pts=blob(a);
  g.fillStyle='#050820';g.fillRect(0,0,W,W);gridLines();
  /* aperture glow */
  if(beam){g.fillStyle='rgba(43,181,225,.18)';for(let i=0;i<N;i++){const y=top+i*h;if(R[i]-L[i]>2)g.fillRect(L[i],y,R[i]-L[i],h)}}
  /* target */
  g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle='rgba(43,181,225,.22)';g.fill();g.setLineDash([6,6]);g.strokeStyle='#BBE7F5';g.lineWidth=2;g.stroke();g.setLineDash([]);
  /* leaves */
  for(let i=0;i<N;i++){const y=top+i*h,e=ext(pts,y+h/2);const tl=e?e[0]-6:300,tr=e?e[1]+6:300;L[i]+=(tl-L[i])*.18;R[i]+=(tr-R[i])*.18;
   const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#3A4270');gr.addColorStop(1,'#59628F');
   g.fillStyle='#4B5480';g.fillRect(36,y+1,L[i]-36,h-2);g.fillRect(R[i],y+1,W-36-R[i],h-2);
   g.fillStyle='rgba(255,255,255,.35)';g.fillRect(L[i]-3,y+1,3,h-2);g.fillRect(R[i],y+1,3,h-2)}
  /* jaws */
  g.fillStyle='#1A2050';g.fillRect(0,0,W,top);g.fillRect(0,W-top,W,top);g.fillRect(0,0,36,W);g.fillRect(W-36,0,36,W);
  /* crosshair */
  g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.beginPath();g.moveTo(300,top-14);g.lineTo(300,top);g.moveTo(300,W-top);g.lineTo(300,W-top+14);g.stroke();
  /* gantry dial */
  const cx=W-80,cy=48;g.strokeStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(cx,cy,26,0,7);g.stroke();g.fillStyle=beam?'#2BB5E1':'#8B93BC';g.beginPath();g.arc(cx+26*Math.sin(a),cy-26*Math.cos(a),5,0,7);g.fill();
  label('GANTRY',cx-50,cy+4,'#8B93BC','right');label(beam?'BEAM ON':'MOVING',50,54,beam?'#6EE7B7':'#F2C14E');
  label('Leaves shape the beam to the tumour',50,W-44,'#C9CEE3')};
 const loop=t=>{if(toolVis){if(auto&&!RM){if(mode==='vmat'){ang=(ang+.45)%360;beam=true}else{stepT++;const k=Math.floor(stepT/110)%7;const tgt=k*360/7;const d=((tgt-ang+540)%360)-180;if(Math.abs(d)>1){ang=(ang+Math.sign(d)*3+360)%360;beam=false}else{ang=tgt;beam=true}}rng.value=Math.round(ang);setV(rng)}
  RD('a').textContent=Math.round(ang)+'°';draw()}requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
}

if(CFG.tool==='igrt'){
 let ox=0,oy=0,anim=null,drag=null;const MM=.25;cvT.style.touchAction='none';
 const newDay=()=>{const t=Math.random()*Math.PI*2,r=34+Math.random()*30;ox=Math.cos(t)*r;oy=Math.sin(t)*r;upd()};
 const body=(dx,dy,fill)=>{g.beginPath();g.ellipse(300+dx,310+dy,215,150,0,0,7);if(fill){g.fillStyle=fill;g.fill()}else g.stroke()};
 draw=()=>{g.fillStyle='#050820';g.fillRect(0,0,W,W);
  /* today's image: CT-like greys */
  const dx=ox,dy=oy;const rg=g.createRadialGradient(300+dx,300+dy,20,300+dx,310+dy,230);rg.addColorStop(0,'#3A3F55');rg.addColorStop(1,'#23263A');body(dx,dy,rg);
  g.fillStyle='#2D3146';g.beginPath();g.ellipse(210+dx,300+dy,60,70,0,0,7);g.ellipse(390+dx,300+dy,60,70,0,0,7);g.fill();
  g.fillStyle='#D8DCE8';g.beginPath();g.ellipse(300+dx,410+dy,30,26,0,0,7);g.fill();g.fillStyle='#23263A';g.beginPath();g.ellipse(300+dx,410+dy,12,10,0,0,7);g.fill();
  g.fillStyle='rgba(216,220,232,.75)';g.beginPath();g.ellipse(300+dx,260+dy,44,36,.3,0,7);g.fill();
  /* plan contours */
  g.lineWidth=2;g.strokeStyle='rgba(43,181,225,.9)';body(0,0);
  g.strokeStyle='#F2C14E';g.beginPath();g.ellipse(300,410,30,26,0,0,7);g.stroke();
  g.setLineDash([7,6]);g.strokeStyle='#BBE7F5';g.beginPath();g.ellipse(300,260,54,46,.3,0,7);g.stroke();g.setLineDash([]);
  g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.beginPath();g.moveTo(300,40);g.lineTo(300,W-40);g.moveTo(40,300);g.lineTo(W-40,300);g.stroke();
  label('PLAN',40,52,'#2BB5E1');label('TODAY',40,74,'#C9CEE3');label('SPINAL CORD',340,456,'#F2C14E');label('TARGET',360,226,'#BBE7F5');
  const ok=Math.hypot(ox,oy)*MM<1;if(ok){g.strokeStyle='#6EE7B7';g.lineWidth=3;g.strokeRect(14,14,W-28,W-28);label('MATCHED',W-40,52,'#6EE7B7','right')}else label('DRAG TO ALIGN',W-40,52,'#F2C14E','right')};
 const upd=()=>{const x=ox*MM,y=oy*MM,ok=Math.hypot(x,y)<1;RD('x').textContent=(x>=0?'+':'')+x.toFixed(1)+' mm';RD('y').textContent=(y>=0?'+':'')+y.toFixed(1)+' mm';const s=RD('s');s.textContent=ok?'Matched. Ready to treat.':'Shift needed';s.className=ok?'ok':'warn';draw()};
 cvT.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);drag=P(e);cvT.setPointerCapture(e.pointerId)});
 cvT.addEventListener('pointermove',e=>{if(!drag)return;const p=P(e);ox+=p[0]-drag[0];oy+=p[1]-drag[1];drag=p;upd()});
 cvT.addEventListener('pointerup',()=>{drag=null;if(Math.hypot(ox,oy)*MM<1.5){ox=0;oy=0;upd()}});
 cvT.tabIndex=0;cvT.addEventListener('keydown',e=>{const k={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(k){e.preventDefault();ox+=k[0];oy+=k[1];upd()}});
 $('#auto').onclick=()=>{cancelAnimationFrame(anim);const go=()=>{ox*=.88;oy*=.88;if(Math.hypot(ox,oy)<.3){ox=0;oy=0;upd();return}upd();anim=requestAnimationFrame(go)};RM?(ox=oy=0,upd()):go()};
 $('#nday').onclick=newDay;newDay();
}

if(CFG.tool==='srs'){
 const T=[318,262],rng=$('#arcs');let beams=[],shown=0,cache=null;
 const build=n=>{beams=[];for(let k=0;k<n;k++){const st=-70+k*(360/n)+k*13;for(let j=0;j<12;j++){beams.push((st+j*(150/11))*Math.PI/180)}}cache=null;shown=RM?beams.length:0};
 const dose=(x,y)=>{let s=0;for(const t of beams){const dx=x-T[0],dy=y-T[1];const along=dx*Math.cos(t)+dy*Math.sin(t);if(along>0)continue;const per=Math.abs(-dx*Math.sin(t)+dy*Math.cos(t));s+=Math.exp(-(per*per)/(2*13*13))}return s/beams.length};
 const head=()=>{g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.beginPath();g.ellipse(300,300,200,236,0,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(300,300,184,220,0,0,7);g.stroke()};
 draw=()=>{g.fillStyle='#050820';g.fillRect(0,0,W,W);gridLines();
  if(!cache){paintGrid(110,(x,y)=>((x-300)/200)**2+((y-300)/236)**2<1?dose(x,y)*1.08:0);cache=g.getImageData(0,0,cvT.width,cvT.height)}else g.putImageData(cache,0,0);
  head();
  g.lineWidth=1;for(let i=0;i<Math.min(shown,beams.length);i++){const t=beams[i];const ex=T[0]-Math.cos(t)*420,ey=T[1]-Math.sin(t)*420;g.strokeStyle='rgba(187,231,245,.13)';g.beginPath();g.moveTo(ex,ey);g.lineTo(T[0],T[1]);g.stroke()}
  g.strokeStyle='#fff';g.setLineDash([4,4]);g.beginPath();g.arc(T[0],T[1],22,0,7);g.stroke();g.setLineDash([]);
  g.strokeStyle='#F2C14E';g.beginPath();g.arc(T[0],T[1],62,0,7);g.stroke();label('1 cm from target',T[0]+52,T[1]+70,'#F2C14E');label('TARGET',T[0]+30,T[1]-26,'#fff')};
 const upd=()=>{const n=+rng.value;setV(rng);build(n);RD('b').textContent=beams.length;
  let s=0;for(let i=0;i<24;i++){const t=i/24*7;s+=dose(T[0]+Math.cos(t)*40,T[1]+Math.sin(t)*40)}const c=dose(T[0],T[1]);const pc=Math.round(s/24/c*100);RD('e').textContent=pc+'%';RD('e').className=pc<40?'ok':'warn';draw()};
 rng.oninput=upd;upd();
 const loop=()=>{if(toolVis&&shown<beams.length){shown+=2;draw()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
}

if(CFG.tool==='brachy'){
 const DP=[...Array(10)].map((_,i)=>[300,212+i*22]);let tw=[0,0,1,2,2,2,2,1,0,0];
 const PRE={pear:[3,3,3,2,2,1,1,1,1,0],even:[2,2,2,2,2,2,2,2,2,2]};
 const BL=[190,190],RE=[430,380],A=[[230,300],[370,300]];
 const dose=(x,y)=>{let s=0;DP.forEach(([px,py],i)=>{if(tw[i])s+=tw[i]/((x-px)**2+(y-py)**2+120)});return s};
 let norm=1,cache=null;
 draw=()=>{g.fillStyle='#050820';g.fillRect(0,0,W,W);
  norm=(dose(...A[0])+dose(...A[1]))/2||1;
  if(!cache){paintGrid(120,(x,y)=>Math.min(1.3,dose(x,y)/norm));cache=g.getImageData(0,0,cvT.width,cvT.height)}else g.putImageData(cache,0,0);
  /* organs */
  g.lineWidth=2;g.strokeStyle='#F2C14E';g.beginPath();g.ellipse(BL[0],BL[1],70,56,0,0,7);g.stroke();label('BLADDER',BL[0],BL[1]+5,'#F2C14E','center');
  g.beginPath();g.ellipse(RE[0],RE[1],46,70,0,0,7);g.stroke();label('RECTUM',RE[0],RE[1]+5,'#F2C14E','center');
  /* applicator */
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(300,200);g.lineTo(300,W-20);g.stroke();g.strokeStyle='#080C28';g.lineWidth=6;g.beginPath();g.moveTo(300,204);g.lineTo(300,W-20);g.stroke();
  DP.forEach(([x,y],i)=>{g.fillStyle=tw[i]?'#fff':'rgba(255,255,255,.25)';g.beginPath();g.arc(x,y,4+tw[i]*2.4,0,7);g.fill();if(tw[i]){label(tw[i]+'',x-22,y+5,'#BBE7F5','right')}});
  A.forEach(([x,y])=>{g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(x-7,y);g.lineTo(x+7,y);g.moveTo(x,y-7);g.lineTo(x,y+7);g.stroke()});label('A',A[0][0]-14,A[0][1]-10,'#fff','right');label('A',A[1][0]+14,A[1][1]-10,'#fff');
  label('Tap a white dot',40,W-28,'#C9CEE3')};
 const upd=()=>{cache=null;draw();const pt=(c)=>Math.round(dose(...c)/norm*100);const any=tw.some(Boolean);const b=any?pt([BL[0]+40,BL[1]+30]):0,r=any?pt([RE[0]-30,RE[1]-30]):0;
  RD('bl').textContent=b+'%';RD('bl').className=b<80?'ok':'warn';RD('re').textContent=r+'%';RD('re').className=r<75?'ok':'warn';RD('tt').textContent=tw.reduce((a,b)=>a+b,0)};
 cvT.addEventListener('click',e=>{const[x,y]=P(e);let best=-1,bd=24;DP.forEach(([px,py],i)=>{const d=Math.hypot(x-px,y-py);if(d<bd){bd=d;best=i}});if(best>=0){tw[best]=(tw[best]+1)%4;upd()}});
 $$('[data-pre]').forEach(b=>b.onclick=()=>{tw=[...PRE[b.dataset.pre]];upd()});
 upd();
}

/* chapters: toc + progress */
const tocA=$$('.toc a'),chs=tocA.map(a=>$(a.getAttribute('href'))),tp=$('.toc .tp i'),chw=$('.chw');
/* pull quote word lighting */
const pull=$('.pull'),pw=$$('.pull .w');
/* QA ticks */
const qli=$$('.qa li'),qcount=$('#qc');
/* dial */
const sg=$$('.dial .sg'),dli=$$('.dlist li'),dctr=$('#dctr'),dlab=$('#dlab'),DT=dctr.textContent;
const hl=i=>{sg.forEach((s,j)=>{s.classList.toggle('on',j===i);s.style.opacity=i<0||j===i?1:.35});dli.forEach((l,j)=>l.classList.toggle('on',j===i));dctr.textContent=i<0?DT:CFG.session[i][1];dlab.textContent=i<0?'minutes in total':CFG.session[i][0].toLowerCase()};
sg.forEach((s,i)=>{s.addEventListener('pointerenter',()=>hl(i));s.addEventListener('pointerleave',()=>hl(-1))});
dli.forEach((l,i)=>{l.addEventListener('pointerenter',()=>hl(i));l.addEventListener('pointerleave',()=>hl(-1))});
const dialEl=$('.dial svg');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){dialEl.classList.add('in');o.disconnect()}},{threshold:.4}).observe(dialEl);
/* reveals, micro */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(el=>rio.observe(el));
if(FINE&&!RM){$$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}
/* scroll engine */
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero');
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';hdr.classList.toggle('s',y>30);dock.classList.toggle('show',y>hero.offsetHeight*.6);
 let on=0;chs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.4)on=i});tocA.forEach((a,i)=>a.classList.toggle('on',i===on));
 const r=chw.getBoundingClientRect();tp.style.transform=`scaleX(${clamp((vh*.4-r.top)/(r.height-vh*.4))})`;
 const pr=pull.getBoundingClientRect();const pp=RM?1:clamp((vh*.85-pr.top)/(vh*.5));const n=Math.round(pp*pw.length);pw.forEach((w,i)=>w.classList.toggle('on',i<n));
 let t=0;qli.forEach(l=>{const b=l.getBoundingClientRect();const on2=RM||b.top<vh*.7;l.classList.toggle('on',on2);if(on2)t++});qcount.textContent=t;
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
$$('.mf').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));

}

/* treatments dropdown + mobile menu */
(()=>{const dd=document.querySelector('.dd');if(!dd)return;const b=dd.querySelector('.ddb');let t;
const set=o=>{dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>set(!dd.classList.contains('open')));
if(matchMedia('(pointer:fine)').matches){dd.addEventListener('pointerenter',()=>{clearTimeout(t);set(true)});dd.addEventListener('pointerleave',()=>{t=setTimeout(()=>set(false),180)})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);ms.classList.remove('open')}});
document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
const ms=document.getElementById('msheet'),mb=document.getElementById('mm');
mb.onclick=()=>{ms.classList.add('open');ms.querySelector('.x').focus()};ms.querySelector('.x').onclick=()=>{ms.classList.remove('open');mb.focus()};
})();

  } catch (e) {
    console.error(e);
  }
  return __rt.cleanup;
}

export default function PageScript() {
  useEffect(() => run(), []);
  return null;
}
