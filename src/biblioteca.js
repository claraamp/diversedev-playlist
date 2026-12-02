/**
 * Biblioteca de músicas.
 * Responsável: Mirely
 *
 * - Map: id -> música, para busca em O(1)
 * - Set: ids que já estão na playlist, para evitar duplicatas
 * - Função recursiva (ex.: duração total da playlist)
 * - Opcional: buscar e ordenar com array
 */
// Dados inventados (mock), no lugar da API TheAudioDB.
// duracao está em segundos.
const musicasMockadas = [
  { id: 1, titulo: "Aquarela", artista: "Toquinho", duracao: 210 },
  { id: 2, titulo: "Evidências", artista: "Chitãozinho e Xororó", duracao: 270 },
  { id: 3, titulo: "Dona de Mim", artista: "IZA", duracao: 180 },
  { id: 4, titulo: "Trem-Bala", artista: "Ana Vilela", duracao: 240 },
];

// Cria a biblioteca a partir de uma lista de músicas.
// porId é o Map (id -> música). naPlaylist é o Set com os ids que já entraram na playlist.
function criarBiblioteca(musicas) {
  const porId = new Map();

  for (const musica of musicas) {
    porId.set(musica.id, musica);
  }

  return { porId, naPlaylist: new Set() };
}

// Procura uma música pelo id. Devolve a música, ou undefined se não existir. Custo: O(1).
function buscarMusica(biblioteca, id) {
  return biblioteca.porId.get(id);
}

// Devolve todas as músicas em um array novo. Mexer nele não muda a biblioteca. Custo: O(n).
function listarMusicas(biblioteca) {
  return [...biblioteca.porId.values()];
}