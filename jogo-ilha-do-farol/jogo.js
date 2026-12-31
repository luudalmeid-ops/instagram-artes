'use strict';
{
const $=i=>document.getElementById(i), T=16, W=GEO.W, H=SALA.H, HM=GEO.H, KEY='ilha-do-farol-1';
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hash=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);
  return(hash(a,b,s)*(1-f)+hash(a+1,b,s)*f)*(1-g)+(hash(a,b+1,s)*(1-f)+hash(a+1,b+1,s)*f)*g};
const arq=p=>window.ARQ?.[p]||p; // na versão de arquivo único, as imagens vêm embutidas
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
const PAR={q:[]},POSEP={},folhaPar=new Image();
// protagonista: sprites/ela.png. Células de 36x38; linhas: baixo, cima, direita, esquerda, poses
const ELA={q:[]},POSE={},folhaEla=new Image();
const fatia=(im,o,po)=>{const f=(i,j)=>{const c=cv(36,38);c.getContext('2d').drawImage(im,-i*36,-j*38);return c};
  o.q=[0,1,2,3].map(j=>[0,1,2,3,4].map(i=>f(i,j)));['pulo','feliz','triste','aceno','cansada','danca','dorme'].forEach((k,n)=>po[k]=f(n%5,4+(n/5|0)))};
const ELAM={q:[]},folhaMao=new Image(),JAL={q:[]},folhaJal=new Image(),JALM={q:[]},folhaJalM=new Image();
function fatiaEla(){fatia(folhaMao,ELAM,{});fatia(folhaJal,JAL,{});fatia(folhaJalM,JALM,{});fatia(folhaEla,ELA,POSE);fatia(folhaPar,PAR,POSEP)}
const posePar=(k,s=1.6)=>{parN.po={k,ate:performance.now()+s*1000}};
let pose=null,parada=0;let turno=null; // expediente na farmácia
const fazPose=(k,s=1.4)=>{if(turno)return;pose={k,ate:performance.now()+s*1000}};
const caoF=[0,1,2].map(f=>spr(36,30,q=>{const c='#3d3744',h='#5b5464',d='#2a2530',m='#c07a40',a=f===1?1:0; // Frederico, doberman
  const y=f===2?3:0;
  if(f===2){q(c,9,14,12,10);q(c,7,18,8,8);q(d,8,22,6,3);q(m,8,25,5,2);q(d,4,23,4,2)}else{q(c,8,12,17,6);q(d,8,16,11,2);q(h,9,12,14,1);q(c,5,9,3,2);q(c,4,7,2,3);q(c,8,17,4,3);
    for(const[x,o]of[[8,a],[12,-a],[20,-a],[23,a]]){q(x===8||x===23?c:d,x+o,17,2,6);q(m,x+o,23,2,3)}}
  q(c,19,11+y*.4,7,8);q(m,23,14,3,3);if(f===2){q(c,20,18,2,6);q(c,23,18,2,6);q(m,20,24,2,3);q(m,23,24,2,3)}
  q(c,21,6,5,7);q('#f0644b',21,11,5,2);q('#ffc857',25,12,1,2);q(c,21,4,8,6);q(h,22,4,5,1);q(c,28,6,5,3);q(m,28,8,5,2);q('#17121c',32,6,2,2);q(m,26,4,2,1);q('#17121c',26,6,2,2);q('#fff',26,6);q(d,21,0,2,5);q(c,24,0,2,4);q(d,24,2,1,2)},'#17121c'));
const caoL=[0,1,2].map(f=>spr(36,30,q=>{const C=['#94491f','#bd6830','#de8d49','#f5b878'],a=f===1?1:0; // Luna, chow chow
  if(f===2){bola(q,13,18,8,C,3)}else{bola(q,10,15,7,C,3);bola(q,16,15,7,C,4)}
  for(const[x,o]of f===2?[[9,0],[18,0],[22,0]]:[[6,a],[11,-a],[17,-a],[22,a]]){q(C[1],x+o,20,4,6);q(C[3],x+o,24,4,2)}
  bola(q,5,9,4,[C[1],C[2],C[3],'#ffd9a6'],5);bola(q,22,12,9,C,7);
  q(C[1],16,2,4,4);q(C[0],17,3,2,2);q(C[1],25,2,4,4);q(C[0],26,3,2,2);
  q(C[3],20,8,9,7);q(C[2],21,7,7,1);q('#2b1a1a',21,9,2,2);q('#2b1a1a',26,9,2,2);q('#fff',21,9);q('#fff',26,9);q('#8a5238',23,11,6,4);q('#2b1a1a',25,11,3,2);q('#55508c',25,15,3,2)},'#4a2412'));
const racaoS=spr(18,18,q=>{q('#2d7f93',3,3,11,13);q('#4fa5b4',3,3,4,13);q('#fff3dc',5,7,7,5);q('#8a5a44',7,9,3,1);q('#8a5a44',6,8,1,3);q('#8a5a44',10,8,1,3)});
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
const pedrona=(v,s)=>spr(26,24,q=>{bola((c,x,y)=>y<21&&q(c,x,y),13,13,10,['#59637a','#78849a','#98a5b5','#c0cbd2'],s);
  if(v==='cobre')for(const[a,b]of[[8,8],[15,12],[10,16],[17,6]]){q('#a3522f',a,b,4,3);q('#ee9a62',a,b,2,2)}
  if(v==='cristal')for(const[a,b,h]of[[7,5,10],[12,1,14],[17,6,9]]){q('#5a86d6',a,b,4,h);q('#a9d4ff',a,b+1,2,h-1);q('#fff',a+1,b,1,3)}});
const pedraG=pedrona('',3),cobreS=pedrona('cobre',5),cristalS=pedrona('cristal',7);
const musgar=(im,pts)=>{const c=cv(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';for(const[a,b,r]of pts)bola((k,i,j)=>{x.fillStyle=k;x.fillRect(i,j,1,1)},a,b,r,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],a);return c};
const pedraM=musgar(pedraG,[[8,6,5],[17,8,4],[12,17,3]]);
const tocoS=spr(26,20,q=>{q('#5a3b3a',5,8,16,9);q('#7d5344',6,8,10,9);q('#5a3b3a',3,14,20,3);q('#d9ac78',5,5,16,5);q('#b57a4e',8,6,10,3);q('#d9ac78',11,7,4,1)});
const galhoS=spr(20,14,q=>{for(let i=0;i<14;i++)q(i%4?'#8a5a44':'#a9784f',3+i,9-(i*.3|0),2,3);q('#8a5a44',10,3,2,5);q('#8a5a44',14,8,3,2);q('#6cab58',11,2,3,2)});
const troncoB=spr(38,20,q=>{q('#5a3b3a',5,6,28,10);q('#7d5344',5,6,28,6);q('#96684f',5,6,28,2);for(let i=9;i<30;i+=6)q('#5a3b3a',i,9,3,1);q('#d9ac78',3,6,5,10);q('#b57a4e',4,9,3,4)}),troncoM=musgar(troncoB,[[15,6,5],[26,7,4],[21,13,3]]);
const matoS=PAL.map((p,e)=>[0,1].map(v=>spr(22,18,q=>{const c=e===2?['#a07f35','#c9a548','#e6cc72']:e===3?['#6f9a8a','#9dc0ae','#dcece2']:['#3f8a4e','#5cab4f','#9ad15f'];
  for(let i=0;i<9;i++){const d=i-4,h=11-Math.abs(d)*1.3+hash(i,v,4)*3|0;for(let k=0;k<h;k++){const f=k/h;q(c[f>.75?2:f>.35?1:0],Math.round(11+d*(1+f*.95)),16-k,f>.6?1:2,1)}}if(v){q(p.fl[0],6,5,2,2);q(p.fl[0],14,7,2,2)}},e===2?'#7a5a2c':e===3?'#4f7a70':'#2a6340')));
const florS=PAL.map((p,e)=>[0,1,2].map(v=>spr(16,16,q=>{const c=[['#f0647b','#ffc857','#b48ae0'],['#f0644b','#fff3dc','#ffc857'],['#dd8543','#c94f7c','#ffc857'],['#8fb8ee','#ffffff','#c9a6ee']][e][v];for(const[a,b]of[[4,5],[9,3],[8,9]]){q('#3f8a4e',a+1,b+2,1,13-b-1);q(c,a,b,3,3);q('#fff3a8',a+1,b+1)}})));
const cogS=spr(16,16,q=>{q('#f2e6d0',5,8,3,6);q('#c9473c',2,4,9,5);q('#e8705e',3,3,6,3);q('#fff',4,5,2,1);q('#fff',8,6,1,1);q('#f2e6d0',11,11,2,3);q('#c9473c',10,9,4,2)});
const covaS=spr(18,12,q=>{q('#8a5a44',2,4,13,5);q('#a16d50',3,3,10,3);q('#5b3a38',6,4,2,4);q('#5b3a38',10,4,2,4);q('#5b3a38',7,5,4,1)},null);
const amoraS=PAL.map(p=>[0,1].map(ch=>spr(26,24,q=>{bola(q,8,14,7,p.c,2);bola(q,17,13,7,p.c,4);bola(q,12,8,6,p.c,6);if(ch)for(const[a,b]of[[5,12],[11,6],[16,10],[9,17],[19,15],[14,14]]){q('#6a2a6e',a,b,3,3);q('#c26ab8',a,b)}})));
const FRUT={manga:['#ffb03a','#e8702e'],goiaba:['#cfe06a','#f08a8a'],caju:['#f0443c','#ffc857'],jabuticaba:['#3a2348','#6f4a86']};
const frutS={};for(const k in FRUT)frutS[k]=PAL.map((p,e)=>{const b=arvore(p.c.map(c=>tom(c,k==='manga'?-.16:k==='caju'?.1:k==='goiaba'?.18:-.06)),{manga:31,goiaba:37,caju:41,jabuticaba:47}[k]);const c=cv(50,60),x=c.getContext('2d');x.drawImage(b,0,0);const f=FRUT[k];
  for(let i=0;i<(k==='jabuticaba'?16:9);i++){const a=k==='jabuticaba'?20+hash(i,3)*9|0:8+hash(i,k.length)*33|0,d=k==='jabuticaba'?41+hash(i,8)*13|0:12+hash(i,k.length+9)*26|0;x.fillStyle='#3a2436';if(k==='jabuticaba')x.fillRect(a-1,d-1,4,4);else{x.fillRect(a-1,d,5,4);x.fillRect(a,d-1,3,6)}x.fillStyle=f[0];x.fillRect(a,d,k==='jabuticaba'?2:3,k==='jabuticaba'?2:4);x.fillStyle=f[1];x.fillRect(a,d+(k==='caju'?3:0),k==='jabuticaba'?1:2,1)}return[b,c]});
const moveis={lanterna:spr(16,28,q=>{q('#4a4560',7,10,2,16);q('#4a4560',4,25,8,2);q('#4a4560',4,2,8,2);q('#ffe39a',5,4,6,6);q('#fffbe0',6,5,2,3);q('#4a4560',4,10,8,1)}),
 banco:spr(34,22,q=>{q('#8a5a44',3,4,28,4);q('#b57a4e',3,4,28,1);q('#8a5a44',3,9,28,3);q('#c99a68',2,13,30,4);q('#6a4338',4,17,3,4);q('#6a4338',27,17,3,4)}),
 vaso:spr(18,24,q=>{q('#d3654a',4,13,10,9);q('#ec8a62',4,13,10,2);q('#93382f',11,15,3,7);for(const[a,b,c]of[[3,6,'#f0647b'],[8,2,'#ffc857'],[12,6,'#b48ae0'],[7,8,'#fff3dc']]){q('#3f8a4e',a+1,b+3,1,11-b);q(c,a,b,4,3)}}),
 fogueira:spr(24,22,q=>{q('#8f8896',3,16,18,4);q('#b5adb5',4,15,4,3);q('#b5adb5',15,15,4,3);q('#6a4338',6,14,12,3);q('#f0644b',8,6,8,9);q('#ffc857',9,8,6,7);q('#fff3a8',11,11,3,4);q('#f0644b',11,2,3,5)}),
 arco:spr(44,52,q=>{for(let a=0;a<=60;a++){const g=Math.PI*(a/60),x=22-Math.cos(g)*17,y=22-Math.sin(g)*18;q('#3f8a4e',x|0,y|0,4,4)}for(let y=22;y<50;y++){q('#3f8a4e',4+(y%3?0:1),y,4,1);q('#3f8a4e',36+(y%3?0:1),y,4,1)}for(let i=0;i<26;i++){const g=Math.PI*(i/25),t=i%4;q(['#f0647b','#ffc4d4','#fff3dc','#ffc857'][t],22-Math.cos(g)*18|0,22-Math.sin(g)*19+(t%2)|0,3,3)}for(let y=25;y<48;y+=6){q('#f0647b',3,y,3,3);q('#ffc4d4',38,y+2,3,3)}})};
const bancadaS=spr(36,28,q=>{q('#6a4338',4,16,4,10);q('#6a4338',28,16,4,10);q('#8a5a44',3,17,30,4);q('#c99a68',2,12,32,5);q('#e6c08a',2,12,32,1);q('#98a5b5',7,8,8,3);q('#78849a',10,6,3,6);q('#f0644b',21,8,3,4);q('#c0cbd2',24,9,7,2)});
const arbusto=PAL.map(p=>spr(20,18,q=>{bola(q,7,11,5,p.c,2);bola(q,12,10,6,p.c,4);q(p.fl[0],6,9,2,2);q(p.fl[0],13,7,2,2);q(p.fl[2],10,12,2,2)}));

function telhado(q,x,y,w,h,inc,cores){for(let j=0;j<h;j++){const d=Math.round((h-j)*inc);for(let i=x+d;i<x+w-d;i++){const k=(i+(j/5|0)*2)%4;q(j%5===4?cores[0]:k===0?cores[1]:k===1?cores[3]:cores[2],i,y+j)}}}
const TELHA=['#93382f','#b34a37','#d3654a','#ec8a62'];
const casaF=(AZ,TT)=>spr(96,86,q=>{ // casinha caiçara: cal branca, esquadria azul, telha de barro
  q('#8b5a4a',70,4,8,14);q('#b57a5e',71,4,3,14);
  q('#f7eddc',10,38,76,44);q('#dccdbb',10,38,76,4);q('#dccdbb',80,38,6,44);q(tom(AZ,-.15),10,75,76,7);q(AZ,10,75,70,2);
  telhado(q,3,10,90,30,.35,TT);q('#7a2f2c',3,40,90,2);
  q(tom(AZ,-.4),40,50,17,32);q(AZ,42,52,13,30);q(tom(AZ,.22),42,52,6,30);q(tom(AZ,-.4),48,52,1,30);q('#ffc857',52,66,2,2);
  for(const x of[17,63]){q(tom(AZ,-.4),x,49,17,17);q('#ffe39a',x+2,51,13,13);q('#fff6cf',x+2,51,6,6);q(tom(AZ,-.4),x+8,51,1,13);q(tom(AZ,-.4),x+2,57,13,1);q('#8a4b36',x-1,66,19,4);q('#f0644b',x+1,64,3,2);q('#46a058',x+5,63,3,3);q('#ffc4d4',x+9,64,3,2);q('#46a058',x+13,63,3,3)}
  q('#cbbba8',37,82,23,3)});
const casa=casaF('#3f8abb',TELHA),TVERDE=['#2a5a5c','#377577','#4c9490','#74b8ab'],TMEL=['#8a5a2a','#b07a35','#d09a48','#eebd6c'],TROXO=['#4f3f6e','#69558e','#8570ab','#a894c9'];
const casasS=[casaF('#d9654a',TVERDE),casaF('#4c9490',TMEL),casaF('#8570ab',TELHA),casaF('#5a9a58',TELHA),casaF('#8a6a55',TROXO),casaF('#3f8abb',TVERDE),casaF('#2d7f93',TMEL)];
const obraS={ // [ruína, pronta]
 ruina:spr(68,46,q=>{q('#8f8896',4,38,60,6);q('#b5adb5',4,38,60,2);for(const[x,h]of[[8,24],[28,14],[56,28]]){q('#6a4338',x,40-h,5,h);q('#8a5a44',x,40-h,2,h)}for(let i=0;i<22;i++){q('#a9784f',14+i,30-(i>>1),3,3);q('#8a5a44',40+i*.7|0,22+i*.7|0,3,3)}q('#a9784f',20,36,26,3);bola(q,12,37,5,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],1);bola(q,48,38,4,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],2)}),
 zuleica:spr(68,58,q=>{for(const x of[5,59]){q('#8a5a44',x,18,4,37);q('#b57a4e',x,18,1,37)}for(let i=0;i<8;i++){const c=['#ffc857','#fff3dc'][i%2];q(c,2+i*8,6,8,13);q(tom(c,-.14),2+i*8,17,8,2);q(c,3+i*8,19,6,3)}q('#8a5a44',4,38,60,5);q('#b57a4e',4,38,60,1);q('#6a4338',7,43,54,12);for(let i=0;i<9;i++)bola(q,10+i*6,35,3,[['#a5262e','#d83a3c','#f0443c','#ff8d74'],IPEA,['#2f6b52','#3f8a57','#5cab5c','#93cf6d']][i%3],i)}),
 bia:spr(70,66,q=>{q('#8f8896',4,54,62,9);q('#b5adb5',4,54,62,2);q('#8fd0c8',6,24,58,30);q('#c9f0e6',6,24,14,30);for(let i=0;i<20;i++)q(i%3?'#a9e0d6':'#d5f3ee',6+i,24-i,58-2*i,1);for(const x of[6,20,34,48,62])q('#fff3dc',x,22,2,32);q('#fff3dc',6,38,58,2);q('#fff3dc',26,4,18,2);for(const x of[12,26,42,56]){bola(q,x,49,4,PAL[0].c,x);q('#f0647b',x-1,45,2,2)}q('#4c9490',30,40,9,14)}),
 rosa:spr(52,46,q=>{for(const[x,c]of[[4,'#ffc857'],[28,'#fff3dc']]){q('#6a4338',x+3,36,3,7);q('#6a4338',x+14,36,3,7);q(c,x,14,20,22);q(tom(c,-.16),x,24,20,1);q(tom(c,-.16),x+16,14,4,22);q('#6a4338',x+7,31,7,2);q('#b34a37',x-1,10,22,4);q('#d3654a',x-1,10,22,1)}for(const[a,b]of[[24,8],[12,4],[40,6]]){q('#ffc857',a,b,3,2);q('#2b2540',a+1,b);q('#fff',a+1,b-1)}}),
 ivo:spr(70,62,q=>{q('#78717d',6,22,58,36);for(let j=0;j<6;j++)for(let i=0;i<7;i++)q(hash(i,j,4)>.5?'#8f8896':'#9f98a5',7+i*8+(j%2)*3,23+j*6,7,5);telhado(q,2,6,66,18,.35,TROXO);q('#59525f',50,0,9,14);q('#2b1a1a',14,34,20,24);q('#f0644b',17,44,14,14);q('#ffc857',19,49,10,9);q('#fff3a8',22,53,4,5);q('#4a4560',42,44,16,5);q('#4a4560',47,49,6,9);q('#98a5b5',42,44,16,1)}),
 lia:spr(68,44,q=>{for(let i=0;i<5;i++){q(i%2?'#a9784f':'#b98a5c',6,22+i*4,54,4);q('#6a4338',6,25+i*4,54,1);q('#e6c08a',58,22+i*4,3,3)}for(const x of[14,46]){q('#fff3dc',x,21,3,21)}q('#6a4338',31,2,3,22);for(let i=0;i<14;i++)q(i%4<2?'#fff3dc':'#f0644b',34,3+i,16-i,1)}),
 tonico0:spr(76,34,q=>{for(let i=0;i<14;i++)q(i<3?'#6a4338':i%4?'#7d5344':'#5a3b3a',6+i,16+i,62-2*i,1);q('#1d3a4a',24,18,7,5);q('#1d3a4a',46,20,9,4);bola(q,16,19,4,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],1)}),
 tonico:spr(76,70,q=>{q('#6a4338',36,4,3,48);for(let i=0;i<36;i++){q('#fff3dc',40,8+i,2+i*.7|0,1);q(i>12&&i<20?'#f0644b':'#f7eddc',40,8+i,i*.7|0,1)}for(let i=0;i<24;i++)q('#e6d8c6',34-(i*.6|0),16+i,i*.6|0,1);for(let i=0;i<14;i++)q(i<3?'#fff3dc':i<6?'#f0644b':'#2d7f93',4+i,51+i,66-2*i,1)})};
const venda=spr(96,84,q=>{
  q('#f4c05d',8,30,80,50);q('#dba046',82,30,6,50);q('#b9713b',8,74,80,6);
  telhado(q,2,6,92,24,.3,['#2a5a5c','#377577','#4c9490','#74b8ab']);q('#234c50',2,30,92,2);
  for(let i=0;i<10;i++){const c=i%2?'#fff3dc':'#f0644b';q(c,8+i*8,33,8,9);q(tom(c,-.12),8+i*8,40,8,2);q(c,9+i*8,42,6,2)}
  q('#8a4b36',39,49,18,31);q('#b5663f',41,51,14,29);q('#ffe39a',43,53,10,10);q('#8a4b36',47,53,1,10);
  for(const x of[14,63]){q('#8a4b36',x,50,20,17);q('#5a3b3a',x+2,52,16,8);['#f0644b','#ffc857','#93cf6d','#f0644b','#ffc857'].forEach((c,i)=>q(c,x+3+i*3,56,2,4));q('#c98a55',x+2,60,16,5)}});
const cruz=(q,x,y,c,n=1)=>{q(c,x+3*n,y,3*n,9*n);q(c,x,y+3*n,9*n,3*n)};
const farmS=spr(96,88,q=>{ // farmácia: parede clara, telha verde e a cruz na fachada
  q('#f3f6ee',9,38,78,46);q('#d5dfd3',81,38,6,46);q('#d5dfd3',9,38,78,3);q('#2f7d5a',9,78,78,6);q('#3f9a6e',9,78,72,2);
  telhado(q,2,12,92,26,.32,TVERDE);q('#234c50',2,38,92,2);
  q('#234c50',36,14,24,24);q('#fff3dc',38,16,20,20);cruz(q,39,17,'#3f9a6e',2);
  for(let i=0;i<13;i++){const c=i%2?'#f3f6ee':'#3f9a6e';q(c,9+i*6,42,6,7);q(tom(c,-.14),9+i*6,48,6,2)}
  q('#234c50',38,52,20,32);q('#8fd0c8',40,54,16,30);q('#c9f0e6',40,54,5,30);q('#234c50',47,54,2,30);q('#ffc857',45,68,1,4);q('#ffc857',50,68,1,4);
  for(const x of[13,63]){q('#234c50',x,53,20,18);q('#c9f0e6',x+2,55,16,14);q('#8a5a44',x+2,65,16,4);['#f0647b','#e8a531','#3f8abb','#5cab5c'].forEach((c,i)=>{q(c,x+3+i*4,60,3,5);q('#fff3dc',x+3+i*4,62,3,1)})}
  q('#cbd3c6',34,84,28,3)});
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
Object.assign(PLANTAS,ERVAS);
for(const k in PLANTAS)ITENS[k]={n:PLANTAS[k].n,v:PLANTAS[k].v,come:18};
const DOCE=['lambari','tilapia','tucunare'],PEIXES=['sardinha','tainha','robalo','peixelua',...DOCE];Object.assign(ITENS,ACHADOS);
function planta(k,e){return spr(20,28,q=>{const v='#3f8a57',l='#7cc765';
  if(e===0){q('#f6e0a8',8,23,2,2);q('#f6e0a8',12,24,2,1);return}
  if(e===1){q(v,9,21,2,5);q(l,7,20,2,2);q(l,11,19,2,2);return}
  if(k==='morango'){bola(q,10,20,5,['#1f6350',v,'#5cab5c',l],1);if(e===3){for(const[a,b]of[[5,20],[12,19],[9,23]]){q('#f0443c',a,b,3,3);q('#ffb0a0',a,b)}}else q('#fff',8,18,2,2)}
  if(k==='abobora'){q(v,4,19,12,3);q(l,5,18,4,2);q(l,12,17,4,3);if(e===3){bola(q,10,20,6,['#b0522b','#dd7a35','#f59b45','#ffc87a'],1);q('#b0522b',8,17,1,7);q('#b0522b',12,17,1,7);q(v,9,12,2,3)}else q('#ffc857',9,17,3,2)}
  if(k==='milho'){const t=e===3?4:11;q(v,9,t,2,26-t);for(let i=0;i<3;i++){q(l,5,t+5+i*5,4,2);q(v,11,t+3+i*5,4,2);q(l,4,t+6+i*5,1,2)}if(e===3){q('#ffc857',11,11,3,7);q('#ffe694',11,11,1,7);q('#e8a531',8,2,4,3)}}
  if(k==='camomila'){bola(q,10,21,5,['#2f6b52',v,'#6fb26a',l],2);if(e===3)for(const[a,b]of[[4,13],[9,10],[13,14]]){q(v,a+2,b+4,1,5);q('#ffffff',a,b+1,5,3);q('#ffffff',a+1,b,3,5);q('#ffc857',a+2,b+2)}}
  if(k==='hortela'){for(const[a,h]of e===3?[[5,13],[9,17],[13,12]]:[[6,7],[11,9]]){q('#1f6350',a+1,26-h,1,h);for(let j=0;j<h-3;j+=4){q('#46a058',a-2,27-h+j,3,3);q('#93cf6d',a+2,26-h+j,3,3);q('#cdeb9a',a+3,26-h+j)}}}
  if(k==='girassol'){const t=e===3?7:14;q(v,9,t,2,26-t);q(l,5,18,4,2);q(l,11,16,4,2);if(e===3){bola(q,10,7,6,IPEA,1);bola(q,10,7,3,['#4b2c2a','#5a3226','#7d4a38','#7d4a38'],1)}else q('#93cf6d',8,12,4,4)}
})}
const PS={};for(const k in PLANTAS)PS[k]=[0,1,2,3].map(e=>planta(k,e));
const corP={sardinha:'#8fb4c9',tainha:'#7e8fb0',robalo:'#9db57a',peixelua:'#cbb3ee',lambari:'#d8d28a',tilapia:'#b08a9a',tucunare:'#e0a832'};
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
 fred:caoF[2],luna:caoL[2],racao:racaoS,mel:spr(16,18,q=>{q('#ffb03a',3,6,10,10);q('#ffd97a',4,7,3,8);q('#fff3dc',5,9,6,4);q('#b57a4e',3,2,10,4)}),moqueca:spr(20,16,q=>{q('#6a3b2a',3,7,14,7);q('#8a5238',3,7,5,7);q('#f08a2e',4,5,12,3);q('#ffd97a',6,5,3,2);q('#f0443c',11,5,2,2);q('#46a058',9,6,2,1);q('#6a3b2a',1,8,2,2);q('#6a3b2a',17,8,2,2)}),salada:spr(18,16,q=>{q('#8fd0c8',3,8,12,6);q('#c9f0e6',3,8,4,6);q('#ffb03a',4,5,4,4);q('#f0443c',8,4,4,4);q('#cfe06a',11,6,3,3)}),bolo:spr(18,16,q=>{q('#e8a531',3,6,12,8);q('#ffd97a',3,6,12,3);q('#c07a2a',3,13,12,1);q('#fff3dc',5,4,8,2)}),presente:spr(18,18,q=>{q('#f0644b',3,7,12,9);q('#ff8d74',3,7,4,9);q('#ffc857',8,7,2,9);q('#ffc857',3,10,12,2);q('#ffc857',5,3,3,4);q('#ffc857',10,3,3,4)}),machado:spr(18,18,q=>{for(let i=0;i<12;i++)q('#b57a4e',3+i,14-i,2,2);q('#98a5b5',10,2,5,6);q('#c0cbd2',14,1,2,8);q('#78849a',9,4,2,2)}),picareta:spr(18,18,q=>{for(let i=0;i<11;i++)q('#b57a4e',3+i,14-i,2,2);for(let i=0;i<7;i++){q('#98a5b5',6+i,2+(i<3?0:i-3>>1),2,2);q('#98a5b5',14-(i<3?0:i-3>>1),4+i,2,2)}q('#c0cbd2',12,3,3,3)}),
 foice:spr(18,18,q=>{for(let i=0;i<6;i++)q('#b57a4e',4+i,14-i,2,2);for(let a=0;a<14;a++){const g=-2.6+a*.22;q('#c0cbd2',9+Math.cos(g)*5|0,8+Math.sin(g)*5|0,2,2)}}),
 madeira:spr(18,18,q=>{q('#8a5a44',3,9,12,4);q('#a9784f',3,9,12,1);q('#e6c08a',3,9,3,4);q('#8a5a44',5,5,11,4);q('#a9784f',5,5,11,1);q('#e6c08a',5,5,3,4)}),pedra:pedra,fibra:spr(16,16,q=>{for(let i=0;i<5;i++)q(i%2?'#5cab4f':'#9ad15f',3+i*2,3+i%3,2,11-i%3);q('#c99a68',3,9,10,2)}),
 musgo:spr(18,16,q=>{bola(q,6,9,4,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],1);bola(q,11,8,5,['#4d7a2c','#6d9c35','#93bf43','#c3df63'],2)}),cobre:spr(16,16,q=>{bola(q,7,8,5,['#7a3a24','#a3522f','#cf7443','#f6ae7c'],2)}),cristal:spr(16,18,q=>{q('#5a86d6',5,3,6,11);q('#a9d4ff',5,4,3,9);q('#fff',6,3,1,5);q('#5a86d6',3,8,2,6)}),
 reliquia:spr(16,18,q=>{q('#c07a2a',4,5,8,9);q('#ffc857',4,5,5,9);q('#c07a2a',6,2,4,3);q('#ffe694',5,6,2,4);q('#2d7f93',7,8,3,3);q('#c07a2a',5,14,6,2)}),
 manga:spr(16,16,q=>{bola(q,7,8,5,['#d0552a','#f08a2e','#ffb03a','#ffd97a'],1);q('#46a058',8,2,4,2)}),goiaba:spr(16,16,q=>{bola(q,7,8,5,['#8fae3f','#b4cf55','#cfe06a','#eaf3a0'],1);q('#f08a8a',5,8,4,3)}),caju:spr(16,18,q=>{bola(q,7,7,4,['#b52a2e','#e0403a','#f0443c','#ff9a7a'],1);q('#8a7a5a',6,12,4,3);q('#46a058',7,1,2,2)}),
 jabuticaba:spr(16,16,q=>{for(const[a,b]of[[3,4],[8,3],[5,9],[10,8]]){q('#3a2348',a,b,4,4);q('#8a68a6',a+1,b+1)}}),amora:spr(16,16,q=>{for(const[a,b]of[[3,5],[8,4],[6,9]]){q('#6a2a6e',a,b,5,4);q('#c26ab8',a+1,b)}q('#46a058',6,2,4,2)}),coco:spr(16,16,q=>{bola(q,7,8,5,['#4b2c2a','#6a4338','#8a5a44','#b57a4e'],1);q('#2b1b1c',6,5);q('#2b1b1c',9,5);q('#2b1b1c',7,7)}),
 cogumelo:cogS,florzinha:florS[0][0],geleia:spr(16,18,q=>{q('#8a3f86',3,6,10,10);q('#c26ab8',4,7,3,7);q('#fff3dc',5,9,6,4);q('#f0644b',3,2,10,4)}),suco:spr(16,18,q=>{q('#ffb03a',4,6,8,10);q('#ffd97a',5,6,2,9);q('#fff3dc',4,4,8,2);q('#f0644b',9,1,1,6)}),...moveis});
for(const k of PEIXES)icones[k]=spr(18,14,q=>{const c=corP[k];q(c,4,4,9,6);q(c,3,5,11,4);q(tom(c,.4),4,8,8,2);q(tom(c,-.2),14,3,2,3);q(tom(c,-.2),14,8,2,3);q('#2b2540',5,6)});
for(const k in PLANTAS){icones[k]=spr(18,18,q=>{
  if(k==='morango'){bola(q,9,9,5,['#a5262e','#d83a3c','#f0443c','#ff8d74'],1);q('#46a058',6,3,6,2);q('#ffe694',7,8);q('#ffe694',11,10)}
  if(k==='abobora'){bola(q,9,10,6,['#b0522b','#dd7a35','#f59b45','#ffc87a'],1);q('#46a058',8,2,2,3)}
  if(k==='milho'){q('#ffc857',7,3,5,11);q('#ffe694',7,3,2,11);q('#46a058',5,9,3,6);q('#46a058',11,9,3,6)}
  if(k==='camomila')for(const[a,b]of[[2,2],[9,4],[5,10]]){q('#ffffff',a+1,b,4,6);q('#ffffff',a,b+1,6,4);q('#ffc857',a+2,b+2,2,2)}
  if(k==='hortela'){q('#1f6350',8,3,2,13);for(const[a,b]of[[3,3],[10,2],[2,8],[10,8]]){q('#3f8a57',a,b,5,4);q('#7cc765',a,b,5,2);q('#cdeb9a',a+1,b)}}
  if(k==='girassol'){bola(q,9,9,7,IPEA,1);bola(q,9,9,3,['#4b2c2a','#5a3226','#7d4a38','#7d4a38'],1)}});
 icones['s_'+k]=(()=>{const c=spr(18,18,q=>{q('#f6e0a8',3,2,12,14);q('#d9bf94',3,2,12,2)});c.getContext('2d').drawImage(icones[k],3,5,12,11);return c})()}
const frasco=(c,t)=>spr(16,18,q=>{q('#8a5a44',6,1,4,3);q('#e9fbf4',5,4,6,2);q(tom(c,-.2),3,6,10,10);q(c,3,6,8,10);q(tom(c,.4),4,7,1,7);q('#fff3dc',5,9,6,5);q(t,7,10,2,3);q(t,6,11,4,1)});
Object.assign(icones,{f_vitamina:spr(16,18,q=>{q('#fff3dc',5,1,6,3);q('#c07a2a',4,4,8,13);q('#e8a531',4,4,6,13);q('#ffc857',5,5,2,11);q('#fff3dc',4,8,8,5);q('#e8a531',7,9,3,3)}),
 f_curativo:spr(18,16,q=>{q('#b34a5e',2,3,14,11);q('#f0647b',2,3,14,9);q('#fff3dc',4,5,10,6);cruz(q,7,4,'#f0443c');q('#ff9db0',2,3,14,1)}),
 f_protetor:spr(14,20,q=>{q('#fff3dc',4,1,6,4);q('#2d6f9a',2,5,10,14);q('#3f8abb',2,5,8,14);q('#8fd8ee',3,6,2,12);q('#ffc857',5,9,5,5);q('#fff3a8',6,10,2,2)}),
 f_pastilha:spr(18,14,q=>{q('#3f8a4e',2,3,14,9);q('#5cab5c',2,3,14,7);q('#a5dc8a',2,3,14,1);q('#ffc857',5,5,3,3);q('#ffc857',10,5,3,3);q('#fff3a8',5,5,1,1);q('#fff3a8',10,5,1,1)}),
 f_tarja:spr(20,14,q=>{q('#cbd3dc',2,2,16,10);q('#ffffff',2,2,16,8);q('#2b2540',2,6,16,3);q('#8570ab',4,3,7,2)})});
Object.assign(icones,{xarope:frasco('#5cab5c','#2f6b52'),soro:frasco('#8fd0c8','#2d7f93'),balsamo:frasco('#8570ab','#4f3f6e'),pomada:spr(18,14,q=>{q('#d9bf94',3,3,12,3);q('#fff3dc',3,3,12,1);q('#4c9490',2,6,14,6);q('#74b8ab',2,6,14,2);q('#fff3dc',8,7,2,4);q('#fff3dc',7,8,4,2)}),cha:spr(18,16,q=>{q('#fff3dc',3,6,9,8);q('#dccdbb',3,12,9,2);q('#ffc857',4,6,7,2);q('#fff3dc',12,8,3,1);q('#fff3dc',14,8,1,4);q('#fff3dc',12,11,3,1);q('#c9f0e6',5,2,1,3);q('#c9f0e6',8,1,1,4)}),caixinha:spr(20,14,q=>{q('#2d7f93',2,3,16,9);for(let i=0;i<4;i++)for(let j=0;j<2;j++)q(['#f0644b','#ffc857','#fff3dc','#93cf6d'][(i+j)%4],3+i*4,4+j*4,3,3)}),cruz:spr(16,16,q=>{q('#3f8a57',2,2,12,12);q('#fff3dc',7,4,2,8);q('#fff3dc',4,7,8,2)})});
Object.assign(icones,{rosas:spr(20,24,q=>{q('#8f2f2a',5,11,10,9);q('#c8452f',6,11,8,10);q('#e8833f',6,11,3,9);q('#a5392c',8,20,4,3);q('#ffc4d4',7,18,6,2);
  for(const[a,b]of[[3,6],[8,3],[13,6],[6,8],[11,8]]){q('#3f8a4f',a-1,b+2,2,3);q('#8c1f33',a,b,5,5);q('#d6304a',a,b,4,4);q('#ff7a86',a+1,b+1,2,1)}q('#fff3dc',2,10,2,1);q('#fff3dc',17,10,1,2)}),
 presente:spr(20,16,q=>{q('#3a2378',2,5,16,10);q('#5a37b0',2,5,16,8);q('#7450cc',2,5,16,2);q('#ffc4d4',9,5,2,10);q('#ffc4d4',2,9,16,1);q('#ffc4d4',6,2,3,3);q('#ffc4d4',11,2,3,3);q('#e58fa8',9,3,2,3)}),
 estrela:spr(16,16,q=>{q('#e8a531',7,1,2,14);q('#e8a531',1,7,14,2);q('#ffc857',5,5,6,6);q('#fffbe0',7,4,2,8);q('#fffbe0',4,7,8,2)}),
 anel:spr(16,16,q=>{q('#6d1f33',2,8,12,7);q('#b5304a',2,8,12,5);q('#fff3dc',4,8,8,2);q('#e8a531',5,3,6,6);q('#fff3dc',7,5,2,3);q('#c9f4ff',6,0,4,3);q('#ffffff',7,0,1,1)})});
const URLS={};const ic=k=>URLS[k]||=icones[k].toDataURL();

/* ---------- mapa ---------- */
const CAM=[[[12,15.5],[12,18.5]],[[12,16.4],[30,17.4]],[[30,16],[30,21]],[[31,19],[39,16]],[[39,16],[43,15]],[[29.5,21],[27.5,28]],[[27.5,28],[27.5,35]],[[20,17],[22,11]],[[43,15],[50,17.2]],[[50,17.2],[57.5,17]]];
const PRACA=[30.5,20.5,4],CAMPO=[7,19,17,25];
const seg=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);return Math.hypot(x-a-u*t,y-b-v*t)};
const doce=(x,y)=>{const[a,b,c,d]=GEO.lago;let m=(Math.hypot((x-a)/c,(y-b)/d)-1)*.8;for(const[w,p]of GEO.rios)for(let i=1;i<p.length;i++)m=Math.min(m,(seg(x,y,...p[i-1],...p[i])-w)/7);return m+(noise(x*.6,y*.6,9)-.5)*.1};
const altura=(x,y)=>{const n=(noise(x*.35,y*.35,3)-.5)*.13;let h=Math.max(1-Math.hypot((x-26)/23.5,(y-20)/15.5)+n,(1-Math.hypot(x-43,y-13)/7.5)*.36+(noise(x*.6,y*.6,5)-.5)*.05);
  for(const[a,b,c,d]of GEO.terra)h=Math.max(h,(1-Math.hypot((x-a)/c,(y-b)/d))*Math.min(c,d)/16+n);return x<52&&y<44?h:Math.min(h,doce(x,y))};
const elip=(x,y,a,b,c,d)=>Math.hypot((x-a)/c,(y-b)/d)<1;
const bio=(x,y)=>x<47&&y<42?'vila':x>99&&y<52?'pedreira':x>93&&y>50?'mangue':elip(x,y,48,68,25,19)?'pomar':'mata';
const dseg=(x,y,[[a,b],[c,d]])=>{const u=c-a,v=d-b,t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);return Math.hypot(x-a-u*t,y-b-v*t)};
CAM.push(...GEO.trilhas);const dcam=(x,y,l=CAM)=>{let m=99;for(const s of l)m=Math.min(m,dseg(x,y,s));return m};
const tipo=[],solido=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=altura(x+.5,y+.5);tipo.push(h<.005?0:h<.11?1:2);solido.push(h<.005)}
const I=(x,y)=>y*W+x,dentro=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const PIER={x0:27,x1:28,y0:33,y1:39};for(let y=PIER.y0;y<=PIER.y1;y++)for(let x=PIER.x0;x<=PIER.x1;x++){tipo[I(x,y)]=5;solido[I(x,y)]=false}
const pontes=[[31,32,97,109,1],[77,78,86,97,0]].map(([a,b,x0,x1,q])=>{const l=[];for(let x=x0;x<=x1;x++)if(tipo[I(x,a)]===0||tipo[I(x,b)]===0)l.push(x);return{y0:a,y1:b,x0:l[0],x1:l[l.length-1],q}});
const abrePonte=p=>{for(let y=p.y0;y<=p.y1;y++)for(let x=p.x0;x<=p.x1;x++){tipo[I(x,y)]=5;solido[I(x,y)]=false}};abrePonte(pontes[1]);const PQ=pontes[0];
const bloco=(a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)solido[I(x,y)]=true};
bloco(10,12,14,14);bloco(28,13,32,15);bloco(42,12,44,13);for(const[x,y]of CASAS)bloco(x,y,x+4,y+2);bloco(FARM.lote[0],FARM.lote[1],FARM.lote[0]+4,FARM.lote[1]+2);for(const k in OBRAS){const[x,y,w,h]=OBRAS[k];if(w)bloco(x,y,x+w-1,y+h-1)}
const cercas=[];for(let x=6;x<=18;x++){if(x<11||x>13)cercas.push([x,18]);cercas.push([x,26])}for(let y=19;y<26;y++)cercas.push([6,y],[18,y]);
for(const[x,y]of cercas)solido[I(x,y)]=true;
const MOR_CASA=[[33.5,18],[25,32],[25,13],[52,57],[95,29],[70,63]];
const coisas=[]; // {img,x,y} ancoradas na base
const por=(img,tx,ty,k)=>{coisas.push({img,x:tx*T+8,y:ty*T+14,k});solido[I(tx,ty)]=true};
por('ipeA',30,20);por('ipeR',22,9);
coisas.push({img:casa,x:12.5*T,y:15*T},{img:venda,x:30.5*T,y:16*T},{img:farolS,x:43.5*T,y:14*T+2,farol:1},{img:farmS,x:(FARM.lote[0]+2.5)*T,y:(FARM.lote[1]+3)*T});
por(caixaCor,16,15);por(caixote,8,16);por(bancadaS,18,14);
CASAS.forEach(([x,y],i)=>coisas.push({img:casasS[i],x:(x+2.5)*T,y:(y+3)*T}));for(const k in OBRAS){const[x,y,w,h]=OBRAS[k];coisas.push({obra:k,img:0,x:(x+(w||4)/2)*T,y:(y+(h||1))*T})}
// dentro da casa: fica numa faixa do mapa abaixo do mar, com câmera própria
const SX=SALA.x,SY=SALA.y;for(let y=HM;y<H;y++)for(let x=0;x<W;x++){const d=x>=SX&&x<SX+SALA.w&&y>=SY&&y<SY+SALA.h;tipo[I(x,y)]=d?6:0;solido[I(x,y)]=!d}
const movel=(img,x,y,w,h)=>{coisas.push({img,x:(x+w/2)*T,y:(y+h)*T-1,s0:1});bloco(x,y,x+w-1,y+h-1)};
const camaS=spr(40,54,q=>{q('#6a4338',2,2,36,14);q('#8a5a44',2,2,36,4);q('#fff3dc',4,12,32,38);q('#ffffff',7,14,12,8);q('#ffffff',21,14,12,8);q('#e6d8c6',7,21,26,1);q('#f0644b',4,25,32,25);q('#ff8d74',4,25,32,4);for(let i=0;i<4;i++)for(let j=0;j<3;j++)q('#ffc857',8+i*7,33+j*5,2,2);q('#6a4338',2,49,36,3)});
const estanteS=spr(36,44,q=>{q('#6a4338',2,2,32,40);q('#4b2f33',4,5,28,34);for(let j=0;j<3;j++){q('#8a5a44',4,14+j*12,28,2);for(let i=0;i<9;i++)q(['#f0644b','#2d7f93','#ffc857','#8570ab','#5cab5c'][(i*3+j)%5],5+i*3,7+j*12+(i%3),2,7-(i%3))}});
const lareiraS=spr(40,48,q=>{q('#8f8896',2,8,36,38);for(let j=0;j<6;j++)for(let i=0;i<5;i++)q(hash(i,j,8)>.5?'#a59eaa':'#b5adb5',3+i*7+(j%2)*2,9+j*6,6,5);q('#8a5a44',0,6,40,4);q('#2b1a1a',10,24,20,22);q('#6a4338',12,42,16,3);q('#ffc857',5,2,3,4);q('#f0647b',31,1,4,5)});
const cozinhaS=spr(68,46,q=>{q('#f7eddc',2,14,64,30);q('#dccdbb',2,40,64,4);q('#8a5a44',2,12,64,4);q('#c99a68',2,12,64,1);q('#4a4560',6,18,20,24);q('#2b2540',9,26,14,11);q('#f0644b',11,31,10,4);q('#98a5b5',7,10,8,2);q('#98a5b5',17,10,8,2);q('#d3654a',8,4,9,6);q('#4a4560',7,4,11,1);for(const x of[29,42,55]){q('#e6d8c6',x,19,10,20);q('#b57a4e',x+7,28,2,2)}q('#8fd0c8',44,11,12,3);q('#98a5b5',49,5,2,7);q('#f0443c',32,8,4,4);q('#ffc857',36,8,4,4)});
const mesaS=spr(36,38,q=>{q('#6a4338',5,26,3,10);q('#6a4338',28,26,3,10);q('#b57a4e',2,10,32,17);q('#d9a878',2,10,32,3);q('#fff3dc',10,12,16,12);q('#f0644b',10,17,16,2);q('#8fd0c8',15,8,5,8);q('#f0647b',14,3,3,4);q('#ffc857',18,2,3,4);q('#3f8a4e',17,6,1,3)});
const plantaS=spr(20,34,q=>{q('#d3654a',5,22,10,10);q('#ec8a62',5,22,10,2);bola(q,6,14,5,PAL[0].c,1);bola(q,13,12,6,PAL[0].c,2);bola(q,9,7,5,PAL[0].c,3)});
movel(camaS,SX+1,SY,2,3);movel(estanteS,SX+4,SY,2,1);movel(lareiraS,SX+7,SY,2,1);movel(cozinhaS,SX+11,SY,4,1);movel(mesaS,SX+11,SY+4,2,2);movel(plantaS,SX+15,SY+2,1,1);
const bancaRem=spr(52,44,q=>{q('#6a4338',4,24,3,18);q('#6a4338',45,24,3,18);q('#8a5a44',4,34,44,2);q('#b57a4e',2,20,48,7);q('#d9a878',2,20,48,2);for(const[x,c]of[[5,'#5cab5c'],[11,'#8570ab'],[17,'#8fd0c8']]){q('#8a5a44',x+1,10,2,2);q(tom(c,-.15),x,12,4,8);q(c,x,12,3,8)}q('#ffc857',30,8,1,12);q('#ffc857',24,9,13,1);q('#ffc857',27,19,7,1);q('#f0c060',22,14,5,2);q('#f0c060',34,14,5,2);q('#e6d8c6',41,14,7,6);q('#fff3dc',41,14,7,2);q('#98a5b5',45,8,2,7);q('#fff3dc',10,28,9,6);q('#3f8a57',14,29,1,4);q('#3f8a57',12,30,5,2);q('#4c9490',26,28,14,6)});
movel(bancaRem,SX+4,SY+4,2,1);movel(plantaS,SX,SY+4,1,1);
const CAMAC=[[SX+1.8,SY+7.2],[SX+4.2,SY+7.2]],TIG=[SX+14,SY+7.4],TIGF=[9.6,17.3];
const salaS=(()=>{const c=cv((SALA.w+2)*T,(SALA.h+5)*T),x=c.getContext('2d'),q=(k,a,b,w=1,h=1)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};x.translate(-(SX-1)*T,-(SY-4)*T);const X=SX*T,Y=SY*T,w=SALA.w*T,h=SALA.h*T;
  q('#4b2f33',X-6,Y-58,w+12,h+64);q('#a9d6cb',X,Y-52,w,52);for(let i=0;i<w;i+=16){q('#9ccabf',X+i,Y-52,8,52)}q('#fff3dc',X,Y-14,w,12);q('#dccdbb',X,Y-14,w,1);q('#8a5a44',X,Y-2,w,2);
  for(let j=0;j<h;j+=8)for(let i=-24;i<w;i+=48){const o=(j/8%2)*24,a=Math.max(0,i+o),b=Math.min(w,i+o+48);if(b<=a)continue;q(['#c08a5c','#c99566','#b98155'][hash(i,j,2)*3|0],X+a,Y+j,b-a,8);q('#a06f48',X+a,Y+j+7,b-a,1);q('#a06f48',X+a,Y+j,1,8)}
  q('#7c2c45',X+6.3*T,Y+3.4*T,4.4*T,3.2*T);q('#b34a5e',X+6.3*T+3,Y+3.4*T+3,4.4*T-6,3.2*T-6);q('#ffc4d4',X+6.3*T+7,Y+3.4*T+7,4.4*T-14,3.2*T-14);q('#b34a5e',X+6.3*T+9,Y+3.4*T+9,4.4*T-18,3.2*T-18);
  for(const[[a,b],k]of[[CAMAC[0],['#24557c','#3f8abb','#a9d4ff']],[CAMAC[1],['#7c2c45','#c94f7c','#ffc4d4']]]){x.fillStyle=k[0];x.beginPath();x.ellipse(a*T,b*T,19,11,0,0,7);x.fill();x.fillStyle=k[1];x.beginPath();x.ellipse(a*T,b*T-1,17,9,0,0,7);x.fill();x.fillStyle=k[2];x.beginPath();x.ellipse(a*T,b*T,12,6,0,0,7);x.fill()}
  q('#8a5a44',X+7*T,Y+h-4,2*T,10);q('#c99a68',X+7*T+2,Y+h-8,2*T-4,8);q('#e6c08a',X+7*T+4,Y+h-6,2*T-8,4);return c})();
const naCasa=()=>S.y>HM*T,VX=VIS.x,VY=VIS.y;
// sala de visitas: uma planta só, vestida com as cores e os objetos do dono
for(let y=VY;y<VY+VIS.h;y++)for(let x=VX;x<VX+VIS.w;x++){tipo[I(x,y)]=6;solido[I(x,y)]=false}
const camaV=c=>spr(40,54,q=>{q('#6a4338',2,2,36,14);q('#8a5a44',2,2,36,4);q('#fff3dc',4,12,32,38);q('#ffffff',11,14,18,8);q('#e6d8c6',10,21,20,1);q(c,4,25,32,25);q(tom(c,.3),4,25,32,4);for(let i=0;i<4;i++)q(tom(c,-.18),4,32+i*5,32,1);q('#6a4338',2,49,36,3)});
const TEMAS={
 zuleica:spr(36,46,q=>{q('#6a4338',2,4,32,40);q('#4b2f33',4,6,28,36);for(let j=0;j<3;j++){q('#8a5a44',4,16+j*12,28,2);for(let i=0;i<4;i++){const c=['#f0644b','#ffc857','#5cab5c','#b57a4e','#c94f7c'][(i*2+j)%5];q('#e9fbf4',5+i*7,8+j*12,5,8);q(c,5+i*7,11+j*12,5,5);q('#d9bf94',5+i*7,7+j*12,5,2)}}}),
 tonico:spr(40,48,q=>{q('#8a5a44',4,38,32,8);q('#b57a4e',4,38,32,2);for(let a=0;a<64;a++){const g=a/64*6.283;q('#8a5a44',19+Math.cos(g)*12|0,19+Math.sin(g)*12|0,3,3);q('#b57a4e',19+Math.cos(g)*12|0,19+Math.sin(g)*12|0,2,1)}for(let a=0;a<8;a++){const g=a/8*6.283;for(let r=3;r<17;r++)q(r>13?'#d9a878':'#6a4338',20+Math.cos(g)*r|0,20+Math.sin(g)*r|0,2,2)}q('#ffc857',18,18,5,5)}),
 bia:spr(36,48,q=>{q('#8a5a44',6,8,2,38);q('#8a5a44',28,8,2,38);q('#8a5a44',17,2,2,8);q('#6a4338',4,36,28,3);q('#fff3dc',5,8,26,27);q('#a9d6cb',7,10,22,12);q('#7bbb60',7,22,22,11);q('#5a2f28',15,13,6,9);q('#e0a37c',16,15,4,4);q('#b5846a',15,21,6,8);q('#3d3744',9,25,4,4);q('#de8d49',23,25,5,4);q('#f0647b',9,31,2,2);q('#ffc857',25,31,2,2)}),
 rosa:spr(38,40,q=>{for(const[x,y,p]of[[2,8,['#b0522b','#dd7a35','#f59b45','#ffc87a']],[20,8,['#8fae3a','#b5c94a','#cfe06a','#eaf5a0']],[11,24,['#a5262e','#d83a3c','#f0443c','#ff8d74']]]){for(let i=0;i<3;i++)bola(q,x+4+i*4,y,3,p,i);q('#b57a4e',x,y+2,16,10);q('#d9a878',x,y+2,16,2);for(let i=0;i<4;i++)q('#8a5a44',x+2+i*4,y+5,1,6)}}),
 ivo:spr(38,40,q=>{q('#6a4338',9,26,20,13);q('#8a5a44',9,26,20,3);q('#4a4560',12,18,14,9);q('#5e587a',4,10,30,9);q('#98a5b5',4,10,30,2);q('#4a4560',1,11,4,4);q('#7d8a9c',18,3,1,7);q('#98a5b5',15,1,3,3);q('#98a5b5',20,1,3,3);q('#c9d3de',17,2,4,3)}),
 lia:spr(40,44,q=>{q('#6a4338',3,28,34,14);q('#8a5a44',3,28,34,3);q('#c9f0e6',3,5,34,24);q('#4fa5b4',5,9,30,18);q('#6fc3cf',5,9,30,3);q('#edd3a0',5,24,30,3);q('#3f8a57',9,15,2,9);q('#5cab5c',11,18,2,6);q('#3f8a57',29,17,2,7);for(const[a,b,c]of[[14,14,'#f0644b'],[22,18,'#ffc857'],[17,21,'#fff3dc']]){q(c,a,b,5,3);q(c,a-2,b,2,1);q(c,a-2,b+2,2,1);q('#2b2540',a+3,b+1)}}),
 par:spr(44,46,q=>{q('#8a5a44',2,2,40,30);q('#d0a06a',4,4,36,26);for(const[a,b,c]of[[6,6,'#8fd8ee'],[17,8,'#ffc4d4'],[29,6,'#cfe06a'],[7,18,'#ffc857'],[29,18,'#a9d4ff']]){q('#fff3dc',a,b,9,9);q(c,a+1,b+1,7,5);q('#f0443c',a+4,b-1,2,2)}q('#f0647b',18,20,3,2);q('#f0647b',22,20,3,2);q('#f0647b',18,21,7,3);q('#f0647b',19,24,5,1);q('#f0647b',20,25,3,1);q('#6a4338',4,36,36,3);q('#6a4338',6,39,3,6);q('#6a4338',35,39,3,6);q('#3f8abb',9,32,8,4);q('#fff3dc',21,33,9,3)})};
const CAMAS_={};for(const k in LARES)CAMAS_[k]=camaV(LARES[k].col);
const vestido=(o,x,y,w,h)=>{coisas.push({vis:o,img:0,x:(x+w/2)*T,y:(y+h)*T-1,s0:1});bloco(x,y,x+w-1,y+h-1)};
vestido(CAMAS_,VX+8,VY,2,3);vestido(TEMAS,VX+1,VY,2,1);movel(estanteS,VX+4,VY,2,1);movel(mesaS,VX+1,VY+4,2,2);movel(plantaS,VX+10,VY+4,1,1);
// farmácia: prateleiras no fundo, balcão no meio, clientes na frente
const FX=FARM.x,FY=FARM.y,BALC=[6.5,5.95],CHEFE={id:'chefe',n:'Seu Anselmo',f:folha({pele:'#d9a077',cabelo:'#d9d3d6',estilo:'curto',roupa:'#eef2f4',saia:'#5e587a',barba:'#d9d3d6'}),x:(FX+9.4)*T,y:(FY+3.4)*T,dir:0,fr:0,anda:0,flip:true};
for(let y=FY;y<FY+FARM.h;y++)for(let x=FX;x<FX+FARM.w;x++){tipo[I(x,y)]=6;solido[I(x,y)]=false}
const pratF=(k,c)=>spr(36,48,q=>{q('#234c50',2,2,32,44);q('#e9f1ea',4,10,28,34);q(c,3,3,30,7);q(tom(c,.35),3,3,30,2);const im=icones['f_'+k];for(let j=0;j<3;j++){q('#8fb3a6',4,20+j*11,28,2);for(let i=0;i<4;i++){const h=6+(i+j)%2;q(tom(c,-.2),5+i*7,20+j*11-h,5,h);q(c,5+i*7,20+j*11-h,4,h);q('#fff3dc',5+i*7,22+j*11-h,4,2)}}});
const armF=spr(20,48,q=>{q('#2b2540',2,2,16,44);q('#5e587a',4,4,12,40);q('#767092',4,4,3,40);q('#2b2540',9,4,1,40);q('#ffc857',11,22,4,5);q('#2b2540',12,24,2,2);q('#f0443c',5,8,10,3)});
const balcF=spr(148,34,q=>{q('#234c50',2,8,144,24);q('#e9f1ea',4,14,140,16);for(let i=0;i<9;i++){q('#d5dfd3',4+i*16,14,1,16)}q('#3f9a6e',4,26,140,4);q('#8a5a44',0,6,148,8);q('#c99a68',0,6,148,5);q('#e6c08a',0,6,148,1);
  q('#4a4560',108,0,16,9);q('#8fd0c8',110,1,8,4);q('#fff3dc',110,6,12,2);q('#e9fbf4',22,1,8,8);q('#f0647b',23,3,6,5);q('#d9bf94',22,0,8,2);q('#ffc857',72,4,6,4);q('#c07a2a',72,7,6,1);q('#ffc857',74,3,2,1)});
for(const k in PRODUTOS){const p=PRODUTOS[k];movel(p.tranca?armF:pratF(k,p.c),FX+p.x,FY,p.tranca?1:2,1)}movel(balcF,FX+2,FY+4,9,1);movel(plantaS,FX,FY+7,1,1);movel(plantaS,FX+12,FY+7,1,1);
const portaDe=id=>{if(id==='farm')return[(FARM.lote[0]+2.5)*T,(FARM.lote[1]+3.7)*T];const[x,y]=CASAS[DONOS.indexOf(id)];return[(x+2.5)*T,(y+3.7)*T]},foraEm=()=>S.vis?portaDe(S.vis):[12.5*T,14*T];
const emCasa=()=>S.t>=20||S.t<6;
// depois das 20h cada um volta para casa; de manhã sai de novo
function recolheMor(){for(const m of MOR){const k=emCasa()?S.vis===m.id?'d':'n':'f';if(m.lug===k||m.lug==null&&k==='f'){m.lug=k;continue}m.lug=k;const[x,y]=k==='f'?[m.ox,m.oy]:k==='d'?[(VX+7)*T,(VY+5)*T]:[-99,-99];m.x=m.hx=x;m.y=m.hy=y;m.vx=m.vy=0;m.dir=0;m.fr=0}
  const k=S.vis==='par'&&emCasa()&&!S.on&&!libera()&&!ajuda()&&!momento()&&!S.fim;if(k&&!parN.lar){parN.lar=true;parN.x=parN.hx=(VX+7)*T;parN.y=parN.hy=(VY+5)*T}else if(!k&&parN.lar){parN.lar=false;if(!segue())posiciona()}}
function desenhaFarm(x,t){const X=FX*T,Y=FY*T,w=FARM.w*T,h=FARM.h*T,q=(k,a,b,c=1,d=1)=>{x.fillStyle=k;x.fillRect(a,b,c,d)};q('#234c50',X-6,Y-58,w+12,h+64);q('#12875a',X,Y-52,w,30);q('#0f7a50',X,Y-52,w,3);q('#e9ebe4',X,Y-22,w,22);q('#ffffff',X,Y-22,w,1);q('#cfd6cc',X,Y-3,w,3);
  for(let j=0;j<h;j+=16)for(let i=0;i<w;i+=16){q((i+j)/16%2?'#e3e9e0':'#c6d8cf',X+i,Y+j,16,16);q('#ffffff30',X+i,Y+j,16,1)}
  q('#2f7d5a',X+4.7*T,Y+5.4*T,3.6*T,1.7*T);q('#3f9a6e',X+4.7*T+2,Y+5.4*T+2,3.6*T-4,1.7*T-4);
  const a=X+6.5*T;q('#234c50',a-13,Y-50,26,26);q('#fff3dc',a-11,Y-48,22,22);q('#3f9a6e',a-3,Y-46,6,18);q('#3f9a6e',a-9,Y-40,18,6);
  q('#234c50',X+5.5*T,Y+h-4,2*T,10);q('#8fd0c8',X+5.5*T+2,Y+h-8,2*T-4,8);q('#c9f0e6',X+5.5*T+4,Y+h-6,2*T-8,2)}
async function entraFarm(){await cortina(()=>{S.vis='farm';S.x=(FX+6.5)*T;S.y=(FY+FARM.h-1.4)*T;P.dir=1;P.dx=0;P.dy=-1;recolheMor();if(segue()){parN.x=S.x+15;parN.y=S.y;comecaTrilha()}pose=null;bolinha=null;bichos=[];poeCaes()});salvar();if(emCasa())aviso('A farmácia está fechada para clientes, mas a porta fica aberta para você.')}
async function guia(m,x,y,v=52){m.guia=1;m.vx=m.vy=0;for(;;){const a=x-m.x,b=y-m.y,d=Math.hypot(a,b);if(d<2){m.x=x;m.y=y;m.fr=0;return}const p=Math.min(d,v*.022);m.x+=a/d*p;m.y+=b/d*p;m.anda+=.16;m.fr=m===parN?1+(m.anda|0)%4:[0,1,0,2][(m.anda|0)%4];if(Math.abs(a)>Math.abs(b)){m.dir=2;m.flip=a<0}else m.dir=b>0?0:1;await espera(22)}}
const livreJa=async()=>{while(ocupado)await espera(60)};
// um cliente por vez: entra, ela pergunta, busca na prateleira e entrega no balcão
async function atende(c,ultimo){const m=c.m==='par'?parN:MOR.find(m=>m.id===c.m),tt=turno;m.x=(FX+6.5)*T;m.y=(FY+8.7)*T;m.dir=1;m.po=null;toca(76,83);await guia(m,(FX+BALC[0])*T,(FY+BALC[1])*T);m.dir=1;
  await livreJa();tt.c=c;tt.m=m;tt.ouviu=false;const pr=new Promise(ok=>tt.ok=ok);if(c.m==='par')await painel(ouve);await pr;
  tt.c=null;tt.m=null;tt.foi=ultimo;await livreJa();const sai=(async()=>{await guia(m,(FX+BALC[0]+1)*T,(FY+7)*T,60);await guia(m,(FX+6.5)*T,(FY+8.8)*T,60);if(c.m==='par'){m.dir=1;posePar('aceno',1);await espera(1000)}devolve(m)})();if(ultimo)await sai;else await espera(500)}
function devolve(m){m.guia=0;m.fr=0;m.vx=m.vy=0;m.dir=0;if(m===parN)return posiciona();m.lug='f';m.x=m.hx=m.ox;m.y=m.hy=m.oy}
async function ouve(){const c=turno.c,m=turno.m;if(c.m!=='par'){await falar(m,c.q);turno.ouviu=true;return}
  await falar(m,CONFIG.par.chega);await falar(ELA_N,'Bom dia! Tem sim. Mas esse só sai com receita.',['Trouxe a receita?']);await falar(m,'Trouxe! Está aqui em algum bolso… Não é este. Nem este. Espera…');await falar(m,'Achei! Estava na minha mão.');
  await falar(null,'Você confere a receita com cuidado. Está tudo certo. Esse fica no armário trancado, no fim das prateleiras.');turno.ouviu=true}
async function entrega(){const c=turno.c,m=turno.m;if(!turno.k)return void await falar(m,c.m==='par'?'Pode ir com calma. Eu espero. Sou bom nisso.':c.q);
  if(turno.k!==c.k)return void await falar(m,`${PRODUTOS[turno.k].n}? Acho que não é isso. É assim: ${c.r}.`);
  turno.k='';toca(71,76);if(c.m==='par'){await falar(m,'Obrigado! Eu ia falar mais uma coisa… Esqueci.');await falar(m,`Ah, lembrei! Eu sou o ${parN.n}. E você é nova aqui, porque eu ia lembrar. Disso eu ia lembrar.`);await falar(ELA_N,`${CONFIG.ela.nome}. Prazer.`,['Volte sempre!','Melhoras com a memória!']);coracoes(m.x,m.y-34);await falar(m,'Volto. Com certeza eu volto.')}
  else{await falar(m,c.fim);turno.ganho+=10;S.moedas+=10;brilho(m.x,m.y-30)}turno.ok()}
async function expediente(fila){turno={k:'',c:null,m:null,ganho:0,n:0,tot:fila.length};pose=null;S.mao='';brilho(S.x,S.y-18);hud();for(let i=0;i<fila.length;i++){turno.n=i+1;await atende(fila[i],i===fila.length-1)}await livreJa();const g=turno.ganho;ocupado++;return g}
const fimTurno=()=>{turno=null;ocupado--;teclas.clear();hud()};
const doBalcao=()=>{S.vis='farm';S.x=(FX+6.5)*T;S.y=(FY+3.6)*T;P.dir=0;P.dx=0;P.dy=1;P.fr=0};
// abertura: S.pro 1 = primeiro dia, 2 = semanas depois, 0 = terminou. Recarregar volta ao começo do trecho.
async function prologo(){
  if(S.pro===1){await painel(async()=>{for(const t of CHEGADA)await falar(ELA_N,t);for(const t of CONTRATO)await falar(CHEFE,t);await falar(CHEFE,'Quando você pode começar?',['Agora mesmo!','Só vou pôr o jaleco.']);await falar(CHEFE,'Está contratada! O jaleco ficou ótimo. Funciona assim: a pessoa conta o problema, você pega na prateleira certa e entrega aqui no balcão.');
    await falar(ELA_N,matchMedia('(pointer:coarse)').matches?'Arraste o dedo na tela para andar. O botão redondo faz tudo o que der para fazer ali.':'Ande com as setas ou WASD. A tecla E faz tudo o que der para fazer ali.',['Vamos lá'])});
    await expediente(CLIENTES.slice(0,3));await falar(CHEFE,'Três clientes e nenhum erro de caixa. Acho que minhas costas podem descansar.');S.pro=2;await cortina(()=>{doBalcao();turno=null});fimTurno();salvar()}
  await painel(async()=>{for(const t of PASSA)await falar(null,t)});
  await expediente([...CLIENTES.slice(3,5),{m:'par',k:'tarja',r:'está na receita'}]);
  await espera(250);await lembranca(-1);S.foto=1;
  await falar(CHEFE,`Engraçado. Anos que o ${parN.n} vem aqui, e nunca ficou para conversar.`);await falar(CHEFE,'Mas vá, por hoje chega! Vá cuidar da sua casinha. A horta está tomada pelo mato, só que a terra é boa. Quando quiser um turno, é só aparecer: depois do farol.');
  S.pro=0;await cortina(()=>{turno=null;chegaCasa()});fimTurno();salvar();await emCasaNova()}
function chegaCasa(){S.vis='';S.x=12.5*T;S.y=16.7*T;P.dir=0;P.dx=0;P.dy=1;for(const m of MOR)devolve(m);parN.guia=0;posiciona()}
const emCasaNova=()=>painel(async()=>{await falar(null,`${CONFIG.ela.nome}, esta casinha branca é sua. A horta também, mas está tomada pelo mato, e você não trouxe nenhuma ferramenta.`);await falar(null,`${CONFIG.cachorros.fred} e ${CONFIG.cachorros.luna} vieram com você. Eles sentem fome, querem carinho, brincadeira e banho.`);await falar(null,`Debaixo da porta tem um bilhete: “Moça da farmácia, hoje é sua folga. Tem praia à direita do píer, e eu guardei um lugar. ${parN.n}.”`)});
async function turnoDoDia(){S.turno=S.dia;const L=CLIENTES.slice();const f=[];while(f.length<3){const c=L.splice(Math.random()*L.length|0,1)[0];if(!f.some(o=>o.m===c.m))f.push(c)}
  await cortina(doBalcao);(async()=>{await livreJa();const g=await expediente(f);await falar(CHEFE,`Belo turno! Você ganhou ${g} moedas. Amanhã tem mais.`);S.t=Math.min(19.5,S.t+2);fimTurno();salvar()})()}
function acaoFarm(){const p=(x,y,r)=>perto((FX+x)*T,(FY+y)*T,r);
  if(turno?.c&&Math.abs(S.x-turno.m.x)<26&&Math.hypot(S.x-turno.m.x,S.y-turno.m.y)<42)return turno.ouviu?[turno.k?'Entregar':'Ouvir de novo',entrega]:['Atender',ouve];
  for(const k in PRODUTOS){const q=PRODUTOS[k],cx=q.x+(q.tranca?.5:1);if(Math.abs(S.x-(FX+cx)*T)<(q.tranca?12:17)&&S.y<(FY+2.3)*T){if(!turno)return[q.tranca?'Ver o armário':`Ver: ${q.n}`,()=>falar(null,q.tranca?'O armário dos remédios com receita. Fica sempre trancado, e a chave fica com você.':`${q.n}. Tudo no lugar, com a data virada para a frente. Foi você que arrumou.`)];
    if(turno.k===k)return['Devolver',()=>{turno.k='';toca(60)}];if(q.tranca&&!(turno.c?.k==='tarja'&&turno.ouviu))return['Armário trancado',()=>aviso('Este só abre com receita conferida.')];return[q.tranca?'Abrir o armário':`Pegar: ${q.n}`,()=>{turno.k=k;toca(67,72)}]}}
  if(!emCasa()&&perto(CHEFE.x,CHEFE.y,22))return['Falar com Seu Anselmo',async()=>{if(turno)return void await falar(CHEFE,'Escute primeiro, pegue depois. Se errar, é só devolver na prateleira.');const pode=S.turno!==S.dia&&S.t<18&&!segue()&&!vaga,o=await falar(CHEFE,pode?'Que bom te ver! O movimento está bom hoje. Quer fazer um turno?':'Que bom te ver! Por hoje o balcão está em dia. Volte amanhã.',pode?['Fazer um turno','Agora não']:['Até logo']);if(pode&&o===0)await turnoDoDia()}];
  if(p(6.5,8.7,17)&&P.dy>0)return['Sair',()=>turno||S.pro?aviso('O turno ainda não acabou.'):porta(false)];
  for(const k in CAES){const c=CAES[k];if(cs(c).seg&&perto(c.x,c.y,18))return[`Cuidar: ${c.n}`,()=>cuidar(c)]}
  return segue()&&perto(parN.x,parN.y,20)?[`Falar com ${parN.n}`,()=>conversar(parN)]:null}
function desenhaVis(x,t){if(S.vis==='farm')return desenhaFarm(x,t);const L=LARES[S.vis],X=VX*T,Y=VY*T,w=VIS.w*T,h=VIS.h*T,q=(k,a,b,c=1,d=1)=>{x.fillStyle=k;x.fillRect(a,b,c,d)};q('#4b2f33',X-6,Y-58,w+12,h+64);q(L.par,X,Y-52,w,52);for(let i=8;i<w;i+=16)q(L.lis,X+i,Y-52,4,52);q('#fff3dc',X,Y-12,w,10);q('#8a5a44',X,Y-2,w,2);
  for(let j=0;j<h;j+=8)for(let i=-24;i<w;i+=48){const o=(j/8%2)*24,a=Math.max(0,i+o),b=Math.min(w,i+o+48);if(b<=a)continue;q(['#b98155','#c08a5c','#b27a50'][hash(i,j,6)*3|0],X+a,Y+j,b-a,8);q('#99683f',X+a,Y+j+7,b-a,1);q('#99683f',X+a,Y+j,1,8)}
  const c=L.tap;q(tom(c,-.3),X+4*T,Y+3.4*T,3.4*T,2.8*T);q(c,X+4*T+3,Y+3.4*T+3,3.4*T-6,2.8*T-6);q(tom(c,.45),X+4*T+7,Y+3.4*T+7,3.4*T-14,2);q(tom(c,.45),X+4*T+7,Y+6.2*T-9,3.4*T-14,2);
  const n=S.t>18.3||S.t<5.5,px=X+6.4*T|0,py=Y-42;q('#8a5a44',px-2,py-2,24,26);q(n?'#1e2a5c':S.chuva?'#8fa9b8':'#8fd8ee',px,py,20,22);q('#fff3dc',px+9,py,2,22);q('#fff3dc',px,py+10,20,2);
  q('#8a5a44',X+4.5*T,Y+h-4,2*T,10);q('#c99a68',X+4.5*T+2,Y+h-8,2*T-4,8)}
async function visita(id){await cortina(()=>{S.vis=id;S.x=(VX+5.5)*T;S.y=(VY+VIS.h-1.4)*T;P.dir=1;P.dx=0;P.dy=-1;recolheMor();if(segue()){parN.x=S.x+15;parN.y=S.y;comecaTrilha()}pose=null;bolinha=null;bichos=[];poeCaes()});salvar();
  const m=id==='par'?parN:MOR.find(m=>m.id===id),ta=id==='par'?parN.lar||segue():emCasa();if(!ta)return aviso(`${m.n} saiu, mas a porta fica aberta para você.`);if(S.vi[id]||id==='par')return aviso(`${m.n} está em casa.`);S.vi[id]=1;await falar(m,'Você veio me visitar! Entra, a casa é sua.');amizade(m,20)}
function acaoVisita(){const p=(x,y,r)=>perto((VX+x)*T,(VY+y)*T,r),L=LARES[S.vis];if(p(5.5,7.7,16)&&P.dy>0)return['Sair',()=>porta(false)];
  for(const m of[...MOR,parN])if(perto(m.x,m.y,19))return[`Falar com ${m.n}`,()=>conversar(m)];
  if(p(2,1.3,19))return[L.o,()=>falar(null,S.fim&&L.f||L.t)];if(p(5,1.3,17))return['Ver a estante',()=>falar(null,S.vis==='par'?'Um livro sobre primeiros socorros, um sobre hortas e um sobre cães. Todos novos. Todos marcados.':'Livros emprestados de toda a vila. Ninguém lembra quem é o dono de qual.')];
  for(const k in CAES){const c=CAES[k];if(cs(c).seg&&perto(c.x,c.y,18))return[`Cuidar: ${c.n}`,()=>cuidar(c)]}return null}
const fixo=solido.slice();
const RET=[...CASAS.map(([x,y])=>[x,y,5,3]),...Object.values(OBRAS).filter(o=>o[2])];
const longe=(x,y)=>RET.every(([a,b,w,h])=>x<a-2||x>a+w+1||y<b-1||y>b+h+2)&&MIS.every(q=>Math.hypot(q.onde[0]-x-.5,q.onde[1]-y-.5)>2.2)&&MOR_CASA.every(q=>Math.hypot(q[0]-x-.5,q[1]-y-.5)>1.8)&&dcam(x+.5,y+.5)>1.7&&Math.hypot(x-30,y-20)>5.5&&!(x>7&&x<21&&y>9&&y<18)&&!(x>4&&x<20&&y>16&&y<28)&&!(x>25&&x<35&&y>9&&y<18)&&!(x>36&&x<50&&y>4&&y<21)&&Math.hypot(x-22,y-9)>2.5;
// objetos da natureza: um por quadro, sempre os mesmos; o que ela colhe fica anotado em S.mundo
const OBJ=new Array(W*H),GRANDE={arv:1,manga:1,goiaba:1,caju:1,jabuticaba:1,coq:1};
const TAB={mata:[['arv',.27],['mato',.1],['galho',.03],['tronco',.018],['cogumelo',.02],['amora',.022],['pedra',.02],['flor',.03],['manga',.008],['jabuticaba',.012],['cova',.003]],
 pomar:[['manga',.035],['goiaba',.035],['caju',.035],['jabuticaba',.025],['arv',.015],['amora',.035],['mato',.14],['flor',.08],['galho',.02],['cova',.004]],
 pedreira:[['pedra',.17],['cobre',.05],['cristal',.014],['mato',.03],['arv',.03],['galho',.02],['cova',.006]],
 mangue:[['arv',.15],['tronco',.035],['mato',.2],['cogumelo',.045],['amora',.02],['pedra',.03],['cova',.006]],
 vila:[['arv',.13],['mato',.07],['flor',.035],['galho',.025],['pedra',.025],['amora',.015],['goiaba',.012]],
 areia:[['coq',.055],['pedra',.02],['cova',.012],['galho',.012]],campo:[['mato',.15],['galho',.05],['pedra',.05]]};
for(let y=1;y<HM-1;y++)for(let x=1;x<W-1;x++){const i=I(x,y),t=tipo[i];if(fixo[i]||t===0||t===5)continue;const campo=x>=CAMPO[0]&&x<=CAMPO[2]&&y>=CAMPO[1]+1&&y<=CAMPO[3];if(!campo&&!longe(x,y))continue;
  if(Math.abs(y-31.5)<3&&x>PQ.x0-4&&x<PQ.x1+4)continue;
  let r=hash(x,y,77),k=null;for(const[n,p]of TAB[campo?'campo':t===1?'areia':bio(x,y)]){if(r<p){k=n;break}r-=p}if(!k)continue;
  if(GRANDE[k]){let ok=true;for(let b=-2;b<=0&&ok;b++)for(let a=-2;a<=2;a++)if(GRANDE[OBJ[I(x+a,y+b)]?.k]||coisas.some(c=>c.k&&Math.abs(c.x/T-x)<2.5&&Math.abs(c.y/T-y)<2)){ok=false;break}if(!ok)k=t===1?null:'mato'}
  if(!k)continue;const h=hash(x,y,31);OBJ[i]={k,x,y,v:h*6|0,m:k==='tronco'||(k==='arv'||k==='pedra')&&h<({mangue:.6,mata:.28,vila:.15}[bio(x,y)]||.08)}}
const alcance0=()=>{for(let i=0;i<W*H;i++)solido[i]=fixo[i]&&tipo[i]!==5||!!OBJ[i]&&!COLETA[OBJ[i].k].solto};alcance0();
const alcance=new Uint8Array(W*H);{const f=[[12,16]];alcance[I(12,16)]=1;while(f.length){const[x,y]=f.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=I(x+a,y+b);if(dentro(x+a,y+b)&&!alcance[i]&&!solido[i]){alcance[i]=1;f.push([x+a,y+b])}}}}
const praia=[];for(let i=0;i<W*H;i++)if(tipo[i]===1&&alcance[i])praia.push([i%W,i/W|0]);

const BL=256;let estacaoChao=0;const blocos=new Map();
const TONS=PAL.map((p,e)=>({vila:p.g.map(rgb),pomar:p.g.map(c=>rgb(tom(c,.07))),mata:p.g.map(c=>rgb(tom(c,-.1))),mangue:(e===3?['#7f9a8c','#8faa98','#a5bcaa']:e===2?['#7d7a45','#8d8a50','#9f9b5e']:['#55784c','#648956','#769a62']).map(rgb),pedreira:(e===3?['#a3aab4','#b8bec6','#d2d8dd']:['#8f8a8c','#a39d9c','#b9b2ad']).map(rgb)}));
function pintaBloco(bx,by){const e=estacaoChao,p=PAL[e],w=BL,ox=bx*BL,oy=by*BL,c=cv(w,w),x=c.getContext('2d'),im=x.createImageData(w,w),fo=[0,1,2].map(()=>x.createImageData(w,w));let tem=false;
  const ar=['#e2c08a','#edd3a0','#f6e2b8'].map(rgb),ca=['#b98d63','#cba277','#dab78c'].map(rgb),pc=['#f7eddc','#e6d8c6','#3f7f96','#357086'].map(rgb),esp=rgb('#e9fbf4'),ras=rgb('#6fcabf'),mol=rgb('#c9a673'),lama=['#5e4a40','#6d574a','#7d6656'].map(rgb);
  const put=(d,i,c,a=255)=>{d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=a};
  const G=66,hA=new Float32Array(G*G),hC=new Float32Array(G*G),X0=ox/T,Y0=oy/T,perto_=CAM.filter(([[a,b],[c,d]])=>Math.max(a,c)>X0-3&&Math.min(a,c)<X0+19&&Math.max(b,d)>Y0-3&&Math.min(b,d)<Y0+19);
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){hA[j*G+i]=altura(X0+i/4,Y0+j/4);hC[j*G+i]=perto_.length?dcam(X0+i/4,Y0+j/4,perto_):99}
  const le=(m,i,j)=>{const a=i>>2,b=j>>2,u=(i&3)/4,v=(j&3)/4,k=b*G+a;return(m[k]*(1-u)+m[k+1]*u)*(1-v)+(m[k+G]*(1-u)+m[k+G+1]*u)*v};
  for(let j=0;j<w;j++)for(let i=0;i<w;i++){const gi=ox+i,gj=oy+j,X=gi/T,Y=gj/T,o=(j*w+i)*4,a=le(hA,i,j);
    if(a<=0){if(a>-.1)for(let f=0;f<3;f++){const l=.014+f*.012+noise(X*2,Y*2,f)*.012;if(-a<l&&-a>l-.012){put(fo[f].data,o,esp,235);tem=true}else if(-a<.05){put(fo[f].data,o,ras,170);tem=true}else if(-a<.085)put(fo[f].data,o,ras,75)}continue}
    let k;const r=hash(gi,gj,1),m=noise(X*1.3,Y*1.3,2);
    if(a<.1+m*.03)k=a<.018?mol:ar[r>.94?0:m+r*.25>.75?2:1];
    else{const n3=noise(X*3,Y*3,7)-.5,B=bio(X+n3*2.4,Y+(m-.5)*3),g=TONS[e][B];k=g[m*.8+noise(X*.4,Y*.4,6)*.5+r*.12>.78?2:m+r*.3>.45?1:0];
      if(B==='mangue'&&noise(X*.5,Y*.5,12)>.62)k=lama[m+r*.3>.7?2:r>.3?1:0];
      const dp=Math.hypot(X-PRACA[0],Y-PRACA[1]),dc=le(hC,i,j)+n3*.5;
      if(dc<.95)k=dc>.85?ca[0]:ca[r>.93?0:m+r*.3>.62?2:1];
      if(dp<PRACA[2]){const onda=Math.sin((gi+Math.sin(gj/5)*5)/5)>.1;k=dp>PRACA[2]-.22?pc[1]:pc[(onda?0:2)+(r>.75?1:0)]}}
    put(im.data,o,k)}
  x.putImageData(im,0,0);const esps=tem?fo.map(d=>{const c=cv(w,w);c.getContext('2d').putImageData(d,0,0);return c}):null;
  x.translate(-ox,-oy);const q=(c,a,b,ww=1,hh=1)=>{x.fillStyle=c;x.fillRect(a,b,ww,hh)},tx0=bx*16,ty0=by*16;
  for(let ty=ty0-1;ty<ty0+17;ty++)for(let tx=tx0-1;tx<tx0+17;tx++){if(!dentro(tx,ty))continue;const t=tipo[I(tx,ty)],r=hash(tx,ty,21);
    if(t===5){const X=tx*T,Y=ty*T,pv=tx<=PIER.x1&&ty<42;if(pv)for(let k=0;k<4;k++){q('#a9784f',X,Y+k*4,16,3);q('#c99a68',X,Y+k*4,16,1);q('#6a4338',X,Y+k*4+3,16,1);if(!k)q('#6a4338',tx===PIER.x0?X-3:X+15,Y,4,9)}
      else{for(let k=0;k<4;k++){q('#a9784f',X+k*4,Y,3,16);q('#c99a68',X+k*4,Y,1,16);q('#6a4338',X+k*4+3,Y,1,16)}const cima=tipo[I(tx,ty-1)]!==5;q('#6a4338',X,cima?Y-2:Y+14,16,3);q('#c99a68',X,cima?Y-2:Y+14,16,1);q('#6a4338',X+5,cima?Y-6:Y+10,4,8)}continue}
    if(t!==2||dcam(tx+.5,ty+.5,perto_)<1.5||Math.hypot(tx-30,ty-20)<5)continue;const B=bio(tx,ty),a=tx*T+(r*97%10|0),b=ty*T+(r*331%10|0),horta=tx>=CAMPO[0]&&tx<=CAMPO[2]&&ty>=CAMPO[1]&&ty<=CAMPO[3];
    if(B==='pedreira'){if(r<.3){q('#77717a',a,b,4,2);q('#cfc9c6',a,b,3,1)}continue}
    if(r<.4){q(p.c[2],a,b+1,1,3);q(p.c[2],a+2,b,1,4);q(p.c[2],a+4,b+1,1,3)}else if(r>.86&&!horta&&B!=='mangue'){const c=p.fl[(r*1000|0)%3];q(p.c[1],a+1,b+3,1,2);q(c,a,b+1,3,1);q(c,a+1,b,1,3);q('#e8a531',a+1,b+1)}}
  for(const[a,b]of cercas){if(a<tx0-1||a>tx0+16||b<ty0-1||b>ty0+16)continue;const X=a*T,Y=b*T,hor=b===18||b===26;q('#0002',X+4,Y+13,9,2);if(hor){q('#a9784f',X,Y+4,16,2);q('#a9784f',X,Y+9,16,2)}else{q('#a9784f',X+7,Y,2,16)}q('#6a4338',X+5,Y+1,6,13);q('#c99a68',X+6,Y+1,4,12);q('#e6c08a',X+6,Y+1,4,2)}
  if(!S.ponte)for(const[a,d]of[[PQ.x0,0],[PQ.x1,1]])for(const b of[31,32]){const X=a*T,Y=b*T;for(let k=0;k<3-(b-31);k++){q('#8a5a44',X+(d?12-k*4:k*4),Y+(k?1:0),3,15);q('#a9784f',X+(d?12-k*4:k*4),Y+(k?1:0),1,15)}q('#6a4338',X+(d?12:0),Y+(b===31?-6:12),4,8)}
  return{c,esps}}
const pegaBloco=(a,b)=>{const k=a+b*100;let v=blocos.get(k);if(v){blocos.delete(k);blocos.set(k,v);return v}v=pintaBloco(a,b);blocos.set(k,v);if(blocos.size>42)blocos.delete(blocos.keys().next().value);return v};
const pintaChao=e=>{estacaoChao=e;blocos.clear()};
const COPAS=PAL.map((p,i)=>[arvore(p.c,i*3+1),arvore(p.c.map(c=>tom(c,-.08)),i*3+20)]),COPASM=COPAS.map(l=>l.map(c=>musgar(c,[[23,46,5],[25,54,4],[14,24,5],[34,22,4]])));
const imgDe=(o,e,s,mus)=>{const k=s==='toco'?'toco':o.k,ch=s==='vazio'?0:1;return k==='toco'?tocoS:k==='arv'?(mus?COPASM:COPAS)[e][o.v%2]:k==='pedra'?(mus?pedraM:pedraG):k==='cobre'?cobreS:k==='cristal'?cristalS:k==='tronco'?(mus?troncoM:troncoB):k==='galho'?galhoS:k==='mato'?matoS[e][o.v%2]:k==='flor'?florS[e][o.v%3]:k==='cogumelo'?cogS:k==='cova'?covaS:k==='amora'?amoraS[e][ch]:k==='coq'?coqueiro:frutS[k][e][ch]};
const agua=[0,1,2,3].map(f=>{const c=cv(64,64),x=c.getContext('2d');x.fillStyle='#2f93a6';x.fillRect(0,0,64,64);
  for(let i=0;i<26;i++){const a=hash(i,1)*64|0,b=hash(i,2)*64|0,l=3+hash(i,3)*6|0,k=(f+i)%4;x.fillStyle=i%3?'#3ba3b3':'#287f95';x.fillRect(a+k,b,l,1);x.fillRect(a+k+1-64,b,l,1);if(k===0&&i%4===0){x.fillStyle='#a6e6dc';x.fillRect(a,b,2,1)}}return c});

/* ---------- estado ---------- */
const novo=()=>({v:2,m:0,on:false,base:{},ini:1,ct:{},dia:1,t:6,moedas:40,ganho:0,en:100,x:12.5*T,y:16.7*T,bag:{},sem:{},kit:false,ofer:0,pro:0,turno:0,foto:0,pra:1,foto2:0,mo:0,moDia:0,mao:'',hor:{},pres:{},conchas:[],chuva:false,fim:false,sel:'morango',fer:3,carinho:0,falou:{},mundo:{},musgo:{},pos:{},up:{},ponte:false,ped:{},sentou:0,af:0,oi:0,dei:0,am:{},deiM:{},vq:{},obras:{},festa:false,rastro:'par',cor:[],tig:2,mel:0,vis:'',vi:{},cura:0,curaDia:0,diag:0,caes:{fred:{fome:70,car:60,bri:55,lim:90,seg:false},luna:{fome:70,car:60,bri:55,lim:90,seg:false}}});
let S=novo(),rodando=false,ocupado=0,som=true;
const est=()=>Math.floor((S.dia-1)/5)%4, noite=()=>S.t>=18.5;
const NOMEF={enxada:'uma enxada',regador:'um regador',machado:'um machado',picareta:'uma picareta',foice:'uma foice'};
const completa=()=>!!CONFIG.completa; // false: história em 4 momentos (momentos.js); true: as 15 missões (historia.js)
// cena da história esperando por ela: praia, namoro, estrelas ou casamento. Uma por dia.
const momento=()=>S.pro||S.on||S.fim?null:S.pra>0?MOM[0]:completa()||S.dia<=S.moDia?null:MOM[S.mo+1]||null;
const chegou=()=>completa()?S.m>0:!S.pra; // já passou da abertura
const nLemb=()=>EXTRA().filter(e=>e[2]).length+(S.fim?1:0);
const ajuda=()=>!S.kit&&!momento()&&chegou()&&(S.vq.zuleica?.n||0)>0; // já tem sementes, falta a horta
const naMao=()=>turno?turno.k&&'f_'+turno.k:quer('carta')&&feito('carta')?'carta':mostra&&mostra.ate>performance.now()?mostra.k:S.mao&&S.bag[S.mao]?S.mao:'';let mostra=null;
const coracao=()=>Math.min(10,Math.floor(S.af/75));
const libera=()=>completa()&&!S.fim&&!momento()&&(S.kit||S.m<1)&&S.af>=AFIN[S.m],custo=k=>Math.round(PLANTAS[k].custo*(S.obras.zuleica?.75:1));
const mis=()=>MIS[S.m],fase=()=>S.fim?4:completa()?mis().f:S.pra?0:Math.min(4,S.mo+2),nJ=()=>completa()?Math.round(S.m*8/14):S.pra?0:Math.min(7,2+S.mo*2);
const soma=k=>S.ct[k]=(S.ct[k]||0)+1,feito=k=>(S.ct[k]||0)-(S.base[k]||0);
const preco=k=>Math.round(ITENS[k].v*(fase()>=3?1.2:1)),quer=k=>S.on&&!S.fim&&mis().k===k;
const salvar=()=>{if(rodando)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ler=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.v===1){delete d.cartas;d.fim=false;d.v=2;d.y=16.7*T;d.x=12.5*T}if(d&&d.kit==null)d.kit=true;if(d&&d.pra==null){d.pra=d.fim?0:1;d.foto2=d.fim?1:0}if(d&&!CONFIG.completa){d.on=false;if(d.mo==null)d.fim=false}if(d&&d.foto==null)d.foto=d.pro?0:1;if(d&&d.af==null)d.af=AFIN[d.m||0];return d&&d.v===2?{...novo(),...d}:null}catch(e){return null}};
const chv=i=>i%W+','+(i/W|0),sit=i=>{const e=S.mundo[i];return e&&e.d>S.dia?e.e:''};
const ob=i=>{const o=OBJ[i];return!o||S.pos[i]||S.hor[chv(i)]||sit(i)==='sumiu'?null:o};
const temMusgo=i=>OBJ[i]?.m&&!(S.musgo[i]>S.dia)&&sit(i)!=='toco';
const atualiza=i=>{const o=ob(i);solido[i]=fixo[i]&&tipo[i]!==5||!!S.pos[i]||!!o&&!COLETA[o.k].solto};
function refazMundo(){for(const k in S.mundo)if(S.mundo[k].d<=S.dia)delete S.mundo[k];for(const k in S.musgo)if(S.musgo[k]<=S.dia)delete S.musgo[k];if(S.ponte&&tipo[I(PQ.x0,31)]!==5){abrePonte(PQ);blocos.clear()}for(const k in S.pos)if(fixo[k]){mais(S.pos[k]);delete S.pos[k]}for(const k in S.hor){const[a,b]=k.split(',').map(Number);if(fixo[I(a,b)])delete S.hor[k]}for(let i=0;i<W*H;i++)atualiza(i);if(!livre(S.x,S.y)){S.x=12.5*T;S.y=16.7*T}}
const mais=(k,n=1)=>{S.bag[k]=(S.bag[k]||0)+n;if(S.bag[k]<=0)delete S.bag[k]};
function conchasDoDia(){S.conchas=[];const L=praia.filter(p=>[...MOM,...MIS].map(q=>q.onde).every(([x,y])=>Math.hypot(p[0]+.5-x,p[1]+.6-y)>2)),v=L.filter(p=>p[0]<47&&p[1]<42);for(let i=0;i<34;i++)S.conchas.push(pick(i<7?v:L))} // longe de onde ele espera, para não atrapalhar a conversa

const P={dir:0,flip:false,fr:0,anda:0,dx:0,dy:1};
const MOR=[
 {id:'zuleica',n:'Dona Zuleica',f:folha({pele:'#a9714f',cabelo:'#d9d3d6',estilo:'cacheado',roupa:'#c94f7c',saia:'#6b4a86',avental:1}),x:33.5,y:18,
  fala:['Terra boa é igual conversa boa: não adianta ter pressa.','Fecho a venda só quando dá sono. E sono eu nunca tenho.','Abóbora demora, mas paga o esforço. Anota aí.','Se plantar girassol, me traz um? A venda anda sem cor.']},
 {id:'tonico',n:'Seu Tonico',f:folha({pele:'#c98d64',cabelo:'#efe9e2',estilo:'curto',roupa:'#3f6fa8',saia:'#4b4a5e',barba:'#efe9e2',chapeu:'#ffc857'}),x:25,y:32,
  fala:['O mar conta tudo. O problema é que conta baixinho.','De noite aparece peixe-lua no píer. Raro que só.','Eu cuidava do farol. Um dia ele apagou, e ninguém achou o motivo.','Peixe a gente não puxa. A gente convence.']},
 {id:'rosa',n:'Rosa',f:folha({pele:'#8f5a3f',cabelo:'#5a2f3a',estilo:'longo',roupa:'#e8a531',saia:'#4a7a4e',chapeu:'#e6c08a',avental:1}),x:52,y:57,
  fala:['Balançar a árvore é de graça. Agradecer também.','Fruta volta em três dias. Pressa não amadurece manga.','Amora mancha a roupa e alegra o dia.','Com amora na oficina você faz geleia. Experimenta.']},
 {id:'ivo',n:'Ivo',f:folha({pele:'#d9a077',cabelo:'#8a4b36',estilo:'curto',roupa:'#6d6785',saia:'#4b3a38',barba:'#8a4b36'}),x:95,y:29,
  fala:['A pedreira fica do outro lado. A ponte caiu na última cheia.','Cobre bom é o que brilha laranja na pedra.','Uma pessoa sozinha não levanta aquela ponte. Duas, quem sabe.','Pedra com musgo? Tira o musgo primeiro, ele vale dinheiro.']},
 {id:'lia',n:'Lia',f:folha({pele:'#e8b48c',cabelo:'#2f2430',estilo:'longo',roupa:'#4fa5b4',saia:'#24557c'}),x:70,y:63,
  fala:['Na lagoa o peixe é outro. Tucunaré briga bonito.','Se vir um X no chão, cava. Eu já achei cada coisa.','Os passarinhos fogem se você corre. E você sempre corre.','De manhã a lagoa parece vidro.']},
 {id:'bia',n:'Bia',f:folha({pele:'#7f5139',cabelo:'#2f2430',estilo:'cacheado',roupa:'#4c9490',saia:'#e8a531'}),x:25,y:13,
  fala:['Estou desenhando todas as folhas da ilha. Faltam umas nove mil.','Já reparou no ipê rosa aqui atrás? De noite ele brilha.','Dizem que o farol acende com lembrança, não com óleo.','Quando chove eu danço. Recomendo.']}];
for(const m of MOR)Object.assign(m,{x:m.x*T,y:m.y*T,ox:m.x*T,oy:m.y*T,hx:m.x*T,hy:m.y*T,dir:0,fr:0,anda:0,vx:0,vy:0,esp:Math.random()*3});
const parN={id:'par',n:CONFIG.par.nome,f:PAR,x:20*T,y:16.8*T,hx:20*T,hy:16.8*T,dir:0,fr:0,anda:0,vx:0,vy:0,esp:1};
const CAES={fred:{id:'fred',im:caoF,mod:1},luna:{id:'luna',im:caoL,mod:.8}};for(const k in CAES)Object.assign(CAES[k],{n:CONFIG.cachorros[k],x:0,y:0,hx:0,hy:0,vx:0,vy:0,esp:1,anda:0,flip:false,sent:0});
const cs=c=>S.caes[c.id],feliz=c=>{const e=cs(c);return(e.fome+e.car+e.bri+e.lim)/4},perdida=c=>c.id==='luna'&&quer('luna')&&feito('luna')<1;
let hist=[],bolinha=null;
function poeCaes(){hist=[];let i=0;for(const k in CAES){const c=CAES[k],e=cs(c);c.vx=c.vy=0;if(perdida(c)){let m=1e9,q=0;for(let n=0;n<W*HM;n++)if(alcance[n]&&tipo[n]===2){const d=Math.hypot(n%W-64,(n/W|0)-36);if(d<m){m=d;q=n}}e.seg=false;c.hx=(q%W+.5)*T;c.hy=((q/W|0)+.6)*T}
    else if(e.seg){c.hx=S.x+(i?16:-16);c.hy=S.y+2}else if(naCasa()||S.t>=20){c.hx=CAMAC[i][0]*T;c.hy=CAMAC[i][1]*T+4}else{c.hx=(i?14.8:10.6)*T;c.hy=17*T}c.x=c.hx;c.y=c.hy;i++}}
const late=c=>{if(!A)return;const g=c.id==='fred'?[150,120]:[260,215];nota(g[0],A.currentTime,.12,.16,'sawtooth');nota(g[1],A.currentTime+.14,.13,.14,'sawtooth')};
function passoCaes(dt){const u=hist[hist.length-1];if(!u||Math.hypot(S.x-u[0],S.y-u[1])>=3){hist.push([S.x,S.y]);if(hist.length>70)hist.shift()}
  const h=dt/34;let i=0;for(const k in CAES){const c=CAES[k],e=cs(c),r=S.chuva&&!naCasa()?6:1.2;e.fome=Math.max(0,e.fome-h*3.6*c.mod);e.car=Math.max(0,e.car-h*3);e.bri=Math.max(0,e.bri-h*3.2/c.mod);e.lim=Math.max(0,e.lim-h*r);i++;
    if(!perdida(c)&&e.fome<50&&S.tig>0&&!bolinha){S.tig--;e.fome=Math.min(100,e.fome+50);aviso(`${c.n} comeu da tigela.`)}
    if(bolinha?.c===c){const alvo_=bolinha.volta?[S.x+P.dx*12,S.y+4]:[bolinha.x,bolinha.y],a=alvo_[0]-c.x,b=alvo_[1]-c.y,d=Math.hypot(a,b);if(!bolinha.volta&&bolinha.z>0){}
      if(d<6){if(!bolinha.volta){bolinha.volta=true;late(c)}else{bolinha=null;e.bri=Math.min(100,e.bri+40);e.car=Math.min(100,e.car+8);coracoes(c.x,c.y-20);soma('brinca');toca(76,81);aviso(`${c.n} trouxe a bolinha!`)}}
      else{const v=Math.min(d,150*dt);c.x+=a/d*v;c.y+=b/d*v;c.anda+=dt*13;c.flip=a<0;c.mv=.1;if(bolinha.volta){bolinha.x=c.x+(c.flip?-14:14);bolinha.y=c.y-6}}continue}
    if(e.seg){const p=hist[Math.max(0,hist.length-1-(segue()?20:7)-i*5)],a=p[0]-c.x,b=p[1]-c.y,d=Math.hypot(a,b);if(d>4){const v=Math.min(d,(d>60?230:112)*dt);c.x+=a/d*v;c.y+=b/d*v;c.anda+=dt*10;if(Math.abs(a)>1)c.flip=a<0;c.mv=.1;c.sent=0}else c.sent+=dt}
    else{vagueia(c,dt,naCasa()?26:58,24);if(c.vx||c.vy)c.mv=.1,c.sent=0;else c.sent+=dt}}
  for(const k in CAES)CAES[k].mv=(CAES[k].mv||0)-dt;if(bolinha&&!bolinha.volta){bolinha.vz-=220*dt;bolinha.z=Math.max(0,bolinha.z+bolinha.vz*dt)}
  const f=CAES.fred;faro-=dt;if(cs(f).seg&&!naCasa()&&faro<0){faro=2;if(feliz(f)>50)busca:for(let r=1;r<8;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const X=Math.floor(S.x/T)+a,Y=Math.floor(S.y/T)+b,n=I(X,Y);if(dentro(X,Y)&&Y<HM&&OBJ[n]?.k==='cova'&&ob(n)&&!farejou[n]){farejou[n]=1;late(f);farol_={i:n,t:9};aviso(`${f.n} farejou algo enterrado aqui perto!`);break busca}}}
  if(farol_&&((farol_.t-=dt)<0||!ob(farol_.i)))farol_=null}
let faro=0,farejou={},farol_=null;
const barras=e=>[['Comida','fome'],['Carinho','car'],['Brincadeira','bri'],['Banho','lim']].map(([n,k])=>`<div class="nec"><span>${n}</span><i><b style="width:${e[k]}%;${e[k]<35?'background:var(--coral)':''}"></b></i></div>`).join('');
function cuidar(c){return new Promise(ok=>{const e=cs(c),r=S.bag.racao||0,B=[['car','Fazer carinho',1],['com',`Dar ração (${r})`,r>0],['bri','Jogar a bolinha',!naCasa()],['ban','Dar banho',e.lim<75],['seg',e.seg?'Ficar aqui':'Vir comigo',1]];
  abre(`<div class="caixa" role="dialog"><div class="cao"><img src="${ic(c.id)}" alt=""><div><h2>${esc(c.n)}</h2>${barras(e)}</div></div><div class="op">${B.map(([k,t,v],i)=>`<button class="bt ${i?'b2':''}" data-k="${k}" ${v?'':'disabled'}>${t}</button>`).join('')}<button class="bt b2" id="xf">Fechar</button></div></div>`,'fala');
  const f=()=>{fecha();ok()};fechar=f;$('xf').onclick=f;foca();veu.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;f();
    if(k==='car'){e.car=Math.min(100,e.car+30);coracoes(c.x,c.y-20);toca(76,79);late(c)}
    if(k==='com'){mais('racao',-1);e.fome=Math.min(100,e.fome+50);coracoes(c.x,c.y-20);toca(60,64);aviso(`${c.n} comeu tudo.`)}
    if(k==='bri'){if(e.fome<12)return aviso(`${c.n} está com fome demais para brincar.`);let d=88;while(d>20&&!livre(S.x+P.dx*d,S.y+P.dy*d))d-=8;bolinha={c,x:S.x+P.dx*d,y:S.y+P.dy*d,z:14,vz:70,volta:false};late(c)}
    if(k==='ban'){e.lim=100;e.bri=Math.max(0,e.bri-5);for(let i=0;i<18;i++)add(c.x+(Math.random()-.5)*30,c.y-Math.random()*18,(Math.random()-.5)*8,-9,1.6,pick(['#ffffff','#c9f0e6','#a9d4ff']),'p');toca(83,86,88);aviso(`${c.n} ficou cheiroso${c.id==='luna'?'. Quer dizer, cheirosa.':'.'}`)}
    if(k==='seg'){if(!e.seg&&e.fome<12)return aviso(`${c.n} senta e olha para a tigela. Está com fome.`);e.seg=!e.seg;if(!e.seg){c.hx=c.x;c.hy=c.y}else late(c);aviso(e.seg?`${c.n} vai com você.`:`${c.n} fica aqui.`)}
  })})}

// companhia: refaz o caminho dela, cada vez mais de perto
let trilha=[];const segue=()=>S.on&&!S.fim&&!!mis().segue;
function comecaTrilha(){trilha=[];const n=Math.max(1,Math.round(Math.hypot(S.x-parN.x,S.y-parN.y)/3));for(let i=0;i<=n;i++)trilha.push([parN.x+(S.x-parN.x)*i/n,parN.y+(S.y-parN.y)*i/n])}
function acompanha(dt){const u=trilha[trilha.length-1];if(!u||Math.hypot(S.x-u[0],S.y-u[1])>=3)trilha.push([S.x,S.y]);const d=[13,11,9,8,7][fase()];
  if(trilha.length>d){const p=trilha[trilha.length-1-d];trilha=trilha.slice(-d-1);const a=p[0]-parN.x,b=p[1]-parN.y;if(a||b){if(Math.abs(a)>Math.abs(b)){parN.dir=2;parN.flip=a<0}else parN.dir=b>0?0:1}parN.x=p[0];parN.y=p[1];parN.anda+=dt*9;parN.ate=.12}
  parN.ate-=dt;parN.fr=parN.ate>0?1+(parN.anda|0)%4:0}
function posiciona(){const casa_=[15.5,16.8],o=momento()?momento().onde:S.fim||ajuda()?casa_:S.on||libera()?mis().onde:[[20,16.8],[31,23],[29,30.6],[20.4,12.4]][S.dia%4];Object.assign(parN,{hx:o[0]*T,hy:o[1]*T,vx:0,vy:0,fr:0,dir:0});
  if(segue()){parN.x=S.x+14;parN.y=S.y;comecaTrilha()}else{parN.x=parN.hx;parN.y=parN.hy}
  poeCaes()}

/* ---------- som: trilha original gerada na hora ---------- */
let A,mestre,prox=0,passo=0,mot=[0,2,4,2];
function ligaSom(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(!A)try{A=new(window.AudioContext||window.webkitAudioContext)();mestre=A.createGain();mestre.gain.value=som?.5:0;mestre.connect(A.destination);prox=A.currentTime+.1}catch(e){A=null}A?.resume?.()}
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
function pistaTxt(){if(turno){const c=turno.c;return`Farmácia: cliente ${turno.n} de ${turno.tot}\n${!c?turno.n===turno.tot&&turno.foi?'Todo mundo atendido.':'Espere no balcão.':!turno.ouviu?`${turno.m.n} chegou. Atenda no balcão.`:c.m==='par'?`Pegue a caixa no armário trancado${turno.k==='tarja'?' e entregue':''}.`:`${turno.m.n}: ${c.r}.`}`}if(S.pro)return'';if(S.fim&&!ajuda()&&!Object.values(S.vq).some(v=>v.on))return'';if(vaga)return`Vaga-lumes: ${vaga.n} de ${vaga.q.n}\nFaltam ${Math.ceil(vaga.s)} segundos`;const mo_=momento();if(mo_&&!(S.vq[S.rastro]?.on))return`${mo_.t}\n${parN.n} ${mo_.pista}`;if(ajuda())return`Falta a horta\n${parN.n} está em frente à sua casa e quer falar com você.`;const rid=S.vq[S.rastro]?.on?S.rastro:S.on?'par':Object.keys(S.vq).find(k=>S.vq[k].on);if(rid&&rid!=='par'){const m=MOR.find(m=>m.id===rid);return`${vAtual(rid).t}\n${vPronto(rid)?`Pronto! Volte e fale com ${m.n}.`:vTxt(rid)}`}if(!S.on&&!completa()&&S.dia<=S.moDia&&!S.fim&&!naCasa())return`Um dia de cada vez\n${emCasa()?'':'Cuide da ilha e ajude quem tem um balão na cabeça. '}${parN.n} volta amanhã: quando quiser, vá dormir.`;if(!S.on){const v=MOR.find(m=>vAtual(m.id)),c=libera()?` ${parN.n} também quer te ver, ${mis().lugar}.`:'';if(naCasa())return'';if(completa()&&S.m<1&&!S.kit)return`O moço da farmácia\n${parN.n} está ${mis().lugar}. Vá conversar.`;if(emCasa())return`Já é noite\nOs moradores estão em casa. Bata na porta ou vá dormir.`;if(v)return'';if(!c)return`Um dia de cada vez\nConverse com ${parN.n} e leve um presente.`}const q=mis(),c=`Fase ${q.f+1}: ${FASES[q.f].n}\n`;
  if(!S.on)return c+`${parN.n} está ${q.lugar}. Vá conversar.`;
  if(pronto(q)&&!q.segue)return c+`Pronto! Fale com ${parN.n}, ${q.lugar}.`;
  return c+q.dica+(q.tipo==='conta'&&q.n>1?` (${feito(q.k)} de ${q.n})`:q.tipo==='entrega'?` (${txtLeva(q)})`:'')+(q.prazo?` Dias restantes: ${resta(q)}.`:'')}
const EXTRA=()=>[[CONFIG.encontro,'f_tarja',S.foto],[CONFIG.praia,'concha',S.foto2],...(completa()?[]:[[CONFIG.namoro,'rosas',S.mo>0],[CONFIG.estrela.lembranca,'estrela',S.mo>1]])];
function lembranca(i,bt='Guardar'){const[t,x,foto]=i<0?EXTRA()[-1-i][0]:CONFIG.lembrancas[i];return new Promise(ok=>{toca(69,74,78,81);
  abre(`<div class="caixa carta lemb" role="dialog"><div><img src="${foto?esc(arq(foto)):ic(i<0?EXTRA()[-1-i][1]:MIS[i].ic)}" class="${foto?'foto':''}" alt="${foto?esc(t):''}"><h2>${esc(t)}</h2><p>${esc(x)}</p><button class="bt">${bt}</button></div></div>`,'escuro');
  const im=veu.querySelector('.foto');const larga=()=>{if(im.naturalWidth<im.naturalHeight*1.2||im.classList.contains('larga'))return;im.classList.add('larga');im.insertAdjacentHTML('afterend','<small>Toque na imagem para ampliar.</small>');im.onclick=()=>{const z=document.createElement('div');z.id='zoom';z.append(im.cloneNode());z.firstChild.className='';z.onclick=()=>z.remove();document.body.append(z)}};if(im){im.onload=larga;if(im.complete&&im.naturalWidth)larga()}
  const f=()=>{fecha();ok()};fechar=f;veu.querySelector('button').onclick=f;foca()})}
const cortina=async f=>{$('noite').style.opacity=1;await espera(520);f();hud();await espera(150);$('noite').style.opacity=0;await espera(350)};
async function concluir(){const q=mis(),i=S.m;olha(parN);if(q.leva)for(const k in q.leva)mais(k,-q.leva[k]);
  fazPose('feliz',2);if(q.f>=3)coracoes((S.x+parN.x)/2,S.y-36);toca(71,74,78,83);
  for(const f of q.fim)await falar(parN,f);
  await lembranca(i);S.moedas+=20+q.f*15;S.af+=20;S.m++;S.on=false;S.rastro='';const nova=mis().f;
  if(nova!==q.f){await papel(...CONFIG.cartas[q.f]);await papel(`Fase ${nova+1}: ${FASES[nova].n}`,`${FASES[nova].b}\n\nDificuldade: ${FASES[nova].dif}.`,'Continuar')}
  await cortina(posiciona);salvar();if(i===13)await falar(null,'As oito janelas do farol estão acesas.')}
const depois=async()=>{if(segue()&&pronto(mis()))await concluir()};
const espP=async ms=>{const f=performance.now()+ms;while(performance.now()<f&&!corre)await espera(Math.min(30,ms))};let corre=false;
async function andaPar(x,y,v){for(;;){const a=x-parN.x,b=y-parN.y,d=Math.hypot(a,b);if(d<2||corre){parN.x=x;parN.y=y;parN.fr=0;return}const p=Math.min(d,v*.022);parN.x+=a/d*p;parN.y+=b/d*p;parN.anda+=.2;parN.fr=1+(parN.anda|0)%4;if(Math.abs(a)>Math.abs(b)){parN.dir=2;parN.flip=a<0}else parN.dir=b>0?0:1;await espera(22)}}
async function oferta(){S.ofer=1;for(const f of ['Conseguiu as sementes? Boa! Agora, essa horta… tem mais mato que horta.','E você ia limpar com o quê? Com a mão?'])await falar(parN,f);
  if(await falar(parN,'Eu tenho ferramentas e a manhã livre. Quer uma ajuda?',['Quero!','Agora não'])!==0){posePar('triste',1);return void await falar(parN,'Sem problema. A oferta fica de pé: é só me chamar.')}
  await mutirao()}
async function mutirao(){corre=false;const acelera=()=>{corre=true};
  await cortina(()=>{$('hud').hidden=true;cena={x:12.5*T,y:21.5*T};S.mao='';S.x=9.5*T;S.y=18.3*T;P.dir=0;P.dx=0;P.dy=1;P.fr=0;pose=null;parN.x=13*T;parN.y=18.3*T;parN.dir=2;parN.flip=true;parN.fr=0;parN.po=null;for(const k in CAES)if(!perdida(CAES[k])){const c=CAES[k];cs(c).seg=false;c.x=c.hx=(k==='fred'?7.4:6)*T;c.y=c.hy=18.2*T;c.flip=false;c.sent=9}});
  addEventListener('pointerdown',acelera);addEventListener('keydown',acelera);aviso('Toque na tela para acelerar.');
  const L=[],ganho={};for(let y=CAMPO[1]+1;y<=CAMPO[3];y++)for(let x=CAMPO[0];x<=CAMPO[2];x++){const i=I(x,y);if(ob(i))L.push(i)}
  let n=0;while(L.length){L.sort((a,b)=>Math.hypot((a%W+.5)*T-parN.x,((a/W|0)+.6)*T-parN.y)-Math.hypot((b%W+.5)*T-parN.x,((b/W|0)+.6)*T-parN.y));const i=L.shift(),o=OBJ[i],q=COLETA[o.k],x=(i%W+.5)*T,y=((i/W|0)+.7)*T,l=parN.x<x?-1:1;
    await andaPar(x+l*13,y+1,150+n*6);parN.dir=2;parN.flip=l>0;
    for(let g=0;g<(o.k==='pedra'?2:1);g++){parN.usa={k:q.f,b:0};await espP(130);parN.usa.b=1;treme[i]=.22;poeira(x,y-4,o.k==='pedra'?'#c0cbd2':o.k==='mato'?'#9ad15f':'#c99a68');if(!corre)toca(o.k==='pedra'?57+g*3:o.k==='mato'?70:45);await espP(110)}
    parN.usa=null;S.mundo[i]={d:99999,e:'sumiu'};atualiza(i);for(const k in q.d)ganho[k]=(ganho[k]||0)+q.d[k];if(++n===5)fazPose('feliz',1.2)}
  for(let x=9;x<=14;x++){await andaPar((x+.5)*T,20.9*T,170);parN.dir=0;parN.usa={k:'enxada',b:1};S.hor[x+',21']={w:false,c:null,a:0};poeira((x+.5)*T,21.7*T,'#8a5a44');if(!corre)toca(45+x%3);await espP(130)}parN.usa=null;
  await andaPar(12.5*T,19.6*T,150);await andaPar(11*T,18.3*T,130);removeEventListener('pointerdown',acelera);removeEventListener('keydown',acelera);corre=false;
  parN.dir=2;parN.flip=true;P.dir=2;P.flip=false;P.dx=1;P.dy=0;S.x=9.6*T;S.t=Math.min(20,S.t+1.5);
  for(const k in ganho)mais(k,ganho[k]);S.mao='';
  await falar(parN,'Pronto! Agora dá para chamar isto de horta. Já deixei seis canteiros abertos.');await falar(parN,'E fica com as ferramentas. Eu tenho outras, e estas já gostaram de você.');
  for(const k of['enxada','regador','machado','picareta','foice']){mostra={k,ate:performance.now()+800};toca(71,76);aviso(`Você ganhou ${NOMEF[k]}!`);await espera(720)}mostra=null;S.kit=true;S.fer=2;
  S.af+=75;parN.cor=performance.now()+2600;posePar('feliz',2.6);fazPose('feliz',2);coracoes(parN.x,parN.y-34);toca(67,71,74,79,83);await espera(1500);
  $('hud').hidden=false;cena=null;P.dir=0;hud();await falar(null,`${parN.n} ganhou um coração! Agora vocês têm ${coracao()} de 10. Escolha as sementes na barra e plante nos canteiros.`);parN.hx=parN.x;parN.hy=parN.y;salvar()}
// ---------- dia de praia ----------
let castelo=null;
const casteloS=[1,2,3,4].map(n=>spr(34,32,q=>{const a='#d9b277',b='#edd3a0',c='#b98d63';const torre=(x,y,w,h)=>{q(c,x-1,y,w+2,h);q(a,x,y,w,h);q(b,x,y,w/2|0,h);for(let i=0;i<w;i+=3){q(c,x+i-1,y-3,2,3);q(b,x+i,y-3,1,3)}};
  q(c,2,27,30,4);q(b,3,26,28,4);if(n===1){q(c,9,20,16,7);q(a,10,19,14,8);q(b,10,19,7,8)}if(n>1)torre(5,17,8,11);if(n>2){torre(21,17,8,11);q(a,13,21,8,7);q(c,15,23,4,5)}if(n>3){torre(12,11,10,12);q('#6a4338',16,1,1,8);q('#f0644b',17,1,6,4);q('#ffc4d4',7,22,3,2);q('#ffc4d4',24,22,3,2);q(c,15,24,4,4)}}));
async function convitePraia(){for(const f of PRAIA.convite)await falar(parN,f);if(await falar(parN,'Bora?',['Bora!','Agora não'])!==0){await falar(parN,PRAIA.recusa);return false}await falar(parN,PRAIA.aceita);await diaDePraia();return true}
// palco das cenas: tudo aqui respeita o botão "Pular cena"
let pula=false,enfeites=[],ceu=null;
const w=async ms=>{const f=performance.now()+ms;while(performance.now()<f&&!pula)await espera(Math.min(40,ms))};
// anda qualquer um (ela, ele ou um cachorro) até um ponto, em quadros
const vai=async(m,x,y,v=88)=>{const h=m===S?P:m,cao=!!m.im;x*=T;y*=T;let u=performance.now();if(m===S)pose=null;if(m===parN)m.po=null;for(;;){const a=x-m.x,b=y-m.y,d=Math.hypot(a,b);if(d<2||pula){m.x=x;m.y=y;if(cao)m.mv=0;else h.fr=0;return}const t=performance.now(),p=Math.min(d,v*Math.min(.05,(t-u)/1000));u=t;m.x+=a/d*p;m.y+=b/d*p;if(cao){m.mv=1;m.sent=0;if(Math.abs(a)>2)m.flip=a<0}else{h.anda+=p*.1;h.fr=1+(h.anda|0)%4;if(Math.abs(a)>Math.abs(b)){h.dir=2;h.flip=a<0}else h.dir=b>0?0:1}await espera(16)}};
const poe=(m,x,y,dir=0,flip=false)=>{const h=m===S?P:m;m.x=x*T;m.y=y*T;h.dir=dir;h.flip=flip;h.fr=0;if(m.im){m.mv=0;m.sent=9}if(m===parN)m.po=null};
const lados=()=>{P.dir=2;P.flip=S.x>parN.x;parN.dir=2;parN.flip=parN.x>S.x;P.fr=parN.fr=0};
const leg=t=>{if(!pula)aviso(t)};
async function emCena(f){pula=false;const bt=document.createElement('button');bt.className='bt pular';bt.textContent='Pular cena';bt.onclick=()=>{pula=true};try{await f(()=>document.body.append(bt))}finally{bt.remove();castelo=null}}
async function clarao(){const n=$('noite');n.style.background='#fff';n.style.opacity=1;toca(88,93);await espera(calmo?0:260);n.style.opacity=0;await espera(calmo?0:420);n.style.background=''}
async function diaDePraia(){
  const jato=(de,pa,n=16)=>{const l=pa.x>de.x?1:-1;for(let i=0;i<n;i++)add(de.x+l*8,de.y-9,l*(38+Math.random()*46),-34-Math.random()*44,.75,pick(['#e9fbf4','#8fd8ee','#6fcabf','#ffffff']));if(!pula)toca(76+(Math.random()*8|0))};
  const espirra=(m,n=22)=>{for(let i=0;i<n;i++)add(m.x+(Math.random()-.5)*14,m.y-2,(Math.random()-.5)*80,-40-Math.random()*50,.7,pick(['#e9fbf4','#8fd8ee','#ffffff']));if(!pula)toca(64,71)};
  const [fred,luna]=[CAES.fred,CAES.luna];
  await emCena(async mostraBt=>{
  await cortina(()=>{$('hud').hidden=true;mostraBt();S.chuva=false;S.mao='';S.vis='';pose=null;bolinha=null;segura=false;S.t=10;cena={x:PRAIA.centro[0]*T,y:PRAIA.centro[1]*T};cam.x=cena.x-vw/2;cam.y=cena.y-vh/2;for(const c of[fred,luna])cs(c).seg=false;poe(S,43.4,31.7,2,true);poe(parN,43.3,32.5,2,true);poe(fred,44.6,31.6);poe(luna,45,32.6);fred.flip=luna.flip=true});
  // 1. corrida até a água
  leg('Já!');if(!pula)toca(67,72,76);
  await Promise.all([(async()=>{await vai(S,38.4,32.2,100);await vai(S,36.6,34.2,90);espirra(S);fazPose('pulo',1.1)})(),(async()=>{await w(120);await vai(parN,39.2,32.7,84);await vai(parN,38.4,34.2,76);espirra(parN)})(),(async()=>{await w(260);await vai(fred,40.2,32.2,96)})(),(async()=>{await w(480);await vai(luna,41.4,32.5,60)})()]);
  leg(`${CONFIG.ela.nome} chegou primeiro!`);late(fred);await w(1000);
  // 2. guerra de água
  pose=null;lados();for(let i=0;i<6;i++){const[a,b]=i%2?[parN,S]:[S,parN];jato(a,b);await w(260);if(b===S)fazPose('pulo',.45);else posePar('pulo',.45);await w(230)}
  pose=null;lados();for(let i=0;i<3;i++){jato(S,parN,20);jato(parN,S,20);await w(220)}fazPose('feliz',1.1);posePar('feliz',1.1);espirra(S);espirra(parN);await w(1100);
  // 3. castelo de areia
  S.t=13;await Promise.all([(async()=>{await vai(S,38.6,32.6);await vai(S,39.2,32.7)})(),(async()=>{await vai(parN,39.4,32.4);await vai(parN,41.6,32.7)})(),vai(fred,43.2,31.6,70),vai(luna,44.4,32.9,60)]);lados();castelo={x:40.4*T,y:33*T,n:0};
  for(let n=1;n<=4;n++){poeira(castelo.x,castelo.y-6,'#edd3a0');castelo.n=n;if(!pula)toca(60+n*3);const m=n%2?S:parN;if(m===S)fazPose('pulo',.35);else posePar('pulo',.35);await w(620)}
  pose=null;lados();fazPose('feliz',1);posePar('feliz',1);leg('O castelo mais bonito da ilha.');await w(1300);
  luna.flip=true;await vai(luna,40.5,32.9,105);castelo=null;for(let i=0;i<3;i++)poeira(40.4*T+(i-1)*8,32.7*T,i%2?'#d9b277':'#edd3a0');late(luna);if(!pula)toca(48,43);leg(`${luna.n} também quis ajudar.`);fazPose('triste',.8);posePar('triste',.8);await vai(luna,37.4,32.4,105);await w(800);fazPose('feliz',1);posePar('feliz',1);await w(1000);
  // 4. pega-pega com os cachorros
  S.t=15.5;const V=[[41.8,31.8],[43.4,32.2],[42.2,33.2],[40.6,32.4],[38.4,32.2],[39.6,31.9],[41.6,32.4]],anel=async(m,at,v)=>{await w(at);for(const[a,b]of V)await vai(m,a,b,v)};
  await Promise.all([anel(S,0,98),anel(parN,330,96),anel(fred,620,100),anel(luna,900,92)]);
  await vai(parN,40.6,32.4,100);lados();leg('Peguei!');fazPose('pulo',.9);posePar('pulo',.9);coracoes((S.x+parN.x)/2,S.y-36);await w(1000);fazPose('danca',1.6);posePar('danca',1.6);if(!pula)toca(67,71,74,76,79);await w(1700);
  // 5. pôr do sol, os quatro olhando o mar
  await Promise.all([vai(parN,40.1,32.6,50),vai(S,41,32.6,50),vai(fred,38.6,32.6,50),vai(luna,42.7,32.6,50)]);pose=null;parN.po=null;P.dir=0;P.dx=0;P.dy=1;parN.dir=0;fred.sent=luna.sent=9;fred.flip=false;luna.flip=true;
  for(let i=0;i<40&&!pula;i++){S.t=15.5+i*.06;await w(45)}S.t=17.9;if(!pula)toca(60,64,67,71);await w(700);coracoes(40.55*T,32.6*T-38);await w(1200)
  });
  pose=null;parN.po=null;await falar(parN,PRAIA.foto);await clarao();
  await lembranca(-2);S.foto2=1;S.pra=0;S.moDia=S.dia;S.af+=20;await falar(null,PRAIA.volta);posePar('dorme',3);cena=null;await dormir();$('hud').hidden=false;hud()}
// ---------- pedido de namoro ----------
const caesEm=(a,b,c,d,fl)=>{for(const[m,x,y]of[[CAES.fred,a,b],[CAES.luna,c,d]]){cs(m).seg=false;poe(m,x,y);m.flip=!!fl}};
const petalas=(n=14)=>{if(!calmo)for(let i=0;i<n;i++)add(cam.x+Math.random()*vw,cam.y+Math.random()*vh*.5,-6-Math.random()*10,14+Math.random()*12,6,pick(['#ffc4d4','#f0647b','#fff3dc']),'p')};
function abraco(l=1){parN.x=S.x+l*11;parN.y=S.y;lados();parN.po=null;pose=null;coracoes(S.x+l*5,S.y-36);coracoes(S.x+l*9,S.y-40)}
async function pedidoNamoro(){for(const f of NAMORO.convite.slice(0,-1))await falar(parN,f);if(await falar(parN,NAMORO.convite.at(-1),NAMORO.ops)!==0){await falar(parN,NAMORO.recusa);return true}await falar(parN,NAMORO.espera);
  await emCena(async mostraBt=>{
    await cortina(()=>{$('hud').hidden=true;mostraBt();S.chuva=false;S.mao='';S.vis='';pose=null;bolinha=null;segura=false;S.t=Math.max(S.t,9);if(S.t>16.5)S.t=16.5;cena={x:13.2*T,y:16.4*T};cam.x=cena.x-vw/2;cam.y=cena.y-vh/2;poe(S,12.5,17,0);poe(parN,20.5,17.3,2,true);parN.leva='rosas';caesEm(21.8,17.2,22.8,17.7,true)});
    petalas();if(!pula)toca(62,66,69);const pet=(async()=>{for(let i=0;i<9&&!pula;i++){petalas(5);await w(500)}})();
    await w(400);P.dir=2;P.flip=false;await Promise.all([vai(parN,14.4,17,46),vai(CAES.fred,16.2,17.3,44),vai(CAES.luna,17.4,17.6,42)]);lados();late(CAES.luna);fazPose('pulo',.8);await w(900);await pet});
  poe(S,12.5,17,2);poe(parN,14.4,17,2,true);parN.leva='rosas';caesEm(16.2,17.3,17.4,17.6,true);
  await falar(parN,NAMORO.flores[0]);parN.leva=null;mostra={k:'rosas',ate:performance.now()+9e5};P.dir=0;toca(69,74,78,81);coracoes(S.x,S.y-60);petalas();await espera(1100);
  for(const f of NAMORO.flores.slice(1))await falar(parN,f);
  parN.leva='presente';await espera(500);await falar(parN,NAMORO.presente);parN.leva=null;mostra.k='presente';toca(71,76);await espera(900);mostra.k='rosas';
  await falar(parN,NAMORO.antes);await andaPar(13.7*T,17*T,30);lados();S.t=Math.max(S.t,16.8);await espera(500);
  await falar(parN,NAMORO.pergunta,NAMORO.ops2);
  mostra=null;S.mao='';abraco();petalas(30);toca(67,71,74,79,83,86);await espera(1500);parN.x=S.x+18;posePar('feliz',2);fazPose('feliz',2);late(CAES.fred);late(CAES.luna);petalas(20);await falar(parN,NAMORO.depois);
  mostra={k:'rosas',ate:performance.now()+9e5};P.dir=0;pose=null;await falar(parN,NAMORO.foto);await clarao();await lembranca(-3);mostra=null;
  S.mo=1;S.moDia=S.dia;S.af=Math.max(S.af+75,300);cena=null;await cortina(()=>{posiciona();S.x=12.5*T;S.y=17*T;P.dir=0;$('hud').hidden=false});salvar();
  await falar(null,`Agora vocês estão namorando. São ${coracao()} de 10 corações.`);return true}
// ---------- noite das estrelas ----------
async function esperaNoite(M){if(!noite()){if(await falar(parN,M.convite,M.ops)!==0){await falar(parN,M.recusa);return false}}else if(await falar(parN,M.pronto||M.convite,M.opsN)!==0){await falar(parN,M.recusa);return false}return true}
const silhueta=im=>{const c=cv(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#0d1437a8';x.fillRect(0,0,c.width,c.height);return c};
function abreCeu(){ceu={e:0,te:performance.now(),gente:[[ELA.q[1][0],-17],[PAR.q[1][0],3],[CAES.fred.im[2],-50],[CAES.luna.im[2],32]].map(([i,a])=>[silhueta(i),a])};cenaCeu(0)}
const cenaCeu=e=>{ceu.e=e;ceu.te=performance.now()};
// onde cada estrela cai na tela: norte em cima e leste à esquerda, como no mapa do céu
const projeta=([ra,de])=>{const k=Math.min(vw*.84/46,vh*(vh>vw?.46:.6)/50),a=-(ra-13)*15*Math.cos(de*Math.PI/180);return[Math.round(vw/2+(a+6)*k),Math.round(vh*(vh>vw?.13:.06)+(62-de)*k)]};
function fundoCeu(){const c=cv(vw,vh),x=c.getContext('2d'),F=Array.from({length:16},(_,i)=>'#'+rgb('#0a1030').map((v,j)=>Math.round(v+(rgb('#2c4272')[j]-v)*(i/15)**1.3).toString(16).padStart(2,'0')).join(''));F.forEach((f,i)=>{x.fillStyle=f;x.fillRect(0,Math.floor(vh*i/16),vw,Math.ceil(vh/16)+1);if(i)for(let a=0;a<vw;a+=2){x.fillRect(a,Math.floor(vh*i/16)-2,1,1);x.fillRect(a+1,Math.floor(vh*i/16)-1,1,1)}});
  for(let i=0;i<vw*vh/26;i++){const a=hash(i,3)*vw,m=(hash(i,4)+hash(i,5)+hash(i,6)-1.5)*vh*.32,b=vh*.75-a/vw*vh*.6+m;x.fillStyle=hash(i,7)>.9?'#c9d6ff50':'#8fa4e01e';x.fillRect(a|0,b|0,hash(i,8)>.7?2:1,1)}
  for(let i=0;i<vw*vh/230;i++){x.fillStyle=pick(['#fffbe0','#c9d6ff','#8fa4e0','#6f80b8','#6f80b8']);x.fillRect(hash(i,9)*vw|0,hash(i,10)*vh*.86|0,1,1)}return c}
function pintaCeu(x,t){if(!ceu.f||ceu.f.width!==vw||ceu.f.height!==vh)ceu.f=fundoCeu();x.drawImage(ceu.f,0,0);const u=calmo?1:clamp((performance.now()-ceu.te)/1600,0,1),e=ceu.e;
  if(!calmo)for(let i=0;i<26;i++){const v=Math.sin(t/500+i*2.1);if(v>.3){x.fillStyle=v>.8?'#ffffff':'#c9d6ff';x.fillRect(hash(i,20)*vw|0,hash(i,21)*vh*.8|0,1,1)}}
  if(!calmo){const q=(t%7000)/500;if(q<1){const s=t/7000|0,a=vw*(.2+hash(s,30)*.6)+q*60,b=vh*hash(s,31)*.3+q*24;for(let i=0;i<14;i++){x.fillStyle=`rgba(255,251,224,${(1-i/14)*(1-q)})`;x.fillRect(a-i*2|0,b-i*.8|0,2,1)}}}
  const risca=(a,b,p,c)=>{const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))*p;x.fillStyle=c;for(let i=0;i<=n;i+=2)x.fillRect(Math.round(a[0]+(b[0]-a[0])*i*p/(n||1)),Math.round(a[1]+(b[1]-a[1])*i*p/(n||1)),1,1)},
    ponto=([a,b],c,g)=>{x.fillStyle=c;x.fillRect(a-(g>1?1:0),b,g>1?3:2,g>1?1:2);if(g>1)x.fillRect(a,b-1,1,3)};
  const U=CEU.ursa.map(projeta),B=CEU.boieiro.map(projeta),A=B[0];
  if(e>=1){CEU.ursaL.forEach(([a,b],i)=>risca(U[a],U[b],e>1?1:clamp(u*7-i,0,1),'#9db4f0'));}
  U.forEach(p=>ponto(p,'#eef2ff',2));B.slice(1).forEach(p=>ponto(p,'#c9d6ff',1));
  if(e>=2){const a=U[6],c=[A[0]+(a[0]-A[0])*.22,a[1]+(A[1]-a[1])*.42],n=26;for(let i=1;i<n*(e>2?1:u);i++){const k=i/n;x.fillStyle='#ffc857';x.fillRect(Math.round((1-k)**2*a[0]+2*k*(1-k)*c[0]+k*k*A[0]),Math.round((1-k)**2*a[1]+2*k*(1-k)*c[1]+k*k*A[1]),i%2?1:0,1)}}
  if(e>=4)CEU.boieiroL.forEach(([a,b],i)=>risca(B[a],B[b],e>4?1:clamp(u*8-i,0,1),'#ffd98a'));
  if(e>=3){const k=e>3?1:u,r=(16+(calmo?0:Math.sin(t/300)*2))*k,g=x.createRadialGradient(A[0],A[1],0,A[0],A[1],r+1);g.addColorStop(0,'#ffc857cc');g.addColorStop(1,'#ffc85700');x.fillStyle=g;x.fillRect(A[0]-r-1,A[1]-r-1,r*2+2,r*2+2);const l=Math.round(5*k);x.fillStyle='#ffe39a';x.fillRect(A[0]-l,A[1],l*2+1,1);x.fillRect(A[0],A[1]-l,1,l*2+1);x.fillStyle='#fffbe0';x.fillRect(A[0]-1,A[1]-1,3,3)}else{x.fillStyle='#ffd98a';x.fillRect(A[0]-1,A[1],3,1);x.fillRect(A[0],A[1]-1,1,3)}
  const h=Math.round(vh*.86);x.fillStyle='#070c22';for(let a=0;a<vw;a++){const b=h+Math.round(((a-vw/2)/vw)**2*vh*.16);x.fillRect(a,b,1,vh-b)}for(const[im,a]of ceu.gente)x.drawImage(im,Math.round(vw/2+a),h-im.height+5);
  const n=$('nomeEstrela');n.hidden=e<4;if(e>=4){n.style.left=(A[0]+6)*esc_+'px';n.style.top=(A[1]+5)*esc_+'px'}}
async function noiteEstrelas(){if(!await esperaNoite(ESTRELAS))return true;const E_=CONFIG.estrela;
  await cortina(()=>{$('hud').hidden=true;S.chuva=false;S.mao='';S.vis='';pose=null;bolinha=null;segura=false;S.t=20;cena={x:28*T,y:36*T};cam.x=cena.x-vw/2;cam.y=cena.y-vh/2;poe(S,27.6,37.6,1);poe(parN,28.6,37.6,1);caesEm(27.5,35.6,28.7,35.4)});
  await espera(1300);await falar(parN,ESTRELAS.olha);$('nomeEstrela').textContent=E_.nome;
  try{await cortina(abreCeu);toca(74,78,81);await espera(1500);
    await falar(parN,ESTRELAS.ursa);cenaCeu(1);toca(69,71,74,76,78,81,83);await espera(2100);
    await falar(parN,ESTRELAS.curva);cenaCeu(2);toca(81,78,76,74);await espera(1900);
    cenaCeu(3);toca(86,90,93);await espera(1700);await falar(parN,ESTRELAS.ela(E_.oficial));await falar(parN,ESTRELAS.nome);cenaCeu(4);toca(67,71,74,79,83,86);await espera(3200);
    await falar(parN,ESTRELAS.noite(E_.quando));await lembranca(-4)}finally{await cortina(()=>{ceu=null;$('nomeEstrela').hidden=true})}
  P.dir=2;abraco();toca(71,74,78);await espera(1500);await falar(null,ESTRELAS.volta);S.mo=2;S.moDia=S.dia;S.af=Math.max(S.af+75,525);cena=null;await dormir();$('hud').hidden=false;hud();return true}
// ---------- pedido de casamento ----------
let joe=null;const JOELHO=()=>joe||(joe=(()=>{const f=PAR.q[2][0],c=cv(36,38),x=c.getContext('2d');x.drawImage(f,0,0,36,30,0,5,36,30);x.clearRect(0,32,36,6);const q=(k,a,b,l,h)=>{x.fillStyle=k;x.fillRect(a,b,l,h)};
  q('#231f22',11,31,13,3);q('#0f0d0f',11,33,9,1);q('#231f22',21,31,4,2);q('#c77b4a',22,33,3,2);q('#231f22',22,35,5,2);q('#c77b4a',9,34,5,2);q('#231f22',5,34,4,3);return c})());
async function recorda(){const d=document.createElement('div');d.id='mem';document.body.append(d);await espera(30);d.style.opacity=1;await w(700);
  const L=[CONFIG.encontro,CONFIG.praia,CONFIG.namoro,CONFIG.estrela.lembranca],K=EXTRA().map(e=>e[1]);
  try{for(let i=0;i<4&&!pula;i++){const f=L[i][2];d.innerHTML=`<figure><img src="${f?esc(arq(f)):ic(K[i]||['f_tarja','concha','rosas','estrela'][i])}" class="${f?'':'pix'}" alt=""><figcaption>${esc(CASAMENTO.legendas[i]())}</figcaption></figure>`;const g=d.firstChild;await espera(40);g.style.opacity=1;toca(...[[62,66,69,74],[64,67,71,76],[66,69,74,78],[67,71,74,83]][i]);await w(3300);g.style.opacity=0;await w(650)}}finally{d.style.opacity=0;await espera(calmo?0:600);d.remove()}}
async function casamento(){if(!await esperaNoite(CASAMENTO))return true;const F=CONFIG.final,cx=43.5;
  await cortina(()=>{$('hud').hidden=true;S.chuva=false;S.mao='';S.vis='';pose=null;bolinha=null;segura=false;S.t=20;enfeites=[];for(let i=0;i<3;i++)for(const l of[-1,1])enfeites.push({im:moveis.lanterna,x:(cx+l*(1.9+i*.35))*T,y:(17.5+i*2)*T,luz:34});
    cena={x:cx*T,y:14.6*T};cam.x=cena.x-vw/2;cam.y=cena.y-vh/2+20;poe(S,cx,20.8,1);poe(parN,cx+.6,15.7,0);caesEm(cx-2.9,15.9,cx+3.1,15.9);CAES.luna.flip=true});
  petalas(24);toca(62,66,69,74);await emCena(async m=>{m();await vai(S,cx-.6,16.2,34)});poe(S,cx-.7,15.7,2);poe(parN,cx+.7,15.7,2,true);
  await falar(parN,CASAMENTO.lembra);await emCena(async m=>{m();await recorda()});pula=false;
  for(const f of F.falas)await falar(parN,f);
  await andaPar((cx+1.2)*T,15.7*T,20);lados();await espera(600);parN.po=null;parN.joelho=true;parN.leva='anel';toca(74,78,81,86);brilho(parN.x-8,parN.y-18);fazPose('pulo',.7);const br=setInterval(()=>brilho(parN.x-10,parN.y-16),700);await espera(1900);
  await falar(parN,F.pergunta,F.respostas);clearInterval(br);parN.leva=null;mostra={k:'anel',ate:performance.now()+1600};P.dir=0;toca(67,71,74,79,83);await espera(1600);mostra=null;parN.joelho=false;lados();
  await falar(parN,F.promessa,F.respostas2);
  S.fim=true;S.mo=3;S.moDia=S.dia;S.af=Math.max(S.af+75,750);salvar();abraco();feixe=performance.now();toca(62,66,69,74,78,81,86);petalas(40);await espera(1800);
  MOR.forEach((m,i)=>{const l=i%2?1:-1,n=i>>1;poe(m,cx+l*(3+n*1.1),17+n*.5+(i%3)*.3,2,l>0);m.vx=m.vy=0;m.esp=99;brilho(m.x,m.y-16)});
  for(let i=0;i<9;i++)setTimeout(()=>fogos(cx*T+(Math.random()-.5)*190,7*T+Math.random()*60),i*430);late(CAES.fred);late(CAES.luna);aviso(CASAMENTO.vila);parN.x=S.x+18;fazPose('feliz',2.2);posePar('feliz',2.2);await espera(2300);fazPose('danca',3);posePar('danca',3);petalas(40);await espera(2600);
  abraco();coracoes(S.x-8,S.y-46);coracoes(S.x+20,S.y-46);await espera(1300);await papel(F.titulo,F.texto,'Para sempre');await falar(null,CASAMENTO.fim);
  for(const m of MOR)m.lug='x';cena=null;enfeites=[];await dormir();$('hud').hidden=false;hud();return true}
const CENA={praia:async()=>(await convitePraia(),true),namoro:pedidoNamoro,estrelas:noiteEstrelas,casamento};
async function comPar(){olha(parN);
  if(S.oi!==S.dia){S.oi=S.dia;S.af+=10}
  {const c=momento();if(c&&await CENA[c.id]())return;if(c)return}
  if(ajuda()&&!S.ofer)return oferta();
  if(!(S.on&&pronto(mis())&&!S.fim)){const tem=!S.fim&&(S.on||libera()),m_=S.mao&&S.bag[S.mao]?`Dar: ${ITENS[S.mao].n}`:null,ops=[...(ajuda()?['Aceitar a ajuda na horta']:[]),...(tem?['Nossa missão']:[]),...(m_?[m_]:[]),'Dar presente','Conversar','Tchau'],o=ops[await falar(parN,noite()?'Boa noite. Que bom te ver.':'Oi, você!',ops)];
    if(o==='Aceitar a ajuda na horta'){await falar(parN,'Sabia! Já trouxe tudo. Senta aí e olha.');return mutirao()}
    if(o===m_)return presentePar(S.mao);if(o==='Dar presente')return presentePar();if(o==='Tchau')return;
    if(o==='Conversar'&&!S.diag&&!S.fim&&fase()>=2){S.diag=1;const c=CASO_PAR,i=await falar(parN,c.q,c.ops);await falar(parN,c.r[i]);await falar(ELA_N,c.fim);fazPose('feliz',2);coracoes((S.x+parN.x)/2,S.y-36);toca(71,74,78,83);return ganhaAf(25)}
    if(o==='Conversar'){if(S.fim){fazPose('feliz');coracoes(parN.x,parN.y-34)}await falar(parN,S.fim?pick(CONFIG.final.depois):pick(PAPO[fase()]));if(libera()&&!S.on&&!S.fim)await falar(parN,`Ei, me encontra ${mis().lugar}?`);return}}
  const q=mis();
  if(!S.on){fazPose('aceno',1);for(const f of q.pede)await falar(parN,f);await falar(null,`Missão: ${q.t}. ${q.dica}`,['Combinado']);
    S.on=true;S.rastro='par';S.base={...S.ct};S.ini=S.dia;if(q.k==='concha'&&S.conchas.length<q.n)conchasDoDia();if(q.segue)comecaTrilha();if(q.k==='luna'){const[x,y]=[parN.x,parN.y];posiciona();parN.x=x;parN.y=y;comecaTrilha()}salvar();
    if(q.tipo!=='danca'&&q.tipo!=='final'||(q.noite||q.tipo==='final')&&!noite())return}
  if(pronto(q))return concluir();
  if(q.tipo==='danca'){if(q.noite&&!noite())return void await falar(parN,'Ainda está claro. Volta depois das 18h30?');if(await falar(parN,'Vamos dançar?',['Vamos!','Daqui a pouco'])!==0)return;
    if(await dancar(q))return concluir();fazPose('triste',2);posePar('triste',2.4);return void await falar(parN,'Nós dois nos embolamos! Respira e vamos de novo.')}
  if(q.tipo==='hora'){if(S.t>=q.de&&S.t<=q.ate){fazPose('danca',.1);return concluir()}return void await falar(parN,S.t<q.de?'Ainda é cedo. Me encontra aqui a partir das 17h?':'O sol já foi. Amanhã ele volta, e eu também.')}
  if(q.tipo==='vaga'){if(!noite())return void await falar(parN,'Eles só acendem depois das 18h30. Volta de noite?');if(S.t>23)return void await falar(parN,'Está tarde. Amanhã, um pouco mais cedo?');if(await falar(parN,'Olha quantos! Consegue juntar?',['Consigo!','Espera'])===0)soltaVaga(q);return}
  if(q.tipo==='final')return void await casamento();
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

function album(){return new Promise(ok=>{const cel=(i)=>i<0?(([l,k,v])=>`<button data-l="${i}" ${v?'':'disabled'}>${v?`<img src="${ic(k)}" alt="">${esc(l[0])}`:'?'}</button>`)(EXTRA()[-1-i]):`<button data-l="${i}" ${S.m>i?'':'disabled'}>${S.m>i?`<img src="${ic(MIS[i].ic)}" alt="">${esc(CONFIG.lembrancas[i][0])}`:'?'}</button>`;
  abre(`<div class="caixa" role="dialog"><h2>Nossas lembranças</h2>${completa()?`<h3>Antes de tudo</h3><div class="grade">${cel(-1)}${cel(-2)}</div>`:`<div class="grade">${EXTRA().map((_,i)=>cel(-1-i)).join('')}<button data-z ${S.fim?'':'disabled'}>${S.fim?`<img src="${ic('anel')}" alt="">${esc(CONFIG.final.titulo)}`:'?'}</button></div>`}${(completa()?FASES:[]).map((f,n)=>{const ids=MIS.map((q,i)=>i).filter(i=>MIS[i].f===n&&i<14),fim=n<4&&(S.fim||fase()>n),ab=S.fim||fase()>=n;return`<h3>${ab?`Fase ${n+1}: ${f.n}`:`Fase ${n+1}`}</h3><div class="grade">${ids.map(cel).join('')}${n<4?`<button data-c="${n}" ${fim?'':'disabled'}>${fim?`<img src="${ic('carta')}" alt="">${esc(CONFIG.cartas[n][0])}`:'Carta'}</button>`:`<button data-z ${S.fim?'':'disabled'}>${S.fim?`<img src="${ic('coracao')}" alt="">${esc(CONFIG.final.titulo)}`:'?'}</button>`}</div>`}).join('')}<button class="bt" id="xf">Fechar</button></div>`,'escuro');
  const f=()=>{fecha();ok()},volta=async p=>{await p;await album();ok()};fechar=f;$('xf').onclick=f;
  veu.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>volta(lembranca(+b.dataset.l,'Voltar')));veu.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>volta(papel(...CONFIG.cartas[+b.dataset.c],'Voltar')));
  veu.querySelector('[data-z]').onclick=()=>volta(papel(CONFIG.final.titulo,CONFIG.final.texto,'Voltar'));$('xf').focus({preventScroll:true})})}
function lista(modo){return new Promise(ok=>{ // modo: comprar | vender | bolsa | presente
  const f=v=>{fecha();ok(v)};
  const des=()=>{const it=Object.keys(S.bag);let h='';
    if(modo==='comprar')h=Object.entries(PLANTAS).map(([k,p])=>`<div class="item"><img src="${ic('s_'+k)}" alt=""><div>${p.n}<small>${p.d} dias regando. Vende por ${p.v}. Você tem ${S.sem[k]||0}.</small></div><div class="op"><button class="bt" data-b="${k}" ${S.moedas<custo(k)?'disabled':''}>${custo(k)} moedas</button></div></div>`).join('')+`<div class="item"><img src="${ic('racao')}" alt=""><div>Ração<small>Para ${esc(CONFIG.cachorros.fred)} e ${esc(CONFIG.cachorros.luna)}. Você tem ${S.bag.racao||0}.</small></div><div class="op"><button class="bt" data-b="racao" ${S.moedas<6?'disabled':''}>6 moedas</button></div></div>`;
    else h=it.map(k=>`<div class="item"><img src="${ic(k)}" alt=""><div>${ITENS[k].n} ×${S.bag[k]}<small>${modo==='bolsa'?(ITENS[k].come?`Comer dá ${ITENS[k].come} de energia`:ITENS[k].movel?'Coloque onde quiser':'Venda, use na oficina ou dê de presente'):`${preco(k)} moedas cada`}</small></div><div class="op">${modo==='vender'?`<button class="bt" data-v="${k}">Vender 1</button><button class="bt b2" data-t="${k}">Tudo</button>`:modo==='presente'?`<button class="bt" data-p="${k}">Dar</button>`:ITENS[k].come?`<button class="bt" data-e="${k}">Comer</button>`:ITENS[k].movel?`<button class="bt" data-m="${k}">Colocar</button>`:''}${modo==='bolsa'?`<button class="bt b2" data-h="${k}">${S.mao===k?'Guardar':'Segurar'}</button>`:''}</div></div>`).join('')||'<p>Sua bolsa está vazia. Colha, pesque ou junte conchas.</p>';
    abre(`<div class="caixa" role="dialog"><h2>${{comprar:'Sementes da venda',vender:'Vender',bolsa:'Sua bolsa',presente:'O que você quer dar?'}[modo]}</h2><p style="margin:0 0 8px">Você tem ${S.moedas} moedas.</p>${h}<div class="op"><button class="bt b2" id="xf">Fechar</button></div></div>`,'escuro');
    fechar=()=>f(null);$('xf').onclick=()=>f(null);
    const vende=(k,n)=>{const g=preco(k)*n;S.moedas+=g;S.ganho+=g;mais(k,-n);toca(76,81);refaz()};
    veu.querySelectorAll('[data-b],[data-v],[data-t],[data-p],[data-e],[data-m],[data-h]').forEach(b=>b.onclick=()=>{const d=b.dataset;
      if(d.b==='racao'){S.moedas-=6;mais('racao');toca(74);refaz()}else if(d.b){S.moedas-=custo(d.b);S.sem[d.b]=(S.sem[d.b]||0)+1;S.sel=d.b;toca(74);refaz()}if(d.v)vende(d.v,1);if(d.t)vende(d.t,S.bag[d.t]);if(d.p)f(d.p);if(d.m){f(null);colocar(d.m)}if(d.h){S.mao=S.mao===d.h?'':d.h;toca(67);f(null)}
      if(d.e){mais(d.e,-1);S.en=Math.min(100,S.en+ITENS[d.e].come);toca(69,71);refaz()}})};
  const refaz=()=>{const cx=veu.querySelector('.caixa').scrollTop,a=document.activeElement?.dataset,k=a&&Object.keys(a)[0],v=k&&a[k];des();hud();veu.querySelector('.caixa').scrollTop=cx;(k&&veu.querySelector(`[data-${k}="${v}"]:not(:disabled)`)||$('xf')).focus({preventScroll:true})};
  des();foca()})}

/* pesca: parar o marcador na faixa, três acertos */
let boia=null;
async function pescar(){if(S.en<5)return aviso('Sem energia. Coma algo ou durma.');S.mao='';S.en-=5;boia={x:S.x+P.dx*30,y:S.y+P.dy*26};toca(57);
  await new Promise(r=>setTimeout(r,900+Math.random()*1300));toca(81,81);
  const ag=[Math.floor((S.x+P.dx*26)/T),Math.floor((S.y-2+P.dy*26)/T)],dc_=!(ag[0]<52&&ag[1]<44)&&doce(ag[0]+.5,ag[1]+.5)<.05,r=Math.random(),k=dc_?(r<.5?'lambari':r<.82?'tilapia':'tucunare'):noite()&&r<.22?'peixelua':r<.45?'sardinha':r<.78?'tainha':'robalo',vel={sardinha:2.3,tainha:2.8,robalo:3.4,peixelua:3.9,lambari:2.1,tilapia:2.7,tucunare:3.5}[k];
  const ok=await new Promise(fim=>{abre('<div class="caixa" style="width:300px;text-align:center" role="dialog"><h2>Fisgou!</h2><p id="ptx" style="margin:0"></p><canvas id="anel" width="50" height="50"></canvas><button class="bt" id="px">Puxar</button></div>','');
    let a=0,z=2+Math.random()*3,ac=0,er=0,dir=1,ult=performance.now(),vivo=true;const x=$('anel').getContext('2d'),larg=S.obras.tonico?1.3:.95;
    const txt=()=>$('ptx').textContent=`Acertos ${ac} de 3. Erros ${er} de 3.`;txt();
    const sai=v=>{vivo=false;fecha();fim(v)};fechar=()=>sai(false);
    $('px').onclick=()=>{let d=Math.abs(((a-z)%6.2832+9.4248)%6.2832-3.1416);if(d<larg/2+.1){ac++;dir=-dir;z=(a+dir*(2+Math.random()*2.4)+6.2832*2)%6.2832;toca(72+ac*3)}else{er++;toca(50)}if(ac>=3)return sai(true);if(er>=3)return sai(false);txt()};
    const q=(t)=>{if(!vivo)return;a=(a+dir*vel*Math.min(.05,(t-ult)/1000)+6.2832)%6.2832;ult=t;x.clearRect(0,0,50,50);
      for(let i=0;i<120;i++){const g=i/120*6.2832,d=Math.abs(((g-z)%6.2832+9.4248)%6.2832-3.1416);x.fillStyle=d<larg/2?'#ffc857':'#2d7f93';for(let r=17;r<22;r++)x.fillRect(Math.round(25+Math.cos(g)*r),Math.round(25+Math.sin(g)*r),1,1)}
      x.fillStyle='#f0644b';x.fillRect(Math.round(23+Math.cos(a)*19),Math.round(23+Math.sin(a)*19),5,5);x.drawImage(icones.sardinha,16,18);requestAnimationFrame(q)};requestAnimationFrame(q);$('px').focus()});
  boia=null;if(!ok){fazPose('triste',2);return aviso('Escapou. Tente de novo!')}S.mao=k;fazPose('pulo',.7);if(segue())posePar('pulo',1.2);mais(k);toca(74,78,81);aviso(`Você pescou: ${ITENS[k].n}!`);soma('pesca');soma(k);await espera(900);await depois()}

const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function dormir(forcado){vaga=null;recolhe();segura=false;dano={};fazPose('dorme',1.3);await espera(700);$('noite').style.opacity=1;await espera(600);
  for(const k in S.hor){const h=S.hor[k];if(h.c&&(h.w||S.chuva))h.a=Math.min(PLANTAS[h.c].d,h.a+1);h.w=false}
  pose=null;S.vis='';S.mao='';S.dia++;S.t=6;recolheMor();S.en=forcado?70:100;S.x=(SX+3.7)*T;S.y=(SY+2.6)*T;P.dir=0;P.dx=0;P.dy=1;for(const k in S.caes){const e=S.caes[k];e.fome=Math.max(0,e.fome-14);e.bri=Math.max(0,e.bri-10);e.car=Math.max(0,e.car-8)}farejou={};S.chuva=Math.random()<.22;S.falou={};
  if(S.chuva)for(const k in S.hor)S.hor[k].w=true;refazMundo();conchasDoDia();if(fase()>=1&&!S.chuva)Object.values(S.hor).filter(h=>h.c&&h.a<PLANTAS[h.c].d).slice(0,4).forEach(h=>h.w=true);posiciona();if(est()!==estacaoChao){pintaChao(est());aviso(`Chegou uma nova estação: ${PAL[est()].n.toLowerCase()}.`)}
  const bom=[];if(S.obras.bia)for(let i=0;i<2;i++){const z=pick(Object.keys(PLANTAS));S.sem[z]=(S.sem[z]||0)+1;if(!i)bom.push('A Bia deixou 2 sementes para você.')}if(feliz(CAES.luna)>58){const z=pick(['florzinha','cogumelo','musgo','concha','amora']);mais(z);bom.push(`${CAES.luna.n} trouxe um presente: ${ITENS[z].n.toLowerCase()}.`)}
  salvar();hud();await espera(400);$('noite').style.opacity=0;if(casoDe())bom.push(`${MOR.find(m=>m.id===casoDe().m).n} não acordou bem.`);if(bom.length)aviso(bom.join(' '));if(forcado)await falar(null,'Você cochilou em pé e acordou na cama. Dormir antes da meia-noite descansa mais.');await checaPrazo()}

/* ---------- atendimentos ---------- */
const casoDe=id=>{const c=CASOS[S.cura%CASOS.length];return(S.kit||chegou())&&S.dia>1&&S.dia>S.curaDia&&(!id||c.m===id)?c:null};
async function atender(m,c){const feitas=[];let txt=c.q;
  for(;;){const r=c.p.filter(p=>!feitas.includes(p)),ops=[...r.map(p=>p[0]),'Escolher o cuidado','Depois eu volto'],o=await falar(m,txt,ops);if(o===ops.length-1)return;if(o<r.length){feitas.push(r[o]);txt=r[o][1];continue}
    const e=await escolheCuidado(m,feitas);if(!e){txt=c.q;continue}
    if(e!==c.certo){toca(55,52);txt=c.q;await falar(ELA_N,feitas.length?`Espera. Conferindo minhas anotações: ${c.nao}`:'Espera. Eu ainda nem perguntei nada. Uma boa farmacêutica pergunta primeiro.');continue}
    if(ITENS[e]&&!S.bag[e]){await falar(m,`${ITENS[e].n}? Eu espero, sem pressa.`);aviso('Prepare na bancada, dentro de casa.');return}
    if(ITENS[e])mais(e,-1);S.cura++;S.curaDia=S.dia;S.moedas+=45;fazPose('feliz',1.6);coracoes(m.x,m.y-34);toca(71,74,78,83);soma('cura');
    await falar(m,c.fim);amizade(m,35);aviso(`${m.n} melhorou. Você ganhou 45 moedas.`);
    if(S.cura===5)await papel('Um recado da vila','“A gente ganhou uma fazendeira e, de brinde, a melhor farmacêutica que esta ilha já teve.”\n\nAssinado: todo mundo que você já ajudou.\nJunto vieram 5 sementes de camomila e 5 de hortelã.'),S.sem.camomila=(S.sem.camomila||0)+5,S.sem.hortela=(S.sem.hortela||0)+5;
    if(S.cura===CASOS.length)await papel('Fazendeira e farmacêutica','Você cuidou da vila inteira, uma pergunta de cada vez.\n\nOs moradores juntaram 200 moedas e penduraram uma plaquinha na sua porta: “Aqui mora quem cuida da gente.”'),S.moedas+=200;
    return salvar()}}
function escolheCuidado(m,feitas){return new Promise(ok=>{const L=[...RECEITAS.filter(r=>r.rem).map(r=>[r.k,ITENS[r.k].n,`${r.t} Você tem ${S.bag[r.k]||0}.`,r.k]),['orienta','Só orientar','Nem tudo pede remédio.','cruz'],['posto','Encaminhar ao posto','Quando precisa de atendimento.','cruz']];
  abre(`<div class="caixa" role="dialog"><h2>O que ajuda ${esc(m.n)}?</h2>${feitas.length?`<p>${feitas.map(p=>`${esc(p[0])} <b>${esc(p[1])}</b>`).join('<br>')}</p>`:''}${L.map(([k,n,t,i])=>`<div class="item"><img src="${ic(i)}" alt=""><div>${n}<small>${t}</small></div><div class="op"><button class="bt" data-c="${k}">Escolher</button></div></div>`).join('')}<div class="op"><button class="bt b2" id="xf">Voltar</button></div></div>`,'escuro');
  const f=v=>{fecha();ok(v)};fechar=()=>f(null);$('xf').onclick=()=>f(null);veu.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>f(b.dataset.c));foca()})}

/* ---------- missões da vila ---------- */
const nivel=id=>Math.min(5,Math.floor((S.am[id]||0)/50));
function amizade(m,n){const a=nivel(m.id);S.am[m.id]=(S.am[m.id]||0)+n;const b=nivel(m.id);if(b>a){aviso(`Sua amizade com ${m.n} cresceu: nível ${b} de 5.`);const k=PEDIDOS[m.id][b%4][0];S.cor.push({de:m.n,t:pick(['Pensei em você quando vi isto. Um abraço!','Sobrou aqui em casa, e eu lembrei de você.','Coisa simples, mas é de coração.']),k,n:2,m:b*15})}}
const obrasN=()=>Object.keys(S.obras).length;
const pedeKit=q=>q.leva&&['fibra','madeira','pedra','cobre'].some(k=>q.leva[k])||['mato','cava'].includes(q.conta);
const vAtual=id=>{const n=S.vq[id]?.n||0,V=VILA[id];if(S.dia<V.dia)return null;if(!S.kit&&!S.vq[id]?.on&&(!chegou()||V.q[n]&&pedeKit(V.q[n])))return null;return V.q[n]||(id==='zuleica'&&n===3&&obrasN()===6?FESTA:null)};
const vFeito=id=>(S.ct[vAtual(id).conta]||0)-(S.vq[id].base||0);
const vPronto=id=>{const q=vAtual(id);return!!q&&!!S.vq[id]?.on&&(q.leva?Object.entries(q.leva).every(([k,n])=>(S.bag[k]||0)>=n):q.conta?vFeito(id)>=q.n:false)};
const NOMEC={pesca:'Peixes',brinca:'Brincadeiras',mato:'Mato cortado',cava:'Lugares cavados'};
const vTxt=id=>{const q=vAtual(id);return q.leva?txtLeva(q):q.recado?`Fale com ${MOR.find(m=>m.id===q.recado).n}`:`${NOMEC[q.conta]}: ${Math.min(q.n,vFeito(id))}/${q.n}`};
async function vConclui(id,m){const q=vAtual(id),n=S.vq[id].n,V=VILA[id],festa=q===FESTA;if(q.leva)for(const k in q.leva)mais(k,-q.leva[k]);fazPose('feliz',2);toca(71,74,78,83);if(q.fim)await falar(m,q.fim);
  const g=festa?500:PAGA[n];S.moedas+=g;S.vq[id]={n:n+1,on:false};amizade(MOR.find(x=>x.id===id),35);if(S.rastro===id)S.rastro='';
  if(festa)return fazFesta();
  if(q.sem){for(const k in q.sem){S.sem[k]=(S.sem[k]||0)+q.sem[k];mostra={k:'s_'+k,ate:performance.now()+1000};toca(74,78);await espera(900)}S.sel=Object.keys(q.sem)[0];if(ajuda()){await falar(null,`Sementes você já tem. Falta a horta, que está tomada pelo mato, e você não trouxe ferramenta. ${parN.n} passou por aqui e foi para a frente da sua casa.`);await cortina(posiciona)}}
  if(n===2){await cortina(()=>{S.obras[id]=true;S.t=Math.min(23,S.t+1)});const[x,y,w,h]=OBRAS[id];fogos((x+2)*T,(y-2)*T);await papel(`Reerguido: ${V.obra}`,`${V.bonus}\n\nConstruções da vila: ${obrasN()} de 6.\nVocê ganhou ${g} moedas.`,'Que lindo!');if(obrasN()===6)await falar(null,'A vila está inteira de novo. Dona Zuleica quer falar com você.')}
  else aviso(`Missão concluída! Você ganhou ${g} moedas.`);salvar()}
async function entregaRecado(id,m){await falar(m,vAtual(id).la);await vConclui(id,m)}
async function missaoVila(m,q){const e=S.vq[m.id]||(S.vq[m.id]={n:0,on:false});if(!e.on){if(await falar(m,q.pede,['Aceitar','Agora não'])!==0)return;e.on=true;e.base=q.conta?S.ct[q.conta]||0:0;S.rastro=m.id;toca(67,71,74);aviso(`Nova missão: ${q.t}`);return void salvar()}
  if(vPronto(m.id))return vConclui(m.id,m);await falar(m,`${q.pede} (${vTxt(m.id)})`)}
async function fazFesta(){await cortina(()=>{S.festa=true;S.vis='';S.t=Math.max(S.t,19.5);S.x=30.5*T;S.y=23.4*T;P.dir=1;P.dx=0;P.dy=-1;MOR.forEach((m,i)=>{const a=Math.PI*(.05+i*.18);m.x=(30.5-Math.cos(a)*3.4)*T;m.y=(20.6+Math.sin(a)*1.2)*T;m.dir=0;m.vx=m.vy=0;m.esp=20});parN.x=S.x+18;parN.y=S.y;for(const k in CAES){CAES[k].x=S.x+(k==='fred'?-24:-44);CAES[k].y=S.y+4}});
  for(let i=0;i<8;i++)setTimeout(()=>fogos(30.5*T+(Math.random()-.5)*170,15*T+Math.random()*50),i*500);fazPose('danca',6);S.af+=40;await espera(1500);
  await falar(MOR[0],'Um brinde à moça que não deixou a nossa vila apagar!');await falar(parN,pick(['Eu sabia que ia ser você.','Dança comigo? A praça inteira está olhando, e eu nem ligo.']));await papel('A Festa das Luzes','A vila está de pé de novo: feira, barco, estufa, abelhas, jangada e forja.\n\nVocê ganhou 500 moedas. As bandeirinhas ficam na praça para sempre.','Viva!');salvar()}
function diario(){return new Promise(ok=>{const at=Object.keys(VILA).filter(id=>S.vq[id]?.on),q=!S.fim&&mis(),lin=(id,t,x)=>`<div class="miss"><div><b>${esc(t)}</b><small>${esc(x)}</small></div><button class="bt ${S.rastro===id?'':'b2'}" data-s="${id}">${S.rastro===id?'Seguindo':'Seguir'}</button></div>`;
  const a0=S.m?AFIN[S.m]-(AFIN[S.m]-AFIN[S.m-1]):0,pc=S.fim||S.m>13&&libera()?100:clamp((S.af-a0)/Math.max(1,AFIN[S.m]-a0||1)*100,0,100);
  abre(`<div class="caixa" role="dialog"><h2>Diário</h2><h3>Missões da vila</h3>${at.map(id=>lin(id,vAtual(id).t,`${MOR.find(m=>m.id===id).n}. ${vTxt(id)}${vPronto(id)?'. Pronto para entregar!':''}`)).join('')||'<p>Procure os moradores com um balão sobre a cabeça.</p>'}<p>Construções reerguidas: ${obrasN()} de 6.</p>
  <h3>Você e ${esc(parN.n)}</h3><div class="cora" role="img" aria-label="${coracao()} de 10 corações">${Array.from({length:10},(_,i)=>`<img src="${ic('coracao')}" alt="" class="${i<coracao()?'':'vz'}">`).join('')}</div>${completa()?`<div class="nec"><span>Afinidade</span><i><b style="width:${pc}%"></b></i></div>`:''}${S.fim?'<p>Vocês vão se casar.</p>':!completa()?`<p>${momento()?`${esc(parN.n)} ${momento().pista}`:'Amanhã tem mais. Enquanto isso, a ilha é sua.'}</p>`:S.on||libera()?lin('par',S.on?q.t:'Um convite',S.on?q.dica:`${parN.n} quer falar com você ${q.lugar}.`):`<p>Converse todo dia e dê um presente por dia. Faltam ${AFIN[S.m]-S.af} pontos para a próxima missão de vocês.</p>`}
  <h3>Farmacêutica</h3><p>${casoDe()?`${esc(MOR.find(m=>m.id===casoDe().m).n)} não está bem hoje. Vá atender.`:'Ninguém precisa de cuidado agora.'} Pessoas ajudadas: ${S.cura}.</p>
  <h3>Cachorros</h3><div class="caes">${Object.values(CAES).map(c=>`<div class="cao"><img src="${ic(c.id)}" alt=""><div><b>${esc(c.n)}</b>${barras(cs(c))}</div></div>`).join('')}</div><p>Porções na tigela: ${S.tig} de 6.</p>
  <h3>Amizades</h3><div class="ami">${MOR.map(m=>`<span>${esc(m.n)}: ${nivel(m.id)}/5</span>`).join('')}</div><button class="bt" id="xf">Fechar</button></div>`,'escuro');
  const f=()=>{fecha();ok()};fechar=f;$('xf').onclick=f;veu.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{S.rastro=b.dataset.s;hud();fecha();await diario();ok()});$('xf').focus({preventScroll:true})})}
/* presente para o par: um por dia; o que ele ama está em CONFIG */
async function presentePar(kk){if(S.dei===S.dia)return void await falar(parN,'Você já me deu um presente hoje. Guarda esse para amanhã?');if(!Object.keys(S.bag).length)return void await falar(parN,'Sua bolsa está vazia. Mas você veio, e isso já conta.');const k=kk||await lista('presente');if(!k)return;
  mais(k,-1);S.dei=S.dia;const ruim=['fibra','pedra','racao','galho'].includes(k),ama=CONFIG.par.ama.includes(k),n=ama?50:ruim?6:ITENS[k].v>=20||ITENS[k].come||k==='florzinha'||k==='concha'?30:16;fazPose('feliz');if(!ruim)coracoes(parN.x,parN.y-34);toca(71,74,78);
  await falar(parN,ama?`${ITENS[k].n}! Como você sabia? É o meu favorito.`:ruim?`${ITENS[k].n}? Olha, eu vou achar um uso para isso. Valeu, de verdade.`:`${ITENS[k].n}! Adorei. Você lembrou de mim.`);await ganhaAf(n)}
async function ganhaAf(n){const antes=libera();S.af+=n;aviso(`Afinidade com ${parN.n}: +${n}`);if(!antes&&libera()&&!S.on){await falar(parN,`Ei, tive uma ideia. Me encontra ${mis().lugar}?`);S.rastro='par';await cortina(posiciona);salvar()}}
async function conversar(m){olha(m);fazPose('aceno',1);if(m===parN){posePar('aceno',1.2);return comPar()}
  const v=vAtual(m.id),rec=Object.keys(S.vq).find(k=>S.vq[k].on&&vAtual(k)?.recado===m.id),rot_=rec?'Entregar recado':v?(S.vq[m.id]?.on?(vPronto(m.id)?'Concluir missão':'Sobre a missão'):`Missão: ${v.t}`):null;
  const m_=S.mao&&S.bag[S.mao]?`Dar: ${ITENS[S.mao].n}`:null,doe=casoDe(m.id),ops=[...(doe?['Atender']:[]),...(rot_?[rot_]:[]),'Conversar',...(m.id==='zuleica'?['Comprar','Vender']:[]),...(S.kit?['Pedido do dia']:[]),...(m_?[m_]:[]),'Dar presente','Tchau'];
  const o=ops[await falar(m,doe?'Ai, que bom que é você. Não estou muito bem hoje.':S.chuva?'Eita, que chuva! Pelo menos a horta agradece.':noite()?'Boa noite! Olha que céu.':'Oi! Tudo bem por aí?',ops)];
  if(o==='Atender')return atender(m,doe);
  if(o&&o===rot_)return rec?entregaRecado(rec,m):missaoVila(m,v);
  if(o==='Conversar')await falar(m,m.fala[(S.dia+(S.falou[m.id]||0))%4]),S.falou[m.id]=(S.falou[m.id]||0)+1;
  if(o==='Pedido do dia'){const[k,n]=pedidoDe(m),v=ITENS[k].v*n*2+15;if(S.ped[m.id]===S.dia)return void await falar(m,'Você já me ajudou hoje. Amanhã eu invento outra coisa.');const tem=S.bag[k]||0;
    if(await falar(m,`Você me arruma ${n} de ${ITENS[k].n.toLowerCase()}? Pago ${v} moedas. (${tem} de ${n})`,tem>=n?['Entregar','Agora não']:['Vou procurar'])===0&&tem>=n){mais(k,-n);S.moedas+=v;S.ped[m.id]=S.dia;amizade(m,20);coracoes(m.x,m.y-34);toca(76,79,83);aviso(`Você ganhou ${v} moedas.`);soma('pedido')}}
  if(o==='Comprar')await lista('comprar');
  if(o==='Vender')await lista('vender');
  if(o==='Dar presente'||m_&&o===m_){if(S.deiM[m.id]===S.dia)return void await falar(m,'Outro? Assim você me acostuma mal. Amanhã, quem sabe.');if(!Object.keys(S.bag).length)return void await falar(m,'Sua bolsa está vazia, mas a intenção valeu.');const k=o===m_?S.mao:await lista('presente');if(!k)return;mais(k,-1);S.pres[m.id]=(S.pres[m.id]||0)+1;S.deiM[m.id]=S.dia;amizade(m,PEDIDOS[m.id].some(p=>p[0]===k)?30:18);coracoes(m.x,m.y-34);toca(71,74,78);
    await falar(m,`${ITENS[k].n}? Para mim? ${pick(['Ganhei o dia.','Vou guardar com carinho.','Você é gente boa demais.'])}`)}}
function olha(m){const a=S.x-m.x,b=S.y-m.y;m.dir=Math.abs(a)>Math.abs(b)?2:b>0?0:1;m.flip=a<0;m.vx=m.vy=0;m.anda=0;m.esp=2}

/* ---------- final ---------- */
let feixe=0,cena=null;

/* ---------- natureza: golpes, quedas e colheita ---------- */
let golpe=0,golpeF=null,segura=false,dano={},treme={},caindo=[],quedas=[],feed=[];
const solta=(k,n,x,y)=>{for(let i=0;i<n;i++)quedas.push({k,x:x+(Math.random()-.5)*8,y,z:10,vx:(Math.random()-.5)*46,vy:(Math.random()-.4)*26,vz:50+Math.random()*40,t:0})};
function ganhou(k,n=1){mais(k,n);if(!golpe)S.mao=k;const f=feed.find(f=>f.k===k);if(f){f.n+=n;f.t=2.6}else feed.push({k,n,t:2.6});pintaFeed()}
const pintaFeed=()=>$('ganhos').innerHTML=feed.map(f=>`<div><img src="${ic(f.k)}" alt=""> +${f.n} ${ITENS[f.k].n}</div>`).join('');
const recolhe=()=>{for(const q of quedas)mais(q.k);quedas=[]};
function passoNatureza(dt){golpe=Math.max(0,golpe-dt);for(const q of quedas){q.t+=dt;if(q.z>0||q.vz>0){q.vz-=260*dt;q.z=Math.max(0,q.z+q.vz*dt);q.x+=q.vx*dt;q.y+=q.vy*dt}else if(q.vz){q.vz=0}
    if(q.t>.45){const a=S.x-q.x,b=S.y-6-q.y,d=Math.hypot(a,b);if(d<11){q.ok=1;ganhou(q.k);toca(79)}else if(d<54||q.t>5){q.z=0;q.vz=0;const v=q.t>5?260:130;q.x+=a/d*v*dt;q.y+=b/d*v*dt}}}
  if(quedas.length)quedas=quedas.filter(q=>!q.ok);for(const f of feed)f.t-=dt;if(feed.some(f=>f.t<=0)){feed=feed.filter(f=>f.t>0);pintaFeed()}
  for(const k in treme)if((treme[k]-=dt)<=0)delete treme[k];for(const c of caindo)c.t+=dt;caindo=caindo.filter(c=>c.t<.75);
  if(segura&&!ocupado&&golpe<=0){const a=acao();if(a?.[2])agir()}}
const golpesDe=(q)=>{const n=S.up[q.f]||0;return n===0?q.g:n===1?Math.ceil(q.g*.6):Math.max(1,Math.ceil(q.g*.36))};
function objAlvo(){const v=[alvo(),[Math.floor(S.x/T),Math.floor((S.y-2)/T)],[Math.floor((S.x+P.dx*20)/T),Math.floor((S.y-3+P.dy*19)/T)]];for(const[x,y]of v)if(dentro(x,y)){const i=I(x,y);if(S.pos[i]||ob(i))return i}return-1}
function acaoObj(){const i=objAlvo();if(i<0)return null;const x=i%W*T+8,y=(i/W|0)*T+12;
  if(S.pos[i]){const k=S.pos[i],guarda=()=>{delete S.pos[i];atualiza(i);mais(k);toca(60)};return k==='banco'?['Usar o banco',async()=>{const r=await falar(null,'Um banco com a melhor vista: a sua ilha.',['Sentar um pouco','Guardar o banco','Deixar aqui']);if(r===1)guarda();if(r===0){if(S.sentou===S.dia)return aviso('Você já descansou hoje.');S.sentou=S.dia;S.en=Math.min(100,S.en+25);S.t+=.5;aviso('Você descansou. Energia +25.');if(segue())coracoes(S.x,S.y-36)}}]:[`Guardar ${ITENS[k].n.toLowerCase()}`,guarda]}
  const o=ob(i),s=sit(i),k=s==='toco'?'toco':o.k,q=COLETA[k];
  if(temMusgo(i))return['Tirar musgo',()=>{S.musgo[i]=S.dia+4;solta('musgo',1+(Math.random()*2|0),x,y-8);poeira(x,y-10,'#93bf43');toca(62,66);soma('musgo')}];
  if(s==='vazio')return['Olhar',()=>aviso(k==='amora'?'Sem amoras por enquanto. Elas voltam em poucos dias.':'Sem frutas por enquanto. Elas voltam em poucos dias.')];
  if(!q.g)return[q.ac,()=>{S.mundo[i]={d:S.dia+q.volta,e:q.fica?'vazio':'sumiu'};treme[i]=.5;for(const n in q.d)for(let j=0;j<q.d[n];j++)solta(n,1,x+(q.bal?(Math.random()-.5)*30:0),y+(q.bal?3:0));if(q.bal)for(let j=0;j<8;j++)add(x+(Math.random()-.5)*34,y-30-Math.random()*16,0,8,1.6,PAL[est()].c[3],'p');toca(67,71);soma('coleta');atualiza(i)}];
  if(!S.kit)return[q.ac,()=>aviso(`Você precisa de ${NOMEF[q.f]}, e ainda não tem.`)];
  const total=golpesDe(q),bate=async()=>{if(S.en<1){aviso('Sem energia. Coma uma fruta ou durma.');segura=false;return}S.en=Math.max(0,S.en-.8);golpe=.3;golpeF=q.f;S.mao='';treme[i]=.22;pose=null;
    dano[i]=(dano[i]||0)+1;const pe=q.f==='picareta';poeira(x,y-(k==='arv'?8:4),pe?'#c0cbd2':q.f==='foice'?'#9ad15f':q.f==='enxada'?'#8a5a44':'#c99a68');toca(pe?57+dano[i]*2:q.f==='foice'?70:43+dano[i]);
    if(dano[i]<total)return;delete dano[i];
    if(q.toco){caindo.push({im:imgDe(o,est(),'',false),x,y:y+2,t:0,l:S.x<x?1:-1});S.mundo[i]={d:S.dia+q.volta,e:'toco'};soma('derruba');toca(38,33);for(let j=0;j<14;j++)add(x+(Math.random()-.5)*40,y-20-Math.random()*26,(Math.random()-.5)*20,8,1.8,PAL[est()].c[2+(j%2)],'p')}
    else{S.mundo[i]={d:S.dia+q.volta,e:'sumiu'};brilho(x,y-6);if(q.f==='picareta')soma('quebra');if(k==='mato')soma('mato');if(k==='cova')soma('cava')}
    for(const n in q.d)solta(n,q.d[n]+(n==='pedra'&&S.obras.ivo?1:0),x,y);if(q.semente&&Math.random()<q.semente){const z=pick(Object.keys(PLANTAS));S.sem[z]=(S.sem[z]||0)+1;aviso(`Tinha uma semente no mato: ${PLANTAS[z].n}!`)}
    if(q.tesouro){const r=Math.random();if(r<.18){solta('reliquia',1,x,y);aviso('Uma relíquia! Isso vale um bom dinheiro.')}else if(r<.5){const m=15+(Math.random()*30|0);S.moedas+=m;aviso(`Você achou ${m} moedas enterradas!`)}else if(r<.75)solta('cobre',2,x,y);else solta('concha',3,x,y)}
    atualiza(i);if(segue()&&pronto(mis())){await espera(800);await depois()}};
  return[total>1?`${q.ac} ${dano[i]||0}/${total}`:q.ac,bate,true]}
/* oficina */
function oficina(coz,rem){return new Promise(ok=>{const f=()=>{fecha();ok()};const des=()=>{const L=RECEITAS.filter(r=>!!r.coz===!!coz&&!!r.rem===!!rem&&(!r.up||S.kit&&(S.up[r.up]||0)===(r.nv||1)-1));
    abre(`<div class="caixa" role="dialog"><h2>${rem?'Bancada de remédios':coz?'Fogão':'Oficina'}</h2>${L.map((r,i)=>{const pode=Object.entries(r.c).every(([k,n])=>(S.bag[k]||0)>=n);return`<div class="item"><img src="${ic(r.up||r.k)}" alt=""><div>${r.n||ITENS[r.k].n}<small>${r.t} ${Object.entries(r.c).map(([k,n])=>`${ITENS[k].n} ${S.bag[k]||0}/${n}`).join(', ')}</small></div><div class="op"><button class="bt" data-r="${i}" ${pode?'':'disabled'}>Fazer</button></div></div>`}).join('')}<div class="op"><button class="bt b2" id="xf">Fechar</button></div></div>`,'escuro');
    fechar=f;$('xf').onclick=f;veu.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=L[+b.dataset.r],t=veu.querySelector('.caixa').scrollTop;for(const k in r.c)mais(k,-r.c[k]);if(r.up)S.up[r.up]=(S.up[r.up]||0)+1;else mais(r.k,r.qt||1);toca(67,71,76);soma('oficina');if(rem)soma('remedio');des();veu.querySelector('.caixa').scrollTop=t;aviso(`Pronto: ${r.n||ITENS[r.k].n}!`)});$('xf').focus({preventScroll:true})};des()})}
function colocar(k){if(S.vis)return aviso('Aqui não. Esta casa já tem dono.');const[x,y]=alvo(),i=I(x,y);if(!dentro(x,y)||solido[i]||ob(i)||S.hor[x+','+y]||![1,2,6].includes(tipo[i])||tipo[i]!==6&&dcam(x+.5,y+.5)<.5||Math.hypot(S.x-x*T-8,S.y-y*T-8)<9)return aviso('Aqui não cabe. Vire para um espaço livre, fora da trilha.');S.pos[i]=k;mais(k,-1);atualiza(i);toca(55,62);brilho(x*T+8,y*T+6)}
/* mapa */
function mapa(){return new Promise(ok=>{abre(`<div class="caixa mapa" role="dialog"><h2>Mapa da ilha</h2><div class="mp"><canvas id="mpc" width="${W}" height="${HM}"></canvas>${GEO.nomes.map(([n,x,y])=>`<span style="left:${x/W*100}%;top:${y/HM*100}%" ${S.obras.lia&&!naCasa()?`role="button" tabindex="0" class="vai" data-v="${n}"`:''}>${n}</span>`).join('')}<i class="ela" style="left:${(naCasa()?foraEm()[0]:S.x)/T/W*100}%;top:${(naCasa()?foraEm()[1]:S.y)/T/HM*100}%"></i><i class="par" style="left:${(parN.y>HM*T?foraEm()[0]:parN.x)/T/W*100}%;top:${(parN.y>HM*T?foraEm()[1]:parN.y)/T/HM*100}%"></i></div><p>Você é o ponto coral. ${esc(parN.n)} é o amarelo.${S.ponte?'':' A ponte da pedreira está quebrada.'}</p><button class="bt" id="xf">Fechar</button></div>`,'escuro');
  const x=$('mpc').getContext('2d'),C={vila:'#7bbb60',pomar:'#97cf74',mata:'#4f8f55',mangue:'#64784f',pedreira:'#a39d9c'};for(let j=0;j<HM;j++)for(let i=0;i<W;i++){const k=I(i,j),t=tipo[k];x.fillStyle=t===0?(hash(i,j)>.9?'#3ba3b3':'#2f93a6'):t===5?'#8a5a44':t===1?'#edd3a0':dcam(i+.5,j+.5)<1?'#dab78c':C[bio(i,j)];x.fillRect(i,j,1,1);if(OBJ[k]?.k==='arv'&&sit(k)===''){x.fillStyle='#2f6b52';x.fillRect(i,j,1,1)}}
  for(const[a,b,c,d,e]of[[10,11,5,4,'#d3654a'],[28,12,5,4,'#377577'],[42,8,3,6,'#fff'],...CASAS.map(([a,b])=>[a,b-1,5,4,'#d3654a'])]){x.fillStyle=e;x.fillRect(a,b,c,d)}
  const f=()=>{fecha();ok()};veu.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const i=GEO.nomes.findIndex(n=>n[0]===b.dataset.v);if(i===4&&!S.ponte)return aviso('A ponte da pedreira ainda está quebrada.');f();ocupado++;cortina(()=>{S.x=VIAGEM[i][0]*T;S.y=VIAGEM[i][1]*T;S.t=Math.min(23.5,S.t+.5);if(segue()){parN.x=S.x+15;parN.y=S.y;comecaTrilha()}bichos=[];const l=CAES.luna;for(const k in CAES)if(S.caes[k].seg){CAES[k].x=S.x-16;CAES[k].y=S.y}hist=[]}).finally(()=>ocupado--)});fechar=f;$('xf').onclick=f;foca()})}
const pedidoDe=m=>PEDIDOS[m.id][(S.dia+m.id.length)%4];

/* bichos: passarinhos e borboletas perto dela */
let bichos=[];
function passoBichos(dt,t){if(calmo)return;if(bichos.length<7&&Math.random()<dt*1.2){const a=Math.random()*6.3,x=S.x+Math.cos(a)*(vw*.5),y=S.y+Math.sin(a)*(vh*.5),i=I(clamp(x/T|0,0,W-1),clamp(y/T|0,0,H-1));if(tipo[i]===2&&!solido[i])bichos.push({x,y,k:!noite()&&Math.random()<.55?'b':'p',f:Math.random()*9,c:pick(['#ffc857','#ffc4d4','#a9d4ff','#fff3dc']),z:0,l:Math.random()<.5?1:-1})}
  for(const b of bichos){b.f+=dt;const d=Math.hypot(b.x-S.x,b.y-S.y);if(b.k==='b'){b.x+=Math.sin(b.f*1.7)*16*dt;b.y+=Math.cos(b.f*1.3)*12*dt;b.z=12+Math.sin(b.f*4)*3}else{if(d<46&&!b.v){b.v=1;b.l=b.x>S.x?1:-1;toca(88,90)}if(b.v){b.x+=b.l*95*dt;b.y-=24*dt;b.z+=52*dt}}b.fim=d>vw}
  bichos=bichos.filter(b=>!b.fim)}

/* ---------- ações por contexto ---------- */
const alvo=()=>[Math.floor((S.x+P.dx*13)/T),Math.floor((S.y-3+P.dy*12)/T)];
const perto=(x,y,r=22)=>Math.hypot(S.x+P.dx*6-x,S.y+P.dy*6-y)<r;
const aravel=(x,y)=>dentro(x,y)&&tipo[I(x,y)]===2&&!solido[I(x,y)]&&!ob(I(x,y))&&bio(x,y)!=='pedreira'&&dcam(x+.5,y+.5)>1.1&&Math.hypot(x-30,y-20)>4.6;
const FER=['enxada','regador','semente','vara','bolsa'];
function acao(){
  if(S.vis==='farm')return acaoFarm();
  const g=S.conchas.findIndex(c=>perto(c[0]*T+8,c[1]*T+10,16));if(g>=0&&!(!segue()&&!vaga&&perto(parN.x,parN.y,14)))return['Pegar concha',async()=>{S.conchas.splice(g,1);mais('concha');S.mao='concha';soma('concha');toca(78,81);if(quer('concha'))aviso(`Conchas: ${feito('concha')} de ${mis().n}`);await depois()}];
  for(const m of[...MOR,...(segue()||vaga?[]:[parN])])if(perto(m.x,m.y,21))return[`Falar com ${m.n}`,()=>conversar(m)];
  for(const k in CAES){const c=CAES[k];if(!cs(c).seg&&!bolinha&&perto(c.x,c.y,17))return perdida(c)?['Abraçar a Luna'.replace('Luna',c.n),async()=>{c.sent=9;coracoes(c.x,c.y-20);late(c);soma('luna');cs(c).seg=true;await depois()}]:[`Cuidar: ${c.n}`,()=>cuidar(c)]}
  if(perto(16.5*T,15.9*T,20))return quer('carta')&&!feito('carta')?['Pegar a carta',()=>{soma('carta');toca(74,78);aviso(`A carta é de ${parN.n}. Hora de devolver.`)}]:S.cor.length?['Abrir correio',async()=>{const c=S.cor.shift();await papel(`De: ${c.de}`,`${c.t}\n\nJunto veio: ${ITENS[c.k].n.toLowerCase()} (${c.n}) e ${c.m} moedas.`,'Guardar');mais(c.k,c.n);S.moedas+=c.m}]:['Ver correio',()=>aviso('Nada no correio hoje.')];
  if(perto(8.5*T,16.9*T,20))return['Vender',()=>lista('vender')];
  if(naCasa())return S.vis?acaoVisita():acaoCasa();
  if(P.dy<0)for(const id of DONOS){const[a,b]=portaDe(id);if(perto(a,b-8,14))return[`Visitar ${id==='par'?parN.n:MOR.find(m=>m.id===id).n}`,()=>visita(id)]}
  {const[a,b]=portaDe('farm');if(P.dy<0&&perto(a,b-8,14))return['Entrar na farmácia',entraFarm]}
  if(perto(12.5*T,15.2*T,16))return['Entrar em casa',()=>porta(true)];
  if(perto(TIGF[0]*T,TIGF[1]*T,13))return acaoTig();
  for(const k in OBRAS){const[x,y,w,h]=OBRAS[k],cx=(x+(w||4)/2)*T,by=(y+(h||0))*T;if(k==='tonico'?perto(30*T,37*T,18):Math.abs(S.x-cx)<w*T/2+6&&S.y>by-4&&S.y<by+20&&P.dy<=0){const m=MOR.find(m=>m.id===k);
    return S.obras[k]?k==='rosa'&&S.mel!==S.dia?['Pegar mel',()=>{S.mel=S.dia;ganhou('mel',2);toca(74,78)}]:[VILA[k].obra,()=>falar(null,`${VILA[k].obra}. ${VILA[k].bonus}`)]:['Olhar',()=>falar(null,`Aqui ficava: ${VILA[k].obra.toLowerCase()}. ${m.n} deve saber como reerguer.`)]}}
  if(perto(30.5*T,16.2*T,14))return['Entrar na venda',async()=>{const i=await falar(MOR[0],'Pode entrar, a casa é sua!',['Comprar sementes','Vender','Sair']);if(i===0)await lista('comprar');if(i===1)await lista('vender')}];
  if(perto(43.5*T,14.3*T,22))return['Ver o farol',()=>falar(null,S.fim?'A luz gira devagar sobre o mar. Está quentinho aqui.':`O farol está apagado. Janelas acesas: ${nJ()} de 8. Cada lembrança de vocês traz mais luz.`)];
  if(perto(18.5*T,14.9*T,20))return['Usar a oficina',()=>oficina()];
  if(!S.ponte&&perto(PQ.x0*T,32*T,30))return['Consertar a ponte',async()=>{if(!quer('ponte'))return void await falar(null,'A ponte da pedreira caiu. Uma pessoa sozinha não consegue levantar essas tábuas.');if((S.bag.madeira||0)<20||(S.bag.pedra||0)<10)return void await falar(null,`Faltam materiais: madeira ${S.bag.madeira||0}/20, pedra ${S.bag.pedra||0}/10.`);
    mais('madeira',-20);mais('pedra',-10);await cortina(()=>{S.ponte=true;S.t=Math.min(23,S.t+1);refazMundo()});toca(62,66,69,74);soma('ponte');await depois()}];
  {const a=acaoObj();if(a)return a}
  for(const k in CAES){const c=CAES[k];if(cs(c).seg&&!bolinha&&Math.hypot(S.x+P.dx*13-c.x,S.y+P.dy*13-c.y)<11)return[`Cuidar: ${c.n}`,()=>cuidar(c)]}
  if(segue()&&Math.hypot(S.x+P.dx*13-parN.x,S.y+P.dy*13-parN.y)<11)return[`Falar com ${parN.n}`,()=>conversar(parN)];
  const[x,y]=alvo(),k=x+','+y,h=S.hor[k],f=FER[S.fer],horta=aravel(x,y);
  if(h?.c&&h.a>=PLANTAS[h.c].d)return['Colher',async()=>{const c=h.c;h.c=null;h.a=0;mais(c);S.mao=c;brilho(x*T+8,y*T+4);toca(74,78);aviso(`Você colheu: ${PLANTAS[c].n}`);soma('colhe')}];
  const gasta=n=>{if(S.en<n){aviso('Sem energia. Coma algo ou durma.');return false}S.en-=n;return true};
  if(f==='enxada'&&S.kit&&horta&&!h)return['Arar',()=>{if(gasta(2)){S.mao='';S.hor[k]={w:S.chuva,c:null,a:0};poeira(x*T+8,y*T+10,'#8a5a44');toca(45)}}];
  if(f==='regador'&&S.kit&&h&&!h.w)return['Regar',()=>{if(gasta(1)){S.mao='';for(const j of S.up.regador?[-1,0,1]:[0]){const g=S.hor[(x+(P.dy?j:0))+','+(y+(P.dx?j:0))];if(g){g.w=true;poeira((x+(P.dy?j:0))*T+8,(y+(P.dx?j:0))*T+8,'#8fd0c8')}};toca(64,67)}}];
  if(f==='semente'&&h&&!h.c){const s=S.sem[S.sel]?S.sel:Object.keys(S.sem).find(q=>S.sem[q]);return s?['Plantar',()=>{S.mao='';S.sel=s;h.c=s;h.a=0;S.sem[s]--;toca(60,64)}]:['Sem sementes',()=>aviso('Compre sementes na venda, na praça.')]}
  if(f==='vara'){for(const d of[14,26]){const a=Math.floor((S.x+P.dx*d)/T),b=Math.floor((S.y-2+P.dy*d)/T);if(!dentro(a,b)||tipo[I(a,b)]===0)return['Pescar',pescar]}}
  if(h&&!h.c&&f!=='semente')return h.w||f==='regador'?null:['Terra pronta',()=>aviso('Escolha as sementes para plantar.')];
  if(h?.c&&!h.w)return['Falta água',()=>aviso('Escolha o regador para molhar.')];
  if(segue()&&perto(parN.x,parN.y,30))return[`Falar com ${parN.n}`,()=>conversar(parN)];
  return null}
const acaoTig=()=>['Encher a tigela',()=>{if(S.tig>=6)return aviso('A tigela já está cheia.');if(!S.bag.racao)return aviso('Você não tem ração. Compre na venda ou faça no fogão.');const n=Math.min(6-S.tig,S.bag.racao);mais('racao',-n);S.tig+=n;toca(55,58);aviso(`Tigela com ${S.tig} porções. Eles comem quando têm fome.`)}];
async function porta(entra){await cortina(()=>{if(entra){S.x=(SX+8)*T;S.y=(SY+SALA.h-1.4)*T;P.dir=1;P.dx=0;P.dy=-1}else{const v=S.vis&&portaDe(S.vis);S.vis='';S.x=v?v[0]:12.5*T;S.y=v?v[1]:16.7*T;P.dir=0;P.dx=0;P.dy=1;recolheMor()}if(segue()){parN.x=S.x+15;parN.y=S.y;comecaTrilha()}pose=null;bolinha=null;bichos=[];poeCaes()});salvar()}
function acaoCasa(){const p=(x,y,r=20)=>perto((SX+x)*T,(SY+y)*T,r);
  if(p(5,4.8,17))return['Preparar remédios',()=>oficina(false,true)];
  if(p(8,8.7,16)&&P.dy>0)return['Sair de casa',()=>porta(false)];
  if(p(2,3,22)||p(3.2,1.8,14))return['Dormir',async()=>{if(await falar(null,'Dormir até amanhã? O jogo é salvo.',['Dormir','Ainda não'])===0)await dormir()}];
  if(p(5,1.2,17))return['Ver o diário',diario];if(p(8,1.2,17))return['Sentar perto do fogo',async()=>{if(S.sentou===S.dia)return aviso('O fogo estala. Está quentinho aqui.');S.sentou=S.dia;S.en=Math.min(100,S.en+25);S.t+=.5;aviso('Você descansou. Energia +25.')}];
  if(p(13,1.2,34)&&P.dy<=0&&S.y<(SY+2.4)*T)return['Cozinhar',()=>oficina(true)];if(p(TIG[0]-SX,TIG[1]-SY,15))return acaoTig();if(p(10.2,1.1,13))return['Ver lembranças',album];
  {const a=acaoObj();if(a)return a}
  for(const k in CAES){const c=CAES[k];if(cs(c).seg&&perto(c.x,c.y,18))return[`Cuidar: ${c.n}`,()=>cuidar(c)]}
  return segue()&&perto(parN.x,parN.y,20)?[`Falar com ${parN.n}`,()=>conversar(parN)]:null}
async function agir(){if(ocupado||!rodando)return;const a=acao();if(a?.[2]&&golpe>0)return;if(!a){if(S.vis==='farm')return;const d=['A enxada funciona na grama livre. Machado, picareta e foice ela usa sozinha.','O regador molha terra arada.','Sementes vão na terra arada.','Use a vara de frente para o mar.','']; if(d[S.fer])aviso(d[S.fer]);return}
  ocupado++;try{await a[1]()}finally{ocupado--;if(!a[2])teclas.clear();hud()}}
const painel=async f=>{if(ocupado||!rodando)return;ocupado++;try{await f()}finally{ocupado--;teclas.clear();hud()}};
function escolhe(i){if(ocupado||turno)return;if(i<2&&!S.kit)return aviso(`Você ainda não tem ${NOMEF[FER[i]]}.`);if(i<4)S.mao='';if(i===4)return painel(()=>lista('bolsa'));if(i===2&&S.fer===2){const k=Object.keys(PLANTAS).filter(k=>S.sem[k]);if(k.length)S.sel=k[(k.indexOf(S.sel)+1)%k.length]}S.fer=i;hud()}

/* ---------- HUD ---------- */
$('barra').innerHTML=FER.map((f,i)=>`<button data-f="${i}" aria-label="${['Enxada','Regador','Sementes','Vara de pesca','Bolsa'][i]}"><img alt=""><span></span></button>`).join('');
const bs=[...$('barra').children];bs.forEach((b,i)=>{b.onclick=()=>{escolhe(i);b.blur()};b.firstChild.src=i===2?'':ic(FER[i])});
$('imoeda').src=ic('moeda');$('icarta').src=ic('carta');$('dedica').textContent=CONFIG.dedicatoria;
let rot='';
function hud(){const m=Math.floor(S.t*6)*10;$('hora').textContent=`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
  $('dia').textContent=`${PAL[est()].n}, dia ${S.dia}`;$('moedas').textContent=S.moedas;$('ncartas').textContent=`${completa()?S.m+'/14':nLemb()+'/5'}`;
  $('pista').textContent=pistaTxt();$('barra').style.visibility=turno||S.pro?'hidden':'';
  $('energia').firstChild.style.width=S.en+'%';const s=S.sem[S.sel]?S.sel:Object.keys(S.sem).find(k=>S.sem[k])||S.sel;const u=ic('s_'+s);if(bs[2].firstChild.src!==u)bs[2].firstChild.src=u;bs[2].lastChild.textContent=S.sem[s]||0;
  bs.forEach((b,i)=>{b.setAttribute('aria-pressed',i===S.fer);b.classList.toggle('falta',i<2&&!S.kit)})}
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
  if(['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();if(!e.repeat){segura=true;agir()}}
  if(e.code==='KeyM')painel(mapa);if(e.code==='KeyJ')painel(diario);
  if(/^Digit[1-5]$/.test(e.code))escolhe(+e.code[5]-1);if(e.code==='KeyI')escolhe(4)});
addEventListener('keyup',e=>{teclas.delete(MAPA[e.code]);if(['KeyE','Space','Enter'].includes(e.code))segura=false});addEventListener('blur',()=>{teclas.clear();segura=false});
let joy=null;const tela=$('tela');
tela.addEventListener('pointerdown',e=>{if(!rodando||ocupado)return;if(e.pointerType==='mouse'){const r=[e.clientX/esc_+cam.x-S.x,e.clientY/esc_+cam.y-S.y+8];if(Math.hypot(...r)<44&&Math.hypot(...r)>5)vira(...r);segura=true;agir()}else if(!joy){joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};tela.setPointerCapture(e.pointerId)}});
tela.addEventListener('pointermove',e=>{if(joy?.id===e.pointerId){const a=e.clientX-joy.x,b=e.clientY-joy.y,l=Math.hypot(a,b);joy.dx=l<9?0:a/Math.max(l,42);joy.dy=l<9?0:b/Math.max(l,42)}});
for(const n of['pointerup','pointercancel'])tela.addEventListener(n,e=>{if(joy?.id===e.pointerId)joy=null});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==joy?.id)segura=false});$('acao').onpointerdown=()=>{golpe=Math.max(golpe,.3);segura=true;};$('bdiario').onclick=e=>{e.currentTarget.blur();painel(diario)};$('bmapa').onclick=e=>{e.currentTarget.blur();painel(mapa)};
$('acao').onclick=e=>{e.currentTarget.blur();agir()};$('bcartas').onclick=()=>painel(album);
$('bsom').onclick=e=>{ligaSom();som=!som;if(mestre)mestre.gain.value=som?.5:0;e.currentTarget.textContent=som?'Som':'Mudo';e.currentTarget.blur()};
function vira(a,b){if(Math.abs(a)>Math.abs(b)){P.dir=2;P.flip=a<0;P.dx=Math.sign(a);P.dy=0}else{P.dir=b>0?0:1;P.dx=0;P.dy=Math.sign(b)}}

/* ---------- partículas ---------- */
let parts=[];const add=(x,y,vx,vy,v,c,k)=>parts.push({x,y,vx,vy,v,c,k});
const coracoes=(x,y)=>{if(Math.abs(x-parN.x)<14&&Math.abs(y+35-parN.y)<14)posePar('feliz');for(let i=0;i<6;i++)add(x+(Math.random()-.5)*16,y,(Math.random()-.5)*10,-14-Math.random()*12,1.4,'#f0647b','h')};
const poeira=(x,y,c)=>{for(let i=0;i<9;i++)add(x,y,(Math.random()-.5)*46,-Math.random()*40,.45,c)};
const brilho=(x,y)=>{for(let i=0;i<9;i++)add(x,y,(Math.random()-.5)*50,-10-Math.random()*36,.7,'#ffe694')};
const fogos=(x,y)=>{const c=pick(['#ffc857','#f0647b','#8fd0c8','#ffc4d4']);for(let i=0;i<34;i++){const a=i/34*6.28,v=22+Math.random()*28;add(x,y,Math.cos(a)*v,Math.sin(a)*v,1.5,c,'f')}toca(83,86)};

/* ---------- laço ---------- */
let c2,esc_=3,vw,vh,cam={x:0,y:0},luz;const cxt=()=>tela.getContext('2d');
function mede(){const w=innerWidth||360,h=innerHeight||640;esc_=Math.max(2,Math.floor(Math.min(w/300,h/190)));vw=Math.ceil(w/esc_);vh=Math.ceil(h/esc_);tela.width=vw;tela.height=vh;tela.style.width=vw*esc_+'px';tela.style.height=vh*esc_+'px';c2=cxt();c2.imageSmoothingEnabled=false;luz=cv(vw,vh)}
addEventListener('resize',mede);window.visualViewport?.addEventListener('resize',mede);addEventListener('orientationchange',()=>setTimeout(mede,350));
// iPhone: o som só volta depois de um toque, e a pinça não pode dar zoom na página
for(const n of['pointerup','touchend'])addEventListener(n,()=>{if(rodando&&A&&A.state!=='running')A.resume?.()},{passive:true});
addEventListener('gesturestart',e=>e.preventDefault());
const livre=(x,y)=>{for(const[a,b]of[[-4,-4],[4,-4],[-4,1],[4,1]]){const i=Math.floor((x+a)/T),j=Math.floor((y+b)/T);if(!dentro(i,j)||solido[I(i,j)])return false}return true};
// ninguém fica preso: quem estiver dentro de algo sólido vai para o ponto livre mais próximo (personagens se atravessam)
function desprende(m){if(m.x<0||livre(m.x,m.y))return;let d=1e9,q=null;const X=Math.floor(m.x/T),Y=Math.floor(m.y/T);for(let r=1;r<9&&!q;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const x=(X+a+.5)*T,y=(Y+b+.6)*T,e=Math.hypot(x-m.x,y-m.y);if(e<d&&livre(x,y)){d=e;q=[x,y]}}if(q){m.x=q[0];m.y=q[1]}}
function vagueia(m,dt,raio,v){m.esp-=dt;if(m.esp<0){if(m.vx||m.vy||Math.random()<.4){m.vx=m.vy=0;m.esp=1.5+Math.random()*3}else{const d=pick([[1,0],[-1,0],[0,1],[0,-1]]);m.vx=d[0]*v;m.vy=d[1]*v;m.esp=.5+Math.random()}}
  if(m.vx||m.vy){const x=m.x+m.vx*dt,y=m.y+m.vy*dt;if(livre(x,y)&&Math.hypot(x-m.hx,y-m.hy)<raio){m.x=x;m.y=y;m.anda+=dt*7;m.dir=m.vx?2:m.vy>0?0:1;if(m.vx)m.flip=m.vx<0}else m.vx=m.vy=0}
  m.fr=m.vx||m.vy?m===parN?1+(m.anda|0)%4:[0,1,0,2][(m.anda|0)%4]:0}
let ult=0,ts=0,hh=0,pfx=0;
function passoJogo(dt){
  if(!ocupado){let a=(teclas.has('d')?1:0)-(teclas.has('e')?1:0),b=(teclas.has('b')?1:0)-(teclas.has('c')?1:0);if(a&&b){a*=.707;b*=.707}if(joy){a=joy.dx;b=joy.dy}
    if(a||b){pose=null;parada=0;vira(a,b);const v=(fase()>=2?104:88)*dt;if(livre(S.x+a*v,S.y))S.x+=a*v;if(livre(S.x,S.y+b*v))S.y+=b*v;P.anda+=dt*9*Math.min(1,Math.hypot(a,b)+.2);P.fr=1+(P.anda|0)%4}else{P.fr=0;parada+=dt;if(!pose&&S.en<12)fazPose('cansada',.5);else if(!pose&&!naMao()&&parada>9){fazPose('danca',4);parada=0}}
    if(!turno)S.t+=dt/34; // um dia dura uns dez minutos
    desprende(S);for(const m of MOR)if(!m.guia)desprende(m);if(!segue()&&!parN.guia)desprende(parN);for(const k in CAES)if(!S.caes[k].seg&&!bolinha)desprende(CAES[k]);
    recolheMor();for(const m of MOR)if(!m.guia)vagueia(m,dt,30,20);if(segue())acompanha(dt);else if(!parN.guia)vagueia(parN,dt,14,16);if(vaga)passoVaga(dt);passoCaes(dt);
    if(S.t>=24){S.t=23.99;ocupado++;dormir(true).finally(()=>{ocupado--;hud()})}
    passoNatureza(dt);if(!naCasa())passoBichos(dt);hh+=dt;if(hh>.4){hh=0;hud()}ts+=dt;if(ts>8){ts=0;salvar()}}
  rotulo()}
function quadro(t){const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(rodando)passoJogo(dt);musica();desenha(t,dt);requestAnimationFrame(quadro)}

function desenhaSala(x,t){if(S.vis)return desenhaVis(x,t);x.drawImage(salaS,(SX-1)*T,(SY-4)*T);const n=S.t>18.3||S.t<5.5,X=SX*T,Y=SY*T;
  for(const a of[3.55,9.6]){const px=X+a*T,py=Y-42;x.fillStyle='#8a5a44';x.fillRect(px-2,py-2,24,26);x.fillStyle=n?'#1e2a5c':S.chuva?'#8fa9b8':'#8fd8ee';x.fillRect(px,py,20,22);x.fillStyle=n?'#fff3dc':'#ffffff';if(n){x.fillRect(px+4,py+5,1,1);x.fillRect(px+14,py+8,1,1);x.fillRect(px+13,py+3,3,3)}else x.fillRect(px+3,py+6,8,3);x.fillStyle='#fff3dc';x.fillRect(px+9,py,2,22);x.fillRect(px,py+10,20,2)}
  const P_=[[.4,-44],[1.5,-46],[2.5,-43],[11,-46],[12.1,-44],[13.2,-46],[14.3,-44],[15.1,-46],[11,-28],[12.1,-27],[15.1,-28],[.4,-27],[1.5,-28],[2.5,-27]];const qd=completa()?MIS.slice(0,S.fim?14:Math.min(14,S.m)).map(q=>q.ic):[...EXTRA().filter(e=>e[2]).map(e=>e[1]),...(S.fim?['anel']:[])];for(let i=0;i<qd.length;i++){const a=X+P_[i][0]*T,b=Y+P_[i][1],m=icones[qd[i]]||icones.coracao;x.fillStyle='#6a4338';x.fillRect(a-1,b-1,15,15);x.fillStyle='#fff3dc';x.fillRect(a,b,13,13);x.drawImage(m,a+1,b+1,11,11)}
  desenhaTig(x,TIG)}
const desenhaTig=(x,[a,b])=>{const X=a*T-9|0,Y=b*T-4|0;for(const o of[0,14]){x.fillStyle='#2b2540';x.fillRect(X+o,Y,12,7);x.fillStyle=o?'#8fd0c8':'#f0644b';x.fillRect(X+o+1,Y+1,10,5);x.fillStyle=o?'#c9f0e6':S.tig?'#8a5238':'#a5392c';x.fillRect(X+o+2,Y+1,8,o?2:S.tig>2?3:2)}};
function desenha(t,dt){if(ceu)return pintaCeu(c2,t);const x=c2,hora=rodando?S.t:18.35+Math.sin(t/9000)*.15;
  const foco=!rodando?{x:43.5*T-(vw>260?vw*.17:0),y:10*T-(vw>vh?0:38)}:cena||{x:S.x,y:S.y-10};
  const cx=clamp(foco.x-vw/2,0,Math.max(0,W*T-vw)),cy=clamp(foco.y-vh/2,rodando?0:-60,Math.max(0,HM*T-vh)),dc=rodando&&naCasa();
  if(cena){cam.x+=(cx-cam.x)*.04;cam.y+=(cy-cam.y)*.04}else if(dc){const V=S.vis==='farm'?FARM:S.vis?VIS:SALA,lw=(V.w+1)*T,lh=(V.h+8)*T,mx=(V.x+V.w/2)*T,my=(V.y+V.h/2-3.2)*T;cam.x=vw>=lw?mx-vw/2:clamp(foco.x-vw/2,mx-lw/2,mx+lw/2-vw);cam.y=vh>=lh?my-vh/2:clamp(foco.y-vh/2,my-lh/2,my+lh/2-vh)}else{cam.x=cx;cam.y=cy}
  const X=Math.round(cam.x),Y=Math.round(cam.y),fa=calmo?0:(t/420|0)%4,at=agua[fa];
  if(dc){x.fillStyle='#1b1420';x.fillRect(0,0,vw,vh)}else for(let j=Math.floor(Y/64)*64;j<Y+vh;j+=64)for(let i=Math.floor(X/64)*64;i<X+vw;i+=64)x.drawImage(at,i-X,j-Y);
  x.save();x.translate(-X,-Y);if(dc)desenhaSala(x,t);else{const f=calmo?0:[0,1,2,1][(t/520|0)%4],a0=Math.max(0,Math.floor(X/BL)),b0=Math.max(0,Math.floor(Y/BL)),a1=Math.min(Math.ceil(W*T/BL)-1,Math.floor((X+vw)/BL)),b1=Math.min(Math.ceil(H*T/BL)-1,Math.floor((Y+vh)/BL));
    for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const k=pegaBloco(a,b);if(k.esps)x.drawImage(k.esps[f],a*BL,b*BL);x.drawImage(k.c,a*BL,b*BL)}
    if(rodando)busca:for(let b=Math.max(0,b0-1);b<=Math.min(Math.ceil(H*T/BL)-1,b1+1);b++)for(let a=Math.max(0,a0-1);a<=Math.min(Math.ceil(W*T/BL)-1,a1+1);a++)if(!blocos.has(a+b*100)){pegaBloco(a,b);break busca}}
  for(const k in S.hor){const[a,b]=k.split(',').map(Number),h=S.hor[k],c=h.w?['#5b3a38','#6d4740','#4b2f33']:['#8a5a44','#a16d50','#744a3c'];x.fillStyle=c[0];x.fillRect(a*T,b*T+1,16,14);x.fillRect(a*T+1,b*T,14,16);x.fillStyle=c[1];for(let i=2;i<16;i+=5)x.fillRect(a*T+1,b*T+i,14,2);x.fillStyle=c[2];for(let i=4;i<16;i+=5)x.fillRect(a*T+1,b*T+i,14,1)}
  if(rodando&&!dc)desenhaTig(x,TIGF);
  const E=[],e=est();
  for(const c of coisas){const im=c.vis?(c.vis[S?.vis]||c.vis.par):c.obra?(S.obras[c.obra]?obraS[c.obra]:c.obra==='tonico'?obraS.tonico0:obraS.ruina):c.img==='ipeA'?ipeAmarelo:c.img==='ipeR'?ipeRosa:c.img;if(c.x+50<X||c.x-50>X+vw||c.y<Y||c.y-170>Y+vh)continue;E.push({y:c.y,im,x:c.x-im.width/2,ty:c.y-im.height+2,s:c.s0||im.width>60?0:im.width*.3,cx:c.x,
    a:rodando&&im.width>=50&&!c.farol&&im!==balcF&&S.y<c.y-4&&S.y>c.y-im.height+6&&Math.abs(S.x-c.x)<im.width*.42?.45:1,farol:c.farol})}
  for(let j=Math.max(0,Math.floor(Y/T)-1),j1=Math.min(H-1,Math.floor((Y+vh)/T)+4);j<=j1;j++)for(let i=Math.max(0,Math.floor(X/T)-2),i1=Math.min(W-1,Math.floor((X+vw)/T)+2);i<=i1;i++){const n=I(i,j),mv=S.pos[n],o=mv?null:ob(n);if(!o&&!mv)continue;const si=mv?'':sit(n),im=mv?moveis[mv]:imgDe(o,e,si,temMusgo(n)),g=im.height>50&&!mv,cx_=i*T+8,by=j*T+14;
    let dx=treme[n]?Math.round(Math.sin(t/22)*(g?2:1.4)):0;const pl=o&&COLETA[o.k].solto&&o.k!=='cova'&&o.k!=='galho';if(pl&&rodando&&Math.abs(S.x-cx_)<11&&Math.abs(S.y-by)<10)dx=S.x<cx_?2:-2;
    E.push({y:o?.k==='cova'?j*T-20:by,im,x:cx_-im.width/2+dx,ty:by-im.height+2,s:o?.k==='cova'||o?.k==='mato'?0:im.width*(g?.3:.36),cx:cx_,a:g&&rodando&&S.y<by-4&&S.y>by-im.height+6&&Math.abs(S.x-cx_)<im.width*.42?.45:1})}
  for(const c of caindo)E.push({y:c.y+1,q:c});for(const q of quedas)E.push({y:q.y+2,im:icones[q.k],x:q.x-icones[q.k].width/2,ty:q.y-icones[q.k].height-q.z+2,s:4,cx:q.x,a:1});
  for(const k in S.hor){const h=S.hor[k];if(!h.c)continue;const[a,b]=k.split(',').map(Number),d=PLANTAS[h.c].d,s=h.a>=d?3:h.a===0?0:h.a/d<.5?1:2;E.push({y:b*T+13,im:PS[h.c][s],x:a*T-2,ty:b*T-13,s:0,a:1,cx:0})}
  if(castelo?.n)E.push({y:castelo.y,im:casteloS[castelo.n-1],x:castelo.x-17,ty:castelo.y-30,s:0,a:1,cx:0});
  for(const c of S.conchas)E.push({y:c[1]*T+12,im:conchaS,x:c[0]*T+2,ty:c[1]*T+3,s:0,a:1,cx:0});
  const pes=(m,f,dir,fl,fr)=>E.push({y:m.y,im:f.q[dir][fr],x:Math.round(m.x-f.q[dir][fr].width/2),ty:Math.round(m.y)-f.q[dir][fr].height+3,s:8,cx:Math.round(m.x),fl,a:1});
  if(pose&&performance.now()>pose.ate)pose=null;
  const elaEm=(m,k,po=POSE)=>E.push({y:m.y,im:po[k],x:Math.round(m.x)-18,ty:Math.round(m.y)-35-(k==='pulo'&&!calmo?Math.abs(Math.sin(t/140))*7|0:0),s:k==='dorme'?0:8,cx:Math.round(m.x),fl:k==='danca'&&!calmo&&(t/380|0)%2===1,a:1});
  if(!rodando)elaEm({x:41.2*T,y:16.2*T},'aceno');
  else{const nm=naMao(),seg_=nm&&!(pose&&['dorme','triste','cansada','danca'].includes(pose.k));if(seg_){pes(S,turno?JALM:ELAM,P.dir===2&&P.flip?3:P.dir,false,P.fr);const im=icones[nm],bal=P.fr%2&&!calmo?1:0;E.push({y:S.y+.02,im,x:Math.round(S.x-im.width/2),ty:Math.round(S.y)-29-im.height-bal,s:0,cx:Math.round(S.x),a:1})}else if(pose)elaEm(S,pose.k);else pes(S,turno?JAL:ELA,P.dir===2&&P.flip?3:P.dir,false,P.fr);
    if(parN.cor>t){const im=icones.coracao,u=calmo?0:Math.sin(t/180)*2|0;E.push({y:parN.y+30,im,x:Math.round(parN.x-im.width/2),ty:Math.round(parN.y)-38-im.height+u,s:0,cx:Math.round(parN.x),a:1})}if(pose?.k==='danca'&&!calmo&&Math.random()<dt*2.5)add(S.x+(Math.random()-.5)*22,S.y-32,4,-12,1.2,'#b06ad0','n');{const k=parN.pula?'danca':parN.po&&parN.po.ate>t&&!parN.fr?parN.po.k:null;if(parN.joelho)pes(parN,{q:[[JOELHO()]]},0,parN.flip,0);else if(k)elaEm(parN,k,POSEP);else pes(parN,PAR,parN.dir===2&&parN.flip?3:parN.dir,false,parN.fr)}}
  for(const f of enfeites)E.push({y:f.y,im:f.im,x:f.x-f.im.width/2,ty:f.y-f.im.height+2,s:0,a:1,cx:0});
  for(const m of MOR)pes(m,m.f,m.dir,m.dir===2&&m.flip,m.fr);if(dc&&S.vis==='farm'&&!emCasa())pes(CHEFE,CHEFE.f,0,false,0);
  for(const k in CAES){const c=CAES[k],dorme=S.t<6.3&&naCasa(),f=!rodando?0:c.mv>0?(calmo?0:(t/130|0)%2):c.sent>2||dorme?2:0;if(rodando)E.push({y:c.y,im:c.im[f],x:Math.round(c.x)-18,ty:Math.round(c.y)-28,s:10,cx:Math.round(c.x),fl:c.flip,a:1})}
  E.sort((a,b)=>a.y-b.y);
  for(const s of E){if(s.q){const c=s.q;x.save();x.translate(c.x,c.y);x.rotate(c.l*Math.min(1,(c.t/.6)**2)*1.5);x.globalAlpha=clamp((.75-c.t)*5,0,1);x.drawImage(c.im,-c.im.width/2,-c.im.height);x.restore();x.globalAlpha=1;continue}if(s.s){x.fillStyle='#1d2a4438';x.beginPath();x.ellipse(s.cx,s.y,s.s,s.s*.36,0,0,7);x.fill()}x.globalAlpha=s.a;
    if(s.fl){x.save();x.translate(s.x*2+s.im.width,0);x.scale(-1,1);x.drawImage(s.im,s.x,s.ty);x.restore()}else x.drawImage(s.im,Math.round(s.x),Math.round(s.ty));x.globalAlpha=1;
    if(s.farol)JANELAS.forEach(([a,b],i)=>{const on=!rodando||(S.fim?8:nJ())>i;x.fillStyle='#4a4560';x.fillRect(s.x+a-3,s.ty+b-3,6,7);x.fillStyle=on?'#ffe39a':'#6d6785';x.fillRect(s.x+a-2,s.ty+b-2,4,5);if(on){x.fillStyle='#fffbe0';x.fillRect(s.x+a-2,s.ty+b-2,2,2)}})}
  if(parN.usa&&rodando){const im=icones[parN.usa.k],l=parN.dir===2&&parN.flip?-1:1;x.save();x.translate(parN.x+(parN.dir===2?l*9:3),parN.y-14);x.scale(l,1);x.rotate(parN.usa.b?.8:-1.2);x.drawImage(im,-3,-im.height+3);x.restore()}
  if(parN.leva&&rodando){const im=icones[parN.leva],l=parN.dir===2?(parN.flip?-1:1):0;x.drawImage(im,Math.round(parN.x+l*(parN.joelho?14:10)-im.width/2),Math.round(parN.y-(parN.joelho?12:8)-im.height/2-4))}
  if(golpe>0&&golpeF&&rodando){const g=1-golpe/.3,im=icones[golpeF],l=P.dir===2?(P.flip?-1:1):1;x.save();x.translate(S.x+P.dx*9,S.y-14+P.dy*6);x.scale(l,1);x.rotate(-1.3+g*2.1);x.drawImage(im,-3,-im.height+3);x.restore()}
  for(const b of bichos){const a=Math.round(b.x),c=Math.round(b.y-b.z);if(b.k==='b'){const w=Math.sin(b.f*16)>0?2:1;x.fillStyle=b.c;x.fillRect(a-w,c,w,3);x.fillRect(a+1,c,w,3);x.fillStyle='#2b2540';x.fillRect(a,c,1,3)}else{const v=b.v,u=v&&Math.sin(b.f*22)>0;x.fillStyle='#3f6fa8';x.fillRect(a-3,c-4,6,4);x.fillRect(b.l>0?a+2:a-5,c-6,3,3);x.fillStyle='#ffc857';x.fillRect(b.l>0?a+5:a-6,c-5,1,1);x.fillStyle='#24557c';if(v)x.fillRect(a-2,u?c-8:c-1,4,4);else x.fillRect(b.l>0?a-5:a+3,c-4,2,2);if(!v){x.fillStyle='#2b2540';x.fillRect(a-1,c,1,2);x.fillRect(a+1,c,1,2)}}}
  if(rodando&&!ocupado&&S.fer<3){const[a,b]=alvo();if(aravel(a,b)||S.hor[a+','+b]){x.fillStyle='#fff3dc';for(const[i,j]of[[0,0],[12,0],[0,15],[12,15]])x.fillRect(a*T+i,b*T+j,4,1);for(const[i,j]of[[0,0],[15,0],[0,12],[15,12]])x.fillRect(a*T+i,b*T+j,1,4)}}
  if(vaga)for(const v of vaga.v){x.fillStyle=Math.sin(v.f*6)>-.4?'#fdf6a8':'#b7c75a';x.fillRect(Math.round(v.x)-1,Math.round(v.y)-9,3,3)}
  if(rodando&&!turno&&(!S.fim||ajuda())&&!ocupado&&!segue()&&!vaga&&(!S.on&&(libera()||ajuda()||momento())||S.on&&pronto(mis())||S.on&&mis().tipo!=='conta'&&mis().tipo!=='entrega')){const a=Math.round(parN.x)-5,b=Math.round(parN.y)-50+(calmo?0:Math.round(Math.sin(t/260)*2));x.fillStyle='#2b2540';x.fillRect(a,b,11,13);x.fillRect(a+4,b+13,3,2);x.fillStyle='#fff3dc';x.fillRect(a+1,b+1,9,11);x.fillStyle='#f0644b';if(fase()>=3){x.fillRect(a+2,b+4,3,2);x.fillRect(a+6,b+4,3,2);x.fillRect(a+2,b+5,7,2);x.fillRect(a+3,b+7,5,1);x.fillRect(a+4,b+8,3,1);x.fillRect(a+5,b+9,1,1)}else{x.fillRect(a+4,b+3,3,5);x.fillRect(a+4,b+9,3,2)}}
  if(dc&&!S.vis){const f=calmo?0:Math.sin(t/110)*2|0,a=(SX+8)*T,b=SY*T+T-6;x.fillStyle='#f0644b';x.fillRect(a-7,b-9-f,14,10+f);x.fillStyle='#ffc857';x.fillRect(a-5,b-5+f,10,6-f);x.fillStyle='#fff3a8';x.fillRect(a-2,b-3,4,4)}
  if(bolinha){x.fillStyle='#2b2540';x.fillRect(bolinha.x-3,bolinha.y-6-bolinha.z,6,6);x.fillStyle='#ffc857';x.fillRect(bolinha.x-2,bolinha.y-5-bolinha.z,4,4)}
  if(rodando&&S.festa&&!dc)for(const[y0,d]of[[17.1,0],[27.2,3]])for(let i=0;i<=26;i++){const a=(26.2+i*.33)*T,b=y0*T-30+Math.sin(i/26*Math.PI)*12;x.fillStyle='#6a4338';x.fillRect(a,b,6,1);x.fillStyle=['#f0644b','#ffc857','#5fa9d1','#fff3dc','#93cf6d'][(i+d)%5];x.fillRect(a,b+1,4,4);x.fillRect(a,b+5,1,2);x.fillRect(a+3,b+5,1,2)}
  if(farol_&&!calmo){const a=(farol_.i%W+.5)*T,b=(farol_.i/W|0)*T-8+Math.sin(t/160)*3;x.fillStyle='#2b2540';x.fillRect(a-4,b-9,8,8);x.fillRect(a-2,b-1,4,3);x.fillStyle='#ffc857';x.fillRect(a-3,b-8,6,6);x.fillRect(a-1,b-2,2,3)}
  const balao=(X_,Y_,c,ch)=>{const a=Math.round(X_)-5,b=Math.round(Y_)+(calmo?0:Math.round(Math.sin(t/260)*2));x.fillStyle='#2b2540';x.fillRect(a,b,11,13);x.fillRect(a+4,b+13,3,2);x.fillStyle='#fff3dc';x.fillRect(a+1,b+1,9,11);x.fillStyle=c;for(const[i,j,w,h]of ch)x.fillRect(a+i,b+j,w,h)};
  if(rodando&&!ocupado&&turno){if(turno.c&&!turno.ouviu)balao(turno.m.x+22,turno.m.y-44,'#3f8a57',[[4,2,3,9],[2,5,7,3]])}else if(rodando&&!ocupado){for(const m of MOR){if(casoDe(m.id)){balao(m.x,m.y-52,'#3f8a57',[[4,2,3,9],[2,5,7,3]]);continue}const q=vAtual(m.id),on=S.vq[m.id]?.on;if(q&&!on)balao(m.x,m.y-52,'#2d7f93',[[4,3,3,5],[4,9,3,2]]);else if(vPronto(m.id)||Object.keys(S.vq).some(k=>S.vq[k].on&&vAtual(k)?.recado===m.id))balao(m.x,m.y-52,'#3f8a57',[[2,6,2,2],[4,8,2,2],[6,5,2,3],[8,3,1,3]])}
    for(const k in CAES){const c=CAES[k],e=cs(c);if(perdida(c))continue;const n=[['fome','#b5663f',[[3,5,5,3],[2,4,2,2],[2,7,2,2],[7,4,2,2],[7,7,2,2]]],['car','#f0647b',[[2,4,3,2],[6,4,3,2],[2,5,7,2],[3,7,5,1],[4,8,3,1]]],['bri','#e8a531',[[3,4,5,5],[4,3,3,7]]],['lim','#4fa5b4',[[5,3,1,2],[4,5,3,2],[3,7,5,3]]]].find(([q])=>e[q]<35);if(n)balao(c.x,c.y-44,n[1],n[2])}}
  if(boia){const o=calmo?0:Math.round(Math.sin(t/200));x.strokeStyle='#fff3dc';x.lineWidth=1;x.beginPath();x.moveTo(S.x+P.dx*8,S.y-16);x.quadraticCurveTo(S.x+P.dx*18,S.y-12,boia.x,boia.y+o);x.stroke();x.fillStyle='#f0644b';x.fillRect(boia.x-2,boia.y-2+o,4,4);x.fillStyle='#fff';x.fillRect(boia.x-2,boia.y-2+o,4,1)}
  // clima: pétalas, folhas, chuva ou neve
  pfx+=dt;if(!calmo&&!dc&&pfx>.35){pfx=0;if(e!==3)add(X+Math.random()*vw,Y-4,-8-Math.random()*9,13+Math.random()*9,8,e===2?pick(['#dd8543','#f6b85a']):pick(['#ffc4d4','#fff3dc']),'p')}
  x.restore();
  if(rodando&&S.chuva&&!dc){x.fillStyle=e===3?'#ffffffd0':'#cfeef2a0';for(let i=0;i<vw*vh/900;i++){const v=e===3?28:230,a=((hash(i,5)*vw*3+(calmo?0:t/1000*(e===3?9:-30))-X)%vw+vw)%vw,b=((hash(i,6)*vh*3+(calmo?0:t/1000*v)-Y)%vh+vh)%vh;x.fillRect(a|0,b|0,e===3?2:1,e===3?2:5)}x.fillStyle='#2f486c30';x.fillRect(0,0,vw,vh)}
  // luz do dia
  const po=dc?0:clamp(1-Math.abs(hora-18)/1.6,0,1),es=clamp((hora-17.6)/2.4,0,1)*(dc?.42:.7);
  if(po){x.globalAlpha=po*.3;x.fillStyle='#ff7a4a';x.fillRect(0,0,vw,vh);x.globalAlpha=1}
  if(es){const l=luz.getContext('2d');l.globalCompositeOperation='source-over';l.clearRect(0,0,vw,vh);l.globalAlpha=es;l.fillStyle='#141b4d';l.fillRect(0,0,vw,vh);l.globalAlpha=1;
    const L=[[23.5+9*T,59+15*T-85,34],[23.5+9*T+46,59+15*T-85,34],[30.5*T,14.3*T,42]];L.push(rodando?[S.x,S.y-14,46]:[41.2*T,15.4*T,46]);
    const n=rodando&&!S.fim?nJ():8;for(let i=0;i<n;i++)L.push([43.5*T-32+JANELAS[i][0],14*T+4-168+JANELAS[i][1],20]);if(!rodando||S.fim)L.push([43.5*T,14*T+4-168+22,60]);L.push([22.5*T,9.2*T,36]);for(const f of enfeites)if(f.luz)L.push([f.x,f.y-18,f.luz]);if(dc&&S.vis==='farm')L.push([(FX+6.5)*T,(FY+3)*T,150]);else if(dc&&S.vis)L.push([(VX+5.5)*T,(VY+3)*T,120]);else if(dc)L.push([(SX+8)*T,(SY+1)*T,110],[(SX+13)*T,SY*T,60]);if(S.festa)for(let i=0;i<5;i++)L.push([(26.6+i*2)*T,16.4*T,30]);if(S.obras.ivo)L.push([91.5*T,37.4*T,40]);if(vaga)for(const v of vaga.v)L.push([v.x,v.y-8,16]);for(const n in S.pos){const k=S.pos[n];if(k==='lanterna'||k==='fogueira')L.push([n%W*T+8,(n/W|0)*T-(k==='lanterna'?4:-4),k==='fogueira'?64:46])}
    l.globalCompositeOperation='destination-out';for(const[a,b,r]of L){const gx=a-X,gy=b-Y;if(gx<-r||gy<-r||gx>vw+r||gy>vh+r)continue;const g=l.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,'#000d');g.addColorStop(.5,'#0006');g.addColorStop(1,'#0000');l.fillStyle=g;l.fillRect(gx-r,gy-r,r*2,r*2)}
    x.drawImage(luz,0,0);x.globalCompositeOperation='lighter';for(const[a,b,r]of L.slice(rodando?4:3)){const gx=a-X,gy=b-Y,g=x.createRadialGradient(gx,gy,0,gx,gy,r*.6);g.addColorStop(0,'#ffb04a66');g.addColorStop(1,'#ffb04a00');x.fillStyle=g;x.fillRect(gx-r,gy-r,r*2,r*2)}
    if(!rodando||(S.fim&&(!cena||feixe))){const ox=43.5*T-X,oy=14*T+4-168+22-Y,an=calmo?2.8:t/2600;for(const o of[0,Math.PI]){const g=x.createRadialGradient(ox,oy,0,ox,oy,330);g.addColorStop(0,'#ffe9a088');g.addColorStop(1,'#ffe9a000');x.fillStyle=g;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(an+o-.13)*340,oy+Math.sin(an+o-.13)*190);x.lineTo(ox+Math.cos(an+o+.13)*340,oy+Math.sin(an+o+.13)*190);x.fill()}x.fillStyle='#fff6cf';x.fillRect(ox-5,oy-4,10,9)}
    x.globalCompositeOperation='source-over'}
  parts=parts.filter(p=>(p.v-=dt)>0&&parts.length<900);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.k)p.vy+=120*dt;if(p.k==='f'){p.vx*=.985;p.vy=p.vy*.985+14*dt}const a=Math.round(p.x-X),b=Math.round(p.y-Y);x.fillStyle=p.c;
    if(p.k==='h'){x.fillRect(a,b,2,2);x.fillRect(a+3,b,2,2);x.fillRect(a,b+1,5,2);x.fillRect(a+1,b+3,3,1);x.fillRect(a+2,b+4,1,1)}else if(p.k==='n'){x.fillRect(a,b+4,2,2);x.fillRect(a+2,b,1,6);x.fillRect(a+3,b,2,2)}else x.fillRect(a,b,2,p.k==='p'?1:2)}
  if(rodando&&!cena&&!ocupado&&(!S.fim||ajuda())&&!segue()&&!dc&&(S.on?pronto(mis()):libera()||ajuda()||momento())){const a=parN.x-X,b=parN.y-14-Y;if(a<0||b<0||a>vw||b>vh){const g=Math.atan2(b-vh/2,a-vw/2),k=Math.min((vw/2-16)/Math.abs(Math.cos(g)||.01),(vh/2-44)/Math.abs(Math.sin(g)||.01));x.save();x.translate(Math.round(vw/2+Math.cos(g)*k),Math.round(vh/2+Math.sin(g)*k));x.rotate(g);x.fillStyle='#2b2540';x.fillRect(-6,-5,9,10);x.fillRect(3,-4,3,8);x.fillRect(6,-2,2,4);x.fillStyle='#ffc857';x.fillRect(-5,-4,8,8);x.fillRect(3,-3,2,6);x.fillRect(5,-1,2,2);x.restore()}}
  if(joy){x.fillStyle='#fff3dc55';const a=joy.x/esc_,b=joy.y/esc_;x.beginPath();x.arc(a,b,16,0,7);x.fill();x.fillStyle='#fff3dccc';x.beginPath();x.arc(a+joy.dx*13,b+joy.dy*13,7,0,7);x.fill()}
}

/* ---------- início ---------- */
function entrar(s,novoJogo,pula){ligaSom();S=s;if(est()!==estacaoChao)pintaChao(est());if(novoJogo){conchasDoDia();S.bag.racao=4;S.pro=pula?0:1;S.foto=pula?1:0}rodando=true;$('titulo').hidden=true;refazMundo();if(S.conchas.length<8)conchasDoDia();posiciona();if(S.pro){doBalcao();S.t=8}$('hud').hidden=false;hud();salvar();
  if(S.pro)prologo();else if(novoJogo)emCasaNova()}
const ELA_N={n:CONFIG.ela.nome,f:ELA};
const guarda=(()=>{try{localStorage.setItem(KEY+'-t','1');localStorage.removeItem(KEY+'-t');return true}catch(e){return false}})();if(!guarda)$('semsalvar').hidden=false;
$('previa').hidden=true;$('bnovo').hidden=false;
const salvo=ler();if(salvo){$('bcont').hidden=false;$('bnovo').textContent='Novo jogo';$('bnovo').classList.add('b2')}
$('bcont').onclick=()=>entrar(salvo);
$('bnovo').onclick=async()=>{const o=salvo?await falar(null,'Começar de novo apaga o jogo salvo.',['Cancelar','Apagar e começar','Apagar e pular a farmácia']):1;if(o<1)return;entrar(novo(),true,o===2)};
addEventListener('pagehide',()=>{recolhe();salvar()});document.addEventListener('visibilitychange',()=>{if(document.hidden){salvar();A?.suspend?.()}else if(rodando)A?.resume?.()});
mede();pintaChao(0);Promise.all([[folhaEla,'ela'],[folhaPar,'par'],[folhaMao,'ela-mao'],[folhaJal,'ela-jaleco'],[folhaJalM,'ela-jaleco-mao']].map(([i,n])=>new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=arq(`sprites/${n}.png`)}))).then(()=>{fatiaEla();requestAnimationFrame(quadro)});
window.ilha={conchasDoDia,entrar,novo,turno:()=>turno,CHEFE,OBJ,ob,sit,I,W,H,PQ,tipo,solido,quedas:()=>quedas,golpe:()=>golpe,blocos,pintaBloco,bio,get S(){return S},parN,posiciona,vaga:()=>vaga,P,acao,agir,dormir,CAES,naCasa,fixo,MOR,alcance,I,ocupado:()=>ocupado};
}
