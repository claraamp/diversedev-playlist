/**
 * Favoritos (estrutura feita do zero, sem classes).
 * Responsável: Lívia
 */

export function criarFavoritos() {
  return { ids: new Set() };
}

export function favoritar(favoritos, idMusica) {
  favoritos.ids.add(idMusica);
}

export function desfavoritar(favoritos, idMusica) {
  favoritos.ids.delete(idMusica);
}

export function alternarFavorito(favoritos, idMusica) {
  if (favoritos.ids.has(idMusica)) {
    favoritos.ids.delete(idMusica);
    return false;
  }
  favoritos.ids.add(idMusica);
  return true;
}

export function ehFavorita(favoritos, idMusica) {
  return favoritos.ids.has(idMusica);
}

export function totalFavoritos(favoritos) {
  return favoritos.ids.size;
}

export function listarFavoritos(favoritos) {
  return [...favoritos.ids];
}

export function filtrarFavoritas(favoritos, musicas) {
  return musicas.filter((musica) => favoritos.ids.has(musica.id));
}