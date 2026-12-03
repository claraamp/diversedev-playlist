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

// Tira o primeiro da fila e devolve o valor dele.
// Se a fila estiver vazia, devolve undefined. Custo: O(1).
function desenfileirar(fila) {
  if (estaVazia(fila)) return undefined;

  const valor = fila.inicio.valor; // guarda o valor antes de soltar o nó
  fila.inicio = fila.inicio.proxima; // o segundo vira o primeiro
  fila.tamanho--;

  if (fila.inicio === null) {
    fila.fim = null; // esvaziou: mantém o estado coerente (sem ponteiro para um nó que já saiu)
  }

  return valor;
}

// Mostra quem é o próximo da fila sem tirar. Fila vazia devolve undefined.
function espiar(fila) {
  if (estaVazia(fila)) return undefined;
  return fila.inicio.valor;
}

// Devolve os valores da fila num array, do próximo a tocar até o último,
// sem tirar ninguém. Usado para mostrar a seção "A seguir". Custo: O(n).
function paraArray(fila) {
  const valores = [];
  let atual = fila.inicio;
  while (atual !== null) {
    valores.push(atual.valor);
    atual = atual.proxima;
  }
  return valores;
}

export { criarFila, estaVazia, tamanho, enfileirar, desenfileirar, espiar, paraArray };