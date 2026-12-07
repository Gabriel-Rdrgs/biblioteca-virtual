# Tarefa atual

## Título e objetivo

**Testes que faltavam e o README (backlogs 1, 2, 5, 6 e 8).** Ao final: quatro arquivos de teste
novos (`dedupe`, `public-view`, `topic-progress`, `study-now`) e a seção "Dados e revisão" do README
contando a verdade sobre os pendentes. Nenhum código de produção muda.

## Contexto

- É o item 2 de "Agora" em `docs/PLANEJAMENTO.md` (backlog de testes e documentação): os
  **backlogs 1, 2, 5, 6 e 8** de `docs/PLANO-DE-ACAO.md`.
- A `main` está em `e610272`: os três ramos do backlog 11 (`docs/pendentes`,
  `fix/catalogo-fontes-web`, `fix/fecha-pendentes`) entraram por fast-forward e foram publicados pelo
  Gabriel na Vercel (nada mais pendente de revisão — seção 11 de `docs/pendentes.md`); depois entraram
  os testes dos backlogs 1 e 2 (`test/dedupe-e-visao-publica`), ainda sem push.
- Branch desta tarefa: `docs/readme-dados-revisao`, saindo da `main`.

## Estado atual

- **Feito:** `tests/dedupe.test.ts` (13 testes, commit `ca70476`) e `tests/public-view.test.ts` (8
  testes, commit `4a615f2`) — backlogs 1 e 2. O README voltou a contar a verdade sobre os pendentes
  (commit `5b2b60e`) — backlog 8. `tests/topic-progress.test.ts` (17 testes, commit `5896d66`) e
  `tests/study-now.test.ts` (8 testes, commit `4a7e917`) — backlogs 5 e 6. `npm run check` verde:
  37 arquivos, 542 testes.
- **Pela metade:** nada.
- **Falta:** só o backlog 4 (bordas de `typed-answer`), que já tem cobertura indireta em
  `tests/estudar-melhor.test.ts`.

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
- `vi.spyOn(window.localStorage, "setItem")` **não pega** no jsdom: o método vem do protótipo, e o
  espião tem de ser em `Storage.prototype`. Foi assim que o teste do "aparelho que não guarda nada"
  passou a exercitar o `catch` de verdade, em vez de passar sem testar nada.
- `topic-progress` e `study-now` carimbam a hora com `Date.now()`; nos testes o relógio é fixo
  (`vi.spyOn(Date, "now")`), e `loadSession(now)` aceita a hora pronta — só o teste do argumento
  padrão usa o relógio de verdade.

## Próximos passos

1. **Backlog 4** (`typed-answer` nas bordas): testar o que a função devolve com resposta vazia, com
   acento e maiúsculas e com o texto certo — hoje isso aparece só de passagem em
   `tests/estudar-melhor.test.ts`. **Verificar:** `npm run check`.
2. **O que não é desta leva:** o backlog 13/A1 e a Frente A são do Claude — definem padrão antes de
   serem repetidos, e o `.clinerules` manda escalar.

## Critérios de aceite

- [x] `tests/dedupe.test.ts` criado (13 testes: `compareBooks` e `findDuplicateCandidates`)
- [x] `tests/public-view.test.ts` criado (8 testes: `publicBook`)
- [x] README sem as duas frases velhas, apontando para `docs/pendentes.md` (seções 10 e 11)
- [x] `tests/topic-progress.test.ts` criado (17 testes: trilha e sequência da agenda)
- [x] `tests/study-now.test.ts` criado (8 testes: sessão guardada e prazo de 12 horas)
- [x] Nenhum arquivo em `src/` alterado
- [x] `npm run check` verde (37 arquivos, 542 testes)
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

| Data       | Quem     | O que foi feito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Próximo passo                                                                                                                          |
| ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 05/12/2026 | Claude   | Fechou a histologia (26 lâminas; commit `c1298c0`); criou CLAUDE.md, .clinerules, .clineignore e os docs do plano                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | DeepSeek: passos 1 a 5 desta tarefa                                                                                                    |
| 05/12/2026 | DeepSeek | Passo 1: typecheck, lint e test passam (32 arquivos, 490 testes). Passos 2 a 4: README em dia — histologia (dados, licenças das 26 lâminas, segmentação, modos Estudo/Prova/Nomear), revisão (selo "Revisar" saiu do app) e crédito do Z-Anatomy; `prettier --check README.md` passa                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Gabriel: revisar o diff e juntar na `main`                                                                                             |
| 05/12/2026 | DeepSeek | Backlog 9 e 10: script `check` no `package.json`; `.gitignore` com `.env.*` + `!.env.example` e `storage/*` com a pasta `storage/livros/` reaberta; `npm run check` citado no `CLAUDE.md`, no `.clinerules` e no `README.md`; typecheck, lint e 490 testes passando                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Gabriel: revisar e juntar as duas branches                                                                                             |
| 05/12/2026 | Claude   | Juntou as duas branches na `main` local, com o aval do Gabriel: fast-forward de `3900b20` e rebase do `chore/check-e-gitignore` por cima, em `b0eab73` (histórico linear). `npm run check` na `main` juntada: exit 0, 32 arquivos e 490 testes; `.gitignore` conferido com `git check-ignore` (`.env.production` ignorado, `.env.example` versionável, `storage/` fora menos o README)                                                                                                                                                                                                                                                                                                                                                                  | Gabriel: `git push origin main` (publica na Vercel) e escolher a próxima tarefa                                                        |
| 05/12/2026 | Claude   | Versionou `.clineignore`, `docs/PLANO-DE-ACAO.md` e este arquivo (`1274c55`), corrigiu as células que ainda diziam "falta o push" e publicou a `main` (`git push origin main`, `c1298c0..1274c55`); `npm run check` verde antes do commit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Gabriel: escolher a próxima tarefa (backlog 11 ou 12) e decidir a linha "Próximas etapas" do atlas 3D                                  |
| 05/12/2026 | DeepSeek | Backlog 12: `tests/source-list.test.tsx` com 6 testes (rótulo do Moore com a página do PDF, página impressa do Lippert sem perder o link, ficha do livro sem página, id codificado, lista vazia, várias fontes com classe extra). Antes disso conferi que os itens 9 e 10 já estavam na `main` (`b0eab73`) e não havia branch pendente; typecheck, lint e 496 testes passando                                                                                                                                                                                                                                                                                                                                                                           | Gabriel: revisar e juntar `test/source-list` na `main`; depois o backlog 11                                                            |
| 05/12/2026 | Claude   | Juntou `docs/planejamento` (`09f2ab8`, novo `docs/PLANEJAMENTO.md`) e `test/source-list` na `main` (`c997ea7`), com o aval do Gabriel; `npm run check` verde (33 arquivos, 496 testes); preparou esta tarefa (backlog 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | DeepSeek: passos 1 a 4 desta tarefa                                                                                                    |
| 05/12/2026 | Cline    | Backlog 11: criou `docs/pendentes.md` com os 99 pendentes (17 livros, 24 nervos, 10 eixos, 1 aula e 47 questões), cada um com id, fonte, motivo e a coluna "Decisão do Gabriel" vazia; ids conferidos contra os dados por script, nenhum arquivo de `src/` tocado, `prettier --check` e `npm run check` verdes                                                                                                                                                                                                                                                                                                                                                                                                                                          | Gabriel: decidir item por item e juntar `docs/pendentes` na `main`                                                                     |
| 05/12/2026 | Cline    | Decisão do Gabriel aplicada (branch `fix/catalogo-fontes-web`): manteve os 99 registros; fechou **9 dos 17 livros** com a CBL/BrasilAPI como fonte, corrigiu a editora do Goldman-Cecil (Artmed → GEN), reescreveu o `note` dos **8** que continuam pendentes com o resultado da busca e a data, conferiu a grafia dos 99 registros (nenhum erro no texto próprio; os erros do `raw` do plano foram preservados) e manteve os **82 itens de anatomia**. Ajustou 1 teste (`components.test.tsx` passou a usar `grays-anatomia`); `npm run check` verde (33 arquivos, 496 testes)                                                                                                                                                                         | Gabriel: revisar e juntar `docs/pendentes` + `fix/catalogo-fontes-web`; a coordenação confirmar os 8 pendentes e as duas URLs oficiais |
| 05/12/2026 | Cline    | Fechou os **90 pendentes** que faltavam, com a revisão do Gabriel (branch `fix/fecha-pendentes`, 7 commits): 8 livros sem `status` (o motivo virou comentário datado), 24 nervos + 10 eixos + 47 questões + 1 aula de `"pendente"` para `"ok"`, `draft` → `base` nos dois bancos, 6 asserções de teste atualizadas, o teste do selo passou a montar o registro pendente na mão e 4 comentários velhos foram corrigidos (3 sobre o selo "Revisar", 1 chamando a N2 de rascunho); `docs/pendentes.md` ganhou a seção 11. `npm run check` verde depois de cada commit (33 arquivos, 496 testes)                                                                                                                                                            | Gabriel: juntar `docs/pendentes`, `fix/catalogo-fontes-web` e `fix/fecha-pendentes` na `main`; o push é dele (publica na Vercel)       |
| 06/12/2026 | Cline    | Juntou `docs/pendentes` + `fix/catalogo-fontes-web` + `fix/fecha-pendentes` na `main` local por fast-forward (`f6b1ff5` → `e667db9`, 17 arquivos), com o aval do Gabriel, e rodou `npm run check` na `main` juntada (exit 0, 33 arquivos, 496 testes); o push ficou com o Gabriel                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Cline: backlogs 1 e 2 (testes de dedupe e visão pública)                                                                               |
| 06/12/2026 | Cline    | Backlogs 1 e 2 (branch `test/dedupe-e-visao-publica`, 2 commits): `tests/dedupe.test.ts` com 13 testes (ISBN com hífen como prova, mesmo título e autor sem ISBN, edições separadas pelo ano, autores por sobrenome e iniciais, ruído de edição do PDF, formato dos candidatos) e `tests/public-view.test.ts` com 8 (o que a turma recebe, citação e `reviewNote` fora, página/seção do plano fora, ficha do arquivo só no admin, `publicBook` não muta o registro); conferiu que `catalog.test.ts` já cobre os pares do catálogo real, então não duplicou teste; `npm run check` verde (35 arquivos, 517 testes)                                                                                                                                       | Gabriel: revisar e juntar na `main`; depois o README (backlog 8)                                                                       |
| 06/12/2026 | Cline    | Juntou `test/dedupe-e-visao-publica` na `main` por fast-forward (`e667db9` → `e610272`, 3 arquivos) e rodou `npm run check` na `main` juntada: exit 0, 35 arquivos, 517 testes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Gabriel: `git push origin main`                                                                                                        |
| 06/12/2026 | Cline    | Backlogs 8, 5 e 6 (branch `docs/readme-dados-revisao`, 3 commits): README sem as duas frases velhas sobre `reviewStatus` pendente e a "etapa 4 do roadmap", agora apontando para as seções 10 e 11 de `docs/pendentes.md`; `tests/topic-progress.test.ts` com 17 testes (recomeçar a volta sem perder as conclusões, resumo lido uma vez só, passos à mão sem repetir, tópicos isolados entre si, json corrompido, aparelho que não guarda nada, sequência da agenda separada por tarefa) e `tests/study-now.test.ts` com 8 (ida e volta da sessão, `manualDone` completado no dado antigo, expiração em 12 horas, relógio do aparelho no argumento padrão, lixo descartado, apagar que limpa a chave); `npm run check` verde (37 arquivos, 542 testes) | Gabriel: revisar e juntar na `main`; depois o backlog 4 (bordas de `typed-answer`)                                                     |
