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
for(let i=0;i<original.length;i++)svg=svg.replaceAll(original[i],gold[i]);return svg}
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
})(typeof window!=='undefined'?window:globalThis);
