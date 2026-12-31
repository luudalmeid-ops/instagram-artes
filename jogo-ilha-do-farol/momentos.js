'use strict';
// A história resumida: farmácia, praia, pedido de namoro, noite das estrelas e, no fim, o pedido de casamento.
// Fotos, nomes e mensagem final ficam em CONFIG, no index.html. Lugares em quadros do mapa.
// Com CONFIG.completa = true, o jogo volta a usar as quinze missões de historia.js.
const MOM=[
 {id:'praia',onde:PRAIA.onde,t:'Dia de praia',lugar:'na areia, à direita do píer',pista:'está na areia, à direita do píer. Vá encontrar.'},
 {id:'namoro',onde:[15.5,16.8],t:'Alguém na sua porta',lugar:'em frente à sua casa',pista:'está em frente à sua casa, andando de um lado para o outro.'},
 {id:'estrelas',onde:[29,30.6],t:'Olha para cima',lugar:'perto do píer',pista:'está perto do píer e quer te mostrar uma coisa.'},
 {id:'casamento',onde:[45,15.6],t:'A luz do farol',lugar:'no farol',pista:'está te esperando no farol.'}];
const NAMORO={
 convite:['Oi! Eu estava passando por aqui. Umas seis vezes.','Você tem um minuto?'],ops:['Tenho!','Agora não'],recusa:'Claro. Eu dou mais umas voltas.',
 espera:'Então fica aqui na porta. E não vale espiar!',
 flores:['São para você.','Eu ensaiei o caminho inteiro. Esqueci tudo quando você abriu a porta.'],
 presente:'E tem este aqui também. Cuidado com o laço, fui eu que fiz.',
 antes:'Desde aquele dia na farmácia, eu invento motivo para te ver.',pergunta:'Quer namorar comigo?',ops2:['Quero!','Quero. Muito.'],
 depois:'Ela disse sim! Frederico, Luna, ela disse sim!',foto:'Não se mexe. Eu quero lembrar de você assim, com essas flores.'};
const ESTRELAS={
 convite:'Quero te mostrar uma coisa. Mas ela só aparece no escuro.',ops:['Esperar anoitecer com você','Volto mais tarde'],pronto:'Chegou na hora certa. Vem cá.',opsN:['Vamos','Agora não'],recusa:'Eu espero. Elas também.',
 olha:'Agora olha para cima.',ursa:'Está vendo aquelas sete ali? São da Ursa Maior.',curva:'Segue a curva do cabo, devagar…',
 ela:n=>`Essa. A mais brilhante de todas ali. O nome oficial dela é ${n}.`,nome:'Mas, para mim, ela tem o seu nome.',
 noite:q=>`Eu guardei o céu daquela noite. ${q}.`,volta:'Vocês ficaram ali até a última estrela apagar.'};
const CASAMENTO={
 convite:'Você veio. Eu queria que fosse aqui, com o farol aceso.',ops:['Esperar anoitecer com você','Volto mais tarde'],opsN:['Estou aqui','Só um minuto'],recusa:'Eu espero o tempo que for.',
 lembra:'Antes de eu falar, lembra comigo?',legendas:[()=>`“${CONFIG.par.chega}”`,()=>'Depois veio o mar.',()=>'Depois, flores. E um sim.',()=>'E uma estrela com o seu nome.'],
 vila:'A vila inteira estava escondida atrás do farol!',fim:'O farol está aceso. A ilha continua aqui, e agora vocês moram nela juntos.'};
// Céu de verdade: posição das estrelas (ascensão em horas, declinação em graus)
const CEU={ursa:[[11.062,61.75],[11.031,56.38],[11.897,53.69],[12.257,57.03],[12.9,55.96],[13.399,54.93],[13.792,49.31]],ursaL:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],
 boieiro:[[14.261,19.18],[13.911,18.4],[14.75,27.07],[15.258,33.31],[15.032,40.39],[14.535,38.31],[14.531,30.37],[14.686,13.73]],boieiroL:[[0,1],[0,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,7]]};
