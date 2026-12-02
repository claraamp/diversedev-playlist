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

module.exports = { criarFila, estaVazia, tamanho };