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

function idsNaOrdem(lista) {
  return paraArray(lista)
    .map((m) => m.id)
    .join("");
}

function idsDeTrasPraFrente(lista) {
  let ids = "";
  let atual = lista.fim;
  while (atual !== null) {
    ids += atual.musica.id;
    atual = atual.anterior;
  }
  return ids;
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

// --- adicionar e paraArray ---
{
  const lista = criarLista();
  const no = adicionar(lista, musicaA);
  console.assert(no.musica === musicaA, "adicionar devolve o nó criado");
  console.assert(
    lista.inicio === no && lista.fim === no,
    "com 1 música, ela é início e fim",
  );
  console.assert(estaVazia(lista) === false, "lista com música não está vazia");
  console.assert(listaEstaConsistente(lista), "lista com 1 música consistente");

  const abc = listaABC();
  console.assert(abc.tamanho === 3, "adicionar 3 músicas dá tamanho 3");
  console.assert(idsNaOrdem(abc) === "abc", "adicionar mantém a ordem");
  console.assert(abc.fim.musica === musicaC, "última adicionada é o fim");
  console.assert(listaEstaConsistente(abc), "lista ABC consistente");

  console.assert(
    paraArray(criarLista()).length === 0,
    "paraArray de lista vazia é []",
  );
}

// --- buscarNo ---
{
  const lista = listaABC();
  console.assert(
    buscarNo(lista, "b").musica === musicaB,
    "buscarNo encontra pelo id",
  );
  console.assert(
    buscarNo(lista, "z") === null,
    "buscarNo devolve null se não existe",
  );
  console.assert(
    buscarNo(criarLista(), "a") === null,
    "buscarNo em lista vazia devolve null",
  );
}

// --- remover ---
{
  const lista1 = listaABC();
  console.assert(
    remover(lista1, "a") === musicaA,
    "remover devolve a música removida",
  );
  console.assert(
    idsNaOrdem(lista1) === "bc" && lista1.inicio.musica === musicaB,
    "remover o primeiro",
  );
  console.assert(
    listaEstaConsistente(lista1),
    "consistente após remover o primeiro",
  );

  const lista2 = listaABC();
  remover(lista2, "b");
  console.assert(idsNaOrdem(lista2) === "ac", "remover o do meio");
  console.assert(
    listaEstaConsistente(lista2),
    "consistente após remover o do meio",
  );

  const lista3 = listaABC();
  remover(lista3, "c");
  console.assert(
    idsNaOrdem(lista3) === "ab" && lista3.fim.musica === musicaB,
    "remover o último",
  );
  console.assert(
    listaEstaConsistente(lista3),
    "consistente após remover o último",
  );

  const lista4 = criarLista();
  adicionar(lista4, musicaA);
  remover(lista4, "a");
  console.assert(
    estaVazia(lista4) && listaEstaConsistente(lista4),
    "remover o único esvazia a lista",
  );

  const lista5 = listaABC();
  console.assert(
    remover(lista5, "z") === null,
    "remover id inexistente devolve null",
  );
  console.assert(
    idsNaOrdem(lista5) === "abc" && lista5.tamanho === 3,
    "remover inexistente não altera",
  );

  console.assert(
    remover(criarLista(), "a") === null,
    "remover de lista vazia devolve null",
  );
}

// --- mover ---
{
  const casos = [
    // [id, nova posição, ordem esperada]
    ["a", 2, "bca"], // primeiro para o fim
    ["c", 0, "cab"], // último para o início
    ["a", 1, "bac"], // primeiro para o meio
    ["c", 1, "acb"], // último para o meio
    ["b", 0, "bac"], // meio para o início
    ["b", 2, "acb"], // meio para o fim
    ["b", 1, "abc"], // para a mesma posição
  ];
  for (const [id, posicao, esperado] of casos) {
    const lista = listaABC();
    const moveu = mover(lista, id, posicao);
    const descricao = `mover ${id} para ${posicao}`;
    console.assert(moveu === true, `${descricao} devolve true`);
    console.assert(
      idsNaOrdem(lista) === esperado,
      `${descricao} dá ${esperado}`,
    );
    console.assert(lista.tamanho === 3, `${descricao} mantém o tamanho`);
    console.assert(
      listaEstaConsistente(lista),
      `${descricao} mantém a lista consistente`,
    );
  }

  const lista = listaABC();
  console.assert(
    mover(lista, "a", 3) === false,
    "mover para posição >= tamanho devolve false",
  );
  console.assert(
    mover(lista, "a", -1) === false,
    "mover para posição negativa devolve false",
  );
  console.assert(
    mover(lista, "a", 1.5) === false,
    "mover para posição não inteira devolve false",
  );
  console.assert(
    mover(lista, "z", 0) === false,
    "mover id inexistente devolve false",
  );
  console.assert(
    idsNaOrdem(lista) === "abc",
    "mover inválido não altera a lista",
  );
}
