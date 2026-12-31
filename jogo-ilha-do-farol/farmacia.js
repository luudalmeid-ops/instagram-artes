'use strict';
// A farmácia da ilha: onde ela é contratada, trabalha no começo do jogo e conhece o par.
// Os pedidos são de faz de conta. A fala de entrada do par fica em CONFIG.par.chega, no index.html.
const FARM={x:64,y:118,w:13,h:9,lote:[55,13]}; // sala na faixa abaixo do mar; lote = prédio no mapa
const PRODUTOS={ // x: coluna da prateleira
 vitamina:{n:'Vitamina C',x:1,c:'#e8a531'},curativo:{n:'Curativo',x:4,c:'#f0647b'},protetor:{n:'Protetor solar',x:7,c:'#3f8abb'},pastilha:{n:'Pastilha de mel',x:10,c:'#5cab5c'},
 tarja:{n:'Caixa do armário',x:12,c:'#4a4560',tranca:1}};
const CLIENTES=[
 {m:'tonico',q:'Moça, esqueci o chapéu de novo. Minha careca vai virar camarão! Vou passar o dia no barco.',r:'sol forte o dia todo',k:'protetor',fim:'Agora sim. O camarão fica só na rede.'},
 {m:'bia',q:'Cortei o dedo apontando o lápis. É pequenininho, já lavei, mas está pingando no desenho!',r:'cortezinho no dedo, já lavado',k:'curativo',fim:'Salvou o desenho! O dedo também, claro.'},
 {m:'zuleica',q:'Falei a manhã inteira e a garganta está arranhando. E olha que ainda tenho a tarde toda para falar.',r:'garganta arranhando de tanto falar',k:'pastilha',fim:'Hum, é de mel! Agora aguento até a noite.'},
 {m:'rosa',q:'Vim buscar aquela laranjinha de todo mês, a que a gente dissolve na água.',r:'a laranjinha de dissolver',k:'vitamina',fim:'Essa mesma! Você já sabe de cor.'},
 {m:'ivo',q:'Bolha na mão. Do martelo. Só quero cobrir para continuar.',r:'bolha na mão, quer cobrir',k:'curativo',fim:'Pronto. Nem sinto mais.'},
 {m:'lia',q:'Vou passar o dia na lagoa. Ontem voltei da cor de um caju.',r:'dia inteiro na lagoa, no sol',k:'protetor',fim:'Hoje eu volto da minha cor mesmo.'},
 {m:'bia',q:'Cantei para as plantas até ficar rouca. Elas gostaram. Minha garganta, não.',r:'rouca de tanto cantar',k:'pastilha',fim:'Já posso ensaiar a segunda parte!'},
 {m:'tonico',q:'Minha filha mandou eu tomar a de laranja. Você sabe qual é? Eu já esqueci.',r:'a de laranja, que a filha mandou',k:'vitamina',fim:'Isso! Vou tomar já, antes que eu esqueça.'}];
const CHEGADA=['Era só um anúncio colado na vitrine: “Farmácia da Ilha do Farol procura farmacêutica. A vaga vem com casinha branca, horta e vista para o mar.”','Você dobrou o jaleco, guardou o caderno de fórmulas na mala, chamou os cachorros e pegou o barco.'];
const CONTRATO=['Bom dia! Você veio pelo anúncio? Finalmente! Eu sou o Anselmo. Cuido deste balcão há quarenta anos, e minhas costas já pediram demissão.'];
const PASSA=['Os dias foram passando. Você decorou o nome de todo mundo, o remédio de cada um e até quem só entra para conversar.','Três semanas depois, numa manhã igual às outras…'];
