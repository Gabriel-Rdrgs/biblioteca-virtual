# 09 — Métricas, KPIs e Definição de Pronto (DoD)

> **Navegação:** [← Plano Mestre](./08-PLANO-MESTRE.md) · [Resumo Executivo](./00-resumo-executivo.md) · [AGENTS.md](../../AGENTS.md)

## 1. KPIs de Engenharia (Metas Obrigatórias de Release)

| Categoria | Métrica | Estado Atual (Jan/2027) | Meta Fase 1 (Beta) | Meta Fase 2+ (Escala) | Como Medir |
|---|---|---:|---:|---:|---|
| **Core Web Vitals** | LCP (mobile 4G) | Não medido (~2,5s prod / 5,1s 3D) | **< 2,5 s** | **< 1,8 s** | Lighthouse CI + RUM Web Vitals |
| **Core Web Vitals** | INP | Não medido | **< 200 ms** | **< 120 ms** | RUM Web Vitals |
| **Core Web Vitals** | CLS | Não medido | **< 0,10** | **< 0,05** | Lighthouse CI + RUM |
| **Lighthouse** | Performance / A11y / Best Practices / SEO | Não medido | **≥ 90** (todos) | **≥ 95** (A11y/SEO/BP) | Lighthouse CI em PRs |
| **Bundle** | First Load JS (rotas comuns / pesadas) | 103–180 kB | **≤ 145 kB** | **≤ 130 kB** | `next build` |
| **Qualidade** | Cobertura de testes unitários (`src/lib/`) | Sem métrica (0% auth/API) | **≥ 75%** | **≥ 85%** (100% auth/billing/RLS) | Vitest `--coverage` |
| **Qualidade** | Violações de fronteira `@/lib/data` | 37 arquivos | **0** | **0** (travado no ESLint) | `npm run lint` |
| **Segurança** | CVEs críticos/altos em produção | 1 crítico, 4 altos | **0 críticos / 0 altos** | **0 críticos / 0 altos** | `npm audit --omit=dev` no CI |
| **Confiabilidade** | Uptime API & Taxa de erro 5xx | Sem monitoramento | **≥ 99,5% / < 0,5%** | **≥ 99,9% / < 0,1%** | Sentry + Uptime check |
| **Editorial** | Questões comerciais com `reviewStatus: "ok"` | 5,8% (47/813) | **≥ 50%** | **100%** | Script de auditoria / CMS |
| **Editorial** | Contornos histologia com gap positivo | 62,7% (52/83) | **≥ 90%** | **≥ 95%** (0 com 0 peças) | Relatórios Python + `tests/histology.test.ts` |

## 2. KPIs de Produto e Negócio (SaaS)

| Etapa | Métrica | Meta M3 (Beta) | Meta M6 | Meta M12 (Escala) |
|---|---|---:|---:|---:|
| **Aquisição** | Visitantes orgânicos/mês (SEO + Viral) | 3.000 | 25.000 | 120.000 |
| **Ativação** | % novos cadastros que completam 1ª sessão (3D/cards/questões) em 24h | ≥ 50% | ≥ 60% | ≥ 65% |
| **Engajamento** | DAU / MAU (stickiness) | ≥ 25% | ≥ 32% | ≥ 38% |
| **Retenção** | Retenção D7 / D30 / D90 (coorte ativa) | 40% / 25% / — | 48% / 35% / 20% | 55% / 42% / 28% |
| **Viralidade** | K-factor (convites + turmas + Desafio do Dia) | ≥ 0,20 | ≥ 0,30 | ≥ 0,40 |
| **Monetização** | Conversão Free/Trial → Pagante | ≥ 7% | ≥ 8% | ≥ 9% |
| **Receita** | MRR (BRL) | R$ 4.200 | R$ 23.400 | R$ 175.500 |
| **Saúde Financeira** | Churn mensal (pagantes) | ≤ 6% | ≤ 5% | ≤ 4% |
| **Saúde Financeira** | LTV / CAC e Margem Bruta | > 3× / ≥ 75% | > 5× / ≥ 75% | > 6× / ≥ 78% |
| **Satisfação** | NPS (Net Promoter Score) | ≥ 50 | ≥ 55 | ≥ 65 |

## 3. Definição de Pronto (DoD) Global

### DoD de Código / Pacote de Trabalho (WP)
1. **Qualidade automatizada:** `npm run check` (`typecheck + lint + test`), `npm run format:check` e `npm run build` passam com 0 erros.
2. **Dual-mode limpo:** `ATLAS_CONTENT_MODE=commercial npm run build` passa e nenhum conteúdo `restrito_turma` vaza.
3. **E2E e Responsividade:** Playwright E2E das rotas afetadas passa em desktop (`1280×800`) e mobile (`393×852`), nos temas claro e escuro, com 0 erros de console.
4. **Acessibilidade:** Contraste WCAG 2.2 AA (≥ 4.5:1 texto), foco visível por teclado e landmarks preservados.
5. **Fronteira e Segurança:** 0 novos imports de `@/lib/data/*` fora de `src/lib/repository/`, validação Zod nas bordas, RLS testado em qualquer tabela nova.
6. **Documentação:** `docs/TAREFA-ATUAL.md` atualizado e walkthrough do PR com evidências.

### DoD de Conteúdo Médico Publicável (Comercial)
1. `licenseTier` explícito (`proprio | licenciado | cc_by | cc_by_sa`) — **0% NC/ND ou figura de livro comercial**.
2. `provenance` tipada obrigatória (livro/diretriz, edição e página/seção) em cada seção/questão.
3. Validador automatizado (`npm run resumo:validar`) verde (0 defeitos D1–D11).
4. Revisão científica humana concluída com `reviewStatus: "ok"` (nunca definido por IA).
5. Créditos de licença visíveis na UI e registrados em `CREDITS.md` / `/creditos`.
