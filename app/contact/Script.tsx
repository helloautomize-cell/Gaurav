// @ts-nocheck
"use client";
// Page behaviour, animations, interactive tools and menus.
import { useEffect } from "react";
import { createRuntime } from "@/lib/runtime";
import { trackEvent } from "@/lib/track";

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


/* booking form: validation + WhatsApp hand-off (kit M6) */
const WA_NUM='917009521950',DOC='Dr Gaurav Jaswal',DOMAIN=location.host;
const f=$('#bkf'),esum=$('#esum'),sent=$('#sent'),fact=$('#fact'),msgEl=$('#pmsg'),typ=$('#ptyp');
const LOCN={tal:'Talegaon Dabhade',wag:'Wagholi (Tuesday OPD)'};
const today0=()=>{const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));n.setHours(0,0,0,0);return n};
const iso=dt=>`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
{const dIn=f.elements.date;const t=today0();dIn.min=iso(t);const mx=new Date(t);mx.setDate(mx.getDate()+60);dIn.max=iso(mx)}
const clean=v=>(v||'').replace(/[\r\n]+/g,' ').replace(/[*_~`]/g,'').replace(/\s+/g,' ').trim().slice(0,200);
const normPhone=v=>{let x=(v||'').replace(/[^\d]/g,'');if(x.startsWith('0091'))x=x.slice(4);else if(x.length===12&&x.startsWith('91'))x=x.slice(2);else if(x.length===11&&x.startsWith('0'))x=x.slice(1);return x};
const fmtDate=s=>{if(!s)return'Flexible';const[y,m,dd]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,dd)).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})};
const vals=()=>{const e=f.elements;return{name:clean(e.name.value),phone:e.phone.value,age:e.age.value.trim(),unit:(f.querySelector('[name=unit]:checked')||{}).value||'Years',reason:e.reason.value,loc:e.loc.value,date:e.date.value,tod:(f.querySelector('[name=tod]:checked')||{}).value||'',city:clean(e.city.value),minor:e.minor.checked,guardian:clean(e.guardian.value),consent:e.consent.checked,hp:e.company.value}};
const validate=v=>{const er=[];
 if(v.name.length<2||v.name.length>80)er.push(['name','Please enter the patient\'s name.']);
 const p=normPhone(v.phone);if(!/^[6-9]\d{9}$/.test(p))er.push(['phone','Please enter a 10 digit Indian mobile number.']);
 const a=+v.age;if(v.age&&(isNaN(a)||a<0||(v.unit==='Years'&&a>120)||(v.unit==='Months'&&a>23)))er.push(['age','Please check the patient\'s age.']);
 if(!v.reason)er.push(['reason','Please choose a reason for the visit.']);
 if(v.date){const[y,m,dd]=v.date.split('-').map(Number);const dt=new Date(y,m-1,dd);const t=today0();const mx=new Date(t);mx.setDate(mx.getDate()+60);const wd=dt.getDay();
  if(dt<t)er.push(['date','Please choose today or a later date.']);else if(dt>mx)er.push(['date','Please choose a date within the next 60 days.']);
  else if(wd===0)er.push(['date',`${DOC} does not consult on Sundays. Please choose another day.`]);
  else if(v.loc==='tal'&&wd===2)er.push(['date',`${DOC} is at the Wagholi OPD on Tuesdays. Please choose another day, or switch to Wagholi.`]);
  else if(v.loc==='wag'&&wd!==2)er.push(['date','The Wagholi OPD is on Tuesdays only. Please choose a Tuesday, or switch to Talegaon Dabhade.'])}
 const under=v.age&&(v.unit==='Months'||+v.age<18);
 if(under&&!v.minor)er.push(['minor','The patient is under 18. Please tick the box and add a parent or guardian\'s name.']);
 if(v.minor&&v.guardian.length<2)er.push(['guardian','Please enter the parent or guardian\'s name.']);
 if(!v.consent)er.push(['consent','Please agree to be contacted about this appointment.']);
 return er};
const message=v=>{const p=normPhone(v.phone);const L=[`Hello ${DOC}, I would like to request an appointment.`,''];
 const add=(k,x)=>{if(x)L.push(`*${k}:* ${x}`)};
 add('Patient name',v.name);add('Mobile',/^[6-9]\d{9}$/.test(p)?'+91 '+p.slice(0,5)+' '+p.slice(5):clean(v.phone));add('Age',v.age?`${v.age} ${v.unit.toLowerCase()}`:'');add('Reason',v.reason);add('Location',LOCN[v.loc]||'');add('Preferred date',v.date?fmtDate(v.date):'');add('Time of day',v.tod);add('City',v.city);if(v.minor)add('Parent or guardian',v.guardian);
 L.push('');if(v.consent)L.push(`I agree to be contacted by ${DOC}\'s clinic about this appointment.`);if(v.minor&&v.guardian)L.push('I am the parent or guardian of the patient and I consent to this request.');L.push(`Sent from ${DOMAIN}`);
 let m=L.join('\n');return m.slice(0,1500)};
const url=v=>`https://wa.me/${WA_NUM}?text=${encodeURIComponent(message(v))}`;
/* live preview */
let tyT;const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const preview=()=>{const v=vals();const m=message(v);msgEl.innerHTML=esc(m).replace(/\*([^*\n]+):\*/g,'<b>$1:</b>')+`<span class="t">${new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'})}</span>`;typ.classList.add('on');clearTimeout(tyT);tyT=setTimeout(()=>typ.classList.remove('on'),700)};
f.addEventListener('input',preview);f.addEventListener('change',preview);preview();typ.classList.remove('on');
/* guardian toggle */
const gd=$('#gd');const gt=()=>gd.classList.toggle('on',f.elements.minor.checked);f.elements.minor.addEventListener('change',gt);gt();
/* errors */
const clearErr=()=>{$$('.fld[data-err]').forEach(x=>{x.removeAttribute('data-err');const i=x.querySelector('input,select');if(i)i.removeAttribute('aria-invalid')});esum.hidden=true};
const showErr=er=>{clearErr();er.forEach(([k,m])=>{const el=f.elements[k];const fl=(el.length&&!el.tagName?el[0]:el).closest('.fld');fl.setAttribute('data-err','');fl.querySelector('.em').textContent=m;const i=fl.querySelector('input,select');i&&i.setAttribute('aria-invalid','true')});
 esum.innerHTML='<b tabindex="-1">Please check '+(er.length===1?'one thing':er.length+' things')+'</b><ul>'+er.map(([k,m])=>`<li><a href="#f-${k}">${m}</a></li>`).join('')+'</ul>';esum.hidden=false;esum.querySelector('b').focus();
 esum.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();const t=$(a.getAttribute('href'));t.focus();t.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})})};
f.addEventListener('submit',e=>{e.preventDefault();const v=vals();if(v.hp)return;const er=validate(v);if(er.length){showErr(er);return}clearErr();
 if(navigator.onLine===false){esum.innerHTML='<b tabindex="-1">You are offline</b><p>Your details are still here. Check your internet and press Send again, or call +91 70095 21950.</p>';esum.hidden=false;esum.querySelector('b').focus();return}
 trackEvent('form_submit',{form_name:'appointment_request'});
 const u=url(v);if(matchMedia('(pointer: coarse)').matches)location.href=u;else{const w=window.open(u,'_blank');if(w){try{w.opener=null}catch(_){}}else location.href=u}
 $('#again').href=u;fact.hidden=true;sent.classList.add('on');sent.querySelector('h3').focus()});
$('#edit').onclick=()=>{sent.classList.remove('on');fact.hidden=false;f.elements.name.focus()};
/* hide mobile bar while typing */
f.addEventListener('focusin',()=>d.body.classList.add('is-typing'));f.addEventListener('focusout',()=>setTimeout(()=>{if(!f.contains(d.activeElement))d.body.classList.remove('is-typing')},50));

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
