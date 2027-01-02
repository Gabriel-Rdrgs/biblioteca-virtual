# AGENTS.md — Guia Único de Operação para Agentes e Humanos (Atlas)

> Consolida e atualiza `CLAUDE.md`, `.clinerules` e as regras de `docs/produto/` para a fase de evolução comercial SaaS do **Atlas — Biblioteca Médica** com execução paralela de agentes.
> Documentos estratégicos: [Resumo Executivo](docs/melhoria/00-resumo-executivo.md) · [Plano Mestre](docs/melhoria/08-PLANO-MESTRE.md) · [Arquitetura Alvo](docs/melhoria/07-arquitetura-alvo.md) · [Métricas e DoD](docs/melhoria/09-metricas-e-definicao-de-pronto.md).

---

## 1. Visão Rápida do Projeto e Stack

- **Produto:** Plataforma SaaS de estudo ativo para estudantes de Medicina (Atlas 3D, Microscópio Virtual Deep Zoom, Embriologia 2D/3D, Tópicos/Resumos nativos, Flashcards SRS, Banco de Questões/Simulados, Prova Prática, Modo Foco e Agenda/Turmas).
- **Idioma da UI e comentários:** Português do Brasil (`pt-BR`). Código (identificadores/tipos): inglês.
- **Stack:** Next.js 15+ (App Router) · React 19 · TypeScript 5.7+ (`strict`, `noUncheckedIndexedAccess`) · Tailwind CSS 4 (tokens Córtex em `src/app/globals.css`) · Zod · Vitest + Testing Library + jsdom · Playwright · ESLint 9 · Prettier 3 · OpenSeadragon · Three.js · `pdfjs-dist` · AWS SDK S3 (Cloudflare R2) · Supabase (Fase 2+).

---

## 2. Comandos Essenciais

| Objetivo | Comando |
|---|---|
| Desenvolvimento | `npm run dev` (`http://localhost:3000`) |
| Verificação obrigatória pré-commit | `npm run check` (`typecheck` → `lint` → `test`) |
| Checagem de formatação | `npm run format:check` (corrigir: `npm run format`) |
| Build de produção | `npm run build` |
| Build em modo comercial limpo | `ATLAS_CONTENT_MODE=commercial npm run build` |
| E2E (arquivo específico) | `npx playwright test e2e/<arquivo>.spec.ts --workers=1` |
| E2E completo | `npm run e2e` |
| Auditoria de dependências | `npm audit --omit=dev` |
| Auditoria de nervos | `npm run audit:nervos` |

*(Nota Windows/PowerShell local: usar `npm.cmd`/`npx.cmd` e Node 22/24 — Node 26 quebra `localStorage` no jsdom.)*

---

## 3. Estrutura do Repositório

```text
src/
  app/              Rotas Next.js App Router (nomes em português; Server Components por padrão)
  app/api/          Route Handlers (validação Zod obrigatória na borda)
  components/       UI por área (kebab-case) + primitivos em components/ui/
  lib/domain/       Lógica pura e tipos de domínio (100% testável sem DOM/rede)
  lib/repository/   FRONTEIRA ÚNICA de leitura de dados + Content Licensing Gate
  lib/data/         Seeds estáticos e JSONs (NUNCA importar direto em app/ ou components/)
  lib/admin/        Regras administrativas e schemas Zod
  lib/*-storage.ts  Persistência cliente (em migração para Supabase + cache offline)
tests/              Testes unitários e de componentes (Vitest)
e2e/                Testes end-to-end (Playwright Desktop + Mobile)
scripts/            Pipelines Python/Node (histologia, anatomia, netter, pratica, embriologia, sons)
tools/              Ferramentas auxiliares (upload R2, renders 3D, extração)
docs/melhoria/      Auditorias, estratégia SaaS, Arquitetura Alvo e Plano Mestre (WPs)
docs/produto/       Linha de produção editorial (E0–E9, defeitos D1–D11, OAs)
```

---

## 4. Convenções de Código e Arquitetura

1. **Fronteira de dados (`src/lib/repository/`):** Páginas e componentes leem dados **exclusivamente** via `src/lib/repository/`. Proibido importar `@/lib/data/*` fora de `src/lib/repository/`, `src/lib/admin/` e `tests/`.
2. **Um livro, muitas disciplinas:** Preservar o modelo normalizado `books` + `book-disciplines`.
3. **Content Licensing Gate:** Todo conteúdo novo declara `licenseTier` (`proprio | licenciado | cc_by | cc_by_sa | restrito_turma`). Em `ATLAS_CONTENT_MODE=commercial`, nenhum ativo `restrito_turma` pode aparecer na UI ou em APIs.
4. **TypeScript estrito:** Zero `any`, zero `@ts-ignore` / `@ts-expect-error`. Use `import { type X }`. Valide toda entrada externa (API, JSON, `localStorage`, webhook) com **Zod**.
5. **Server Components por padrão:** Use `"use client"` apenas quando precisar de estado, eventos ou APIs do navegador. Use `next/dynamic` para componentes pesados (3D, microscópio, PDF, esquemas grandes).
6. **Design System Córtex (`src/app/globals.css`):** Use apenas tokens semânticos (`bg-surface`, `text-ink`, `text-ink-muted`, `text-accent`, `border-line`, `bg-night`, `text-gold` **apenas sobre fundo escuro**). Proibido criar cores `#hex` ou classes Tailwind fora dos tokens (`emerald-600`, `amber-400`) em componentes novos. Use os primitivos de `src/components/ui/` (`Button`, `Card`, `Dialog`, `Tabs`, `PageHeader`, `EmptyState`, `ErrorState`, `Skeleton`) e `cn()` de `src/lib/utils.ts`.
7. **Mobile-first & Acessibilidade (WCAG 2.2 AA):** Toda tela deve funcionar em `393×852` sem overflow horizontal e sem oclusão pela `MobileNav`, nos temas claro e escuro, com contraste ≥ 4,5:1, foco visível (`:focus-visible`) e respeito a `prefers-reduced-motion`.
8. **Proveniência e Rigor Médico:** Todo fato clínico novo precisa de `provenance` (fonte, livro/diretriz e página), escrito em palavras próprias (zero cópia, zero `"Figura X"`). **Apenas humanos autorizados** podem definir `reviewStatus: "ok"`. Nunca exibir selos `"Revisar"` ou `"pendente"` para o aluno (apenas admin).
9. **Histologia:** Contornos em `src/lib/data/histologia/contornos/*.json` são gerados por `scripts/histologia/segmentar/*.py` — **nunca edite contornos à mão**.

---

## 5. Regras de Git, Branches e Execução Paralela (WPs)

- **Execução por Pacote de Trabalho (WP):** Ao executar um WP de `docs/melhoria/08-PLANO-MESTRE.md`, crie uma branch dedicada `wp-XXX-slug` a partir da `main` atualizada.
- **Escopo de arquivos:** Modifique **estritamente** os arquivos listados em "Arquivos que PODE modificar" do WP e **nunca** toque nos arquivos listados em "NÃO pode tocar". Isso evita conflitos entre agentes paralelos.
- **Conventional Commits (descrição em português):**
  - `feat(escopo): descrição curta`
  - `fix(escopo): descrição curta`
  - `refactor(escopo): ...`, `perf(escopo): ...`, `test(escopo): ...`, `docs: ...`, `ci: ...`
- **Push e Produção:** Nunca faça `git push --force` nem merge direto na `main` sem CI verde e aprovação do dono do repositório (Gabriel).
- **Manutenção de estado:** Mantenha `docs/TAREFA-ATUAL.md` enxuto (≤ 120 linhas, registro de andamento ≤ 5 linhas); detalhes extensos vão para `docs/historico-andamento.md`.

---

## 6. NUNCA FAZER (Regras Invioláveis)

1. **NUNCA commite PDFs, arquivos de `storage/`, chaves ou `.env*`** (apenas `.env.example` é versionado). Nunca leia, imprima ou envie `.env.local` ou PDFs protegidos a serviços externos.
2. **NUNCA inclua imagens ou textos com licença NC, ND ou copyright de editoras** (Netter, Moore, Gartner, Tortora, fotos clínicas sem consentimento) no modo comercial ou em `public/`.
3. **NUNCA remova ou oculte créditos de licença** (Z-Anatomy CC BY-SA 4.0, BodyParts3D, GTEx/TCGA/CMB CC BY, Wikimedia Commons, sons DP/CC0).
4. **NUNCA quebre rotas antigas:** Todas as 55 URLs existentes devem continuar funcionando ou redirecionando (301/308).
5. **NUNCA altere o brasão da Turma XVI** (`public/brasao/`) com recorte ou recoloração quando ele for exibido no contexto da turma.
6. **NUNCA marque `reviewStatus: "ok"` por conta própria** nem invente dados clínicos sem fonte verificável.
7. **NUNCA altere `src/lib/auth.ts`, `src/middleware.ts`, `src/app/api/**`, `supabase/migrations/**` ou `src/lib/billing/**`** fora de um WP explicitamente autorizado para segurança/backend/billing.

---

## 7. Definição de Pronto (DoD)

Antes de considerar qualquer WP ou PR concluído:
- [ ] `npm run check` (`typecheck` + `lint` + `test`) passando 100%.
- [ ] `npm run format:check` e `npm run build` passando 100%.
- [ ] E2E das rotas modificadas passando (desktop + mobile) quando houver mudança de UI/rota.
- [ ] Todos os critérios `Given/When/Then` do WP verificados com evidência (testes/screenshots).
- [ ] Nenhuma regra da seção "NUNCA FAZER" violada.
- [ ] Se falhou 2 vezes na mesma correção ou encontrou conflito fora do escopo do WP: **pare e escale** registrando o bloqueio em `docs/produto/escaladas.md`.
