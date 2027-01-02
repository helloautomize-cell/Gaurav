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
let uid=0;
const rnd=s=>()=>{s=(s*9301+49297)%233280;return s/233280};
function blob(cx,cy,rx,ry,wob,seed,n=14){const r=rnd(seed);const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const k=1+(r()-.5)*wob;pts.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}
 let p='M'+pts[0].map(v=>v.toFixed(1)).join(' ');for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];p+='C'+[c1,c2,p2].map(q=>q.map(v=>v.toFixed(1)).join(' ')).join(' ')}return p+'Z'}
const ANAT={
 chest:()=>`<ellipse cx="300" cy="310" rx="236" ry="176" fill="#2B3570"/><ellipse cx="300" cy="310" rx="222" ry="162" fill="#36417F"/>
  <path d="${blob(205,300,78,118,.12,3)}" fill="#0E1335"/><path d="${blob(398,300,74,114,.12,7)}" fill="#0E1335"/>
  <ellipse cx="318" cy="318" rx="58" ry="52" fill="#46529A"/><rect x="285" y="148" width="30" height="34" rx="10" fill="#B9C3E2"/>
  <circle cx="300" cy="438" r="30" fill="#C9D2EA"/><circle cx="300" cy="468" r="11" fill="#2B3570"/><circle cx="300" cy="468" r="6" fill="#56629F"/>
  ${[[112,250],[96,320],[118,392],[488,250],[504,320],[482,392],[160,180],[440,180]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="14" fill="#AEB8DA"/>`).join('')}`,
 pelvis:()=>`<ellipse cx="300" cy="310" rx="250" ry="170" fill="#2B3570"/><ellipse cx="300" cy="310" rx="236" ry="156" fill="#36417F"/>
  <path d="M110 230 C 150 200 200 220 210 270 C 218 320 190 380 140 400 C 110 380 96 300 110 230Z" fill="#C3CCE8"/><path d="M490 230 C 450 200 400 220 390 270 C 382 320 410 380 460 400 C 490 380 504 300 490 230Z" fill="#C3CCE8"/>
  <circle cx="132" cy="330" r="34" fill="#D3DAEF"/><circle cx="468" cy="330" r="34" fill="#D3DAEF"/>
  <ellipse cx="300" cy="250" rx="60" ry="44" fill="#5664AA"/><ellipse cx="300" cy="372" rx="28" ry="24" fill="#2A336E"/><circle cx="302" cy="370" r="8" fill="#0E1335"/>
  <ellipse cx="300" cy="438" rx="54" ry="24" fill="#C3CCE8"/>`,
 head:()=>`<ellipse cx="300" cy="300" rx="172" ry="168" fill="#2B3570"/><ellipse cx="300" cy="300" rx="160" ry="156" fill="#36417F"/>
  <path d="M190 260 C 196 180 404 180 410 260" fill="none" stroke="#D3DAEF" stroke-width="16" stroke-linecap="round"/>
  <ellipse cx="300" cy="300" rx="26" ry="20" fill="#0E1335"/><ellipse cx="206" cy="330" rx="28" ry="40" fill="#4D59A0"/><ellipse cx="394" cy="330" rx="28" ry="40" fill="#4D59A0"/>
  <circle cx="300" cy="396" r="28" fill="#C9D2EA"/><circle cx="300" cy="424" r="10" fill="#2B3570"/><circle cx="300" cy="424" r="5" fill="#56629F"/>`,
 brain:()=>`<ellipse cx="300" cy="300" rx="200" ry="232" fill="none" stroke="#D3DAEF" stroke-width="16"/><ellipse cx="300" cy="300" rx="186" ry="218" fill="#3E4A8E"/>
  <path d="M300 92 L300 508" stroke="#2B3570" stroke-width="3"/><path d="M270 260 C 250 290 262 330 290 330 C 296 300 296 280 270 260Z M330 260 C 350 290 338 330 310 330 C 304 300 304 280 330 260Z" fill="#141A45"/>
  ${[0,1,2,3,4,5].map(i=>`<path d="M${150+i*12} ${180+i*30} q 40 -10 70 8" stroke="#34407F" stroke-width="2" fill="none"/><path d="M${450-i*12} ${180+i*30} q -40 -10 -70 8" stroke="#34407F" stroke-width="2" fill="none"/>`).join('')}`
};
const OAR={chest:[[300,468,'cord']],pelvis:[[300,250,'bladder'],[300,372,'rectum']],head:[[206,330,'parotid'],[394,330,'parotid'],[300,424,'cord']],brain:[[280,300,'ventricle']]};
function doseMap(o){
 const id='m'+(uid++);const {anat='chest',tx=215,ty=290,tr=38,beams=[],mode='imrt',seed=5}=o;
 const R=tr;let s=`<defs>
  <filter id="${id}g" filterUnits="userSpaceOnUse" x="-600" y="-600" width="1800" height="1800"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .8 0 0 0 0 .85 0 0 0 0 1 0 0 0 .12 0"/></filter>
  <filter id="${id}b"><feGaussianBlur stdDeviation="1.6"/></filter>
  <filter id="${id}w"><feGaussianBlur stdDeviation="${mode==='srs'?6:12}"/></filter>
  <radialGradient id="${id}d" cx="${tx}" cy="${ty}" r="${R*(mode==='srs'?2.6:mode==='brachy'?3.2:3.4)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2BB5E1" stop-opacity=".95"/><stop offset=".3" stop-color="#5EC7E8" stop-opacity=".75"/><stop offset=".55" stop-color="#2265A3" stop-opacity=".55"/><stop offset=".8" stop-color="#555C8F" stop-opacity=".3"/><stop offset="1" stop-color="#1F286B" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BBE7F5" stop-opacity="0"/><stop offset="1" stop-color="#BBE7F5" stop-opacity=".35"/></linearGradient>
 </defs><rect x="-600" y="-600" width="1800" height="1800" fill="#070B26"/>
 <g filter="url(#${id}b)">${ANAT[anat]()}</g>`;
 /* beams */
 if(mode!=='brachy'){s+=`<g class="beams">`+beams.map((a,i)=>{const L=420,w=mode==='srs'?3:R*.9;const ra=a*Math.PI/180;const ex=tx+Math.sin(ra)*L,ey=ty-Math.cos(ra)*L;const px=Math.cos(ra)*w,py=Math.sin(ra)*w;return `<path d="M${(ex-px).toFixed(1)} ${(ey-py).toFixed(1)} L${(tx-px*.4).toFixed(1)} ${(ty-py*.4).toFixed(1)} L${(tx+px*.4).toFixed(1)} ${(ty+py*.4).toFixed(1)} L${(ex+px).toFixed(1)} ${(ey+py).toFixed(1)}Z" fill="rgba(187,231,245,${mode==='srs'?.28:.07})" stroke="rgba(187,231,245,${mode==='srs'?.4:.22})" stroke-width=".8" style="animation:bflick 3s ${(-i*.4).toFixed(1)}s ease-in-out infinite"/>`}).join('')+`</g>`}
 /* dose wash */
 const wob=mode==='imrt'?.35:mode==='vmat'?.12:mode==='brachy'?.05:.18;
 const shapeX=mode==='brachy'?1:1.15,shapeY=mode==='brachy'?1.35:1;
 s+=`<g style="mix-blend-mode:screen" filter="url(#${id}w)"><path d="${blob(tx,ty,R*3.1*shapeX,R*2.9*shapeY,wob,seed+1)}" fill="url(#${id}d)" opacity=".9"/></g>`;
 /* isodose contours */
 const lv=[[1.08,'#2BB5E1',2.2,''],[1.55,'#7FD3EE',1.6,''],[2.15,'#578AB9',1.4,''],[2.9,'#8B8FB2',1.2,'4 5']];
 if(mode==='srs'){lv[1][0]=1.35;lv[2][0]=1.7;lv[3][0]=2.2}
 s+=`<g class="iso" fill="none">`+lv.map(([k,c,w,da],i)=>`<path class="dr" pathLength="1" d="${blob(tx,ty,R*k*shapeX,R*k*.95*shapeY,wob*(1+i*.3),seed+3+i)}" stroke="${c}" stroke-width="${w}" ${da?`stroke-dasharray="${da}"`:''} style="--dl:${i*.15}s"/>`).join('')+`</g>`;
 /* target */
 s+=`<path d="${blob(tx,ty,R,R*.92,mode==='imrt'?.45:.25,seed+9,10)}" fill="rgba(43,181,225,.18)" stroke="#E8F7FD" stroke-width="1.6" stroke-dasharray="5 4"/>`;
 /* OAR outlines */
 s+=(OAR[anat]||[]).map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="${n==='cord'?13:n==='parotid'?32:n==='bladder'?52:n==='ventricle'?0:28}" fill="none" stroke="#F2C14E" stroke-width="1.3" opacity=".85"/>`).join('');
 /* mode extras */
 if(mode==='igrt'){s+=`<path d="${blob(tx-14,ty+12,R,R*.92,.25,seed+9,10)}" fill="none" stroke="#F2C14E" stroke-width="1.4" stroke-dasharray="3 4" class="shift"/><g stroke="#2BB5E1" stroke-width="1.4"><path d="M${tx} ${ty-90}v40M${tx} ${ty+50}v40M${tx-90} ${ty}h40M${tx+50} ${ty}h40"/></g><circle cx="${tx}" cy="${ty}" r="70" fill="none" stroke="#2BB5E1" stroke-width="1" stroke-dasharray="2 6" class="scanring" style="transform-origin:${tx}px ${ty}px"/>`}
 if(mode==='vmat'){s+=`<circle cx="${tx}" cy="${ty}" r="250" fill="none" stroke="#2BB5E1" stroke-opacity=".25" stroke-dasharray="2 8"/><g class="orbit" style="transform-origin:${tx}px ${ty}px"><path d="M${tx} ${ty-250} L${tx-R*.9} ${ty} L${tx+R*.9} ${ty}Z" fill="url(#${id}bm)" transform="rotate(90 ${tx} ${ty-125})" opacity="0"/><path d="M${tx-R*.8} ${ty-250} L${tx-R*.3} ${ty} L${tx+R*.3} ${ty} L${tx+R*.8} ${ty-250}Z" fill="rgba(187,231,245,.16)" stroke="rgba(187,231,245,.4)" stroke-width=".8"/><rect x="${tx-26}" y="${ty-268}" width="52" height="22" rx="8" fill="#BBE7F5"/></g><path d="M${tx-177} ${ty-177} A250 250 0 0 1 ${tx+177} ${ty-177}" fill="none" stroke="#2BB5E1" stroke-width="3" stroke-linecap="round"/>`}
 if(mode==='brachy'){s+=`<path d="M${tx} ${ty+150} L${tx} ${ty+6}" stroke="#E8F7FD" stroke-width="6" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="8" fill="#fff"/><circle cx="${tx}" cy="${ty}" r="16" fill="none" stroke="#fff" stroke-opacity=".5" class="src"/>`}
 s+=`<rect x="-600" y="-600" width="1800" height="1800" filter="url(#${id}g)" pointer-events="none"/>`;
 return s}
const st=d.createElement('style');st.textContent=`@keyframes bflick{50%{opacity:.45}}.dr{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s var(--ease) var(--dl,0s)}.drawn .dr{stroke-dashoffset:0}.orbit{animation:spin 8s linear infinite}.scanring{animation:spin 6s linear infinite}.shift{animation:shift 3.2s ease-in-out infinite}@keyframes shift{50%{transform:translate(14px,-12px)}}.src{animation:srcp 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes srcp{to{transform:scale(3);opacity:0}}@media(prefers-reduced-motion:reduce){.dr{stroke-dashoffset:0}}`;d.head.appendChild(st);
/* ---------- hours ---------- */
const HRS={1:'T',2:'W',3:'T',4:'T',5:'T',6:'T'};
const nowK=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;return{wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:(+g('hour'))*60+(+g('minute'))}};
const n=nowK(),loc=HRS[n.wd],open=!!loc&&n.m>=570&&n.m<1080,place=l=>l==='W'?'Wagholi':'Talegaon Dabhade';
if(open){$('#status').classList.add('open');$('#statusTx').innerHTML='<b>Open now</b> in '+place(loc)+', until 6 pm'}
else{let k=n.wd,add=0;if(!loc||n.m>=1080){do{k=(k+1)%7;add++}while(!HRS[k])}const day=add===0?'today':add===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][k];$('#statusTx').innerHTML='<b>Closed now</b> · Opens '+day+' at 9:30 am, '+place(HRS[k])}
$('#week').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((x,i)=>{const w=(i+1)%7,c=HRS[w]==='T'?'tg':HRS[w]==='W'?'wg':'';return `<div class="${c}${w===n.wd?' today':''}"><i></i>${x}</div>`}).join('');
$('#wkH').textContent=open?'Open now, until 6 pm':'Six days a week';

/* ---------- quote words ---------- */
const aq=$('#aq');
aq.innerHTML=aq.textContent.split(/\s+/).map(w=>{const em=w.includes('*');return `<span class="w${em?' em':''}">${w.replace(/\*/g,'')}</span>`}).join(' ');
const words=$$('#aq .w');

/* ---------- career map ---------- */
const W=520,H=860,proj=(lat,lon)=>[40+(lon-69.2)/(78.6-69.2)*(W-80),60+(31.6-lat)/(31.6-16.6)*(H-140)];
const C={chd:[30.73,76.78,'Chandigarh',1],fdk:[30.67,74.76,'Faridkot',-1],moh:[30.62,76.62,'',0],chi:[17.53,73.52,'Chiplun',-1],jun:[21.52,70.46,'Junagadh',1],pan:[29.39,76.97,'Panipat',1],der:[17.38,73.40,'',0],tal:[18.73,73.68,'Talegaon',-1],wag:[18.58,73.98,'Wagholi',1]};
const STOPS=[['chd'],['fdk'],['moh'],['fdk'],['chi'],['jun','pan','der'],['tal','wag']];
const YRS=[['2000','Chandigarh'],['2009','Faridkot'],['2015','Mohali'],['2019','Faridkot'],['2019','Chiplun'],['2022','Junagadh · Panipat · Dervan'],['Today','Talegaon · Wagholi']];
const seq=STOPS.flat();
const rsvg=$('#rsvg');
let g='<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BBE7F5"/><stop offset="1" stop-color="#2BB5E1"/></linearGradient><pattern id="dotp" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#2A3470"/></pattern></defs><rect x="-400" y="-200" width="1320" height="1260" fill="url(#dotp)"/>';
for(let la=18;la<=30;la+=4){const y=proj(la,70)[1];g+=`<path d="M0 ${y.toFixed(0)}H520" stroke="#1E2660" stroke-dasharray="2 6"/><text x="12" y="${(y-6).toFixed(0)}" font-family="JetBrains Mono" font-size="10" fill="#3A4586">${la}°N</text>`}
for(let lo=70;lo<=78;lo+=4){const x=proj(20,lo)[0];g+=`<path d="M${x.toFixed(0)} 0V860" stroke="#1E2660" stroke-dasharray="2 6"/><text x="${(x+6).toFixed(0)}" y="846" font-family="JetBrains Mono" font-size="10" fill="#3A4586">${lo}°E</text>`}
[['Punjab',31.1,73.6],['Haryana',28.6,76.2],['Gujarat',23.4,70.4],['Maharashtra',20.2,75.2],['Arabian Sea',18.2,69.6]].forEach(([t,la,lo])=>{const[x,y]=proj(la,lo);g+=`<text class="region" x="${x.toFixed(0)}" y="${y.toFixed(0)}"${t==='Arabian Sea'?' opacity=".7"':''}>${t}</text>`});
/* segments */
const segs=[];for(let i=1;i<seq.length;i++){const a=proj(...C[seq[i-1]].slice(0,2)),b=proj(...C[seq[i]].slice(0,2));const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;const bend=Math.min(120,L*.35)*(i%2?1:-1);const cx=mx-dy/L*bend,cy=my+dx/L*bend;segs.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`)}
g+=segs.map((d,i)=>`<path d="${d}" stroke="#2A3470" stroke-width="1.2" fill="none" stroke-dasharray="3 5"/><path class="seg" id="sg${i}" pathLength="1" d="${d}" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('');
g+=Object.entries(C).map(([k,[la,lo,name,side]])=>{const[x,y]=proj(la,lo);return `<g class="city" data-k="${k}"><circle class="halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" stroke-width="1.4"/><circle class="c" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>${name?`<text x="${(x+(side>0?14:-14)).toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="${side>0?'start':'end'}">${name}</text>`:''}</g>`}).join('');
g+='<circle id="tip" r="5" fill="#fff"/>';
rsvg.innerHTML=g;
const segEls=segs.map((_,i)=>$('#sg'+i)),tip=$('#tip'),cityEls=$$('.city'),rch=$$('.rch'),rnowY=$('#rnowY'),rnowP=$('#rnowP'),rcount=$('#rcount');
/* seq index at the end of each chapter */
const endIdx=[];{let c=0;STOPS.forEach(s=>{c+=s.length;endIdx.push(c-1)})}
let curCh=-1;
const setRoad=p=>{/* p = continuous position along seq, 0..seq.length-1 */
 segEls.forEach((s,i)=>s.style.strokeDashoffset=1-clamp(p-i));
 const i=Math.min(segEls.length-1,Math.floor(p)),f=clamp(p-i);const el=segEls[Math.max(0,i)];
 if(p<=0){const[x,y]=proj(...C[seq[0]].slice(0,2));tip.setAttribute('cx',x);tip.setAttribute('cy',y)}else{const L=el.getTotalLength();const pt=el.getPointAtLength(L*(p>=segEls.length?1:f));tip.setAttribute('cx',pt.x);tip.setAttribute('cy',pt.y)}
 const reached=new Set(seq.slice(0,Math.floor(p+.02)+1));const cur=seq[Math.min(seq.length-1,Math.round(p))];
 cityEls.forEach(c=>{c.classList.toggle('on',reached.has(c.dataset.k));c.classList.toggle('cur',c.dataset.k===cur)})};
const setCh=i=>{if(i===curCh)return;curCh=i;rch.forEach((r,j)=>r.classList.toggle('on',j===i));rnowY.textContent=YRS[i][0];rnowP.textContent=YRS[i][1];rcount.textContent=String(i+1).padStart(2,'0')+' / 07'};

/* ---------- how panels ---------- */
const hps=$$('.hp');const act=i=>hps.forEach((h,j)=>{h.classList.toggle('on',j===i);h.setAttribute('aria-selected',j===i)});
hps.forEach((h,i)=>{h.addEventListener('click',()=>act(i));h.addEventListener('focus',()=>act(i));if(FINE)h.addEventListener('pointerenter',()=>act(i));h.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();hps[(i+(e.key==='ArrowRight'?1:4))%5].focus()}})});

/* ---------- techniques ---------- */
const TQ=[
 ['IMRT','Intensity-modulated radiotherapy','Many shaped beams, each with its own strength, so the dose follows the tumour\'s outline and the nearby organs get less.',{anat:'chest',tx:215,ty:286,tr:40,mode:'imrt',beams:[0,52,104,154,206,256,308],seed:11},'Chest','Seven shaped beams meet at the tumour. The spinal cord is kept low.'],
 ['VMAT','Volumetric arc therapy','The machine moves in a smooth arc around you while it treats, so sessions are shorter and the dose wraps closely around the target.',{anat:'head',tx:250,ty:340,tr:36,mode:'vmat',beams:[],seed:21},'Head and neck','The arc wraps the dose around the target. Salivary glands are spared.'],
 ['IGRT','Image-guided radiotherapy','A quick scan before a session shows exactly where the tumour is today, and your position is corrected by millimetres before treatment starts.',{anat:'chest',tx:215,ty:286,tr:40,mode:'igrt',beams:[0,72,144,216,288],seed:11},'Chest','Today\'s position is matched to the plan before the beam turns on.'],
 ['SRS and SBRT','Stereotactic radiosurgery and body radiotherapy','Very precise, high doses to a small target in a few sessions. Used for selected brain, lung, liver and spine lesions.',{anat:'brain',tx:360,ty:240,tr:18,mode:'srs',beams:[0,24,48,72,96,120,144,168,192,216,240,264,288,312,336],seed:31},'Brain','Many thin beams meet at one small point.'],
 ['Brachytherapy','Internal radiotherapy','A radiation source is placed inside or next to the tumour for a few minutes. Central to treating cervical cancer, and a special interest of Dr Jaswal.',{anat:'pelvis',tx:300,ty:312,tr:30,mode:'brachy',beams:[],seed:41},'Pelvis','The source sits inside. Bladder and rectum receive little dose.']];
const tabs=$('#tabs'),tqmap=$('#tqmap');
tabs.innerHTML=TQ.map((t,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" type="button"><span class="n">0${i+1}</span><b>${t[0]}</b><span class="d"><span><strong style="color:var(--ink);font-weight:600">${t[1]}.</strong> ${t[2]}</span></span></button>`).join('');
const tbs=$$('.tab');
const showT=i=>{tbs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));const t=TQ[i];tqmap.classList.remove('drawn');tqmap.innerHTML=doseMap(t[3]);$('#tqhud').innerHTML='Axial · '+t[4]+' · <b>'+t[0]+'</b>';$('#tqcap').textContent=t[5];requestAnimationFrame(()=>requestAnimationFrame(()=>tqmap.classList.add('drawn')))};
tbs.forEach((b,i)=>b.onclick=()=>showT(i));showT(0);

/* ---------- talks marquee duplicate ---------- */
const tk=$('#talks');tk.innerHTML+=tk.innerHTML;

/* ---------- CTA dots canvas ---------- */
const cv=$('#dots'),cx=cv.getContext('2d');let pts=[],mouse={x:-999,y:-999};
const sizeC=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);pts=[];for(let x=12;x<r.width;x+=28)for(let y=12;y<r.height;y+=28)pts.push([x,y])};
sizeC();addEventListener('resize',sizeC);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
cv.parentElement.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
let ctaVis=false;new IntersectionObserver(es=>{ctaVis=es[0].isIntersecting;if(ctaVis)drawC()}).observe(cv);
let t0=0;function drawC(t=0){if(!ctaVis)return;const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);const cxm=r.width/2,cym=r.height/2;
 for(const[x,y]of pts){const dm=Math.hypot(x-mouse.x,y-mouse.y);const dc=Math.hypot(x-cxm,y-cym);const wave=RM?0:Math.sin(dc/60-t/900)*.5+.5;const near=clamp(1-dm/180);const a=.08+wave*.12+near*.6;cx.fillStyle=`rgba(43,181,225,${a.toFixed(3)})`;cx.beginPath();cx.arc(x,y,1.2+near*2.2,0,7);cx.fill()}
 if(!RM)requestAnimationFrame(drawC)}

/* ---------- reveals + counters ---------- */
const count=el=>{const to=+el.dataset.count,suf=el.dataset.suf||'';if(RM){el.textContent=to+suf;return}const s0=performance.now();const f=t=>{const p=clamp((t-s0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.tile').forEach(el=>rio.observe(el));

/* ---------- hero parallax ---------- */
const stage=$('#stage');
if(FINE&&!RM){$('#hero').addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));stage.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))})}
if(FINE&&!RM){
 $$('.spot').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));
 $$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
}

/* ---------- scroll engine ---------- */
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero'),heroImg=$('#heroImg');
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';
 hdr.classList.toggle('s',y>30);
 dock.classList.toggle('show',y>hero.offsetHeight*.6);
 /* chapters: active = the one whose centre is nearest the viewport centre */
 let best=0,bd=1e9;rch.forEach((r,i)=>{const b=r.getBoundingClientRect();const dd=Math.abs(b.top+b.height/2-vh*.5);if(dd<bd){bd=dd;best=i}});setCh(best);
 if(RM){setRoad(seq.length-1);words.forEach(w=>w.classList.add('on'));return}
 if(y<vh*1.4)heroImg.style.transform=`translateY(${y*.04}px)`;
 const mr=aq.getBoundingClientRect();const mp=clamp((vh*.85-mr.top)/(mr.height+vh*.2));const lit=Math.round(mp*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<lit));
 /* road progress: map chapter scroll to seq position */
 const f=rch[0].getBoundingClientRect(),l=rch[rch.length-1].getBoundingClientRect();
 const t=clamp((vh*.5-(f.top+f.height/2))/(((l.top+l.height/2)-(f.top+f.height/2))*.9||1));
 const cp=t*(rch.length-1);const ci=Math.floor(cp),cf=cp-ci;
 const a=ci===0?0:endIdx[ci-1]+1, b=endIdx[Math.min(rch.length-1,ci)];/* chapter ci spans seq a..b */
 const nxt=ci+1<rch.length?endIdx[ci]+1:b;
 let pos=b+(nxt-b)*clamp((cf-.55)/.45);if(ci>=rch.length-1)pos=seq.length-1;
 /* within chapter, step through multi-stop chapters */
 if(b>a&&cf<.55)pos=a+(b-a)*clamp(cf/.55);
 setRoad(pos);
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',frame);frame();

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
