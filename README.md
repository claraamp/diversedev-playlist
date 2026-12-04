# Playlist de Músicas

Projeto integrador do módulo Fundamentos de JavaScript (Ada Tech).

## Integrantes

| Parte                            | Responsável | Arquivo                                              |
| -------------------------------- | ----------- | ---------------------------------------------------- |
| 1. Playlist (lista ligada)       | Clara       | `src/listaLigada.js`                                 |
| 2. Fila "tocar em seguida"       | Roberta     | `src/fila.js`                                        |
| 3. Player (próxima e voltar)     | Sabinnie    | `src/player.js`                                      |
| 4. Biblioteca e recursão         | Mirely      | `src/biblioteca.js`                                  |
| 5. Favoritos (músicas favoritas) | Lívia       | `src/favoritos.js`, `favoritos.test.js`              |
| 6. Interface                     | Clara       | `index.html`, `style.css`, `index.js`, `favicon.svg` |

## Como trabalhamos no repositório

Regras do enunciado (o histórico de commits é avaliado):

- Cada integrante faz commits com a própria conta do GitHub.
- Cada parte tem um responsável, e cada um cria e commita os próprios arquivos.
- Commits pequenos e frequentes, com mensagens que digam o que mudou
  (ex.: `Implementa remover tratando início, meio e fim da lista`).
- Nada de um único commit grande no fim, nem um integrante subindo o código de outro.

### Fluxo com branches

Ninguém commita direto na `main`. Cada parte é feita numa branch própria e entra por Pull Request.
A única exceção foi a estrutura inicial do projeto (pastas e um arquivo por parte, só com o
comentário do responsável), criada direto na `main` para todas partirem da mesma base.

| Parte           | Branch              |
| --------------- | ------------------- |
| 1. Lista ligada | `feat/lista-ligada` |
| 2. Fila         | `feat/fila`         |
| 3. Player       | `feat/player`       |
| 4. Biblioteca   | `feat/biblioteca`   |
| 5. Favoritos    | `feat/favoritos`    |
| 6. Interface    | `feat/interface`    |

```bash
git switch main && git pull           # parte da main atualizada
git switch -c feat/minha-parte        # cria a branch (só na primeira vez)
# ... commits pequenos ...
git push -u origin feat/minha-parte   # envia a branch
```

1. Abra um Pull Request da sua branch para a `main` no GitHub.
2. Outra pessoa do grupo revisa e aprova.
3. Faça o merge com **"Create a merge commit"**. Não use "Squash and merge":
   ele junta todos os commits em um só e apaga o histórico de commits pequenos.
4. Se a `main` mudou enquanto você trabalhava: `git switch feat/minha-parte && git merge main`.

## Como rodar

`npm test` ou `node tests/listaLigada.test.js`.

Ao criar o arquivo de testes da sua parte, inclua-o em `tests/index.html` e no script `test` do `package.json`.

## Descrição do sistema

Sistema de playlist de músicas que roda no navegador. O usuário pode adicionar e remover músicas, reorganizar a ordem da playlist, avançar e voltar entre faixas e colocar músicas na fila "tocar em seguida", que passam na frente da ordem normal, como no Spotify.

Foi pensado para quem quer montar e controlar uma sequência de músicas de forma simples. O objetivo principal do projeto é mostrar, na prática, como diferentes estruturas de dados resolvem cada parte do problema: a ordem da playlist, a fila "tocar em seguida", o histórico de reprodução e a busca rápida por músicas.

## Estruturas usadas

_Quais estruturas, onde e por que cada uma foi escolhida. Cada responsável escreve a sua._

- **Lista duplamente ligada (playlist):** feita do zero com funções e objetos, sem classes (`src/listaLigada.js`). Guarda as músicas na ordem em que serão tocadas. Cada nó aponta para o anterior e o próximo, então remover e mover só religam ponteiros, sem deslocar os outros elementos como aconteceria num array. A lista guarda `inicio`, `fim` e `tamanho`; o ponteiro `fim` deixa a adição no final em O(1).
- **Fila (tocar em seguida):** _Pessoa 2_
- **Pilha (histórico do voltar):** _Pessoa 3_
- **Map e Set (biblioteca):** _Pessoa 4_
- **Set (favoritos):** _Pessoa 5_

## Alternativas consideradas

- **Array para a playlist:** remover ou mover uma música do meio exige deslocar todos os elementos seguintes (`splice` é O(n) em deslocamentos). Na lista ligada, a operação é só religar ponteiros.
- **Lista simplesmente ligada:** para remover um nó seria preciso percorrer a lista até o anterior dele. Na lista dupla o nó já conhece os dois vizinhos, e desligá-lo é O(1).

- Dados mockados em vez da API TheAudioDB: _justificar_
- Array de ids em vez de Set nos favoritos: `includes` seria O(n) e a checagem de duplicata teria que ser feita na mão.
- Guardar a música inteira nos favoritos: duplicaria os dados que já estão na biblioteca.

## Complexidade

| Operação                         | Big O | Observação                                        |
| -------------------------------- | ----- | ------------------------------------------------- |
| Adicionar música no fim (lista)  | O(1)  | Ponteiro `fim`                                    |
| Buscar música por id (lista)     | O(n)  | Percorre a partir do início                       |
| Remover música (lista)           | O(n)  | Busca O(n); desligar o nó é O(1)                  |
| Mover música de posição (lista)  | O(n)  | Busca e caminhada até a posição; religar é O(1)   |
| Converter a playlist em array    | O(n)  | Usado pela interface e para buscar/ordenar        |
| Favoritar música (favoritos)     | O(1)  | `has` e `add` do Set                              |
| Desfavoritar música (favoritos)  | O(1)  | `delete` do Set                                   |
| Alternar favorito (favoritos)    | O(1)  | `has` e `add`/`delete` do Set                     |
| Checar se é favorita (favoritos) | O(1)  | `has` do Set                                      |
| Contar favoritas (favoritos)     | O(1)  | `size` do Set                                     |
| Listar ids favoritos (favoritos) | O(n)  | Copia os ids do Set para um array                 |
| Filtrar favoritas de um array    | O(n)  | Percorre o array uma vez; conferir cada id é O(1) |

## Recursão

_Qual função é recursiva e onde está._

## Registro de uso de IA

| Onde                               | O que foi aceito                                                                                                                                                                                                                                                                                                                                                                             | O que foi rejeitado e por quê                                                                                                                                                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Documento de planejamento          | PDF estruturado juntando as funcionalidades, estruturas, complexidade, divisão e marcos decididos pelo grupo.                                                                                                                                                                                                                                                                                | —                                                                                                                                                                                                                                        |
| Estrutura inicial do repositório   | Estrutura de pastas do plano na `main`: um arquivo por parte só com o comentário do responsável, `package.json`, `.gitignore`, este README e a pasta de testes.                                                                                                                                                                                                                              | Código ou assinaturas na `main`: cada integrante escreve o conteúdo da própria parte na sua branch, como pede o enunciado.                                                                                                               |
| Design da interface (Clara)        | Rascunho interativo da tela feito pela IA num canvas, a partir dos requisitos do projeto: quatro áreas (biblioteca, playlist, tocando agora e a seguir), paleta do grupo (`#00105B`, `#6061B6`, `#C9B5E0`, `#FCF9EC`), fontes DM Sans (títulos) e Inter (texto) e as 12 músicas escolhidas por Clara. Dois tons de apoio (branco e `#4A5280`) acrescentados pela IA para garantir contraste. | Primeira versão com tema escuro e fonte Space Grotesk: trocadas pela paleta do grupo e por DM Sans. Capas dos álbuns: deixadas de fora por direitos autorais. React: exige build, não é cobrado no módulo e nem todas do grupo conhecem. |
| Implementação da interface (Clara) | `index.html` (estrutura com modelos `<template>` das linhas), `style.css` (paleta em variáveis, layout responsivo) e `favicon.svg` gerados pela IA; `index.js` validado em passos (playlist, biblioteca e fila, favoritos, biblioteca real, player)                                                                                                                                          | Percorrer os nós da fila direto no `index.js`: a tela dependeria dos detalhes internos da estrutura; foi pedido à Roberta um `paraArray(fila)`.                                                                                          |
