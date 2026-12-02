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

// Marca que a música entrou na playlist.
// Devolve true se marcou agora. Devolve false se a música não existe ou se já estava marcada.
// Custo: O(1).
function marcarNaPlaylist(biblioteca, id) {
  if (!biblioteca.porId.has(id)) return false; // não existe na biblioteca
  if (biblioteca.naPlaylist.has(id)) return false; // duplicata: já está na playlist

  biblioteca.naPlaylist.add(id);
  return true;
}

// Desmarca a música (ela saiu da playlist).
// Devolve true se estava marcada, false se não estava. Custo: O(1).
function desmarcarDaPlaylist(biblioteca, id) {
  return biblioteca.naPlaylist.delete(id);
}

// Diz se a música já está na playlist. Custo: O(1).
function estaNaPlaylist(biblioteca, id) {
  return biblioteca.naPlaylist.has(id);
}