/**
 * Fila "tocar em seguida" (estrutura feita do zero, sem classes).
 * Responsável: Roberta
 *
 * FIFO, como no Spotify: as músicas tocam na ordem em que foram adicionadas.
 * Testes em tests/fila.test.js com console.assert.
 */
// Cria uma fila vazia.
function criarFila() {
  return { inicio: null, fim: null, tamanho: 0 };
}

// Diz se a fila não tem ninguém.
function estaVazia(fila) {
  return fila.tamanho === 0;
}

// Devolve quantos itens estão na fila.
function tamanho(fila) {
  return fila.tamanho;
}

// Coloca um valor no fim da fila. Custo: O(1).
function enfileirar(fila, valor) {
  const no = { valor, proxima: null }; // o novo nó será o último, então não aponta para ninguém

  if (estaVazia(fila)) {
    fila.inicio = no; // fila vazia: o novo nó é também o primeiro
  } else {
    fila.fim.proxima = no; // o antigo último passa a apontar para o novo
  }

  fila.fim = no; // o novo nó é o novo último
  fila.tamanho++;
}

module.exports = { criarFila, estaVazia, tamanho, enfileirar, desenfileirar, espiar };