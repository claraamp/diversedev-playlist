/**
 * Lista ligada da playlist (estrutura feita do zero, sem classes).
 * Responsável: Clara
 */

/**
 * Cria um nó que guarda uma música.
 * @param {object} musica
 * @returns {{ musica: object, anterior: object|null, proxima: object|null }}
 */
export function criarNo(musica) {
  // TODO
}

/**
 * Cria uma playlist vazia.
 * Guardar `fim` permite adicionar no final em O(1).
 * @returns {{ inicio: object|null, fim: object|null, tamanho: number }}
 */
export function criarLista() {
  // TODO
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

/**
 * Indica se a playlist está vazia.
 * @param {object} lista
 * @returns {boolean}
 */
export function estaVazia(lista) {
  // TODO
}