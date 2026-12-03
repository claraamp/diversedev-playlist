// Arquivo principal: liga as estruturas de src/ à tela.
// Responsável: Clara (interface)

import {
  criarLista,
  adicionar,
  remover,
  mover,
  paraArray,
  estaVazia,
} from "./src/listaLigada.js";
import {
  criarFila,
  enfileirar,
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

// TEMPORÁRIO: músicas de teste até o PR #3 (biblioteca) entrar na main.
// Depois, trocar pelo import de musicasMockadas de ./src/biblioteca.js.
const musicasTemporarias = [
  {
    id: "m01",
    titulo: "Apple featuring the japanese house",
    artista: "Charli xcx, The Japanese House",
    album: "Apple featuring the japanese house",
    duracao: 157,
  },
  {
    id: "m03",
    titulo: "Left Alone",
    artista: "Fiona Apple",
    album: "The Idler Wheel Is Wiser Than the Driver of the Screw",
    duracao: 290,
  },
  {
    id: "m05",
    titulo: "Super Rich Kids",
    artista: "Frank Ocean, Earl Sweatshirt",
    album: "channel ORANGE",
    duracao: 304,
  },
  {
    id: "m09",
    titulo: "Pink Light",
    artista: "MUNA",
    album: "Saves The World",
    duracao: 251,
  },
  {
    id: "m11",
    titulo: "Chanel",
    artista: "Frank Ocean",
    album: "Chanel",
    duracao: 210,
  },
];

// ---------- Estado ----------

// Playlist começa com 3 das 5 músicas, para o botão + ter o que adicionar.
const playlist = criarLista();
for (const musica of musicasTemporarias.slice(0, 3)) {
  adicionar(playlist, musica);
}

// Fila "tocar em seguida" (Roberta).
const fila = criarFila();

// Favoritos (Lívia) e o filtro da biblioteca: "todas" ou "favoritas".
const favoritos = criarFavoritos();
let filtro = "todas";

// Id da música tocando. Quem muda isso é o player (Sabinnie), no passo 7.
let idTocando = null;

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

// Acha a música da biblioteca pelo id.
// TEMPORÁRIO: com o PR #3, vira a busca O(1) no Map da biblioteca (Mirely).
function musicaPorId(id) {
  return musicasTemporarias.find((musica) => musica.id === id);
}

// Diz se a música já está na playlist.
// TEMPORÁRIO: com o PR #3, vira a checagem O(1) no Set da biblioteca (Mirely).
function estaNaPlaylist(id) {
  return paraArray(playlist).some((musica) => musica.id === id);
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
  const visiveis = soFavoritas
    ? filtrarFavoritas(favoritos, musicasTemporarias)
    : musicasTemporarias;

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
    botaoAdicionar.disabled = estaNaPlaylist(musica.id);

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

    if (musica.id === idTocando) {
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

function renderizar() {
  renderizarBiblioteca();
  renderizarPlaylist();
  renderizarFila();
  elementos.resumo.textContent = `${plural(playlist.tamanho, "música", "músicas")} na playlist · ${tamanhoFila(fila)} na fila`;
  // Duração total: entra com a função recursiva da biblioteca (PR #3).
}

// ---------- Ações dos botões ----------

// Biblioteca: adicionar à playlist ou tocar em seguida.
elementos.listaBiblioteca.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const acao = botao.dataset.acao;
  const id = botao.closest("li").dataset.id;
  const musica = musicaPorId(id);

  if (acao === "adicionar" && !estaNaPlaylist(id)) {
    adicionar(playlist, musica);
  } else if (acao === "em-seguida") {
    enfileirar(fila, musica);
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
    remover(playlist, id);
  } else if (acao === "subir") {
    mover(playlist, id, posicao - 1);
  } else if (acao === "descer") {
    mover(playlist, id, posicao + 1);
  }

  renderizar();
  devolverFoco(elementos.listaPlaylist, id, acao);
});

renderizar();
