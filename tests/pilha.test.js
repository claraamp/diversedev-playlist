// Testes da pilha (rode: npm test, ou abra tests/index.html)
import { criarPilha, estaVazia, empilhar, desempilhar, espiar } from '../src/pilha.js';

let falhas = 0;
function check(cond, msg) {
  console.assert(cond, msg);
  if (!cond) falhas++;
}

{
  const p = criarPilha();
  check(estaVazia(p), 'pilha nova está vazia');
  check(desempilhar(p) === null, 'desempilhar vazia retorna null');
  check(espiar(p) === null, 'espiar vazia retorna null');
}

{
  const p = criarPilha();
  empilhar(p, 'A');
  empilhar(p, 'B');
  check(!estaVazia(p), 'pilha com itens não está vazia');
  check(espiar(p) === 'B', 'espiar mostra o topo');
  check(espiar(p) === 'B', 'espiar não remove');
  check(desempilhar(p) === 'B', 'desempilhar: LIFO, sai B primeiro');
  check(desempilhar(p) === 'A', 'desempilhar: depois A');
  check(estaVazia(p), 'pilha esvazia depois de tirar tudo');
}

if (typeof process !== 'undefined' && falhas > 0) process.exitCode = 1;
