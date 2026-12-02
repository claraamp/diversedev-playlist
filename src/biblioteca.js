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