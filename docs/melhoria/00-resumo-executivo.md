# 00 — Resumo Executivo: Transformação do Atlas em SaaS Comercial de Medicina

> **Data da Auditoria:** Janeiro de 2027 · **Repositório:** `Gabriel-Rdrgs/biblioteca-virtual`
> **Regras de Execução:** [`AGENTS.md`](../../AGENTS.md) · **Execução Paralela:** [`08-PLANO-MESTRE.md`](./08-PLANO-MESTRE.md)

---

## 1. A Tese do Produto

O **Atlas** já possui, funcionando em código real (`55` rotas, `1.164` testes unitários verdes, build limpo), um conjunto de ativos interativos que **nenhum concorrente brasileiro entrega junto**: **Atlas 3D de Anatomia + Microscópio Virtual Deep Zoom + Embriologia Interativa 2D/3D (100% própria) + Tópicos com Trilhas e Esquemas SVG + Flashcards + Banco de Questões + Prova Prática + Modo Foco + Calendário**.

Em um mercado de **~300.000 estudantes de Medicina em 494 escolas brasileiras** (FMUSP, out/2025) — agora impulsionado pela **Lei nº 15.527/2026**, que tornou o **ENAMED obrigatório inclusive no 4º ano** —, o posicionamento vencedor não é competir em volume de videoaulas passivas contra SanarFlix ou Medcel, mas ser o **"Sistema Operacional de Estudo Ativo da Medicina" (AMBOSS + Complete Anatomy + Anki brasileiro)** a **R$ 34,90/mês no anual** (ou **R$ 27,90/mês via Turma**), usando a **turma de WhatsApp como canal viral de entrada**.

---

## 2. Os 10 Maiores Achados da Auditoria (Baseados em Fatos)

1. **Bloqueio jurídico total para venda no estado atual (P0):** 26 PDFs de livros comerciais, 324 fichas Netter (com 28 erros residuais de OCR), 63/64 figuras da Prova Prática (Gartner/Netter/Moore), figuras do Tortora (`virus.json`), fotos clínicas sem consentimento (`semiologia.json`, `pele.json`), 37 PDFs da turma, 8 planos do UNIEURO e marca/brasão UNIEURO impedem comercialização direta. **Solução:** `Content Licensing Gate` (`ATLAS_CONTENT_MODE=commercial`) no `repository` + substituição pelos nossos próprios motores 3D/GTEx/Embriologia.
2. **Progresso 100% preso em 19 chaves de `localStorage` e sem contas individuais (P0):** Trocar de aparelho apaga todo o histórico do aluno (inclusive tokens de edição dos baralhos da turma). Manifestos R2 (`catalog-store.ts`, `flashcard-store.ts`) sofrem de *race condition* (lost update) em serverless sem ETag.
3. **Vulnerabilidades de segurança e LGPD (P0):** `npm audit --omit=dev` aponta **1 CVE crítico** (`next@15.1.7` / `15.5.25`) e **4 altos** (`postcss`, `sharp`, `source-map-js`, `zod`); `src/lib/auth.ts:35` permite escalação de privilégio para admin se `ATLAS_COOKIE_SECRET` estiver vazia (fallback para `ATLAS_SENHA_TURMA`); 0 rate limiting; open redirect `/\evil.com`; 0 headers de segurança globais; `/uso-responsavel` contradiz a coleta real de `author` em baralhos; faltam `/privacidade`, `/termos` e fluxo Art. 18 LGPD.
4. **Fronteira de dados violada em 37 arquivos e 0 testes em segurança/APIs (P0):** 25 páginas e 12 componentes importam `@/lib/data/*` diretamente (dívida cresceu de ~31 para 37), sem `no-restricted-imports` no ESLint. `auth.ts`, `middleware.ts`, `lib/admin/*` e 26 de 27 rotas `/api/*` têm **0 testes unitários**, e o CI não roda `next build` nem `e2e`.
5. **Produto invisível para aquisição (SEO = 0) e sem onboarding (P0):** Produção redireciona `/` → `/entrar` com `<meta name="robots" content="noindex">`, bloqueando 350+ páginas de anatomia/histologia/tópicos que poderiam atrair dezenas de milhares de buscas mensais. Não há landing page nem onboarding de 60s.
6. **Qualidade de conteúdo heterogênea (nota média 58,1/100):** `AES-1` (82), `IESCG-1` (82) e `Embriologia` (84) são excelentes, mas **94,2% das questões (766/813) não têm `reviewStatus: "ok"`**, **29,5% (240/813) não têm `provenance`**, **39,6% dos tópicos (42/106) são rascunhos**, e `HA-1`, `HM-1` e `AES-3` têm 0 tópicos e 0 questões.
7. **Segmentação de histologia falha em 37,3% das estruturas (P1):** Nos 26 relatórios em `scripts/histologia/segmentar/relatorios/`, **31 de 83 estruturas** têm aderência fraca ou gap negativo vs. controle aleatório (19 negativas) e `aorta/adiposo` tem **0 peças detectadas**.
8. **Motores pedagógicos estáticos e desconectados (P0/P1):** Leitner fixo (bug em `quase` na caixa 5, `lapses` sem uso) desconectado do SRS de Anatomia 3D; `Estudar Agora` ignora 3D/Histologia/Prática; `readiness.ts` premia tempo passivo de cronômetro (15%) e ignora decaimento temporal.
9. **Defeitos visuais/A11y/UX fáceis de corrigir (Quick Wins):** `/embriologia` (100% limpa, 30,67 MB de assets) está escondida como `"em breve"` em `study-nav.tsx:151`; `text-gold` sobre fundo claro tem contraste **1.92:1** (56 usos) e `--ink-faint` **3.47:1**; `MobileNav` oclui o `<footer>` no celular; botão "Sair" aparece na tela `/entrar` em produção; busca global ignora tópicos, 3D, histologia, flashcards e questões.
10. **Performance e custo de banda na Vercel (P1):** 35/55 páginas usam `force-dynamic`; `z-anatomy.meshopt.glb` pesa **8,99 MB** (~5,1s de carga); `public/` acumula **61 MB** de mídia estática que deve ir para Cloudflare R2 CDN (egress US$ 0); dependência `motion` está morta no `package.json`.

---

## 3. As 10 Maiores Apostas Comerciais (Alto RICE)

1. **Desafio 3D & Microscópio do Dia (RICE 25,8)** — hábito de 60s + card 9:16 Córtex para Instagram Stories.
2. **Link Viral da Turma com Desconto Progressivo (RICE 20,5)** — calendário no WhatsApp + 20%–35% OFF coletivo.
3. **SEO Programático de 350+ Fichas 3D, Nervos e Lâminas (RICE 17,3)** — aquisição orgânica com CAC ~R$ 0.
4. **FSRS v5 Unificado (`ts-fsrs`) (RICE 14,8)** — 25% menos revisões, 1 fila única (Cards + 3D + Lâminas + Erros).
5. **Indique e Ganhe Bilateral (RICE 14,6)** — 14 dias Pro grátis para ambos após 1ª sessão.
6. **Plano Adaptativo Multi-Prova + Previsão de Nota (RICE 11,3)** — resolve a dor da véspera de prova.
7. **Prova Prática 100% Limpa (3D + GTEx + Embriologia) (RICE 5,9)** — diferencial inigualável e 100% vendável.
8. **Tutor IA Socrático RAG com Citação de Fonte (RICE 7,7) + Gerador de Cards de PDF/Aula (RICE 6,7)** — motor do tier Pro + IA (R$ 54,90/mês).
9. **Trilha ENAMED 4º/6º Ano + Casos Clínicos (RICE 5,1)** — captura alunos do ciclo clínico e internato.
10. **Painel B2B Ligas/Faculdades + Marketplace Curado 70/30** — escala cobertura nacional para as 494 escolas sem custo editorial linear.

---

## 4. Principais Riscos e Mitigações

- **Risco Jurídico (IP / ShareAlike / LGPD):** Mitigado pelo `Content Licensing Gate` (`WP-003`), substituição total de figuras de editoras (`WP-017`), conformidade explícita CC BY-SA (links + download dos derivados + troca das 4 lâminas SA por GTEx), conformidade LGPD (`WP-015`) e **revisão formal recomendada por advogado de IP/Direito Digital antes da cobrança**.
- **Risco de Margem com IA:** Mitigado por roteamento de modelos leves (Flash), cache semântico e cotas rígidas por plano (`WP-019`, `WP-020`), mantendo margem bruta ≥ 72%.
- **Risco de Conflito entre Agentes Paralelos:** Mitigado pelas fronteiras explícitas de arquivos permitidos/proibidos em cada WP (`08-PLANO-MESTRE.md`), execução em 8 Ondas com `WP-QA` entre ondas e governança via `AGENTS.md`.

---

## 5. Roadmap em 1 Página (Excelência & Independência Total → Virada Comercial)

```text
FASE 0 (Fundações)         │ Segurança/CVEs (WP-001), Fechar Repository (WP-002), Licensing Gate (WP-003), CI+Testes (WP-004)
FASE 1 (Polimento & Core)  │ Córtex v2 2026/27 + WCAG AA + Logo (WP-005), UX/Embriologia (WP-006), Perf/R2 (WP-007), Cmd+K (WP-008), FSRS v5 (WP-009), 3D Sistemas + Histo v2 + Embrio v2 (WP-010)
FASE 2 (Labs da Graduação) │ Ausculta & ECG (WP-011), Fisiologia Dinâmica (WP-012), Bioquímica Metabólica (WP-013), Parasito & Micro/Imuno (WP-014), Farmacologia PK/PD/SNA (WP-015), Patologia Split-Screen & Radiologia (WP-016), Exames Lab & Casos Clínicos (WP-017)
FASE 3 (100% Independente) │ Prova Prática 100% Limpa + Baralhos 3D / Fim do Netter (WP-018), Validador E4 + Fechamento Conteúdo Próprio (WP-019)
FASE 4 (Virada Comercial)  │ Supabase Auth/RLS/Sync (WP-020), Multi-Tenant Turmas (WP-021), Billing Pix/12x (WP-022), LGPD (WP-023), Landing/SEO/Onboarding 60s (WP-024), Observabilidade (WP-025)
FASE 5 (IA, Viral & B2B)   │ Plano Adaptativo/Retomada (WP-026), IA Socrática RAG + Gerador (WP-027), Desafio Stories/Turma Viral/Duelos/Wrapped (WP-028), ENAMED/Q&A/B2B Ligas (WP-029), Marketplace/.apkg/Offline (WP-030)
```

---

## 6. Índice Completo da Documentação (`docs/melhoria/`)

| Documento | Conteúdo |
|---|---|
| [`00-resumo-executivo.md`](./00-resumo-executivo.md) | Este documento — tese, top 10 achados, top 10 apostas, riscos e roadmap |
| [`01-inventario-funcionalidades.md`](./01-inventario-funcionalidades.md) | Inventário de todas as 35 funcionalidades (rotas, arquivos, maturidade, testes, risco, valor) |
| [`02-auditoria-01-produto-mercado.md`](./02-auditoria-01-produto-mercado.md) | Produto, TAM/ENAMED, JTBD por fase e posicionamento |
| [`02-auditoria-02-design-identidade.md`](./02-auditoria-02-design-identidade.md) | Identidade Córtex, marca própria vs. brasão UNIEURO e 547 cores hardcoded |
| [`02-auditoria-03-ui.md`](./02-auditoria-03-ui.md) | Primitivos UI, 4 modais customizados, `MobileNav`, Design System |
| [`02-auditoria-04-ux.md`](./02-auditoria-04-ux.md) | 5 jornadas críticas, busca, `/embriologia`, atalhos e mobile |
| [`02-auditoria-05-acessibilidade.md`](./02-auditoria-05-acessibilidade.md) | WCAG 2.2 AA, cálculo real de contraste, foco, movimento e daltonismo |
| [`02-auditoria-06-desempenho.md`](./02-auditoria-06-desempenho.md) | Build metrics (103–180 kB), 61 MB em `public/`, GLB 9 MB, ISR e R2 CDN |
| [`02-auditoria-07-arquitetura-codigo.md`](./02-auditoria-07-arquitetura-codigo.md) | 37 violações de fronteira, monolitos, 0 testes auth/API e CI |
| [`02-auditoria-08-dados-backend.md`](./02-auditoria-08-dados-backend.md) | 19 chaves `localStorage`, race condition R2 e plano Postgres/Supabase |
| [`02-auditoria-09-seguranca-privacidade.md`](./02-auditoria-09-seguranca-privacidade.md) | CVEs `npm audit`, escalação HMAC, rate limit, CSP, open redirect, LGPD e PCI |
| [`02-auditoria-10-qualidade-conteudo.md`](./02-auditoria-10-qualidade-conteudo.md) | Rubrica 0–100 por disciplina, 28 erros OCR Netter, 37,3% contornos histologia ruins |
| [`02-auditoria-11-pedagogia-aprendizagem.md`](./02-auditoria-11-pedagogia-aprendizagem.md) | Leitner vs. FSRS v5, SRS duplo, plano linear, prontidão e anti-burnout |
| [`02-auditoria-12-conteudo-legal-licencas.md`](./02-auditoria-12-conteudo-legal-licencas.md) | Matriz legal completa, CC BY-SA (ShareAlike), `CREDITS.md` e Content Licensing Gate |
| [`02-auditoria-13-crescimento-monetizacao.md`](./02-auditoria-13-crescimento-monetizacao.md) | Funil AARRR, SEO bloqueado, OG images e loops virais |
| [`02-auditoria-14-operacoes-custos.md`](./02-auditoria-14-operacoes-custos.md) | Custos infra/IA, egress Vercel vs. R2 e unit economics (LTV/CAC) |
| [`03-analise-competitiva.md`](./03-analise-competitiva.md) | Comparativo com 10 concorrentes (SanarFlix, MEDsimple, Medcel, AMBOSS, Kenhub, Complete Anatomy, Rolandic AI, Anki, etc.) |
| [`04-estrategia-monetizacao-crescimento.md`](./04-estrategia-monetizacao-crescimento.md) | Planos em BRL, paywall, 4 loops virais e projeção de 12 meses |
| [`05-ideias-priorizadas.md`](./05-ideias-priorizadas.md) | 7 Quick Wins (< 1 semana) + 44 ideias pontuadas com RICE explícito |
| [`06-plano-conteudo-proprio-e-licencas.md`](./06-plano-conteudo-proprio-e-licencas.md) | Plano priorizado de substituição de ativos restritos e cronograma editorial Q1–Q4 |
| [`07-arquitetura-alvo.md`](./07-arquitetura-alvo.md) | Diagramas Mermaid (Arquitetura + ER), 7 ADRs, RLS e migração sem quebrar rotas |
| [`08-PLANO-MESTRE.md`](./08-PLANO-MESTRE.md) | **Plano Mestre** reordenado (Excelência & Independência → Virada Comercial): 30 WPs + `WP-QA`, 8 ondas e prompts copiáveis |
| [`09-metricas-e-definicao-de-pronto.md`](./09-metricas-e-definicao-de-pronto.md) | KPIs de engenharia e negócio + DoD de código e conteúdo |
| [`10-catalogo-ferramentas-por-materia.md`](./10-catalogo-ferramentas-por-materia.md) | **Catálogo Completo de 14 Laboratórios Interativos** para todas as matérias da graduação + Direção Visual 2026/2027 |
| [`AGENTS.md`](../../AGENTS.md) | Regras consolidadas de operação para agentes paralelos e humanos |
