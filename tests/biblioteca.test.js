// tests/biblioteca.test.js
// Rode com: node tests/biblioteca.test.js
// Se não aparecer nada no terminal, todos os testes passaram.
// Se algum falhar, aparece "Assertion failed" com a mensagem do teste.
import {
  criarBiblioteca,
  buscarMusica,
  listarMusicas,
  marcarNaPlaylist,
  desmarcarDaPlaylist,
  estaNaPlaylist,
  duracaoTotal,
} from "../src/biblioteca.js";

const musicas = [
  { id: 1, titulo: "A", artista: "X", duracao: 200 },
  { id: 2, titulo: "B", artista: "Y", duracao: 180 },
  { id: 3, titulo: "C", artista: "Z", duracao: 150 },
];

// 1. buscar pelo id (Map)
const b = criarBiblioteca(musicas);
console.assert(buscarMusica(b, 2).titulo === "B", "buscarMusica(2) deveria devolver a música B");
console.assert(buscarMusica(b, 99) === undefined, "id que não existe deveria devolver undefined");

// 2. listar devolve uma cópia
const lista = listarMusicas(b);
console.assert(lista.length === 3, "listarMusicas deveria devolver 3 músicas");
lista.push({ id: 4, titulo: "D", artista: "W", duracao: 100 });
console.assert(listarMusicas(b).length === 3, "mexer na lista devolvida não pode mudar a biblioteca");

// 3. Set: marcar e evitar duplicata
console.assert(estaNaPlaylist(b, 1) === false, "música 1 ainda não está na playlist");
console.assert(marcarNaPlaylist(b, 1) === true, "primeira vez: deveria marcar");
console.assert(estaNaPlaylist(b, 1) === true, "depois de marcar, deveria estar na playlist");
console.assert(marcarNaPlaylist(b, 1) === false, "segunda vez: duplicata, deveria recusar");
console.assert(b.naPlaylist.size === 1, "o Set não pode ter o mesmo id duas vezes");
console.assert(marcarNaPlaylist(b, 99) === false, "id inexistente não pode ser marcado");
console.assert(b.naPlaylist.size === 1, "id inexistente não entra no Set");

// 4. Set: desmarcar e marcar de novo
console.assert(desmarcarDaPlaylist(b, 1) === true, "desmarcar quem estava marcado devolve true");
console.assert(estaNaPlaylist(b, 1) === false, "depois de desmarcar, não está na playlist");
console.assert(desmarcarDaPlaylist(b, 1) === false, "desmarcar quem não estava devolve false");
console.assert(marcarNaPlaylist(b, 1) === true, "depois de desmarcar, pode marcar de novo");

// 5. recursão: duração total
console.assert(duracaoTotal([]) === 0, "lista vazia: total 0 (caso base)");
console.assert(duracaoTotal([musicas[0]]) === 200, "uma música: total 200");
console.assert(duracaoTotal(musicas) === 530, "três músicas: 200 + 180 + 150 = 530");
console.assert(musicas.length === 3, "duracaoTotal não pode alterar a lista");
console.assert(duracaoTotal(listarMusicas(b)) === 530, "total da lista vinda da biblioteca");