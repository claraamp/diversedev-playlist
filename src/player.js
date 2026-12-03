// Responsável: Sabinnie — Player (próxima / voltar)
//
// Estruturas usadas (todas em funções livres, sem classes):
//   lista:     lista ligada com `inicio`; nós { musica, proxima, anterior }
//   fila:      criarFila / enfileirar(fila, x) / desenfileirar(fila) / estaVazia(fila)   (src/fila.js)
//   historico: pilha de src/pilha.js

import { enfileirar, desenfileirar, estaVazia as filaVazia } from './fila.js';
import { criarPilha, empilhar, desempilhar, estaVazia as pilhaVazia } from './pilha.js';

export function criarPlayer(lista, fila) {
  return {
    lista,
    fila,
    historico: criarPilha(),
    atual: null,  // música tocando agora
    cursor: null, // nó da playlist onde a ordem normal parou
  };
}

// "Tocar em seguida": entra na fila e passa na frente da playlist.
export function tocarEmSeguida(player, musica) {
  enfileirar(player.fila, musica);
}

// Próxima: a fila tem prioridade; vazia, segue a playlist. O(1)
export function proxima(player) {
  let musica;
  let cursor = player.cursor;

  if (!filaVazia(player.fila)) {
    musica = desenfileirar(player.fila); // o cursor não anda: a ordem normal continua de onde parou
  } else {
    const no = player.cursor ? player.cursor.proxima : player.lista.inicio;
    if (!no) return null; // fim da playlist: estado intacto
    musica = no.musica;
    cursor = no;
  }

  if (player.atual !== null) {
    empilhar(player.historico, { musica: player.atual, cursor: player.cursor });
  }
  player.atual = musica;
  player.cursor = cursor;
  return musica;
}

// Voltar: desempilha a última tocada e restaura a posição. O(1) (ou O(k) se k nós do histórico foram removidos)
export function voltar(player) {
  if (pilhaVazia(player.historico)) return null;
  const entrada = desempilhar(player.historico);
  player.atual = entrada.musica;
  player.cursor = recuarSeRemovido(entrada.cursor);
  return player.atual;
}

// CHAME ANTES de tirar o nó da lista. Evita o cursor ficar preso num nó solto
// (senão `proxima` devolveria null para sempre).
// Guarda o vizinho de trás AGORA: a `remover` da lista zera `no.anterior` do nó removido.
export function aoRemover(player, no) {
  no.removido = true; // marca para o histórico não restaurar um nó solto
  no.recuo = no.anterior ?? null; // para onde voltar depois que `anterior` for zerado
  if (player.cursor === no) player.cursor = no.recuo; // null => recomeça pelo `inicio`
}

function recuarSeRemovido(no) {
  while (no && no.removido) no = no.recuo;
  return no;
}
