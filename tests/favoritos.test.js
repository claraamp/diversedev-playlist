import {
  criarFavoritos,
  favoritar,
  desfavoritar,
  alternarFavorito,
  ehFavorita,
  totalFavoritos,
  listarFavoritos,
  filtrarFavoritas,
} from "../src/favoritos.js";

const f = criarFavoritos();
console.assert(totalFavoritos(f) === 0, "começa vazio");

console.assert(favoritar(f, "m1") === true, "favoritar devolve true quando entra");
console.assert(favoritar(f, "m2") === true, "favoritar devolve true quando entra");
console.assert(favoritar(f, "m1") === false, "favoritar repetido devolve false");
console.assert(totalFavoritos(f) === 2, "não duplica");
console.assert(ehFavorita(f, "m1") === true, "m1 é favorita");
console.assert(ehFavorita(f, "m3") === false, "m3 não é favorita");

console.assert(desfavoritar(f, "m1") === true, "desfavoritar devolve true quando sai");
console.assert(ehFavorita(f, "m1") === false, "m1 saiu");
console.assert(desfavoritar(f, "inexistente") === false, "desfavoritar inexistente devolve false");
console.assert(totalFavoritos(f) === 1, "desfavoritar inexistente não muda nada");

console.assert(alternarFavorito(f, "m5") === true, "alternar favorita");
console.assert(alternarFavorito(f, "m5") === false, "alternar desfavorita");

console.assert(listarFavoritos(f).join() === "m2", "lista final");

const musicas = [
  { id: "m1", titulo: "A", artista: "X", album: "Y", duracao: 100 },
  { id: "m2", titulo: "B", artista: "X", album: "Y", duracao: 200 },
  { id: "m3", titulo: "C", artista: "X", album: "Y", duracao: 300 },
];
const soFavoritas = filtrarFavoritas(f, musicas);
console.assert(soFavoritas.length === 1 && soFavoritas[0].id === "m2", "filtra só as favoritas");