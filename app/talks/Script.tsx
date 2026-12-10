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


/* event countdown + status (IST event time) */
const EV=new Date('2026-12-13T16:05:00+05:30').getTime();
const cd=$('#cd'),st=$$('[data-evstat]');
const tick=()=>{const ms=EV-Date.now();
 if(ms<=0){st.forEach(e=>{e.className='pill';e.innerHTML='Held on 13 Dec 2026'});if(cd)cd.hidden=true;$$('[data-evpast]').forEach(e=>e.hidden=false);$$('[data-evfut]').forEach(e=>e.hidden=true);return}
 if(cd){const s=Math.floor(ms/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];cd.querySelectorAll('b').forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))}
 setTimeout(tick,1000)};tick();
/* add to calendar (.ics built in the browser) */
const ics=$('#ics');if(ics){const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dr Gaurav Jaswal//Talks//EN','BEGIN:VEVENT','UID:nageshwar-pabal-20261213@drgauravjaswal','DTSTAMP:20261210T000000Z','DTSTART:20261213T103500Z','DTEND:20261213T123500Z','SUMMARY:Inauguration of Nageshwar Hospital\\, Pabal','LOCATION:Nageshwar Hospital\\, Pabal\\, Shirur\\, Pune','DESCRIPTION:Dr Gaurav Jaswal attends as one of the chief guests.','END:VEVENT','END:VCALENDAR'].join('\r\n');ics.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(t)}
/* lightbox */
const lb=$('#lb'),lbi=lb.querySelector('img');
$$('[data-full]').forEach(b=>b.addEventListener('click',()=>{lbi.src=b.dataset.full;lbi.alt=b.querySelector('img').alt;lb.showModal()}));
lb.querySelector('button').onclick=()=>lb.close();lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
/* gallery */
const gt=$('#gtrack'),gs=[...gt.children],gc=$('#gcap'),gd=$('#gdots');let gi=0;
gd.innerHTML=gs.map(()=>'<i></i>').join('');
const go=n=>{gi=(n+gs.length)%gs.length;gt.style.transform=`translateX(${-gi*100}%)`;gc.textContent=gs[gi].dataset.cap;[...gd.children].forEach((x,i)=>x.classList.toggle('on',i===gi));gs.forEach((b,i)=>b.tabIndex=i===gi?0:-1)};
$('#gp').onclick=()=>go(gi-1);$('#gn').onclick=()=>go(gi+1);go(0);
let gx0=null;gt.addEventListener('pointerdown',e=>gx0=e.clientX);gt.addEventListener('pointerup',e=>{if(gx0!==null&&Math.abs(e.clientX-gx0)>40){go(gi+(e.clientX<gx0?1:-1))}gx0=null});
let gauto=RM?null:setInterval(()=>go(gi+1),5200);$('#gal').addEventListener('pointerenter',()=>{clearInterval(gauto);gauto=null});
/* self-check stepper */
const SC=['After a warm bath or shower, when the skin is relaxed, hold each testicle gently between thumb and fingers.','Roll it slowly. Feel for a hard lump, swelling, a change in size or shape, or a dull heaviness.','Found something new? It is usually not cancer, but see a doctor within two weeks. Do not wait for pain.'];
$$('.steps button').forEach((b,i)=>b.addEventListener('click',()=>{$$('.steps button').forEach(x=>x.setAttribute('aria-selected',x===b));$('#stp').textContent=SC[i]}));
/* rail highlight */
const rl=$$('.rail li');const rio2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){rl.forEach(l=>l.classList.toggle('on',l.dataset.t===e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
$$('.item').forEach(x=>rio2.observe(x));
/* invite builder */
const sel={org:'A workplace',topic:"Men's health"};
const wa=()=>{const txt=`Hello, I would like to invite Dr Gaurav Jaswal for a cancer awareness talk. We are: ${sel.org}. Topic: ${sel.topic}. Please share a suitable date.`;$('#waprev').textContent=txt;$('#wab').href='https://wa.me/917009521950?text='+encodeURIComponent(txt)};
$$('.inv [data-k]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k;$$(`.inv [data-k="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));sel[k]=b.textContent;wa()}));wa();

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

export default function PageScript() {
  useEffect(() => run(), []);
  return null;
}
