(function(root){
'use strict';
let seq=0;
const n=v=>Number(v.toFixed(2));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number(v)));
const mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t).toString(16).padStart(2,'0')).join('')};
function leaf(x,y,len,angle,id,vein,wide){
const w=wide?len*.34:len*.25;
return `<g data-leaf="true" transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})"><path d="M0 0C${n(len*.22)} ${n(-w)} ${n(len*.76)} ${n(-w)} ${n(len)} 0C${n(len*.73)} ${n(w*.8)} ${n(len*.17)} ${n(w*.88)} 0 0Z" fill="url(#${id})"/><path d="M2 0Q${n(len*.45)} -.6 ${n(len*.84)} 0" fill="none" stroke="${vein}" stroke-width=".65" opacity=".38"/></g>`;
}
function render(stage,health){
stage=Number.isFinite(Number(stage))?Math.round(clamp(stage,0,4)):0;
health=Number.isFinite(Number(health))?clamp(health,0,100):100;
const t=health/100,d=1-t,p='qy-'+(++seq)+'-'+Math.random().toString(36).slice(2);
const col={light:mix('#bac8a1','#d0e69a',t),mid:mix('#96ad93','#90c86a',t),body:mix('#7d9889','#56aa64',t),dark:mix('#647e74','#258469',t),deep:mix('#597669','#226956',t),vein:mix('#bcc7a8','#dceba2',t)};
let defs=`<linearGradient id="${p}-leaf" x1="13%" y1="0%" x2="62%" y2="100%"><stop offset="0" stop-color="${col.light}"/><stop offset=".38" stop-color="${col.mid}"/><stop offset="1" stop-color="${col.body}"/></linearGradient><linearGradient id="${p}-shade" x1="12%" y1="0%" x2="78%" y2="100%"><stop offset="0" stop-color="${col.mid}"/><stop offset=".6" stop-color="${col.body}"/><stop offset="1" stop-color="${col.dark}"/></linearGradient><linearGradient id="${p}-bark" x1="0" y1="0" x2="100%" y2="13%"><stop offset="0" stop-color="#c39c66"/><stop offset=".32" stop-color="#a88154"/><stop offset="1" stop-color="#6c6144"/></linearGradient><radialGradient id="${p}-ground" cx="37%" cy="29%" r="83%"><stop offset="0" stop-color="#d8e5ab"/><stop offset=".48" stop-color="#c5daa0"/><stop offset="1" stop-color="#a7c58b"/></radialGradient>`;
let out=`<ellipse cx="306" cy="459" rx="134" ry="12" fill="#658364" opacity=".09"/><path d="M154 436C168 412 246 404 302 407C361 404 426 420 445 438C441 456 365 467 303 465C237 468 166 456 154 436Z" fill="#a2bd84"/><ellipse cx="300" cy="433" rx="148" ry="30" fill="url(#${p}-ground)"/><path d="M170 433C199 418 250 414 297 414M326 417Q388 420 415 434" fill="none" stroke="#e4ecc0" stroke-width="2.8" opacity=".45"/><ellipse cx="305" cy="437" rx="${[16,23,35,49,59][stage]}" ry="8" fill="#3c7957" opacity=".16"/>`;
const width=[2.8,6,13,22,31][stage],top=[365,302,253,221,197][stage];
out+=`<g data-trunk="qingye"><path d="M${n(300-width*.7)} 434C${n(303-width*.6)} 395 ${n(292-width*.43)} ${n(top+80)} ${n(299+d*8)} ${top}Q${n(302+d*8)} ${top-5} ${n(306+d*8)} ${top+5}C${n(300+width*.19)} ${top+95} ${n(303+width*.45)} 394 ${n(300+width*.64)} 434Q300 441 ${n(300-width*.7)} 434Z" fill="url(#${p}-bark)"/><path d="M297 427Q302 380 299 ${top+24}" fill="none" stroke="#e4c58f" stroke-width="${n(Math.max(.8,width*.12))}" opacity=".43"/>`;
if(stage>1)out+=`<path d="M291 429Q283 436 273 438M309 429Q319 436 333 438" fill="none" stroke="#8b7751" stroke-width="2.8" stroke-linecap="round"/>`;
out+='</g>';
const branchSets=[[],[],[[252,253,275,355],[295,205,300,329],[351,250,305,358]],[[183,212,275,356],[238,159,289,321],[299,133,301,301],[371,176,310,327],[419,236,313,363]],[[139,226,270,358],[179,169,278,332],[229,124,290,315],[296,97,301,300],[354,125,309,310],[406,174,316,335],[461,226,321,361]]];
if(stage===0){out+=`<path d="M300 390Q297 377 ${n(302+d*7)} ${n(363+d*10)}" fill="none" stroke="${col.body}" stroke-width="2.3" stroke-linecap="round"/>`;out+=leaf(300,387,32,-149-d*26,p+'-shade',col.vein,true);out+=leaf(300,373+d*5,36,-33+d*57,p+'-leaf',col.vein,true);if(t>.3)out+=leaf(302,368,21,-85,p+'-leaf',col.vein,false)}
else if(stage===1){out+=`<path d="M300 374Q300 343 ${n(306+d*5)} ${n(297+d*10)}M301 355Q282 346 266 ${n(330+d*15)}M303 342Q322 334 339 ${n(317+d*17)}" fill="none" stroke="${col.dark}" stroke-width="3" stroke-linecap="round"/>`;const sprigs=[[267,334,31,-156],[274,340,26,175],[302,316,29,-145],[307,307,25,-41],[332,323,29,-34],[302,351,28,-23],[300,371,24,-157]];sprigs.forEach(([x,y,l,a],i)=>{if(d>.6&&i===1)return;out+=leaf(x,y+d*(i%2?14:7),l*(.86+.14*t),a+d*(x<300?-29:41),p+(i%2?'-leaf':'-shade'),col.vein,true)})}
else{
const branches=branchSets[stage];
// Back branches first. Each has its own articulated leaf clusters.
for(let i=0;i<branches.length;i++){
const [ex0,ey0,sx,sy]=branches[i],ex=ex0+(ex0-300)*(-d*.035),ey=ey0+d*(18+(i%3)*9),dx=ex-sx,dy=ey-sy,angle=Math.atan2(dy,dx)*180/Math.PI;
const bx=sx+dx*.38,by=sy+dy*.26;
out+=`<g data-branch="${i}"><path d="M${sx} ${sy}Q${n(bx)} ${n(by)} ${n(ex)} ${n(ey)}" fill="none" stroke="#827552" stroke-width="${[0,0,5,7,9][stage]}" stroke-linecap="round"/><path d="M${n(sx+dx*.31)} ${n(sy+dy*.26)}Q${n(sx+dx*.62)} ${n(sy+dy*.60)} ${n(ex)} ${n(ey)}" fill="none" stroke="${col.dark}" stroke-width="${[0,0,2.4,3,3.4][stage]}" stroke-linecap="round"/><path d="M${sx-1} ${sy-2}Q${n(bx-2)} ${n(by-2)} ${n(ex-1)} ${n(ey-2)}" fill="none" stroke="#cab382" stroke-width="1.1" opacity=".48"/>`;
const pairs=[0,0,5,7,9][stage];
for(let j=0;j<pairs;j++){
const u=.27+(j/(pairs-1))*.69;
const x=(1-u)*(1-u)*sx+2*(1-u)*u*bx+u*u*ex;
const y=(1-u)*(1-u)*sy+2*(1-u)*u*by+u*u*ey;
const dlx=2*(1-u)*(bx-sx)+2*u*(ex-bx),dly=2*(1-u)*(by-sy)+2*u*(ey-by),a=Math.atan2(dly,dlx)*180/Math.PI;
const len=([0,0,22,27,30][stage]-(j/pairs)*7)*(0.79+.21*t);
if(!(d>.45&&(j+i)%4===0))out+=leaf(x,y,len,a-62-d*25,p+(j%3===0?'-shade':'-leaf'),col.vein,true);
if(!(d>.65&&(j+i)%3===1))out+=leaf(x+1.4,y+2,len*.97,a+61+d*31,p+(i%2?'-leaf':'-shade'),col.vein,true);
// Short subsidiary sprigs build a crown rather than a row of identical leaves.
if(stage>=3&&j>1&&j<pairs-2&&(j+i)%3===0){const sign=(j+i)%2?1:-1,aa=(a+sign*49)*Math.PI/180,tx=x+Math.cos(aa)*33,ty=y+Math.sin(aa)*33+d*4;out+=`<path d="M${n(x)} ${n(y)}Q${n((x+tx)/2)} ${n((y+ty)/2)} ${n(tx)} ${n(ty)}" fill="none" stroke="${col.dark}" stroke-width="1.6"/>`;out+=leaf(tx,ty,len*.77,a+sign*36+d*18,p+'-shade',col.vein,false);out+=leaf((x+tx)/2,(y+ty)/2,len*.65,a+sign*90,p+'-leaf',col.vein,false)}
}
out+=leaf(ex,ey,[0,0,20,25,29][stage]*(.83+.17*t),angle+d*12,p+'-leaf',col.vein,false);
out+='</g>';
}
}
// Sparse ground details. No energy bubbles, characters, logo or branded scenery.
out+=`<path d="M207 433Q204 421 199 420M208 432Q211 422 215 421M378 437Q378 423 371 421M380 436Q384 426 389 425" fill="none" stroke="#7ea66c" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="226" cy="438" rx="7" ry="3.2" fill="#d9ddae"/><ellipse cx="361" cy="446" rx="10" ry="3.7" fill="#d4d8aa"/>`;
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="青野原创植物树，成长阶段${stage+1}，水分${health}；2.5D插画概念" data-tree-style="qingye" data-stage="${stage}" data-health="${health}"><defs>${defs}</defs>${out}</svg>`;
}
root.TreeQingye=Object.freeze({render});
})(typeof window!=='undefined'?window:globalThis);
