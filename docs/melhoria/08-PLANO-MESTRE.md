# 08 — PLANO MESTRE DE EXECUÇÃO PARALELA (Fases 0–5)

> **Navegação:** [← Arquitetura Alvo](./07-arquitetura-alvo.md) · [Catálogo de Ferramentas por Matéria](./10-catalogo-ferramentas-por-materia.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Métricas & DoD →](./09-metricas-e-definicao-de-pronto.md) · [AGENTS.md](../../AGENTS.md)

Este plano segue a estratégia **Excelência de Produto & Independência Total → Virada Comercial SaaS**:
1. Primeiro blindamos a base técnica e elevamos **todas as ferramentas existentes** com polimento visual de mercado (2026/2027).
2. Em seguida construímos o **ecossistema completo de laboratórios interativos para TODAS as matérias da graduação de Medicina** ([Catálogo completo](./10-catalogo-ferramentas-por-materia.md)).
3. Depois consolidamos **100% de independência de livros comerciais e figuras de terceiros** (resumos, flashcards, questões e prova prática 100% próprios/limpos).
4. Só então viramos a chave comercial (**contas, banco na nuvem, pagamentos, SEO, IA, viralidade e B2B**) já com um produto incomparável no mercado brasileiro.

Projetado para execução por **múltiplos agentes de IA autônomos em paralelo** no orquestrador do Antigravity, com fronteiras estritas de arquivos permitidos/proibidos e prompts copiáveis autocontidos.

---

## 1. Fases, Marcos e Critérios de Saída

| Fase | Nome | Foco Estratégico | Critério de Saída (Gate) | Métricas-Chave |
|---|---|---|---|---|
| **Fase 0** | **Fundações Técnicas, Segurança & Gate de Licenças** | Eliminar CVEs críticos, blindar auth/headers, fechar fronteira `repository`, criar `Content Licensing Gate` e CI completo. | `npm audit` sem críticos; 0 imports de `@/lib/data` em `app`/`components`; `ATLAS_CONTENT_MODE=commercial` verde; CI rodando `check + build + e2e`. | 0 CVEs críticos; 0 violações de fronteira; cobertura auth/API ≥ 80%. |
| **Fase 1** | **Polimento Visual 2026/2027 & Upgrade das Ferramentas Existentes** | Estética Córtex v2 (Bento, Spatial Glass, WCAG AA, marca própria), destravar Embriologia, corrigir MobileNav/fallbacks, Performance/R2 CDN, Busca `Cmd+K`, **FSRS v5 unificado**, **Anatomia 3D de Sistemas (LOD)** e **Histologia v2 (contornos calibrados)**. | Lighthouse ≥ 90 (Perf/A11y); 0 falhas contraste AA; 0 estruturas histologia com 0 peças; Atlas 3D < 2s no 4G; FSRS v5 unificado rodando. | LCP < 2,5 s; INP < 200 ms; CLS < 0,1; Contornos histologia ≥ 95% positivos. |
| **Fase 2** | **Laboratórios Interativos para TODAS as Matérias da Graduação** | Construir os 10 novos laboratórios 100% limpos: **Ausculta & ECG**, **Fisiologia Dinâmica**, **Bioquímica (Mapa Metabólico)**, **Parasitologia & Microbiologia/Imuno**, **Farmacologia (PK/PD + SNA)**, **Patologia Split-Screen**, **Radiologia (RX/TC)** e **Exames Lab (Gasometria/Hemograma) + Casos Clínicos**. | Todos os 14 laboratórios (4 evoluídos + 10 novos) funcionais em desktop/mobile claro/escuro, integrados ao `study-log`/FSRS e 100% com licenças limpas (CC0/CC BY/próprio). | 14/14 laboratórios com testes unitários + E2E verdes; 0 ativos com copyright. |
| **Fase 3** | **Independência 100% de Livros e Figuras** | **Prova Prática 100% limpa** (3D + GTEx + Embriologia + ECG/RX), substituição total de Netter/Gartner/Moore/Tortora/Semiologia/Pele, Validador Editorial E4 (`resumo:validar`), revisão científica (`reviewStatus: "ok"`) e fechamento de todos os rascunhos/resumos próprios. | `ATLAS_CONTENT_MODE=commercial` entrega experiência 100% completa sem depender de nenhum PDF ou figura de editora; 100% das questões comerciais com `provenance` e `reviewStatus: "ok"`. | 0% dependência de livros comerciais; Nota editorial média ≥ 88/100; 0 defeitos D1–D11. |
| **Fase 4** | **Virada Comercial SaaS (Contas, Nuvem, Pagamentos & Vitrine)** | Supabase (Postgres + Auth + RLS + Sync `localStorage` → nuvem), Multi-Tenant Turmas, Pagamentos (Pix/12×) & Paywall, LGPD (`/privacidade`, `/termos`, exclusão), Landing Page + SEO Programático (350+ páginas) + Onboarding 60s + Observabilidade. | Login individual + sync multi-dispositivo E2E; webhook pagamento idempotente; LGPD completo; Landing + SEO indexáveis; 1º assinante pagante real. | 0 perda de dados na migração; Ativação D1 ≥ 55%; Conversão trial→paid ≥ 8%. |
| **Fase 5** | **IA, Viralidade, ENAMED & Escala B2B** | Plano Adaptativo + Previsão de Nota, Tutor Socrático RAG (`pgvector`), Gerador IA de Cards (PDF/Áudio/OCR), Desafio Diário 3D/Microscópio (Stories), Link Viral da Turma + Indique e Ganhe, Duelos/Wrapped, Modo Retomada/Push, Trilha ENAMED, Painel B2B Ligas/Professores, Marketplace 70/30 + `.apkg` e Modo Offline real. | RAG com citação ≥ 95% e margem ≥ 72%; loop viral da turma + Desafio Diário em produção; 1º piloto B2B (liga/faculdade); Offline Sync validado. | K-factor ≥ 0,30; Retenção D30 ≥ 40%; MRR alvo M12 R$ 175k; NPS ≥ 60. |

---

## 2. Grafo de Dependências e Ondas de Execução Paralela

```mermaid
flowchart TD
    subgraph F0["Fase 0: Fundações"]
        WP001["WP-001: Segurança, CVEs & Headers"]
        WP002["WP-002: Fechar Repository + ESLint"]
        WP003["WP-003: Content Licensing Gate & CC BY-SA"]
        WP004["WP-004: CI Completo + Testes Auth/API"]
    end

    subgraph F1["Fase 1: Polimento 2026/27 & Upgrade Ferramentas"]
        WP005["WP-005: Córtex v2 (WCAG AA, Logo, Primitivos)"]
        WP006["WP-006: Quick Wins UX (Embriologia, Mobile, Fallbacks)"]
        WP007["WP-007: Performance (ISR, Dynamic, R2 CDN)"]
        WP008["WP-008: Busca Global Cmd+K Unificada"]
        WP009["WP-009: Motor Único FSRS v5 + Prontidão v2"]
        WP010["WP-010: Anatomia 3D Sistemas (LOD) + Histologia v2 + Embrio v2"]
    end

    subgraph F2["Fase 2: Laboratórios de TODAS as Matérias"]
        WP011["WP-011: Lab Ausculta Cardíaca/Pulmonar + ECG 12 Derivações"]
        WP012["WP-012: Simuladores de Fisiologia Dinâmica (4 Bancadas)"]
        WP013["WP-013: Mapa Metabólico Interativo (Bioquímica)"]
        WP014["WP-014: Lab Parasitologia & Microbiologia/Imuno (CDC PHIL)"]
        WP015["WP-015: Lab Farmacologia (PK/PD, SNA & Antimicrobianos)"]
        WP016["WP-016: Lab Patologia Split-Screen + Radiologia RX/TC"]
        WP017["WP-017: Lab Exames (Gasometria/Hemograma) + Casos Clínicos"]
    end

    subgraph F3["Fase 3: Independência Total de Livros e Figuras"]
        WP018["WP-018: Prova Prática 100% Limpa + Baralhos 3D (Fim do Netter)"]
        WP019["WP-019: Validador Editorial E4 + Migração de Conteúdo Próprio"]
    end

    subgraph F4["Fase 4: Virada Comercial SaaS"]
        WP020["WP-020: Supabase Auth, Postgres RLS & Sync Local->Cloud"]
        WP021["WP-021: Multi-Tenant Turmas & Currículo Canônico"]
        WP022["WP-022: Pagamentos Pix/12x, Entitlements & Paywall"]
        WP023["WP-023: LGPD (Privacidade, Termos, Export/Exclusão)"]
        WP024["WP-024: Landing Page, SEO Programático, OG & Onboarding 60s"]
        WP025["WP-025: Observabilidade (Sentry, PostHog, Web Vitals, Reporte)"]
    end

    subgraph F5["Fase 5: IA, Viralidade, ENAMED & B2B"]
        WP026["WP-026: Plano Adaptativo Multi-Prova + Modo Retomada/Push"]
        WP027["WP-027: Tutor IA Socrático RAG + Gerador PDF/Áudio/OCR"]
        WP028["WP-028: Desafio Diário Stories, Turma Viral, Duelos & Wrapped"]
        WP029["WP-029: Trilha ENAMED, Q&A + Painel B2B Ligas/Professores"]
        WP030["WP-030: Marketplace 70/30, Import .apkg & Modo Offline PWA"]
    end

    WPQA["WP-QA: QA Contínuo (Pós-Onda)"]

    WP001 --> WP004
    WP002 --> WP003
    WP002 --> WP008
    WP002 --> WP020
    WP005 --> WP006
    WP005 --> WP010
    WP005 --> WP011
    WP005 --> WP012
    WP005 --> WP013
    WP005 --> WP014
    WP005 --> WP015
    WP005 --> WP016
    WP005 --> WP017
    WP003 --> WP018
    WP010 --> WP018
    WP003 --> WP019
    WP009 --> WP020
    WP018 --> WP024
    WP019 --> WP024
    WP020 --> WP021
    WP020 --> WP022
    WP020 --> WP023
    WP020 --> WP025
    WP020 --> WP026
    WP020 --> WP027
    WP021 --> WP028
    WP022 --> WP028
    WP021 --> WP029
    WP022 --> WP030
    WP004 -.-> WPQA
```

### Ondas de Execução Paralela (Zero Colisão de Arquivos)

| Onda | Fase | WPs em Paralelo | Gargalos / Ordem de Merge |
|---|---|---|---|
| **Onda 1** | Fase 0 | `WP-001` (Segurança) · `WP-002` (Repository) · `WP-005` (Córtex v2/WCAG AA) | Merge: `WP-001` → `WP-002` → `WP-005` → `WP-QA`. |
| **Onda 2** | Fase 0→1 | `WP-003` (Licensing Gate) · `WP-004` (CI/Testes) · `WP-006` (UX Fixes) · `WP-007` (Perf/R2) · `WP-008` (Busca Cmd+K) · `WP-009` (FSRS v5) | Merge `WP-003` primeiro; demais independentes → `WP-QA`. |
| **Onda 3** | Fase 1→2 | `WP-010` (3D Sistemas + Histo v2 + Embrio v2) · `WP-011` (Ausculta + ECG) · `WP-012` (Fisiologia) · `WP-013` (Bioquímica) | **4 trilhas 100% isoladas por pasta** → `WP-QA`. |
| **Onda 4** | Fase 2 | `WP-014` (Parasito + Micro/Imuno) · `WP-015` (Farmacologia) · `WP-016` (Patologia + Radiologia) · `WP-017` (Exames Lab + Casos Clínicos) | **4 trilhas 100% isoladas por pasta** → `WP-QA`. |
| **Onda 5** | Fase 3 | `WP-018` (Prova Prática 100% Limpa + Fim do Netter) · `WP-019` (Validador E4 + Conteúdo Próprio) | **Gate de Independência Total de Livros/Figuras** → `WP-QA`. |
| **Onda 6** | Fase 4 | `WP-020` (Supabase Auth/RLS/Sync — **WP Gargalo Comercial**) | Merge prioritário + auditoria RLS → `WP-QA`. |
| **Onda 7** | Fase 4 | `WP-021` (Multi-Tenant Turmas) · `WP-022` (Billing Pix/12×) · `WP-023` (LGPD) · `WP-024` (Landing/SEO/Onboarding) · `WP-025` (Observabilidade) | **Virada Comercial SaaS pronta!** → `WP-QA`. |
| **Onda 8** | Fase 5 | `WP-026` (Plano Adaptativo/Retomada) · `WP-027` (IA RAG + Gerador) · `WP-028` (Desafio/Turma Viral/Duelos/Wrapped) · `WP-029` (ENAMED/Q&A/B2B) · `WP-030` (Marketplace/.apkg/Offline) | Diretórios isolados → `WP-QA` final de escala. |

### Trilhas de Agentes Especializados

| Trilha | WPs |
|---|---|
| **Segurança, CI & LGPD** | `WP-001`, `WP-004`, `WP-023` |
| **Arquitetura, Dados & Billing** | `WP-002`, `WP-020`, `WP-021`, `WP-022`, `WP-030` |
| **Licenças & Independência Editorial** | `WP-003`, `WP-018`, `WP-019` |
| **Design System 2026/27, UX & Perf** | `WP-005`, `WP-006`, `WP-007`, `WP-008`, `WP-025` |
| **Anatomia 3D, Histologia & Embriologia** | `WP-010` |
| **Laboratórios Ciclo Básico** | `WP-012` (Fisiologia), `WP-013` (Bioquímica), `WP-014` (Parasito/Micro/Imuno), `WP-015` (Farmaco) |
| **Laboratórios Ciclo Clínico & Diagnóstico** | `WP-011` (Ausculta/ECG), `WP-016` (Patologia/Radiologia), `WP-017` (Exames Lab/Casos) |
| **Pedagogia & IA** | `WP-009` (FSRS), `WP-026` (Plano Adaptativo), `WP-027` (RAG + Gerador) |
| **Crescimento, Viralidade, ENAMED & B2B** | `WP-024`, `WP-028`, `WP-029` |
| **QA Contínuo** | `WP-QA` (após cada Onda) |

---

## 3. Especificação Completa dos Pacotes de Trabalho (WP-001 a WP-030 + WP-QA)

### Fase 0 — Fundações Técnicas, Segurança & Gate de Licenças

#### WP-001 — Hardening de Segurança, Atualização de CVEs e Headers Globais
- **Fase:** 0 | **Prioridade:** P0 | **Esforço:** M (12h) | **Impacto:** Crítico
- **Objetivo e por que importa:** Remover CVEs críticos (`next`, `postcss`, `sharp`, `zod`), corrigir escalação de privilégio em `src/lib/auth.ts:35` (fallback para `ATLAS_SENHA_TURMA`), open redirect `/\evil.com` em `safeNext`, SVG inline sem sandbox CSP e adicionar headers globais + rate limit.
- **Escopo (dentro):** Atualizar dependências vulneráveis; fail-closed em `ATLAS_COOKIE_SECRET` (≥32 chars); `timingSafeEqual` sobre hash SHA-256; `safeNext` seguro; `headers()` em `next.config.ts` (CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`); `Content-Security-Policy: sandbox` em rotas SVG; `src/lib/rate-limit.ts` em `/api/entrar`, `/api/admin/entrar`, `/api/flashcards/turma`; sanitizar erro em `/api/admin/upload/[name]`.
- **Fora de escopo:** Supabase Auth (`WP-020`).
- **Contexto:** `AGENTS.md`, `src/lib/auth.ts`, `src/middleware.ts`, `next.config.ts`, `docs/melhoria/02-auditoria-09-seguranca-privacidade.md`.
- **PODE modificar:** `package.json`, `package-lock.json`, `next.config.ts`, `src/lib/auth.ts`, `src/lib/rate-limit.ts` (novo), `src/middleware.ts`, `src/app/api/{entrar,admin/entrar,flashcards/turma,flashcards/figuras/[arquivo],simulados/[arquivo],admin/upload/[name]}/route.ts`, `tests/auth.test.ts` (novo).
- **NÃO pode tocar:** `src/components/**`, `src/app/globals.css`, `src/lib/repository/**`, `src/lib/data/**`.
- **Dependências:** Nenhuma | **Destrava:** `WP-004`, `WP-020`.
- **Passo a passo:** Atualizar `next` + deps → blindar `auth.ts` → criar `safeNext` + `rate-limit.ts` → adicionar `headers()` em `next.config.ts` → sandbox SVG → escrever `tests/auth.test.ts`.
- **Aceite (Given/When/Then):** *Given* `ATLAS_COOKIE_SECRET` vazia, *When* tentar assinar cookie admin, *Then* falha (fail-closed). *Given* `proximo=/\evil.com`, *When* logar, *Then* redireciona para `/`. *Given* 11 tentativas em 1 min, *Then* HTTP `429`.
- **Testes/comandos:** `npm run check`, `npm run build`, `npm audit --omit=dev`.
- **Artefatos:** Diff, relatório `npm audit`, `tests/auth.test.ts`.
- **Risco/Rollback:** Flag `ATLAS_CSP_REPORT_ONLY=true` se CSP bloquear WebGL/worker.
- **Branch:** `wp-001-security-hardening` | **Commit:** `fix(security): atualiza CVEs, blinda auth HMAC, adiciona headers e rate limit`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-001) e docs/melhoria/02-auditoria-09-seguranca-privacidade.md.
Execute o WP-001 na branch `wp-001-security-hardening` respeitando estritamente os arquivos permitidos/proibidos.
Rode `npm run check`, `npm run build` e `npm audit --omit=dev` e valide todos os critérios Given/When/Then.
```

#### WP-002 — Fechar Fronteira `src/lib/repository/` e Regra ESLint
- **Fase:** 0 | **Prioridade:** P0 | **Esforço:** M (14h) | **Impacto:** Crítico (gargalo arquitetural)
- **Objetivo e por que importa:** Eliminar todos os **37 imports diretos** de `@/lib/data/*` (25 em `src/app/`, 12 em `src/components/`) e travar regressões via ESLint `no-restricted-imports`.
- **Escopo (dentro):** Criar `src/lib/repository/{anatomia,histologia,embriologia,pratica,grading,study-references}.ts`, migrar os 37 arquivos e configurar `no-restricted-imports` em `eslint.config.mjs`.
- **Fora de escopo:** Alterar dados em `src/lib/data/` ou conectar banco (`WP-020`).
- **Contexto:** `AGENTS.md`, `src/lib/repository/*`, `eslint.config.mjs`, `docs/melhoria/02-auditoria-07-arquitetura-codigo.md`.
- **PODE modificar:** `src/lib/repository/**`, `eslint.config.mjs`, os 37 arquivos listados na Auditoria 07, `tests/repository-boundary.test.ts` (novo).
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, `next.config.ts`, `src/lib/data/**`.
- **Dependências:** Nenhuma | **Destrava:** `WP-003`, `WP-008`, `WP-020`.
- **Passo a passo:** Criar repositórios tipados → passar dados a Client Components via props → migrar 37 imports → ativar `no-restricted-imports` → validar com `rg`.
- **Aceite (Given/When/Then):** *Given* o código-fonte, *When* rodar `rg '@/lib/data' src/app src/components`, *Then* retorna 0 ocorrências e `npm run lint` barra qualquer novo import direto.
- **Testes/comandos:** `npm run check`, `npm run build`.
- **Artefatos:** Diff, saída de `rg`, `npm run check` verde.
- **Risco/Rollback:** Revert da branch.
- **Branch:** `wp-002-close-repository-boundary` | **Commit:** `refactor(repository): fecha fronteira de dados e proibe import direto no eslint`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-002) e docs/melhoria/02-auditoria-07-arquitetura-codigo.md.
Execute o WP-002 na branch `wp-002-close-repository-boundary`: crie os repositórios faltantes, migre os 37 arquivos que importam `@/lib/data/*` e ative `no-restricted-imports` no `eslint.config.mjs`.
Valide com `rg '@/lib/data' src/app src/components` (0 resultados), `npm run check` e `npm run build`.
```

#### WP-003 — Content Licensing Gate (`ATLAS_CONTENT_MODE`) & Compliance CC BY-SA
- **Fase:** 0 | **Prioridade:** P0 | **Esforço:** M (12h) | **Impacto:** Crítico (base da independência legal)
- **Objetivo e por que importa:** Classificar todo conteúdo com `licenseTier` (`proprio | licenciado | cc_by | cc_by_sa | restrito_turma`), filtrar `restrito_turma` no repositório e nas APIs sob `ATLAS_CONTENT_MODE=commercial`, corrigir créditos CC BY-SA (`MODEL_CREDIT` com URL + `corpo-3d.jpg`), trocar `estrada.jpg` e criar `/creditos` + `CREDITS.md` completo.
- **Escopo (dentro):** `src/lib/domain/license.ts`, filtro em `src/lib/repository/**` e APIs de arquivos, créditos CC BY-SA, `/creditos`, `CREDITS.md`.
- **Fora de escopo:** Produzir novos ativos da Prova Prática (`WP-018`).
- **Contexto:** `AGENTS.md`, `CREDITS.md`, `docs/melhoria/02-auditoria-12-conteudo-legal-licencas.md`, `docs/melhoria/06-plano-conteudo-proprio-e-licencas.md`.
- **PODE modificar:** `src/lib/domain/license.ts` (novo), `src/lib/repository/**`, `src/lib/domain/anatomy-types.ts`, `src/app/creditos/page.tsx` (novo), `src/app/estudar/page.tsx`, `src/app/api/{arquivos,flashcards/figuras,resumos,simulados,planos}/**`, `CREDITS.md`, `.env.example`, `tests/licensing-gate.test.ts` (novo).
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/app/globals.css`, `src/components/ui/**`.
- **Dependências:** `WP-002` | **Destrava:** `WP-018`, `WP-019`, `WP-024`.
- **Passo a passo:** Criar `LicenseTier` + `getContentMode()` → aplicar filtro em todos os getters do `repository` e APIs (404 em `commercial`) → corrigir `MODEL_CREDIT` e `corpo-3d.jpg` → criar `/creditos` e expandir `CREDITS.md`.
- **Aceite (Given/When/Then):** *Given* `ATLAS_CONTENT_MODE=commercial`, *When* consultar catálogo/flashcards/APIs, *Then* 0 PDFs comerciais, 0 fichas Netter/Tortora/Semiologia/Pele e 0 planos UNIEURO vazam; *Given* `internal_class`, *Then* testes legados passam 100%.
- **Testes/comandos:** `npm run check`, `ATLAS_CONTENT_MODE=commercial npm run build`.
- **Artefatos:** `tests/licensing-gate.test.ts`, screenshot `/creditos`.
- **Risco/Rollback:** Flag `ATLAS_CONTENT_MODE` alterna sem redeploy.
- **Branch:** `wp-003-content-licensing-gate` | **Commit:** `feat(legal): implementa Content Licensing Gate e compliance CC BY-SA`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-003) e docs/melhoria/06-plano-conteudo-proprio-e-licencas.md.
Execute o WP-003 na branch `wp-003-content-licensing-gate`: crie `src/lib/domain/license.ts`, aplique o gate em `src/lib/repository/` e nas APIs de arquivos, corrija os créditos CC BY-SA e crie `/creditos` + `CREDITS.md` completo.
Rode `npm run check` e `ATLAS_CONTENT_MODE=commercial npm run build`.
```

#### WP-004 — CI Completo (Build, Format, Audit, E2E) & Testes de Auth/Admin/APIs
- **Fase:** 0 | **Prioridade:** P0 | **Esforço:** M (10h) | **Impacto:** Alto
- **Objetivo e por que importa:** Cobrir `middleware.ts`, `audience.ts`, `lib/admin/*` e rotas `/api/*` com testes unitários e evoluir `.github/workflows/check.yml` para rodar `format:check`, `next build`, `npm audit` e Playwright E2E (sem `test.skip`).
- **Escopo (dentro):** `.github/workflows/check.yml`, `vitest.config.ts` (cobertura), `tests/{middleware,api-security,admin-lib}.test.ts`.
- **Fora de escopo:** Alterar `src/**`.
- **Contexto:** `AGENTS.md`, `.github/workflows/check.yml`, `vitest.config.ts`, `playwright.config.ts`.
- **PODE modificar:** `.github/workflows/check.yml`, `vitest.config.ts`, `package.json`, `tests/{middleware,api-security,admin-lib}.test.ts`.
- **NÃO pode tocar:** `src/**`.
- **Dependências:** `WP-001` | **Destrava:** `WP-QA` automatizado.
- **Passo a passo:** Configurar coverage V8 → escrever testes de path traversal, Zod, `verifyStoredPdf`, middleware e audience → adicionar jobs `build`, `security` e `e2e` no workflow.
- **Aceite (Given/When/Then):** *Given* PR aberto, *When* CI rodar, *Then* executa typecheck, lint, format:check, Vitest com cobertura, `next build`, `npm audit` e E2E com auth ativa.
- **Testes/comandos:** `npm run check`, `npm run format:check`, `npm run build`.
- **Artefatos:** Workflow + 3 novas suítes de testes.
- **Risco/Rollback:** Cachear `.next/cache` e Playwright no CI.
- **Branch:** `wp-004-ci-and-security-tests` | **Commit:** `ci: adiciona build, format, audit, e2e e testes unitarios de auth e apis`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-004).
Execute o WP-004 na branch `wp-004-ci-and-security-tests` sem alterar `src/**`: crie os testes unitários de middleware, admin e APIs, adicione cobertura no Vitest e evolua `.github/workflows/check.yml`.
Rode `npm run check` e `npm run build`.
```

---

### Fase 1 — Polimento Visual 2026/2027 & Upgrade das Ferramentas Existentes

#### WP-005 — Design System Córtex v2 (Tendências 2026/27, WCAG 2.2 AA, Marca Própria & Primitivos)
- **Fase:** 1 | **Prioridade:** P0 | **Esforço:** M (16h) | **Impacto:** Altíssimo (eleva o padrão visual de todo o app)
- **Objetivo e por que importa:** Elevar o visual do Atlas ao padrão de mercado 2026/2027 (Bento com profundidade sutil, Spatial Glass em visualizadores, dark OLED refinado, tokens de domínio), corrigir 100% das falhas WCAG AA (`text-gold` 1.92:1 → `text-accent`, `--ink-faint` → `#596273`), criar a marca vetorial `AtlasLogo`, migrar os 4 modais customizados para `<Dialog>`, corrigir os 6 `outline-none` e publicar `/dev/design-system`.
- **Escopo (dentro):** `globals.css` (sem duplicação dark mode + tokens `--domain-*` + utilitários Spatial Glass), `AtlasLogo` SVG (<4 KB), desacoplar `Brasao` como emblema de turma, migrar 4 modais para `ui/dialog.tsx`, corrigir `text-gold` em fundo claro e `outline-none`, criar `/dev/design-system`.
- **Fora de escopo:** Alterar lógica de backend/APIs.
- **Contexto:** `AGENTS.md`, `src/app/globals.css`, `docs/melhoria/02-auditoria-02-design-identidade.md`, `02-auditoria-03-ui.md`, `02-auditoria-05-acessibilidade.md`, `10-catalogo-ferramentas-por-materia.md` §1.
- **PODE modificar:** `src/app/globals.css`, `src/components/ui/**`, `src/components/catalog/catalog-browser.tsx`, `src/components/flashcards/{card-figure,deck-hub}.tsx`, `src/components/pratica/practice-figure.tsx`, `src/components/topics/{entity-drawer,module-browser,summary-view,topic-trail}.tsx`, `src/components/embriologia/stage-diagram.tsx`, `src/components/histologia/slide-library.tsx`, `src/app/histologia/**`, `src/app/dev/design-system/page.tsx` (novo), `tests/design-tokens.test.ts` (novo).
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/lib/repository/**`, `src/app/api/**`, `next.config.ts`.
- **Dependências:** Nenhuma | **Destrava:** `WP-006`, `WP-010`, todos os laboratórios da Fase 2 (`WP-011`–`WP-017`).
- **Passo a passo:** Refinar `globals.css` → criar `AtlasLogo` → auditar e corrigir 56 `text-gold` + 6 `outline-none` → migrar 4 modais para `<Dialog>` → criar `/dev/design-system` e `tests/design-tokens.test.ts`.
- **Aceite (Given/When/Then):** *Given* tema claro e escuro, *When* testar contraste dos tokens em `tests/design-tokens.test.ts`, *Then* 100% atingem WCAG 2.2 AA (≥4,5:1); *Given* qualquer modal, *Then* usa `<dialog>` com focus-trap e bottom-sheet mobile.
- **Testes/comandos:** `npm run check`, `npm run build`, screenshots claro/escuro.
- **Artefatos:** Screenshots de `/dev/design-system`, `/` e `/estudar` antes/depois.
- **Risco/Rollback:** Revert isolado em `globals.css` e `ui/`.
- **Branch:** `wp-005-cortex-v2-design-system` | **Commit:** `feat(ui): evolui Córtex v2 (2026/27), corrige WCAG AA, cria AtlasLogo e consolida Dialog`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-005), docs/melhoria/10-catalogo-ferramentas-por-materia.md (§1) e docs/melhoria/02-auditoria-05-acessibilidade.md.
Execute o WP-005 na branch `wp-005-cortex-v2-design-system`: implemente Córtex v2 (Bento, Spatial Glass, tokens `--domain-*`, WCAG 2.2 AA), crie `AtlasLogo`, migre os 4 modais para `ui/dialog.tsx`, corrija os 6 `outline-none` e crie `/dev/design-system`.
Rode `npm run check` e valide visualmente claro/escuro.
```

#### WP-006 — Quick Wins UX & Estabilidade (Embriologia, MobileNav, Fallbacks, Error/Loading)
- **Fase:** 1 | **Prioridade:** P0 | **Esforço:** P (10h) | **Impacto:** Alto
- **Objetivo e por que importa:** Resolver todos os defeitos visuais/UX da auditoria ao vivo: destravar `/embriologia` na barra, corrigir `MobileNav` ocluindo rodapé e telas imersivas, ocultar botão "Sair" em `/entrar`, eliminar `<img>` quebrados sem R2, redirect `/disciplinas/mac-1`, criar `error.tsx`, `global-error.tsx` e `loading.tsx` nas rotas principais, e organizar hub `/ferramentas` para os laboratórios da graduação.
- **Escopo (dentro):** `navigation.ts`, `study-nav.tsx`, `mobile-nav.tsx`, `header.tsx`, `layout.tsx`, fallbacks em `estudar`/`histologia`/`microscope`, `disciplinas/[slug]/page.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx` (7 rotas) e `/ferramentas/page.tsx` (hub dos laboratórios).
- **Fora de escopo:** Construção interna dos novos laboratórios (`WP-011`–`WP-017`).
- **Contexto:** `AGENTS.md`, `docs/melhoria/02-auditoria-03-ui.md`, `02-auditoria-04-ux.md`.
- **PODE modificar:** `src/lib/navigation.ts`, `src/components/app-shell/{header,mobile-nav,study-nav}.tsx`, `src/app/layout.tsx`, `src/app/{error,global-error}.tsx` (novos), `src/app/{estudar,flashcards,anatomia,histologia,topicos,simulados,calendario}/loading.tsx` (novos), `src/app/ferramentas/page.tsx` (novo), `src/app/estudar/page.tsx`, `src/app/histologia/page.tsx`, `src/components/histologia/microscope.tsx`, `src/app/disciplinas/[slug]/page.tsx`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/repository/**`, `src/lib/auth.ts`.
- **Dependências:** `WP-005` | **Destrava:** Navegação limpa para todas as ferramentas.
- **Passo a passo:** Habilitar `/embriologia` → corrigir `MobileNav` + `pb-28` → ocultar Sair em `/entrar` → fallbacks elegantes de imagem → redirect por sigla → criar `error.tsx`/`loading.tsx` e hub `/ferramentas`.
- **Aceite (Given/When/Then):** *Given* 393×852 em `/`, *Then* `<footer>` fica 100% visível acima da `MobileNav`; *Given* `/anatomia`, *Then* link `Embriologia` abre `/embriologia`; *Given* `/disciplinas/mac-1`, *Then* redireciona 308 para o slug canônico; 0 `<img>` quebrados sem R2.
- **Testes/comandos:** `npm run check`, `npm run build`, inspeção mobile/desktop.
- **Artefatos:** Screenshots desktop/mobile comprovando cada correção.
- **Risco/Rollback:** Baixo; revert da branch.
- **Branch:** `wp-006-ux-quick-wins-hub` | **Commit:** `fix(ux): destrava embriologia, corrige MobileNav, fallbacks, boundaries e hub ferramentas`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-006).
Execute o WP-006 na branch `wp-006-ux-quick-wins-hub`: habilite `/embriologia`, corrija oclusão da `MobileNav` e botão Sair em `/entrar`, adicione fallbacks sem R2, redirect de sigla, `error.tsx`/`loading.tsx` e o hub `/ferramentas`.
Rode `npm run check` e valide em 1280×800 e 393×852.
```

#### WP-007 — Performance (ISR, `next/dynamic`, Otimização de Imagens & R2 CDN)
- **Fase:** 1 | **Prioridade:** P1 | **Esforço:** M (12h) | **Impacto:** Alto (LCP < 2,5 s + egress $0)
- **Objetivo e por que importa:** Remover `motion` morta, configurar AVIF/WebP + `optimizePackageImports` + cache imutável, aplicar `next/dynamic` nas rotas pesadas (`/embriologia`, `/topicos/[slug]`, `/anatomia/atlas`), adicionar `generateStaticParams` em `/histologia/[slug]`, trocar `force-dynamic` por ISR onde possível e preparar `assetUrl()` para R2 CDN.
- **Escopo (dentro):** `package.json`, `next.config.ts`, `src/lib/assets-url.ts`, `histologia/[slug]`, `embriologia`, `topicos/[slug]`, `uso-responsavel`, `turma`, `summary-view.tsx`, `tools/upload-storage.mjs`.
- **Fora de escopo:** Split do GLB (`WP-010`).
- **Contexto:** `AGENTS.md`, `docs/melhoria/02-auditoria-06-desempenho.md`.
- **PODE modificar:** `package.json`, `next.config.ts`, `src/lib/assets-url.ts` (novo), `src/app/{histologia/[slug],embriologia,topicos/[slug],uso-responsavel,turma}/page.tsx`, `src/components/topics/summary-view.tsx`, `tools/upload-storage.mjs`.
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/lib/repository/**`, `src/app/globals.css`.
- **Dependências:** `WP-001` | **Destrava:** Metas de Core Web Vitals.
- **Passo a passo:** Remover `motion` → configurar `next.config.ts` → `assetUrl()` → `next/dynamic` + skeletons → `generateStaticParams` em `/histologia/[slug]` → ISR.
- **Aceite (Given/When/Then):** *Given* `npm run build`, *Then* `/topicos/[slug]` ≤ 145 kB, `/embriologia` ≤ 130 kB, `/histologia/[slug]` gera 26 páginas estáticas e `motion` não consta em `package.json`.
- **Testes/comandos:** `npm run check`, `npm run build` (comparativo de bundle).
- **Artefatos:** Tabela de bundle antes/depois.
- **Risco/Rollback:** Flag `NEXT_PUBLIC_ASSETS_CDN_URL` opcional com fallback local.
- **Branch:** `wp-007-performance-cdn` | **Commit:** `perf: adiciona dynamic imports, ISR, cache headers e CDN R2`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-007) e docs/melhoria/02-auditoria-06-desempenho.md.
Execute o WP-007 na branch `wp-007-performance-cdn` e apresente o comparativo de First Load JS antes/depois do `npm run build`.
```

#### WP-008 — Busca Global Unificada com Command Palette (`Cmd/Ctrl+K`)
- **Fase:** 1 | **Prioridade:** P0 | **Esforço:** M (12h) | **Impacto:** Alto
- **Objetivo e por que importa:** Pesquisar em todos os domínios (Tópicos, Anatomia 3D, Nervos, Lâminas, Embriologia, Laboratórios, Flashcards, Questões, Livros, Disciplinas) via modal `Cmd/Ctrl+K` em < 150 ms.
- **Escopo (dentro):** `src/lib/domain/global-search.ts`, `/api/busca`, `CommandPalette` (`ui/dialog.tsx`), `/busca`.
- **Fora de escopo:** Embeddings `pgvector` (`WP-027`).
- **Contexto:** `AGENTS.md`, `src/lib/domain/search.ts`, `src/components/search/global-search.tsx`.
- **PODE modificar:** `src/lib/domain/global-search.ts` (novo), `src/app/api/busca/route.ts` (novo), `src/components/search/**`, `src/app/busca/page.tsx`, `tests/global-search.test.ts` (novo).
- **NÃO pode tocar:** `src/lib/data/**`, `src/lib/auth.ts`.
- **Dependências:** `WP-002`, `WP-003` | **Destrava:** Navegação instantânea universal.
- **Aceite (Given/When/Then):** *Given* `Ctrl+K` em qualquer rota, *When* buscar `"femur"`, `"esofago"` ou `"ausculta"`, *Then* resultados agrupados aparecem em < 150 ms respeitando `ATLAS_CONTENT_MODE`.
- **Testes/comandos:** `npm run check`, `tests/global-search.test.ts`.
- **Branch:** `wp-008-global-search-cmdk` | **Commit:** `feat(search): implementa busca global unificada com Cmd+K`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-008).
Execute o WP-008 na branch `wp-008-global-search-cmdk` e valide com `npm run check` e `tests/global-search.test.ts`.
```

#### WP-009 — Motor Único de Repetição Espaçada FSRS v5 (`ts-fsrs`) & Prontidão v2
- **Fase:** 1 | **Prioridade:** P0 | **Esforço:** M (16h) | **Impacto:** Crítico (retenção + pedagogia de ponta)
- **Objetivo e por que importa:** Substituir Leitner e o SRS paralelo de anatomia por **FSRS v5 (`ts-fsrs`)** unificado (4 notas + detecção de *leeches* + migrador automático), integrar 3D/Histologia/Laboratórios ao `Estudar Agora` (`session-plan.ts`), exigir domínio ≥70% em `topic-trail.ts` e recalibrar `readiness.ts` (decaimento temporal + peso por dificuldade, sem inflar nota por horas passivas).
- **Escopo (dentro):** `ts-fsrs`, `src/lib/domain/srs-fsrs.ts`, atualização de `flashcard-review.ts`, `anatomy-progress.ts`, `session-plan.ts`, `readiness.ts`, `topic-trail.ts`, UI de 4 botões com previsão de intervalo em `flashcard-session.tsx`.
- **Fora de escopo:** Sync Postgres (`WP-020`).
- **Contexto:** `AGENTS.md`, `docs/melhoria/02-auditoria-11-pedagogia-aprendizagem.md`.
- **PODE modificar:** `package.json`, `src/lib/domain/{srs-fsrs,flashcard-review,readiness,session-plan,topic-trail}.ts`, `src/lib/anatomy-progress.ts`, `src/components/flashcards/flashcard-session.tsx`, `tests/{fsrs,flashcards,estudar-melhor}.test.ts`.
- **NÃO pode tocar:** `src/app/api/**`, `src/app/globals.css`.
- **Dependências:** Nenhuma | **Destrava:** `WP-020`, `WP-026`.
- **Aceite (Given/When/Then):** *Given* cartão dominado com `Errei`, *Then* reduz estabilidade gradualmente e marca *leech* aos 8 lapsos; *Given* 10h de cronômetro sem questões/cards, *Then* prontidão ≤ 15/100; *Given* estado Leitner antigo no `localStorage`, *Then* converte sem perda.
- **Testes/comandos:** `npm run check`, `tests/fsrs.test.ts`.
- **Branch:** `wp-009-fsrs-unified-pedagogy` | **Commit:** `feat(pedagogy): migra SRS para FSRS v5 unificado e recalibra prontidao`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-009) e docs/melhoria/02-auditoria-11-pedagogia-aprendizagem.md.
Execute o WP-009 na branch `wp-009-fsrs-unified-pedagogy`: implemente FSRS v5 unificado com `ts-fsrs`, integre 3D/Histologia ao `session-plan.ts` e recalibre `readiness.ts`. Rode `npm run check`.
```

#### WP-010 — Upgrade das 3 Ferramentas-Estrela: Atlas 3D Padrão Mundial, Histologia v2 & Embriologia v2
- **Fase:** 1 | **Prioridade:** P0 | **Esforço:** G (32h) | **Impacto:** Altíssimo (padrão mundial nas ferramentas core)
- **Objetivo e por que importa:** (1) **Atlas 3D Padrão Mundial:** modularizar `z-anatomy.meshopt.glb` por sistema (<2 MB carga inicial), adicionar **Planos de Corte em Tempo Real (Axial/Sagital/Coronal via `clippingPlanes`)**, **slider de Dissecção em Camadas**, **Rastreamento de Inervação** (clicar no nervo acende músculos inervados + lesão clínica), **6 vistas anatômicas ortográficas**, **Bookmark de câmera na URL**, controles por teclado, enquadramento perfeito e expandir sistemas viscerais + completar os 20 nervos stubs; (2) **Histologia v2 Padrão Mundial:** recalibrar via Python as **31 estruturas com segmentação ruim** (`aorta/adiposo` 0 peças + 19 gap negativo), trocar as 4 lâminas CC BY-SA por GTEx/TCGA (CC BY 4.0), adicionar **Modo Comparação Lado a Lado Sincronizado (Split-View)**, **Régua de Medição Interativa em µm**, **Tour Guiado Automático (4× → 10× → 40×)**, **Filtros Ópticos ao Vivo (brilho/contraste/daltônico)** e **Link Exato de Campo (`?x=&y=&z=`)**; (3) **Embriologia v2:** adicionar `prefers-reduced-motion` nos `rAF`, extrair cores hardcoded para tokens e estruturar estágios de Organogênese (Semanas 5–8).
- **Escopo (dentro):** `scripts/histologia/**`, `src/lib/data/histologia/{laminas,contornos}/**`, `scripts/anatomia/**`, `src/components/anatomia/**`, `src/components/histologia/**`, `src/components/embriologia/**`, `src/lib/data/anatomia/nervos.ts`.
- **Fora de escopo:** Prova prática (`WP-018`).
- **Contexto:** `AGENTS.md`, `docs/melhoria/10-catalogo-ferramentas-por-materia.md` §2, `02-auditoria-10-qualidade-conteudo.md`.
- **PODE modificar:** `scripts/{histologia,anatomia}/**`, `src/lib/data/{histologia,anatomia,embriologia}/**`, `src/components/{anatomia,histologia,embriologia}/**`, `tests/{histology,anatomia,nerves,embryology}.test.ts`.
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/app/globals.css`, `src/app/api/**`.
- **Dependências:** `WP-005` | **Destrava:** `WP-018`, `WP-016`.
- **Aceite (Given/When/Then):** *Given* relatórios de histologia, *Then* 0 estruturas têm `pecas = 0` e ≥95% têm gap positivo; *Given* `/anatomia/atlas`, *Then* suporta cortes Axial/Sagital/Coronal, rastreamento nervo→músculos, 6 vistas ortográficas, teclado e carga inicial ≤ 2,5 MB; *Given* `/histologia`, *Then* Split-View sincronizado, régua µm, Tour Guiado (4×→10×→40×), filtros ópticos e bookmark de campo funcionam.
- **Testes/comandos:** `npm run check`, `npm run audit:nervos`, inspeção visual 3D/microscópio.
- **Branch:** `wp-010-core-tools-v2` | **Commit:** `feat(atlas): evolui Anatomia 3D (cortes/sistemas), Histologia v2 (split/regua/tour) e Embrio v2`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-010) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§2).
Execute o WP-010 na branch `wp-010-core-tools-v2`: evolua o Atlas 3D (planos de corte axial/sagital/coronal, camadas, rastreamento de nervos, 6 vistas, teclado, GLB modular), o Microscópio de Histologia (recalibração Python dos contornos, split-view sincronizado, régua µm, tour guiado 4x→40x, filtros ópticos, bookmark URL) e a Embriologia v2. Rode `npm run check`.
```

---

### Fase 2 — Ecossistema de Laboratórios Interativos para TODAS as Matérias da Graduação

*(Todos os WPs desta fase criam módulos em pastas 100% isoladas `src/app/ferramentas/<lab>/`, `src/components/ferramentas/<lab>/` e `src/lib/domain/<lab>.ts`, podendo rodar em paralelo com zero conflito!)*

#### WP-011 — Laboratório de Ausculta Cardíaca/Pulmonar & ECG de 12 Derivações (Semiologia / HA / Cardio)
- **Fase:** 2 | **Prioridade:** P0 | **Esforço:** G (24h) | **Impacto:** Altíssimo (diferencial visual e sonoro único)
- **Objetivo e por que importa:** Construir (1) `/ferramentas/ausculta`: tórax interativo com focos cardíacos e campos pulmonares, áudio real **PhysioNet/CinC 2016 (CC BY 3.0)** + síntese Web Audio didática, **fonocardiograma sincronizado ao vivo**, controle `0,5×/1×` e modo quiz *"Que sopro/ruído é esse?"*; (2) `/ferramentas/ecg`: papel milimetrado 12 derivações com traçados reais **PTB-XL (CC BY 4.0)**, **paquímetro digital (caliper)** medindo RR/FC/PR/QRS/QTc, guia passo a passo e quiz de 25+ arritmias/IAM.
- **Escopo (dentro):** `src/lib/domain/{ausculta,ecg}.ts`, `src/lib/data/{ausculta,ecg}/**`, `src/lib/repository/{ausculta,ecg}.ts`, `src/components/ferramentas/{ausculta,ecg}/**`, `src/app/ferramentas/{ausculta,ecg}/page.tsx`, integração com `study-log` e FSRS, créditos explícitos PhysioNet/PTB-XL em `/creditos` e `CREDITS.md`.
- **Fora de escopo:** Outros laboratórios.
- **Contexto:** `AGENTS.md`, `docs/melhoria/10-catalogo-ferramentas-por-materia.md` §3 (#1 e #2).
- **PODE modificar:** `src/lib/domain/{ausculta,ecg}.ts`, `src/lib/data/{ausculta,ecg}/**`, `src/lib/repository/{ausculta,ecg}.ts`, `src/components/ferramentas/{ausculta,ecg}/**`, `src/app/ferramentas/{ausculta,ecg}/**`, `tests/{ausculta,ecg}.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Semiologia/HA e Cardiologia 100% interativas.
- **Aceite (Given/When/Then):** *Given* `/ferramentas/ausculta`, *When* tocar no foco mitral, *Then* toca áudio + anima fonocardiograma sincronizado e permite modo quiz; *Given* `/ferramentas/ecg`, *When* arrastar o paquímetro entre duas ondas R, *Then* exibe intervalo em ms e FC em bpm com precisão.
- **Testes/comandos:** `npm run check`, `npm run build`, inspeção desktop/mobile.
- **Branch:** `wp-011-lab-ausculta-ecg` | **Commit:** `feat(ha): cria Laboratorios de Ausculta Cardiaca/Pulmonar e ECG 12 derivacoes`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-011) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #1-#2).
Execute o WP-011 na branch `wp-011-lab-ausculta-ecg`: construa `/ferramentas/ausculta` (tórax interativo + fonocardiograma + áudio CC BY/Web Audio + quiz) e `/ferramentas/ecg` (papel milimetrado + paquímetro digital + PTB-XL CC BY 4.0 + quiz), integrados ao `study-log` e com estética Córtex v2. Rode `npm run check`.
```

#### WP-012 — Simuladores de Fisiologia Dinâmica (Cardio, Respiratório, Neuro & Renal)
- **Fase:** 2 | **Prioridade:** P0 | **Esforço:** G (22h) | **Impacto:** Altíssimo (ensina mecanismos reais, não decoreba)
- **Objetivo e por que importa:** Criar `/ferramentas/fisiologia` com 4 bancadas matemáticas interativas 100% próprias: **(1) Cardio** (Curva Pressão-Volume + Wiggers variando pré-carga/pós-carga/contratilidade); **(2) Respiratório** (Espirometria obstrutivo/restritivo + Curva da Hemoglobina/efeito Bohr); **(3) Neuro** (Potencial de Ação + canais Na⁺/K⁺/Ca²⁺); **(4) Renal** (Néfron interativo + sítio de ação dos diuréticos), com presets patológicos e modo desafio.
- **Escopo (dentro):** Modelos puros em `src/lib/domain/fisiologia/*.ts` (100% testados), UI interativa com sliders e gráficos responsivos em `src/components/ferramentas/fisiologia/**`, `/ferramentas/fisiologia`.
- **PODE modificar:** `src/lib/domain/fisiologia/**`, `src/components/ferramentas/fisiologia/**`, `src/app/ferramentas/fisiologia/**`, `tests/fisiologia.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Fisiologia do 2º–4º período 100% autoral.
- **Aceite (Given/When/Then):** *Given* bancada Cardio, *When* reduzir contratilidade (preset ICC sistólica), *Then* o loop Pressão-Volume desloca para direita com redução clara do volume sistólico e fração de ejeção calculada; *Given* bancada Respiratória, *When* baixar pH para 7,20, *Then* curva de dissociação desloca para a direita (aumento de P50).
- **Testes/comandos:** `npm run check`, `tests/fisiologia.test.ts`.
- **Branch:** `wp-012-lab-fisiologia` | **Commit:** `feat(fisiologia): cria 4 simuladores dinamicos (cardio, resp, neuro e renal)`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-012) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #3).
Execute o WP-012 na branch `wp-012-lab-fisiologia`: construa `/ferramentas/fisiologia` com as 4 bancadas matemáticas interativas (Cardio PV/Wiggers, Resp Espirometria/Bohr, Neuro Potencial de Ação, Renal Néfron/Diuréticos) 100% próprias com testes unitários dos modelos em `tests/fisiologia.test.ts`. Rode `npm run check`.
```

#### WP-013 — Mapa Metabólico Interativo & Simulador de Vias (Bioquímica)
- **Fase:** 2 | **Prioridade:** P1 | **Esforço:** M (16h) | **Impacto:** Alto (resolve a maior dor de Bioquímica)
- **Objetivo e por que importa:** Criar `/ferramentas/bioquimica`: grafo interativo integrando Glicólise, Gliconeogênese, Pentoses, Krebs, Cadeia Respiratória, Beta-oxidação, Cetogênese e Ciclo da Ureia, com estados metabólicos (*Pós-prandial · Jejum 12h · Jejum 72h · Exercício · DM1*), saldo de ATP/NADH, enzimas-chave e modo *"Simule o bloqueio enzimático"*.
- **PODE modificar:** `src/lib/domain/bioquimica.ts`, `src/lib/data/bioquimica/**`, `src/lib/repository/bioquimica.ts`, `src/components/ferramentas/bioquimica/**`, `src/app/ferramentas/bioquimica/**`, `tests/bioquimica.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Bioquímica M1/M2 interativa.
- **Aceite (Given/When/Then):** *Given* modo `Jejum 72h`, *When* selecionado, *Then* acende Gliconeogênese, Beta-oxidação e Cetogênese, apaga Glicólise hepática e destaca ativação hormonal por Glucagon.
- **Testes/comandos:** `npm run check`, `tests/bioquimica.test.ts`.
- **Branch:** `wp-013-lab-bioquimica` | **Commit:** `feat(bioquimica): cria Mapa Metabolico Interativo com simulador de estados`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-013) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #4).
Execute o WP-013 na branch `wp-013-lab-bioquimica`: construa `/ferramentas/bioquimica` com grafo metabólico interativo, presets de estado fisiológico, saldo energético e bloqueio enzimático. Rode `npm run check`.
```

#### WP-014 — Laboratório de Parasitologia & Bancada de Microbiologia/Imunologia (CDC PHIL DP)
- **Fase:** 2 | **Prioridade:** P1 | **Esforço:** G (20h) | **Impacto:** Alto (substitui 100% Tortora e figuras de parasito)
- **Objetivo e por que importa:** Criar (1) `/ferramentas/parasitologia`: atlas comparativo lado a lado de ovos/cistos/trofozoítos (**CDC PHIL/DPDx Domínio Público**), **ciclos biológicos interativos** em SVG próprio (forma infectante, diagnóstica, vetor, ponto de bloqueio terapêutico) e quiz prático; (2) `/ferramentas/microbiologia`: **bancada diagnóstica interativa** (Gram → Catalase → Coagulase → Hemólise → Cultura), diagramas virais SVG próprios (substituindo `virus.json` do Tortora!) e **interpretador de sorologia (Hepatite B/HIV/Sífilis)** + cascata do complemento.
- **PODE modificar:** `src/lib/domain/{parasitologia,microbiologia}.ts`, `src/lib/data/{parasitologia,microbiologia}/**`, `src/lib/repository/{parasitologia,microbiologia}.ts`, `src/components/ferramentas/{parasitologia,microbiologia}/**`, `src/app/ferramentas/{parasitologia,microbiologia}/**`, `tests/{parasitologia,microbiologia}.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Parasitologia + Microbiologia + Imunologia 100% limpas.
- **Aceite (Given/When/Then):** *Given* `/ferramentas/microbiologia`, *When* executar Gram (+) → Cocos em cacho → Catalase (+) → Coagulase (+), *Then* identifica *S. aureus* com explicação e antibiótico empírico; *Given* sorologia HBsAg(−) Anti-HBs(+) Anti-HBc(−), *Then* corrige como "Imunidade vacinal".
- **Testes/comandos:** `npm run check`, `tests/{parasitologia,microbiologia}.test.ts`.
- **Branch:** `wp-014-lab-parasito-micro-imuno` | **Commit:** `feat(labs): cria Laboratorios de Parasitologia, Microbiologia e Imunologia`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-014) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #5-#6).
Execute o WP-014 na branch `wp-014-lab-parasito-micro-imuno`: construa `/ferramentas/parasitologia` (comparador + ciclos SVG próprios + CDC PHIL DP) e `/ferramentas/microbiologia` (bancada de testes + vírus SVG próprios + sorologia). Rode `npm run check`.
```

#### WP-015 — Laboratório de Farmacologia (Simulador PK/PD, SNA & Espectro Antimicrobiano)
- **Fase:** 2 | **Prioridade:** P1 | **Esforço:** M (18h) | **Impacto:** Alto (conecta ciclo básico ao clínico)
- **Objetivo e por que importa:** Criar `/ferramentas/farmacologia` 100% próprio: **(1) Simulador PK/PD** (curva concentração plasmática × tempo variando dose, intervalo, $t_{1/2}$, clearance renal e dose de ataque mostrando janela terapêutica e *steady-state*); **(2) Simulador do Sistema Nervoso Autônomo (SNA)** (aplique fármacos adrenérgicos/colinérgicos e veja efeito nos 6 órgãos-alvo + receptores $\alpha_1,\alpha_2,\beta_1,\beta_2,M_2,M_3$); **(3) Matriz interativa de Espectro Antimicrobiano & Interações**.
- **PODE modificar:** `src/lib/domain/farmacologia.ts`, `src/lib/data/farmacologia/**`, `src/lib/repository/farmacologia.ts`, `src/components/ferramentas/farmacologia/**`, `src/app/ferramentas/farmacologia/**`, `tests/farmacologia.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Farmacologia 100% interativa.
- **Aceite (Given/When/Then):** *Given* simulador PK/PD com $t_{1/2} = 8\text{ h}$, *When* ativar "Dose de ataque", *Then* curva atinge janela terapêutica na 1ª dose em vez de ~32–40h; *Given* SNA com Atropina, *Then* mostra midríase, taquicardia e redução de secreções por bloqueio muscarínico.
- **Testes/comandos:** `npm run check`, `tests/farmacologia.test.ts`.
- **Branch:** `wp-015-lab-farmacologia` | **Commit:** `feat(farmacologia): cria simulador PK/PD, SNA e matriz antimicrobiana`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-015) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #7).
Execute o WP-015 na branch `wp-015-lab-farmacologia`: construa `/ferramentas/farmacologia` com simulador PK/PD, simulador do SNA e espectro antimicrobiano, 100% testados em `tests/farmacologia.test.ts`. Rode `npm run check`.
```

#### WP-016 — Laboratório de Patologia Split-Screen (GTEx × TCGA) & Visualizador de Radiologia (RX/TC)
- **Fase:** 2 | **Prioridade:** P1 | **Esforço:** G (22h) | **Impacto:** Altíssimo (ponte ciclo básico → clínico)
- **Objetivo e por que importa:** Criar (1) `/ferramentas/patologia`: modo **Split-Screen no Microscópio OpenSeadragon** comparando tecido normal (GTEx CC BY 4.0) vs. patológico (TCGA CC BY 3.0) com anotações de necrose, inflamação e neoplasias; (2) `/ferramentas/radiologia`: **PACS leve no navegador** com controle de janela/contraste (*Window/Level*), zoom, scroll de fatias e modo *"Aponte o achado"* usando **NIH ChestX-ray14 (CC0)** e **NCI IDC/TCIA (CC BY 4.0)**, conectado ao Atlas 3D.
- **PODE modificar:** `src/lib/domain/{patologia,radiologia}.ts`, `src/lib/data/{patologia,radiologia}/**`, `src/lib/repository/{patologia,radiologia}.ts`, `src/components/ferramentas/{patologia,radiologia}/**`, `src/app/ferramentas/{patologia,radiologia}/**`, `tests/{patologia,radiologia}.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006`, `WP-010` | **Destrava:** Patologia e Radiologia integradas ao 3D.
- **Aceite (Given/When/Then):** *Given* `/ferramentas/radiologia`, *When* ajustar brilho/contraste (Window/Level) e clicar no achado, *Then* corrige distância do alvo e exibe overlay educativo com crédito CC0/CC BY.
- **Testes/comandos:** `npm run check`, `tests/{patologia,radiologia}.test.ts`.
- **Branch:** `wp-016-lab-patologia-radiologia` | **Commit:** `feat(diagnostico): cria Lab de Patologia Split-Screen e Visualizador de Radiologia`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-016) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #8-#9).
Execute o WP-016 na branch `wp-016-lab-patologia-radiologia`: construa `/ferramentas/patologia` (split-screen GTEx/TCGA) e `/ferramentas/radiologia` (PACS leve Window/Level + modo "Aponte o achado" com NIH CC0 / IDC CC BY). Rode `npm run check`.
```

#### WP-017 — Bancada de Exames Laboratoriais (Gasometria/Hemograma) & Modo Casos Clínicos Passo a Passo
- **Fase:** 2 | **Prioridade:** P0 | **Esforço:** G (22h) | **Impacto:** Altíssimo (utilidade diária do 3º ao 6º ano)
- **Objetivo e por que importa:** Criar (1) `/ferramentas/exames`: gerador procedural infinito de **Gasometria Arterial** (pH, PaCO₂, HCO₃⁻, Ânion Gap, Winter, Delta-Delta com correção guiada passo a passo) + **Interpretador de Hemograma, Função Renal/Hepática e Líquor**; (2) `/casos` e `/casos/[slug]`: **Casos Clínicos Passo a Passo** (Anamnese → Exame Físico → Exames → Hipóteses → Conduta) com links diretos para 3D, Ausculta, ECG, Radiologia e Histologia.
- **PODE modificar:** `src/lib/domain/{exames-lab,clinical-cases}.ts`, `src/lib/data/casos/**`, `src/lib/repository/cases.ts`, `src/components/ferramentas/exames/**`, `src/components/casos/**`, `src/app/ferramentas/exames/**`, `src/app/casos/**`, `tests/{exames-lab,clinical-cases}.test.ts`.
- **NÃO pode tocar:** `src/app/globals.css`, `src/lib/auth.ts`, outros laboratórios.
- **Dependências:** `WP-005`, `WP-006` | **Destrava:** Ciclo Clínico e Internato no Atlas.
- **Aceite (Given/When/Then):** *Given* gasometria gerada (`pH 7,22, PaCO₂ 24, HCO₃⁻ 10, Na 140, Cl 102`), *When* calcular no modo guiado, *Then* valida "Acidose metabólica com Ânion Gap aumentado (28) e compensação respiratória adequada pela fórmula de Winter (23 ± 2)"; *Given* `/casos/[slug]`, *Then* conclui as 5 etapas e integra ao `study-log`.
- **Testes/comandos:** `npm run check`, `tests/{exames-lab,clinical-cases}.test.ts`.
- **Branch:** `wp-017-lab-exames-casos-clinicos` | **Commit:** `feat(clinica): cria Bancada de Exames (Gasometria/Hemograma) e Casos Clinicos`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-017) e docs/melhoria/10-catalogo-ferramentas-por-materia.md (§3 #10).
Execute o WP-017 na branch `wp-017-lab-exames-casos-clinicos`: construa `/ferramentas/exames` (gerador procedural de gasometria/hemograma/líquor com fórmula de Winter e Ânion Gap) e `/casos` (Casos Clínicos passo a passo integrados aos laboratórios). Rode `npm run check`.
```

---

### Fase 3 — Independência Total de Livros Comerciais e Figuras de Terceiros

#### WP-018 — Prova Prática 100% Limpa (Multimodal) & Baralhos Visuais Próprios (Fim do Netter/Gartner/Moore)
- **Fase:** 3 | **Prioridade:** P0 | **Esforço:** G (22h) | **Impacto:** Crítico (elimina 100% das figuras de livros)
- **Objetivo e por que importa:** Substituir as 63 figuras de Gartner/Netter/Moore da Prova Prática por 60+ estações multimodais 100% próprias/CC BY (câmera travada no Atlas 3D, campo travado no Microscópio GTEx, Embriologia própria, ECG, RX e Parasito) e gerar baralhos visuais de Anatomia a partir de renders próprios do 3D (`tools/render-atlas.mjs`), removendo `NETTER_ONLY_AREAS` em modo comercial.
- **PODE modificar:** `src/lib/domain/practice.ts`, `src/lib/data/pratica/comercial.json` (novo), `src/lib/data/flashcards/anatomia-3d.json` (novo), `src/components/pratica/**`, `src/lib/repository/flashcards.ts`, `tools/render-atlas.mjs`, `tests/pratica-comercial.test.ts` (novo).
- **NÃO pode tocar:** `src/lib/data/pratica/mac1.json` (mantido como `restrito_turma`), `src/lib/auth.ts`.
- **Dependências:** `WP-003`, `WP-010`, `WP-011`, `WP-014`, `WP-016` | **Destrava:** Virada comercial 100% independente de editoras.
- **Aceite (Given/When/Then):** *Given* `ATLAS_CONTENT_MODE=commercial`, *When* iniciar `/estudar/pratica/simulado` e `/flashcards`, *Then* 0 figuras de Netter/Gartner/Moore/Tortora/Semiologia existem e o aluno tem 60+ estações e 300+ cartões anatômicos visuais 100% limpos.
- **Testes/comandos:** `npm run check`, `ATLAS_CONTENT_MODE=commercial npm run build`, `tests/pratica-comercial.test.ts`.
- **Branch:** `wp-018-clean-practical-and-decks` | **Commit:** `feat(pratica): cria gincana pratica multimodal e baralhos 3D 100% independentes de livros`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-018) e docs/melhoria/06-plano-conteudo-proprio-e-licencas.md.
Execute o WP-018 na branch `wp-018-clean-practical-and-decks`: crie estações práticas multimodais 100% limpas e baralhos visuais de Anatomia 3D substituindo o Netter no modo comercial. Rode `npm run check` e `ATLAS_CONTENT_MODE=commercial npm run build`.
```

#### WP-019 — Validador Editorial Automatizado (Estação E4) & Painel de Independência de Conteúdo
- **Fase:** 3 | **Prioridade:** P0 | **Esforço:** M (16h) | **Impacto:** Crítico (escala produção própria sem defeitos D1–D11)
- **Objetivo e por que importa:** Implementar `npm run resumo:validar` (Estação E4 de `docs/produto/07-linha-de-producao-resumos.md`) bloqueando defeitos D1–D11 (`provenance`, `licenseTier`, `"Figura X"`, ambiguidade D11 via `checkAnswer`), adicionar script de auditoria de completude (`npm run audit:conteudo`) reportando % de cobertura própria por disciplina e painel de fila de revisão humana no `/admin` para fechar `reviewStatus: "ok"` das 766 questões e 42 tópicos rascunho.
- **PODE modificar:** `scripts/resumos/validar.ts` (novo), `scripts/conteudo/auditar-completude.ts` (novo), `package.json`, `src/app/admin/page.tsx`, `src/components/admin/editorial-queue.tsx` (novo), `tests/resumo-validador.test.ts` (novo).
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/lib/data/**` (nunca marcar `reviewStatus: "ok"` automaticamente!).
- **Dependências:** `WP-003` | **Destrava:** Produção acelerada e auditável de 100% do conteúdo próprio.
- **Aceite (Given/When/Then):** *Given* rascunho com `"Figura 4.1"` ou sem `provenance`, *When* rodar `npm run resumo:validar`, *Then* falha indicando `D10`/`D1`; *Given* `npm run audit:conteudo`, *Then* gera matriz de completude e nota 0–100 por disciplina.
- **Testes/comandos:** `npm run check`, `npm run resumo:validar`, `npm run audit:conteudo`.
- **Branch:** `wp-019-editorial-validator-e4` | **Commit:** `feat(editorial): implementa validador E4 (D1-D11) e painel de revisao humana`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-019) e docs/produto/07-linha-de-producao-resumos.md.
Execute o WP-019 na branch `wp-019-editorial-validator-e4`: implemente `npm run resumo:validar`, `npm run audit:conteudo` e o painel de fila de revisão no `/admin` (sem alterar `reviewStatus` automaticamente). Rode `npm run check`.
```

---

### Fase 4 — Virada Comercial SaaS (Contas, Banco, Pagamentos, LGPD & Vitrine)

#### WP-020 — Supabase (Postgres + Auth + RLS) & Migração `localStorage` → Nuvem *(WP GARGALO COMERCIAL)*
- **Fase:** 4 | **Prioridade:** P0 | **Esforço:** G (28h) | **Impacto:** Crítico
- **Objetivo e por que importa:** Substituir senha compartilhada e 19 chaves `localStorage` por contas individuais (Supabase Auth: Email/Google/Magic Link + limite de 2 sessões simultâneas), Postgres com RLS rigoroso e assistente idempotente de migração `localStorage` → nuvem validado por Zod.
- **PODE modificar:** `supabase/migrations/0001_initial_schema.sql` (novo), `src/lib/supabase/**` (novo), `src/lib/sync/**` (novo), `src/middleware.ts`, `src/app/{entrar,cadastro,conta}/**`, `src/app/auth/callback/route.ts`, `src/lib/*-storage.ts`, `src/lib/{study-log,home-storage,anatomy-progress,topic-progress,focus}.ts`, `package.json`, `.env.example`, `tests/cloud-migration.test.ts`.
- **NÃO pode tocar:** `src/components/ferramentas/**`, `src/app/globals.css`.
- **Dependências:** `WP-001`, `WP-002`, `WP-009` | **Destrava:** `WP-021` a `WP-030`.
- **Aceite (Given/When/Then):** *Given* usuários A e B, *Then* RLS bloqueia leitura cruzada; *Given* dados prévios em `localStorage`, *When* logar pela 1ª vez, *Then* migra sem perda para a nuvem; *Given* 3º dispositivo simultâneo, *Then* revoga sessão mais antiga.
- **Testes/comandos:** `npm run check`, `npm run build`, `tests/cloud-migration.test.ts`.
- **Risco/Rollback:** Flag `ATLAS_AUTH_PROVIDER=supabase|legacy_gate`.
- **Branch:** `wp-020-supabase-auth-sync` | **Commit:** `feat(backend): integra Supabase Auth, Postgres RLS e sync na nuvem`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-020) e docs/melhoria/07-arquitetura-alvo.md.
Execute o WP-020 na branch `wp-020-supabase-auth-sync`: crie `0001_initial_schema.sql` com RLS, integre Supabase Auth (limite 2 sessões) e migração idempotente `localStorage` → Postgres validada por Zod, mantendo fallback via `ATLAS_AUTH_PROVIDER`. Rode `npm run check` e `npm run build`.
```

#### WP-021 — Multi-Tenant (Currículo Canônico + Turmas, Faculdades & Boletim Configurável)
- **Fase:** 4 | **Prioridade:** P0 | **Esforço:** G (20h) | **Impacto:** Crítico (escala para 494 escolas médicas)
- **Objetivo e por que importa:** Separar Currículo Canônico da camada de Turma (`cohorts`), permitindo criar qualquer turma grátis (`/turmas/criar`, `/turma/[slug]`) com brasão próprio, calendário de provas e fórmula de notas configurável em `grading.ts`, preservando `/turma`.
- **PODE modificar:** `src/lib/domain/{course,grading,canonical-curriculum}.ts`, `src/app/{turma,turmas,api/turmas}/**`, `src/components/cohorts/**`, `tests/cohorts.test.ts`.
- **NÃO pode tocar:** `src/lib/billing/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-020` | **Destrava:** `WP-028`, `WP-029`.
- **Aceite (Given/When/Then):** *Given* turma criada com fórmula `P1(40%)+P2(60%)`, *Then* colegas que entram pelo código veem calendário e boletim da própria faculdade.
- **Branch:** `wp-021-multi-tenant-cohorts` | **Commit:** `feat(cohorts): implementa curriculo canonico, turmas multi-tenant e boletim configuravel`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-021) e docs/melhoria/07-arquitetura-alvo.md.
Execute o WP-021 na branch `wp-021-multi-tenant-cohorts` e valide com `npm run check` e `tests/cohorts.test.ts`.
```

#### WP-022 — Pagamentos (Pix + Cartão 12×), Entitlements & Paywall Contextual
- **Fase:** 4 | **Prioridade:** P0 | **Esforço:** G (20h) | **Impacto:** Crítico (receita)
- **Objetivo e por que importa:** Integrar gateway brasileiro PCI SAQ A (Asaas/Stripe com Pix + 12×), webhooks HMAC idempotentes, matriz `entitlements.ts` (`free | pro | pro_ai | institutional`), `/conta/assinatura` e `PaywallModal` com trial de 7 dias e flag `ATLAS_PAYWALL_ENABLED`.
- **PODE modificar:** `src/lib/billing/**`, `src/lib/domain/entitlements.ts`, `src/app/api/billing/**`, `src/app/conta/assinatura/page.tsx`, `src/components/billing/**`, `tests/billing.test.ts`, `.env.example`.
- **NÃO pode tocar:** `src/components/ferramentas/**`, `src/app/globals.css`.
- **Dependências:** `WP-020` | **Destrava:** `WP-028`, `WP-030`.
- **Aceite (Given/When/Then):** *Given* webhook duplicado válido, *Then* idempotente; *Given* assinatura inválida, *Then* HTTP `401`; *Given* `ATLAS_PAYWALL_ENABLED=false`, *Then* acesso livre para piloto.
- **Branch:** `wp-022-billing-entitlements` | **Commit:** `feat(billing): integra checkout Pix/12x, webhooks idempotentes e paywall`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-022) e docs/melhoria/04-estrategia-monetizacao-crescimento.md.
Execute o WP-022 na branch `wp-022-billing-entitlements` com testes de assinatura e idempotência em `tests/billing.test.ts`. Rode `npm run check`.
```

#### WP-023 — Conformidade LGPD (Privacidade, Termos, Portabilidade & Exclusão de Conta)
- **Fase:** 4 | **Prioridade:** P0 | **Esforço:** P (10h) | **Impacto:** Crítico (obrigatório legal)
- **Objetivo e por que importa:** Criar `/privacidade`, `/termos`, `/conta/privacidade`, corrigir `/uso-responsavel`, registrar aceite versionado e implementar `GET /api/conta/exportar` e `DELETE /api/conta/excluir` (Art. 18 LGPD).
- **PODE modificar:** `src/app/{privacidade,termos,uso-responsavel,conta/privacidade}/page.tsx`, `src/app/api/conta/{exportar,excluir}/route.ts`, `tests/lgpd.test.ts`.
- **NÃO pode tocar:** `src/lib/billing/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-020`.
- **Aceite (Given/When/Then):** *Given* usuário autenticado, *When* exportar ou excluir conta, *Then* baixa JSON completo ou remove/anonimiza dados e encerra sessão.
- **Branch:** `wp-023-lgpd-compliance` | **Commit:** `feat(lgpd): adiciona privacidade, termos, exportacao e exclusao de conta`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-023) e docs/melhoria/02-auditoria-09-seguranca-privacidade.md.
Execute o WP-023 na branch `wp-023-lgpd-compliance` e valide em `tests/lgpd.test.ts` e `npm run check`.
```

#### WP-024 — Landing Page Comercial, SEO Programático (350+ Páginas), OG Images, Onboarding 60s & PWA
- **Fase:** 4 | **Prioridade:** P0 | **Esforço:** G (20h) | **Impacto:** Crítico (aquisição orgânica + ativação)
- **Objetivo e por que importa:** Abrir a vitrine pública do produto já completo (`/landing`, `/planos`), `sitemap.ts`, `robots.ts` (indexável em `commercial`), OG images dinâmicas Córtex, `manifest.ts` PWA e wizard de onboarding de 60s com 1ª interação imediata nos laboratórios.
- **PODE modificar:** `src/app/{landing,planos}/page.tsx`, `src/app/{sitemap,robots,manifest}.ts`, `src/app/opengraph-image.tsx`, `src/components/{marketing,onboarding}/**`, `src/app/layout.tsx`.
- **NÃO pode tocar:** `src/lib/auth.ts`, `src/lib/billing/**`.
- **Dependências:** `WP-018`, `WP-019`, `WP-005` | **Destrava:** Aquisição PLG e SEO.
- **Aceite (Given/When/Then):** *Given* `ATLAS_CONTENT_MODE=commercial`, *Then* `/sitemap.xml` retorna > 300 URLs limpas, OG images renderizam 1200×630 e onboarding personaliza a Home em < 60s.
- **Branch:** `wp-024-landing-seo-onboarding` | **Commit:** `feat(growth): cria landing, planos, SEO programatico, OG images, PWA e onboarding 60s`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-024) e docs/melhoria/04-estrategia-monetizacao-crescimento.md.
Execute o WP-024 na branch `wp-024-landing-seo-onboarding` e valide com `npm run check`, `npm run build` e screenshots desktop/mobile.
```

#### WP-025 — Observabilidade (Sentry, PostHog AARRR, Web Vitals RUM & Botão Reportar Erro)
- **Fase:** 4 | **Prioridade:** P1 | **Esforço:** P (8h) | **Impacto:** Alto
- **Objetivo e por que importa:** Instrumentar `trackEvent()` tipado (no-op sem chaves), Sentry, Web Vitals RUM e `ReportErrorButton` + `POST /api/reportar-erro` em todas as questões, tópicos e laboratórios.
- **PODE modificar:** `src/lib/analytics.ts`, `src/components/analytics/**`, `src/app/api/reportar-erro/route.ts`, `package.json`, `.env.example`, `tests/analytics.test.ts`.
- **NÃO pode tocar:** `src/lib/billing/**`, `src/lib/repository/**`.
- **Dependências:** `WP-020`.
- **Aceite (Given/When/Then):** 0 erros sem chaves de env; reporte de erro validado por Zod e salvo na fila.
- **Branch:** `wp-025-observability-analytics` | **Commit:** `feat(ops): adiciona analytics AARRR, Web Vitals, Sentry e reporte de erros`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-025).
Execute o WP-025 na branch `wp-025-observability-analytics` e valide com `npm run check`.
```

---

### Fase 5 — IA, Viralidade, ENAMED & Escala B2B

#### WP-026 — Plano Adaptativo Multi-Prova, Modo Retomada ("Voltei após 7d"), Anti-Burnout & Push/Calendar
- **Fase:** 5 | **Prioridade:** P1 | **Esforço:** G (20h) | **Impacto:** Altíssimo (retenção D30/D90)
- **Objetivo e por que importa:** Plano adaptativo por prova/tempo/FSRS com replanejamento automático e previsão de nota (`adaptive-plan.ts`), Modo Retomada redistribuindo cartões atrasados em 5 dias, dias de descanso planejado no streak, Web Push opt-in e feed `.ics` por token para Google Calendar.
- **PODE modificar:** `src/lib/domain/{adaptive-plan,wellbeing}.ts`, `src/components/{exam/adaptive-plan-view,wellbeing/**}.tsx`, `src/app/provas/[id]/page.tsx`, `src/app/api/{push/**,calendario/feed/[token]/route.ts}`, `tests/{adaptive-plan,wellbeing}.test.ts`.
- **NÃO pode tocar:** `src/lib/billing/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-009`, `WP-020`.
- **Aceite (Given/When/Then):** Plano respeita orçamento diário e folgas; Modo Retomada dilui 180 cartões atrasados em 5 dias sem quebra de streak.
- **Branch:** `wp-026-adaptive-plan-wellbeing` | **Commit:** `feat(retention): implementa plano adaptativo, Modo Retomada, anti-burnout e push`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-026).
Execute o WP-026 na branch `wp-026-adaptive-plan-wellbeing` e valide em `tests/{adaptive-plan,wellbeing}.test.ts` e `npm run check`.
```

#### WP-027 — Tutor IA Socrático RAG (`pgvector`), Busca Semântica & Gerador de Cards (PDF/Áudio/OCR)
- **Fase:** 5 | **Prioridade:** P0 | **Esforço:** G (30h) | **Impacto:** Altíssimo (tier Pro + IA)
- **Objetivo e por que importa:** Tutor socrático ancorado estritamente no acervo comercial limpo (citação obrigatória de fonte/página + recusa em alucinar + cache semântico + cotas por plano), busca semântica híbrida e `/estudar/importar` gerando flashcards/questões de PDF/slides/foto/áudio com tela obrigatória de revisão humana e limpeza automática de arquivos temporários no R2.
- **PODE modificar:** `supabase/migrations/0002_pgvector_ai.sql`, `scripts/ai/**`, `src/lib/ai/**`, `src/app/api/ai/**`, `src/app/estudar/importar/**`, `src/components/ai/**`, `tests/{ai-rag,ai-generator}.test.ts`.
- **NÃO pode tocar:** `src/lib/data/**`, `src/lib/billing/**`.
- **Dependências:** `WP-020`, `WP-022`.
- **Aceite (Given/When/Then):** Responde com citação verificada; recusa pergunta fora do acervo sem inventar; aplica cota do plano; apaga upload temporário após gerar rascunho.
- **Branch:** `wp-027-ai-tutor-and-generator` | **Commit:** `feat(ai): implementa tutor socratico RAG, busca semantica e gerador de estudo`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-027).
Execute o WP-027 na branch `wp-027-ai-tutor-and-generator` com flags `ATLAS_AI_TUTOR_ENABLED` e `ATLAS_AI_GENERATOR_ENABLED` e testes anti-alucinação em `tests/ai-rag.test.ts`. Rode `npm run check`.
```

#### WP-028 — Viralidade & Social (Desafio Diário Stories, Turma Viral, Indique e Ganhe, Duelos 1×1 & Wrapped)
- **Fase:** 5 | **Prioridade:** P0 | **Esforço:** G (28h) | **Impacto:** Altíssimo (motor de crescimento K ≥ 0,30)
- **Objetivo e por que importa:** Implementar `/desafio` (Desafio Diário 3D/Microscópio/ECG jogável sem login + card 9:16 Stories), barra de desconto coletivo da turma (15 alunos 20% OFF / 30 alunos 35% OFF), `/convite/[code]` (14 dias bilaterais com antifraude), `/duelos` 1×1 via link de WhatsApp, ranking saudável opt-in e `/wrapped` semestral.
- **PODE modificar:** `supabase/migrations/0003_growth_social.sql`, `src/lib/domain/{daily-challenge,referrals}.ts`, `src/app/{desafio,convite,duelos,wrapped,api/og/desafio,api/referrals,api/duelos}/**`, `src/components/{desafio,social,cohorts/group-discount-bar.tsx}/**`, `tests/{daily-challenge,referrals,social}.test.ts`.
- **NÃO pode tocar:** `src/lib/ai/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-021`, `WP-022`.
- **Aceite (Given/When/Then):** Seed diário determinístico sem vazamento de resposta; card 9:16 sem spoiler; rejeição de auto-indicação; desconto automático no checkout ao atingir 15 membros.
- **Branch:** `wp-028-viral-social-loops` | **Commit:** `feat(growth): cria Desafio Diario, Turma Viral, Indique e Ganhe, Duelos e Wrapped`
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-028) e docs/melhoria/04-estrategia-monetizacao-crescimento.md.
Execute o WP-028 na branch `wp-028-viral-social-loops` e valide com `npm run check` e `tests/{daily-challenge,referrals,social}.test.ts`.
```

#### WP-029 — Trilha ENAMED (Lei nº 15.527/2026), Comunidade Q&A & Painel B2B Ligas/Professores
- **Fase:** 5 | **Prioridade:** P1 | **Esforço:** G (26h) | **Impacto:** Altíssimo (3º–6º ano + B2B2C)
- **Objetivo e por que importa:** Criar `/enamed` (4º e 6º ano com matriz INEP e percentil nacional), comentários/Q&A moderados por questão com selo Monitor, e `/institucional` para Ligas Acadêmicas, Monitores e Faculdades (provas de admissão de liga, analytics com k-anonimato ≥ 5 alunos e certificados verificáveis).
- **PODE modificar:** `supabase/migrations/0004_enamed_b2b.sql`, `src/app/{enamed,institucional,api/questoes/[id]/comentarios,api/institucional}/**`, `src/components/{enamed,b2b,exam/question-comments.tsx}/**`, `tests/{enamed,b2b}.test.ts`.
- **NÃO pode tocar:** `src/lib/ai/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-021`, `WP-022`.
- **Aceite (Given/When/Then):** Simulado ENAMED respeita distribuição por grande área; analytics B2B oculta grupos < 5 alunos (LGPD).
- **Branch:** `wp-029-enamed-qa-b2b` | **Commit:** `feat(b2b): cria trilha ENAMED, Q&A em questoes e painel de ligas/professores`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-029).
Execute o WP-029 na branch `wp-029-enamed-qa-b2b` e valide em `tests/{enamed,b2b}.test.ts` e `npm run check`.
```

#### WP-030 — Marketplace Curado (70/30), Import/Export Anki `.apkg` & Modo Offline Real (IndexedDB)
- **Fase:** 5 | **Prioridade:** P1 | **Esforço:** G (24h) | **Impacto:** Altíssimo (escala conteúdo + uso no hospital)
- **Objetivo e por que importa:** Criar `/marketplace` com curadoria obrigatória, declaração de originalidade e takedown de IP; import/export `.apkg` completo sem lock-in; e Service Worker + fila delta idempotente em IndexedDB (`src/lib/offline/idb-sync.ts`) para estudar sem internet no transporte/hospital.
- **PODE modificar:** `supabase/migrations/0005_marketplace.sql`, `src/lib/{anki,offline}/**`, `public/sw.js`, `src/app/{marketplace,api/marketplace}/**`, `src/components/marketplace/**`, `tests/{anki-marketplace,offline-sync}.test.ts`.
- **NÃO pode tocar:** `src/lib/ai/**`, `src/components/ferramentas/**`.
- **Dependências:** `WP-020`, `WP-022`.
- **Aceite (Given/When/Then):** Round-trip `.apkg` preserva cartões/tags; 20 revisões feitas offline sincronizam sem duplicação ao reconectar; rotas `/api/billing/*` e `/api/auth/*` nunca são cacheadas no SW.
- **Branch:** `wp-030-marketplace-apkg-offline` | **Commit:** `feat(scale): cria Marketplace curado, Anki apkg e sync offline IndexedDB`
- **Prompt pronto:**
```text
Leia AGENTS.md e docs/melhoria/08-PLANO-MESTRE.md (WP-030).
Execute o WP-030 na branch `wp-030-marketplace-apkg-offline` e valide em `tests/{anki-marketplace,offline-sync}.test.ts` e `npm run check`.
```

---

#### WP-QA — QA Contínuo Pós-Onda (Regressão, E2E, Acessibilidade, Performance & Licenças)
- **Fase:** Contínua (após cada Onda 1–8) | **Prioridade:** P0 | **Esforço:** P (4h/onda) | **Impacto:** Crítico
- **Objetivo:** Validar integração de todos os WPs da onda rodando `npm run check`, `npm run format:check`, `ATLAS_CONTENT_MODE=commercial npm run build`, `npm run e2e` (desktop + mobile), auditoria de contraste/A11y e smoke visual no navegador.
- **Prompt pronto:**
```text
Leia AGENTS.md, docs/melhoria/08-PLANO-MESTRE.md (WP-QA) e docs/melhoria/09-metricas-e-definicao-de-pronto.md.
Execute a validação completa da Onda atual: rode `npm run check`, `npm run format:check`, `ATLAS_CONTENT_MODE=commercial npm run build`, `npm run e2e`, inspecione as rotas afetadas em desktop (1280×800) e mobile (393×852) nos temas claro e escuro e emita parecer APROVADO/BLOQUEADO com evidências.
```

---

## 4. Governança de Execução Paralela

- **Checklist de PR:** apenas arquivos permitidos do WP tocados; `npm run check` + `format:check` + `build` verdes; 0 imports diretos de `@/lib/data/*`; 0 ativos sem `licenseTier`; nenhuma das 55 rotas antigas quebrada; mobile `393×852` + temas claro/escuro validados.
- **Feature Flags:** `ATLAS_CONTENT_MODE`, `ATLAS_AUTH_PROVIDER`, `ATLAS_PAYWALL_ENABLED`, `ATLAS_AI_TUTOR_ENABLED`, `ATLAS_AI_GENERATOR_ENABLED`, `ATLAS_3D_MODULAR`.
- **Rollout & Rollback:** Preview Vercel → Staging (Turma Piloto) → 10% Canary → 100% Produção; desligamento instantâneo via flag sem redeploy; migrações SQL sempre *expand-and-contract*.
