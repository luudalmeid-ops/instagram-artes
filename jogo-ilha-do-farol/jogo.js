'use strict';
{
const $=i=>document.getElementById(i), T=16, W=54, H=42, KEY='ilha-do-farol-1';
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hash=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);
  return(hash(a,b,s)*(1-f)+hash(a+1,b,s)*f)*(1-g)+(hash(a,b+1,s)*(1-f)+hash(a+1,b+1,s)*f)*g};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const tom=(h,k)=>'#'+rgb(h).map(v=>clamp(Math.round(k>0?v+(255-v)*k:v*(1+k)),0,255).toString(16).padStart(2,'0')).join('');

/* ---------- sprites: tudo desenhado aqui, pixel a pixel ---------- */
function spr(w,h,fn,out='#2b2540'){
  const c=cv(w,h),x=c.getContext('2d');
  fn((col,a,b,ww=1,hh=1)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh)},x);
  if(out){const d=x.getImageData(0,0,w,h).data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&d[(b*w+a)*4+3]>0;x.fillStyle=out;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1)}
  return c}
function bola(r,cx,cy,raio,cores,s=1){
  for(let y=-raio;y<=raio;y++)for(let x=-raio;x<=raio;x++){const d=Math.hypot(x,y)/raio;if(d>1.02)continue;
    const l=(-x*.5-y*.85)/raio+(hash(x+cx,y+cy,s)-.5)*.75;r(cores[l>.55?3:l>.05?2:l>-.5?1:0],Math.round(cx+x),Math.round(cy+y))}}

function gente(o,dir,fr){return spr(28,38,q=>{ // moradores: mesma proporção da protagonista
  const r=(c,x,y,w=1,h=1)=>q(c,x+3,y+4,w,h),h=o.cabelo,hd=tom(h,-.3),hl=tom(h,.22),p=o.pele,pd=tom(p,-.18),b=o.roupa,bd=tom(b,-.22),bl=tom(b,.2),s=o.saia,sd=tom(s,-.25),sp='#5a2f2a';
  const a=fr===1?2:0,c=fr===2?2:0,cach=o.estilo==='cacheado',longo=o.estilo==='longo';
  if(dir===2){
    if(cach){r(hd,2,4,8,16);r(h,1,7,6,10)}if(longo)r(hd,3,5,7,17);
    r(sd,8-a,26,4,4);r(sp,8-a,29,5,2);r(s,10+a-c,26,4,4);r(sp,10+a-c,29,5,2);
    r(b,7,17,8,7);r(bd,7,17,2,7);r(s,7,23,8,4);r(sd,7,26,8,1);if(o.avental)r('#fff3dc',11,18,4,8);
    r(bd,9+a-c,18,3,4);r(p,9+a-c,21,3,3);
    r(p,7,7,10,9);r(p,17,11,1,2);r(pd,8,15,8,1);r('#fff',13,10,1,3);r('#2b2030',14,10,2,3);r(hd,13,8,3,1);r('#ee8f7d',12,13,2,1);r('#a8493f',15,14,2,1);r(pd,8,11,2,2);
    r(h,5,2,11,5);r(h,4,4,5,11);r(h,14,4,3,4);r(hl,8,3,6,1);r(hl,7,4,2,1);r(p,9,10,2,3);r(pd,10,11);if(cach){r(hl,3,8,2,1);r(hl,2,12,2,1);r(hd,4,14,3,4)}
    if(o.barba){r(o.barba,10,13,7,4);r(tom(o.barba,-.15),11,16,5,1);r('#a8493f',15,14,2,1)}
  }else{
    const co=dir===1;
    if(!co){if(cach){r(hd,1,5,20,14);r(h,0,8,22,7)}if(longo)r(hd,2,5,18,17)}
    r(s,7,26,4,4-a);r(sp,7,29-a,4,2);r(sd,11,26,1,2);r(s,12,26,4,4-c);r(sp,12,29-c,4,2);
    r(b,6,17,11,7);r(bl,7,17,4,1);r(bd,15,18,2,6);r(s,6,23,11,4);r(sd,6,26,11,1);
    r(b,4,18,2,4);r(bd,17,18,2,4);r(p,4,22,2,3);r(pd,17,22,2,3);
    if(co){r(h,4,3,15,13);r(h,6,2,11,1);r(hd,5,14,13,2);if(cach){r(h,1,6,21,11);r(hd,3,16,17,2)}if(longo){r(h,4,8,15,14);r(hd,5,20,13,2)}r(hl,7,4,6,1);r(hl,6,6,2,2);r(hd,11,8,1,5)}
    else{if(o.avental){r('#fff3dc',8,18,7,8);r('#dccdbb',8,22,7,1)}
      r(pd,9,16,5,2);r(p,5,7,13,8);r(p,6,15,11,1);r(p,4,10,1,3);r(pd,18,10,1,3);
      r('#fff',7,10,1,3);r('#2b2030',8,10,2,3);r('#2b2030',13,10,2,3);r('#fff',15,10,1,3);r(hd,7,8,3,1);r(hd,13,8,3,1);
      r('#ee9080',6,13,2,1);r('#ee9080',15,13,2,1);r(pd,11,12,1,1);r('#a8493f',10,14,3,1);
      r(h,6,1,11,2);r(h,4,3,15,4);r(h,4,5,2,longo?15:5);r(h,17,5,2,longo?15:5);r(p,9,6,3,1);r(p,8,7,7,1);r(hl,7,2,6,1);r(hl,6,4,3,1);
      if(cach){r(h,1,6,4,11);r(h,18,6,4,11);r(hl,2,8,1,2);r(hl,19,9,1,2);r(hd,2,14,2,2);r(hd,19,14,2,2)}
      if(o.barba){r(o.barba,4,12,2,3);r(o.barba,17,12,2,3);r(o.barba,5,14,13,3);r(tom(o.barba,-.12),7,17,9,2);r('#a8493f',10,14,3,1)}}
  }
  if(o.chapeu){r(o.chapeu,1,4,20,2);r(o.chapeu,5,-1,12,5);r(tom(o.chapeu,.35),6,-1,6,1);r(tom(o.chapeu,-.35),5,3,12,1)}
},'#2e1a1f')}
const folha=o=>({o,q:[0,1,2].map(d=>[0,1,2].map(f=>gente(o,d,f)))});
const PAR=folha(CONFIG.par);
// protagonista: sprites/ela.png. Células de 36x38; linhas: baixo, cima, direita, esquerda, poses
const ELA={q:[]},POSE={},folhaEla=new Image();
function fatiaEla(){const f=(i,j)=>{const c=cv(36,38);c.getContext('2d').drawImage(folhaEla,-i*36,-j*38);return c};
  ELA.q=[0,1,2,3].map(j=>[0,1,2,3,4].map(i=>f(i,j)));['pulo','feliz','triste','aceno','cansada','danca','dorme'].forEach((k,n)=>POSE[k]=f(n%5,4+(n/5|0)))}
let pose=null,parada=0;const fazPose=(k,s=1.4)=>{pose={k,ate:performance.now()+s*1000}};
const gatoS=[0,1].map(f=>spr(26,20,q=>{const c=CONFIG.gato.cor,d=tom(c,-.25),l=tom(c,.45);
  q(d,2,4+f,2,7);q(c,3,3+f,2,2);q(c,3,10,4,2);q(c,5,9,12,6);q(d,8,9,1,3);q(d,11,9,1,3);q(l,7,14,8,1);
  q(c,6,15,2,3-f);q(d,9,15,2,2+f);q(d,13,15,2,2+f);q(c,15,15,2,3-f);
  q(c,14,5,10,8);q(c,14,3,3,2);q(c,14,2,1,1);q(c,21,3,3,2);q(c,23,2,1,1);q('#f0a0a0',15,4);q('#f0a0a0',22,4);q(d,18,5,2,2);
  q('#2b2030',16,8,2,2);q('#2b2030',21,8,2,2);q('#fff',16,8);q('#fff',21,8);q(l,17,10,5,2);q('#e06a70',19,10);q('#2b2030',19,11)}));
const PAL=[ // primavera, verão, outono, inverno: grama (3 tons) e copa (4 tons)
 {g:['#6cab58','#7bbb60','#8ac86a'],c:['#2f6b52','#3f8a57','#5cab5c','#93cf6d'],n:'Primavera',fl:['#ffd9e4','#fff3dc','#ffc857']},
 {g:['#58a05a','#69b25d','#79c063'],c:['#1f6350','#2f8054','#46a058','#7cc765'],n:'Verão',fl:['#f0644b','#fff3dc','#ffc857']},
 {g:['#a6a04f','#b8ac57','#c9b862'],c:['#8a3f3c','#bb5a3c','#dd8543','#f6b85a'],n:'Outono',fl:['#dd8543','#f6e0a8','#bb5a3c']},
 {g:['#93b8a4','#a9c9b4','#c2dcc9'],c:['#3f6b6d','#5c8d88','#8fb9ab','#e4f2ea'],n:'Inverno',fl:['#ffffff','#e4f2ea','#b8d8e8']}];
const arvore=(c,s)=>spr(50,60,q=>{q('#5a3b3a',21,38,8,20);q('#7d5344',22,38,4,20);q('#5a3b3a',18,55,14,3);
  bola(q,15,29,12,c,s);bola(q,35,29,12,c,s+1);bola(q,25,34,12,c,s+2);bola(q,25,17,15,c,s+3)});
const coqueiro=spr(54,62,q=>{for(let i=0;i<40;i++){const x=25+Math.round(Math.sin(i/22)*5);q(i%5?'#a9784f':'#7d5344',x,20+i,5,1);q('#c99a68',x+1,20+i,1,1)}
  for(const[a,l]of[[-2.9,22],[-2.3,17],[-1.2,16],[-.3,22],[.35,20],[2.7,20]])for(let i=0;i<l;i++){const x=27+Math.cos(a)*i,y=18+Math.sin(a)*i*.8+i*i*.028,w=Math.max(1,5-i/5);
    q(i%3?'#2f8054':'#46a058',Math.round(x),Math.round(y),3,Math.round(w));q('#7cc765',Math.round(x),Math.round(y),2,1)}
  q('#7d4a38',24,20,4,4);q('#7d4a38',30,21,4,4)});
const IPE=['#a83d72','#d1588d','#ee86ac','#ffc4d4'],IPEA=['#c07a2a','#e8a531','#ffc857','#ffe694'];
const ipeRosa=arvore(IPE,9),ipeAmarelo=arvore(IPEA,5);
const pedra=spr(20,16,q=>bola((c,x,y)=>y<14&&q(c,x,y),10,10,7,['#59637a','#78849a','#98a5b5','#c0cbd2'],3));
const arbusto=PAL.map(p=>spr(20,18,q=>{bola(q,7,11,5,p.c,2);bola(q,12,10,6,p.c,4);q(p.fl[0],6,9,2,2);q(p.fl[0],13,7,2,2);q(p.fl[2],10,12,2,2)}));

function telhado(q,x,y,w,h,inc,cores){for(let j=0;j<h;j++){const d=Math.round((h-j)*inc);for(let i=x+d;i<x+w-d;i++){const k=(i+(j/5|0)*2)%4;q(j%5===4?cores[0]:k===0?cores[1]:k===1?cores[3]:cores[2],i,y+j)}}}
const TELHA=['#93382f','#b34a37','#d3654a','#ec8a62'];
const casa=spr(96,86,q=>{ // casinha caiçara: cal branca, esquadria azul, telha de barro
  q('#8b5a4a',70,4,8,14);q('#b57a5e',71,4,3,14);
  q('#f7eddc',10,38,76,44);q('#dccdbb',10,38,76,4);q('#dccdbb',80,38,6,44);q('#2f6f9f',10,75,76,7);q('#3f8abb',10,75,70,2);
  telhado(q,3,10,90,30,.35,TELHA);q('#7a2f2c',3,40,90,2);
  q('#24557c',40,50,17,32);q('#3f8abb',42,52,13,30);q('#5fa9d1',42,52,6,30);q('#24557c',48,52,1,30);q('#ffc857',52,66,2,2);
  for(const x of[17,63]){q('#24557c',x,49,17,17);q('#ffe39a',x+2,51,13,13);q('#fff6cf',x+2,51,6,6);q('#24557c',x+8,51,1,13);q('#24557c',x+2,57,13,1);q('#8a4b36',x-1,66,19,4);q('#f0644b',x+1,64,3,2);q('#46a058',x+5,63,3,3);q('#ffc4d4',x+9,64,3,2);q('#46a058',x+13,63,3,3)}
  q('#cbbba8',37,82,23,3)});
const venda=spr(96,84,q=>{
  q('#f4c05d',8,30,80,50);q('#dba046',82,30,6,50);q('#b9713b',8,74,80,6);
  telhado(q,2,6,92,24,.3,['#2a5a5c','#377577','#4c9490','#74b8ab']);q('#234c50',2,30,92,2);
  for(let i=0;i<10;i++){const c=i%2?'#fff3dc':'#f0644b';q(c,8+i*8,33,8,9);q(tom(c,-.12),8+i*8,40,8,2);q(c,9+i*8,42,6,2)}
  q('#8a4b36',39,49,18,31);q('#b5663f',41,51,14,29);q('#ffe39a',43,53,10,10);q('#8a4b36',47,53,1,10);
  for(const x of[14,63]){q('#8a4b36',x,50,20,17);q('#5a3b3a',x+2,52,16,8);['#f0644b','#ffc857','#93cf6d','#f0644b','#ffc857'].forEach((c,i)=>q(c,x+3+i*3,56,2,4));q('#c98a55',x+2,60,16,5)}});
const farolS=spr(64,168,q=>{ // farol listrado; as janelinhas acendem em tempo real
  for(let y=34;y<160;y++){const m=9+(y-34)*.092,f=((y-34)/18|0)%2;for(let x=-Math.floor(m);x<=m;x++){const l=x/m;
    q(f?(l<-.55?'#ff8d74':l<.35?'#f0644b':l<.7?'#c9473c':'#9c3338'):(l<-.55?'#ffffff':l<.35?'#fbf1e2':l<.7?'#dccfc8':'#b3a5b0'),32+x,y)}}
  q('#4a4560',17,30,31,5);q('#6d6785',17,30,31,1);for(let i=18;i<48;i+=4)q('#4a4560',i,24,1,6);q('#4a4560',17,23,31,1);
  q('#9fd6da',25,15,15,15);q('#d5f3ee',26,15,4,15);q('#4a4560',32,15,1,15);
  for(let j=0;j<10;j++)q(j%3?'#c9473c':'#f0644b',23+Math.max(0,8-j),5+j,19-2*Math.max(0,8-j),1);q('#4a4560',32,1,1,6);
  q('#5a3b3a',26,142,13,18);q('#8a5a44',28,144,9,16);q('#ffc857',34,152,2,2);q('#8f8896',9,158,46,6);q('#b5adb5',9,158,46,2)});
const JANELAS=[[32,132],[26,122],[37,112],[28,101],[36,90],[29,79],[35,67],[31,53]];
const caixaCor=spr(16,24,q=>{q('#7d5344',7,12,3,11);q('#2d7f93',2,4,12,9);q('#4fa5b4',2,4,12,2);q('#1d5668',4,8,6,2);q('#f0644b',13,2,2,5)});
const caixote=spr(22,20,q=>{q('#8a5a44',2,7,18,12);q('#b57a4e',2,7,18,3);q('#6a4338',2,13,18,1);bola(q,7,6,3,IPEA,1);bola(q,13,6,3,['#93382f','#d3654a','#f0644b','#ffb0a0'],1)});
const conchaS=spr(12,11,q=>{q('#ffc4d4',2,3,8,4);q('#ffe6ea',3,2,6,1);q('#ee86ac',4,3,1,5);q('#ee86ac',7,3,1,5);q('#ffc4d4',4,7,4,2)});

/* ---------- itens ---------- */
const PLANTAS={morango:{n:'Morango',d:2,custo:8,v:20},girassol:{n:'Girassol',d:3,custo:12,v:34},milho:{n:'Milho',d:3,custo:15,v:42},abobora:{n:'Abóbora',d:4,custo:22,v:70}};
const ITENS={concha:{n:'Concha',v:8},sardinha:{n:'Sardinha',v:14},tainha:{n:'Tainha',v:26},robalo:{n:'Robalo',v:40},peixelua:{n:'Peixe-lua',v:90}};
for(const k in PLANTAS)ITENS[k]={n:PLANTAS[k].n,v:PLANTAS[k].v,come:18};
const PEIXES=['sardinha','tainha','robalo','peixelua'];
function planta(k,e){return spr(20,28,q=>{const v='#3f8a57',l='#7cc765';
  if(e===0){q('#f6e0a8',8,23,2,2);q('#f6e0a8',12,24,2,1);return}
  if(e===1){q(v,9,21,2,5);q(l,7,20,2,2);q(l,11,19,2,2);return}
  if(k==='morango'){bola(q,10,20,5,['#1f6350',v,'#5cab5c',l],1);if(e===3){for(const[a,b]of[[5,20],[12,19],[9,23]]){q('#f0443c',a,b,3,3);q('#ffb0a0',a,b)}}else q('#fff',8,18,2,2)}
  if(k==='abobora'){q(v,4,19,12,3);q(l,5,18,4,2);q(l,12,17,4,3);if(e===3){bola(q,10,20,6,['#b0522b','#dd7a35','#f59b45','#ffc87a'],1);q('#b0522b',8,17,1,7);q('#b0522b',12,17,1,7);q(v,9,12,2,3)}else q('#ffc857',9,17,3,2)}
  if(k==='milho'){const t=e===3?4:11;q(v,9,t,2,26-t);for(let i=0;i<3;i++){q(l,5,t+5+i*5,4,2);q(v,11,t+3+i*5,4,2);q(l,4,t+6+i*5,1,2)}if(e===3){q('#ffc857',11,11,3,7);q('#ffe694',11,11,1,7);q('#e8a531',8,2,4,3)}}
  if(k==='girassol'){const t=e===3?7:14;q(v,9,t,2,26-t);q(l,5,18,4,2);q(l,11,16,4,2);if(e===3){bola(q,10,7,6,IPEA,1);bola(q,10,7,3,['#4b2c2a','#5a3226','#7d4a38','#7d4a38'],1)}else q('#93cf6d',8,12,4,4)}
})}
const PS={};for(const k in PLANTAS)PS[k]=[0,1,2,3].map(e=>planta(k,e));
const corP={sardinha:'#8fb4c9',tainha:'#7e8fb0',robalo:'#9db57a',peixelua:'#cbb3ee'};
const icones={concha:conchaS,moeda:spr(12,12,q=>{bola(q,5.5,5.5,4,IPEA,1);q('#c07a2a',5,4,2,4)}),
 carta:spr(16,14,q=>{q('#fffaf0',2,2,12,9);q('#d9bf94',2,2,1,1);for(let i=0;i<6;i++){q('#d9bf94',2+i,2+i*.8|0);q('#d9bf94',13-i,2+i*.8|0)}q('#f0644b',7,6,2,3)}),
 enxada:spr(18,18,q=>{for(let i=0;i<11;i++)q('#b57a4e',3+i,14-i,2,2);q('#98a5b5',9,2,7,3);q('#c0cbd2',9,2,7,1);q('#78849a',9,5,2,3)}),
 regador:spr(18,18,q=>{q('#2d7f93',5,7,8,8);q('#4fa5b4',5,7,3,8);q('#2d7f93',13,9,2,2);q('#2d7f93',14,6,2,4);q('#8fd0c8',13,5,4,1);q('#1d5668',3,8,1,5);q('#1d5668',4,7,1,1);q('#1d5668',4,13,1,1);q('#1d5668',7,4,5,1)}),
 vara:spr(18,18,q=>{for(let i=0;i<13;i++)q(i<4?'#7d4a38':'#d9a05b',2+i,15-i,i<4?2:1,i<4?2:1);q('#fff',15,4,1,8);q('#f0644b',14,12,3,3)}),
 bolsa:spr(18,18,q=>{q('#b5663f',3,7,12,8);q('#d98a55',3,7,12,2);q('#8a4b36',6,3,6,1);q('#8a4b36',5,4,1,3);q('#8a4b36',12,4,1,3);q('#ffc857',8,9,2,3)})};
Object.assign(icones,{caneca:spr(18,18,q=>{q('#f0644b',4,7,8,8);q('#ff8d74',4,7,2,8);q('#6a3b2a',5,7,6,1);q('#f0644b',12,9,3,1);q('#f0644b',14,9,1,4);q('#f0644b',12,12,3,1);q('#dccfc8',6,2,1,3);q('#dccfc8',9,3,1,2)}),
 nota:spr(18,18,q=>{q('#b06ad0',6,3,2,10);q('#b06ad0',13,2,2,9);q('#b06ad0',6,2,9,3);q('#8a48aa',3,11,5,4);q('#8a48aa',10,9,5,4)}),
 sol:spr(18,18,q=>{bola(q,9,8,5,IPEA,1);q('#2f93a6',2,11,14,4);q('#ffe694',5,12,8,1);q('#ffe694',7,14,4,1)}),
 vaga:spr(18,18,q=>{q('#8fd0c8',4,5,10,11);q('#c9f0e6',4,5,3,11);q('#8a5a44',5,2,8,3);q('#fdf6a8',7,8,2,2);q('#fdf6a8',11,11,2,2);q('#fdf6a8',6,13,2,1)}),
 coracao:spr(18,18,q=>{q('#f0647b',3,5,5,4);q('#f0647b',10,5,5,4);q('#f0647b',4,4,3,1);q('#f0647b',11,4,3,1);for(let i=0;i<6;i++)q('#f0647b',3+i,8+i,12-2*i,1);q('#ffc4d4',4,5,2,2)}),
 gato:gatoS[0]});
for(const k of PEIXES)icones[k]=spr(18,14,q=>{const c=corP[k];q(c,4,4,9,6);q(c,3,5,11,4);q(tom(c,.4),4,8,8,2);q(tom(c,-.2),14,3,2,3);q(tom(c,-.2),14,8,2,3);q('#2b2540',5,6)});
for(const k in PLANTAS){icones[k]=spr(18,18,q=>{
  if(k==='morango'){bola(q,9,9,5,['#a5262e','#d83a3c','#f0443c','#ff8d74'],1);q('#46a058',6,3,6,2);q('#ffe694',7,8);q('#ffe694',11,10)}
  if(k==='abobora'){bola(q,9,10,6,['#b0522b','#dd7a35','#f59b45','#ffc87a'],1);q('#46a058',8,2,2,3)}
  if(k==='milho'){q('#ffc857',7,3,5,11);q('#ffe694',7,3,2,11);q('#46a058',5,9,3,6);q('#46a058',11,9,3,6)}
  if(k==='girassol'){bola(q,9,9,7,IPEA,1);bola(q,9,9,3,['#4b2c2a','#5a3226','#7d4a38','#7d4a38'],1)}});
 icones['s_'+k]=(()=>{const c=spr(18,18,q=>{q('#f6e0a8',3,2,12,14);q('#d9bf94',3,2,12,2)});c.getContext('2d').drawImage(icones[k],3,5,12,11);return c})()}
const URLS={};const ic=k=>URLS[k]||=icones[k].toDataURL();

/* ---------- mapa ---------- */
const CAM=[[[12,15.5],[12,18.5]],[[12,16.4],[30,17.4]],[[30,16],[30,21]],[[31,19],[39,16]],[[39,16],[43,15]],[[29.5,21],[27.5,28]],[[27.5,28],[27.5,35]],[[20,17],[22,11]]];
const PRACA=[30.5,20.5,4],CAMPO=[7,19,17,25];
const altura=(x,y)=>Math.max(1-Math.hypot((x-26)/23.5,(y-20)/15.5)+(noise(x*.35,y*.35,3)-.5)*.13,(1-Math.hypot(x-43,y-13)/7.5)*.36+(noise(x*.6,y*.6,5)-.5)*.05);
const dseg=(x,y,[[a,b],[c,d]])=>{const u=c-a,v=d-b,t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);return Math.hypot(x-a-u*t,y-b-v*t)};
const dcam=(x,y)=>Math.min(...CAM.map(s=>dseg(x,y,s)));
const tipo=[],solido=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=altura(x+.5,y+.5);tipo.push(h<.005?0:h<.11?1:2);solido.push(h<.005)}
const I=(x,y)=>y*W+x,dentro=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const PIER={x0:27,x1:28,y0:33,y1:39};for(let y=PIER.y0;y<=PIER.y1;y++)for(let x=PIER.x0;x<=PIER.x1;x++){tipo[I(x,y)]=5;solido[I(x,y)]=false}
const bloco=(a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)solido[I(x,y)]=true};
bloco(10,12,14,14);bloco(28,13,32,15);bloco(42,12,44,13);
const cercas=[];for(let x=6;x<=18;x++){if(x<11||x>13)cercas.push([x,18]);cercas.push([x,26])}for(let y=19;y<26;y++)cercas.push([6,y],[18,y]);
for(const[x,y]of cercas)solido[I(x,y)]=true;
const MOR_CASA=[[33.5,18],[25,32],[25,13]];
const coisas=[]; // {img,x,y} ancoradas na base
const por=(img,tx,ty,k)=>{coisas.push({img,x:tx*T+8,y:ty*T+14,k});solido[I(tx,ty)]=true};
por('ipeA',30,20);por('ipeR',22,9);
coisas.push({img:casa,x:12.5*T,y:15*T},{img:venda,x:30.5*T,y:16*T},{img:farolS,x:43.5*T,y:14*T+2,farol:1});
por(caixaCor,16,15);por(caixote,8,16);
const longe=(x,y)=>MIS.every(q=>Math.hypot(q.onde[0]-x-.5,q.onde[1]-y-.5)>2.2)&&MOR_CASA.every(q=>Math.hypot(q[0]-x-.5,q[1]-y-.5)>1.8)&&dcam(x+.5,y+.5)>1.7&&Math.hypot(x-30,y-20)>5.5&&!(x>7&&x<18&&y>9&&y<18)&&!(x>4&&x<20&&y>16&&y<28)&&!(x>25&&x<35&&y>9&&y<18)&&!(x>36&&x<50&&y>4&&y<21)&&Math.hypot(x-22,y-9)>2.5;
for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=tipo[I(x,y)];if(solido[I(x,y)]||!longe(x,y))continue;const r=hash(x,y,77),perto=coisas.some(c=>c.k&&Math.hypot(c.x/T-x-.5,c.y/T-y-.8)<2.1);
  if(t===2&&!perto){const mata=noise(x*.2,y*.2,8)>.5;if(r<(mata?.34:.06))por('arv',x,y,1);else if(r>.95)por('arb',x,y,1);else if(r>.93)por(pedra,x,y,1)}
  if(t===1&&!perto&&r<.09)por(coqueiro,x,y,1);else if(t===1&&!perto&&r>.97)por(pedra,x,y,1)}
const alcance=new Uint8Array(W*H);{const f=[[12,16]];alcance[I(12,16)]=1;while(f.length){const[x,y]=f.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=I(x+a,y+b);if(dentro(x+a,y+b)&&!alcance[i]&&!solido[i]){alcance[i]=1;f.push([x+a,y+b])}}}}
const praia=[];for(let i=0;i<W*H;i++)if(tipo[i]===1&&alcance[i])praia.push([i%W,i/W|0]);

let chao,espuma=[],estacaoChao=-1;
function pintaChao(e){estacaoChao=e;const p=PAL[e],w=W*T,h=H*T;chao=cv(w,h);const x=chao.getContext('2d'),im=x.createImageData(w,h),fo=[0,1,2].map(()=>x.createImageData(w,h));
  const g=p.g.map(rgb),ar=['#e2c08a','#edd3a0','#f6e2b8'].map(rgb),ca=['#b98d63','#cba277','#dab78c'].map(rgb),pc=['#f7eddc','#e6d8c6','#3f7f96','#357086'].map(rgb),esp=rgb('#e9fbf4'),ras=rgb('#6fcabf');
  const put=(d,i,c,a=255)=>{d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=a};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=i/T,Y=j/T,o=(j*w+i)*4,a=altura(X,Y),r=hash(i,j,1);
    if(a<=0){if(a>-.17)for(let f=0;f<3;f++){const l=.014+f*.012+noise(X*2,Y*2,f)*.012;if(-a<l&&-a>l-.012)put(fo[f].data,o,esp,235);else if(-a<.05)put(fo[f].data,o,ras,170);else if(-a<.1+noise(X,Y,4)*.05)put(fo[f].data,o,ras,75)}continue}
    let c;const m=noise(X*1.3,Y*1.3,2);
    if(a<.1+m*.03)c=a<.018?rgb('#c9a673'):ar[r>.94?0:m+r*.25>.75?2:1];
    else{c=g[m*.8+noise(X*.4,Y*.4,6)*.5+r*.12>.78?2:m+r*.3>.45?1:0];
      const dp=Math.hypot(X-PRACA[0],Y-PRACA[1]),dc=dcam(X,Y)+(noise(X*3,Y*3,7)-.5)*.5;
      if(dc<.95)c=dc>.85?ca[0]:ca[r>.93?0:m+r*.3>.62?2:1];
      if(dp<PRACA[2]){const onda=Math.sin((i+Math.sin(j/5)*5)/5)>.1;c=dp>PRACA[2]-.22?pc[1]:pc[(onda?0:2)+(r>.75?1:0)]}}
    put(im.data,o,c)}
  x.putImageData(im,0,0);espuma=fo.map(d=>{const c=cv(w,h);c.getContext('2d').putImageData(d,0,0);return c});
  const q=(c,a,b,ww=1,hh=1)=>{x.fillStyle=c;x.fillRect(a,b,ww,hh)};
  for(let ty=0;ty<H;ty++)for(let tx=0;tx<W;tx++){if(tipo[I(tx,ty)]!==2||dcam(tx+.5,ty+.5)<1.5||Math.hypot(tx-30,ty-20)<5)continue;
    const r=hash(tx,ty,21),a=tx*T+(r*97%10|0),b=ty*T+(r*331%10|0),horta=tx>=CAMPO[0]&&tx<=CAMPO[2]&&ty>=CAMPO[1]&&ty<=CAMPO[3];
    if(r<.45){q(p.c[2],a,b+1,1,3);q(p.c[2],a+2,b,1,4);q(p.c[2],a+4,b+1,1,3)}else if(r>.8&&!horta){const c=p.fl[(r*1000|0)%3];q(p.c[1],a+1,b+3,1,2);q(c,a,b+1,3,1);q(c,a+1,b,1,3);q('#e8a531',a+1,b+1)}}
  for(const[a,b]of cercas){const X=a*T,Y=b*T,hor=b===18||b===26;q('#0002',X+4,Y+13,9,2);if(hor){q('#a9784f',X,Y+4,16,2);q('#a9784f',X,Y+9,16,2)}else{q('#a9784f',X+7,Y,2,16)}q('#6a4338',X+5,Y+1,6,13);q('#c99a68',X+6,Y+1,4,12);q('#e6c08a',X+6,Y+1,4,2)}
  for(let ty=PIER.y0;ty<=PIER.y1;ty++)for(let k=0;k<4;k++){const Y=ty*T+k*4;q('#a9784f',PIER.x0*T,Y,32,3);q('#c99a68',PIER.x0*T,Y,32,1);q('#6a4338',PIER.x0*T,Y+3,32,1);if(!k){q('#6a4338',PIER.x0*T-3,Y,4,9);q('#6a4338',PIER.x1*T+15,Y,4,9)}}
}
const COPAS=PAL.map((p,i)=>[arvore(p.c,i*3+1),arvore(p.c.map(c=>tom(c,-.08)),i*3+20)]);
const agua=[0,1,2,3].map(f=>{const c=cv(64,64),x=c.getContext('2d');x.fillStyle='#2f93a6';x.fillRect(0,0,64,64);
  for(let i=0;i<26;i++){const a=hash(i,1)*64|0,b=hash(i,2)*64|0,l=3+hash(i,3)*6|0,k=(f+i)%4;x.fillStyle=i%3?'#3ba3b3':'#287f95';x.fillRect(a+k,b,l,1);x.fillRect(a+k+1-64,b,l,1);if(k===0&&i%4===0){x.fillStyle='#a6e6dc';x.fillRect(a,b,2,1)}}return c});

/* ---------- estado ---------- */
const novo=()=>({v:2,m:0,on:false,base:{},ini:1,ct:{},dia:1,t:6,moedas:40,ganho:0,en:100,x:12.5*T,y:16.7*T,bag:{},sem:{morango:6},hor:{},pres:{},conchas:[],chuva:false,fim:false,sel:'morango',fer:0,carinho:0,falou:{}});
let S=novo(),rodando=false,ocupado=0,som=true;
const est=()=>Math.floor((S.dia-1)/5)%4, noite=()=>S.t>=18.5;
const mis=()=>MIS[S.m],fase=()=>S.fim?4:mis().f,nJ=()=>Math.round(S.m*8/14);
const soma=k=>S.ct[k]=(S.ct[k]||0)+1,feito=k=>(S.ct[k]||0)-(S.base[k]||0);
const preco=k=>Math.round(ITENS[k].v*(fase()>=3?1.2:1)),quer=k=>S.on&&!S.fim&&mis().k===k;
const salvar=()=>{if(rodando)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ler=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.v===1){delete d.cartas;d.fim=false;d.v=2;d.y=16.7*T;d.x=12.5*T}return d&&d.v===2?{...novo(),...d}:null}catch(e){return null}};
const mais=(k,n=1)=>{S.bag[k]=(S.bag[k]||0)+n;if(S.bag[k]<=0)delete S.bag[k]};
function conchasDoDia(){S.conchas=[];for(let i=0;i<5;i++)S.conchas.push(pick(praia))}

const P={dir:0,flip:false,fr:0,anda:0,dx:0,dy:1};
const MOR=[
 {id:'zuleica',n:'Dona Zuleica',f:folha({pele:'#a9714f',cabelo:'#d9d3d6',estilo:'cacheado',roupa:'#c94f7c',saia:'#6b4a86',avental:1}),x:33.5,y:18,
  fala:['Terra boa é igual conversa boa: não adianta ter pressa.','Fecho a venda só quando dá sono. E sono eu nunca tenho.','Abóbora demora, mas paga o esforço. Anota aí.','Se plantar girassol, me traz um? A venda anda sem cor.']},
 {id:'tonico',n:'Seu Tonico',f:folha({pele:'#c98d64',cabelo:'#efe9e2',estilo:'curto',roupa:'#3f6fa8',saia:'#4b4a5e',barba:'#efe9e2',chapeu:'#ffc857'}),x:25,y:32,
  fala:['O mar conta tudo. O problema é que conta baixinho.','De noite aparece peixe-lua no píer. Raro que só.','Eu cuidava do farol. Um dia ele apagou, e ninguém achou o motivo.','Peixe a gente não puxa. A gente convence.']},
 {id:'bia',n:'Bia',f:folha({pele:'#7f5139',cabelo:'#2f2430',estilo:'cacheado',roupa:'#4c9490',saia:'#e8a531'}),x:25,y:13,
  fala:['Estou desenhando todas as folhas da ilha. Faltam umas nove mil.','Já reparou no ipê rosa aqui atrás? De noite ele brilha.','Dizem que o farol acende com lembrança, não com óleo.','Quando chove eu danço. Recomendo.']}];
for(const m of MOR)Object.assign(m,{x:m.x*T,y:m.y*T,hx:m.x*T,hy:m.y*T,dir:0,fr:0,anda:0,vx:0,vy:0,esp:Math.random()*3});
const parN={id:'par',n:CONFIG.par.nome,f:PAR,x:20*T,y:16.8*T,hx:20*T,hy:16.8*T,dir:0,fr:0,anda:0,vx:0,vy:0,esp:1};
const gato={x:14*T,y:17*T,hx:13*T,hy:17*T,vx:0,vy:0,esp:1,anda:0,flip:false};

// companhia: refaz o caminho dela, cada vez mais de perto
let trilha=[];const segue=()=>S.on&&!S.fim&&!!mis().segue;
function comecaTrilha(){trilha=[];const n=Math.max(1,Math.round(Math.hypot(S.x-parN.x,S.y-parN.y)/3));for(let i=0;i<=n;i++)trilha.push([parN.x+(S.x-parN.x)*i/n,parN.y+(S.y-parN.y)*i/n])}
function acompanha(dt){const u=trilha[trilha.length-1];if(!u||Math.hypot(S.x-u[0],S.y-u[1])>=3)trilha.push([S.x,S.y]);const d=[14,12,9,8,7][fase()];
  if(trilha.length>d){const p=trilha[trilha.length-1-d];trilha=trilha.slice(-d-1);const a=p[0]-parN.x,b=p[1]-parN.y;if(a||b){if(Math.abs(a)>Math.abs(b)){parN.dir=2;parN.flip=a<0}else parN.dir=b>0?0:1}parN.x=p[0];parN.y=p[1];parN.anda+=dt*9;parN.ate=.12}
  parN.ate-=dt;parN.fr=parN.ate>0?[0,1,0,2][(parN.anda|0)%4]:0}
function posiciona(){const casa_=[15.5,16.8],o=S.fim?casa_:mis().onde;Object.assign(parN,{hx:o[0]*T,hy:o[1]*T,vx:0,vy:0,fr:0,dir:0});
  if(segue()){parN.x=S.x+14;parN.y=S.y;comecaTrilha()}else{parN.x=parN.hx;parN.y=parN.hy}
  if(quer('gato')&&feito('gato')<1){let m=1e9,q;for(let i=0;i<W*H;i++)if(alcance[i]&&tipo[i]===2){const d=Math.hypot(i%W-39,(i/W|0)-25);if(d<m){m=d;q=i}}gato.hx=(q%W+.5)*T;gato.hy=((q/W|0)+.6)*T}else{gato.hx=13*T;gato.hy=17*T}
  gato.x=gato.hx;gato.y=gato.hy}

/* ---------- som: trilha original gerada na hora ---------- */
let A,mestre,prox=0,passo=0,mot=[0,2,4,2];
function ligaSom(){if(!A)try{A=new(window.AudioContext||window.webkitAudioContext)();mestre=A.createGain();mestre.gain.value=som?.5:0;mestre.connect(A.destination);prox=A.currentTime+.1}catch(e){A=null}A?.resume?.()}
function nota(f,t,d,v=.1,tp='triangle'){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=tp;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(mestre);o.start(t);o.stop(t+d+.05)}
const hz=m=>440*2**((m-69)/12),ESC=[62,64,66,69,71,74,76,78,81];
function musica(){if(!A||A.state!=='running')return;if(prox<A.currentTime)prox=A.currentTime+.05;while(prox<A.currentTime+.4){const n=noite(),b=n?.36:.27,c=[[50,57,66],[47,54,62],[55,62,71],[52,59,67]][(passo>>3)%4],k=passo%8;
  if(k===0)c.forEach((m,i)=>nota(hz(m),prox+i*.03,b*8,.05,'sine'));if(k===4)nota(hz(c[0]),prox,b*3,.05,'sine');
  if(passo%32===0)mot=[0,0,0,0].map(()=>Math.random()*5|0);
  if([0,3,4,6].includes(k)&&Math.random()<(n?.5:.75))nota(hz(ESC[mot[[0,3,4,6].indexOf(k)]+((passo>>4)%2?2:0)]),prox,b*2.6,.055);passo++;prox+=b}}
const toca=(...n)=>{if(A)n.forEach((m,i)=>nota(hz(m),A.currentTime+i*.08,.22,.11))};

/* ---------- interface ---------- */
const veu=$('veu');let tAviso;
function aviso(t){const a=$('aviso');a.textContent=t;a.hidden=false;clearTimeout(tAviso);tAviso=setTimeout(()=>a.hidden=true,2400)}
function abre(html,cls=''){$('aviso').hidden=true;veu.className=cls;veu.innerHTML=html;veu.hidden=false}
const fecha=()=>{veu.hidden=true;veu.innerHTML='';fechar=null};
let fechar=null; // o que Esc faz no painel aberto
const foca=()=>veu.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
function falar(quem,texto,ops=['Continuar']){return new Promise(ok=>{
  abre(`<div class="caixa dlg" role="dialog">${quem?'<canvas width="24" height="24"></canvas>':''}<div ${quem?'':'style="grid-column:1/-1"'}>${quem?`<b>${esc(quem.n)}</b>`:''}<p>${esc(texto)}</p><div class="op">${ops.map((o,i)=>`<button class="bt ${i?'b2':''}" data-i="${i}">${esc(o)}</button>`).join('')}</div></div></div>`,'fala');
  if(quem){const f=quem.f.q[0][0];veu.querySelector('canvas').getContext('2d').drawImage(f,f.width>30?6:2,f.width>30?5:2,24,24,0,0,24,24)};
  const fim=i=>{fecha();ok(i)};fechar=()=>fim(ops.length-1);veu.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>fim(+b.dataset.i));foca()})}
function papel(tit,txt,bt='Guardar'){return new Promise(ok=>{toca(69,74,78,81);
  abre(`<div class="caixa carta" role="dialog"><div><h2>${esc(tit)}</h2><p>${esc(txt)}</p><button class="bt">${esc(bt)}</button></div></div>`,'escuro');
  const f=()=>{fecha();ok()};fechar=f;veu.querySelector('button').onclick=f;foca()})}
const txtLeva=q=>Object.entries(q.leva).map(([k,n])=>`${ITENS[k].n} ${Math.min(n,S.bag[k]||0)}/${n}`).join(', ');
const resta=q=>q.prazo-(S.dia-S.ini);
const pronto=q=>q.tipo==='conta'?feito(q.k)>=q.n:q.tipo==='entrega'?Object.entries(q.leva).every(([k,n])=>(S.bag[k]||0)>=n):false;
function pistaTxt(){if(S.fim)return'';if(vaga)return`Vaga-lumes: ${vaga.n} de ${vaga.q.n}\nFaltam ${Math.ceil(vaga.s)} segundos`;const q=mis(),c=`Fase ${q.f+1}: ${FASES[q.f].n}\n`;
  if(!S.on)return c+`${parN.n} está ${q.lugar}. Vá conversar.`;
  if(pronto(q)&&!q.segue)return c+`Pronto! Fale com ${parN.n}, ${q.lugar}.`;
  return c+q.dica+(q.tipo==='conta'&&q.n>1?` (${feito(q.k)} de ${q.n})`:q.tipo==='entrega'?` (${txtLeva(q)})`:'')+(q.prazo?` Dias restantes: ${resta(q)}.`:'')}
function lembranca(i,bt='Guardar'){const[t,x,foto]=CONFIG.lembrancas[i];return new Promise(ok=>{toca(69,74,78,81);
  abre(`<div class="caixa carta lemb" role="dialog"><div><img src="${foto?esc(foto):ic(MIS[i].ic)}" class="${foto?'foto':''}" alt=""><h2>${esc(t)}</h2><p>${esc(x)}</p><button class="bt">${bt}</button></div></div>`,'escuro');
  const f=()=>{fecha();ok()};fechar=f;veu.querySelector('button').onclick=f;foca()})}
const cortina=async f=>{$('noite').style.opacity=1;await espera(520);f();hud();await espera(150);$('noite').style.opacity=0;await espera(350)};
async function concluir(){const q=mis(),i=S.m;olha(parN);if(q.leva)for(const k in q.leva)mais(k,-q.leva[k]);
  fazPose('feliz',2);if(q.f>=3)coracoes((S.x+parN.x)/2,S.y-36);toca(71,74,78,83);
  for(const f of q.fim)await falar(parN,f);
  await lembranca(i);S.moedas+=20+q.f*15;S.m++;S.on=false;const nova=mis().f;
  if(nova!==q.f){await papel(...CONFIG.cartas[q.f]);await papel(`Fase ${nova+1}: ${FASES[nova].n}`,`${FASES[nova].b}\n\nDificuldade: ${FASES[nova].dif}.`,'Continuar')}
  await cortina(posiciona);salvar();if(i===13)await falar(null,'As oito janelas do farol estão acesas.')}
const depois=async()=>{if(segue()&&pronto(mis()))await concluir()};
async function comPar(){olha(parN);
  if(S.fim){fazPose('feliz');coracoes(parN.x,parN.y-34);return void await falar(parN,pick(CONFIG.final.depois))}
  const q=mis();
  if(!S.on){fazPose('aceno',1);for(const f of q.pede)await falar(parN,f);await falar(null,`Missão: ${q.t}. ${q.dica}`,['Combinado']);
    S.on=true;S.base={...S.ct};S.ini=S.dia;if(q.k==='concha'&&S.conchas.length<q.n)conchasDoDia();if(q.segue)comecaTrilha();if(q.k==='gato'){const[x,y]=[parN.x,parN.y];posiciona();parN.x=x;parN.y=y;comecaTrilha()}salvar();
    if(q.tipo!=='danca'&&q.tipo!=='final'||(q.noite||q.tipo==='final')&&!noite())return}
  if(pronto(q))return concluir();
  if(q.tipo==='danca'){if(q.noite&&!noite())return void await falar(parN,'Ainda está claro. Volta depois das 18h30?');if(await falar(parN,'Vamos dançar?',['Vamos!','Daqui a pouco'])!==0)return;
    if(await dancar(q))return concluir();fazPose('triste',2);return void await falar(parN,'Nós dois nos embolamos! Respira e vamos de novo.')}
  if(q.tipo==='hora'){if(S.t>=q.de&&S.t<=q.ate){fazPose('danca',.1);return concluir()}return void await falar(parN,S.t<q.de?'Ainda é cedo. Me encontra aqui a partir das 17h?':'O sol já foi. Amanhã ele volta, e eu também.')}
  if(q.tipo==='vaga'){if(!noite())return void await falar(parN,'Eles só acendem depois das 18h30. Volta de noite?');if(S.t>23)return void await falar(parN,'Está tarde. Amanhã, um pouco mais cedo?');if(await falar(parN,'Olha quantos! Consegue juntar?',['Consigo!','Espera'])===0)soltaVaga(q);return}
  if(q.tipo==='final')return noite()?final():void await falar(parN,'Espera escurecer comigo?');
  await falar(parN,q.tipo==='entrega'&&Object.keys(q.leva).some(k=>S.bag[k])?'Já tem um pouco aí! Falta quase nada.':pick(PAPO[q.f]))}
async function checaPrazo(){const q=mis();if(!S.fim&&S.on&&q.prazo&&resta(q)<0){S.on=false;posiciona();await falar(null,`O prazo de "${q.t}" acabou, mas ninguém ficou bravo. Fale com ${parN.n} para tentar de novo.`)}}

/* dança: apertar a seta certa no tempo */
let teclaPainel=null;
function dancar(q){return new Promise(ok=>{const D=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'],G=[180,90,270,0],N=['Esquerda','Baixo','Cima','Direita'],seta=g=>`<svg viewBox="0 0 10 10" shape-rendering="crispEdges" style="transform:rotate(${g}deg)"><path fill="currentColor" d="M1 4h4V1h1v1h1v1h1v1h1v2H8v1H7v1H6v1H5V6H1z"/></svg>`;
  abre(`<div class="caixa danca" role="dialog"><h2>Dança</h2><p id="dtx"></p><div id="dseta"></div><div id="dtempo"><i></i></div><div class="setas">${G.map((g,i)=>`<button data-d="${i}" aria-label="${N[i]}">${seta(g)}</button>`).join('')}</div></div>`,'');
  let i=0,er=0,at=-1,ult=0,t0=0,vivo=true,trava=true;fazPose('danca',99);parN.pula=true;
  const sai=v=>{vivo=false;teclaPainel=null;pose=null;parN.pula=false;fecha();ok(v)};fechar=()=>sai(false);
  const tx=()=>$('dtx').textContent=`Passo ${Math.min(i+1,q.n)} de ${q.n}. Tropeços: ${er} de ${q.erra}.`;
  const prox_=()=>{if(!vivo)return;if(er>=q.erra)return sai(false);if(i>=q.n)return sai(true);let n;do n=Math.random()*4|0;while(n===at);at=n;tx();$('dseta').innerHTML=seta(G[n]);$('dseta').className='';t0=performance.now();trava=false};
  const joga=d=>{if(trava||!vivo)return;trava=true;const c=d===at;i++;if(!c)er++;$('dseta').className=c?'certo':'errou';tx();toca(c?69+[0,2,5,7,9,12][i%6]:48);setTimeout(prox_,170)};
  teclaPainel=c=>{const k=D.indexOf(c);if(k<0)return false;joga(k);return true};
  veu.querySelectorAll('[data-d]').forEach(b=>b.onpointerdown=e=>{e.preventDefault();joga(+b.dataset.d)});
  const lim=()=>q.vel*(1-.3*i/q.n),laco=()=>{if(!vivo)return;const r=trava?1:1-(performance.now()-t0)/1000/lim();$('dtempo').firstChild.style.width=Math.max(0,r)*100+'%';if(r<=0)joga(-1);requestAnimationFrame(laco)};
  tx();setTimeout(prox_,700);laco()})}

/* vaga-lumes: encostar neles antes de o tempo acabar */
let vaga=null;
function soltaVaga(q){const L=[];for(let i=0;i<W*H;i++)if(alcance[i]&&Math.hypot(i%W-23,(i/W|0)-13)<8)L.push([(i%W+.5)*T,((i/W|0)+.5)*T]);
  vaga={q,n:0,s:q.seg,L,v:Array.from({length:q.n+3},(_,i)=>{const p=pick(L);return{x:p[0],y:p[1],f:i*1.7,p}})}}
function passoVaga(dt){vaga.s-=dt;for(const v of vaga.v){v.f+=dt;const a=v.x-S.x,b=v.y-S.y+6,d=Math.hypot(a,b)||1;v.x+=(Math.sin(v.f*1.3)*14+(v.p[0]-v.x)*.5+(d<34?a/d*26:0))*dt;v.y+=(Math.cos(v.f)*12+(v.p[1]-v.y)*.5+(d<34?b/d*26:0))*dt;if(d<13){v.ok=1;vaga.n++;brilho(v.x,v.y-8);toca(74+vaga.n)}}
  vaga.v=vaga.v.filter(v=>!v.ok);if(vaga.n>=vaga.q.n){vaga=null;painel(async()=>{await cortina(()=>{S.x=parN.x-20;S.y=parN.y;if(!livre(S.x,S.y))S.x=parN.x+20});await concluir()})}
  else if(vaga.s<=0){vaga=null;aviso(`O tempo acabou. Fale com ${parN.n} para tentar de novo.`)}}

function album(){return new Promise(ok=>{const cel=(i)=>`<button data-l="${i}" ${S.m>i?'':'disabled'}>${S.m>i?`<img src="${ic(MIS[i].ic)}" alt="">${esc(CONFIG.lembrancas[i][0])}`:'?'}</button>`;
  abre(`<div class="caixa" role="dialog"><h2>Nossas lembranças</h2>${FASES.map((f,n)=>{const ids=MIS.map((q,i)=>i).filter(i=>MIS[i].f===n&&i<14),fim=n<4&&(S.fim||fase()>n),ab=S.fim||fase()>=n;return`<h3>${ab?`Fase ${n+1}: ${f.n}`:`Fase ${n+1}`}</h3><div class="grade">${ids.map(cel).join('')}${n<4?`<button data-c="${n}" ${fim?'':'disabled'}>${fim?`<img src="${ic('carta')}" alt="">${esc(CONFIG.cartas[n][0])}`:'Carta'}</button>`:`<button data-z ${S.fim?'':'disabled'}>${S.fim?`<img src="${ic('coracao')}" alt="">${esc(CONFIG.final.titulo)}`:'?'}</button>`}</div>`}).join('')}<button class="bt" id="xf">Fechar</button></div>`,'escuro');
  const f=()=>{fecha();ok()},volta=async p=>{await p;await album();ok()};fechar=f;$('xf').onclick=f;
  veu.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>volta(lembranca(+b.dataset.l,'Voltar')));veu.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>volta(papel(...CONFIG.cartas[+b.dataset.c],'Voltar')));
  veu.querySelector('[data-z]').onclick=()=>volta(papel(CONFIG.final.titulo,CONFIG.final.texto,'Voltar'));$('xf').focus({preventScroll:true})})}
function lista(modo){return new Promise(ok=>{ // modo: comprar | vender | bolsa | presente
  const f=v=>{fecha();ok(v)};
  const des=()=>{const it=Object.keys(S.bag);let h='';
    if(modo==='comprar')h=Object.entries(PLANTAS).map(([k,p])=>`<div class="item"><img src="${ic('s_'+k)}" alt=""><div>${p.n}<small>${p.d} dias regando. Vende por ${p.v}. Você tem ${S.sem[k]||0}.</small></div><div class="op"><button class="bt" data-b="${k}" ${S.moedas<p.custo?'disabled':''}>${p.custo} moedas</button></div></div>`).join('');
    else h=it.map(k=>`<div class="item"><img src="${ic(k)}" alt=""><div>${ITENS[k].n} ×${S.bag[k]}<small>${modo==='bolsa'?(ITENS[k].come?`Comer dá ${ITENS[k].come} de energia`:'Venda ou dê de presente'):`${preco(k)} moedas cada`}</small></div><div class="op">${modo==='vender'?`<button class="bt" data-v="${k}">Vender 1</button><button class="bt b2" data-t="${k}">Tudo</button>`:modo==='presente'?`<button class="bt" data-p="${k}">Dar</button>`:ITENS[k].come?`<button class="bt" data-e="${k}">Comer</button>`:''}</div></div>`).join('')||'<p>Sua bolsa está vazia. Colha, pesque ou junte conchas.</p>';
    abre(`<div class="caixa" role="dialog"><h2>${{comprar:'Sementes da venda',vender:'Vender',bolsa:'Sua bolsa',presente:'O que você quer dar?'}[modo]}</h2><p style="margin:0 0 8px">Você tem ${S.moedas} moedas.</p>${h}<div class="op"><button class="bt b2" id="xf">Fechar</button></div></div>`,'escuro');
    fechar=()=>f(null);$('xf').onclick=()=>f(null);
    const vende=(k,n)=>{const g=preco(k)*n;S.moedas+=g;S.ganho+=g;mais(k,-n);toca(76,81);refaz()};
    veu.querySelectorAll('[data-b],[data-v],[data-t],[data-p],[data-e]').forEach(b=>b.onclick=()=>{const d=b.dataset;
      if(d.b){S.moedas-=PLANTAS[d.b].custo;S.sem[d.b]=(S.sem[d.b]||0)+1;S.sel=d.b;toca(74);refaz()}if(d.v)vende(d.v,1);if(d.t)vende(d.t,S.bag[d.t]);if(d.p)f(d.p);
      if(d.e){mais(d.e,-1);S.en=Math.min(100,S.en+ITENS[d.e].come);toca(69,71);refaz()}})};
  const refaz=()=>{const cx=veu.querySelector('.caixa').scrollTop,a=document.activeElement?.dataset,k=a&&Object.keys(a)[0],v=k&&a[k];des();hud();veu.querySelector('.caixa').scrollTop=cx;(k&&veu.querySelector(`[data-${k}="${v}"]:not(:disabled)`)||$('xf')).focus({preventScroll:true})};
  des();foca()})}

/* pesca: parar o marcador na faixa, três acertos */
let boia=null;
async function pescar(){if(S.en<5)return aviso('Sem energia. Coma algo ou durma.');S.en-=5;boia={x:S.x+P.dx*30,y:S.y+P.dy*26};toca(57);
  await new Promise(r=>setTimeout(r,900+Math.random()*1300));toca(81,81);
  const r=Math.random(),k=noite()&&r<.22?'peixelua':r<.45?'sardinha':r<.78?'tainha':'robalo',vel={sardinha:2.3,tainha:2.8,robalo:3.4,peixelua:3.9}[k];
  const ok=await new Promise(fim=>{abre('<div class="caixa" style="width:300px;text-align:center" role="dialog"><h2>Fisgou!</h2><p id="ptx" style="margin:0"></p><canvas id="anel" width="50" height="50"></canvas><button class="bt" id="px">Puxar</button></div>','');
    let a=0,z=2+Math.random()*3,ac=0,er=0,dir=1,ult=performance.now(),vivo=true;const x=$('anel').getContext('2d'),larg=.95;
    const txt=()=>$('ptx').textContent=`Acertos ${ac} de 3. Erros ${er} de 3.`;txt();
    const sai=v=>{vivo=false;fecha();fim(v)};fechar=()=>sai(false);
    $('px').onclick=()=>{let d=Math.abs(((a-z)%6.2832+9.4248)%6.2832-3.1416);if(d<larg/2+.1){ac++;dir=-dir;z=(a+dir*(2+Math.random()*2.4)+6.2832*2)%6.2832;toca(72+ac*3)}else{er++;toca(50)}if(ac>=3)return sai(true);if(er>=3)return sai(false);txt()};
    const q=(t)=>{if(!vivo)return;a=(a+dir*vel*Math.min(.05,(t-ult)/1000)+6.2832)%6.2832;ult=t;x.clearRect(0,0,50,50);
      for(let i=0;i<120;i++){const g=i/120*6.2832,d=Math.abs(((g-z)%6.2832+9.4248)%6.2832-3.1416);x.fillStyle=d<larg/2?'#ffc857':'#2d7f93';for(let r=17;r<22;r++)x.fillRect(Math.round(25+Math.cos(g)*r),Math.round(25+Math.sin(g)*r),1,1)}
      x.fillStyle='#f0644b';x.fillRect(Math.round(23+Math.cos(a)*19),Math.round(23+Math.sin(a)*19),5,5);x.drawImage(icones.sardinha,16,18);requestAnimationFrame(q)};requestAnimationFrame(q);$('px').focus()});
  boia=null;if(!ok){fazPose('triste',2);return aviso('Escapou. Tente de novo!')}fazPose('pulo',1.2);mais(k);toca(74,78,81);aviso(`Você pescou: ${ITENS[k].n}!`);soma('pesca');soma(k);await espera(900);await depois()}

const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function dormir(forcado){vaga=null;fazPose('dorme',1.3);await espera(700);$('noite').style.opacity=1;await espera(600);
  for(const k in S.hor){const h=S.hor[k];if(h.c&&(h.w||S.chuva))h.a=Math.min(PLANTAS[h.c].d,h.a+1);h.w=false}
  pose=null;S.dia++;S.t=6;S.en=forcado?70:100;S.x=12.5*T;S.y=16.7*T;P.dir=0;P.dx=0;P.dy=1;S.chuva=Math.random()<.22;S.falou={};
  if(S.chuva)for(const k in S.hor)S.hor[k].w=true;conchasDoDia();if(fase()>=1&&!S.chuva)Object.values(S.hor).filter(h=>h.c&&h.a<PLANTAS[h.c].d).slice(0,4).forEach(h=>h.w=true);posiciona();if(est()!==estacaoChao){pintaChao(est());aviso(`Chegou uma nova estação: ${PAL[est()].n.toLowerCase()}.`)}
  salvar();hud();await espera(400);$('noite').style.opacity=0;if(forcado)await falar(null,'Você cochilou em pé e acordou na cama. Dormir antes da meia-noite descansa mais.');await checaPrazo()}

async function conversar(m){olha(m);fazPose('aceno',1);if(m===parN)return comPar();
  const ops=['Conversar',...(m.id==='zuleica'?['Comprar sementes','Vender']:[]),'Dar presente','Tchau'];
  const o=ops[await falar(m,S.chuva?'Eita, que chuva! Pelo menos a horta agradece.':noite()?'Boa noite! Olha que céu.':'Oi! Tudo bem por aí?',ops)];
  if(o==='Conversar')await falar(m,m.fala[(S.dia+(S.falou[m.id]||0))%4]),S.falou[m.id]=(S.falou[m.id]||0)+1;
  if(o==='Comprar sementes')await lista('comprar');
  if(o==='Vender')await lista('vender');
  if(o==='Dar presente'){if(!Object.keys(S.bag).length)return void await falar(m,'Sua bolsa está vazia, mas a intenção valeu.');const k=await lista('presente');if(!k)return;mais(k,-1);S.pres[m.id]=(S.pres[m.id]||0)+1;coracoes(m.x,m.y-34);toca(71,74,78);
    await falar(m,`${ITENS[k].n}? Para mim? ${pick(['Ganhei o dia.','Vou guardar com carinho.','Você é gente boa demais.'])}`)}}
function olha(m){const a=S.x-m.x,b=S.y-m.y;m.dir=Math.abs(a)>Math.abs(b)?2:b>0?0:1;m.flip=a<0;m.vx=m.vy=0;m.anda=0;m.esp=2}

/* ---------- final ---------- */
let feixe=0,cena=null;
async function final(){$('noite').style.opacity=1;await espera(550);S.fim=true;salvar();$('hud').hidden=true;$('noite').style.opacity=0;
  cena={x:43.5*T,y:11.3*T};S.x=42.6*T;S.y=15.2*T;P.dir=2;P.flip=false;P.fr=0;
  Object.assign(parN,{x:47.6*T,y:15.2*T,dir:2,flip:true,hx:15.5*T,hy:16.8*T});
  await espera(1200);feixe=performance.now();toca(62,66,69,74,78,81);await espera(1800);
  for(let i=0;i<40;i++){parN.x-=1.45;parN.anda+=.3;parN.fr=[0,1,0,2][(parN.anda|0)%4];await espera(35)}parN.fr=0;coracoes((S.x+parN.x)/2,S.y-36);fazPose('feliz',2.5);
  for(const f of CONFIG.final.falas)await falar(parN,f);
  await falar(parN,CONFIG.final.pergunta,CONFIG.final.respostas);parN.x=S.x+15;coracoes((S.x+parN.x)/2,S.y-36);
  for(let i=0;i<5;i++)setTimeout(()=>fogos(43.5*T+(Math.random()-.5)*170,4*T+Math.random()*50),i*450);fazPose('danca',3);await espera(2800);
  await papel(CONFIG.final.titulo,CONFIG.final.texto,'Ficar na ilha');
  await falar(null,'O farol está aceso. A ilha continua aqui, e agora vocês moram nela juntos.');
  cena=null;parN.x=S.x+22;$('hud').hidden=false;salvar();await dormir();parN.x=parN.hx;parN.y=parN.hy}

/* ---------- ações por contexto ---------- */
const alvo=()=>[Math.floor((S.x+P.dx*13)/T),Math.floor((S.y-3+P.dy*12)/T)];
const perto=(x,y,r=22)=>Math.hypot(S.x+P.dx*6-x,S.y+P.dy*6-y)<r;
const FER=['enxada','regador','semente','vara','bolsa'];
function acao(){
  const g=S.conchas.findIndex(c=>perto(c[0]*T+8,c[1]*T+10,16));if(g>=0)return['Pegar concha',async()=>{S.conchas.splice(g,1);mais('concha');soma('concha');toca(78,81);if(quer('concha'))aviso(`Conchas: ${feito('concha')} de ${mis().n}`);await depois()}];
  for(const m of[...MOR,...(segue()||vaga?[]:[parN])])if(perto(m.x,m.y,21))return[`Falar com ${m.n}`,()=>conversar(m)];
  if(perto(gato.x,gato.y,17)){return['Fazer carinho',async()=>{gato.esp=2;gato.vx=gato.vy=0;coracoes(gato.x,gato.y-10);toca(76,79);soma('gato');await depois()}]}
  if(perto(16.5*T,15.9*T,20))return quer('carta')&&!feito('carta')?['Pegar a carta',()=>{soma('carta');toca(74,78);aviso(`A carta é de ${parN.n}. Hora de devolver.`)}]:['Ver correio',()=>aviso('Nada no correio hoje.')];
  if(perto(8.5*T,16.9*T,20))return['Vender',()=>lista('vender')];
  if(perto(12.5*T,15.2*T,16))return['Dormir',async()=>{if(await falar(null,'Dormir até amanhã? O jogo é salvo.',['Dormir','Ainda não'])===0)await dormir()}];
  if(perto(30.5*T,16.2*T,14))return['Entrar na venda',async()=>{const i=await falar(MOR[0],'Pode entrar, a casa é sua!',['Comprar sementes','Vender','Sair']);if(i===0)await lista('comprar');if(i===1)await lista('vender')}];
  if(perto(43.5*T,14.3*T,22))return['Ver o farol',()=>falar(null,S.fim?'A luz gira devagar sobre o mar. Está quentinho aqui.':`O farol está apagado. Janelas acesas: ${nJ()} de 8. Cada lembrança de vocês traz mais luz.`)];
  const[x,y]=alvo(),k=x+','+y,h=S.hor[k],f=FER[S.fer],horta=x>=CAMPO[0]&&x<=CAMPO[2]&&y>=CAMPO[1]&&y<=CAMPO[3];
  if(h?.c&&h.a>=PLANTAS[h.c].d)return['Colher',async()=>{const c=h.c;h.c=null;h.a=0;mais(c);brilho(x*T+8,y*T+4);toca(74,78);fazPose('feliz',1);aviso(`Você colheu: ${PLANTAS[c].n}`);soma('colhe')}];
  const gasta=n=>{if(S.en<n){aviso('Sem energia. Coma algo ou durma.');return false}S.en-=n;return true};
  if(f==='enxada'&&horta&&!h)return['Arar',()=>{if(gasta(2)){S.hor[k]={w:S.chuva,c:null,a:0};poeira(x*T+8,y*T+10,'#8a5a44');toca(45)}}];
  if(f==='regador'&&h&&!h.w)return['Regar',()=>{if(gasta(1)){h.w=true;poeira(x*T+8,y*T+8,'#8fd0c8');toca(64,67)}}];
  if(f==='semente'&&h&&!h.c){const s=S.sem[S.sel]?S.sel:Object.keys(S.sem).find(q=>S.sem[q]);return s?['Plantar',()=>{S.sel=s;h.c=s;h.a=0;S.sem[s]--;toca(60,64)}]:['Sem sementes',()=>aviso('Compre sementes na venda, na praça.')]}
  if(f==='vara'){for(const d of[14,26]){const a=Math.floor((S.x+P.dx*d)/T),b=Math.floor((S.y-2+P.dy*d)/T);if(!dentro(a,b)||tipo[I(a,b)]===0)return['Pescar',pescar]}}
  if(h&&!h.c&&f!=='semente')return h.w||f==='regador'?null:['Terra pronta',()=>aviso('Escolha as sementes para plantar.')];
  if(h?.c&&!h.w)return['Falta água',()=>aviso('Escolha o regador para molhar.')];
  if(segue()&&perto(parN.x,parN.y,30))return[`Falar com ${parN.n}`,()=>conversar(parN)];
  return null}
async function agir(){if(ocupado||!rodando)return;const a=acao();if(!a){const d=['A enxada funciona dentro da cerca, na horta.','O regador molha terra arada.','Sementes vão na terra arada.','Use a vara de frente para o mar.','']; if(d[S.fer])aviso(d[S.fer]);return}
  ocupado++;try{await a[1]()}finally{ocupado--;teclas.clear();hud()}}
const painel=async f=>{if(ocupado||!rodando)return;ocupado++;try{await f()}finally{ocupado--;teclas.clear();hud()}};
function escolhe(i){if(ocupado)return;if(i===4)return painel(()=>lista('bolsa'));if(i===2&&S.fer===2){const k=Object.keys(PLANTAS).filter(k=>S.sem[k]);if(k.length)S.sel=k[(k.indexOf(S.sel)+1)%k.length]}S.fer=i;hud()}

/* ---------- HUD ---------- */
$('barra').innerHTML=FER.map((f,i)=>`<button data-f="${i}" aria-label="${['Enxada','Regador','Sementes','Vara de pesca','Bolsa'][i]}"><img alt=""><span></span></button>`).join('');
const bs=[...$('barra').children];bs.forEach((b,i)=>{b.onclick=()=>{escolhe(i);b.blur()};b.firstChild.src=i===2?'':ic(FER[i])});
$('imoeda').src=ic('moeda');$('icarta').src=ic('carta');$('dedica').textContent=CONFIG.dedicatoria;
let rot='';
function hud(){const m=Math.floor(S.t*6)*10;$('hora').textContent=`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
  $('dia').textContent=`${PAL[est()].n}, dia ${S.dia}`;$('moedas').textContent=S.moedas;$('ncartas').textContent=`${S.m}/14`;
  $('pista').textContent=pistaTxt();
  $('energia').firstChild.style.width=S.en+'%';const s=S.sem[S.sel]?S.sel:Object.keys(S.sem).find(k=>S.sem[k])||S.sel;const u=ic('s_'+s);if(bs[2].firstChild.src!==u)bs[2].firstChild.src=u;bs[2].lastChild.textContent=S.sem[s]||0;
  bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===S.fer))}
function rotulo(){const a=ocupado?null:acao(),t=a?a[0]:'';if(t===rot)return;rot=t;const b=$('acao');b.style.visibility=t?'visible':'hidden';b.innerHTML=t?`${esc(t)}<span class="tecla"> (E)</span>`:''}

/* ---------- entrada ---------- */
const teclas=new Set(),MAPA={ArrowUp:'c',KeyW:'c',ArrowDown:'b',KeyS:'b',ArrowLeft:'e',KeyA:'e',ArrowRight:'d',KeyD:'d'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(!veu.hidden){const b=[...veu.querySelectorAll('button:not(:disabled)')],i=b.indexOf(document.activeElement);
    if(teclaPainel?.(e.code)){e.preventDefault();return}
    if(e.code==='Escape'){fechar?.();e.preventDefault()}
    if(/^Arrow/.test(e.code)){b[(i+(/Up|Left/.test(e.code)?-1:1)+b.length)%b.length]?.focus();e.preventDefault()}
    if(e.code==='KeyE'&&!e.repeat){(i>=0?b[i]:b[0])?.click();e.preventDefault()}if(e.repeat&&(e.code==='Space'||e.code==='Enter'))e.preventDefault();return}
  if(!rodando)return;if(MAPA[e.code]){teclas.add(MAPA[e.code]);e.preventDefault()}
  if(['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();if(!e.repeat)agir()}
  if(/^Digit[1-5]$/.test(e.code))escolhe(+e.code[5]-1);if(e.code==='KeyI')escolhe(4)});
addEventListener('keyup',e=>teclas.delete(MAPA[e.code]));addEventListener('blur',()=>teclas.clear());
let joy=null;const tela=$('tela');
tela.addEventListener('pointerdown',e=>{if(!rodando||ocupado)return;if(e.pointerType==='mouse'){const r=[e.clientX/esc_+cam.x-S.x,e.clientY/esc_+cam.y-S.y+8];if(Math.hypot(...r)<44&&Math.hypot(...r)>5)vira(...r);agir()}else if(!joy){joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};tela.setPointerCapture(e.pointerId)}});
tela.addEventListener('pointermove',e=>{if(joy?.id===e.pointerId){const a=e.clientX-joy.x,b=e.clientY-joy.y,l=Math.hypot(a,b);joy.dx=l<9?0:a/Math.max(l,42);joy.dy=l<9?0:b/Math.max(l,42)}});
for(const n of['pointerup','pointercancel'])tela.addEventListener(n,e=>{if(joy?.id===e.pointerId)joy=null});
$('acao').onclick=e=>{e.currentTarget.blur();agir()};$('bcartas').onclick=()=>painel(album);
$('bsom').onclick=e=>{ligaSom();som=!som;if(mestre)mestre.gain.value=som?.5:0;e.currentTarget.textContent=som?'Som':'Mudo';e.currentTarget.blur()};
function vira(a,b){if(Math.abs(a)>Math.abs(b)){P.dir=2;P.flip=a<0;P.dx=Math.sign(a);P.dy=0}else{P.dir=b>0?0:1;P.dx=0;P.dy=Math.sign(b)}}

/* ---------- partículas ---------- */
let parts=[];const add=(x,y,vx,vy,v,c,k)=>parts.push({x,y,vx,vy,v,c,k});
const coracoes=(x,y)=>{for(let i=0;i<6;i++)add(x+(Math.random()-.5)*16,y,(Math.random()-.5)*10,-14-Math.random()*12,1.4,'#f0647b','h')};
const poeira=(x,y,c)=>{for(let i=0;i<9;i++)add(x,y,(Math.random()-.5)*46,-Math.random()*40,.45,c)};
const brilho=(x,y)=>{for(let i=0;i<9;i++)add(x,y,(Math.random()-.5)*50,-10-Math.random()*36,.7,'#ffe694')};
const fogos=(x,y)=>{const c=pick(['#ffc857','#f0647b','#8fd0c8','#ffc4d4']);for(let i=0;i<34;i++){const a=i/34*6.28,v=22+Math.random()*28;add(x,y,Math.cos(a)*v,Math.sin(a)*v,1.5,c,'f')}toca(83,86)};

/* ---------- laço ---------- */
let c2,esc_=3,vw,vh,cam={x:0,y:0},luz;const cxt=()=>tela.getContext('2d');
function mede(){const w=innerWidth||360,h=innerHeight||640;esc_=Math.max(2,Math.floor(Math.min(w/300,h/190)));vw=Math.ceil(w/esc_);vh=Math.ceil(h/esc_);tela.width=vw;tela.height=vh;tela.style.width=vw*esc_+'px';tela.style.height=vh*esc_+'px';c2=cxt();c2.imageSmoothingEnabled=false;luz=cv(vw,vh)}
addEventListener('resize',mede);
const livre=(x,y)=>{for(const[a,b]of[[-4,-4],[4,-4],[-4,1],[4,1]]){const i=Math.floor((x+a)/T),j=Math.floor((y+b)/T);if(!dentro(i,j)||solido[I(i,j)])return false}return true};
function vagueia(m,dt,raio,v){m.esp-=dt;if(m.esp<0){if(m.vx||m.vy||Math.random()<.4){m.vx=m.vy=0;m.esp=1.5+Math.random()*3}else{const d=pick([[1,0],[-1,0],[0,1],[0,-1]]);m.vx=d[0]*v;m.vy=d[1]*v;m.esp=.5+Math.random()}}
  if(m.vx||m.vy){const x=m.x+m.vx*dt,y=m.y+m.vy*dt;if(livre(x,y)&&Math.hypot(x-m.hx,y-m.hy)<raio){m.x=x;m.y=y;m.anda+=dt*7;m.dir=m.vx?2:m.vy>0?0:1;if(m.vx)m.flip=m.vx<0}else m.vx=m.vy=0}
  m.fr=m.vx||m.vy?[0,1,0,2][(m.anda|0)%4]:0}
let ult=0,ts=0,hh=0,pfx=0;
function passoJogo(dt){
  if(!ocupado){let a=(teclas.has('d')?1:0)-(teclas.has('e')?1:0),b=(teclas.has('b')?1:0)-(teclas.has('c')?1:0);if(a&&b){a*=.707;b*=.707}if(joy){a=joy.dx;b=joy.dy}
    if(a||b){pose=null;parada=0;vira(a,b);const v=(fase()>=2?86:74)*dt;if(livre(S.x+a*v,S.y))S.x+=a*v;if(livre(S.x,S.y+b*v))S.y+=b*v;P.anda+=dt*9*Math.min(1,Math.hypot(a,b)+.2);P.fr=1+(P.anda|0)%4}else{P.fr=0;parada+=dt;if(!pose&&S.en<12)fazPose('cansada',.5);else if(!pose&&parada>9){fazPose('danca',4);parada=0}}
    S.t+=dt/26; // um dia dura uns oito minutos
    for(const m of MOR)vagueia(m,dt,30,20);if(segue())acompanha(dt);else vagueia(parN,dt,14,16);if(vaga)passoVaga(dt);vagueia(gato,dt,60,26);
    if(S.t>=24){S.t=23.99;ocupado++;dormir(true).finally(()=>{ocupado--;hud()})}
    hh+=dt;if(hh>.4){hh=0;hud()}ts+=dt;if(ts>8){ts=0;salvar()}}
  rotulo()}
function quadro(t){const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(rodando)passoJogo(dt);musica();desenha(t,dt);requestAnimationFrame(quadro)}

function desenha(t,dt){const x=c2,hora=rodando?S.t:18.35+Math.sin(t/9000)*.15;
  const foco=!rodando?{x:43.5*T-(vw>260?vw*.17:0),y:10*T-(vw>vh?0:38)}:cena||{x:S.x,y:S.y-10};
  const cx=clamp(foco.x-vw/2,0,Math.max(0,W*T-vw)),cy=clamp(foco.y-vh/2,rodando?0:-60,Math.max(0,H*T-vh));
  if(cena){cam.x+=(cx-cam.x)*.04;cam.y+=(cy-cam.y)*.04}else{cam.x=cx;cam.y=cy}
  const X=Math.round(cam.x),Y=Math.round(cam.y),fa=calmo?0:(t/420|0)%4,at=agua[fa];
  for(let j=Math.floor(Y/64)*64;j<Y+vh;j+=64)for(let i=Math.floor(X/64)*64;i<X+vw;i+=64)x.drawImage(at,i-X,j-Y);
  x.save();x.translate(-X,-Y);x.drawImage(espuma[calmo?0:[0,1,2,1][(t/520|0)%4]],0,0);x.drawImage(chao,0,0);
  for(const k in S.hor){const[a,b]=k.split(',').map(Number),h=S.hor[k],c=h.w?['#5b3a38','#6d4740','#4b2f33']:['#8a5a44','#a16d50','#744a3c'];x.fillStyle=c[0];x.fillRect(a*T,b*T+1,16,14);x.fillRect(a*T+1,b*T,14,16);x.fillStyle=c[1];for(let i=2;i<16;i+=5)x.fillRect(a*T+1,b*T+i,14,2);x.fillStyle=c[2];for(let i=4;i<16;i+=5)x.fillRect(a*T+1,b*T+i,14,1)}
  const E=[],e=est();
  for(const c of coisas){const im=c.img==='arv'?COPAS[e][(c.x/T|0)%2]:c.img==='arb'?arbusto[e]:c.img==='ipeA'?ipeAmarelo:c.img==='ipeR'?ipeRosa:c.img;if(c.x+50<X||c.x-50>X+vw||c.y<Y||c.y-170>Y+vh)continue;E.push({y:c.y,im,x:c.x-im.width/2,ty:c.y-im.height+2,s:im.width>60?0:im.width*.3,cx:c.x,
    a:rodando&&im.width>=50&&!c.farol&&S.y<c.y-4&&S.y>c.y-im.height+6&&Math.abs(S.x-c.x)<im.width*.42?.45:1,farol:c.farol})}
  for(const k in S.hor){const h=S.hor[k];if(!h.c)continue;const[a,b]=k.split(',').map(Number),d=PLANTAS[h.c].d,s=h.a>=d?3:h.a===0?0:h.a/d<.5?1:2;E.push({y:b*T+13,im:PS[h.c][s],x:a*T-2,ty:b*T-13,s:0,a:1,cx:0})}
  for(const c of S.conchas)E.push({y:c[1]*T+12,im:conchaS,x:c[0]*T+2,ty:c[1]*T+3,s:0,a:1,cx:0});
  const pes=(m,f,dir,fl,fr)=>E.push({y:m.y,im:f.q[dir][fr],x:Math.round(m.x-f.q[dir][fr].width/2),ty:Math.round(m.y)-f.q[dir][fr].height+3,s:8,cx:Math.round(m.x),fl,a:1});
  if(pose&&performance.now()>pose.ate)pose=null;
  const elaEm=(m,k)=>E.push({y:m.y,im:POSE[k],x:Math.round(m.x)-18,ty:Math.round(m.y)-35-(k==='pulo'&&!calmo?Math.abs(Math.sin(t/140))*7|0:0),s:k==='dorme'?0:8,cx:Math.round(m.x),fl:k==='danca'&&!calmo&&(t/380|0)%2===1,a:1});
  if(!rodando)elaEm({x:41.2*T,y:16.2*T},'aceno');
  else{if(pose)elaEm(S,pose.k);else pes(S,ELA,P.dir===2&&P.flip?3:P.dir,false,P.fr);if(pose?.k==='danca'&&!calmo&&Math.random()<dt*2.5)add(S.x+(Math.random()-.5)*22,S.y-32,4,-12,1.2,'#b06ad0','n');{const n=E.length;pes(parN,PAR,parN.dir,parN.dir===2&&parN.flip,parN.fr);if(parN.pula&&!calmo)E[n].ty-=Math.abs(Math.sin(t/190))*4|0}}
  for(const m of MOR)pes(m,m.f,m.dir,m.dir===2&&m.flip,m.fr);
  E.push({y:gato.y,im:gatoS[calmo?0:(t/(gato.vx||gato.vy?140:600)|0)%2],x:Math.round(gato.x)-13,ty:Math.round(gato.y)-17,s:6,cx:Math.round(gato.x),fl:gato.flip,a:1});
  E.sort((a,b)=>a.y-b.y);
  for(const s of E){if(s.s){x.fillStyle='#1d2a4438';x.beginPath();x.ellipse(s.cx,s.y,s.s,s.s*.36,0,0,7);x.fill()}x.globalAlpha=s.a;
    if(s.fl){x.save();x.translate(s.x*2+s.im.width,0);x.scale(-1,1);x.drawImage(s.im,s.x,s.ty);x.restore()}else x.drawImage(s.im,Math.round(s.x),Math.round(s.ty));x.globalAlpha=1;
    if(s.farol)JANELAS.forEach(([a,b],i)=>{const on=!rodando||(S.fim?8:nJ())>i;x.fillStyle='#4a4560';x.fillRect(s.x+a-3,s.ty+b-3,6,7);x.fillStyle=on?'#ffe39a':'#6d6785';x.fillRect(s.x+a-2,s.ty+b-2,4,5);if(on){x.fillStyle='#fffbe0';x.fillRect(s.x+a-2,s.ty+b-2,2,2)}})}
  if(rodando&&!ocupado){const[a,b]=alvo();if(a>=CAMPO[0]&&a<=CAMPO[2]&&b>=CAMPO[1]&&b<=CAMPO[3]){x.fillStyle='#fff3dc';for(const[i,j]of[[0,0],[12,0],[0,15],[12,15]])x.fillRect(a*T+i,b*T+j,4,1);for(const[i,j]of[[0,0],[15,0],[0,12],[15,12]])x.fillRect(a*T+i,b*T+j,1,4)}}
  if(vaga)for(const v of vaga.v){x.fillStyle=Math.sin(v.f*6)>-.4?'#fdf6a8':'#b7c75a';x.fillRect(Math.round(v.x)-1,Math.round(v.y)-9,3,3)}
  if(rodando&&!S.fim&&!ocupado&&!segue()&&!vaga&&(!S.on||pronto(mis())||mis().tipo!=='conta'&&mis().tipo!=='entrega')){const a=Math.round(parN.x)-5,b=Math.round(parN.y)-50+(calmo?0:Math.round(Math.sin(t/260)*2));x.fillStyle='#2b2540';x.fillRect(a,b,11,13);x.fillRect(a+4,b+13,3,2);x.fillStyle='#fff3dc';x.fillRect(a+1,b+1,9,11);x.fillStyle='#f0644b';if(mis().f>=3){x.fillRect(a+2,b+4,3,2);x.fillRect(a+6,b+4,3,2);x.fillRect(a+2,b+5,7,2);x.fillRect(a+3,b+7,5,1);x.fillRect(a+4,b+8,3,1);x.fillRect(a+5,b+9,1,1)}else{x.fillRect(a+4,b+3,3,5);x.fillRect(a+4,b+9,3,2)}}
  if(boia){const o=calmo?0:Math.round(Math.sin(t/200));x.strokeStyle='#fff3dc';x.lineWidth=1;x.beginPath();x.moveTo(S.x+P.dx*8,S.y-16);x.quadraticCurveTo(S.x+P.dx*18,S.y-12,boia.x,boia.y+o);x.stroke();x.fillStyle='#f0644b';x.fillRect(boia.x-2,boia.y-2+o,4,4);x.fillStyle='#fff';x.fillRect(boia.x-2,boia.y-2+o,4,1)}
  // clima: pétalas, folhas, chuva ou neve
  pfx+=dt;if(!calmo&&pfx>.35){pfx=0;if(e!==3)add(X+Math.random()*vw,Y-4,-8-Math.random()*9,13+Math.random()*9,8,e===2?pick(['#dd8543','#f6b85a']):pick(['#ffc4d4','#fff3dc']),'p')}
  x.restore();
  if(rodando&&S.chuva){x.fillStyle=e===3?'#ffffffd0':'#cfeef2a0';for(let i=0;i<vw*vh/900;i++){const v=e===3?28:230,a=((hash(i,5)*vw*3+(calmo?0:t/1000*(e===3?9:-30))-X)%vw+vw)%vw,b=((hash(i,6)*vh*3+(calmo?0:t/1000*v)-Y)%vh+vh)%vh;x.fillRect(a|0,b|0,e===3?2:1,e===3?2:5)}x.fillStyle='#2f486c30';x.fillRect(0,0,vw,vh)}
  // luz do dia
  const po=clamp(1-Math.abs(hora-18)/1.6,0,1),es=clamp((hora-17.6)/2.4,0,1)*.7;
  if(po){x.globalAlpha=po*.3;x.fillStyle='#ff7a4a';x.fillRect(0,0,vw,vh);x.globalAlpha=1}
  if(es){const l=luz.getContext('2d');l.globalCompositeOperation='source-over';l.clearRect(0,0,vw,vh);l.globalAlpha=es;l.fillStyle='#141b4d';l.fillRect(0,0,vw,vh);l.globalAlpha=1;
    const L=[[23.5+9*T,59+15*T-85,34],[23.5+9*T+46,59+15*T-85,34],[30.5*T,14.3*T,42]];L.push(rodando?[S.x,S.y-14,46]:[41.2*T,15.4*T,46]);
    const n=rodando&&!S.fim?nJ():8;for(let i=0;i<n;i++)L.push([43.5*T-32+JANELAS[i][0],14*T+4-168+JANELAS[i][1],20]);if(!rodando||S.fim)L.push([43.5*T,14*T+4-168+22,60]);L.push([22.5*T,9.2*T,36]);if(vaga)for(const v of vaga.v)L.push([v.x,v.y-8,16]);
    l.globalCompositeOperation='destination-out';for(const[a,b,r]of L){const gx=a-X,gy=b-Y;if(gx<-r||gy<-r||gx>vw+r||gy>vh+r)continue;const g=l.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,'#000d');g.addColorStop(.5,'#0006');g.addColorStop(1,'#0000');l.fillStyle=g;l.fillRect(gx-r,gy-r,r*2,r*2)}
    x.drawImage(luz,0,0);x.globalCompositeOperation='lighter';for(const[a,b,r]of L.slice(rodando?4:3)){const gx=a-X,gy=b-Y,g=x.createRadialGradient(gx,gy,0,gx,gy,r*.6);g.addColorStop(0,'#ffb04a66');g.addColorStop(1,'#ffb04a00');x.fillStyle=g;x.fillRect(gx-r,gy-r,r*2,r*2)}
    if(!rodando||(S.fim&&(!cena||feixe))){const ox=43.5*T-X,oy=14*T+4-168+22-Y,an=calmo?2.8:t/2600;for(const o of[0,Math.PI]){const g=x.createRadialGradient(ox,oy,0,ox,oy,330);g.addColorStop(0,'#ffe9a088');g.addColorStop(1,'#ffe9a000');x.fillStyle=g;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(an+o-.13)*340,oy+Math.sin(an+o-.13)*190);x.lineTo(ox+Math.cos(an+o+.13)*340,oy+Math.sin(an+o+.13)*190);x.fill()}x.fillStyle='#fff6cf';x.fillRect(ox-5,oy-4,10,9)}
    x.globalCompositeOperation='source-over'}
  parts=parts.filter(p=>(p.v-=dt)>0&&parts.length<900);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.k)p.vy+=120*dt;if(p.k==='f'){p.vx*=.985;p.vy=p.vy*.985+14*dt}const a=Math.round(p.x-X),b=Math.round(p.y-Y);x.fillStyle=p.c;
    if(p.k==='h'){x.fillRect(a,b,2,2);x.fillRect(a+3,b,2,2);x.fillRect(a,b+1,5,2);x.fillRect(a+1,b+3,3,1);x.fillRect(a+2,b+4,1,1)}else if(p.k==='n'){x.fillRect(a,b+4,2,2);x.fillRect(a+2,b,1,6);x.fillRect(a+3,b,2,2)}else x.fillRect(a,b,2,p.k==='p'?1:2)}
  if(joy){x.fillStyle='#fff3dc55';const a=joy.x/esc_,b=joy.y/esc_;x.beginPath();x.arc(a,b,16,0,7);x.fill();x.fillStyle='#fff3dccc';x.beginPath();x.arc(a+joy.dx*13,b+joy.dy*13,7,0,7);x.fill()}
}

/* ---------- início ---------- */
function entrar(s,novoJogo){ligaSom();S=s;if(est()!==estacaoChao)pintaChao(est());if(novoJogo)conchasDoDia();rodando=true;$('titulo').hidden=true;posiciona();$('hud').hidden=false;hud();salvar();
  if(novoJogo)painel(async()=>{await falar(ELA_N,`${CONFIG.ela.nome}, bem-vinda à Ilha do Farol. A casinha branca é sua, e a horta também.`,['Continuar']);await falar(ELA_N,matchMedia('(pointer:coarse)').matches?'Arraste o dedo na tela para andar. O botão redondo faz tudo o que der para fazer ali.':'Ande com as setas ou WASD. A tecla E faz tudo o que der para fazer ali. Troque de ferramenta com 1 a 5.',['Vamos lá']);await falar(null,`Tem alguém no caminho da praça querendo falar com você.`)})}
const ELA_N={n:CONFIG.ela.nome,f:ELA};
const salvo=ler();if(salvo){$('bcont').hidden=false;$('bnovo').textContent='Novo jogo';$('bnovo').classList.add('b2')}
$('bcont').onclick=()=>entrar(salvo);
$('bnovo').onclick=async()=>{if(salvo&&await falar(null,'Começar de novo apaga o jogo salvo.',['Cancelar','Apagar e começar'])!==1)return;entrar(novo(),true)};
addEventListener('pagehide',salvar);document.addEventListener('visibilitychange',()=>{if(document.hidden){salvar();A?.suspend?.()}else if(rodando)A?.resume?.()});
mede();pintaChao(0);folhaEla.onload=()=>{fatiaEla();requestAnimationFrame(quadro)};folhaEla.src='sprites/ela.png';
window.ilha={get S(){return S},parN,posiciona,vaga:()=>vaga,P,acao,agir,dormir,gato,MOR,alcance,I,ocupado:()=>ocupado};
}
