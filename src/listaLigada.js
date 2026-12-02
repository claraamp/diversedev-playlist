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
 * Adiciona uma música no final da playlist.
 * @param {object} lista
 * @param {object} musica
 * @returns {object} o nó criado
 */
export function adicionar(lista, musica) {
  // TODO
}

/**
 * Remove a música com o id informado.
 * Casos a tratar: lista vazia, remover o primeiro, o último, o único e um do meio.
 * @param {object} lista
 * @param {string} id
 * @returns {object|null} a música removida, ou null se não encontrar
 */
export function remover(lista, id) {
  // TODO
}

/**
 * Move a música com o id informado para uma nova posição (começando em 0).
 * Ideia: desligar o nó de onde está e religá-lo na posição de destino.
 * Decidir o que fazer com posição inválida (< 0 ou >= tamanho).
 * @param {object} lista
 * @param {string} id
 * @param {number} novaPosicao
 * @returns {boolean} true se moveu, false se não encontrou ou posição inválida
 */
export function mover(lista, id, novaPosicao) {
  // TODO
}

/**
 * Procura o nó de uma música pelo id.
 * @param {object} lista
 * @param {string} id
 * @returns {object|null} o nó, ou null
 */
export function buscarNo(lista, id) {
  // TODO
}

/**
 * Converte a playlist em array de músicas, na ordem.
 * Útil para a interface e para buscar/ordenar.
 * @param {object} lista
 * @returns {object[]}
 */
export function paraArray(lista) {
  // TODO
}
