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
$$('.lmap').forEach(m=>{let done=false;const go=()=>{if(done)return;done=true;const f=d.createElement('iframe');f.title=m.dataset.title;f.loading='lazy';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;f.src=m.dataset.src;f.onload=()=>f.classList.add('on');m.appendChild(f)};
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


/* hero today card */
{const s=clinicStatus();const{wd}=istNow();$('#tday').textContent=DAYN[wd];const l=SCHED[wd];$('#twhere').textContent=l?(l==='Talegaon'?'OPD at Talegaon Dabhade':'OPD at Wagholi'):'No OPD today';
 const cl=$('#tclk');const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));const hh=n.getHours()%12+n.getMinutes()/60,mm=n.getMinutes();cl.querySelector('.hh').setAttribute('transform',`rotate(${hh*30} 46 46)`);cl.querySelector('.mh').setAttribute('transform',`rotate(${mm*6} 46 46)`)}
/* route finder */
const RT=([["pun", "Pune city", ["pun", "pcm", "tal"], "About 35 km", "About 1 hour", "Pune Lonavala local train to Talegaon station, about 50 minutes, then a short auto ride.", "Leave before 8 am to miss the worst of the traffic on the old highway."], ["pcm", "Pimpri-Chinchwad", ["pcm", "tal"], "About 20 km", "35 to 45 minutes", "Local train from Pimpri, Chinchwad or Akurdi to Talegaon station.", "The quickest daily commute for patients on a long course."], ["lon", "Lonavala and Maval", ["lon", "tal"], "About 30 km", "About 40 minutes", "Local train from Lonavala, Kamshet or Vadgaon to Talegaon station.", "Many patients from Maval travel daily for treatment."], ["mum", "Mumbai", ["mum", "lon", "tal"], "About 120 km", "2.5 to 3 hours", "Train to Lonavala or Pune, then the local train to Talegaon.", "Leave the expressway at the Talegaon exit. For a long course, a stay nearby is easier than daily travel."], ["air", "Pune airport", ["air", "pun", "pcm", "tal"], "About 40 km", "1 to 1.5 hours", "Cab or app taxi is simplest with luggage.", "Flying in from another state? Send your reports on WhatsApp first so the first visit is fully used."], ["nas", "Nashik", ["nas", "cha", "tal"], "About 190 km", "4 to 5 hours", "Bus or train to Pune, then the local train.", "The route via Chakan avoids Pune city traffic."], ["ahm", "Ahmednagar", ["ahm", "shi", "cha", "tal"], "About 150 km", "3.5 to 4 hours", "Bus to Pune or Chakan, then a cab.", "Come via Shikrapur and Chakan rather than through the city."], ["aur", "Chh. Sambhajinagar", ["aur", "ahm", "shi", "cha", "tal"], "About 250 km", "5 to 6 hours", "Train or bus to Pune, then the local train.", "Plan to arrive the evening before your first visit."], ["sat", "Satara and Kolhapur", ["kol", "sat", "pun", "pcm", "tal"], "150 to 270 km", "3 to 6 hours", "Train to Pune, then the local train to Talegaon.", "For a course of several weeks, most families arrange a stay near the centre."]]),PTS=({"mum": [130, 250], "lon": [300, 360], "tal": [430, 330], "pcm": [530, 400], "pun": [570, 490], "wag": [700, 480], "cha": [560, 250], "nas": [470, 80], "ahm": [780, 200], "sat": [560, 630], "kol": [480, 700], "aur": [800, 70], "air": [660, 430], "shi": [730, 330]});
const rl=$('#rline'),car=$('#rcar'),ro=$('#rout');let ra;
const smooth=p=>{let d=`M${p[0][0]} ${p[0][1]}`;for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i];const mx=(x0+x1)/2,my=(y0+y1)/2;d+=i===1?` Q${x0} ${y0} ${mx} ${my}`:` T${mx} ${my}`}const l=p[p.length-1];return d+` L${l[0]} ${l[1]}`};
const pickR=i=>{const r=RT[i];$$('.rchips .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j===i));
 $$('.rmap .tw').forEach(t=>t.classList.toggle('on',r[2].includes(t.dataset.k)&&t.dataset.k!=='tal'));
 rl.setAttribute('d',smooth(r[2].map(k=>PTS[k])));const L=rl.getTotalLength();rl.style.strokeDasharray=L;rl.style.strokeDashoffset=L;
 cancelAnimationFrame(ra);const st=performance.now(),dur=RM?1:1600;const step=now=>{const k=clamp((now-st)/dur),e=1-Math.pow(1-k,3);rl.style.strokeDashoffset=L*(1-e);const p=rl.getPointAtLength(L*e);car.setAttribute('cx',p.x);car.setAttribute('cy',p.y);if(k<1)ra=requestAnimationFrame(step)};ra=requestAnimationFrame(step);
 ro.innerHTML=`<p class="mono">From ${r[1]}</p><h3>${r[1]} to Talegaon Dabhade</h3><div class="nums"><div><small>Distance by road</small><b>${r[3]}</b></div><div><small>Time by road</small><b>${r[4]}</b></div></div><p class="tr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4M9 14h.01M15 14h.01"/></svg><span><b>By train or bus.</b> ${r[5]}</span></p><p class="tr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span><b>Tip.</b> ${r[6]}</span></p><p class="fine">Approximate figures. Check live traffic before you leave.</p>`;ro.classList.remove('swap');void ro.offsetWidth;ro.classList.add('swap')};
$$('.rchips .chip').forEach((c,i)=>c.onclick=()=>pickR(i));
let rDone=false;new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!rDone){rDone=true;pickR(0);o.disconnect()}},{threshold:.3}).observe($('.rmap'));
/* document fan */
const fan=$('.fan'),sh=$$('.sheet'),db=$$('.dlist2 button');
const pickD=i=>{fan.classList.add('open');sh.forEach((s,j)=>s.classList.toggle('on',j===i));db.forEach((b,j)=>b.classList.toggle('on',j===i))};
db.forEach((b,i)=>{b.onclick=()=>pickD(i);if(FINE)b.addEventListener('pointerenter',()=>pickD(i))});sh.forEach((s,i)=>s.onclick=()=>pickD(i));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){setTimeout(()=>fan.classList.add('open'),300);o.disconnect()}},{threshold:.4}).observe(fan);
/* stay planner */
const PL=([["Consultation only", "1 to 2 days", 1, 0, "Send your reports first, so the first visit is used well. Most people can travel home the same day or the next morning, unless tests are needed."], ["About 1 week", "5 sessions", 5, 1, "Short courses are common for pain relief and some early cancers. One week near the centre, Monday to Friday."], ["About 3 weeks", "15 sessions", 15, 3, "Common after breast surgery and for some other cancers. Many families plan a stay nearby and go home at weekends."], ["About 5 weeks", "25 sessions", 25, 5, "Typical for pelvic, prostate and some brain treatments. A settled routine near the centre makes the weeks easier."], ["6 to 7 weeks", "30 to 35 sessions", 33, 7, "Typical for head and neck and cervical cancers, often with weekly chemotherapy. Bring a carer and plan for the full stretch."]]),grid=$('#pgrid'),pt=$('#ptxt');
const pickP=i=>{const p=PL[i];$$('.popts button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 const weeks=Math.max(1,p[3]);let h='<span>WEEK</span>'+['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('');let n=p[2];
 for(let w=0;w<Math.min(7,Math.max(weeks,1));w++){h+=`<span class="wl">${w+1}</span>`;for(let dd=0;dd<7;dd++){let c='c';if(dd<5&&n>0){c+=' t';n--}else if(dd>=5&&p[3]>0)c+=' h';h+=`<i class="${c}" style="transition-delay:${(w*7+dd)*12}ms"></i>`}}
 grid.innerHTML=h;$('#ps1').textContent=p[1];$('#ps2').textContent=p[3]?p[3]+(p[3]===1?' week':' weeks'):'1 to 2 days';$('#ps3').textContent=p[3]>1?'Yes, often':'Not needed';pt.textContent=p[4]};
$$('.popts button').forEach((b,i)=>b.onclick=()=>pickP(i));pickP(3);
/* first visit line */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('.fv').classList.add('in');o.disconnect()}},{threshold:.4}).observe($('.fv'));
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
