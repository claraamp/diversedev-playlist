// Testes do player (rode: npm test, ou abra tests/index.html)
// Usa a fila e a pilha reais. A lista é montada à mão com os campos do repositório
// (inicio, musica, proxima, anterior) para não depender do nome das funções da lista.
import { criarPlayer, tocarEmSeguida, proxima, voltar, aoRemover } from '../src/player.js';
import { criarFila } from '../src/fila.js';

let falhas = 0;
function check(cond, msg) {
  console.assert(cond, msg);
  if (!cond) falhas++;
}

function montarLista(musicas) {
  const lista = { inicio: null, fim: null };
  for (const musica of musicas) {
    const no = { musica, proxima: null, anterior: lista.fim };
    if (lista.fim) lista.fim.proxima = no;
    else lista.inicio = no;
    lista.fim = no;
  }
  return lista;
}

function novoPlayer(musicas = ['A', 'B', 'C']) {
  return criarPlayer(montarLista(musicas), criarFila());
}

// remove da playlist como o app deve fazer: aoRemover ANTES de desligar o nó
function removerDaPlaylist(player, musica) {
  let no = player.lista.inicio;
  while (no && no.musica !== musica) no = no.proxima;
  aoRemover(player, no);
  if (no.anterior) no.anterior.proxima = no.proxima; else player.lista.inicio = no.proxima;
  if (no.proxima) no.proxima.anterior = no.anterior; else player.lista.fim = no.anterior;
}

// 1. proxima percorre a playlist em ordem
{
  const p = novoPlayer();
  check(proxima(p) === 'A', 'proxima: primeira toca A');
  check(proxima(p) === 'B', 'proxima: segue para B');
  check(proxima(p) === 'C', 'proxima: segue para C');
}

// 2. fim da playlist: null e estado intacto
{
  const p = novoPlayer(['A']);
  proxima(p);
  check(proxima(p) === null, 'proxima: fim retorna null');
  check(p.atual === 'A', 'proxima: fim mantém a música atual');
}

// 3. fila tem prioridade e é FIFO
{
  const p = novoPlayer();
  proxima(p); // A
  tocarEmSeguida(p, 'X');
  tocarEmSeguida(p, 'Y');
  check(proxima(p) === 'X', 'fila: X passa na frente de B');
  check(proxima(p) === 'Y', 'fila: Y em seguida');
  check(proxima(p) === 'B', 'fila vazia: playlist continua de onde parou');
}

// 4. fila antes de qualquer música tocar
{
  const p = novoPlayer();
  tocarEmSeguida(p, 'X');
  check(proxima(p) === 'X', 'fila: toca X sem nada tocando');
  check(proxima(p) === 'A', 'fila: depois começa a playlist pelo início');
}

// 5. voltar usa o histórico (LIFO)
{
  const p = novoPlayer();
  proxima(p); proxima(p); proxima(p); // A, B, C
  check(voltar(p) === 'B', 'voltar: C -> B');
  check(voltar(p) === 'A', 'voltar: B -> A');
}

// 6. voltar sem histórico
{
  const p = novoPlayer();
  check(voltar(p) === null, 'voltar: nada tocando retorna null');
  proxima(p);
  check(voltar(p) === null, 'voltar: na primeira retorna null');
  check(p.atual === 'A', 'voltar: primeira continua tocando');
}

// 7. voltar e avançar de novo
{
  const p = novoPlayer();
  proxima(p); proxima(p); // A, B
  voltar(p);              // A
  check(proxima(p) === 'B', 'voltar e avançar: A -> B');
  check(proxima(p) === 'C', 'voltar e avançar: segue para C');
}

// 8. voltar de uma faixa da fila restaura a posição da playlist
{
  const p = novoPlayer();
  proxima(p);              // A
  tocarEmSeguida(p, 'X');
  proxima(p);              // X
  check(voltar(p) === 'A', 'voltar: X -> A');
  check(proxima(p) === 'B', 'voltar: cursor restaurado (A -> B)');
}

// 9. BUG: remover a música que está tocando não trava o player
{
  const p = novoPlayer();
  proxima(p); proxima(p); // tocando B
  removerDaPlaylist(p, 'B');
  check(proxima(p) === 'C', 'remover tocando: segue para C, não trava');
}

// 10. remover a primeira música enquanto toca
{
  const p = novoPlayer();
  proxima(p); // tocando A
  removerDaPlaylist(p, 'A');
  check(proxima(p) === 'B', 'remover a primeira tocando: segue para B');
}

// 11. voltar para uma posição cujo nó foi removido
{
  const p = novoPlayer(['A', 'B', 'C', 'D']);
  proxima(p); proxima(p); proxima(p); // tocando C
  removerDaPlaylist(p, 'B');
  check(voltar(p) === 'B', 'voltar: B ainda toca (estava no histórico)');
  check(proxima(p) === 'C', 'voltar a nó removido: cursor recua para A, segue para C');
}

if (typeof process !== 'undefined' && falhas > 0) process.exitCode = 1; // faz o npm test falhar
