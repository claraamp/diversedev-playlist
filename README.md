# Playlist de Músicas

Projeto integrador do módulo **Fundamentos de JavaScript** (Ada Tech · DiverseDEV 2026): um pequeno sistema que usa estruturas de dados para resolver um problema real.

![Tela da playlist: biblioteca, playlist, tocando agora e a seguir](docs/tela.png)

## Descrição do sistema

Uma playlist de músicas que roda no navegador, inspirada no Spotify. É para quem quer montar uma sequência de músicas e controlar a ordem de reprodução de forma simples.

O que dá para fazer:

- **Adicionar e remover** músicas da playlist a partir de uma biblioteca com 12 músicas.
- **Mover** uma música de posição (subir e descer).
- **Tocar a próxima e voltar** para a anterior.
- **Tocar em seguida:** colocar músicas numa fila que toca antes de a playlist continuar.
- **Favoritar** músicas e filtrar a biblioteca pelas favoritas.
- Ver a **duração total** da playlist.

Cada uma dessas ações é resolvida por uma estrutura de dados diferente. Mostrar isso na prática é o objetivo do projeto.

## Como rodar

Não precisa instalar nada. Os arquivos usam módulos (`import`/`export`), então precisam ser abertos por um servidor local:

```bash
python3 -m http.server 8000
```

- **Sistema:** abrir http://localhost:8000
- **Testes no navegador:** abrir http://localhost:8000/tests/ e olhar o console (F12)
- **Testes no terminal** (com Node): `npm test`

Os testes rodam em silêncio: se nada for impresso, todos passaram.

## Estruturas usadas

O sistema usa **sete estruturas**. Três delas (lista ligada, fila e pilha) foram **feitas do zero**, com funções e objetos, sem classes.

| Estrutura                             | Onde                            | Para quê                                      | Por que essa                                                                                                                                                  |
| ------------------------------------- | ------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lista duplamente ligada** (do zero) | `src/listaLigada.js`            | A playlist: a ordem em que as músicas tocam   | Adicionar, remover e mover só religam ponteiros, sem deslocar os outros elementos. Cada nó conhece o anterior e o próximo, então tirar um nó da lista é O(1). |
| **Fila** (do zero)                    | `src/fila.js`                   | "Tocar em seguida"                            | A primeira música que entra é a primeira que toca (FIFO), como no Spotify. Enfileirar e tirar da fila são O(1).                                               |
| **Pilha** (do zero)                   | `src/pilha.js`                  | Histórico do botão "voltar"                   | "Voltar" desfaz sempre a última música tocada (LIFO). Empilhar e desempilhar são O(1).                                                                        |
| **Map**                               | `src/biblioteca.js`             | Biblioteca: `id → música`                     | Achar uma música pelo id em O(1), sem percorrer a lista.                                                                                                      |
| **Set**                               | `src/biblioteca.js`             | Ids que já estão na playlist                  | Impedir a mesma música duas vezes, checando em O(1).                                                                                                          |
| **Set**                               | `src/favoritos.js`              | Ids das músicas favoritas                     | Favoritar, desfavoritar e checar em O(1), sem repetição.                                                                                                      |
| **Array**                             | `src/biblioteca.js`, `index.js` | Dados das músicas e listas desenhadas na tela | Percorrer em ordem para mostrar, filtrar as favoritas e somar durações.                                                                                       |

Cada música é um **objeto** `{ id, titulo, artista, album, duracao }`, com a duração em segundos.

### Como as partes se juntam

- **`src/player.js`** combina três estruturas:
  - **Próxima:** consome a fila antes de seguir a playlist.
  - **Voltar:** desempilha o histórico. A pilha guarda `{ musica, cursor }`, então voltar também restaura o ponto da playlist onde a reprodução estava.
- **`index.js`** liga as estruturas à tela. Cada botão chama uma função de `src/` e depois a tela é redesenhada a partir dos dados. A tela nunca altera os dados diretamente.
- **Integração:**
  - Adicionar passa primeiro pelo Set da biblioteca, que barra duplicatas.
  - Remover avisa o player antes (`aoRemover`), para ele não travar se a música que está tocando sair da playlist.

## Recursão

A função recursiva é **`duracaoTotal`** (`src/biblioteca.js`). Ela soma a duração da playlist:

- **Caso base:** passou do fim da lista, então devolve 0.
- **Caso recursivo:** soma a duração da música atual com a duração total do resto da lista.

A tela usa essa função para mostrar a "Duração total".

## Alternativas consideradas

| No lugar de…                    | Poderíamos usar…                      | Por que não usamos                                                                                                                                                                         |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lista duplamente ligada         | **Array**                             | Remover ou mover no meio de um array (`splice`) desloca todos os elementos seguintes.                                                                                                      |
| Lista duplamente ligada         | **Lista simplesmente ligada**         | Para remover um nó seria preciso percorrer a lista até o anterior dele. Na lista dupla, o nó já conhece os dois vizinhos.                                                                  |
| Fila feita do zero              | **Array com `push` e `shift`**        | `shift` reorganiza o array inteiro a cada música tirada da fila, então custa O(n). A fila com ponteiros para o início e o fim faz isso em O(1).                                            |
| Fila (tocar em seguida)         | **Pilha**                             | A pilha tocaria primeiro a última música adicionada, e o esperado é a ordem de chegada.                                                                                                    |
| Pilha (histórico)               | **Fila**                              | A fila voltaria para a música mais antiga, e "voltar" precisa da mais recente.                                                                                                             |
| Pilha (histórico)               | **Array com índice da posição atual** | Funcionaria para pular para qualquer posição, mas mistura histórico e playlist e não lida bem com músicas que vieram da fila.                                                              |
| Map na biblioteca               | **Array com `find`**                  | Buscar por id seria O(n) a cada clique.                                                                                                                                                    |
| Set na playlist e nos favoritos | **Array com `includes`**              | Checar se já existe seria O(n), e a duplicata teria que ser evitada na mão.                                                                                                                |
| Favoritos só com ids            | **Guardar a música inteira**          | Duplicaria dados que já estão na biblioteca.                                                                                                                                               |
| Dados mockados                  | **API TheAudioDB**                    | No plano gratuito, a busca devolve só 1 resultado e há limite de 30 requisições por minuto. Além disso, os testes não podem depender de internet, e a apresentação ficaria sujeita à rede. |
| HTML e JavaScript puro          | **React**                             | Exige ferramentas de build, não é cobrado no módulo e nem todas do grupo conheciam. A lista mutável também não atualizaria a tela sozinha.                                                 |

## Complexidade

`n` = músicas na playlist (ou na estrutura em questão) · `m` = músicas na biblioteca · `h` = músicas no histórico.

| Estrutura        | Operação                                   | Big O    | Observação                                                               |
| ---------------- | ------------------------------------------ | -------- | ------------------------------------------------------------------------ |
| Lista ligada     | Adicionar no fim                           | O(1)     | Ponteiro `fim`                                                           |
| Lista ligada     | Buscar por id                              | O(n)     | Percorre a partir do início                                              |
| Lista ligada     | Remover                                    | O(n)     | Busca O(n); desligar o nó é O(1)                                         |
| Lista ligada     | Mover de posição                           | O(n)     | Busca e caminhada até a posição; religar é O(1)                          |
| Lista ligada     | Converter em array                         | O(n)     | Usado pela tela                                                          |
| Fila             | Enfileirar (tocar em seguida)              | O(1)     | Ponteiro `fim`                                                           |
| Fila             | Desenfileirar                              | O(1)     | Tira do `inicio`                                                         |
| Fila             | Listar ("A seguir")                        | O(n)     | Sem tirar ninguém da fila                                                |
| Pilha            | Empilhar / desempilhar                     | O(1)     | Só o ponteiro `topo` muda                                                |
| Player           | Próxima                                    | O(1)     | Fila ou próximo nó da playlist                                           |
| Player           | Voltar                                     | O(1)     | Desempilha; pode virar O(k) se k nós do histórico tiverem sido removidos |
| Player           | Espaço do histórico                        | O(h)     | Uma entrada por música tocada                                            |
| Biblioteca (Map) | Buscar música por id                       | O(1)     | `get`                                                                    |
| Biblioteca (Set) | Marcar / desmarcar / checar na playlist    | O(1)     | `add`, `delete`, `has`                                                   |
| Biblioteca       | Listar músicas                             | O(m)     | Copia os valores do Map                                                  |
| Biblioteca       | Duração total (recursiva)                  | O(n)     | n chamadas; usa O(n) da pilha de chamadas                                |
| Favoritos (Set)  | Favoritar / desfavoritar / checar / contar | O(1)     | `add`, `delete`, `has`, `size`                                           |
| Favoritos        | Filtrar favoritas da biblioteca            | O(m)     | Uma passada; cada checagem é O(1)                                        |
| Tela             | Redesenhar depois de cada ação             | O(n + m) | Lista de novo a playlist, a biblioteca e a fila                          |

## Testes

Cada estrutura tem testes com `console.assert`, que rodam em silêncio quando passam:

| Arquivo                     | Testa                                                                                      | Asserts |
| --------------------------- | ------------------------------------------------------------------------------------------ | ------- |
| `tests/listaLigada.test.js` | Adicionar, buscar, remover (início, meio, fim, único), mover e ponteiros nos dois sentidos | 61      |
| `tests/fila.test.js`        | Ordem FIFO, fila vazia e `paraArray` sem consumir                                          | 26      |
| `tests/pilha.test.js`       | Ordem LIFO e pilha vazia                                                                   | 9       |
| `tests/player.test.js`      | Próxima, voltar, prioridade da fila e remoção da música tocando, com as estruturas reais   | 23      |
| `tests/biblioteca.test.js`  | Busca no Map, duplicatas no Set e a recursão                                               | 20      |
| `tests/favoritos.test.js`   | Favoritar, alternar, contar e filtrar                                                      | 15      |

São **154 asserts** no total. Nas revisões dos Pull Requests, parte dos testes foi conferida quebrando o código de propósito, para garantir que eles acusam o erro.

## Integrantes e divisão

Cada parte tem uma responsável, um arquivo próprio e uma branch própria. Cada branch entrou na `main` por Pull Request revisado por outra integrante, com _merge commit_ para preservar o histórico de commits pequenos.

| Integrante | Parte                              | Arquivos                                             | Branch              |
| ---------- | ---------------------------------- | ---------------------------------------------------- | ------------------- |
| Clara      | Playlist (lista duplamente ligada) | `src/listaLigada.js`                                 | `feat/lista-ligada` |
| Roberta    | Fila "tocar em seguida"            | `src/fila.js`                                        | `feat/fila`         |
| Sabinnie   | Player e pilha do histórico        | `src/player.js`, `src/pilha.js`                      | `feat/player`       |
| Mirely     | Biblioteca (Map, Set) e recursão   | `src/biblioteca.js`                                  | `feat/biblioteca`   |
| Lívia      | Favoritos                          | `src/favoritos.js`                                   | `feat/favoritos`    |
| Clara      | Interface                          | `index.html`, `style.css`, `index.js`, `favicon.svg` | `feat/interface`    |

O código do player e da pilha foi escrito pela Sabinnie. Como ela teve problemas de acesso ao GitHub, quem subiu os arquivos foi a Roberta, e por isso os commits do player aparecem na conta da Roberta.

**Extra do enunciado:** a playlist usa uma **lista duplamente ligada**.

## Registro de uso de IA

| Onde                                     | O que foi aceito                                                                                                                                                                                                                                    | O que foi rejeitado e por quê                                                                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Planejamento                             | Proposta de estruturas, divisão em partes e marcos, reunida num PDF com as decisões do grupo.                                                                                                                                                       | —                                                                                                                                               |
| Estrutura inicial do repositório (Clara) | Pastas e um arquivo por parte, só com o comentário da responsável.                                                                                                                                                                                  | Código ou assinaturas na `main`: cada integrante escreveu a própria parte na sua branch.                                                        |
| Design da interface (Clara)              | Rascunho interativo da tela, com a paleta, as fontes e as músicas escolhidas por Clara. Dois tons de apoio entraram para garantir contraste.                                                                                                        | Tema escuro e fonte Space Grotesk, trocados pela paleta do grupo e por DM Sans. Capas de álbuns, por direitos autorais. React.                  |
| Implementação da interface (Clara)       | `index.html` (estrutura com modelos `<template>` das linhas), `style.css` (paleta em variáveis, layout responsivo) e `favicon.svg` gerados pela IA; `index.js` validado em passos (playlist, biblioteca e fila, favoritos, biblioteca real, player) | Percorrer os nós da fila direto no `index.js`: a tela dependeria dos detalhes internos da estrutura; foi pedido à Roberta um `paraArray(fila)`. |
| Este README (Clara)                      | Reorganizado pela IA a partir do enunciado e do código final, com as partes de cada integrante. Revisado por Clara.                                                                                                                                 | —                                                                                                                                               |
