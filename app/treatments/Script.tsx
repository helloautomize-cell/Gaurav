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
/* ---------- beam lab ---------- */
const cvB=$('#beam'),bx=cvB.getContext('2d'),nb=$('#nb'),nbo=$('#nbo');
const G=150,S=600/G,off=d.createElement('canvas');off.width=G;off.height=G;const ox=off.getContext('2d');const img=ox.createImageData(G,G);
const T={x:318,y:286,r:40},BODY={x:300,y:310,rx:250,ry:205},CORD={x:300,y:470,r:14};
let N=1,base=-0.35,labVis=true;
const cmap=v=>{/* 0..1 -> rgba */const st=[[0,[34,60,140,0]],[.12,[40,80,170,90]],[.35,[34,101,163,150]],[.7,[43,181,225,210]],[1,[232,247,253,245]]];for(let i=1;i<st.length;i++){if(v<=st[i][0]){const[a,ca]=st[i-1],[b,cb]=st[i];const f=(v-a)/(b-a);return ca.map((c,j)=>c+(cb[j]-c)*f)}}return st[st.length-1][1]};
function drawLab(){
 const w=40;const dirs=[];for(let i=0;i<N;i++){const a=base+i*Math.PI*2/N;dirs.push([Math.sin(a),-Math.cos(a)])}
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x=(i+.5)*S,y=(j+.5)*S;const k=((i+j*G)<<2);const e=((x-BODY.x)/BODY.rx)**2+((y-BODY.y)/BODY.ry)**2;if(e>1){img.data[k+3]=0;continue}
  let dsum=0;for(const[dx,dy]of dirs){const dist=Math.abs((x-T.x)*dy-(y-T.y)*dx);dsum+=dist<w-6?1:dist<w+6?(w+6-dist)/12:0}
  const c=cmap(dsum/N);img.data[k]=c[0];img.data[k+1]=c[1];img.data[k+2]=c[2];img.data[k+3]=c[3]}
 ox.putImageData(img,0,0);
 bx.clearRect(0,0,600,600);
 /* anatomy */
 bx.fillStyle='#1A2160';bx.beginPath();bx.ellipse(BODY.x,BODY.y,BODY.rx,BODY.ry,0,0,7);bx.fill();
 bx.fillStyle='#10163F';bx.beginPath();bx.ellipse(205,300,72,110,0,0,7);bx.fill();bx.beginPath();bx.ellipse(398,300,70,106,0,0,7);bx.fill();
 bx.fillStyle='#C9D2EA';bx.beginPath();bx.arc(CORD.x,CORD.y+6,26,0,7);bx.fill();
 bx.imageSmoothingEnabled=true;bx.globalCompositeOperation='screen';bx.drawImage(off,0,0,600,600);bx.globalCompositeOperation='source-over';
 /* beam heads */
 dirs.forEach(([dx,dy])=>{const hx=T.x-dx*275,hy=T.y-dy*275;bx.save();bx.translate(hx,hy);bx.rotate(Math.atan2(dy,dx)+Math.PI/2);bx.fillStyle='#E8F7FD';bx.beginPath();bx.roundRect(-26,-8,52,16,6);bx.fill();bx.fillStyle='#2BB5E1';bx.fillRect(-14,8,28,4);bx.restore()});
 /* outlines */
 bx.lineWidth=1.5;bx.strokeStyle='rgba(187,231,245,.35)';bx.beginPath();bx.ellipse(BODY.x,BODY.y,BODY.rx,BODY.ry,0,0,7);bx.stroke();
 bx.setLineDash([6,5]);bx.strokeStyle='#fff';bx.lineWidth=2;bx.beginPath();bx.arc(T.x,T.y,T.r,0,7);bx.stroke();bx.setLineDash([]);
 bx.strokeStyle='#F2C14E';bx.lineWidth=1.6;bx.beginPath();bx.arc(CORD.x,CORD.y,CORD.r,0,7);bx.stroke();
 bx.font='500 13px '+__FM;bx.fillStyle='#fff';bx.fillText('TUMOUR',T.x+T.r+10,T.y-T.r+6);bx.fillStyle='#F2C14E';bx.fillText('SPINAL CORD',CORD.x+22,CORD.y+5);
}
const setN=v=>{N=+v;nbo.textContent=N;$('#labRead').textContent=N+(N>1?' beams':' beam');$('#sH').textContent=Math.round(100/N)+'%';nb.style.setProperty('--v',((N-1)/8*100)+'%');if(RM||!labVis)drawLab()};
nb.addEventListener('input',e=>setN(e.target.value));setN(1);drawLab();
new IntersectionObserver(es=>{labVis=es[0].isIntersecting;if(labVis&&!RM)labLoop()}).observe(cvB);
let lastT=0;function labLoop(t=0){if(!labVis||RM)return;if(t-lastT>32){base+=0.006;drawLab();lastT=t}requestAnimationFrame(labLoop)}
/* gentle demo: count up to 5 beams once */
if(!RM){let k=1;const dm=setInterval(()=>{if(+nb.value!==k){clearInterval(dm);return}k++;nb.value=k;setN(k);if(k>=5)clearInterval(dm)},900)}

/* ---------- DNA ---------- */
const dsvg=$('#dnaSvg'),dsts=$$('.dst'),dlab=$('.dlab');let dP=0,dVis=false,ph=0;
function helix(cx,brk,col,op,flash){let s='';const A=46,k=.045,y0=50,y1=510,g0=262,g1=298;const segs=[[y0,g0],[g1,y1]];
 const pt=(y,sgn)=>cx+sgn*A*Math.sin(y*k+ph);
 for(const sgn of[1,-1]){for(const[a,b]of segs){let dd='';for(let y=a;y<=b;y+=4){let x=pt(y,sgn);let yy=y;if(brk>0){const near=y<280?a===y0?(y-(g0-40))/40:0:b===y1?((g1+40)-y)/40:0;if(near>0){yy+= (y<280?-1:1)*brk*near*18;x+=sgn*brk*near*14}}dd+=(dd?'L':'M')+x.toFixed(1)+' '+yy.toFixed(1)}
   s+=`<path d="${dd}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" opacity="${op}"/>`}}
 for(let y=y0+6;y<y1;y+=16){if(y>g0-8&&y<g1+8&&brk>.05)continue;const x1=pt(y,1),x2=pt(y,-1);const depth=Math.cos(y*k+ph);s+=`<path d="M${x1.toFixed(1)} ${y}L${x2.toFixed(1)} ${y}" stroke="${col}" stroke-width="2" opacity="${(op*(.35+.35*Math.abs(depth))).toFixed(2)}"/>`}
 if(brk<=.05){for(let y=g0;y<g1;y+=16){const x1=pt(y,1),x2=pt(y,-1);s+=`<path d="M${x1.toFixed(1)} ${y}L${x2.toFixed(1)} ${y}" stroke="${col}" stroke-width="2" opacity="${op*.5}"/>`}}
 /* fragments when broken */
 if(brk>.05){for(let i=0;i<5;i++){const fy=268+i*7,fx=cx+(i%2?1:-1)*(10+i*6)*brk;s+=`<circle cx="${fx.toFixed(1)}" cy="${fy}" r="2.4" fill="${col}" opacity="${(op*brk*.8).toFixed(2)}"/>`}}
 return s}
function drawDNA(){const p=dP;let s='';
 /* beam band */
 const bOp=Math.max(0,1-Math.abs(p-1)*1.6);
 if(bOp>0)s+=`<defs><linearGradient id="bmg" x1="0" x2="1"><stop offset="0" stop-color="#2BB5E1" stop-opacity="0"/><stop offset=".5" stop-color="#E8F7FD" stop-opacity=".9"/><stop offset="1" stop-color="#2BB5E1" stop-opacity="0"/></linearGradient></defs><rect x="0" y="262" width="560" height="36" fill="url(#bmg)" opacity="${bOp.toFixed(2)}"/><rect x="0" y="278" width="560" height="4" fill="#fff" opacity="${(bOp*.35).toFixed(2)}"/>`;
 const brk=clamp((p-.7)/.5);
 if(p<2){s+=helix(280,brk,'#7FD3EE',1)}
 else{const sp=clamp((p-2)/.5);const L=280-110*sp,R=280+110*sp;const rep=clamp((p-2.3)/.7);
  s+=helix(L,brk*(1-rep),rep>.5?'#6EE7B7':'#7FD3EE',1);
  s+=helix(R,Math.min(1.4,brk+rep*.4),rep>.2?'#F2C14E':'#7FD3EE',1-rep*.6)}
 dsvg.innerHTML=s;dlab.classList.toggle('on',p>2.2)}
new IntersectionObserver(es=>{dVis=es[0].isIntersecting;if(dVis)dnaLoop()}).observe($('.dfig'));
function dnaLoop(){if(!dVis)return;if(!RM)ph+=.02;drawDNA();if(!RM)requestAnimationFrame(dnaLoop)}

/* ---------- body map ---------- */
const BSL={"hn": "/head-and-neck-cancer/", "breast": "/breast-cancer/", "cervix": "/cervical-cancer/", "lung": "/lung-cancer/", "prostate": "/prostate-cancer/", "gi": "/gi-cancers/", "lymph": "/lymphoma-blood-cancers/", "brain": "/brain-tumours/", "bone": "/bone-palliative-radiation/"};
const BM=[
 ['brain','Brain','Brain and spine','Brain tumours and spread to the brain','Radiation treats tumours that start in the brain and cancer that has spread there from elsewhere. For one or a few small spots, stereotactic radiosurgery (SRS) can treat each spot precisely in one to five sessions, sparing the rest of the brain. Larger tumours are often treated after surgery over a few weeks.',['Main treatment, after surgery, or SRS for small spots','Steroid medicines to reduce swelling, sometimes chemotherapy','From 1 session to about 6 weeks'],150,46],
 ['hn','Head and neck','Head and neck','Mouth, throat and voice box cancers','Head and neck cancers are among the most common cancers in India, often linked to tobacco and gutka. Radiation is a main treatment, or follows surgery. Modern IMRT and VMAT plans keep dose away from the salivary glands and swallowing muscles wherever possible. A thin mesh mask keeps your head perfectly still each day.',['Main treatment or after surgery','Chemotherapy, often once a week','Usually 6 to 7 weeks'],150,122],
 ['breast','Breast','Breast','Breast cancer','After surgery that removes only the lump, radiation to the breast lowers the chance of the cancer coming back. It is also used after removal of the whole breast in some cases. Many women now need only one to three weeks of treatment. For the left breast, techniques such as breath-hold can keep the heart further from the beam.',['After surgery','Hormone tablets, chemotherapy or targeted drugs as needed','Often 1 to 3 weeks'],122,192],
 ['lung','Lung','Chest','Lung cancer','For small early lung cancers in people who cannot have or do not want surgery, stereotactic radiation (SBRT) gives a precise high dose in a few sessions. Larger cancers are often treated with radiation and chemotherapy together. Radiation also eases cough, breathlessness and bleeding.',['Main treatment, or to ease symptoms','Chemotherapy or immunotherapy','From 3 sessions to about 6 weeks'],178,184],
 ['lymph','Lymph and blood','Blood','Lymphoma and blood cancers','In lymphoma, radiation is often given to the affected lymph nodes after chemotherapy, or on its own for some early cases. The doses are usually lower than for other cancers and the courses are shorter, so side effects are often mild.',['After chemotherapy, or alone in early disease','Chemotherapy','Usually 2 to 4 weeks'],98,170],
 ['gi','Stomach and bowel','Digestive','Food pipe, stomach, rectum and other GI cancers','Radiation with chemotherapy is used for cancers of the food pipe (oesophagus), rectum, anus, and sometimes stomach and pancreas. In rectal cancer it is often given before surgery to shrink the tumour. A routine for the bladder and bowel helps keep the target in the same place each day.',['Before or after surgery, or as main treatment','Chemotherapy, often as tablets','From 1 to about 6 weeks'],150,262],
 ['cervix','Cervix and uterus','Gynaecological','Cervical and womb cancers','Cervical cancer is one of the most common cancers in Indian women. Treatment usually combines daily external radiation and weekly chemotherapy for about five weeks, followed by a few sessions of brachytherapy, where a source is placed close to the tumour for a few minutes. This is a special interest of Dr Jaswal.',['Main treatment, or after surgery','Weekly chemotherapy, then brachytherapy','About 5 weeks, plus a few brachytherapy sessions'],140,322],
 ['prostate','Prostate','Urology','Prostate cancer','Radiation is a main treatment for prostate cancer, as an alternative to surgery, or is given after surgery if needed. A quick scan before each session checks the prostate\'s position, which shifts with bladder and bowel filling, so you will be asked to follow a simple drinking and bowel routine.',['Main treatment or after surgery','Hormone therapy for some men','From 1 to about 8 weeks, depending on the plan'],160,330],
 ['bone','Bone and symptoms','Comfort','Spread to bone and palliative radiation','When cancer spreads to the bones, radiation often eases pain within a few weeks, sometimes with a single session. It is also used urgently when a tumour presses on the spinal cord, and to stop bleeding. The aim is comfort and a better quality of life.',['To ease pain, bleeding or pressure','Pain medicines and bone-strengthening drugs','Often 1 to 5 sessions'],118,470]];
const BODYP='M150 24c22 0 38 19 38 44s-14 46-30 50c-1 6 0 12 4 16 10 6 44 10 58 22 14 12 16 34 18 64l4 108c1 14 6 24 6 38 0 8-12 10-14 0l-10-46c-4-18-6-36-8-60-2-14-4-24-8-34l-2 56c4 22 8 48 6 72-4 56-10 110-12 166-1 14-22 14-24 0l-8-150-8-60-8 60-8 150c-2 14-23 14-24 0-2-56-8-110-12-166-2-24 2-50 6-72l-2-56c-4 10-6 20-8 34-2 24-4 42-8 60l-10 46c-2 10-14 8-14 0 0-14 5-24 6-38l4-108c2-30 4-52 18-64 14-12 48-16 58-22 4-4 5-10 4-16-16-4-30-25-30-50s16-44 38-44z';
$('#bodySvg').innerHTML=`<defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E2ECF6"/><stop offset="1" stop-color="#C3D6EA"/></linearGradient><radialGradient id="glw"><stop offset="0" stop-color="#2BB5E1" stop-opacity=".55"/><stop offset="1" stop-color="#2BB5E1" stop-opacity="0"/></radialGradient><linearGradient id="scan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2BB5E1" stop-opacity="0"/><stop offset=".5" stop-color="#2BB5E1" stop-opacity=".35"/><stop offset="1" stop-color="#2BB5E1" stop-opacity="0"/></linearGradient><clipPath id="bclip"><path d="${BODYP}"/></clipPath></defs>
 <path d="${BODYP}" fill="url(#bg1)" stroke="#B9CCE0" stroke-width="1.2"/>
 <g clip-path="url(#bclip)"><g stroke="#B9CCE0" fill="none" stroke-width="1" opacity=".8"><path d="M150 140V400" stroke-dasharray="2 5"/><path d="M112 168c10 30 12 60 8 90M188 168c-10 30-12 60-8 90"/><ellipse cx="150" cy="262" rx="40" ry="34" stroke-dasharray="3 4"/><path d="M110 310c20 18 60 18 80 0"/></g>
  <rect class="scanb" x="0" y="0" width="300" height="70" fill="url(#scan)"/>
  ${BM.map((b,i)=>`<circle class="glow" data-g="${i}" cx="${b[6]}" cy="${b[7]}" r="58" fill="url(#glw)"/>`).join('')}</g>
 ${BM.map((b,i)=>`<g class="hs" data-i="${i}" tabindex="0" role="button" aria-label="${b[1]}"><circle class="r2" cx="${b[6]}" cy="${b[7]}" r="7"/><circle class="r1" cx="${b[6]}" cy="${b[7]}" r="7"/></g>`).join('')}`;
const blist=$('#blist'),bcard=$('#bcard');
blist.innerHTML=BM.map((b,i)=>`<button type="button" role="tab" aria-selected="false" data-i="${i}">${b[1]}</button>`).join('');
const pickB=i=>{const b=BM[i];$$('.hs').forEach((h,j)=>h.classList.toggle('on',j===i));$$('.glow').forEach((h,j)=>h.classList.toggle('on',j===i));$$('#blist button').forEach((h,j)=>h.setAttribute('aria-selected',j===i));
 bcard.innerHTML=`<div class="in"><p class="k">${b[2]}</p><h3>${b[3]}</h3><p>${b[4]}</p><div class="uses"><div><small>How it is used</small><span>${b[5][0]}</span></div><div><small>Often given with</small><span>${b[5][1]}</span></div><div><small>Typical course</small><span>${b[5][2]}</span></div></div><div class="acts"><a class="btn btn-p" href="${WA+encodeURIComponent('Hello, I have a question about radiation for '+b[3].toLowerCase()+'.')}" target="_blank" rel="noopener">Ask about this <span class="ic"><svg class="i" style="width:16px;height:16px"><use href="#i-wa"/></svg></span></a><a class="lk" href="${BSL[b[0]]}">Read the full guide</a></div></div>`};
$$('.hs').forEach(h=>{h.addEventListener('click',()=>pickB(+h.dataset.i));h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pickB(+h.dataset.i)}})});
$$('#blist button').forEach(b=>b.onclick=()=>pickB(+b.dataset.i));pickB(1);
const sc=d.createElement('style');sc.textContent='.scanb{animation:scanb 5s ease-in-out infinite}@keyframes scanb{0%{transform:translateY(-80px)}50%{transform:translateY(640px)}100%{transform:translateY(-80px)}}@media(prefers-reduced-motion:reduce){.scanb{display:none}}';d.head.appendChild(sc);

/* ---------- compare ---------- */
$('#cmpA').innerHTML=doseMap({anat:'chest',tx:300,ty:360,tr:36,mode:'crt',seed:61});
$('#cmpB').innerHTML=doseMap({anat:'chest',tx:300,ty:360,tr:36,mode:'imrt',beams:[0,40,80,120,160,200,240,280,320],seed:61});
const cmp=$('#cmp'),handle=$('#handle');let cx0=50;
const setX=v=>{cx0=clamp(v,4,96);cmp.style.setProperty('--x',cx0+'%');handle.setAttribute('aria-valuenow',Math.round(cx0))};
let drag=false;const mv=e=>{const r=cmp.getBoundingClientRect();setX((e.clientX-r.left)/r.width*100)};
cmp.addEventListener('pointerdown',e=>{drag=true;cmp.setPointerCapture(e.pointerId);mv(e)});cmp.addEventListener('pointermove',e=>{if(drag)mv(e)});cmp.addEventListener('pointerup',()=>drag=false);
handle.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setX(cx0-5);if(e.key==='ArrowRight')setX(cx0+5)});
new IntersectionObserver(es=>{if(es[0].isIntersecting){$$('#cmp svg').forEach(s=>s.classList.add('drawn'));if(!RM){let t0=performance.now();const sw=t=>{const k=clamp((t-t0)/1800);setX(50+Math.sin(k*Math.PI*2)*22*(1-k));if(k<1&&!drag)requestAnimationFrame(sw)};requestAnimationFrame(sw)}}},{threshold:.4}).observe(cmp);

/* ---------- weeks ---------- */
const WK=[
 ['Before treatment','Planning your treatment','After your consultation you have a planning CT scan, lying in the exact position you will be treated in. For head and neck treatment, a thin mesh mask is made to keep you still; for other areas, a shaped cushion. Small skin marks help line you up. Dr Jaswal and the physics team then outline the target and nearby organs slice by slice and design your plan. This usually takes one to two weeks.'],
 ['Week 1','Getting used to it','The first session takes a little longer while the team checks everything with images. After that, most days you are in and out in under half an hour, and the beam is on for only a few minutes. Most people feel completely normal this week.'],
 ['Week 2','Settling into a routine','Many people keep working or looking after the home. Drink plenty of water and eat well. You will meet Dr Jaswal at a weekly review, marked in yellow, even if you feel fine.'],
 ['Week 3','Side effects may begin','Depending on the area treated, you may notice tiredness, skin redness like a sunburn, a sore mouth or throat, or looser motions. They build slowly and are expected. Tell us early: most can be eased with simple medicines, creams and changes to food.'],
 ['Week 4','The middle stretch','For many people this is the hardest part. Rest when you need to, keep up short walks, and bring a family member to your review if it helps. Nothing is too small to mention.'],
 ['Week 5','Nearly there','Side effects are usually at their most noticeable now. Keep caring for your skin and mouth, keep eating, and count down the sessions. The team will adjust your medicines as needed.'],
 ['Week 6','The last session','Side effects often peak in the week or two after your last session, then settle over the following weeks. You leave with written advice and the date of your first follow-up.'],
 ['After treatment','Healing and follow-up','Radiation keeps working for weeks after treatment ends. Your first follow-up is usually about a month to six weeks later, with scans when needed. Energy returns gradually over a few weeks to months.']];
const cal=$('#cal');let ch='<span></span>'+['M','T','W','T','F','S','S'].map(x=>`<span class="h">${x}</span>`).join('');
for(let w=0;w<6;w++){ch+=`<span class="wl" data-w="${w}">Week ${w+1}</span>`;for(let dd=0;dd<7;dd++)ch+=dd>4?'<i class="we"></i>':`<i data-n="${w*5+dd}"${dd===3?' class="rv0"':''}></i>`}
cal.innerHTML=ch;cal.insertAdjacentHTML('afterend','<div class="calkey"><span><i style="background:linear-gradient(150deg,#2BB5E1,#2265A3)"></i>Session done</span><span><i style="background:#F2C14E;border-radius:50%"></i>Weekly review</span><span><i style="border:1px dashed #DDD8CE"></i>Weekend, no treatment</span></div>');
const days=$$('#cal i[data-n]'),wls=$$('#cal .wl'),weeks=$('#weeks'),wtx=$('#wtx'),cLine=$('#cLine'),cDot=$('#cDot'),wkLbl=$('#wkLbl');
days.forEach(x=>{if(x.classList.contains('rv0')){x.classList.remove('rv0');x.dataset.r=1}});
let wState=-1;const cLen=cLine.getTotalLength();
const setW=p=>{const st=Math.min(7,Math.floor(p*8));const done=Math.round(clamp((p*8-1)/6)*30);
 days.forEach((x,i)=>{x.classList.toggle('f',i<done);x.classList.toggle('now',i===done-1&&done<30);x.classList.toggle('wrv',!!x.dataset.r&&i<done)});
 wls.forEach((l,i)=>l.classList.toggle('on',st===i+1));
 cLine.style.strokeDashoffset=1-p;const pt=cLine.getPointAtLength(cLen*p);cDot.setAttribute('cx',pt.x);cDot.setAttribute('cy',pt.y);
 if(st!==wState){wState=st;const w=WK[st];wtx.innerHTML=`<div class="in"><p class="wk">${w[0]}</p><h3>${w[1]}</h3><p>${w[2]}</p></div>`;wkLbl.textContent=w[0]}};
const sizeWeeks=()=>{weeks.style.height=(innerWidth>960&&!RM)?(innerHeight*4.2)+'px':'auto'};sizeWeeks();addEventListener('resize',sizeWeeks);
cLine.style.strokeDasharray=1;
if(innerWidth<=960||RM){/* static: cycle through weeks with a timer when visible */let k=0;setW(0);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!weeks._t){weeks._t=setInterval(()=>{k=(k+1)%9;setW(Math.min(1,k/8+.001))},2600)}});io.observe(weeks)}

/* ---------- myth deck ---------- */
const MY=[
 ['Radiation will make me radioactive and unsafe for my family.','After external beam radiation you are never radioactive. You can hug your children, share meals and sleep in the same room, from the very first day.'],
 ['Radiation burns the body from the inside.','The beam is invisible and painless. Over a few weeks the skin in the treated area may redden like a sunburn, and we help you care for it.'],
 ['Radiation is only for the last stage of cancer.','Radiation is used at every stage: as the main treatment, before or after surgery, with chemotherapy, and to ease pain and other symptoms.'],
 ['Radiation spreads cancer to other parts of the body.','No. Radiation does not spread cancer. It damages cancer cells only in the area being treated.'],
 ['If I do not lose my hair, the treatment is not working.','Hair loss happens only in the area treated. Side effects do not tell you how well treatment is working. Scans and check-ups do.'],
 ['I should eat less so the cancer starves.','Cancer does not starve when you eat less, but your body does. Good food, especially protein, helps healthy tissue repair during treatment.']];
const deck=$('#deck');deck.innerHTML=MY.map((m,i)=>`<div class="mc" data-i="${i}"><div class="inner"><div class="f"><span class="big">0${i+1}</span><small>Myth</small><q>${m[0]}</q><span class="tap">Tap to see the fact</span></div><div class="b"><small>Fact</small><p>${m[1]}</p><span class="tap">Swipe or press Next</span></div></div></div>`).join('');
let order=MY.map((_,i)=>i);const cards=$$('.mc');
const layout=()=>{order.forEach((ci,pos)=>{const c=cards[ci];c.style.zIndex=10-pos;c.style.transform=`translateY(${pos*16}px) scale(${1-pos*.045})`;c.style.opacity=pos>3?0:1;c.style.pointerEvents=pos===0?'auto':'none'});$('#mCount').textContent=(order[0]+1)+' of '+MY.length};
layout();
const top=()=>cards[order[0]];
const flip=()=>top().classList.toggle('flip');
const next=(dir=1)=>{const c=top();c.style.transform=`translateX(${dir*130}%) rotate(${dir*18}deg)`;c.style.opacity=0;setTimeout(()=>{c.classList.remove('flip');order.push(order.shift());layout()},380)};
$('#mFlip').onclick=flip;$('#mNext').onclick=()=>next(1);
let dx0=null,moved=0;
deck.addEventListener('pointerdown',e=>{if(!e.target.closest('.mc'))return;dx0=e.clientX;moved=0;top().style.transition='none';deck.setPointerCapture(e.pointerId)});
deck.addEventListener('pointermove',e=>{if(dx0===null)return;moved=e.clientX-dx0;top().style.transform=`translateX(${moved}px) rotate(${moved/18}deg)`});
deck.addEventListener('pointerup',()=>{if(dx0===null)return;const c=top();c.style.transition='';dx0=null;if(Math.abs(moved)>110)next(Math.sign(moved));else{layout();if(Math.abs(moved)<6)flip()}});

/* ---------- CTA dots ---------- */
const cv=$('#dots'),cx=cv.getContext('2d');let pts=[],mouse={x:-999,y:-999};
const sizeC=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);pts=[];for(let x=12;x<r.width;x+=28)for(let y=12;y<r.height;y+=28)pts.push([x,y])};
sizeC();addEventListener('resize',sizeC);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
cv.parentElement.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
let ctaVis=false;new IntersectionObserver(es=>{ctaVis=es[0].isIntersecting;if(ctaVis)drawC()}).observe(cv);
function drawC(t=0){if(!ctaVis)return;const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);const cxm=r.width/2,cym=r.height/2;
 for(const[x,y]of pts){const dm=Math.hypot(x-mouse.x,y-mouse.y);const dc=Math.hypot(x-cxm,y-cym);const wave=RM?0:Math.sin(dc/60-t/900)*.5+.5;const near=clamp(1-dm/180);const a=.08+wave*.12+near*.6;cx.fillStyle=`rgba(43,181,225,${a.toFixed(3)})`;cx.beginPath();cx.arc(x,y,1.2+near*2.2,0,7);cx.fill()}
 if(!RM)requestAnimationFrame(drawC)}

/* ---------- reveals + counters + micro ---------- */
const count=el=>{const to=+el.dataset.count,suf=el.dataset.suf||'';if(RM){el.textContent=to+suf;return}const s0=performance.now();const f=t=>{const p=clamp((t-s0)/1600);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);rio.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(el=>rio.observe(el));
if(FINE&&!RM){
 $$('.spot').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));
 $$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
}

/* ---------- scroll engine ---------- */
const prog=$('#prog'),hdr=$('#hdr'),dock=$('#dock'),hero=$('#hero'),otpL=$$('.otp a'),secs=otpL.map(a=>$(a.getAttribute('href')));
let ticking=false;
const frame=()=>{ticking=false;const de=d.documentElement,y=de.scrollTop,vh=innerHeight;
 prog.style.transform='scaleX('+(y/(de.scrollHeight-vh||1))+')';
 hdr.classList.toggle('s',y>30);dock.classList.toggle('show',y>hero.offsetHeight*.6);
 let on=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.35)on=i});otpL.forEach((a,i)=>a.classList.toggle('on',i===on));
 if(on>=0){const a=otpL[on],bar=a.parentElement;const want=a.offsetLeft-bar.clientWidth/2+a.clientWidth/2;if(Math.abs(bar.scrollLeft-want)>40)bar.scrollLeft=want}
 /* dna */
 const f=dsts[0].getBoundingClientRect(),l=dsts[dsts.length-1].getBoundingClientRect();
 const t=clamp((vh*.5-(f.top+f.height/2))/((l.top+l.height/2)-(f.top+f.height/2)||1));dP=t*3;
 let best=0,bd=1e9;dsts.forEach((s,i)=>{const b=s.getBoundingClientRect();const dd=Math.abs(b.top+b.height/2-vh*.5);if(dd<bd){bd=dd;best=i}});dsts.forEach((s,i)=>s.classList.toggle('on',i===best));
 if(RM)dP=best;if(!dVis||RM)drawDNA();
 /* weeks */
 if(innerWidth>960&&!RM){const r=weeks.getBoundingClientRect();setW(clamp(-r.top/(r.height-vh||1)))}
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
