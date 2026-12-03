# Playlist de Músicas

Projeto integrador do módulo Fundamentos de JavaScript (Ada Tech).

## Integrantes

| Parte                                       | Responsável | Arquivo                         |
| ------------------------------------------- | ----------- | ------------------------------- |
| 1. Playlist (lista ligada)                  | Clara       | `src/listaLigada.js`            |
| 2. Fila "tocar em seguida"                  | Roberta     | `src/fila.js`                   |
| 3. Player (próxima e voltar)                | Sabinnie    | `src/player.js`                 |
| 4. Biblioteca, recursão e arquivo principal | Mirely      | `src/biblioteca.js`, `index.js` |
| 5. Favoritos (músicas favoritas)            | Lívia       | `src/favoritos.js`, `favoritos.test.js` |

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

| Parte                             | Branch              |
| --------------------------------- | ------------------- |
| 1. Lista ligada                   | `feat/lista-ligada` |
| 2. Fila                           | `feat/fila`         |
| 3. Player                         | `feat/player`       |
| 4. Biblioteca e arquivo principal | `feat/biblioteca`   |
| 5. Favoritos                      | `feat/favoritos`    |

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

Foi pensado para quem quer montar e controlar uma sequência de músicas de forma simples. O objetivo principal do projeto é mostrar, na prática, como diferentes estruturas de dados resolvem cada parte do problema: a ordem da playlist, a fila de prioridade, o histórico de reprodução e a busca rápida por músicas.

## Estruturas usadas

_Quais estruturas, onde e por que cada uma foi escolhida. Cada responsável escreve a sua._

- **Lista duplamente ligada (playlist):** feita do zero com funções e objetos, sem classes (`src/listaLigada.js`). Guarda as músicas na ordem em que serão tocadas. Cada nó aponta para o anterior e o próximo, então remover e mover só religam ponteiros, sem deslocar os outros elementos como aconteceria num array. A lista guarda `inicio`, `fim` e `tamanho`; o ponteiro `fim` deixa a adição no final em O(1).
- **Fila (tocar em seguida):** _Pessoa 2_
- **Pilha (histórico do voltar):** _Pessoa 3_
- **Map e Set (biblioteca):** implementados em `src/biblioteca.js`. O `Map` (`porId`) guarda cada música usando o `id` como chave para encontrar qualquer faixa direto pelo código em O(1), sem percorrer a lista inteira. O `Set` (`naPlaylist`) guarda apenas os `id`s das músicas que já entraram na playlist, bloqueando duplicatas e checando se a faixa já foi adicionada também em O(1).
- **Set (favoritos):** _Pessoa 5_

## Alternativas consideradas

- **Array para a playlist:** remover ou mover uma música do meio exige deslocar todos os elementos seguintes (`splice` é O(n) em deslocamentos). Na lista ligada, a operação é só religar ponteiros.
- **Lista simplesmente ligada:** para remover um nó seria preciso percorrer a lista até o anterior dele. Na lista dupla o nó já conhece os dois vizinhos, e desligá-lo é O(1).

- **Dados mockados em vez da API TheAudioDB:** usamos uma lista fixa de 12 músicas em `src/biblioteca.js` para o projeto funcionar offline, rodar testes rápidos no terminal sem depender de rede ou limite de requisições e manter os mesmos `id`s em todos os módulos.
- **Array para buscar músicas na biblioteca:** procurar por `id` usando `find` num array exigiria percorrer música por música (O(n)), enquanto o `Map` vai direto na chave em O(1).
- Array de ids em vez de Set nos favoritos: `includes` seria O(n) e a checagem de duplicata teria que ser feita na mão.
- Guardar a música inteira nos favoritos: duplicaria os dados que já estão na biblioteca.

## Complexidade

| Operação                        | Big O | Observação                                      |
| ------------------------------- | ----- | ----------------------------------------------- |
| Adicionar música no fim (lista) | O(1)  | Ponteiro `fim`                                  |
| Buscar música por id (lista)    | O(n)  | Percorre a partir do início                     |
| Remover música (lista)          | O(n)  | Busca O(n); desligar o nó é O(1)                |
| Mover música de posição (lista) | O(n)  | Busca e caminhada até a posição; religar é O(1) |
| Converter a playlist em array   | O(n)  | Usado pela interface e para buscar/ordenar      |
| Favoritar música (favoritos)    | O(1)  | `has` e `add` do Set                            |
| Desfavoritar música (favoritos) | O(1)  | `delete` do Set                                 |
| Alternar favorito (favoritos)   | O(1)  | `has` e `add`/`delete` do Set                   |
| Checar se é favorita (favoritos)| O(1)  | `has` do Set                                    |
| Contar favoritas (favoritos)    | O(1)  | `size` do Set                                   |
| Listar ids favoritos (favoritos)| O(n)  | Copia os ids do Set para um array               |
| Filtrar favoritas de um array   | O(n)  | Percorre o array uma vez; conferir cada id é O(1) |
| Buscar música por id (biblioteca) | O(1) | `get` do Map `porId` |
| Listar músicas (biblioteca)       | O(n) | Copia os valores do Map para um array novo |
| Marcar na playlist (biblioteca)   | O(1) | `has` e `add` do Set `naPlaylist` |
| Desmarcar da playlist (biblioteca)| O(1) | `delete` do Set `naPlaylist` |
| Checar se está na playlist        | O(1) | `has` do Set `naPlaylist` |
| Calcular duração total (recursão) | O(n) | Percorre cada música da lista uma vez somando `duracao` |
## Recursão

A função `duracaoTotal(musicas, indice = 0)`, em `src/biblioteca.js`, calcula a soma da duração (em segundos) de uma lista de músicas de forma recursiva:

- **Caso base:** quando `indice >= musicas.length`, a lista acabou e a função retorna `0`.
- **Caso recursivo:** soma `musicas[indice].duracao` com o retorno de `duracaoTotal(musicas, indice + 1)`, avançando um índice por chamada até chegar ao fim.

## Registro de uso de IA

| Onde                             | O que foi aceito                                                                                                                                                | O que foi rejeitado e por quê                                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Documento de planejamento        | PDF estruturado juntando as funcionalidades, estruturas, complexidade, divisão e marcos decididos pelo grupo.                                                   | —                                                                                                                          |
| Estrutura inicial do repositório | Estrutura de pastas do plano na `main`: um arquivo por parte só com o comentário do responsável, `package.json`, `.gitignore`, este README e a pasta de testes. | Código ou assinaturas na `main`: cada integrante escreve o conteúdo da própria parte na sua branch, como pede o enunciado. |
| Biblioteca e testes (`src/biblioteca.js`, `tests/biblioteca.test.js`) | Apoio para revisar casos de borda nos testes com `console.assert`, entender o fluxo de branches/PR no Git e organizar a explicação da complexidade e recursão. | Sugestões prontas de código sem passar pelos testes manuais ou commits grandes agrupando tudo de uma vez. |