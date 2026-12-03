// Responsável: <seu nome> — Pilha (histórico de reprodução)
// Estilo do repositório: funções livres que recebem a estrutura como 1º argumento, sem classes.
// Nó: { valor, abaixo }. A pilha guarda só o ponteiro `topo`.

export function criarPilha() {
  return { topo: null };
}

export function estaVazia(pilha) {
  return pilha.topo === null;
}

// O(1)
export function empilhar(pilha, valor) {
  pilha.topo = { valor, abaixo: pilha.topo };
}

// O(1) — retorna null se estiver vazia
export function desempilhar(pilha) {
  if (estaVazia(pilha)) return null;
  const no = pilha.topo;
  pilha.topo = no.abaixo;
  return no.valor;
}

// O(1) — olha o topo sem remover; null se estiver vazia
export function espiar(pilha) {
  return estaVazia(pilha) ? null : pilha.topo.valor;
}
