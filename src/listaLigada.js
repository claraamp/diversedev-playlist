/**
 * Lista duplamente ligada da playlist (estrutura feita do zero, sem classes).
 * Responsável: Clara
 *
 * Guarda as músicas na ordem em que serão tocadas.
 * Operações: adicionar, remover e mover uma música de posição.
 * Testes em tests/listaLigada.test.js com console.assert.
 *
 * Formato de música: { id, titulo, artista, album, duracao }  (duracao em segundos)
 * Formato do nó:     { musica, anterior, proxima }
 *
 * Regras que toda função que altera a lista mantém verdadeiras:
 *   1. Lista vazia: inicio e fim são null e tamanho é 0.
 *   2. inicio.anterior é null e fim.proxima é null.
 *   3. Para todo nó n: se n.proxima existe, n.proxima.anterior === n.
 *   4. tamanho é igual ao número de nós entre inicio e fim.
 */

/**
 * Cria um nó que guarda uma música.
 * @param {object} musica
 * @returns {{ musica: object, anterior: object|null, proxima: object|null }}
 */
export function criarNo(musica) {
  return { musica, anterior: null, proxima: null };
}

/**
 * Cria uma playlist vazia.
 * Guardar `fim` permite adicionar no final em O(1).
 * @returns {{ inicio: object|null, fim: object|null, tamanho: number }}
 */
export function criarLista() {
  return { inicio: null, fim: null, tamanho: 0 };
}

/**
 * Indica se a playlist está vazia.
 * @param {object} lista
 * @returns {boolean}
 */
export function estaVazia(lista) {
  return lista.tamanho === 0;
}

/**
 * Liga um nó solto no final da lista.
 * Função interna, usada por adicionar e mover.
 */
function ligarNoFim(lista, no) {
  if (estaVazia(lista)) {
    lista.inicio = no;
  } else {
    no.anterior = lista.fim;
    lista.fim.proxima = no;
  }
  lista.fim = no;
  lista.tamanho++;
}

/**
 * Adiciona uma música no final da playlist.
 * @param {object} lista
 * @param {object} musica
 * @returns {object} o nó criado
 */
export function adicionar(lista, musica) {
  const no = criarNo(musica);
  ligarNoFim(lista, no);
  return no;
}

/**
 * Remove a música com o id informado.
 * Casos a tratar: lista vazia, remover o primeiro, o último, o único e um do meio.
 * @param {object} lista
 * @param {string} id
 * @returns {object|null} a música removida, ou null se não encontrar
 */
export function remover(lista, id) {
  const no = buscarNo(lista, id);
  if (no === null) {
    return null;
  }
  desligarNo(lista, no);
  return no.musica;
}

/**
 * Devolve o nó que está na posição informada (começando em 0).
 * Função interna; a posição já chega validada.
 * O(n)
 */
function noNaPosicao(lista, posicao) {
  let atual = lista.inicio;
  for (let i = 0; i < posicao; i++) {
    atual = atual.proxima;
  }
  return atual;
}

/**
 * Liga um nó solto na posição informada (0 até tamanho).
 */
function ligarNaPosicao(lista, no, posicao) {
  if (posicao === lista.tamanho) {
    ligarNoFim(lista, no);
    return;
  }

  const referencia = noNaPosicao(lista, posicao); // o nó entra antes dele
  no.proxima = referencia;
  no.anterior = referencia.anterior;

  if (referencia.anterior !== null) {
    referencia.anterior.proxima = no;
  } else {
    lista.inicio = no; // entrou na posição 0
  }
  referencia.anterior = no;
  lista.tamanho++;
}

/**
 * Move a música com o id informado para uma nova posição (começando em 0).
 * @param {object} lista
 * @param {string} id
 * @param {number} novaPosicao
 * @returns {boolean} true se moveu, false se não encontrou ou posição inválida
 */
export function mover(lista, id, novaPosicao) {
  if (
    !Number.isInteger(novaPosicao) ||
    novaPosicao < 0 ||
    novaPosicao >= lista.tamanho
  ) {
    return false;
  }

  const no = buscarNo(lista, id);
  if (no === null) {
    return false;
  }

  desligarNo(lista, no);
  ligarNaPosicao(lista, no, novaPosicao);
  return true;
}

/**
 * Procura o nó de uma música pelo id.
 * @param {object} lista
 * @param {string} id
 * @returns {object|null} o nó, ou null
 */
export function buscarNo(lista, id) {
  let atual = lista.inicio;
  while (atual !== null) {
    if (atual.musica.id === id) {
      return atual;
    }
    atual = atual.proxima;
  }
  return null;
}

/**
 * Tira um nó da lista, religando os vizinhos, e deixa o nó solto.
 */
function desligarNo(lista, no) {
  if (no.anterior !== null) {
    no.anterior.proxima = no.proxima;
  } else {
    lista.inicio = no.proxima; // era o primeiro
  }

  if (no.proxima !== null) {
    no.proxima.anterior = no.anterior;
  } else {
    lista.fim = no.anterior; // era o último
  }

  no.anterior = null;
  no.proxima = null;
  lista.tamanho--;
}

/**
 * Converte a playlist em array de músicas, na ordem.
 * Útil para a interface e para buscar/ordenar.
 * @param {object} lista
 * @returns {object[]}
 */
export function paraArray(lista) {
  const musicas = [];
  let atual = lista.inicio;
  while (atual !== null) {
    musicas.push(atual.musica);
    atual = atual.proxima;
  }
  return musicas;
}
