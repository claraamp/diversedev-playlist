/**
 * Favoritos com Set de ids.
 * Responsável: Lívia
 *
 * Guarda só o id (string) das músicas favoritas; os dados completos ficam na biblioteca.
 * Testes em tests/favoritos.test.js com console.assert.
 */

// Cria uma coleção de favoritos vazia.
export function criarFavoritos() {
  return { ids: new Set() };
}

// Favorita a música. Devolve true se entrou agora, false se já era favorita. Custo: O(1).
export function favoritar(favoritos, idMusica) {
  if (favoritos.ids.has(idMusica)) return false;
  favoritos.ids.add(idMusica);
  return true;
}

// Tira a música dos favoritos. Devolve true se saiu, false se não era favorita. Custo: O(1).
export function desfavoritar(favoritos, idMusica) {
  return favoritos.ids.delete(idMusica);
}

// Alterna o favorito. Devolve true se ficou favorita, false se saiu. Custo: O(1).
export function alternarFavorito(favoritos, idMusica) {
  if (favoritos.ids.has(idMusica)) {
    favoritos.ids.delete(idMusica);
    return false;
  }
  favoritos.ids.add(idMusica);
  return true;
}

// Diz se a música é favorita, sem alterar nada. Custo: O(1).
export function ehFavorita(favoritos, idMusica) {
  return favoritos.ids.has(idMusica);
}

// Devolve quantas músicas favoritas existem. Custo: O(1).
export function totalFavoritos(favoritos) {
  return favoritos.ids.size;
}

// Devolve os ids favoritos em array, do mais antigo ao mais recente. Custo: O(n).
export function listarFavoritos(favoritos) {
  return [...favoritos.ids];
}

// Devolve só as músicas do array que são favoritas, mantendo a ordem. Custo: O(n).
export function filtrarFavoritas(favoritos, musicas) {
  return musicas.filter((musica) => favoritos.ids.has(musica.id));
}