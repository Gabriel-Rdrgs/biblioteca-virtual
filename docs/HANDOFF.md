# Handoff — transição de chat (08/12/2026)

Resumo para o chat novo do Claude Code continuar de onde o anterior parou. Regras em `CLAUDE.md`;
produto em `docs/PLANEJAMENTO.md`; processo em `docs/PLANO-DE-ACAO.md`; agora em `docs/TAREFA-ATUAL.md`.

## 1. Estado em 10 linhas

1. Branch `main`, último commit `e0df089`; **3 commits à frente do `origin/main`** (falta o push do Gabriel).
2. Árvore limpa antes da transição; os docs desta transição estão sem commit, para revisão.
3. Node 24.22.3: typecheck ✅, lint ✅, **582 testes** em 39 arquivos ✅ (08/12).
4. App no ar na Vercel; PDFs, figuras e blocos de lâmina no R2.
5. Histologia fechada: 26 lâminas com estruturas que acendem, modos Estudo/Prova/Nomear, aulas, cartões, questões.
6. Banco com 366 questões; anatomia 3D (Z-Anatomy) com nervos; jornada por prova; Praticar com lançador.
7. Os 99 registros pendentes de revisão foram fechados (decisão do Gabriel, 05–06/12).
8. Backlog miúdo do `PLANO-DE-ACAO.md` (itens 1–12) feito pelo Cline; o 13 depende do padrão A1 do Claude.
9. Quebrado: nada conhecido. Aberto: o comentário do `masetter` em `src/lib/domain/typed-answer.ts`.
10. 14 branches locais já juntadas na `main`, que podem ser apagadas.

## 2. Decisões tomadas (e por quê)

| Decisão                                                                                                                                                                                                                       | Motivo                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Histologia em JSON no repositório (`laminas/`, `contornos/`, `medidas.json`); R2 só para imagens                                                                                                                              | O repositório é a fonte da verdade; versionado e testável; sem banco para isso |
| Contornos **gerados** por segmentação (`scripts/histologia/segmentar`), nunca desenhados                                                                                                                                      | O Gabriel não desenha; o método fica auditável e refazível                     |
| Onde a cor falha, pontos marcados **de olho** e o contorno cresce deles (canais de Havers, Purkinje, luzes do pulmão)                                                                                                         | Precisão melhor que a cor sozinha; os pontos ficam documentados em cada script |
| Nenhuma licença NC/ND; só CC BY, CC BY-SA, CC0/PD                                                                                                                                                                             | O app pode virar comercial; por isso as lâminas de Michigan foram rejeitadas   |
| Fontes de imagem: GTEx → TCGA/IDC → Commons (último recurso, com tabela antes de baixar)                                                                                                                                      | Qualidade e zoom; licença clara                                                |
| Fotos sem escala com `mpp = 0`: sem objetivas e sem barra de escala                                                                                                                                                           | Não inventar uma escala que não se conhece                                     |
| Ampliação a partir do `mpp` de cada lâmina; objetiva de 100× nas de ~0,25 µm/px                                                                                                                                               | Esfregaço e TCGA têm o dobro da resolução do GTEx                              |
| Gartner como referência principal, palavras próprias, página em cada fato                                                                                                                                                     | Regra de proveniência; nada de copiar trechos                                  |
| Selos "Revisar" fora do app; dúvidas vão para o chat                                                                                                                                                                          | O Gabriel é monitor de MAC I e corrige direto                                  |
| Temas da prova prática "compacto" e "denso" abrem as lâminas novas (`HISTOLOGY_SLIDES`)                                                                                                                                       | Evita dois tópicos do mesmo assunto                                            |
| Trabalho diário no DeepSeek (Cline); Claude para o complexo, o arriscado e a revisão                                                                                                                                          | Economia do limite do Claude                                                   |
| Conventional Commits em português; branch por tarefa; push na `main` só do Gabriel                                                                                                                                            | A `main` publica na Vercel                                                     |
| **Rejeitados:** Supabase para a histologia; Cellpose/SAM (não instala: numpy < 2.1, sem compilador); lâminas de Michigan (NC); foto de medula pela ocular (vinheta, cor desigual); telas novas quando painel ou passo resolve | —                                                                              |

## 3. Armadilhas conhecidas

- **PowerShell bloqueia `npm.ps1`** (política de execução): use `npm.cmd` e `npx.cmd`.
- **Node 24 obrigatório nos testes.** O Node 26 do `PATH` quebra o `localStorage` do jsdom. No PowerShell:
  `$env:Path = "C:\Users\Livraria IPP\tools\node-v24.22.3-win-x64;" + $env:Path` antes de `npm.cmd ...`.
  No Bash: `export PATH="/c/Users/Livraria IPP/tools/node-v24.22.3-win-x64:$PATH"`.
- **O Cline às vezes não captura a saída do terminal.** Redirecione para um arquivo fora do repo e leia a
  cauda: `npm.cmd run check *> "$env:TEMP\check.log"; Get-Content "$env:TEMP\check.log" -Tail 30`.
- **`next build` leva ~20 min** nesta máquina. Antes de buildar, pare só os `node` do seu próprio
  `next dev` (pelo PID e linha de comando); matar todos os `node` é bloqueado.
- **E2E em `next dev` dá timeout com vários workers** (compilação na primeira visita). Para conferir:
  `npx playwright test e2e/<arquivo>.spec.ts --workers=1`, ou contra o build de produção.
- **E2E com R2:** suba o servidor com `ATLAS_SENHA_TURMA` e as quatro `R2_*` **vazias**; com R2 os
  arquivos viram 302 e os testes de livro/resumo falham.
- **Python no Windows:** `PYTHONIOENCODING=utf-8` para acentos; `PYTHONPATH` separa com `;`; heredoc com
  acentos estraga o texto (escreva o script num arquivo); grave com `newline="\n"`.
- **Commons responde 429** com pedidos seguidos: `scripts/histologia/estaticas.py` já espera e repete.
- O `tailwind-merge` v3 resolve por grupo (`tests/utils.test.ts` documenta) — não troque `cn()`.

## 4. Pendências que dependem do Gabriel

- `git push origin main` (3 commits) e commit dos docs desta transição.
- **8 livros** ainda sem confirmação da coordenação (comentário datado em `books.ts`) e duas URLs oficiais.
- **Frente A (resumos):** aprovar o mapa de assuntos por matéria que o Claude vai propor.
- **Questões das matérias sem banco** (HA I, IESCG I, HM I, AES 1, AES 3): dizer de qual material tirar.
- **Ferramentas novas** (Parasitologia, Embriologia, HA · ausculta): escolher entre as opções que o Claude apresentar.
- **Caminho comercial:** o Netter e os PDFs de livros só valem como material interno da turma.
- **Credenciais do Supabase**, quando chegar a etapa de contas (ainda não).

## 5. Tarefas prontas para o DeepSeek (uma por vez, nesta ordem)

Prefixo dos comandos no PowerShell: `$env:Path = "C:\Users\Livraria IPP\tools\node-v24.22.3-win-x64;" + $env:Path;`

**B1 — Testes de `surnameOf` e `formatAuthors`.** Objetivo: cobrir as duas funções de `src/lib/utils.ts`.
Ler: `src/lib/utils.ts`, `tests/utils.test.ts`. Pode alterar: `tests/utils.test.ts` (ou criar
`tests/authors.test.ts`). Proibido: qualquer arquivo de `src/`. Passos: 1) branch `test/autores`; 2) ler as
funções; 3) testar `et al.` que some, `max = 2`, "e mais N", lista vazia → "Autoria não informada",
sobrenome composto; 4) `npm.cmd run check`. Aceite: check verde, `src/` intacto. Limite: 1 arquivo. Escalar
se um teste discordar do comentário da função (registre o que o código faz, não mude `src/`). Resposta:
resumo, arquivos, resultado do check.

**B2 — Testes de `practice-storage.ts` e `anatomy-progress.ts`.** Objetivo: cobrir os dois módulos de
`src/lib` que guardam progresso no aparelho. Ler: os dois módulos e `tests/topic-progress.test.ts` (modelo).
Pode alterar: criar `tests/practice-storage.test.ts` e `tests/anatomy-progress.test.ts`. Proibido: `src/`.
Passos: branch `test/progresso-aparelho`; ida e volta, json corrompido, aparelho sem `localStorage`;
`npm.cmd run check`. Aceite: check verde. Limite: 2 arquivos. Escalar: comportamento que pareça bug.

**B3 — CI no GitHub Actions.** Objetivo: rodar `npm run check` em cada push e PR. Pode criar:
`.github/workflows/check.yml` (Node 24, `npm ci`, `npm run check`). Proibido: segredos e variáveis de
ambiente no workflow; nada de deploy. Aceite: YAML válido; `npm run check` verde local. Limite: 1 arquivo.
Escalar: se o CI exigir alguma variável `ATLAS_*` ou `R2_*`.

**B4 — Status do planejamento.** Objetivo: marcar em `docs/PLANEJAMENTO.md` o que já foi feito (4.7 #1
pendentes ✅; 4.8 #2 testes ✅ parcial → atualizar com os testes novos) e acrescentar o CI (4.8 #6) quando
B3 entrar. Pode alterar: só `docs/PLANEJAMENTO.md`. Aceite: `npx.cmd prettier --check docs/PLANEJAMENTO.md`.

Gatilhos de escalada em todas: 2 falhas na mesma correção; qualquer contato com autenticação, cookies,
segredos, RLS, dados de alunos, `storage/`, PDFs ou `.env*`.

## 6. Tarefas que ficam com o Claude

- Decidir o `masetter` (recomendação: corrigir o comentário; não afrouxar a nota).
- **A1 — padrão da fronteira de dados** (decidido em 08/12): vem **depois** do P1
  (`docs/ARQUITETURA-CONTEUDO.md`, que define os tipos de módulo, aula, OA e resumo) e é feita no
  módulo de conteúdo novo (a saída do P2), não na histologia: o conteúdo gerado já nasce lido por
  `src/lib/repository` e serve de padrão. Os ~31 imports antigos o DeepSeek migra depois da sprint.
- **Frente A** (substituída em 08/12): o mapa por assunto e a duplicidade aula × assunto viram o
  mapa de módulos e OAs da linha de produção (`docs/produto/07`); ligações e resumos na jornada
  entram no P1. Os 36 PDFs antigos ficam como material interno, congelados (têm figuras de livro).
- Revisão espaçada unificada e lições + tópicos como uma coisa só (`PLANEJAMENTO.md` 4.1 #6–7).
- Histologia: diferencial lado a lado; ligações com anatomia; contornos sob demanda; condrócitos; osso esponjoso.
- Opções de Parasitologia, Embriologia e HA · ausculta.
- Depois: Supabase, contas, RLS, `auth.ts`, rotas `/api/**`, URLs assinadas.

## 7. O que os docs de regras ainda não tinham

**Aplicado agora (pequeno):** `CLAUDE.md` ganhou os comandos do Windows (`npm.cmd`, Node 24 no `PATH`,
saída para arquivo), os prefixos de branch usados de fato (`test/`, `docs/`, `chore/`) e o papel do Claude
de revisar o diff do DeepSeek; `PLANO-DE-ACAO.md` ganhou o modelo de brief e a nota de que o backlog 1–12
está feito.

**Resolvido em 08/12 (aprovado pelo Gabriel):**

1. `.clinerules`: lê `CLAUDE.md`, `TAREFA-ATUAL.md` e `docs/produto/06`; o HANDOFF, o 00 e o
   `PLANO-DE-ACAO.md` só quando a tarefa pedir (economia de contexto). Ganhou os comandos do Windows.
2. Modelos do Cline (deepseek-flash; deepseek-v4-pro depois de 2 falhas) no `.clinerules` e no
   `PLANO-DE-ACAO.md`, seção g.
3. E2e: o Cline roda só o arquivo afetado, com `--workers=1`; a suíte completa é do Claude.
4. As 14 branches foram apagadas. Regra única: sem branch nova, commits na `main` local, push só do
   Gabriel. Escaladas vão para `docs/produto/escaladas.md`.
5. A guarda dos pares "quase" vira o defeito **D11** (gabarito ambíguo) da linha de produção
   (`docs/produto/07`): o validador do P2 vai usá-la, e só o Gabriel classifica o par.
