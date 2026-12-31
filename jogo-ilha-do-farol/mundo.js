'use strict';
// Geografia da ilha (em quadros de 16 px) e tabelas do que dá para coletar, fabricar e pedir.
const GEO={W:152,H:112,
 terra:[[76,30,36,25],[52,68,31,24],[80,64,32,27],[124,30,25,21],[120,78,28,24],[70,93,30,14]],
 // cortes de água doce: [meia largura, pontos]
 rios:[[2.3,[[101,-4],[100,18],[103.5,32],[100,46],[92,58]]],[2.1,[[88,64],[92,80],[96,116]]],[2.4,[[100,50],[125,54],[156,51]]]],
 lago:[83,60,11,7.5],
 trilhas:[[[34,20],[50,24]],[[50,24],[66,30]],[[66,30],[84,33]],[[84,33],[100,32]],[[106,32],[124,30]],[[124,30],[134,22]],[[58,27],[56,44]],[[56,44],[50,60]],[[50,60],[54,78]],[[54,78],[62,92]],[[50,60],[69,61]],[[54,78],[76,80]],[[76,80],[90,78]],[[94,78],[116,76]]],
 nomes:[['Vila',25,26],['Mata Grande',74,22],['Lagoa',83,60],['Pomar',46,68],['Pedreira',124,34],['Mangue',120,80],['Praia do Sul',68,97]]};
const COLETA={ // golpes, o que rende, dias para voltar
 arv:{g:5,f:'machado',ac:'Cortar',d:{madeira:4},volta:7,toco:1},toco:{g:2,f:'machado',ac:'Tirar o toco',d:{madeira:2},volta:7},
 tronco:{g:4,f:'machado',ac:'Cortar tronco',d:{madeira:6},volta:6},galho:{g:1,f:'machado',ac:'Cortar galho',d:{madeira:1},volta:5,solto:1},
 pedra:{g:3,f:'picareta',ac:'Quebrar pedra',d:{pedra:3},volta:6},cobre:{g:5,f:'picareta',ac:'Minerar cobre',d:{cobre:2,pedra:1},volta:5},cristal:{g:6,f:'picareta',ac:'Minerar cristal',d:{cristal:1,pedra:2},volta:8},
 mato:{g:1,f:'foice',ac:'Cortar mato',d:{fibra:1},volta:4,solto:1,semente:.16},
 flor:{g:0,ac:'Colher flor',d:{florzinha:1},volta:3,solto:1},cogumelo:{g:0,ac:'Colher cogumelo',d:{cogumelo:1},volta:3,solto:1},
 amora:{g:0,ac:'Colher amoras',d:{amora:3},volta:3,fica:1},manga:{g:0,ac:'Balançar',d:{manga:3},volta:3,fica:1,bal:1},goiaba:{g:0,ac:'Balançar',d:{goiaba:3},volta:3,fica:1,bal:1},
 caju:{g:0,ac:'Balançar',d:{caju:3},volta:3,fica:1,bal:1},jabuticaba:{g:0,ac:'Colher jabuticabas',d:{jabuticaba:4},volta:3,fica:1,bal:1},coq:{g:0,ac:'Balançar',d:{coco:2},volta:3,fica:1,bal:1},
 cova:{g:2,f:'enxada',ac:'Cavar',d:{},volta:6,solto:1,tesouro:1}};
const ACHADOS={madeira:{n:'Madeira',v:2},pedra:{n:'Pedra',v:2},fibra:{n:'Fibra',v:1},musgo:{n:'Musgo',v:6},cobre:{n:'Cobre',v:22},cristal:{n:'Cristal',v:60},reliquia:{n:'Relíquia',v:110},
 manga:{n:'Manga',v:9,come:12},goiaba:{n:'Goiaba',v:8,come:11},caju:{n:'Caju',v:9,come:11},jabuticaba:{n:'Jabuticaba',v:6,come:7},amora:{n:'Amora',v:5,come:6},coco:{n:'Coco',v:10,come:14},cogumelo:{n:'Cogumelo',v:14,come:8},florzinha:{n:'Flor do campo',v:7},
 lambari:{n:'Lambari',v:11},tilapia:{n:'Tilápia',v:22},tucunare:{n:'Tucunaré',v:46},
 geleia:{n:'Geleia de amora',v:42,come:45},suco:{n:'Suco da ilha',v:38,come:40},
 lanterna:{n:'Lanterna',v:12,movel:1},banco:{n:'Banco',v:18,movel:1},vaso:{n:'Vaso de flores',v:22,movel:1},fogueira:{n:'Fogueira',v:20,movel:1},arco:{n:'Arco de flores',v:60,movel:1}};
const RECEITAS=[
 {up:'machado',n:'Machado afiado',t:'Derruba árvores com 3 golpes.',c:{madeira:15,pedra:10}},{up:'machado',nv:2,n:'Machado de cobre',t:'Derruba árvores com 2 golpes.',c:{cobre:8,madeira:20}},
 {up:'picareta',n:'Picareta firme',t:'Quebra pedras com menos golpes.',c:{madeira:10,pedra:20}},{up:'picareta',nv:2,n:'Picareta de cobre',t:'Quebra quase tudo com 2 golpes.',c:{cobre:10,pedra:20}},
 {up:'regador',n:'Regador largo',t:'Molha três quadros de uma vez.',c:{pedra:12,fibra:10}},
 {k:'geleia',t:'Dá 45 de energia.',c:{amora:6}},{k:'suco',t:'Dá 40 de energia.',c:{manga:2,caju:2}},
 {k:'lanterna',t:'Ilumina a noite.',c:{madeira:3,musgo:1}},{k:'banco',t:'Sente e recupere energia.',c:{madeira:8}},{k:'vaso',t:'Para enfeitar.',c:{pedra:4,florzinha:2}},{k:'fogueira',t:'Luz e aconchego.',c:{madeira:5,pedra:5}},{k:'arco',t:'O lugar perfeito para um beijo.',c:{madeira:10,florzinha:6,musgo:3}}];
const PEDIDOS={zuleica:[['manga',4],['amora',6],['florzinha',4],['goiaba',4]],tonico:[['fibra',10],['tainha',1],['coco',4],['madeira',15]],bia:[['musgo',4],['cogumelo',3],['florzinha',5],['jabuticaba',5]],
 rosa:[['caju',4],['musgo',5],['fibra',12],['coco',3]],ivo:[['pedra',15],['cogumelo',3],['madeira',20],['tilapia',2]],lia:[['lambari',2],['goiaba',5],['tilapia',1],['amora',8]]};
