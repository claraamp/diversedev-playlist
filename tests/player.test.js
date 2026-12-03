// Testes do player (rode: npm test, ou abra tests/index.html)
// Usa a fila, a pilha e a lista ligada reais.
import { criarPlayer, tocarEmSeguida, proxima, voltar, aoRemover } from '../src/player.js';
import { criarFila } from '../src/fila.js';
import { criarLista, adicionar, remover } from '../src/listaLigada.js';

let falhas = 0;
function check(cond, msg) {
  console.assert(cond, msg);
  if (!cond) falhas++;
}

// músicas são objetos { id }, como a lista real espera (a `remover` busca por musica.id)
const id = (musica) => (musica ? musica.id : null);

function novoPlayer(ids = ['A', 'B', 'C']) {
  const lista = criarLista();
  for (const i of ids) adicionar(lista, { id: i });
  return criarPlayer(lista, criarFila());
}

// remove como o app deve fazer: aoRemover ANTES de chamar a remover da lista
// (a remover real zera os ponteiros do nó removido; é isso que o teste 11 precisa exercitar)
function removerDaPlaylist(player, idMusica) {
  let no = player.lista.inicio;
  while (no && no.musica.id !== idMusica) no = no.proxima;
  aoRemover(player, no);
  remover(player.lista, idMusica); // a remover da lista recebe o id, não o nó
}

// 1. proxima percorre a playlist em ordem
{
  const p = novoPlayer();
  check(id(proxima(p)) === 'A', 'proxima: primeira toca A');
  check(id(proxima(p)) === 'B', 'proxima: segue para B');
  check(id(proxima(p)) === 'C', 'proxima: segue para C');
}

// 2. fim da playlist: null e estado intacto
{
  const p = novoPlayer(['A']);
  proxima(p);
  check(id(proxima(p)) === null, 'proxima: fim retorna null');
  check(id(p.atual) === 'A', 'proxima: fim mantém a música atual');
}

// 3. fila tem prioridade e é FIFO
{
  const p = novoPlayer();
  proxima(p); // A
  tocarEmSeguida(p, { id: 'X' });
  tocarEmSeguida(p, { id: 'Y' });
  check(id(proxima(p)) === 'X', 'fila: X passa na frente de B');
  check(id(proxima(p)) === 'Y', 'fila: Y em seguida');
  check(id(proxima(p)) === 'B', 'fila vazia: playlist continua de onde parou');
}

// 4. fila antes de qualquer música tocar
{
  const p = novoPlayer();
  tocarEmSeguida(p, { id: 'X' });
  check(id(proxima(p)) === 'X', 'fila: toca X sem nada tocando');
  check(id(proxima(p)) === 'A', 'fila: depois começa a playlist pelo início');
}

// 5. voltar usa o histórico (LIFO)
{
  const p = novoPlayer();
  proxima(p); proxima(p); proxima(p); // A, B, C
  check(id(voltar(p)) === 'B', 'voltar: C -> B');
  check(id(voltar(p)) === 'A', 'voltar: B -> A');
}

// 6. voltar sem histórico
{
  const p = novoPlayer();
  check(id(voltar(p)) === null, 'voltar: nada tocando retorna null');
  proxima(p);
  check(id(voltar(p)) === null, 'voltar: na primeira retorna null');
  check(id(p.atual) === 'A', 'voltar: primeira continua tocando');
}

// 7. voltar e avançar de novo
{
  const p = novoPlayer();
  proxima(p); proxima(p); // A, B
  voltar(p);              // A
  check(id(proxima(p)) === 'B', 'voltar e avançar: A -> B');
  check(id(proxima(p)) === 'C', 'voltar e avançar: segue para C');
}

// 8. voltar de uma faixa da fila restaura a posição da playlist
{
  const p = novoPlayer();
  proxima(p);              // A
  tocarEmSeguida(p, { id: 'X' });
  proxima(p);              // X
  check(id(voltar(p)) === 'A', 'voltar: X -> A');
  check(id(proxima(p)) === 'B', 'voltar: cursor restaurado (A -> B)');
}

// 9. BUG: remover a música que está tocando não trava o player
{
  const p = novoPlayer();
  proxima(p); proxima(p); // tocando B
  removerDaPlaylist(p, 'B');
  check(id(proxima(p)) === 'C', 'remover tocando: segue para C, não trava');
}

// 10. remover a primeira música enquanto toca
{
  const p = novoPlayer();
  proxima(p); // tocando A
  removerDaPlaylist(p, 'A');
  check(id(proxima(p)) === 'B', 'remover a primeira tocando: segue para B');
}

// 11. voltar para uma posição cujo nó foi removido
{
  const p = novoPlayer(['A', 'B', 'C', 'D']);
  proxima(p); proxima(p); proxima(p); // tocando C
  removerDaPlaylist(p, 'B');
  check(id(voltar(p)) === 'B', 'voltar: B ainda toca (estava no histórico)');
  check(id(proxima(p)) === 'C', 'voltar a nó removido: cursor recua para A, segue para C');
}

if (typeof process !== 'undefined' && falhas > 0) process.exitCode = 1; // faz o npm test falhar