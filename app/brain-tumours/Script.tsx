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
 if(mode==='crt'){const B=112;s+=`<g class="beams">`+[0,90,180,270].map(a=>`<rect x="${tx-B}" y="${ty-470}" width="${2*B}" height="940" fill="rgba(187,231,245,.06)" stroke="rgba(187,231,245,.2)" stroke-width=".8" transform="rotate(${a} ${tx} ${ty})"/>`).join('')+`</g>`;
  s+=`<g style="mix-blend-mode:screen" filter="url(#${id}w)"><rect x="${tx-B}" y="${ty-B}" width="${2*B}" height="${2*B}" rx="30" fill="url(#${id}d)" transform="scale(1)"/></g>`;
  s+=`<g fill="none">`+[[.62,'#2BB5E1',2.2,''],[.82,'#7FD3EE',1.6,''],[1,'#578AB9',1.4,''],[1.2,'#8B8FB2',1.2,'4 5']].map(([k,c,w,da],i)=>`<rect class="dr" pathLength="1" x="${(tx-B*k).toFixed(1)}" y="${(ty-B*k).toFixed(1)}" width="${(2*B*k).toFixed(1)}" height="${(2*B*k).toFixed(1)}" rx="${(22*k).toFixed(1)}" stroke="${c}" stroke-width="${w}" ${da?`stroke-dasharray="${da}"`:''} style="--dl:${i*.15}s"/>`).join('')+`</g>`;
  s+=`<path d="${blob(tx,ty,R,R*.92,.25,seed+9,10)}" fill="rgba(43,181,225,.18)" stroke="#E8F7FD" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s+=(OAR[anat]||[]).map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="${n==='cord'?13:28}" fill="none" stroke="#F2C14E" stroke-width="1.3"/>`).join('');
  s+=`<rect x="-600" y="-600" width="1800" height="1800" filter="url(#${id}g)" pointer-events="none"/>`;return s}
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
const CFG={"map": {"anat": "brain", "tx": 360, "ty": 240, "tr": 20, "mode": "srs", "beams": [0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336], "seed": 31}, "protect": [[300, 420], [300, 104], [246, 322], [230, 260]]};
/* hero map + pills + organ toggle */
const hmap=$('#hmap'),scard=$('#scard');
hmap.innerHTML=doseMap(CFG.map);requestAnimationFrame(()=>requestAnimationFrame(()=>hmap.classList.add('drawn')));
$$('.pill').forEach((p,i)=>setTimeout(()=>p.classList.add('on'),900+i*250));
const sw=$('#sw');sw.onclick=()=>{const on=sw.getAttribute('aria-pressed')!=='true';sw.setAttribute('aria-pressed',on);scard.classList.toggle('show-oar',on)};
const stage=scard;if(FINE&&!RM){$('#hero').addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();const x=((e.clientX-r.left)/r.width-.5),y=((e.clientY-r.top)/r.height-.5);stage.style.transform=`perspective(1200px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`});$('#hero').addEventListener('pointerleave',()=>stage.style.transform='');stage.style.transition='transform .8s var(--ease)'}

/* sites index */
const sbtn=$$('.slist button'),spanes=$$('.spane [data-p]');
const pickS=i=>{sbtn.forEach((b,j)=>b.setAttribute('aria-selected',j===i));spanes.forEach((p,j)=>{p.hidden=j!==i;if(j===i){p.classList.remove('in');void p.offsetWidth;p.classList.add('in')}})};
sbtn.forEach((b,i)=>{b.onclick=()=>pickS(i);if(FINE)b.addEventListener('pointerenter',()=>pickS(i))});

/* signs carousel: arrows, drag, progress */
const track=$('#track'),sbar=$('#sbar');
const step=()=>track.querySelector('.sgn').offsetWidth+16;
$('#sPrev').onclick=()=>track.scrollBy({left:-step(),behavior:RM?'auto':'smooth'});$('#sNext').onclick=()=>track.scrollBy({left:step(),behavior:RM?'auto':'smooth'});
const upd=()=>{const m=track.scrollWidth-track.clientWidth;const v=m>0?track.scrollLeft/m:1;const w=Math.max(.15,track.clientWidth/track.scrollWidth);sbar.style.width=(w*100)+'%';sbar.style.transform=`translateX(${v*(1/w-1)*100}%)`};
track.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
let dx=null,sl0=0;track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dx=e.clientX;sl0=track.scrollLeft;track.classList.add('drag')});
addEventListener('pointermove',e=>{if(dx===null)return;track.scrollLeft=sl0-(e.clientX-dx)});addEventListener('pointerup',()=>{if(dx===null)return;dx=null;track.classList.remove('drag')});

/* radiation tabs + session dots */
const rbt=$$('.rt button'),rps=$$('.rpane [data-p]'),dots=$('#dots');
const drawDots=n=>{const weeks=Math.max(1,Math.ceil(n/5));let h='';for(let w=0;w<weeks;w++){h+=`<span class="wl">Wk ${w+1}</span>`;for(let d2=0;d2<5;d2++){const k=w*5+d2;h+=k<n?`<i data-k="${k}"></i>`:'<i style="visibility:hidden"></i>'}}dots.innerHTML=h;const is=$$('#dots i[data-k]');is.forEach((el,k)=>setTimeout(()=>el.classList.add('f'),RM?0:120+k*Math.min(60,1400/n)))};
const pickR=i=>{rbt.forEach((b,j)=>b.setAttribute('aria-selected',j===i));rps.forEach((p,j)=>p.hidden=j!==i);drawDots(+rbt[i].dataset.n)};
rbt.forEach((b,i)=>b.onclick=()=>pickR(i));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){pickR(0);o.disconnect()}},{threshold:.3}).observe(dots);

/* protect map + linked cards */
const pmap=$('#pmap');pmap.innerHTML=doseMap(CFG.map);
const ovs=$$('.ov g'),pcs=$$('.pc');
const pickP=i=>{ovs.forEach((g,j)=>g.classList.toggle('on',j===i));pcs.forEach((c,j)=>c.classList.toggle('on',j===i))};
pcs.forEach((c,i)=>{c.addEventListener('pointerenter',()=>pickP(i));c.addEventListener('focus',()=>pickP(i));c.addEventListener('click',()=>pickP(i))});
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){pmap.classList.add('drawn');let i=0;pickP(0);if(!RM){const t=setInterval(()=>{if($('.pc:hover')){clearInterval(t);return}i=(i+1)%pcs.length;pickP(i);if(i===0)clearInterval(t)},2200)}o.disconnect()}},{threshold:.35}).observe(pmap);

/* CTA dots */
const cv=$('#dots2'),cx=cv.getContext('2d');let pts=[],mouse={x:-999,y:-999};
const sizeC=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);pts=[];for(let x=12;x<r.width;x+=28)for(let y=12;y<r.height;y+=28)pts.push([x,y])};
sizeC();addEventListener('resize',sizeC);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
cv.parentElement.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
let ctaVis=false;new IntersectionObserver(es=>{ctaVis=es[0].isIntersecting;if(ctaVis)drawC()}).observe(cv);
function drawC(t=0){if(!ctaVis)return;const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);const cxm=r.width/2,cym=r.height/2;
 for(const[x,y]of pts){const dm=Math.hypot(x-mouse.x,y-mouse.y);const dc=Math.hypot(x-cxm,y-cym);const wave=RM?0:Math.sin(dc/60-t/900)*.5+.5;const near=clamp(1-dm/180);const a=.08+wave*.12+near*.6;cx.fillStyle=`rgba(43,181,225,${a.toFixed(3)})`;cx.beginPath();cx.arc(x,y,1.2+near*2.2,0,7);cx.fill()}
 if(!RM)requestAnimationFrame(drawC)}

/* reveals, micro */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(el=>rio.observe(el));
if(FINE&&!RM){$$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}

/* scroll engine */
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero'),otpL=$$('.otp a'),secs=otpL.map(a=>$(a.getAttribute('href')));
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';hdr.classList.toggle('s',y>30);dock.classList.toggle('show',y>hero.offsetHeight*.6);
 let on=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.35)on=i});otpL.forEach((a,i)=>a.classList.toggle('on',i===on));
 if(on>=0){const a=otpL[on],bar=a.parentElement;const want=a.offsetLeft-bar.clientWidth/2+a.clientWidth/2;if(Math.abs(bar.scrollLeft-want)>40)bar.scrollLeft=want}};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
/* steps timeline fill */
const tl=$('#tl'),tfill=$('#tfill'),stps=$$('.stp');
const tlFrame=()=>{const r=tl.getBoundingClientRect(),vh=innerHeight;const p=RM?1:clamp((vh*.6-r.top)/r.height);tfill.style.transform=`scaleY(${p})`;stps.forEach(s=>{const b=s.getBoundingClientRect();s.classList.toggle('on',RM||b.top<vh*.62)})};
addEventListener('scroll',tlFrame,{passive:true});tlFrame();
/* questions checklist -> WhatsApp to self */
const qboxes=$$('#qlist input'),qwa=$('#qwa'),qn=$('#qn');
const qupd=()=>{const all=$$('#qlist span').map(s=>s.textContent);const ticked=qboxes.filter(b=>b.checked).length;qn.textContent=ticked+' ticked';const list=(ticked?qboxes.filter(b=>b.checked).map(b=>b.nextElementSibling.textContent):all);qwa.href='https://wa.me/?text='+encodeURIComponent('My questions for Dr Jaswal ('+d.title.split(' radiation')[0]+'):\n'+list.map((q,i)=>(i+1)+'. '+q).join('\n'))};
qboxes.forEach(b=>b.onchange=qupd);qupd();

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
