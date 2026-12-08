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


/* hero lens */
{const sv=$('#lsv'),cl=$('#lclip'),rg=$('#lring'),cap=$('#lcap'),RW=([["Specimen", [150, 90], "Where was it taken from?", "Which tissue was sampled, and how. A small needle biopsy and a full surgical specimen tell different amounts."], ["Diagnosis", [210, 60], "Type confirmed?", "The exact type of cancer. Some types behave and respond to radiation very differently, so this line comes first."], ["Grade", [70], "Grade 2 of 3", "How abnormal the cells look. Higher grade can change how much treatment is advised."], ["Margins", [180, 40], "Clear by how much?", "After surgery: whether the edges were free of cancer, and by how many millimetres. Close margins often decide whether radiation is needed."], ["Lymph nodes", [120, 80], "How many, which levels?", "How many nodes were removed and how many held cancer. This often decides how wide the radiation field should be."], ["Markers", [90, 90, 60], "ER, PR, HER2, p16...", "Test results on the tissue that guide treatment, such as hormone receptors in breast cancer or p16 in head and neck cancer."], ["Stage", [160], "From scans and surgery", "The stage brings everything together. A plan should match the stage, and the stage should match the reports."]]);
 let tx=260,ty=250,x=260,y=250,auto=true,last=-1,t0=performance.now(),hold=0;
 const R=86;
 const show=i=>{if(i===last)return;last=i;const r=RW[i];cap.innerHTML=`<small>Line ${String(i+1).padStart(2,'0')} · ${r[0]}</small><b>${r[2]}</b><p>${r[3]}</p>`;cap.classList.remove('swap');void cap.offsetWidth;cap.classList.add('swap')};
 const rowY=i=>150+i*62;
 const toSvg=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(sv.getScreenCTM().inverse())};
 sv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=toSvg(e);tx=p.x;ty=p.y;auto=false;hold=performance.now()});
 sv.addEventListener('pointerleave',()=>{auto=true;t0=performance.now()-((last<0?0:last)*2600)});
 $$('.rpt-row').forEach((g,i)=>g.addEventListener('click',()=>{auto=false;hold=performance.now()+4000;tx=300;ty=rowY(i)+8}));
 const tick=now=>{if(!auto&&now-hold>5000){auto=true;t0=now-((last<0?0:last)*2600)}
  if(auto){const k=((now-t0)/2600)%RW.length,i=Math.floor(k),f=k-i;const e=f<.7?0:(f-.7)/.3,s=e*e*(3-2*e);const yA=rowY(i)+8,yB=rowY((i+1)%RW.length)+8;ty=yA+(yB-yA)*s;tx=300+Math.sin(now/1400)*40}
  x+=(tx-x)*(RM?1:.12);y+=(ty-y)*(RM?1:.12);cl.setAttribute('cx',x);cl.setAttribute('cy',y);rg.setAttribute('cx',x);rg.setAttribute('cy',y);
  let bi=0,bd=1e9;RW.forEach((_,i)=>{const dd=Math.abs(rowY(i)+8-y);if(dd<bd){bd=dd;bi=i}});if(bd<40)show(bi);
  requestAnimationFrame(tick)};
 show(0);requestAnimationFrame(tick)}
/* scroll-lit statement */
{const ws=$$('.so-lit .big span'),box=$('.so-lit');SCR.push((y,vh)=>{const r=box.getBoundingClientRect();const k=clamp((vh*.85-r.top)/(r.height*.75));const n=Math.round(k*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',RM||i<n))})}
/* steps */
{const tb=$$('.so-tabs button'),sc=$$('.scn2'),tx=$('#stx'),ST=([["Send your reports", "On WhatsApp, as photos or PDFs", "Send the biopsy report, scan reports and any treatment plan or letter you have been given. If scans are on a CD, bring it to the visit. A family member can send them on your behalf."], ["Dr Jaswal reviews them", "Every page, in order", "The reports are read together, from the first scan to the latest plan, and compared against current international guidelines. If something important is missing, the team will tell you what to add."], ["You talk it through", "At the clinic, with your family", "In a consultation at Talegaon Dabhade or Wagholi, Dr Jaswal explains what the reports show, what the options are and the reasons behind each one, in plain words. Bring your questions."], ["You take home a written note", "To keep and to share", "You receive a short written opinion that you can share with your treating doctor, so everyone is working from the same page."]]);let cur=0,st=performance.now(),run=false,paused=false;const D=6000;
 const go=i=>{cur=i;st=performance.now();tb.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;b.querySelector('.bar').style.transform='scaleX(0)'});sc.forEach((s,j)=>{s.classList.toggle('on',j===i);if(j===i){s.querySelectorAll('.dr,.pop').forEach(el=>{el.style.animation='none';void el.getBoundingClientRect();el.style.animation=''})}});tx.textContent=ST[i][2]};
 tb.forEach((b,i)=>{b.onclick=()=>{paused=true;go(i)};b.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();tb[(i+1)%4].focus();paused=true;go((i+1)%4)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();tb[(i+3)%4].focus();paused=true;go((i+3)%4)}}});
 new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)st=performance.now()-(performance.now()-st)%D}).observe($('.so-steps'));
 const lp=now=>{if(run&&!paused&&!RM){const k=(now-st)/D;tb[cur].querySelector('.bar').style.transform=`scaleX(${Math.min(1,k)})`;if(k>=1)go((cur+1)%4)}requestAnimationFrame(lp)};go(0);requestAnimationFrame(lp)}
/* checklist builder */
{const EX=({"Breast": ["Receptor report: ER, PR and HER2 (IHC or FISH)", "Mammogram and breast ultrasound or MRI"], "Head and neck": ["p16 or HPV result, if tested", "Endoscopy or laryngoscopy notes", "Dental check report, if done"], "Lung": ["PET-CT report", "Lung function test (PFT)", "Mutation and PD-L1 results, if tested"], "Cervix": ["MRI pelvis report", "Pap or HPV result", "Examination findings (staging) from your gynaecologist"], "Prostate": ["PSA results, with dates", "MRI prostate report", "Gleason or Grade Group from the biopsy", "PSMA PET or bone scan, if done"], "Brain": ["MRI brain report, with the images if possible", "Molecular results such as IDH or MGMT, if tested", "Steroid and seizure medicine doses"], "GI": ["Endoscopy or colonoscopy report", "CEA or CA 19-9 blood markers", "MRI pelvis report for rectal cancer"], "Lymphoma": ["PET-CT before and after chemotherapy", "Bone marrow report, if done", "Chemotherapy summary: drugs and number of cycles"], "Bone and palliative": ["The scan showing the painful area", "Pain medicine list with doses", "Any earlier radiation summary"], "Other": ["Any other reports you think may matter"]}),BS=(["Biopsy (histopathology) report", "Scan reports: CT, MRI or PET-CT", "The treatment plan or letter you were given", "Surgery notes and discharge summary, if any", "Recent blood tests", "List of current medicines"]),ul=$('#cklist'),ch=$$('.so-chips .chip'),fg=$('.so-card .fg'),num=$('#cknum'),mine=$('#ckme'),clin=$('#ckwa'),ttl=$('#ckt');const C=2*Math.PI*48;fg.style.strokeDasharray=C;let kind='Breast';
 const upd=()=>{const bx=$$('#cklist input');const n=bx.filter(b=>b.checked).length;fg.style.strokeDashoffset=C*(1-(bx.length?n/bx.length:0));num.textContent=n+'/'+bx.length;
  ttl.textContent=n===bx.length?'Ready to send.':n?'Nearly there.':'Start ticking.';
  const items=bx.map(b=>(b.checked?'[x] ':'[ ] ')+b.parentElement.querySelector('span').textContent);
  mine.href='https://wa.me/?text='+encodeURIComponent('Reports to gather for a second opinion ('+kind+'):\n'+items.join('\n'));
  const have=bx.filter(b=>b.checked).map(b=>'- '+b.parentElement.querySelector('span').textContent);
  clin.href='https://wa.me/917009521950?text='+encodeURIComponent('Hello, I would like a second opinion from Dr Gaurav Jaswal.\nCancer type: '+kind+(have.length?'\nI have these reports ready:\n'+have.join('\n'):'')+'\n\nPatient name:\nAge:')};
 const build=k=>{kind=k;ch.forEach(c=>c.setAttribute('aria-pressed',c.dataset.k===k));const L=[...BS.map(t=>[t,0]),...(EX[k]||[]).map(t=>[t,1])];
  ul.innerHTML=L.map(([t,x],i)=>`<li class="${x?'x':''}" style="animation-delay:${i*35}ms"><label><input type="checkbox"><span>${t}</span></label></li>`).join('');
  $$('#cklist input').forEach(b=>b.addEventListener('change',upd));upd()};
 ch.forEach(c=>c.onclick=()=>build(c.dataset.k));build('Breast')}
/* plan review */
{const ct=$('.so-ct'),bt=$$('.so-pl button'),rd=$('#ctread'),PR=([["target", "Checking: Target volume"], ["dose", "Checking: Dose and sessions"], ["oar", "Checking: Organs at risk"], ["tech", "Checking: Technique"], ["time", "Checking: Timing"]]);let auto=true,i=0,vis=false,tm;
 const pick=k=>{i=k;ct.dataset.on=PR[k][0];bt.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));rd.textContent=PR[k][1]};
 bt.forEach((b,k)=>{b.onclick=()=>{auto=false;pick(k)};if(FINE)b.addEventListener('pointerenter',()=>{auto=false;pick(k)})});
 new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(ct);
 setInterval(()=>{if(auto&&vis&&!RM)pick((i+1)%PR.length)},3200);pick(0)}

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
