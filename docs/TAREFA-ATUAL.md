# Tarefa atual

## Título e objetivo

**Script `check` e as lacunas do `.gitignore`.** Ao final: `npm run check` roda typecheck, lint e
testes numa ordem só, e o `.gitignore` cobre todo `.env*` (menos o `.env.example`) e todo o
`storage/` (menos o `storage/livros/README.md`).

## Contexto

- **Backlog 9 e 10** de `docs/PLANO-DE-ACAO.md` (o 10 é a sugestão A4 do tech lead): itens
  pequenos, mecânicos, de configuração e de documentação — sem tocar em código do app.
- A tarefa anterior (README da histologia) está fechada no commit `3900b20`, na branch
  `docs/readme-histologia`, esperando o Gabriel revisar e juntar na `main`. Esta tarefa sai da
  `main` (`c1298c0`), em branch separada: `chore/check-e-gitignore`.

## Estado atual

- **Feito:** histologia, revisão e 3D documentados no README (commit `3900b20`); script `check` e
  `.gitignore` fechados (commit `b0eab73`); as duas branches juntadas na `main`, `.clineignore` e os
  docs do plano versionados (`1274c55`) e tudo publicado (`git push origin main`); `npm run check`
  verde na `main` juntada (490 testes em 05/12/2026).
- **Pela metade:** nada.
- **Falta:** escolher a próxima tarefa do backlog (11 ou 12).

### Fatos conferidos (não precisa explorar)

- `package.json` já tem `lint` (`eslint .`), `typecheck` (`tsc --noEmit`) e `test` (`vitest run`);
  faltava o agregador. O `npm run` encadeia com `&&` mesmo no PowerShell (o npm usa o `cmd`).
- `.gitignore` antigo: `.env`, `.env.local` e `.env*.local` — **`.env.production` não era
  ignorado** (conferido com `git check-ignore`). `.env.example` é versionado (`git ls-files` acha).
- `git ls-files storage` devolve só `storage/livros/README.md`. Por isso o bloco de `storage/`
  pôde virar `storage/*`, com a pasta reaberta antes do arquivo (`!storage/livros/`,
  `storage/livros/*`, `!storage/livros/README.md`): o Git não re-inclui arquivo cuja pasta-mãe
  está excluída.
- O `CLAUDE.md` (tabela de comandos, regra "antes de todo commit" e "Definição de pronto"), a
  regra 9 do `.clinerules` e o bloco "Scripts" do `README.md` citam o comando.
- `tests/histology.test.ts` (o teste do contorno e da seta) às vezes estoura o `testTimeout` de
  5 s quando a suíte inteira roda em paralelo: na `main` juntada ele falhou uma vez por timeout e
  passou isolado em 1,5 s e na segunda rodada completa. Não é regressão — se voltar a acontecer, a
  correção é subir o timeout desse teste, não mexer no dado.

## Próximos passos

Tarefa fechada e publicada em 05/12/2026.

1. **Juntar as duas branches** — feito com o Gabriel autorizando: `main` saiu de `c1298c0` para
   `b0eab73`, histórico linear (`3900b20`, o README da histologia, e depois `b0eab73`, o
   `chore(check)` rebasado por cima). `npm run check` na `main` juntada: exit 0, 32 arquivos e
   490 testes.
2. **Versionar o `.clineignore` e os docs do plano** — feito em `1274c55` (o `CLAUDE.md` cita os
   dois documentos, então eles passaram a ir junto).
3. **Publicar** — feito: `git push origin main` levou `c1298c0..1274c55` (a Vercel republica a
   partir daí).
4. Decidir o que sobrou: a linha "Próximas etapas" da seção do atlas 3D no `README.md` (fala em
   nervos, tendões e ligamentos como se o modelo ainda não fosse o Z-Anatomy — o crédito do
   Z-Anatomy está na mesma página) e marcar ou não os itens 9 e 10 como feitos em
   `docs/PLANO-DE-ACAO.md`.
5. Escolher a próxima tarefa do backlog para o DeepSeek: **11** (lista de pendentes em
   `docs/pendentes.md`) ou **12** (teste do `SourceList`).

## Critérios de aceite

- [x] `npm run check` existe no `package.json` e roda typecheck, lint e testes
- [x] `npm run check` passa (typecheck, lint e 490 testes)
- [x] `git check-ignore` mostra `.env.production` ignorado e `.env.example` não ignorado
- [x] `git ls-files storage` continua devolvendo só `storage/livros/README.md`
- [x] `prettier --check` passa em `package.json`, `README.md`, `CLAUDE.md` e `docs/TAREFA-ATUAL.md`
- [x] Nenhum arquivo de código do app, dado, `scripts/` ou `.env*` foi tocado

## Armadilhas e pontos de atenção

- `storage/*` sozinho **não** basta para versionar o README: sem reabrir a pasta, o Git exclui
  `storage/livros/` inteira e a negação do arquivo deixa de valer.
- `.env.*` não cobre o `.env` puro (sem sufixo): as duas linhas precisam ficar.
- Nunca leia `.env*` (só o `.env.example`), `storage/`, PDFs ou os GLB.
- Não marque o backlog 9 e 10 como feito em `docs/PLANO-DE-ACAO.md` sem combinar com o Gabriel.

## Gatilhos de escalada desta tarefa

- `npm run check` falhar por algo que não seja o script novo.
- Alguma negação do `.gitignore` deixar passar arquivo de `storage/` ou de `.env*`.
- A tarefa pedir mudança fora de `package.json`, `.gitignore`, `README.md`, `CLAUDE.md`,
  `.clinerules` e este registro.

## Registro de andamento

| Data       | Quem     | O que foi feito                                                                                                                                                                                                                                                                                                                                                                        | Próximo passo                                                                                         |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 05/12/2026 | Claude   | Fechou a histologia (26 lâminas; commit `c1298c0`); criou CLAUDE.md, .clinerules, .clineignore e os docs do plano                                                                                                                                                                                                                                                                      | DeepSeek: passos 1 a 5 desta tarefa                                                                   |
| 05/12/2026 | DeepSeek | Passo 1: typecheck, lint e test passam (32 arquivos, 490 testes). Passos 2 a 4: README em dia — histologia (dados, licenças das 26 lâminas, segmentação, modos Estudo/Prova/Nomear), revisão (selo "Revisar" saiu do app) e crédito do Z-Anatomy; `prettier --check README.md` passa                                                                                                   | Gabriel: revisar o diff e juntar na `main`                                                            |
| 05/12/2026 | DeepSeek | Backlog 9 e 10: script `check` no `package.json`; `.gitignore` com `.env.*` + `!.env.example` e `storage/*` com a pasta `storage/livros/` reaberta; `npm run check` citado no `CLAUDE.md`, no `.clinerules` e no `README.md`; typecheck, lint e 490 testes passando                                                                                                                    | Gabriel: revisar e juntar as duas branches                                                            |
| 05/12/2026 | Claude   | Juntou as duas branches na `main` local, com o aval do Gabriel: fast-forward de `3900b20` e rebase do `chore/check-e-gitignore` por cima, em `b0eab73` (histórico linear). `npm run check` na `main` juntada: exit 0, 32 arquivos e 490 testes; `.gitignore` conferido com `git check-ignore` (`.env.production` ignorado, `.env.example` versionável, `storage/` fora menos o README) | Gabriel: `git push origin main` (publica na Vercel) e escolher a próxima tarefa                       |
| 05/12/2026 | Claude   | Versionou `.clineignore`, `docs/PLANO-DE-ACAO.md` e este arquivo (`1274c55`), corrigiu as células que ainda diziam "falta o push" e publicou a `main` (`git push origin main`, `c1298c0..1274c55`); `npm run check` verde antes do commit                                                                                                                                              | Gabriel: escolher a próxima tarefa (backlog 11 ou 12) e decidir a linha "Próximas etapas" do atlas 3D |
