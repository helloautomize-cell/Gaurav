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
/* ===== shared page engine ===== */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(el=>rio.observe(el));
if(FINE&&!RM){$$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero');const SCR=[];
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';hdr.classList.toggle('s',y>30);if(dock)dock.classList.toggle('show',y>(hero?hero.offsetHeight*.6:300));SCR.forEach(f=>f(y,vh))};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);
/* clinic schedule (single source for these pages) */
const SCHED={0:null,1:'Talegaon',2:'Wagholi',3:'Talegaon',4:'Talegaon',5:'Talegaon',6:'Talegaon'},OPEN=[9.5,18];
const DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const istNow=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday'));return{wd,h:+g('hour')%24+ +g('minute')/60}};
const clinicStatus=()=>{const{wd,h}=istNow();const loc=SCHED[wd];if(loc&&h>=OPEN[0]&&h<OPEN[1])return{open:true,loc,text:`Open now in ${loc==='Talegaon'?'Talegaon Dabhade':'Wagholi'} until 6 pm`,wd};
 let k=wd,first=true;for(let i=0;i<8;i++){const l=SCHED[k];if(l&&(!first||h<OPEN[0]))return{open:false,loc:l,wd,text:`Closed now. Opens ${i===0?'today':i===1?'tomorrow':DAYN[k]} at 9:30 am in ${l==='Talegaon'?'Talegaon Dabhade':'Wagholi'}`};k=(k+1)%7;first=false}return{open:false,text:'Closed now',wd}};
$$('[data-live]').forEach(el=>{const s=clinicStatus();el.classList.toggle('off',!s.open);el.querySelector('span').textContent=s.text});
$$('.wk').forEach(w=>{const{wd}=istNow();const c=w.children[(wd+6)%7];if(c)c.classList.add('today')});
/* lazy map: loads near view or on click */
$$('.lmap').forEach(m=>{let done=false;const go=()=>{if(done)return;done=true;const f=d.createElement('iframe');f.title=m.dataset.title;f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.allowFullscreen=true;f.src=m.dataset.src;f.onload=()=>f.classList.add('on');m.appendChild(f)};
 if(m.dataset.mode!=='click'){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){go();io.disconnect()}},{rootMargin:'300px 0px'});io.observe(m)}m.querySelector('button').onclick=go});
/* dots CTA */
const cv=$('#dots2');if(cv){const cx=cv.getContext('2d');let pts=[],mouse={x:-999,y:-999};
 const sizeC=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);pts=[];for(let x=12;x<r.width;x+=28)for(let y=12;y<r.height;y+=28)pts.push([x,y])};
 sizeC();addEventListener('resize',sizeC);
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});cv.parentElement.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
 let vis=false;new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)dr()}).observe(cv);
 function dr(t=0){if(!vis)return;const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);const cxm=r.width/2,cym=r.height/2;
  for(const[x,y]of pts){const dm=Math.hypot(x-mouse.x,y-mouse.y),dc=Math.hypot(x-cxm,y-cym);const wave=RM?0:Math.sin(dc/60-t/900)*.5+.5;const near=clamp(1-dm/180);const a=.08+wave*.12+near*.6;cx.fillStyle=`rgba(43,181,225,${a.toFixed(3)})`;cx.beginPath();cx.arc(x,y,1.2+near*2.2,0,7);cx.fill()}
  if(!RM)requestAnimationFrame(dr)}}


const cvn=$('#nf'),gx=cvn.getContext('2d');let W2,H2,mx=-1,my=-1,tx2,ty2;
const fit2=()=>{const r=cvn.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);W2=r.width;H2=r.height;cvn.width=W2*dpr;cvn.height=H2*dpr;gx.setTransform(dpr,0,0,dpr,0,0);tx2=W2*.28;ty2=H2*.45};fit2();addEventListener('resize',fit2);
cvn.parentElement.addEventListener('pointermove',e=>{const r=cvn.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
let bx2=0,by2=0;
const drawN=t=>{gx.clearRect(0,0,W2,H2);
 const ax=mx<0?W2*.43+Math.cos(t/1800)*W2*.07:mx,ay=my<0?H2*.28+Math.sin(t/1400)*H2*.1:my;bx2+=(ax-bx2)*.08;by2+=(ay-by2)*.08;
 for(let r=60;r>0;r-=12){gx.beginPath();gx.arc(bx2,by2,r*2.4,0,7);gx.fillStyle=`rgba(43,181,225,${.025+(60-r)/60*.05})`;gx.fill()}
 gx.strokeStyle='rgba(34,101,163,.35)';gx.lineWidth=1;gx.setLineDash([4,6]);gx.beginPath();gx.moveTo(bx2,0);gx.lineTo(bx2,H2);gx.moveTo(0,by2);gx.lineTo(W2,by2);gx.stroke();gx.setLineDash([]);
 gx.strokeStyle='rgba(31,40,107,.5)';gx.lineWidth=1.5;gx.beginPath();gx.arc(bx2,by2,26,0,7);gx.stroke();
 const dd=Math.hypot(bx2-tx2,by2-ty2);$('#hud').textContent=`Offset from target: ${(dd/4).toFixed(0)} mm`;
 if(!RM)requestAnimationFrame(drawN)};requestAnimationFrame(drawN);

frame();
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

export default function NotFoundScript() {
  useEffect(() => run(), []);
  return null;
}
