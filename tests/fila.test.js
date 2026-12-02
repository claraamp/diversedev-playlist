// tests/fila.test.js
// Rode com: node tests/fila.test.js
import assert from "node:assert/strict";
import { criarFila, estaVazia, tamanho, enfileirar, desenfileirar, espiar } from "../src/fila.js";

// 1. fila nova
const f = criarFila();
assert.strictEqual(estaVazia(f), true, "fila nova deveria estar vazia");
assert.strictEqual(tamanho(f), 0, "fila nova deveria ter tamanho 0");
assert.strictEqual(desenfileirar(f), undefined, "desenfileirar fila vazia devolve undefined");
assert.strictEqual(espiar(f), undefined, "espiar fila vazia devolve undefined");

// 2. entra um, entra outro
enfileirar(f, { id: 1, titulo: "A" });
enfileirar(f, { id: 2, titulo: "B" });
assert.strictEqual(estaVazia(f), false, "fila com itens não está vazia");
assert.strictEqual(tamanho(f), 2, "tamanho deveria ser 2");
assert.strictEqual(espiar(f).id, 1, "espiar mostra o primeiro, o id 1");
assert.strictEqual(tamanho(f), 2, "espiar não pode tirar ninguém");

// 3. FIFO: sai na ordem em que entrou
assert.strictEqual(desenfileirar(f).id, 1, "FIFO: o primeiro a entrar sai primeiro");
assert.strictEqual(tamanho(f), 1, "depois de sair um, sobra 1");
assert.strictEqual(desenfileirar(f).id, 2, "depois sai o segundo");
assert.strictEqual(estaVazia(f), true, "esvaziou: deveria estar vazia");
assert.strictEqual(f.inicio, null, "esvaziou: inicio deveria ser null");
assert.strictEqual(f.fim, null, "esvaziou: fim deveria ser null");

// 4. borda: usar a fila de novo depois de esvaziar (testa o ponteiro fim)
enfileirar(f, { id: 3, titulo: "C" });
assert.strictEqual(tamanho(f), 1, "fila reaproveitada deveria ter 1 item");
assert.strictEqual(desenfileirar(f).id, 3, "fila reaproveitada devolve o id 3");
assert.strictEqual(desenfileirar(f), undefined, "fila voltou a ficar vazia");

// 5. várias entradas e saídas misturadas
const g = criarFila();
enfileirar(g, 10);
enfileirar(g, 20);
assert.strictEqual(desenfileirar(g), 10, "sai o 10");
enfileirar(g, 30);
assert.strictEqual(desenfileirar(g), 20, "sai o 20");
assert.strictEqual(desenfileirar(g), 30, "sai o 30");
assert.strictEqual(estaVazia(g), true, "g esvaziou");
