// Testes da lista ligada. Responsável: Clara

import {
  criarNo,
  criarLista,
  estaVazia,
  adicionar,
  remover,
  mover,
  buscarNo,
  paraArray,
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

// Confere as 4 regras da lista. Percorrer de trás pra frente pega ponteiro
// `anterior` esquecido, que percorrer só pela frente não pega.
function listaEstaConsistente(lista) {
  if (lista.tamanho === 0) {
    return lista.inicio === null && lista.fim === null;
  }
  if (lista.inicio.anterior !== null || lista.fim.proxima !== null) {
    return false;
  }
  let contagem = 0;
  let atual = lista.inicio;
  while (atual !== null) {
    if (atual.proxima !== null && atual.proxima.anterior !== atual) {
      return false;
    }
    contagem++;
    atual = atual.proxima;
  }
  const inverso = idsDeTrasPraFrente(lista).split("").reverse().join("");
  return contagem === lista.tamanho && inverso === idsNaOrdem(lista);
}

// --- criarNo, criarLista, estaVazia ---
{
  const no = criarNo(musicaA);
  console.assert(no.musica === musicaA, "criarNo guarda a música");
  console.assert(
    no.anterior === null && no.proxima === null,
    "criarNo nasce sem vizinhos",
  );

  const lista = criarLista();
  console.assert(
    lista.inicio === null && lista.fim === null,
    "lista nova sem início e fim",
  );
  console.assert(lista.tamanho === 0, "lista nova com tamanho 0");
  console.assert(estaVazia(lista) === true, "lista nova está vazia");
}
