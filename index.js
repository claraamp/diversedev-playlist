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
];

// ---------- Estado ----------

const playlist = criarLista();
for (const musica of musicasTemporarias) {
  adicionar(playlist, musica);
}

// Id da música tocando. Quem muda isso é o player (Sabinnie), no passo 7.
let idTocando = null;

// ---------- Elementos da tela ----------

const elementos = {
  resumo: document.getElementById("resumo"),
  listaPlaylist: document.getElementById("lista-playlist"),
  playlistVazia: document.getElementById("playlist-vazia"),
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

// ---------- Desenho da tela ----------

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

    elementos.listaPlaylist.append(linha);
  });

  elementos.playlistVazia.hidden = !estaVazia(playlist);
}

function renderizar() {
  renderizarPlaylist();
  const n = playlist.tamanho;
  elementos.resumo.textContent = `${n} ${n === 1 ? "música" : "músicas"} na playlist`;
  // Duração total: entra com a função recursiva da biblioteca (PR #3).
}

// ---------- Ações dos botões ----------

// Um único ouvinte na lista inteira: descobre qual botão e qual música foram clicados.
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

  // Redesenhar apaga os botões antigos; devolve o foco ao mesmo botão da mesma
  // música para quem usa teclado não se perder.
  const mesmoBotao = elementos.listaPlaylist.querySelector(
    `li[data-id="${id}"] [data-acao="${acao}"]`,
  );
  if (mesmoBotao && !mesmoBotao.disabled) {
    mesmoBotao.focus();
  }
});

renderizar();
