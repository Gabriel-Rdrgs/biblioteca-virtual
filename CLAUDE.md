# Atlas — regras do projeto (humanos e agentes)

Fonte única de regras. O Cline lê também `.clinerules`. O planejamento do produto (visão, features,
melhorias, UI/UX, prioridades) está em `docs/PLANEJAMENTO.md`; o processo e as etapas técnicas, em
`docs/PLANO-DE-ACAO.md`; a tarefa em andamento, em `docs/TAREFA-ATUAL.md`; o resumo da última
transição de chat, em `docs/HANDOFF.md`. O plano do **produto** e da sprint está em `docs/produto/`
e prevalece sobre o `PLANEJAMENTO.md` no que trata de conteúdo, módulos e linha de produção.

## O projeto

- Biblioteca e plataforma de estudo da Turma XVI de Medicina do UNIEURO (1º período, 2026.2), que
  está virando produto comercial: venda para o **aluno**, com a **turma** como porta de entrada.
- Catálogo da bibliografia dos planos de ensino, com proveniência por seção e página.
- Estudo: tópicos com trilha, flashcards (Leitner), banco de questões e simulados, prova prática,
  atlas de anatomia 3D, microscópio virtual de histologia, modo foco e agenda de provas.
- Fechado para a turma por senha compartilhada; sem conta individual na v1.
- Dono: Gabriel (dev júnior, estudante de Medicina). Publicado na Vercel; PDFs e figuras no R2.

## Produto e sprint (dezembro/2026 a fevereiro/2027)

- O plano do produto está em `docs/produto/` (00 plano mestre; 06 adendo vigente; 07 linha de
  produção; 08 protocolo entre agentes; 10 ficha do módulo piloto). Em caso de conflito, o 06
  prevalece sobre o 00 a 05.
- Conteúdo vendável só com licença limpa. Nenhuma figura de livro. Resumos são paráfrase própria com
  fonte (livro e página) em cada seção. PDFs de livros e Netter são só material interno.
- Divisão: Gemini rascunha; ferramenta valida; Cline corrige formato e repete padrões; humano revisa
  conteúdo; Claude faz arquitetura, segurança, algoritmos e auditoria (1 item a cada ~10).
- Somente o Gabriel (e o revisor científico) define `reviewStatus: "ok"`.
- Aulas de ~50 min (dois blocos de ~22 min com pausa de 5 min) e aulas de aprofundamento de 30 min
  (um bloco, sem pausa).
- Os 36 resumos antigos em PDF da turma ficam como material interno, congelados: o conteúdo novo
  nasce pela linha de produção (documento 07), organizado por módulo e OA.

## Stack (do package.json)

Next.js `^15.1.7` (App Router) · React `^19` · TypeScript `^5.7` (strict, `noUncheckedIndexedAccess`)
· Tailwind CSS `^4` · Zod `^3.24` · Vitest `^3` + Testing Library + jsdom · Playwright `^1.50`
· ESLint `^9` (next/core-web-vitals + next/typescript) · Prettier `^3` (printWidth 100, aspas duplas)
· OpenSeadragon `5.0.1` (histologia) · three `^0.170` (anatomia 3D) · pdfjs-dist `^4` · AWS SDK S3 (R2).
Scripts de dados em Python 3 (`scripts/histologia`, `scripts/anatomia`, `scripts/netter`).

## Comandos

| Para quê                      | Comando                                                                           |
| ----------------------------- | --------------------------------------------------------------------------------- |
| Desenvolver                   | `npm run dev` (http://localhost:3000)                                             |
| Tipos                         | `npm run typecheck`                                                               |
| Lint                          | `npm run lint`                                                                    |
| Verificação (antes do commit) | `npm run check` (typecheck + lint + test)                                         |
| Testes unitários/componentes  | `npm test` (Vitest, pasta `tests/`)                                               |
| Formatar / conferir formato   | `npm run format` / `npm run format:check`                                         |
| Build de produção             | `npm run build` (lento nesta máquina: ~20 min)                                    |
| End-to-end                    | `npm run e2e` (sobe `build && start` sozinho; reaproveita servidor na porta 3000) |

- Antes de **todo** commit: `npm run check`, que roda `npm run typecheck` → `npm run lint` →
  `npm test`, nesta ordem.
- Antes de commit que muda **tela ou rota**: também o e2e do arquivo afetado
  (`npx playwright test e2e/<arquivo>.spec.ts`).
- Node: nesta máquina, use o Node 24 portátil (o Node 26 quebra o `localStorage` do jsdom nos
  testes) (a confirmar em outras máquinas). No PowerShell, antes dos comandos:
  `$env:Path = "C:\Users\Livraria IPP\tools\node-v24.22.3-win-x64;" + $env:Path`.
- PowerShell: a política de execução bloqueia `npm.ps1` — use `npm.cmd` e `npx.cmd`. Se a saída não
  aparecer (acontece no Cline), redirecione: `npm.cmd run check *> "$env:TEMP\check.log"` e leia a
  cauda com `Get-Content "$env:TEMP\check.log" -Tail 30`.
- O e2e precisa do navegador: `npx playwright install chromium` uma vez.

## Arquitetura e regras invioláveis

1. **Fronteira de dados:** páginas e componentes leem dados por `src/lib/repository`. Código novo
   **nunca** importa `@/lib/data/...` direto. Hoje ~31 arquivos em `src/app` e `src/components`
   ainda importam direto: é dívida conhecida, não modelo a copiar.
2. **Um livro, um registro:** cada título existe uma vez em `src/lib/data/books.ts` e se liga às
   disciplinas por `src/lib/data/book-disciplines.ts`.
3. **Dados do aluno no aparelho:** progresso, tentativas, diário, metas ficam no `localStorage`
   (módulos `src/lib/*-storage.ts`, `study-log.ts`, `home-storage.ts`). Sem conta na v1.
4. **Proveniência sempre:** registros têm `provenance` (fonte, seção, página). Dúvida vira
   `reviewStatus: "pendente"` com o motivo — nunca correção silenciosa. Conteúdo clínico novo só
   com fonte (livro e página); nada inventado. Textos com palavras próprias, sem copiar trechos.
5. **Sem selo "Revisar" para o aluno:** o selo de não revisado saiu do app (commit `481aa8e`); o
   aviso de pendente aparece só para o administrador. Não recoloque selos na interface.
6. **Créditos de licença não saem:** modelo 3D Z-Anatomy (CC BY-SA 4.0, sobre a BodyParts3D);
   lâminas GTEx e Cancer Moonshot Biobank (CC BY 4.0), TCGA (CC BY 3.0), fotos do Wikimedia
   Commons (CC BY 4.0, CC BY-SA 3.0/4.0, CC0 — o crédito de cada uma fica em
   `laminas/<lâmina>.json`, campo `source`); sons em domínio público/CC0. O app pode virar
   comercial: **nenhuma** imagem ou dado com licença NC ou ND.
7. **Brasão da Turma XVI:** sempre inteiro (`src/components/ui/brasao.tsx`, vetor em
   `public/brasao/`) — nunca recortado, recolorido ou redesenhado.
8. **Arquivos fora do Git:** PDFs, figuras e blocos de lâmina ficam em `storage/` (local) e no R2
   (produção), servidos por rotas `src/app/api/...` atrás da senha. Conteúdo do Netter e dos
   livros só atrás da senha.
9. **TypeScript strict, sem `any`.** Validação com Zod nas bordas (entrada de API, manifesto,
   JSON externo). Tipos de domínio em `src/lib/domain/*-types.ts` e `types.ts`.
10. **Histologia:** os dados de cada lâmina são JSON versionados em
    `src/lib/data/histologia/{laminas,contornos}/<lâmina>.json` + `medidas.json`. Os contornos são
    **gerados** por `scripts/histologia/segmentar/*.py` — nunca edite contornos à mão.

## Convenções de código

- **Pastas:** rotas em `src/app/<rota>/page.tsx` (nomes de rota em português);
  componentes em `src/components/<área>/<nome-em-kebab>.tsx`; lógica pura em
  `src/lib/domain/*.ts`; seeds em `src/lib/data/`; testes em `tests/*.test.ts(x)`; e2e em
  `e2e/*.spec.ts`.
- **Nomes:** arquivos em kebab-case; componentes em PascalCase; funções e variáveis em camelCase
  (em inglês no código, textos de interface em português do Brasil).
- **Componentes:** funções com props tipadas; `"use client"` só quando precisa de estado ou
  navegador; Server Components por padrão.
- **Imports:** alias `@/` para `src/`; `import { type X }` para tipos (regra do ESLint).
- **Estilo:** Tailwind com os **tokens** de `src/app/globals.css` (`bg-surface`, `text-ink`,
  `text-ink-muted`, `border-line`, `gold`, `night`…), claro e escuro. Não crie cores soltas
  (`#hex`) nos componentes. Junte classes com `cn()` de `src/lib/utils.ts`.
- **Comentários e documentação:** em português, explicando o porquê.
- **Testes:** função pura nova em `src/lib/domain` ganha teste em `tests/`. Componente com
  lógica ganha teste com Testing Library (`tests/components.test.tsx` é o exemplo).

## Segurança

- Segredos nunca no repositório. **Nunca** leia, exiba ou copie `.env`, `.env.local` ou qualquer
  `.env.*` (só `.env.example`, que tem os nomes das variáveis).
- Variáveis: `ATLAS_SENHA_TURMA`, `ATLAS_SENHA_ADMIN`, `ATLAS_COOKIE_SECRET`, `R2_ACCOUNT_ID`,
  `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`.
- Nunca envie PDFs, `storage/`, páginas de livro ou figuras do Netter a ferramentas ou serviços
  externos (incluindo modelos de IA na nuvem).
- Nunca grave a senha da turma em arquivo, teste ou log.
- `src/lib/auth.ts` (cookie HMAC), `src/lib/audience.ts` (lê o cookie de admin),
  `src/middleware.ts` e `src/app/api/**` são área de risco: só o Claude altera.

## Definição de pronto

- `npm run check` passando (`npm run typecheck`, `npm run lint` e `npm test`).
- E2E do que mudou passando, quando a mudança é de tela ou rota.
- Commit pequeno, com mensagem em Conventional Commits e descrição em português:
  `feat(flashcards): mostra a caixa do cartão no verso`, `fix(agenda): …`, `test(domain): …`,
  `docs: …`. (O histórico antigo usa frases simples; o padrão novo vale daqui em diante.)
- `docs/TAREFA-ATUAL.md` atualizado (registro de andamento).
- **Sem branch nova:** commits pequenos direto na `main` local, só quando o Gabriel pedir. A `main`
  publica na Vercel a cada push, e o push é **só do Gabriel**: é ele que protege a produção, por isso
  branch não é necessária. Nada de force push.

## Manutenção dos documentos

**Manutenção do `TAREFA-ATUAL.md` e do histórico:**

- `docs/TAREFA-ATUAL.md` é curto e descreve só a tarefa atual. Meta: no máximo ~120 linhas.
- O registro de andamento tem no máximo 5 linhas, cada uma com no máximo 2 frases (~300 caracteres):
  o que mudou, o resultado do `npm run check` e o próximo passo.
- Detalhe longo (testes, fatos conferidos, divergências) vai para `docs/historico-andamento.md`, no fim,
  em ordem cronológica, com data e quem fez.
- Ao fechar uma etapa: (1) linha curta no `TAREFA-ATUAL.md`; (2) linha completa no histórico; (3) se o
  registro passar de 5 linhas, mova as mais antigas para o histórico.
- Não leia `docs/historico-andamento.md` no início da sessão — só quando o Gabriel pedir.
- Ao terminar uma tarefa: marque os critérios cumpridos e sugira o próximo passo em uma linha; não
  reescreva o documento inteiro.

## Quem faz o quê

| DeepSeek (Cline)                                                             | Claude Code                                                                              |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Ajustes de UI e Tailwind com os tokens                                       | Arquitetura e mudanças na fronteira `src/lib/repository`                                 |
| Testes unitários e de componentes                                            | `src/lib/auth.ts`, `middleware.ts`, rotas `src/app/api/**`, R2 e links assinados         |
| Cadastro em seeds seguindo o formato existente (com fonte dada pelo Gabriel) | Supabase (dados, Auth, RLS)                                                              |
| Correção de lint e typecheck                                                 | Algoritmos: `flashcard-review`, `study-plan`, `readiness`, `session-plan`, `topic-trail` |
| Refatorações pequenas (≤ 8 arquivos)                                         | Pipelines Python de histologia e anatomia; conteúdo tirado de livros/PDFs                |
| Documentação                                                                 | Bugs não resolvidos em 2 tentativas; briefs das tarefas e revisão do diff do DeepSeek    |

## Quando parar e escalar

Pare e escreva o pacote de escalada em `docs/produto/escaladas.md` (formato no documento 08,
seção 4.2) quando:

- falhou duas vezes na mesma correção;
- a tarefa toca autenticação, senhas, cookies, segredos, URLs assinadas, RLS ou dados de alunos;
- mudaria a fronteira `src/lib/repository` ou criaria um módulo novo nela;
- exigiria alterar mais de ~8 arquivos;
- os testes passam, mas o comportamento parece errado;
- precisaria ler PDF, `storage/` ou `.env*`;
- a tarefa pede conteúdo médico novo sem fonte indicada.
