// Arquivo principal: liga as estruturas de src/ à tela.
// Responsável: Clara (interface)

import {
  criarLista,
  adicionar,
  remover,
  mover,
  buscarNo,
  paraArray,
  estaVazia,
} from "./src/listaLigada.js";
import {
  criarFila,
  paraArray as filaParaArray,
  estaVazia as filaEstaVazia,
  tamanho as tamanhoFila,
} from "./src/fila.js";
import {
  criarFavoritos,
  alternarFavorito,
  ehFavorita,
  totalFavoritos,
  filtrarFavoritas,
} from "./src/favoritos.js";
import {
  musicasMockadas,
  criarBiblioteca,
  buscarMusica,
  listarMusicas,
  marcarNaPlaylist,
  desmarcarDaPlaylist,
  estaNaPlaylist,
  duracaoTotal,
} from "./src/biblioteca.js";
import {
  criarPlayer,
  tocarEmSeguida,
  proxima,
  voltar,
  aoRemover,
} from "./src/player.js";
import { estaVazia as historicoVazio } from "./src/pilha.js";

// ---------- Estado ----------

// Biblioteca (Mirely): Map id -> música e Set com os ids que estão na playlist.
const biblioteca = criarBiblioteca(musicasMockadas);

// Playlist começa com 5 das 12 músicas, como no rascunho da tela.
const playlist = criarLista();
for (const id of ["m01", "m03", "m05", "m09", "m10"]) {
  adicionarNaPlaylist(id);
}

// Fila "tocar em seguida" (Roberta).
const fila = criarFila();

// Favoritos (Lívia) e o filtro da biblioteca: "todas" ou "favoritas".
const favoritos = criarFavoritos();
let filtro = "todas";

// Player (Sabinnie): usa a mesma playlist e a mesma fila, e guarda o histórico numa pilha.
const player = criarPlayer(playlist, fila);

// Mensagem curta no "Tocando agora" (ex.: fim da playlist).
let aviso = "";

// ---------- Elementos da tela ----------

const elementos = {
  resumo: document.getElementById("resumo"),
  listaBiblioteca: document.getElementById("lista-biblioteca"),
  bibliotecaVazia: document.getElementById("biblioteca-vazia"),
  filtroTodas: document.getElementById("filtro-todas"),
  filtroFavoritas: document.getElementById("filtro-favoritas"),
  qtdFavoritas: document.getElementById("qtd-favoritas"),
  listaPlaylist: document.getElementById("lista-playlist"),
  playlistVazia: document.getElementById("playlist-vazia"),
  duracaoTotal: document.getElementById("duracao-total"),
  musicaAtual: document.getElementById("musica-atual"),
  nadaTocando: document.getElementById("nada-tocando"),
  btnVoltar: document.getElementById("btn-voltar"),
  btnProxima: document.getElementById("btn-proxima"),
  btnFavoritarAtual: document.getElementById("btn-favoritar-atual"),
  listaFila: document.getElementById("lista-fila"),
  filaVazia: document.getElementById("fila-vazia"),
};

// ---------- Funções auxiliares ----------

// 290 -> "4:50"
function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = String(segundos % 60).padStart(2, "0");
  return `${minutos}:${resto}`;
}

// Copia um <template> do index.html e preenche os campos marcados com data-campo.
function criarLinha(idModelo, campos) {
  const modelo = document.getElementById(idModelo);
  const linha = modelo.content.firstElementChild.cloneNode(true);
  for (const [campo, valor] of Object.entries(campos)) {
    linha.querySelector(`[data-campo="${campo}"]`).textContent = valor;
  }
  return linha;
}

// "1 música" / "3 músicas"
function plural(n, singular, plural) {
  return `${n} ${n === 1 ? singular : plural}`;
}

// Adiciona na playlist só se o Set da biblioteca deixar (evita duplicata em O(1)).
// Declarada com function para poder ser usada antes desta linha, na montagem inicial.
function adicionarNaPlaylist(id) {
  if (marcarNaPlaylist(biblioteca, id)) {
    adicionar(playlist, buscarMusica(biblioteca, id));
  }
}

// Tira da playlist e libera o id no Set, para a música poder ser adicionada de novo.
// Antes de remover, avisa o player (aoRemover): se o nó removido for onde a
// reprodução parou, o player recua para o vizinho e não trava.
function removerDaPlaylist(id) {
  const no = buscarNo(playlist, id);
  if (no === null) return;
  aoRemover(player, no);
  remover(playlist, id);
  desmarcarDaPlaylist(biblioteca, id);
}

// Id da música tocando agora, ou null.
function idTocando() {
  return player.atual ? player.atual.id : null;
}

// Devolve o foco ao mesmo botão da mesma música depois de redesenhar a tela,
// para quem usa teclado não se perder. Devolve false se o botão não existe mais.
function devolverFoco(lista, id, acao) {
  const botao = lista.querySelector(
    `li[data-id="${id}"] [data-acao="${acao}"]`,
  );
  if (botao && !botao.disabled) {
    botao.focus();
    return true;
  }
  return false;
}

// ---------- Desenho da tela ----------

function renderizarBiblioteca() {
  elementos.listaBiblioteca.replaceChildren();

  const soFavoritas = filtro === "favoritas";
  const todas = listarMusicas(biblioteca);
  const visiveis = soFavoritas ? filtrarFavoritas(favoritos, todas) : todas;

  for (const musica of visiveis) {
    const linha = criarLinha("modelo-biblioteca", {
      titulo: musica.titulo,
      detalhe: `${musica.artista} · ${formatarTempo(musica.duracao)}`,
    });
    linha.dataset.id = musica.id;

    const botaoAdicionar = linha.querySelector('[data-acao="adicionar"]');
    const botaoEmSeguida = linha.querySelector('[data-acao="em-seguida"]');
    botaoAdicionar.setAttribute(
      "aria-label",
      `Adicionar ${musica.titulo} à playlist`,
    );
    botaoEmSeguida.setAttribute(
      "aria-label",
      `Tocar ${musica.titulo} em seguida`,
    );
    botaoAdicionar.disabled = estaNaPlaylist(biblioteca, musica.id);

    const coracao = linha.querySelector('[data-acao="favoritar"]');
    coracao.setAttribute("aria-label", `Favoritar ${musica.titulo}`);
    coracao.setAttribute(
      "aria-pressed",
      String(ehFavorita(favoritos, musica.id)),
    );

    elementos.listaBiblioteca.append(linha);
  }

  // Filtro: o botão ativo fica marcado com aria-pressed (o CSS pinta ele).
  elementos.filtroTodas.setAttribute("aria-pressed", String(!soFavoritas));
  elementos.filtroFavoritas.setAttribute("aria-pressed", String(soFavoritas));
  elementos.qtdFavoritas.textContent = totalFavoritos(favoritos);
  elementos.bibliotecaVazia.hidden = !(soFavoritas && visiveis.length === 0);
}

function renderizarPlaylist() {
  const musicas = paraArray(playlist);
  elementos.listaPlaylist.replaceChildren();

  musicas.forEach((musica, indice) => {
    const linha = criarLinha("modelo-playlist", {
      posicao: indice + 1,
      titulo: musica.titulo,
      detalhe: `${musica.artista} · ${musica.album}`,
      duracao: formatarTempo(musica.duracao),
    });
    linha.dataset.id = musica.id;

    const subir = linha.querySelector('[data-acao="subir"]');
    const descer = linha.querySelector('[data-acao="descer"]');
    const botaoRemover = linha.querySelector('[data-acao="remover"]');
    subir.setAttribute("aria-label", `Subir ${musica.titulo}`);
    descer.setAttribute("aria-label", `Descer ${musica.titulo}`);
    botaoRemover.setAttribute("aria-label", `Remover ${musica.titulo}`);
    subir.disabled = indice === 0;
    descer.disabled = indice === musicas.length - 1;

    if (musica.id === idTocando()) {
      linha.classList.add("tocando");
    }

    // Coraçãozinho ao lado das favoritas. É um <svg>, então usa toggleAttribute
    // (a propriedade .hidden não existe em elementos SVG).
    linha
      .querySelector(".icone-favorita")
      .toggleAttribute("hidden", !ehFavorita(favoritos, musica.id));

    elementos.listaPlaylist.append(linha);
  });

  elementos.playlistVazia.hidden = !estaVazia(playlist);
}

// Seção "A seguir": mostra a fila sem tirar ninguém dela (paraArray da Roberta).
function renderizarFila() {
  elementos.listaFila.replaceChildren();

  filaParaArray(fila).forEach((musica, indice) => {
    const linha = criarLinha("modelo-fila", {
      posicao: indice + 1,
      titulo: musica.titulo,
      detalhe: musica.artista,
    });
    elementos.listaFila.append(linha);
  });

  elementos.filaVazia.hidden = !filaEstaVazia(fila);
}

// Bloco "Tocando agora" e os botões Voltar/Próxima.
function renderizarPlayer() {
  const atual = player.atual;

  if (atual) {
    const titulo = document.createElement("div");
    titulo.className = "atual-titulo";
    titulo.textContent = atual.titulo;

    const artista = document.createElement("div");
    artista.textContent = atual.artista;

    const detalhe = document.createElement("div");
    detalhe.className = "atual-detalhe";
    detalhe.textContent = `${atual.album} · ${formatarTempo(atual.duracao)}`;

    elementos.musicaAtual.replaceChildren(titulo, artista, detalhe);
  } else {
    elementos.musicaAtual.replaceChildren(elementos.nadaTocando);
  }

  if (aviso) {
    const linhaAviso = document.createElement("div");
    linhaAviso.className = "atual-detalhe";
    linhaAviso.textContent = aviso;
    elementos.musicaAtual.append(linhaAviso);
  }

  // Coração da música atual.
  elementos.btnFavoritarAtual.hidden = !atual;
  if (atual) {
    elementos.btnFavoritarAtual.setAttribute(
      "aria-pressed",
      String(ehFavorita(favoritos, atual.id)),
    );
  }

  // Voltar só funciona se há histórico; Próxima, se há algo na playlist ou na fila.
  elementos.btnVoltar.disabled = historicoVazio(player.historico);
  elementos.btnProxima.disabled = estaVazia(playlist) && filaEstaVazia(fila);
}

function renderizar() {
  renderizarBiblioteca();
  renderizarPlaylist();
  renderizarFila();
  renderizarPlayer();
  elementos.resumo.textContent = `${plural(playlist.tamanho, "música", "músicas")} na playlist · ${tamanhoFila(fila)} na fila`;
  // Duração total com a função recursiva da biblioteca (Mirely).
  elementos.duracaoTotal.textContent = `Duração total ${formatarTempo(duracaoTotal(paraArray(playlist)))}`;
}

// ---------- Ações dos botões ----------

// Biblioteca: adicionar à playlist ou tocar em seguida.
elementos.listaBiblioteca.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const acao = botao.dataset.acao;
  const id = botao.closest("li").dataset.id;
  if (acao === "adicionar") {
    adicionarNaPlaylist(id);
  } else if (acao === "em-seguida") {
    tocarEmSeguida(player, buscarMusica(biblioteca, id));
  } else if (acao === "favoritar") {
    alternarFavorito(favoritos, id);
  }

  renderizar();

  // No filtro "Favoritas", desfavoritar tira a linha da tela: o foco vai para o filtro.
  if (!devolverFoco(elementos.listaBiblioteca, id, acao)) {
    elementos.filtroFavoritas.focus();
  }
});

// Filtro Todas / Favoritas.
elementos.filtroTodas.addEventListener("click", () => {
  filtro = "todas";
  renderizar();
});
elementos.filtroFavoritas.addEventListener("click", () => {
  filtro = "favoritas";
  renderizar();
});

// Playlist: um único ouvinte na lista inteira descobre qual botão e qual música foram clicados.
elementos.listaPlaylist.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const acao = botao.dataset.acao;
  const id = botao.closest("li").dataset.id;
  const posicao = paraArray(playlist).findIndex((musica) => musica.id === id);

  if (acao === "remover") {
    removerDaPlaylist(id);
  } else if (acao === "subir") {
    mover(playlist, id, posicao - 1);
  } else if (acao === "descer") {
    mover(playlist, id, posicao + 1);
  }

  renderizar();
  devolverFoco(elementos.listaPlaylist, id, acao);
});

// Player: próxima, voltar e favoritar a música atual.
elementos.btnProxima.addEventListener("click", () => {
  // proxima devolve null no fim da playlist, sem mudar o que está tocando.
  aviso = proxima(player) === null ? "Fim da playlist." : "";
  renderizar();
});

elementos.btnVoltar.addEventListener("click", () => {
  aviso = "";
  voltar(player);
  renderizar();
});

elementos.btnFavoritarAtual.addEventListener("click", () => {
  if (player.atual) {
    alternarFavorito(favoritos, player.atual.id);
    renderizar();
  }
});

renderizar();
