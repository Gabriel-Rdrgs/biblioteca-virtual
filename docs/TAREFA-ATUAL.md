# Tarefa atual

## Título e objetivo

**Teste do `SourceList` (backlog 12).** Ao final: o componente que mostra de onde veio cada
conteúdo tem teste de componente — livro, capítulo, seção, página citada, página do PDF, link do
leitor, lista vazia e várias fontes.

## Contexto

- **Backlog 12** de `docs/PLANO-DE-ACAO.md`: item pequeno, mecânico e aditivo — um arquivo de
  teste novo, sem tocar em código do app, dado ou tela.
- Os itens 9 (script `check`) e 10 (`.gitignore`) já estão na `main` desde `b0eab73`; o README da
  histologia entrou em `3900b20` e os docs do plano em `1274c55` e `2d88773`. Esta tarefa sai da
  `main` (`2d88773`), em branch separada: `test/source-list`.

## Estado atual

- **Feito:** `tests/source-list.test.tsx` com 6 testes (commit `0ed7dce`); `typecheck`, `lint` e
  `npm test` verdes (33 arquivos, 496 testes) em 05/12/2026.
- **Pela metade:** nada.
- **Falta:** o Gabriel juntar a branch na `main`; depois, o backlog 11 (`docs/pendentes.md`).

### Fatos conferidos (não precisa explorar)

- `src/components/ui/source-list.tsx` é componente de servidor: devolve `null` com a lista vazia e,
  com fontes, desenha um `<ul>` com um `<li>` por fonte, ícone `BookOpen` com `aria-hidden` e um
  `next/link` para `s.href`.
- O rótulo e o endereço não nascem no componente: vêm de `toSourceRefs`
  (`src/lib/domain/provenance.ts`) — `Moore, 9ª ed., cap. 3 — Plexo braquial · Quadro 3.8 · PDF p.
291` e `/livros/<id>/ler?pagina=N`. Por isso as fixtures usam `toSourceRefs`, não string solta.
- `sourceLabel` cita `printedPage` quando o livro tem numeração impressa (o Lippert) e `sourceHref`
  continua apontando para a página do **PDF**: é essa diferença que o segundo teste guarda.
- `sourceHref` codifica o id com `encodeURIComponent`; o jsdom mantém `%20` no `href`, então dá
  para afirmar o endereço exato.
- `next/link` funciona no jsdom sem mock: `tests/components.test.tsx` já afirma `getByRole("link")`
  com `toHaveAttribute("href", …)`.
- O componente tem 8 pontos de uso em 6 arquivos: `src/app/anatomia/nervo/[id]/page.tsx` (2),
  `nerve-card.tsx`, `exam-result.tsx`, `quick-runner.tsx`, `entity-drawer.tsx` e `summary-view.tsx`
  (2).
- A suíte foi de 32 para 33 arquivos e de 490 para 496 testes; o arquivo novo roda em ~220 ms.
- `tests/histology.test.ts` (o teste do contorno e da seta) às vezes estoura o `testTimeout` de
  5 s quando a suíte inteira roda em paralelo: já falhou uma vez por timeout e passou isolado em
  1,5 s e na rodada seguinte completa. Não é regressão — se voltar, a correção é subir o timeout
  desse teste, não mexer no dado.

## Próximos passos

1. **Juntar a branch** `test/source-list` na `main` — só o Gabriel junta (cada push na `main`
   publica na Vercel).
2. **Backlog 11:** `docs/pendentes.md` com cada registro `reviewStatus: "pendente"` (arquivo, id,
   motivo e fonte). São 39 ocorrências de `pendente` em 18 arquivos de `src/lib/data`, mas nem
   todas são `reviewStatus` — algumas são `review` de tópico e outras, texto corrido: classificar
   antes de escrever a lista.
3. **Decidir a linha 424 do `README.md`** ("Próximas etapas: nervos, tendões e ligamentos, que pedem
   um modelo com essas estruturas (Z-Anatomy)"): está desatualizada nas duas pontas — os nervos já
   existem no atlas e o modelo já é o Z-Anatomy (a linha 400 diz isso). Sugestão: citar só tendões
   e ligamentos.
4. **Marcar 9 e 10 como feitos** em `docs/PLANO-DE-ACAO.md`; o próprio arquivo proíbe sem combinar
   com o Gabriel.

## Critérios de aceite

- [x] Existe teste para o `SourceList` com livro, capítulo, seção, página citada e link do leitor
- [x] A lista vazia não renderiza nada
- [x] `npm run typecheck`, `npm run lint` e `npm test` passam (33 arquivos, 496 testes)
- [x] `prettier --check` passa em `tests/source-list.test.tsx` e neste arquivo
- [x] Nenhum arquivo de código do app, dado, `scripts/` ou `.env*` foi tocado
- [ ] Branch `test/source-list` juntada na `main` pelo Gabriel

## Armadilhas e pontos de atenção

- Este é teste de componente de um trecho que não muda tela nem rota: **não** pede e2e.
- Não "consertar" o `source-list.tsx` a partir do teste: se um caso falhar por causa do componente,
  escalar. O rótulo é a proveniência que o aluno lê para conferir o conteúdo.
- Os testes 1 e 2 fixam o formato da citação (`Moore, 9ª ed., cap. 3 — … · PDF p. 291`). Se esse
  formato mudar em `provenance.ts`, eles mudam junto — é de propósito.
- Nunca leia `.env*` (só o `.env.example`), `storage/`, PDFs ou os GLB.
- Node 24 portátil e `npm.cmd`: o Node 26 quebra o `localStorage` do jsdom nos testes.

## Gatilhos de escalada desta tarefa

- `npm run typecheck`, `npm run lint` ou `npm test` falhar por algo que não seja o teste novo.
- Precisar alterar `src/components/ui/source-list.tsx` ou algo em `src/lib/domain/`.
- A tarefa pedir mudança fora de `tests/` e deste registro.

## Registro de andamento

| Data       | Quem     | O que foi feito                                                                                                                                                                                                                                                                                                                                                                        | Próximo passo                                                                                         |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 05/12/2026 | Claude   | Fechou a histologia (26 lâminas; commit `c1298c0`); criou CLAUDE.md, .clinerules, .clineignore e os docs do plano                                                                                                                                                                                                                                                                      | DeepSeek: passos 1 a 5 desta tarefa                                                                   |
| 05/12/2026 | DeepSeek | Passo 1: typecheck, lint e test passam (32 arquivos, 490 testes). Passos 2 a 4: README em dia — histologia (dados, licenças das 26 lâminas, segmentação, modos Estudo/Prova/Nomear), revisão (selo "Revisar" saiu do app) e crédito do Z-Anatomy; `prettier --check README.md` passa                                                                                                   | Gabriel: revisar o diff e juntar na `main`                                                            |
| 05/12/2026 | DeepSeek | Backlog 9 e 10: script `check` no `package.json`; `.gitignore` com `.env.*` + `!.env.example` e `storage/*` com a pasta `storage/livros/` reaberta; `npm run check` citado no `CLAUDE.md`, no `.clinerules` e no `README.md`; typecheck, lint e 490 testes passando                                                                                                                    | Gabriel: revisar e juntar as duas branches                                                            |
| 05/12/2026 | Claude   | Juntou as duas branches na `main` local, com o aval do Gabriel: fast-forward de `3900b20` e rebase do `chore/check-e-gitignore` por cima, em `b0eab73` (histórico linear). `npm run check` na `main` juntada: exit 0, 32 arquivos e 490 testes; `.gitignore` conferido com `git check-ignore` (`.env.production` ignorado, `.env.example` versionável, `storage/` fora menos o README) | Gabriel: `git push origin main` (publica na Vercel) e escolher a próxima tarefa                       |
| 05/12/2026 | Claude   | Versionou `.clineignore`, `docs/PLANO-DE-ACAO.md` e este arquivo (`1274c55`), corrigiu as células que ainda diziam "falta o push" e publicou a `main` (`git push origin main`, `c1298c0..1274c55`); `npm run check` verde antes do commit                                                                                                                                              | Gabriel: escolher a próxima tarefa (backlog 11 ou 12) e decidir a linha "Próximas etapas" do atlas 3D |
| 05/12/2026 | DeepSeek | Backlog 12: `tests/source-list.test.tsx` com 6 testes (rótulo do Moore com a página do PDF, página impressa do Lippert sem perder o link, ficha do livro sem página, id codificado, lista vazia, várias fontes com classe extra). Antes disso conferi que os itens 9 e 10 já estavam na `main` (`b0eab73`) e não havia branch pendente; typecheck, lint e 496 testes passando          | Gabriel: revisar e juntar `test/source-list` na `main`; depois o backlog 11                           |
