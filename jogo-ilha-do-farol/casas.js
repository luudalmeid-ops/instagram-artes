'use strict';
// A casa por dentro de cada morador: cores, objeto especial e o que ele conta.
CASAS.push([46,28]);
const DONOS=['zuleica','tonico','bia','rosa','ivo','lia','par'];
const VIS={x:40,y:118,w:11,h:8}; // sala de visitas, na mesma faixa de mapa da casa dela
const LARES={
 zuleica:{par:'#e8b7c6',lis:'#dfa8ba',tap:'#8570ab',col:'#c94f7c',o:'Ver os potes',t:'Quarenta potes de tempero, todos sem rótulo. “Eu sei qual é qual”, ela jura. Um deles é açúcar. Ou sal.'},
 tonico:{par:'#a9c8dc',lis:'#9bbcd2',tap:'#2d7f93',col:'#3f6fa8',o:'Ver o timão',t:'O timão do primeiro barco dele. Atrás, a lápis: “Volto para o jantar”. A data tem quarenta anos.'},
 bia:{par:'#bfe0c0',lis:'#b0d5b2',tap:'#e8a531',col:'#4c9490',o:'Ver o cavalete',t:'Um retrato quase pronto: uma moça, dois cachorros e uma horta. Ela escondeu a tinta quando você chegou.'},
 rosa:{par:'#f3dca0',lis:'#ebd08e',tap:'#5a9a58',col:'#e8a531',o:'Ver os cestos',t:'Cestos separados por nome de vizinho. Tem um com o seu.'},
 ivo:{par:'#cfc6cf',lis:'#c2b8c3',tap:'#6d6785',col:'#8a6a55',o:'Ver a bigorna',t:'A bigorna do avô, polida como se fosse de vidro. Em cima, uma flor de ferro pela metade.'},
 lia:{par:'#a9d9dc',lis:'#99cdd1',tap:'#24557c',col:'#4fa5b4',o:'Ver o aquário',t:'Três peixinhos: Segunda, Terça e Feriado. O Feriado é o mais difícil de achar.'},
 par:{par:'#f0c8a4',lis:'#e7ba93',tap:'#b34a5e',col:'#2d7f93',o:'Ver o mural',t:'Um mural de cortiça com lugares marcados e um desenho seu, regando a horta. Embaixo, escrito pequeno: “Falta coragem.”',f:'O mural está cheio de vocês dois. O bilhete “Falta coragem” sumiu.'}};
