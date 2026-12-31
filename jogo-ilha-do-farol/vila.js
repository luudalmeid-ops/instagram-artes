'use strict';
// História principal: a vila. Cada morador tem três missões; a terceira reergue uma construção.
// tipo: leva (entregar itens) | conta (fazer algo n vezes) | recado (falar com outro morador)
const VILA={
 zuleica:{dia:1,obra:'Feira coberta',bonus:'As sementes ficam 25% mais baratas.',q:[
  {t:'As primeiras sementes',sem:{morango:6,camomila:3,hortela:3},leva:{amora:4,florzinha:3},pede:'Quer plantar, é? Semente eu tenho. O que me falta é cor nesta venda! Me traz amoras e flores do campo, e as sementes são suas.',fim:'Já entrou freguês só para olhar! Toma: morango, camomila e hortelã. Trato é trato.'},
  {t:'O caderno de fiado',recado:'tonico',pede:'O Tonico comprou anzol fiado há seis anos. Leva este caderno para ele, com carinho e firmeza.',la:'Seis anos? Eu jurava que eram cinco. Diz para ela que eu pago em peixe.',fim:''},
  {t:'A feira volta',leva:{madeira:25,fibra:10},pede:'Aqui do lado tinha uma feira coberta. O vento levou o telhado, e a gente foi deixando. Me ajuda a levantar de novo?',fim:'Olha as cores disso! Agora a vila tem onde se encontrar.'}]},
 tonico:{dia:1,obra:'Barco Teimoso',bonus:'Ficou mais fácil fisgar: a faixa da pesca aumentou.',q:[
  {t:'Rede furada',leva:{fibra:12},pede:'Minha rede tem mais furo do que rede. Com um punhado de fibra eu resolvo.',fim:'Nó de marinheiro velho não solta. Obrigado, moça.'},
  {t:'Mesa cheia',conta:'pesca',n:4,pede:'Quero ver se você leva jeito mesmo. Pesca quatro peixes, onde quiser, e depois me conta.',fim:'Quatro! No meu primeiro dia eu pesquei uma bota.'},
  {t:'Barco Teimoso',leva:{madeira:30,musgo:4},pede:'O Teimoso está encalhado do lado do píer. Madeira para o casco, musgo para vedar. Ele ainda navega, eu sei.',fim:'Ele boiou! Teimoso que nem o dono.'}]},
 bia:{dia:1,obra:'Casa de vidro',bonus:'Toda manhã a Bia deixa 2 sementes para você.',q:[
  {t:'Folha por folha',leva:{musgo:3,cogumelo:2},pede:'Estou na página do que cresce na sombra. Me arruma musgo e cogumelo para desenhar?',fim:'Este cogumelo tem cara de senhor sério. Adorei.'},
  {t:'Retrato em movimento',conta:'brinca',n:2,pede:'Quero desenhar os seus cachorros correndo. Brinca com eles duas vezes? Eu fico de longe, rabiscando.',fim:'Saiu um borrão preto e uma nuvem laranja. Ficou igualzinho.'},
  {t:'Casa de vidro',leva:{pedra:25,madeira:15},pede:'Existia uma estufa atrás da venda. Se a gente refizer a base, eu cuido do resto.',fim:'Entra sol por todo lado! Vou encher isto de muda.'}]},
 rosa:{dia:2,obra:'Casa das abelhas',bonus:'Tem mel fresco para pegar todo dia.',q:[
  {t:'Balanço das frutas',leva:{caju:3,manga:3},pede:'Minhas costas não balançam mais árvore. Me traz três cajus e três mangas?',fim:'Cheiro de infância. Fica com um dinheirinho, vai.'},
  {t:'O mato venceu',conta:'mato',n:12,pede:'O mato está ganhando de mim por doze a zero. Corta uns doze para empatar?',fim:'Empatou! Agora eu enxergo até a porta.'},
  {t:'Casa das abelhas',leva:{madeira:20,florzinha:8},pede:'As abelhas foram embora quando a caixa delas caiu. Com casa nova e flor por perto, elas voltam.',fim:'Escuta. Zumbido! Elas voltaram, menina.'}]},
 lia:{dia:2,obra:'Jangada da lagoa',bonus:'No mapa, toque no nome de uma região para viajar até ela.',q:[
  {t:'Água doce, água salgada',leva:{lambari:1,tainha:1},pede:'Aposto que um peixe da lagoa e um do mar são bem diferentes por dentro. Me traz um de cada?',fim:'O da lagoa é mais calmo. Anotado.'},
  {t:'Bilhete na garrafa',recado:'bia',pede:'Achei uma garrafa com um bilhete dentro, e tem uma folha desenhada. Só pode ser da Bia. Entrega para ela?',la:'Eu joguei essa garrafa no mar aos nove anos! Ela deu a volta e voltou para casa.',fim:''},
  {t:'Jangada da lagoa',leva:{madeira:25,fibra:15},pede:'Com uma jangada dá para chegar a qualquer canto da ilha num instante. Me ajuda a amarrar os troncos?',fim:'Flutua reta! Quando quiser ir longe, é só olhar o mapa.'}]},
 ivo:{dia:3,obra:'Forja',bonus:'Toda pedra quebrada rende 1 pedra a mais.',q:[
  {t:'Alicerce',leva:{pedra:15},pede:'Quero voltar a trabalhar com metal. Primeiro, o chão firme: quinze pedras.',fim:'Pedra boa. Você tem olho.'},
  {t:'O martelo enterrado',conta:'cava',n:2,pede:'Meu avô enterrou um martelo e esqueceu onde. Cava dois lugares marcados com X para mim?',fim:'Não era o martelo, mas a terra lembrou onde ele estava. Achei debaixo da cama.'},
  {t:'A forja acesa',leva:{pedra:30,madeira:20},pede:'Falta pouco. Pedra para o forno, madeira para o fogo.',fim:'Sente o calor. Esta ilha voltou a ter ferreiro.'}]}};
const FESTA={t:'A Festa das Luzes',leva:{moqueca:1,suco:1,geleia:1,florzinha:8},pede:'Você reergueu a vila inteira, sabia? Isso pede festa! Eu cuido das bandeirinhas. Você cozinha?',fim:'Hoje a praça é sua.'};
const PAGA=[40,60,120];
// Afinidade necessária para liberar cada uma das quinze missões de vocês dois
const AFIN=[0,30,65,105,150,200,250,305,360,420,480,545,610,680,750];
Object.assign(ACHADOS,{racao:{n:'Ração',v:3},mel:{n:'Mel',v:30,come:25},moqueca:{n:'Moqueca',v:70,come:80},salada:{n:'Salada de frutas',v:40,come:50},bolo:{n:'Bolo de milho',v:95,come:60}});
for(const r of RECEITAS)if(r.k==='geleia'||r.k==='suco')r.coz=1;
RECEITAS.push({k:'salada',coz:1,t:'Dá 50 de energia.',c:{manga:1,caju:1,goiaba:1}},{k:'bolo',coz:1,t:'Dá 60 de energia.',c:{milho:2}},{k:'moqueca',coz:1,t:'Dá 80 de energia.',c:{tainha:1,coco:1}},{k:'racao',coz:1,qt:3,n:'Ração caseira (3 porções)',t:'Os cachorros adoram.',c:{lambari:1,fibra:2}});
GEO.trilhas.push([[34,21],[38.5,27.8]]);
const CASAS=[[36,24],[32,29],[27,7],[44,53],[90,25],[64,55]]; // canto de cada casa de morador (5x3 quadros)
const OBRAS={zuleica:[21,23,4,2],bia:[34,8,4,3],rosa:[44,61,3,2],ivo:[90,36,4,2],lia:[66,67,4,2],tonico:[31,37,0,0]};
const VIAGEM=[[30,23.5],[66,30.4],[68.5,61.2],[50,60.5],[124,30.4],[112,76.4],[62,91.6]];
const SALA={x:4,y:118,w:16,h:9,H:130};
