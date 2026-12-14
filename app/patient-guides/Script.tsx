// @ts-nocheck
"use client";
import { useEffect } from "react";
import { createRuntime } from "@/lib/runtime";

function run() {
  const __rt = createRuntime();
  const document = __rt.doc;
  const addEventListener = __rt.onWindow;
  const requestAnimationFrame = __rt.raf;
  const IntersectionObserver = __rt.IO;
  try {
    const d=document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
    d.documentElement.classList.add('js');
    const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FINE=matchMedia('(pointer:fine)').matches;

    const tA=$('#tA'),tB=$('#tB');
    const setSz=b=>{d.documentElement.classList.toggle('big',b);tA.setAttribute('aria-pressed',!b);tB.setAttribute('aria-pressed',b)};
    tA.onclick=()=>setSz(false);tB.onclick=()=>setSz(true);

    const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
    $$('.rv').forEach(el=>rio.observe(el));
    if(FINE&&!RM){$$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}

    const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero');
    let ticking=false;
    const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
      if(prog)prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';
      if(hdr)hdr.classList.toggle('s',y>30);
      if(dock)dock.classList.toggle('show',y>(hero?hero.offsetHeight*.6:300));
    };
    addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
    addEventListener('resize',frame);
    frame();

    const dd=document.querySelector('.dd');
    if(dd){
      const b=dd.querySelector('.ddb');let t;
      const set=o=>{dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
      b.addEventListener('click',()=>set(!dd.classList.contains('open')));
      if(matchMedia('(pointer:fine)').matches){dd.addEventListener('pointerenter',()=>{clearTimeout(t);set(true)});dd.addEventListener('pointerleave',()=>{t=setTimeout(()=>set(false),180)})}
      const ms=document.getElementById('msheet'),mb=document.getElementById('mm');
      document.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);ms.classList.remove('open')}});
      document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
      mb.onclick=()=>{ms.classList.add('open');ms.querySelector('.x').focus()};
      ms.querySelector('.x').onclick=()=>{ms.classList.remove('open');mb.focus()};
    }
  } catch (e) {
    console.error(e);
  }
  return __rt.cleanup;
}

export default function PageScript() {
  useEffect(() => run(), []);
  return null;
}
