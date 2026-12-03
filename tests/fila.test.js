// tests/fila.test.js
// Rode com: npm test (ou abra tests/index.html e veja o console)
import {
  criarFila,
  estaVazia,
  tamanho,
  enfileirar,
  desenfileirar,
  espiar,
  paraArray,
} from "../src/fila.js";

// 1. fila nova
const f = criarFila();
console.assert(estaVazia(f) === true, "fila nova deveria estar vazia");
console.assert(tamanho(f) === 0, "fila nova deveria ter tamanho 0");
console.assert(desenfileirar(f) === undefined, "desenfileirar fila vazia devolve undefined");
console.assert(espiar(f) === undefined, "espiar fila vazia devolve undefined");

// 2. entra um, entra outro
enfileirar(f, { id: 1, titulo: "A" });
enfileirar(f, { id: 2, titulo: "B" });
console.assert(estaVazia(f) === false, "fila com itens não está vazia");
console.assert(tamanho(f) === 2, "tamanho deveria ser 2");
console.assert(espiar(f).id === 1, "espiar mostra o primeiro, o id 1");
console.assert(tamanho(f) === 2, "espiar não pode tirar ninguém");

// 3. FIFO: sai na ordem em que entrou
console.assert(desenfileirar(f).id === 1, "FIFO: o primeiro a entrar sai primeiro");
console.assert(tamanho(f) === 1, "depois de sair um, sobra 1");
console.assert(desenfileirar(f).id === 2, "depois sai o segundo");
console.assert(estaVazia(f) === true, "esvaziou: deveria estar vazia");
console.assert(f.inicio === null, "esvaziou: inicio deveria ser null");
console.assert(f.fim === null, "esvaziou: fim deveria ser null");

// 4. borda: usar a fila de novo depois de esvaziar (testa o ponteiro fim)
enfileirar(f, { id: 3, titulo: "C" });
console.assert(tamanho(f) === 1, "fila reaproveitada deveria ter 1 item");
console.assert(desenfileirar(f).id === 3, "fila reaproveitada devolve o id 3");
console.assert(desenfileirar(f) === undefined, "fila voltou a ficar vazia");

// 5. várias entradas e saídas misturadas
const g = criarFila();
enfileirar(g, 10);
enfileirar(g, 20);
console.assert(desenfileirar(g) === 10, "sai o 10");
enfileirar(g, 30);
console.assert(desenfileirar(g) === 20, "sai o 20");
console.assert(desenfileirar(g) === 30, "sai o 30");
console.assert(estaVazia(g) === true, "g esvaziou");

// 6. paraArray: lista a seção "A seguir" sem consumir a fila
const h = criarFila();
console.assert(Array.isArray(paraArray(h)), "paraArray devolve um array");
console.assert(paraArray(h).length === 0, "fila vazia vira array vazio");
enfileirar(h, "x");
enfileirar(h, "y");
enfileirar(h, "z");
console.assert(paraArray(h).join("") === "xyz", "paraArray mantém a ordem FIFO");
console.assert(tamanho(h) === 3, "paraArray não tira ninguém da fila");
desenfileirar(h);
console.assert(paraArray(h).join("") === "yz", "paraArray reflete o que já saiu");
