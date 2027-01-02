# 02.7 — Auditoria de Arquitetura e Código

> **Navegação:** [← Desempenho](./02-auditoria-06-desempenho.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: Dados & Backend →](./02-auditoria-08-dados-backend.md)

## 1. Pontos Fortes a Preservar (FATO)

- **TypeScript realmente estrito (`tsconfig.json:7-11`):** `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `noUnusedLocals: true`, `noUnusedParameters: true`. **0 ocorrências de `any`**, **0 `@ts-ignore`** e **0 `@ts-expect-error`** em todo `src/`.
- **Separação clara de lógica pura em `src/lib/domain/`:** 39 módulos de domínio puros e testáveis.
- **Suíte de testes sólida no domínio:** `npm run check` passa com **0 erros de tipo, 0 erros de lint, 58 arquivos e 1.164 testes verdes** (Vitest, 41 s).
- **Server Components por padrão:** **0 de 55** arquivos `page.tsx` usam `"use client"`.
- **Regra de ouro de catálogo preservada:** "Um livro, muitas disciplinas" (`books.ts` + `book-disciplines.ts`) e metadados de proveniência (`provenance.ts`).

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **ARCH-01** | **37 arquivos violam a fronteira `src/lib/repository`:** 25 arquivos em `src/app/` e 12 em `src/components/` importam `@/lib/data/*` diretamente (dívida cresceu de ~31 citados em `CLAUDE.md:70` para 37). Domínios inteiros (`anatomia`, `embriologia`, `histologia`, `pratica`, `grading`, `study-references`, `resumos/nativos`, `flashcards/units`) não têm repositório. `eslint.config.mjs` não tem `no-restricted-imports`. | **P0** | **M** | Pré-requisito absoluto para migração de dados (Supabase/Postgres) e camada de feature flag de licenças. |
| **ARCH-02** | **Ausência de camada de licenciamento / Content Licensing Gate:** Não há campo `licenseTier` (`proprio \| licenciado \| cc_by \| cc_by_sa \| restrito_turma`) nem filtro central no `repository` para desligar conteúdo restrito (PDFs, Netter, Gartner/Moore, planos UNIEURO) sem quebrar rotas, contagens ou testes. | **P0** | **M** | Permite lançar o SaaS comercial 100% limpo mantendo (se desejado) o modo privado da turma via flag. |
| **ARCH-03** | **Componentes monolíticos (1.000 a 2.643 linhas):** `embryo-timelapse.tsx` (2.643L), `esquemas-sus.ts` (2.314L), `home-dashboard.tsx` (1.954L), `embryo-3d-viewer.tsx` (1.909L), `anatomy-viewer.tsx` (1.509L), `anatomy-atlas.tsx` (987L), `flashcard-session.tsx` (960L) e 5 arquivos `esquemas-*.tsx` >1.000L. | **P1** | **G** | Reduz conflitos de merge entre agentes paralelos, melhora testabilidade e viabiliza code-splitting. |
| **ARCH-04** | **0 testes unitários em segurança, admin e APIs:** `src/lib/auth.ts` (0), `src/middleware.ts` (0), `src/lib/audience.ts` (0), `src/lib/admin/*` (0) e **26 de 27 rotas em `src/app/api/**`** (0 testes unitários). Além disso, testes E2E de auth/admin (`e2e/smoke.spec.ts:73`, `e2e/admin.spec.ts:38`) são pulados quando `ATLAS_SENHA_*` está vazia. | **P0** | **M** | Elimina ponto cego crítico em rotas de autenticação, autorização e upload. |
| **ARCH-05** | **CI (`.github/workflows/check.yml`) incompleto:** Roda apenas `npm run check` (typecheck + lint + Vitest). Não executa `next build`, `npm run format:check`, `npm audit`, cobertura mínima nem `playwright test`. | **P1** | **P** | Impede quebras de build/regressões visuais de chegarem à `main`. |
| **ARCH-06** | **19 casts `as unknown as` sobre JSONs estáticos sem validação Zod em runtime:** `anatomia/index.ts`, `flashcards/index.ts` (8x), `histologia/catalog.ts`, `pratica/index.ts`, `resumos/nativos/index.ts`, `topicos/index.ts`; além de `catalog-store.ts:33-55` e `flashcard-store.ts:31-38` que leem manifestos R2 sem Zod. | **P2** | **P** | Garante integridade na borda de dados (conforme `CLAUDE.md:91`). |
| **ARCH-07** | **Ausência total de observabilidade e tratamento de erros de UI:** 0 `error.tsx` / `global-error.tsx`; sem Sentry/telemetria de erros client/server; sem logging estruturado nas APIs; falhas de `localStorage.setItem` silenciosamente engolidas em todos os 10 módulos `*-storage.ts`. | **P1** | **M** | Visibilidade de bugs em produção e recuperação elegante de falhas. |
| **ARCH-08** | **Workflow Git incompatível com execução paralela de agentes:** `CLAUDE.md:135` e `.clinerules:24` orientam commits direto na `main` sem branch. Para múltiplos agentes autônomos em paralelo, isso gera conflitos imediatos. | **P1** | **P** | Formalizar fluxo com branches `wp-XXX-slug` + PR + CI verde no novo `AGENTS.md`. |
