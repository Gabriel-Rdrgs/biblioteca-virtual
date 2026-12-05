# Tarefa atual

## Título e objetivo

**Lista dos registros pendentes de revisão (backlog 11).** Ao final: `docs/pendentes.md` lista
todo registro marcado como pendente — arquivo, identificador, o que é e o motivo —, para o Gabriel
decidir um por um. Nenhum dado é alterado nesta tarefa.

## Contexto

- É o item 1 de "Agora" em `docs/PLANEJAMENTO.md` (seção 6) e o **backlog 11** de
  `docs/PLANO-DE-ACAO.md`; prepara a etapa 4 do roadmap (revisão dos pendentes).
- A `main` está em dia: planejamento (`09f2ab8`) e teste do `SourceList` (`0ed7dce`) juntados em
  `c997ea7`; `npm run check` verde (33 arquivos, 496 testes) em 05/12/2026.
- Branch desta tarefa: `docs/pendentes`, saindo da `main`.

## Estado atual

- **Feito:** os quatro passos abaixo — `docs/pendentes.md` criado com os 99 pendentes, totais e ids
  conferidos contra os dados, nenhum arquivo de `src/` alterado (commit `1556c45`, branch
  `docs/pendentes`).
- **Feito (05/12/2026):** a decisão do Gabriel — _manter tudo, corrigir as grafias e procurar na web
  o que estava pendente_ — foi aplicada na branch `fix/catalogo-fontes-web`: **9 dos 17 livros**
  fechados com fonte pública (CBL), **8** continuam pendentes com o motivo atualizado, a editora do
  Goldman-Cecil corrigida de Artmed para GEN, nenhum erro de grafia no texto que é nosso, e os **82
  itens de anatomia** mantidos como estavam. Detalhe na seção 10 de `docs/pendentes.md`.
- **Feito (05/12/2026):** o Gabriel revisou os **99 registros** e aprovou todos como estão. Na branch
  `fix/fecha-pendentes`: os 8 livros restantes fecharam sem `status` (o motivo virou comentário
  datado), os 24 nervos, os 10 eixos, as 47 questões e a aula de irrigação passaram de `"pendente"`
  para `"ok"`, e os 6 testes que exigiam o marcador foram atualizados. **Nada mais está pendente.**
  Detalhe na seção 11 de `docs/pendentes.md`.
- **Pela metade:** nada.
- **Falta:** juntar `docs/pendentes`, `fix/catalogo-fontes-web` e `fix/fecha-pendentes` na `main`
  (o push publica na Vercel e depende do Gabriel, regra 1 do `.clinerules`).

### Fatos conferidos (não precisa explorar)

Onde estão os pendentes e como cada formato guarda o motivo:

| Arquivo                                                       | Como aparece                                                                            | Motivo                  | Quantos (aprox.) |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------- | ---------------- |
| `src/lib/data/books.ts`                                       | `status: "pendente"` dentro de `source`                                                 | campo `note` ao lado    | 17               |
| `src/lib/data/anatomia/nervos.json`                           | `"reviewStatus": "pendente"` em cada nervo                                              | não tem campo de motivo | 24               |
| `src/lib/data/topicos/anatomia-pontos.json`                   | `"reviewStatus": "pendente"` por eixo                                                   | não tem campo de motivo | 10               |
| `src/lib/data/questions/anatomia-aulas.ts` e `anatomia-n2.ts` | `const draft = { …, reviewStatus: "pendente" }` aplicado a todas as questões do arquivo | rascunho inteiro        | o arquivo todo   |
| `src/lib/data/topicos/aulas/irrigacao-ms.ts`                  | `reviewStatus: "pendente"` na aula                                                      | não tem                 | 1                |

O comando para conferir que nada ficou de fora:
`grep -rn 'pendente' src/lib/data --include=*.ts --include=*.json`
(aparecem também usos da palavra em texto e em comentários — esses não entram na lista).

## Próximos passos

1. **Arquivo:** nenhum. **Fazer:** `git checkout main && git pull && git checkout -b docs/pendentes`
   e `npm run check`. **Verificar:** passa. Se falhar, **não corrija**: escale.
2. **Arquivo:** `docs/pendentes.md` (novo). **Fazer:** uma seção por arquivo da tabela acima. Para
   cada registro: o identificador (`id`/`slug`), o nome ou título, a fonte citada (livro e página,
   quando houver) e o motivo (o texto do `note`, ou "sem motivo registrado"). Nas questões em
   rascunho, uma linha por arquivo com a quantidade de questões. No topo, um resumo com o total por
   arquivo e a data. **Verificar:** os totais batem com o `grep` acima.
3. **Arquivo:** `docs/pendentes.md`. **Fazer:** no fim, uma coluna ou caixa "Decisão do Gabriel"
   vazia em cada item (manter / corrigir com fonte / remover), para ele preencher.
   **Verificar:** `npx prettier --check docs/pendentes.md`.
4. **Commit:** `docs: lista os registros pendentes de revisão`, e preencher o registro de andamento
   abaixo.

## Critérios de aceite

- [x] `npm run check` passa
- [x] `docs/pendentes.md` cobre os cinco arquivos da tabela, com totais que batem com o `grep`
- [x] Nenhum arquivo em `src/` alterado
- [x] `npx prettier --check docs/pendentes.md` passa
- [x] Decisão aplicada: 9 livros fechados com fonte pública, 8 pendentes com motivo atualizado
- [x] Grafias dos 99 registros conferidas (as do `raw` do plano seguem intactas, de propósito)
- [x] `npm run check` verde depois da Etapa 1 (33 arquivos, 496 testes)
- [x] Revisão do Gabriel aplicada: **0 registros pendentes** em `src/lib/data` (seção 11)
- [x] `npm run check` verde depois do fechamento (33 arquivos, 496 testes)

## Armadilhas e pontos de atenção

- **Não corrija nada.** A tarefa só lista; corrigir é decisão do Gabriel, com fonte (CLAUDE.md,
  regra 4).
- Não invente motivo: se o registro não tem `note`, escreva "sem motivo registrado".
- `src/lib/data/topicos/index.ts` tem um comentário antigo ("a página mostra o selo Revisar") que
  não vale mais desde o commit `481aa8e`: **anote** no fim do `pendentes.md` como achado, não
  edite nesta tarefa.
- Os JSON são grandes: use `grep -n` para achar os trechos em vez de abrir o arquivo inteiro. O
  `netter.json` e os contornos da histologia estão no `.clineignore` e não entram.
- Não abra `storage/`, PDFs nem `.env*`.

## Gatilhos de escalada desta tarefa

- `npm run check` falha no passo 1.
- Um formato de pendente que não está na tabela acima e que você não sabe ler.
- A lista parece exigir mudar algum dado para fazer sentido.

## Registro de andamento

| Data       | Quem     | O que foi feito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Próximo passo                                                                                                                          |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 05/12/2026 | Claude   | Fechou a histologia (26 lâminas; commit `c1298c0`); criou CLAUDE.md, .clinerules, .clineignore e os docs do plano                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | DeepSeek: passos 1 a 5 desta tarefa                                                                                                    |
| 05/12/2026 | DeepSeek | Passo 1: typecheck, lint e test passam (32 arquivos, 490 testes). Passos 2 a 4: README em dia — histologia (dados, licenças das 26 lâminas, segmentação, modos Estudo/Prova/Nomear), revisão (selo "Revisar" saiu do app) e crédito do Z-Anatomy; `prettier --check README.md` passa                                                                                                                                                                                                                                                                                                         | Gabriel: revisar o diff e juntar na `main`                                                                                             |
| 05/12/2026 | DeepSeek | Backlog 9 e 10: script `check` no `package.json`; `.gitignore` com `.env.*` + `!.env.example` e `storage/*` com a pasta `storage/livros/` reaberta; `npm run check` citado no `CLAUDE.md`, no `.clinerules` e no `README.md`; typecheck, lint e 490 testes passando                                                                                                                                                                                                                                                                                                                          | Gabriel: revisar e juntar as duas branches                                                                                             |
| 05/12/2026 | Claude   | Juntou as duas branches na `main` local, com o aval do Gabriel: fast-forward de `3900b20` e rebase do `chore/check-e-gitignore` por cima, em `b0eab73` (histórico linear). `npm run check` na `main` juntada: exit 0, 32 arquivos e 490 testes; `.gitignore` conferido com `git check-ignore` (`.env.production` ignorado, `.env.example` versionável, `storage/` fora menos o README)                                                                                                                                                                                                       | Gabriel: `git push origin main` (publica na Vercel) e escolher a próxima tarefa                                                        |
| 05/12/2026 | Claude   | Versionou `.clineignore`, `docs/PLANO-DE-ACAO.md` e este arquivo (`1274c55`), corrigiu as células que ainda diziam "falta o push" e publicou a `main` (`git push origin main`, `c1298c0..1274c55`); `npm run check` verde antes do commit                                                                                                                                                                                                                                                                                                                                                    | Gabriel: escolher a próxima tarefa (backlog 11 ou 12) e decidir a linha "Próximas etapas" do atlas 3D                                  |
| 05/12/2026 | DeepSeek | Backlog 12: `tests/source-list.test.tsx` com 6 testes (rótulo do Moore com a página do PDF, página impressa do Lippert sem perder o link, ficha do livro sem página, id codificado, lista vazia, várias fontes com classe extra). Antes disso conferi que os itens 9 e 10 já estavam na `main` (`b0eab73`) e não havia branch pendente; typecheck, lint e 496 testes passando                                                                                                                                                                                                                | Gabriel: revisar e juntar `test/source-list` na `main`; depois o backlog 11                                                            |
| 05/12/2026 | Claude   | Juntou `docs/planejamento` (`09f2ab8`, novo `docs/PLANEJAMENTO.md`) e `test/source-list` na `main` (`c997ea7`), com o aval do Gabriel; `npm run check` verde (33 arquivos, 496 testes); preparou esta tarefa (backlog 11)                                                                                                                                                                                                                                                                                                                                                                    | DeepSeek: passos 1 a 4 desta tarefa                                                                                                    |
| 05/12/2026 | Cline    | Backlog 11: criou `docs/pendentes.md` com os 99 pendentes (17 livros, 24 nervos, 10 eixos, 1 aula e 47 questões), cada um com id, fonte, motivo e a coluna "Decisão do Gabriel" vazia; ids conferidos contra os dados por script, nenhum arquivo de `src/` tocado, `prettier --check` e `npm run check` verdes                                                                                                                                                                                                                                                                               | Gabriel: decidir item por item e juntar `docs/pendentes` na `main`                                                                     |
| 05/12/2026 | Cline    | Decisão do Gabriel aplicada (branch `fix/catalogo-fontes-web`): manteve os 99 registros; fechou **9 dos 17 livros** com a CBL/BrasilAPI como fonte, corrigiu a editora do Goldman-Cecil (Artmed → GEN), reescreveu o `note` dos **8** que continuam pendentes com o resultado da busca e a data, conferiu a grafia dos 99 registros (nenhum erro no texto próprio; os erros do `raw` do plano foram preservados) e manteve os **82 itens de anatomia**. Ajustou 1 teste (`components.test.tsx` passou a usar `grays-anatomia`); `npm run check` verde (33 arquivos, 496 testes)              | Gabriel: revisar e juntar `docs/pendentes` + `fix/catalogo-fontes-web`; a coordenação confirmar os 8 pendentes e as duas URLs oficiais |
| 05/12/2026 | Cline    | Fechou os **90 pendentes** que faltavam, com a revisão do Gabriel (branch `fix/fecha-pendentes`, 7 commits): 8 livros sem `status` (o motivo virou comentário datado), 24 nervos + 10 eixos + 47 questões + 1 aula de `"pendente"` para `"ok"`, `draft` → `base` nos dois bancos, 6 asserções de teste atualizadas, o teste do selo passou a montar o registro pendente na mão e 4 comentários velhos foram corrigidos (3 sobre o selo "Revisar", 1 chamando a N2 de rascunho); `docs/pendentes.md` ganhou a seção 11. `npm run check` verde depois de cada commit (33 arquivos, 496 testes) | Gabriel: juntar `docs/pendentes`, `fix/catalogo-fontes-web` e `fix/fecha-pendentes` na `main`; o push é dele (publica na Vercel)       |
