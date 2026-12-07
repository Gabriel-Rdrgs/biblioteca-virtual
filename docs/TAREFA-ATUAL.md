# Tarefa atual

## Título e objetivo

**Testes do dedupe e da visão pública (backlogs 1 e 2).** Ao final: `tests/dedupe.test.ts` cobrindo
a regra de duplicidade do catálogo e `tests/public-view.test.ts` cobrindo a fronteira do que a turma
recebe. Nenhum código de produção muda.

## Contexto

- É o item 2 de "Agora" em `docs/PLANEJAMENTO.md` (backlog de testes e documentação) e os
  **backlogs 1 e 2** de `docs/PLANO-DE-ACAO.md`.
- A `main` está em `e667db9`: os três ramos do backlog 11 (`docs/pendentes`,
  `fix/catalogo-fontes-web`, `fix/fecha-pendentes`) entraram por fast-forward e foram publicados pelo
  Gabriel na Vercel. Nada mais está pendente de revisão (seção 11 de `docs/pendentes.md`).
- Branch desta tarefa: `test/dedupe-e-visao-publica`, saindo da `main`.

## Estado atual

- **Feito:** `tests/dedupe.test.ts` (13 testes: `compareBooks` e `findDuplicateCandidates`) no commit
  `ca70476`, e `tests/public-view.test.ts` (8 testes: `publicBook`) no commit `4a615f2`.
  `npm run check` verde: 35 arquivos, 517 testes.
- **Pela metade:** nada.
- **Falta:** o README ainda diz que "alguns estão marcados `reviewStatus: "pendente"`" e que "a
  contagem exata de pendentes fica para a etapa 4 do roadmap" — as duas frases ficaram velhas com o
  fechamento do backlog 11 (é o backlog 8, primeiro item dos próximos passos).

### Fatos conferidos (não precisa explorar)

- `tests/catalog.test.ts` **já** confere os pares do catálogo real por
  `getDuplicateCandidates()`: Rocco × Porto ("Mesmo título, autores diferentes"), as duas edições do
  Código de Ética Médica ("anos de publicação diferentes") e nenhum par contra si mesmo. Por isso o
  `dedupe.test.ts` novo testa a função isolada, com livros montados à mão — sem repetir aquilo.
- `publicBook` descarta `file.note` de propósito: a página do livro mostra a nota dentro do bloco
  "Ficha do arquivo (visível só para admin)" (`src/app/livros/[slug]/page.tsx`, linhas 136-157).
  O teste novo trava essa divisão em vez de tratá-la como perda.
- `AccessNotice` (`src/components/ui/access-notice.tsx`) não é renderizado em nenhuma tela — só
  existem o componente e o teste dele. Se um dia voltar, ele usa `file.note`, que a visão pública não
  entrega.
- `components.test.tsx` já checava `rawCitation` vazio numa entrada do repositório; o teste novo
  cobre a função inteira (campo a campo, inclusive o arquivo e a pureza).

## Próximos passos

1. **Arquivo:** `README.md`. **Fazer:** na seção "Dados e revisão", trocar "Alguns estão marcados
   `reviewStatus: "pendente"`" por "nenhum registro está pendente desde 05/12/2026" e apontar para
   `docs/pendentes.md` (seção 11); tirar a frase "a contagem exata de pendentes fica para a etapa 4 do
   roadmap". **Verificar:** `npx prettier --check README.md`.
2. **Depois:** backlogs 5 e 6 (`tests/topic-progress.test.ts` e `tests/study-now.test.ts`), um por
   commit, no mesmo formato destes dois.

## Critérios de aceite

- [x] `tests/dedupe.test.ts` criado (13 testes: `compareBooks` e `findDuplicateCandidates`)
- [x] `tests/public-view.test.ts` criado (8 testes: `publicBook`)
- [x] Nenhum arquivo em `src/` alterado
- [x] `npm run check` verde (35 arquivos, 517 testes)
- [x] Sem teste duplicado: os pares do catálogo real seguem só em `tests/catalog.test.ts`
- [x] `publicBook` provado não-destrutivo (o registro guardado no repositório não muda)

## Armadilhas e pontos de atenção

- Não "consertar" o `publicBook` para devolver `file.note`: a nota da ficha é do admin, por decisão da
  própria página do livro.
- Os testes novos não importam os seeds: os livros são montados à mão, para não depender do que o seed
  traz hoje (foi o que quebrou o teste do selo quando os pendentes fecharam).
- Não abra `storage/`, PDFs nem `.env*`.

## Gatilhos de escalada desta tarefa

- `npm run check` falhar por motivo que não seja o próprio teste novo.
- Um teste novo revelar dado errado no catálogo — aí não se ajusta o teste: escala.
- A lista parece exigir mudar algum dado para fazer sentido.

## Registro de andamento

| Data       | Quem     | O que foi feito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Próximo passo                                                                                                                          |
| ---------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 05/12/2026 | Claude   | Fechou a histologia (26 lâminas; commit `c1298c0`); criou CLAUDE.md, .clinerules, .clineignore e os docs do plano                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | DeepSeek: passos 1 a 5 desta tarefa                                                                                                    |
| 05/12/2026 | DeepSeek | Passo 1: typecheck, lint e test passam (32 arquivos, 490 testes). Passos 2 a 4: README em dia — histologia (dados, licenças das 26 lâminas, segmentação, modos Estudo/Prova/Nomear), revisão (selo "Revisar" saiu do app) e crédito do Z-Anatomy; `prettier --check README.md` passa                                                                                                                                                                                                                                                                                                                              | Gabriel: revisar o diff e juntar na `main`                                                                                             |
| 05/12/2026 | DeepSeek | Backlog 9 e 10: script `check` no `package.json`; `.gitignore` com `.env.*` + `!.env.example` e `storage/*` com a pasta `storage/livros/` reaberta; `npm run check` citado no `CLAUDE.md`, no `.clinerules` e no `README.md`; typecheck, lint e 490 testes passando                                                                                                                                                                                                                                                                                                                                               | Gabriel: revisar e juntar as duas branches                                                                                             |
| 05/12/2026 | Claude   | Juntou as duas branches na `main` local, com o aval do Gabriel: fast-forward de `3900b20` e rebase do `chore/check-e-gitignore` por cima, em `b0eab73` (histórico linear). `npm run check` na `main` juntada: exit 0, 32 arquivos e 490 testes; `.gitignore` conferido com `git check-ignore` (`.env.production` ignorado, `.env.example` versionável, `storage/` fora menos o README)                                                                                                                                                                                                                            | Gabriel: `git push origin main` (publica na Vercel) e escolher a próxima tarefa                                                        |
| 05/12/2026 | Claude   | Versionou `.clineignore`, `docs/PLANO-DE-ACAO.md` e este arquivo (`1274c55`), corrigiu as células que ainda diziam "falta o push" e publicou a `main` (`git push origin main`, `c1298c0..1274c55`); `npm run check` verde antes do commit                                                                                                                                                                                                                                                                                                                                                                         | Gabriel: escolher a próxima tarefa (backlog 11 ou 12) e decidir a linha "Próximas etapas" do atlas 3D                                  |
| 05/12/2026 | DeepSeek | Backlog 12: `tests/source-list.test.tsx` com 6 testes (rótulo do Moore com a página do PDF, página impressa do Lippert sem perder o link, ficha do livro sem página, id codificado, lista vazia, várias fontes com classe extra). Antes disso conferi que os itens 9 e 10 já estavam na `main` (`b0eab73`) e não havia branch pendente; typecheck, lint e 496 testes passando                                                                                                                                                                                                                                     | Gabriel: revisar e juntar `test/source-list` na `main`; depois o backlog 11                                                            |
| 05/12/2026 | Claude   | Juntou `docs/planejamento` (`09f2ab8`, novo `docs/PLANEJAMENTO.md`) e `test/source-list` na `main` (`c997ea7`), com o aval do Gabriel; `npm run check` verde (33 arquivos, 496 testes); preparou esta tarefa (backlog 11)                                                                                                                                                                                                                                                                                                                                                                                         | DeepSeek: passos 1 a 4 desta tarefa                                                                                                    |
| 05/12/2026 | Cline    | Backlog 11: criou `docs/pendentes.md` com os 99 pendentes (17 livros, 24 nervos, 10 eixos, 1 aula e 47 questões), cada um com id, fonte, motivo e a coluna "Decisão do Gabriel" vazia; ids conferidos contra os dados por script, nenhum arquivo de `src/` tocado, `prettier --check` e `npm run check` verdes                                                                                                                                                                                                                                                                                                    | Gabriel: decidir item por item e juntar `docs/pendentes` na `main`                                                                     |
| 05/12/2026 | Cline    | Decisão do Gabriel aplicada (branch `fix/catalogo-fontes-web`): manteve os 99 registros; fechou **9 dos 17 livros** com a CBL/BrasilAPI como fonte, corrigiu a editora do Goldman-Cecil (Artmed → GEN), reescreveu o `note` dos **8** que continuam pendentes com o resultado da busca e a data, conferiu a grafia dos 99 registros (nenhum erro no texto próprio; os erros do `raw` do plano foram preservados) e manteve os **82 itens de anatomia**. Ajustou 1 teste (`components.test.tsx` passou a usar `grays-anatomia`); `npm run check` verde (33 arquivos, 496 testes)                                   | Gabriel: revisar e juntar `docs/pendentes` + `fix/catalogo-fontes-web`; a coordenação confirmar os 8 pendentes e as duas URLs oficiais |
| 05/12/2026 | Cline    | Fechou os **90 pendentes** que faltavam, com a revisão do Gabriel (branch `fix/fecha-pendentes`, 7 commits): 8 livros sem `status` (o motivo virou comentário datado), 24 nervos + 10 eixos + 47 questões + 1 aula de `"pendente"` para `"ok"`, `draft` → `base` nos dois bancos, 6 asserções de teste atualizadas, o teste do selo passou a montar o registro pendente na mão e 4 comentários velhos foram corrigidos (3 sobre o selo "Revisar", 1 chamando a N2 de rascunho); `docs/pendentes.md` ganhou a seção 11. `npm run check` verde depois de cada commit (33 arquivos, 496 testes)                      | Gabriel: juntar `docs/pendentes`, `fix/catalogo-fontes-web` e `fix/fecha-pendentes` na `main`; o push é dele (publica na Vercel)       |
| 06/12/2026 | Cline    | Juntou `docs/pendentes` + `fix/catalogo-fontes-web` + `fix/fecha-pendentes` na `main` local por fast-forward (`f6b1ff5` → `e667db9`, 17 arquivos), com o aval do Gabriel, e rodou `npm run check` na `main` juntada (exit 0, 33 arquivos, 496 testes); o push ficou com o Gabriel                                                                                                                                                                                                                                                                                                                                 | Cline: backlogs 1 e 2 (testes de dedupe e visão pública)                                                                               |
| 06/12/2026 | Cline    | Backlogs 1 e 2 (branch `test/dedupe-e-visao-publica`, 2 commits): `tests/dedupe.test.ts` com 13 testes (ISBN com hífen como prova, mesmo título e autor sem ISBN, edições separadas pelo ano, autores por sobrenome e iniciais, ruído de edição do PDF, formato dos candidatos) e `tests/public-view.test.ts` com 8 (o que a turma recebe, citação e `reviewNote` fora, página/seção do plano fora, ficha do arquivo só no admin, `publicBook` não muta o registro); conferiu que `catalog.test.ts` já cobre os pares do catálogo real, então não duplicou teste; `npm run check` verde (35 arquivos, 517 testes) | Gabriel: revisar e juntar na `main`; depois o README (backlog 8)                                                                       |
