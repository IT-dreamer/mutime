const ART={};
/* 青野: original botanical game illustration, not an Alipay asset or 3D mesh. */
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
})(ART);

/* Original 2.5D woodland visitors. Shared 600 × 520 tree canvas.
 * TreeVisitors.render(count, golden) returns one SVG <g>, never an outer <svg>.
 * count 0..3: none → bird → bird + rabbit → bird + rabbit + fox.
 * Visitors are decorative company, not pets, tasks, or collectible currency.
 */
(function (root) {
  'use strict';
  let serial = 0;

  function render(count, golden) {
    count = Number(count);
    count = Number.isFinite(count) ? Math.max(0, Math.min(3, Math.trunc(count))) : 0;
    golden = Boolean(golden);
    if (count === 0) return '<g data-tree-visitors="0" aria-hidden="true"></g>';

    // Random render scope plus a counter: safe in simultaneous SVGs and without crypto.
    let entropy;
    const crypto = root.crypto || (typeof globalThis !== 'undefined' && globalThis.crypto);
    if (crypto && typeof crypto.getRandomValues === 'function') {
      entropy = Array.from(crypto.getRandomValues(new Uint32Array(2)), n => n.toString(36)).join('-');
    } else {
      entropy = Math.random().toString(36).slice(2) + '-' + Math.random().toString(36).slice(2);
    }
    const prefix = 'tv-' + (++serial) + '-' + entropy;
    let local = 0;
    const definitions = [];
    const gradient = (name, light, middle, shade) => {
      const id = prefix + '-' + (++local) + '-' + name;
      definitions.push(`<linearGradient id="${id}" x1="17%" y1="0%" x2="80%" y2="100%"><stop offset="0" stop-color="${light}"/><stop offset=".48" stop-color="${middle}"/><stop offset="1" stop-color="${shade}"/></linearGradient>`);
      return `url(#${id})`;
    };
    const shadowId = prefix + '-' + (++local) + '-contact';
    definitions.push(`<radialGradient id="${shadowId}"><stop offset="0" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity=".20"/><stop offset=".56" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity=".10"/><stop offset="1" stop-color="${golden ? '#736447' : '#506756'}" stop-opacity="0"/></radialGradient>`);
    const shadow = `url(#${shadowId})`;
    const bird = gradient('bird', golden ? '#b5c4a5' : '#b0c6b1', '#789b90', '#50796f');
    const birdWing = gradient('wing', golden ? '#91ad92' : '#91afa0', '#64887a', '#466f63');
    const cream = gradient('cream', golden ? '#fff1d5' : '#f6f1df', '#e6e2cb', '#c8cbb9');
    let animals = `<g data-animal="bird">
      <ellipse cx="423" cy="429.2" rx="18.2" ry="4.2" fill="${shadow}"/>
      <g data-visitor-body="bird">
        <path d="M430 416Q437 415 439 419L433 424Z" fill="#537569"/>
        <path d="M418 423.5L417.5 428M426 423.6L426.6 428M415.7 428L420.2 428.1M424.7 428.1L429 428.2" fill="none" stroke="#7c7353" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M410 412C409.2 404.5 414.5 399 421 399.4C428.4 399.7 433.6 405.2 433.8 413.3C434.6 420.3 430.1 425 423 425.3C415.4 425.7 410 421.1 410 412Z" fill="${bird}"/>
        <path d="M410.6 413.2C412.8 410.7 416.7 410.7 419.9 413.4C423.2 416.4 424.1 421.5 422.1 424.6C415.6 424.5 411.6 420.8 410.6 413.2Z" fill="${cream}"/>
        <path d="M422 410.4C426.8 409.5 431.6 413.3 431.2 418.4C430.4 421.1 426.7 422.2 423.7 420.3C421.5 418.8 420.8 414.4 422 410.4Z" fill="${birdWing}"/>
        <path d="M423.5 412.2Q427.2 411.8 429.2 415.2" fill="none" stroke="#c4d2b4" stroke-width=".8" stroke-linecap="round" opacity=".48"/>
        <path d="M410.8 407.5L405.5 409.5L411.3 411Z" fill="#b89762"/>
        <path d="M407 409.4L411 409.4" fill="none" stroke="#e1c08c" stroke-width=".6"/>
        <circle cx="415.5" cy="407.5" r="1.05" fill="#2e3b33"/>
        <circle cx="415.2" cy="407.2" r=".28" fill="#f2f0db"/>
        <path d="M415.6 401.9Q418.4 400.5 421.2 401.3" fill="none" stroke="#d1dac0" stroke-width=".9" stroke-linecap="round" opacity=".55"/>
      </g>
    </g>`;

    if (count >= 2) {
      const fur = gradient('rabbit', golden ? '#fff3dc' : '#f5f2e8', '#dedfd5', '#b6c3b8');
      const back = gradient('rabbit-leg', golden ? '#e8ddc5' : '#e2e4d9', '#ccd3c5', '#a6b5a7');
      const ear = gradient('ear', golden ? '#dfbdaa' : '#d6bab1', '#d0b8ae', '#bdaaa1');
      animals += `<g data-animal="rabbit">
        <ellipse cx="168" cy="438.4" rx="24" ry="5" fill="${shadow}"/>
        <g data-visitor-body="rabbit">
          <path d="M174 414C175.5 406 174.8 393.2 178.3 387.2C180.2 384.4 182.4 388.3 182 394.5C181.5 403 180 410.1 179.2 415Z" fill="${back}"/>
          <path d="M177.5 408.9Q177.1 394.4 179.4 391.2Q180.4 399 179 410.7Z" fill="${ear}" opacity=".75"/>
          <path d="M168 414C165.7 406.3 161.7 393.6 164 386.3C165.8 382 169.1 386.3 170.5 392.4C172.6 400.8 174 407.1 173.9 413.9Z" fill="${fur}"/>
          <path d="M168.7 408.6Q165.1 395.5 165.6 389.4Q168.5 391.9 171 410.3Z" fill="${ear}" opacity=".83"/>
          <path d="M154.9 425.7C149.1 422.3 146.8 426.7 148.6 430.3C149.8 433.1 153.4 433.7 156.3 430.8Z" fill="${fur}"/>
          <path d="M156 417.5C160.8 413 169.3 415.8 173.4 421.8C177.1 427.5 175.6 434.6 169.2 436C162.3 437.4 151.3 435.7 151.7 429.8C151.9 425 153.1 420.4 156 417.5Z" fill="${fur}"/>
          <path d="M162 425.2C167.2 423.9 171.9 427.6 170.7 431.2C170.1 433.5 167.1 435 163.3 434.1L159.8 435.5C155.1 436.8 153.7 433.5 158.5 432.2C155.9 429.4 158.1 426 162 425.2Z" fill="${back}"/>
          <path d="M164.3 426.4Q168.7 426.4 169.1 429.1" fill="none" stroke="#f4f1df" stroke-width=".85" stroke-linecap="round" opacity=".66"/>
          <path d="M172.7 422.1Q175.3 426.9 175 432.4Q180.4 432.3 181.1 434.7C181.3 436.6 175.4 437.1 172.2 435.5Q169.5 430.2 169.8 425Z" fill="${fur}"/>
          <path d="M165.1 409.3C169.9 405.8 177.4 408.7 180.1 413C181.3 415.3 184.1 416.2 184.8 418.3C184.4 421.8 179.4 423.7 174.7 423.5C168.3 423.2 162.2 415.4 165.1 409.3Z" fill="${fur}"/>
          <path d="M177.6 418.1Q181.3 416.8 183.2 418.8Q180.7 422.3 176.8 421.3Z" fill="${cream}"/>
          <circle cx="177.4" cy="414.4" r="1.03" fill="#41463c"/>
          <circle cx="177.1" cy="414.1" r=".25" fill="#fff9eb"/>
          <path d="M184.1 417.6Q185.3 417.9 184.9 419.1L183.6 418.8Z" fill="#a38d81"/>
          <path d="M169 409.6Q171.7 408.3 174.1 409.5" fill="none" stroke="#fffaf0" stroke-width="1" stroke-linecap="round" opacity=".72"/>
        </g>
      </g>`;
    }

    if (count >= 3) {
      const orange = gradient('fox', golden ? '#eab77a' : '#e9b37c', '#ce8956', '#a75f40');
      const tail = gradient('fox-tail', golden ? '#e4aa70' : '#dfa575', '#c18050', '#975a3e');
      const dark = gradient('fox-paws', '#ad7855', '#8e634b', '#6d5141');
      animals += `<g data-animal="fox">
        <ellipse cx="465.5" cy="447.1" rx="35" ry="5.5" fill="${shadow}"/>
        <g data-visitor-body="fox">
          <path d="M469 432.3C478.8 433.6 482.4 426.9 488.2 424C492.5 421.8 496 420.9 498 421.8C497.1 429.6 493.6 439.3 485.2 442.4C478.4 444.5 471.5 442 468.1 438Z" fill="${tail}"/>
          <path d="M488.2 424C492.5 421.8 496 420.9 498 421.8C497.2 426.9 495.8 431.6 493.3 435.4C492.8 432.7 491 432.4 489.5 433.4C490.3 430.7 488.4 429.3 486.8 429.7C488.1 427.8 487.7 426 488.2 424Z" fill="${cream}"/>
          <path d="M475 436.5Q481.8 438.9 487.7 435.5" fill="none" stroke="#ecc393" stroke-width="1.1" stroke-linecap="round" opacity=".42"/>
          <path d="M465 436.6L468.2 443.1Q472.2 442.9 472.2 445.1Q468.8 447.1 464.6 445.2L462.3 438.5Z" fill="${dark}"/>
          <path d="M447.5 423.5C454.9 419.3 465.5 421.5 471.7 427.7C477.6 433.4 477.8 440.9 470.6 442.8C464.9 444.4 453.4 440.8 448.8 436.2C445.7 433.2 444.8 427.4 447.5 423.5Z" fill="${orange}"/>
          <path d="M446.9 425.6C449.4 425.5 454.6 428.2 456.2 432.1Q458.1 436.7 463.8 439.9C457.7 440.5 449.9 437.6 447.6 433.5Z" fill="${cream}"/>
          <path d="M454.9 435.8Q457.4 438.6 456.6 442.6Q461.3 442.2 461.8 444.5C461.7 446.2 456 446.5 453.3 445.2L451.7 438.7Z" fill="${orange}"/>
          <path d="M453.3 442.4Q456.4 443.3 460.4 443.6L461.8 444.5Q459.6 446.2 453.3 445.2Z" fill="${dark}"/>
          <path d="M446.1 420.7L439.7 403C445.5 404.3 450.6 408.4 452.5 414.4Z" fill="${orange}"/>
          <path d="M449.1 414.9L456.2 402.6Q460.4 410.4 457.4 420.5Z" fill="${tail}"/>
          <path d="M442.3 406.8L445.9 416.4L449.1 413.4Z" fill="#84624f"/>
          <path d="M453.1 413.2L455.9 406.8Q457.8 412.4 456.2 416Z" fill="#866351"/>
          <path d="M444.2 412.1C449.6 409.7 456.9 413.3 458.1 419.6C459.3 425.6 454.2 430.2 448.6 431.2C444.7 432 440.8 428.8 437.4 426.9L433.6 424.2L439.3 419.8C440.3 416.2 441.4 413.3 444.2 412.1Z" fill="${orange}"/>
          <path d="M434 424.5Q441.5 425.1 445.9 420.9Q447.5 427.1 452.1 427.1Q448.6 432.1 444.4 429.6Z" fill="${cream}"/>
          <path d="M432.9 423.5Q434.5 422.7 435.7 423.7L435 425.2Q433.1 425.4 432.9 423.5Z" fill="#4c473c"/>
          <circle cx="443.6" cy="419.1" r="1.02" fill="#3e3d32"/>
          <circle cx="443.3" cy="418.8" r=".25" fill="#fff0d7"/>
          <path d="M444.8 413.6Q448.5 412.4 451.5 415" fill="none" stroke="#f0c796" stroke-width=".95" stroke-linecap="round" opacity=".65"/>
          <path d="M458.6 425Q464.2 424.6 468.1 428.2" fill="none" stroke="#f0c796" stroke-width="1.1" stroke-linecap="round" opacity=".42"/>
        </g>
      </g>`;
    }
    return `<g data-tree-visitors="${count}" data-visitor-light="${golden ? 'warm' : 'day'}" aria-hidden="true"><defs>${definitions.join('')}</defs>${animals}</g>`;
  }

  root.TreeVisitors = Object.freeze({ render });
})(ART);

/* Long-line growth overlays. Original fantasy flowers, fruit and golden tree. */
(function(root){
'use strict';let sequence=0;
const n=v=>Number(v.toFixed(2));
const thresholds=[0,4,8,12,16,24,36,48];
const names=['小树苗','幼树','小树','盛树','成树','花果盛放','动物来访','黄金树'];
function normalize(v,max){const x=Number(v);return Number.isFinite(x)?Math.max(0,Math.min(max,x)):0}
function info(rounds,species){rounds=Math.floor(normalize(rounds,99999));const phase=thresholds.reduce((out,v,i)=>rounds>=v?i:out,0);return {phase,stage:Math.min(4,phase),label:phase===5?(species==='fruit'?'枝头挂果':'花开满枝'):names[phase],blossom:rounds>=24,budding:rounds>=20&&rounds<24,golden:rounds>=48,visitors:rounds>=44?3:rounds>=40?2:rounds>=36?1:0,next:rounds<4?4:rounds<8?8:rounds<12?12:rounds<16?16:rounds<24?24:rounds<36?36:rounds<40?40:rounds<44?44:rounds<48?48:null}}
const mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t).toString(16).padStart(2,'0')).join('')};
function goldenPalette(svg,health){const t=health/100;
const original=[mix('#bac8a1','#d0e69a',t),mix('#96ad93','#90c86a',t),mix('#7d9889','#56aa64',t),mix('#647e74','#258469',t),mix('#597669','#226956',t),mix('#bcc7a8','#dceba2',t),'#c39c66','#a88154','#6c6144','#e4c58f','#827552','#cab382','#8b7751'];
const gold=[mix('#c7bb98','#fff0b9',t),mix('#b8a37a','#eaca78',t),mix('#998661','#c6a052',t),mix('#7e725a','#96753d',t),mix('#786b52','#7d612f',t),mix('#d2c7a8','#fff0c4',t),'#e6c280','#bc9351','#83673a','#fff0c2','#b49154','#f2dba8','#9b8048'];
for(let i=0;i<original.length;i++)svg=svg.split(original[i]).join(gold[i]);return svg}
const anchorPoints=[[143,219],[179,163],[231,119],[296,89],[354,119],[408,166],[460,219],[224,235],[278,200],[337,235],[372,263],[260,279]];
function flower(x,y,i,p,golden){const scale=i%3===0?1.07:.85;
let out=`<g data-flower="${i}" transform="translate(${n(x)} ${n(y)}) scale(${scale})"><path d="M0 6Q2 14 -1 20" stroke="${golden?'#a98442':'#64976b'}" stroke-width="1.4" fill="none"/>`;
for(let j=0;j<5;j++)out+=`<ellipse cx="0" cy="-6" rx="4.9" ry="7.3" transform="rotate(${j*72})" fill="url(#${p}-petal)" stroke="#d9dfd0" stroke-width=".55"/>`;
out+=`<circle r="3.8" fill="${golden?'#c49b45':'#ddbd64'}"/><circle cx="-1.2" cy="-.9" r="1.2" fill="#fff3c9"/><g transform="translate(13 10) scale(.4)">`;
for(let j=0;j<5;j++)out+=`<ellipse cy="-6" rx="4.7" ry="7" transform="rotate(${j*72})" fill="url(#${p}-petal)"/>`;
return out+'<circle r="4" fill="#ddb96a"/></g></g>'}
function fruit(x,y,i,p,golden){const scale=i%3===0?1.08:.9;
return `<g data-fruit="${i}" transform="translate(${n(x)} ${n(y+8)}) scale(${scale})"><path d="M0 -10Q-1 -16 2 -20" stroke="${golden?'#9d7d43':'#867150'}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M1 -15Q11 -24 16 -17Q11 -12 1 -15Z" fill="${golden?'#cfaa58':'#569464'}"/><path d="M0 -9C-14 -16 -19 -5 -14 7C-12 17 -4 19 0 16C5 19 12 14 14 6C19 -7 11 -16 0 -9Z" fill="url(#${p}-fruit)"/><path d="M-9 -4Q-11 1 -8 5" stroke="#ffe8be" stroke-width="1.8" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-3 15Q0 17 3 15" fill="none" stroke="#ac683e" stroke-width=".6" opacity=".4"/></g>`}
function bud(x,y,i,p,species){return `<g data-bud="${i}" transform="translate(${n(x)} ${n(y)})"><path d="M0 6Q1 13 -1 17" stroke="#769664" stroke-width="1.25" fill="none"/>`+(species==='fruit'?`<ellipse cy="3" rx="6.3" ry="7.7" fill="#abc56e" stroke="#849e56" stroke-width=".65"/><path d="M-1 -5Q-1 -10 3 -10" fill="none" stroke="#7b8150" stroke-width="1.1"/><path d="M-3 0Q-4 3 -2 5" fill="none" stroke="#dbe8a0" stroke-width="1"/>`:`<path d="M0 8C-8 4 -7 -8 -2 -12C3 -8 6 -2 4 4Z" fill="#e8ece0" stroke="#becda6" stroke-width=".7"/><path d="M-1 8Q-5 1 -4 -3M0 7Q4 1 4 -3" fill="none" stroke="#8fa779" stroke-width="1.2"/>`)+'</g>'}
function render(options){const species=options.species==='fruit'?'fruit':'flower';const rounds=normalize(options.rounds,99999),health=normalize(options.health,100),meta=info(rounds,species),p='journey-'+(++sequence)+'-'+Math.random().toString(36).slice(2);
let svg=root.TreeQingye.render(meta.stage,health);if(meta.golden)svg=goldenPalette(svg,health);
let defs=`<radialGradient id="${p}-petal" cx="27%" cy="19%" r="88%"><stop offset="0" stop-color="#fffdf4"/><stop offset=".58" stop-color="#f4f3e8"/><stop offset="1" stop-color="#dccbd3"/></radialGradient><radialGradient id="${p}-fruit" cx="30%" cy="22%" r="92%"><stop offset="0" stop-color="#ffdb99"/><stop offset=".38" stop-color="#eda968"/><stop offset="1" stop-color="#b97449"/></radialGradient><radialGradient id="${p}-aureole"><stop offset="0" stop-color="#f1d893" stop-opacity=".25"/><stop offset=".75" stop-color="#f1d893" stop-opacity=".05"/><stop offset="1" stop-color="#f1d893" stop-opacity="0"/></radialGradient>`;
svg=svg.replace('</defs>',defs+'</defs>'+(meta.golden?`<ellipse data-golden-halo="true" cx="301" cy="235" rx="215" ry="202" fill="url(#${p}-aureole)"/>`:''));
let ornaments='';if(meta.blossom||meta.budding){const droop=(1-health/100),count=meta.budding?Math.min(10,4+Math.floor(rounds-20)*2):Math.min(12,6+Math.floor((rounds-24)/2));ornaments+=`<g data-reward="${meta.budding?'bud':species}" opacity="${n(.82+.18*health/100)}">`;anchorPoints.slice(0,count).forEach(([x,y],i)=>{const xx=x+(x-300)*(-droop*.035),yy=y+droop*(18+(i%3)*9);ornaments+=meta.budding?bud(xx,yy,i,p,species):species==='fruit'?fruit(xx,yy,i,p,meta.golden):flower(xx,yy,i,p,meta.golden)});ornaments+='</g>'}
ornaments+=root.TreeVisitors.render(meta.visitors,meta.golden);
svg=svg.replace('</svg>',ornaments+'</svg>').replace(/aria-label="[^"]*"/,`aria-label="${species==='fruit'?'果树':'花树'}，${meta.label}，${meta.visitors}位动物访客，水分${health}；原创2.5D概念"`).replace('<svg ','<svg data-journey-phase="'+meta.phase+'" data-golden="'+meta.golden+'" ');
return svg}
root.TreeJourney=Object.freeze({render,info,thresholds});
})(ART);

const MuTreeJourney=ART.TreeJourney;
/* MuTime native Figma builder. Reads/writes only the named new file. */
(async function(){
const EXPECTED='木时 · macOS 极简原型 v0.5',TAG='mutime-native-v05';
const C={bg:'#FAFBF8',title:'#F4F6F1',ink:'#29382C',muted:'#657160',green:'#486F4B',line:'#E1E6DA',soft:'#EDF3E7',gold:'#80612D',goldSoft:'#F7EED7',white:'#FFFFFF'};
const rgb=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});const paint=h=>[{type:'SOLID',color:rgb(h)}];
let page,components,artPage,notes,regular,medium,digit,frames={},links=[],styles={},textStyles={},assets={},report;
try{
if(figma.root.name!==EXPECTED)throw new Error('Wrong file. Expected '+EXPECTED+'; actual document name='+figma.root.name);
// This exact named Drafts file was created by this task. Existing AI scaffolding is kept until successful replacement.
figma.root.setPluginData(TAG,'building');
const allFonts=await figma.listAvailableFontsAsync();
function font(families,styleCandidates){for(const family of families)for(const style of styleCandidates){const found=allFonts.find(f=>f.fontName.family===family&&f.fontName.style===style);if(found)return found.fontName}return {family:'Inter',style:'Regular'}}
regular=font(['PingFang SC','SF Pro Text','Helvetica Neue','Noto Sans SC','Arial'],['Regular','Normal']);medium=font([regular.family,'SF Pro Text','PingFang SC','Helvetica Neue'],['Medium','Semibold','Regular']);digit=font(['Helvetica Neue','SF Pro Display','SF Pro Text',regular.family],['Regular','Normal']);
await Promise.all([regular,medium,digit].map(f=>figma.loadFontAsync(f)));
async function ownedPage(name){let p=figma.root.children.find(x=>x.getPluginData(TAG)===name);if(p){await figma.setCurrentPageAsync(p);p.children.slice().forEach(n=>n.remove())}else if(name==='01 原型'&&figma.currentPage.children.length===0&&!figma.currentPage.getPluginData(TAG)){p=figma.currentPage}else{p=figma.createPage()}p.name=name;p.setPluginData(TAG,name);return p}
page=await ownedPage('01 原型');components=await ownedPage('02 组件与样式');artPage=await ownedPage('03 成长状态');notes=await ownedPage('04 设计说明');
const oldPaint=await figma.getLocalPaintStylesAsync();for(const [name,value]of Object.entries(C)){let s=oldPaint.find(s=>s.name==='MuTime/Color/'+name)||figma.createPaintStyle();s.name='MuTime/Color/'+name;s.paints=paint(value);styles[name]=s.id}
const oldText=await figma.getLocalTextStylesAsync();for(const [name,size,f]of [['Body',14,regular],['Caption',12,regular],['Label',14,medium],['Title',20,medium],['Timer',56,digit]]){let s=oldText.find(s=>s.name==='MuTime/Type/'+name)||figma.createTextStyle();s.name='MuTime/Type/'+name;s.fontName=f;s.fontSize=size;s.lineHeight={unit:'AUTO'};textStyles[name]=s.id}
function rect(parent,name,x,y,w,h,color,r){const n=figma.createRectangle();n.name=name;n.resize(w,h);n.x=x;n.y=y;n.cornerRadius=r||0;n.fills=color?paint(color):[];parent.appendChild(n);return n}
function text(parent,name,value,x,y,size,color,weight,width){const n=figma.createText();n.name=name;n.fontName=weight?medium:regular;n.fontSize=size;n.characters=value;n.fills=paint(color||C.ink);n.textAutoResize=width?'HEIGHT':'WIDTH_AND_HEIGHT';if(width)n.resize(width,Math.max(size+4,n.height));n.x=x;n.y=y;parent.appendChild(n);return n}
function centered(parent,name,value,y,size,color,fontName){const n=text(parent,name,value,0,y,size,color,false);if(fontName)n.fontName=fontName;n.x=(parent.width-n.width)/2;return n}
function frame(parent,name,w,h,bg){const n=figma.createFrame();n.name=name;n.resize(w,h);n.fills=bg?paint(bg):[];n.clipsContent=true;parent.appendChild(n);return n}
const buttonBase={};for(const [key,bg,fg,h]of [['Primary',C.green,C.white,42],['Secondary',null,C.muted,32]]){let c=figma.createComponent();c.name='Button/'+key;c.resize(180,h);c.layoutMode='HORIZONTAL';c.primaryAxisSizingMode='FIXED';c.counterAxisSizingMode='FIXED';c.primaryAxisAlignItems='CENTER';c.counterAxisAlignItems='CENTER';c.cornerRadius=8;c.fills=bg?paint(bg):[];let t=text(c,'Label','开始专注',0,0,14,fg,true);components.appendChild(c);c.x=key==='Primary'?0:220;c.y=0;buttonBase[key]=c}
function button(parent,name,label,x,y,kind){const n=buttonBase[kind||'Primary'].createInstance();n.name=name;const t=n.findOne(x=>x.type==='TEXT'&&x.name==='Label');t.characters=label;n.x=x;n.y=y;parent.appendChild(n);return n}
function centerButton(parent,name,label,y,kind){return button(parent,name,label,(parent.width-180)/2,y,kind)}
function connect(source,target,kind,trigger){links.push({source,target,kind:kind||'NAVIGATE',trigger:trigger||{type:'ON_CLICK'}})}
function icon(parent,name,kind,x,y){const i=frame(parent,name,28,28);i.x=x;i.y=y;const shapes={tree:'M14 3L6 15h5v7h6v-7h5Z',forest:'M8 4L3 14h3v8h4v-8h3ZM20 6l-5 10h3v6h4v-6h3Z',settings:'M5 8h18M5 14h18M5 20h18M10 5v6M19 11v6M12 17v6',back:'M18 7l-7 7 7 7'};const node=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><path d="'+shapes[kind]+'" fill="none" stroke="'+C.muted+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>');node.fills=[];i.appendChild(node);return i}
const artDefs={seed:{species:'flower',rounds:0,health:100},seedFruit:{species:'fruit',rounds:0,health:100},bud:{species:'flower',rounds:23,health:100},bloom:{species:'flower',rounds:24,health:100},fruit:{species:'fruit',rounds:30,health:100},visitors:{species:'flower',rounds:44,health:100},gold:{species:'flower',rounds:48,health:100}};
for(const [key,opts]of Object.entries(artDefs)){const c=figma.createComponent();c.name='Tree/'+key;c.resize(420,364);c.fills=[];const svg=MuTreeJourney.render(opts).replace('<svg ','<svg width="600" height="520" ');const art=figma.createNodeFromSvg(svg);art.name='Editable botanical illustration';art.fills=[];art.rescale(.7);art.x=0;art.y=0;c.appendChild(art);artPage.appendChild(c);const index=Object.keys(artDefs).indexOf(key);c.x=(index%3)*460;c.y=Math.floor(index/3)*425;assets[key]=c}
function placeTree(parent,key,x,y,scale){const n=assets[key].createInstance();n.name='Tree instance / '+key;if(scale)n.rescale(scale);n.x=x;n.y=y;parent.appendChild(n);return n}
function titlebar(f,title,secondary,family){const bar=frame(f,'macOS Titlebar',520,44,C.title);bar.x=0;bar.y=0;['#FF6058','#FFBE2F','#28C840'].forEach((c,i)=>{const d=figma.createEllipse();d.name='Window control';d.resize(11,11);d.x=16+i*19;d.y=17;d.fills=paint(c);bar.appendChild(d)});centered(bar,'App title',title||'木时',14,13,C.ink,medium);if(secondary){const back=icon(bar,'Back','back',80,8);links.push({source:back,target:null,kind:'BACK'});}else{const my=icon(bar,'My tree','tree',384,8),forest=icon(bar,'Forest','forest',424,8),settings=icon(bar,'Settings','settings',464,8);connect(my,'detail:'+(family||'bloom'));connect(forest,'forest:empty');connect(settings,'settings')}}
const families=['bud','bloom','fruit','visitors','gold','seed','seedFruit'];const familyTitles={bud:'花苞',bloom:'清白花',fruit:'暖杏果',visitors:'朋友来访',gold:'黄金树',seed:'小树苗',seedFruit:'果树苗'};
function screen(id,name,w,h){const f=frame(page,name,w||520,h||640,C.bg);f.cornerRadius=13;f.setPluginData('screenId',id);frames[id]=f;return f}
for(const family of families){for(const state of ['ready','focus','paused','done','rest']){const id=state+':'+family,f=screen(id,familyTitles[family]+' / '+({ready:'准备',focus:'专注',paused:'暂停',done:'完成',rest:'休息'}[state]));titlebar(f,'木时',false,family);const artKey=(family==='bud'&&(state==='done'||state==='rest'))?'bloom':family;const targetFamily=family==='bud'?'bloom':family;placeTree(f,artKey,50,73);centered(f,'Tree state',familyTitles[artKey],70,12,C.muted);if(state==='done'){centered(f,'Success title',family==='bud'?'这一轮，开花了。':'这一轮，专注完成。',435,20,C.ink,medium);centered(f,'Success subtitle','已浇水，成长会留下。',468,13,C.muted);const rest=centerButton(f,'Rest','休息 5 分钟',516);connect(rest,'rest:'+family);const later=centerButton(f,'Later','稍后休息',564,'Secondary');connect(later,'ready:'+targetFamily)}else{centered(f,'Timer',state==='rest'?'05:00':'25:00',433,56,C.ink,digit);if(state==='ready'){const goal=frame(f,'Optional intention',360,32);goal.x=80;goal.y=498;centered(goal,'Intention placeholder','这一轮，想做什么？（可选）',7,13,C.muted);const start=centerButton(f,'Start','开始专注',548);connect(start,'focus:'+family)}if(state==='focus'){const pause=centerButton(f,'Pause','暂停',526);connect(pause,'paused:'+family);const end=centerButton(f,'End','结束本轮',577,'Secondary');connect(end,'confirm:'+family);connect(f,'done:'+family,'NAVIGATE',{type:'AFTER_TIMEOUT',timeout:8000})}if(state==='paused'){centered(f,'Paused label','已暂停',494,12,C.muted);const resume=centerButton(f,'Resume','继续专注',532);connect(resume,'focus:'+family);const end=centerButton(f,'End','结束本轮',581,'Secondary');connect(end,'confirm:'+family)}if(state==='rest'){centered(f,'Rest guidance','让眼睛离开屏幕一会儿。',503,13,C.muted);const skip=centerButton(f,'Skip','跳过休息',550,'Secondary');connect(skip,'ready:'+targetFamily);connect(f,'ready:'+targetFamily,'NAVIGATE',{type:'AFTER_TIMEOUT',timeout:5000})}}}
const windowDialog=screen('confirm:'+family,'结束确认 / '+familyTitles[family],520,640);titlebar(windowDialog,'木时',false,family);placeTree(windowDialog,family,50,73);centered(windowDialog,'Timer','25:00',433,56,C.ink,digit);const scrim=rect(windowDialog,'Dimmed background',0,44,520,596,C.ink);scrim.opacity=.13;const dialog=frame(windowDialog,'Confirmation sheet',340,204,C.white);dialog.x=90;dialog.y=218;dialog.cornerRadius=12;text(dialog,'Title','结束当前一轮？',24,25,18,C.ink,true);text(dialog,'Body','本轮不计成长。\n已经获得的成长会保留。',24,59,13,C.muted,false,292);const cancel=button(dialog,'Cancel','取消',14,137,'Secondary');cancel.resize(150,36);links.push({source:cancel,target:null,kind:'BACK'});const confirm=button(dialog,'Confirm','结束本轮',175,137);confirm.resize(150,36);connect(confirm,'ready:'+family)}
const plant=screen('plant','种下一棵树');titlebar(plant,'种新树',true);centered(plant,'Plant title','想养一棵什么树？',91,23,C.ink,medium);const chooseFlower=frame(plant,'Flower choice',208,260,C.white);chooseFlower.x=36;chooseFlower.y=150;chooseFlower.cornerRadius=10;placeTree(chooseFlower,'bloom',-5,12,.52);centered(chooseFlower,'Name','清白花树',214,15,C.ink,medium);connect(chooseFlower,'ready:seed');const chooseFruit=frame(plant,'Fruit choice',208,260,C.white);chooseFruit.x=276;chooseFruit.y=150;chooseFruit.cornerRadius=10;placeTree(chooseFruit,'fruit',-5,12,.52);centered(chooseFruit,'Name','暖杏果树',214,15,C.ink,medium);connect(chooseFruit,'ready:seedFruit');centered(plant,'Plant hint','种下后树种固定，收藏的树不会改变。',449,13,C.muted);const plantCTA=centerButton(plant,'Plant','种下清白花树',532);connect(plantCTA,'ready:seed');
for(const kind of families){const spec=artDefs[kind],meta=MuTreeJourney.info(spec.rounds,spec.species);const f=screen('detail:'+kind,'我的树 / '+familyTitles[kind]);titlebar(f,'我的树',true);placeTree(f,kind,50,70);centered(f,'Species','青野 · '+(kind==='gold'?'黄金形态':spec.species==='fruit'?'暖杏果树':'清白花树'),86,16,C.ink,medium);text(f,'Growth label',meta.next===null?'黄金时刻已达成':'下一站：'+MuTreeJourney.info(meta.next,spec.species).label,32,439,14,C.ink,true);rect(f,'Progress track',32,476,456,3,C.line,1);rect(f,'Progress value',32,476,meta.next===null?456:456*spec.rounds/meta.next,3,kind==='gold'?C.gold:C.green,1);text(f,'Progress note',kind==='gold'?'可以长期保留，继续专注。':'成长可跨日累计，不需要连续签到。',32,495,12,C.muted);const archive=centerButton(f,'Archive','收藏到林地',544);if(meta.stage>=4)connect(archive,'forest:filled');else{archive.opacity=.45;archive.findOne(n=>n.type==='TEXT').characters='成树后可收藏'};const newTree=centerButton(f,'New tree','种一棵新树',588,'Secondary');connect(newTree,'plant')}
for(const filled of [false,true]){const f=screen(filled?'forest:filled':'forest:empty',filled?'林地 / 收藏示例':'林地 / 空态');titlebar(f,'林地',true);text(f,'Heading','留下投入的样子。',32,77,22,C.ink,true);if(!filled){placeTree(f,'seed',50,113);centered(f,'Empty heading','第一棵树，会留在这里。',447,17,C.ink,medium);centered(f,'Empty copy','成树后就能收藏，不必等到黄金。',479,13,C.muted);const back=centerButton(f,'Return','回到当前树',549);links.push({source:back,target:null,kind:'BACK'})}else{const items=[['bloom','第一棵 · 清白花'],['gold','第二棵 · 黄金树']];for(let i=0;i<items.length;i++){const card=frame(f,'Archived tree '+i,214,267,i?C.goldSoft:C.soft);card.x=32+i*242;card.y=135;card.cornerRadius=10;placeTree(card,items[i][0],-2,0,.52);centered(card,'Name',items[i][1],212,14,C.ink,medium);centered(card,'Archive note','只读收藏 · 设计示例',240,11,C.muted);connect(card,'archived:'+items[i][0])}const more=centerButton(f,'New tree','种一棵新树',531);connect(more,'plant')}}
for(const kind of ['bloom','gold']){const f=screen('archived:'+kind,'只读收藏 / '+familyTitles[kind]);titlebar(f,'收藏的树',true);placeTree(f,kind,50,73);centered(f,'Read only label','只读收藏 · 设计示例',449,15,C.ink,medium);centered(f,'Archive explanation','专注留下的模样，收藏后不再改变。',480,13,C.muted);const back=centerButton(f,'Back to forest','返回林地',550);links.push({source:back,target:null,kind:'BACK'})}
const settings=screen('settings','设置');titlebar(settings,'设置',true);text(settings,'Settings heading','按自己的节奏来。',32,82,22,C.ink,true);const rows=[['专注时长','25 分钟'],['短休息','5 分钟'],['长休息','15 分钟'],['结束提醒','开启'],['静音','关闭'],['减少动效','跟随系统']];rows.forEach((r,i)=>{const y=144+i*57;text(settings,'Label',r[0],32,y+10,14,C.ink);text(settings,'Value',r[1],365,y+10,13,C.muted);rect(settings,'Separator',32,y+48,456,1,C.line)});centered(settings,'Settings note','休息结束后，下一轮由你开始。',539,12,C.muted);const done=centerButton(settings,'Done','完成',574);links.push({source:done,target:null,kind:'BACK'});
const menu=screen('menubar','菜单栏 / 专注面板',320,338);menu.cornerRadius=12;centered(menu,'Title','木时',18,13,C.ink,medium);placeTree(menu,'bloom',44.5,36,.55);centered(menu,'Timer','25:00',246,32,C.ink,digit);const pause=button(menu,'Pause','暂停',16,292,'Secondary');pause.resize(128,32);connect(pause,'paused:bloom');const open=button(menu,'Open','打开木时',176,292,'Secondary');open.resize(128,32);connect(open,'focus:bloom');
const notice=frame(notes,'设计说明与原型约定',960,1100,C.bg);text(notice,'Title','木时 · macOS 极简原型',40,40,30,C.ink,true);text(notice,'Subtitle','一棵树，一个倒计时，一个主操作。',40,94,18,C.muted);text(notice,'Notes','主窗口 520×640；菜单栏 320×338。\n原生 Frame / Text / Component / Instance / Auto layout。\n树插画为原创可编辑 2.5D 矢量，不是真正三维模型。\n\n原型从花苞状态展示完整一轮：开始→专注→暂停/继续→完成开花→休息→保留花形的准备。\n工作25分钟压缩为8秒，休息5分钟压缩为5秒，仅用于Figma交互演示。\nFigma示例状态不是真实用户记录，重复运行不会创建真实专注日志。\n\n花树、果树、访客、黄金为不同可运行场景；不离线衰减、不永久枯死，不喂食、不签到。\n默认不自动开启下一轮；确认结束不扣历史成长。\n成树就允许收藏，黄金不是必须完成的考试。\n\n设置数值为静态控件示例，支持返回主界面。\n林地中的树明确为设计示例；归档展示为只读，不冒充真实记录。\n\n颜色：#FAFBF8 / #29382C / #657160 / #486F4B / #E1E6DA。\n8px 间距基准，内容边距32px，按钮圆角8px。\n不使用网页侧栏、全阶段列表、水分滑块、演示按钮或营销文案。',40,145,16,C.ink,false,880);
const screenList=Object.entries(frames);for(let i=0;i<screenList.length;i++){const [id,f]=screenList[i];if(id==='menubar'){f.x=3300;f.y=4700;continue}if(id.startsWith('confirm:')){const fi=families.indexOf(id.split(':')[1]);f.x=3300;f.y=fi*760;continue}const ni=screenList.filter(([key])=>!key.startsWith('confirm:')&&key!=='menubar').findIndex(([key])=>key===id);f.x=(ni%5)*600;f.y=Math.floor(ni/5)*760}
const uniqueIds=new Set(Object.values(frames).map(f=>f.id));let applied=0;for(const l of links){let action;if(l.kind==='CLOSE'||l.kind==='BACK')action={type:l.kind};else{const target=frames[l.target];if(!target)throw new Error('Missing destination '+l.target);action={type:'NODE',destinationId:target.id,navigation:l.kind,transition:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:.18},preserveScrollPosition:false};if(l.target.startsWith('confirm:'))action.navigation='NAVIGATE'}await l.source.setReactionsAsync([{trigger:l.trigger||{type:'ON_CLICK'},actions:[action]}]);applied++}
page.flowStartingPoints=[{nodeId:frames['ready:bud'].id,name:'01 一轮专注与开花'},{nodeId:frames['ready:fruit'].id,name:'02 果树专注'},{nodeId:frames['ready:visitors'].id,name:'03 动物来访'},{nodeId:frames['ready:gold'].id,name:'04 黄金树与收藏'},{nodeId:frames['menubar'].id,name:'05 菜单栏入口'},{nodeId:frames['plant'].id,name:'06 种一棵新树'}];
await figma.setCurrentPageAsync(page);for(const p of figma.root.children.slice()){if(!p.getPluginData(TAG))p.remove()}figma.currentPage.selection=[frames['ready:bud']];figma.viewport.scrollAndZoomIntoView([frames['ready:bud']]);
report={status:'complete',fileName:figma.root.name,screenCount:screenList.length,connectionCount:applied,flowCount:page.flowStartingPoints.length,artComponentCount:Object.keys(assets).length,pages:[page.name,components.name,artPage.name,notes.name],fonts:{regular,medium,digit},screens:screenList.map(([key,f])=>({key,id:f.id,name:f.name,width:f.width,height:f.height})),flows:page.flowStartingPoints};figma.root.setPluginData(TAG,'complete');figma.root.setPluginData('MuTimeReport',JSON.stringify(report));
figma.showUI('<style>body{font:12px -apple-system;padding:16px;color:#29382c}textarea{width:100%;height:260px;font:11px monospace}h2{font-size:17px}</style><h2>MuTime 原生原型已创建</h2><p>画板 '+report.screenCount+' · 连接 '+report.connectionCount+' · Flow '+report.flowCount+'</p><textarea readonly>'+JSON.stringify(report,null,2)+'</textarea>',{width:460,height:390});figma.notify('MuTime: native frames and prototype connections verified.');
}catch(error){const r={status:'error',message:String(error&&error.message||error),completedScreens:Object.keys(frames).length};figma.showUI('<style>body{font:13px -apple-system;padding:18px}pre{white-space:pre-wrap}</style><h2>Build blocked — not complete</h2><pre>'+JSON.stringify(r,null,2)+'</pre>',{width:460,height:300});figma.notify(r.message,{error:true})}
})();
