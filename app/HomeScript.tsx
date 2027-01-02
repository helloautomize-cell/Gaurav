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

/* ---------- dose map generator (illustrative CT slices) ---------- */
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

/* explainer chapters */
const CH=[
 {anat:'chest',tx:215,ty:286,tr:40,mode:'imrt',beams:[0,52,104,154,206,256,308],seed:11,hud:'Axial · Chest · <b>IMRT</b>',pills:[[18,30,'Tumour, full dose'],[42,82,'Spinal cord, kept low'],[60,14,'7 shaped beams']]},
 {anat:'chest',tx:215,ty:286,tr:40,mode:'igrt',beams:[0,72,144,216,288],seed:11,hud:'Axial · Chest · <b>IGRT</b>',pills:[[16,24,'Today\'s position'],[6,62,'Planned position'],[52,12,'Scan before each session']]},
 {anat:'head',tx:250,ty:340,tr:36,mode:'vmat',beams:[],seed:21,hud:'Axial · Head and neck · <b>VMAT</b>',pills:[[44,12,'Machine moves in an arc'],[8,40,'Parotid gland spared'],[30,74,'Dose wraps the target']]},
 {anat:'brain',tx:360,ty:240,tr:18,mode:'srs',beams:[0,24,48,72,96,120,144,168,192,216,240,264,288,312,336],seed:31,hud:'Axial · Brain · <b>SRS</b>',pills:[[62,30,'Small, exact target'],[8,84,'Many beams meet at one point']]},
 {anat:'pelvis',tx:300,ty:312,tr:30,mode:'brachy',beams:[],seed:41,hud:'Axial · Pelvis · <b>Brachytherapy</b>',pills:[[56,46,'Source placed inside'],[8,20,'Bladder kept low'],[8,74,'Rectum kept low']]}];
const xmap=$('#xmap'),xhud=$('#xhud'),xpills=$('#xpills'),chaps=$$('#chaps .chap');
let cur=-1;
const setChap=i=>{if(i===cur)return;cur=i;const c=CH[i];xmap.classList.remove('drawn');xmap.innerHTML=doseMap(c);xhud.innerHTML=c.hud;xpills.innerHTML=c.pills.map(([x,y,t])=>`<span class="pill" style="left:${x}%;top:${y}%">${t}</span>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>{xmap.classList.add('drawn');$$('#xpills .pill').forEach(p=>p.classList.add('on'))}));chaps.forEach((el,j)=>el.classList.toggle('on',j===i));$$('.xnav button').forEach((b,j)=>b.classList.toggle('on',j===i))};
setChap(0);
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setChap(+e.target.dataset.c)}),{rootMargin:'-45% 0px -45% 0px'});
chaps.forEach(c=>cio.observe(c));

/* journey dose map */
const mj=$('#map-j');mj.innerHTML=doseMap({anat:'pelvis',tx:300,ty:300,tr:44,mode:'imrt',beams:[0,40,80,120,160,200,240,280,320],seed:51});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){mj.classList.add('drawn');o.disconnect()}}),{threshold:.3}).observe(mj);

/* ---------- treatments ---------- */
const SVL=['/head-and-neck-cancer/', '/breast-cancer/', '/cervical-cancer/', '/lung-cancer/', '/prostate-cancer/', '/gi-cancers/', '/lymphoma-blood-cancers/', '/brain-tumours/', '/bone-palliative-radiation/'];
const SV=[
['Head and neck','Head and neck cancers','head and neck cancer','Voice, swallowing and <em>taste</em>, protected.','Mouth, tongue, throat, voice box and salivary gland cancers. Plans are shaped to spare the salivary glands and swallowing muscles wherever the target allows.',['Mouth and tongue','Throat','Voice box','Nasopharynx'],'Planning scan in a custom mask','Daily sessions, a few minutes each','Mouth care and diet support',{anat:'head',tx:250,ty:340,tr:34,mode:'vmat',seed:61}],
['Breast','Breast cancer','breast cancer','After surgery, <em>gently</em> planned.','Radiation after lumpectomy or mastectomy to lower the chance of the cancer returning. Careful planning, and breath-hold where suitable, keeps dose to the heart and lung low.',['After lumpectomy','After mastectomy','Lymph node areas'],'Planning scan with arms raised','Often 1 to 3 weeks of sessions','Skin care and follow-up',{anat:'chest',tx:420,ty:200,tr:36,mode:'imrt',beams:[60,110,250,300],seed:62}],
['Gynaecological','Cervical and gynaecological cancers','cervical cancer','External beam and <em>brachytherapy.</em>','Cancers of the cervix, uterus and vulva. Treatment often combines daily external radiation with a few brachytherapy sessions, a special interest of Dr Jaswal.',['Cervix','Uterus','Vulva and vagina'],'Planning scan, bladder routine explained','External beam, then brachytherapy','Regular pelvic check-ups',{anat:'pelvis',tx:300,ty:312,tr:30,mode:'brachy',seed:63}],
['Chest','Lung cancer','lung cancer','Aimed while you <em>breathe.</em>','Radiation for early lung cancer, often as SBRT in a few sessions, or with chemotherapy for more advanced disease. Breathing motion is measured and planned for.',['Early lung cancer','Locally advanced','Spread to the chest'],'Planning scan that tracks breathing','SBRT 1 to 5 sessions, or daily over weeks','Breathing and scan follow-up',{anat:'chest',tx:210,ty:270,tr:26,mode:'srs',beams:[0,30,60,90,120,150,180,210,240,270,300,330],seed:64}],
['Urology','Prostate cancer','prostate cancer','Precise, with bladder and bowel <em>spared.</em>','Radiation as a main treatment or after surgery. A scan before each session checks the prostate\'s position, which shifts with bladder and bowel filling.',['Localised','After surgery','With hormone therapy'],'Planning scan, bladder and bowel routine','Daily sessions with a check scan','PSA tests at follow-up',{anat:'pelvis',tx:300,ty:315,tr:28,mode:'imrt',beams:[0,51,103,154,206,257,309],seed:65}],
['Digestive','Stomach, bowel and other GI cancers','a stomach or bowel cancer','Before or after <em>surgery.</em>','Radiation for rectal, oesophageal, stomach and anal cancers, often with chemotherapy, sometimes to shrink a tumour before an operation.',['Rectum','Oesophagus','Stomach','Anal canal'],'Planning scan, diet advice','Daily sessions, often with chemotherapy','Nutrition and bowel support',{anat:'pelvis',tx:300,ty:372,tr:36,mode:'imrt',beams:[0,90,180,270,45,315],seed:66}],
['Blood','Lymphoma and blood cancers','lymphoma or a blood cancer','Low doses, <em>exact</em> fields.','Radiation as part of treatment for Hodgkin and non-Hodgkin lymphoma and some other blood cancers, usually after or alongside chemotherapy.',['Hodgkin lymphoma','Non-Hodgkin lymphoma','Myeloma'],'PET-CT reviewed before planning','Usually a short course','Long-term follow-up',{anat:'chest',tx:300,ty:240,tr:40,mode:'vmat',seed:67}],
['Brain and bone','Brain tumours and spread to brain or bone','cancer in the brain or bones','Small targets, <em>sharp</em> edges.','Radiation for brain tumours, and SRS or SBRT for cancer that has spread to the brain, spine or bones, often in a few sessions.',['Brain tumours','Brain metastases','Spine and bone'],'Planning MRI and CT, a firm mask','Often 1 to 5 sessions','MRI reviews over time',{anat:'brain',tx:360,ty:240,tr:18,mode:'srs',beams:[0,24,48,72,96,120,144,168,192,216,240,264,288,312,336],seed:68}],
['Comfort','Palliative radiation','pain or bleeding from cancer','Easing pain and <em>bleeding.</em>','Short courses of radiation can ease bone pain, stop bleeding or relieve pressure from a tumour, so you can feel more comfortable at home.',['Bone pain','Bleeding','Pressure on nerves or airways'],'Quick planning, sometimes the same week','Often 1 to 10 sessions','Pain relief reviewed with you',{anat:'chest',tx:300,ty:438,tr:34,mode:'imrt',beams:[180,150,210],seed:69}]];
const acc=$('#acc'),fsel=$('#fsel');
fsel.innerHTML=SV.map((s,i)=>`<option value="${i}">${s[2]}</option>`).join('');
acc.innerHTML=SV.map((s,i)=>`<div class="it${i===0?' open':''}"><button class="hd" type="button" aria-expanded="${i===0}" aria-controls="sv${i}" id="svh${i}"><span class="n">0${i+1}</span><span class="ti"><small>${s[0]}</small>${s[1]}</span><span class="pm" aria-hidden="true"></span></button><div class="bdy" id="sv${i}" role="region" aria-labelledby="svh${i}"><div><div class="in"><p class="muted">${s[4]}</p><div class="tags">${s[5].map(t=>`<span>${t}</span>`).join('')}</div><div class="row"><a class="btn btn-p" style="min-height:50px" target="_blank" rel="noopener" href="${WA+encodeURIComponent('Hello, I would like to ask Dr Gaurav Jaswal about '+s[1].toLowerCase()+'.')}">Ask about this <span class="ic" style="width:36px;height:36px"><svg viewBox="0 0 24 24" width="17" height="17" fill="#25D366"><use href="#i-wa"/></svg></span></a><a class="lnk" href="${SVL[i]}">Read the full guide <svg class="i"><use href="#i-arrow"/></svg></a></div></div></div></div></div>`).join('');
const items=$$('#acc .it'),smap=$('#smap');
const showCard=i=>{const s=SV[i];$('#scat').textContent=s[0];$('#stit').innerHTML=s[3];$('#sdesc').textContent=s[4].split('. ').slice(-1)[0];$('#sb').textContent=s[6];$('#sd').textContent=s[7];$('#sa').textContent=s[8];$('#shud').textContent='Axial · '+s[0]+' · Example';smap.classList.remove('drawn');smap.innerHTML=doseMap(s[9]);requestAnimationFrame(()=>requestAnimationFrame(()=>smap.classList.add('drawn')));$('#fgo').href=WA+encodeURIComponent('Hello, I need help with '+s[2]+'. I would like to book a consultation with Dr Gaurav Jaswal.')};
const openItem=(i,scroll)=>{items.forEach((it,j)=>{const o=j===i?(scroll||!it.classList.contains('open')):false;it.classList.toggle('open',o);it.querySelector('.hd').setAttribute('aria-expanded',o)});showCard(i);fsel.value=i;if(scroll)items[i].scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})};
items.forEach((it,i)=>it.querySelector('.hd').onclick=()=>openItem(i,false));
fsel.onchange=e=>openItem(+e.target.value,true);
showCard(0);

/* feelings flip */
$$('.fc button').forEach(b=>b.onclick=()=>{const f=b.parentElement.classList.toggle('flip');b.setAttribute('aria-pressed',f)});

/* manifesto words */
const mani=$('#mani');
mani.innerHTML=mani.textContent.split(/\s+/).map(w=>{const em=/^\*|\*[.,]?$/.test(w);const t=w.replace(/\*/g,'');return `<span class="w${em?' em':''}">${t}</span>`}).join(' ');
const words=$$('#mani .w');
/* italic run detection: mark words between * pairs already handled per word */

/* hours (Asia/Kolkata) */
const HRS={1:'T',2:'W',3:'T',4:'T',5:'T',6:'T'};
const nowK=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;return{wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:(+g('hour'))*60+(+g('minute'))}};
const n=nowK(),loc=HRS[n.wd],open=!!loc&&n.m>=570&&n.m<1080,place=l=>l==='W'?'Wagholi':'Talegaon Dabhade';
if(open){$('#status').classList.add('open');$('#statusTx').innerHTML='<b>Open now</b> in '+place(loc)+', until 6 pm'}
else{let k=n.wd,add=0;if(!loc||n.m>=1080){do{k=(k+1)%7;add++}while(!HRS[k])}const day=add===0?'today':add===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][k];$('#statusTx').innerHTML='<b>Closed now</b> · Opens '+day+' at 9:30 am, '+place(HRS[k])}
if(open&&loc==='T')$('#status2').classList.add('open');
$('#week').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((x,i)=>{const w=(i+1)%7,c=HRS[w]==='T'?'tg':HRS[w]==='W'?'wg':'';return `<div class="${c}${w===n.wd?' today':''}"><i></i>${x}</div>`}).join('');
$('#wkH').textContent=open?'Open now, until 6 pm':'OPD days and hours';

/* reveals + counters */
const count=el=>{const to=+el.dataset.count,suf=el.dataset.suf||'';if(RM){el.textContent=to+suf;return}const t0=performance.now();const f=t=>{const p=clamp((t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.matches('[data-count]'))count(e.target);rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.wipe,.tile,[data-count]').forEach(el=>rio.observe(el));

/* hero mouse parallax */
const stage=$('#stage');
if(FINE&&!RM){$('#hero').addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));stage.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))})}

/* spotlight + magnetic */
if(FINE&&!RM){
 $$('.spot').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));
 $$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
}

/* horizontal day */
const day=$('#day'),track=$('#dayTrack'),bar=$('#dayBar'),clkT=$('#clkT'),clkArc=$('#clkArc'),clkHand=$('#clkHand');
const sizeDay=()=>{if(RM){day.style.height='auto';return}const extra=Math.max(0,track.scrollWidth-innerWidth);day.style.height=(innerHeight+extra)+'px'};
sizeDay();addEventListener('resize',sizeDay);

/* scroll engine */
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero'),heroImg=$('#heroImg'),cards=$$('.sc'),plineEl=$('#pline'),stops=$$('.stop'),pathEl=$('#path');
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';
 hdr.classList.toggle('s',y>30);
 dock.classList.toggle('show',y>hero.offsetHeight*.75);
 if(RM)return;
 /* hero image parallax */
 if(y<vh*1.4)heroImg.style.transform=`scale(1.06) translateY(${y*.05}px)`;
 /* manifesto */
 const mr=mani.getBoundingClientRect();const mp=clamp((vh*.82-mr.top)/(mr.height+vh*.25));const lit=Math.round(mp*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<lit));
 /* stacking cards */
 cards.forEach((c,i)=>{const nx=cards[i+1];const inn=c.firstElementChild;if(!nx){inn.style.transform='';return}const ct=c.getBoundingClientRect().top,nt=nx.getBoundingClientRect().top;const dist=nt-ct;const h=c.offsetHeight;const p=clamp(1-dist/h);inn.style.transform=`scale(${1-p*.06})`;inn.style.filter=`brightness(${1-p*.08})`});
 /* day horizontal */
 const dr=day.getBoundingClientRect();const dp=clamp(-dr.top/(dr.height-vh||1));const extra=Math.max(0,track.scrollWidth-innerWidth);track.style.transform=`translateX(${-dp*extra}px)`;bar.style.transform=`scaleX(${dp})`;
 const mins=Math.round(dp*20);const tt=535+mins;clkT.textContent=Math.floor(tt/60)+':'+String(tt%60).padStart(2,'0');clkArc.style.strokeDashoffset=1-dp;clkHand.setAttribute('transform',`rotate(${dp*360} 42 42)`);
 /* path line */
 const pr=pathEl.getBoundingClientRect();const pp=clamp((vh*.9-pr.top)/(vh*.6));plineEl.style.transform=`scaleX(${pp})`;stops.forEach((s,i)=>s.classList.toggle('on',pp>=i/(stops.length-1)-.02));
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
const scardEl=$('.scard');const fitS=()=>{if(innerWidth>960)scardEl.style.top=Math.min(110,innerHeight-scardEl.offsetHeight-16)+'px';else scardEl.style.top=''};fitS();addEventListener('resize',fitS);new ResizeObserver(fitS).observe(scardEl);
addEventListener('resize',frame);frame();
if(RM){words.forEach(w=>w.classList.add('on'));plineEl.style.transform='scaleX(1)';stops.forEach(s=>s.classList.add('on'))}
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

(()=>{const ms=new Date('2026-12-13T16:05:00+05:30')-Date.now(),k=document.querySelector('[data-cmstat]'),l=document.querySelector('[data-cmleft]');if(!k)return;
if(ms<=0){k.textContent='Recent';return}const dd=Math.ceil(ms/864e5);l.textContent='Shirur, Pune district · in '+dd+(dd===1?' day':' days')})();

  } catch (e) {
    console.error(e);
  }
  return __rt.cleanup;
}

export default function HomeScript() {
  useEffect(() => run(), []);
  return null;
}
