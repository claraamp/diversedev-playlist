// Testes da lista ligada. Responsável: Clara

import {
  criarLista,
  adicionar,
  remover,
  mover,
  buscarNo,
  paraArray,
  estaVazia,
} from "../src/listaLigada.js";

const musicaA = {
  id: "a",
  titulo: "A",
  artista: "X",
  album: "Y",
  duracao: 100,
};
const musicaB = {
  id: "b",
  titulo: "B",
  artista: "X",
  album: "Y",
  duracao: 200,
};
const musicaC = {
  id: "c",
  titulo: "C",
  artista: "X",
  album: "Y",
  duracao: 300,
};

// Monta uma lista nova com A, B, C para cada teste não depender do anterior.
function listaABC() {
  const lista = criarLista();
  adicionar(lista, musicaA);
  adicionar(lista, musicaB);
  adicionar(lista, musicaC);
  return lista;
}

// Casos sugeridos (escrever os console.assert):
// [ ] lista nova está vazia e tem tamanho 0
// [ ] adicionar aumenta o tamanho e mantém a ordem (paraArray)
// [ ] remover o primeiro, o do meio, o último e o único elemento
// [ ] remover id inexistente devolve null e não altera a lista
// [ ] mover para o início, para o fim e para o meio
// [ ] mover para posição inválida devolve false
// [ ] inicio e fim continuam corretos depois de remover/mover
// [ ] buscarNo encontra pelo id e devolve null se não existir
