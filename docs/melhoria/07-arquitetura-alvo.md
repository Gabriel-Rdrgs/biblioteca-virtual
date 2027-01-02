# 07 — Arquitetura Alvo (SaaS Multi-Tenant) e ADRs

> **Navegação:** [← Conteúdo & Licenças](./06-plano-conteudo-proprio-e-licencas.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Plano Mestre →](./08-PLANO-MESTRE.md)

## 1. Visão Arquitetural (Preservando o que Funciona)

A arquitetura alvo evolui o Atlas de um app single-tenant sem banco para um **SaaS multi-tenant escalável**, **sem reescrever o frontend nem quebrar nenhuma das 55 rotas existentes**, usando a fronteira `src/lib/repository/` como ponto de pivô.

```mermaid
flowchart TD
    subgraph Client["Cliente (Web + PWA Mobile-First)"]
        UI["Next.js 15 App Router / React 19"]
        V3D["Atlas 3D (Three.js + GLB por região)"]
        VHist["Microscópio (OpenSeadragon DZI)"]
        VEmb["Embriologia 2D/3D"]
        Offline["Sync Engine Offline (IndexedDB + Queue)"]
    end

    subgraph Edge["Borda & Segurança"]
        CDN["Vercel Edge / Cloudflare CDN"]
        MW["Middleware (Auth JWT + Tenant + Security Headers)"]
        RL["Upstash Redis (Rate Limit + Cache)"]
    end

    subgraph Backend["App & Serviços (Next.js Route Handlers / Server Actions)"]
        Repo["src/lib/repository/* (Fronteira Única + Content Licensing Gate)"]
        FSRS["Motor FSRS v5 (ts-fsrs) + Plano Adaptativo"]
        AI["Camada IA (RAG pgvector + OCR + Cotas)"]
        Pay["Billing Service (Stripe / Asaas Webhooks)"]
    end

    subgraph Storage["Persistência & Mídia"]
        PG["Supabase Postgres (RLS + pgvector + PITR)"]
        Auth["Supabase Auth (Email, Google, Magic Link, Sessões)"]
        R2["Cloudflare R2 (Egress $0: GLB, DZI, Vídeos, Sons, Uploads)"]
    end

    Client --> Edge
    Edge --> MW
    MW --> RL
    MW --> Backend
    Repo --> PG
    Repo --> R2
    MW --> Auth
    AI --> PG
    AI --> R2
    Pay --> PG
    Offline -.->|"Sync Delta Idempotente"| Backend
```

## 2. Registros de Decisão Arquitetural (ADRs)

### ADR-001: Fechar `src/lib/repository/` e Impor via ESLint
- **Decisão:** Migrar os 37 arquivos que importam `@/lib/data/*` para módulos de repositório dedicados (`anatomia.ts`, `histologia.ts`, `embriologia.ts`, `pratica.ts`, `grading.ts`) e ativar `no-restricted-imports` no `eslint.config.mjs` bloqueando `@/lib/data/*` em `src/app/` e `src/components/`.
- **Justificativa:** Garante que a troca de seeds para Postgres e o Content Licensing Gate ocorram em um único lugar, sem tocar páginas.

### ADR-002: Content Licensing Gate Obrigatório na Fronteira de Dados
- **Decisão:** Todo ativo de conteúdo carrega `licenseTier` (`proprio | licenciado | cc_by | cc_by_sa | restrito_turma`). `ATLAS_CONTENT_MODE=commercial` bloqueia `restrito_turma` no repositório e nas rotas `/api/*`.
- **Justificativa:** Separação 100% à prova de falhas entre conteúdo comercial limpo e acervo legado da turma.

### ADR-003: Supabase (Postgres + Auth + RLS + pgvector) como Backend Principal
- **Decisão:** Adotar Supabase (Postgres gerenciado + Auth + RLS + extensão `pgvector` para busca semântica e RAG) com migrações SQL versionadas em `supabase/migrations/`.
- **Justificativa:** Alinhado ao planejamento prévio (`docs/PLANO-DE-ACAO.md`), reduz complexidade operacional (1 provedor para DB, Auth, Vetores e Realtime para Duelos 1×1), com custo inicial de US$ 25/mês e PITR nativo.
- **Exceção preservada:** Malhas 3D (`.glb`), pirâmides Deep Zoom de histologia, vídeos/sprites de embriologia e sons `.mp3` ficam no **Cloudflare R2** (egress grátis). Contornos JSON de histologia permanecem versionados no Git/R2 e sincronizados por pipeline.

### ADR-004: Multi-Tenancy Híbrido (Currículo Canônico + Camada de Turma/IES)
- **Decisão:** Separar **Catálogo Canônico** (Áreas Médicas universais, Tópicos, Questões, Atlas 3D, Lâminas) da **Camada de Turma (`cohorts`)**, que mapeia o calendário de provas, disciplinas locais, fórmula de notas e brasão próprio sobre o currículo canônico.
- **Justificativa:** Permite atender tanto o aluno avulso de qualquer faculdade quanto turmas inteiras e faculdades B2B sem duplicar conteúdo.

### ADR-005: Motor Único de Repetição Espaçada (FSRS v5 via `ts-fsrs`)
- **Decisão:** Substituir Leitner (`flashcard-review.ts`) e o SRS paralelo de anatomia (`anatomy-progress.ts`) por um motor unificado **FSRS v5** (`src/lib/domain/srs-fsrs.ts`) persistido na tabela `srs_cards` (`entity_type: flashcard | anatomy | histology | error`).
- **Justificativa:** Reduz 20–30% das revisões diárias, elimina dois sistemas paralelos e unifica o `Estudar Agora` e a previsão de prontidão.

### ADR-006: Gateway de Pagamentos Brasileiro (Asaas ou Stripe + Pix/12×)
- **Decisão:** Usar Checkout hospedado (PCI-DSS SAQ A) com suporte obrigatório a **Pix** e **Cartão parcelado em até 12×** no plano anual (Asaas ou Pagar.me para BR; Stripe se expansão LATAM).
- **Justificativa:** No Brasil, >65% das assinaturas anuais estudantis são pagas via Pix ou parceladas em 12× no cartão; cartão recorrente mensal puro gera alto churn involuntário.

### ADR-007: Política de Segurança, Rate Limit e Sessões Concorrentes
- **Decisão:** Headers globais (CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`) em `next.config.ts`/`middleware.ts`; Upstash Redis para rate limit; tabela `user_sessions` limitando a **2 dispositivos simultâneos** por conta.

## 3. Modelo de Dados Relacional Alvo (ER Diagram)

```mermaid
erDiagram
    users ||--|| profiles : has
    users ||--o{ subscriptions : owns
    users ||--o{ cohort_members : joins
    institutions ||--o{ cohorts : contains
    cohorts ||--o{ cohort_members : has
    cohorts ||--o{ cohort_assessments : schedules
    users ||--o{ srs_cards : reviews
    users ||--o{ study_events : logs
    users ||--o{ exam_attempts : submits
    users ||--o{ focus_sessions : tracks
    users ||--o{ user_decks : creates
    user_decks ||--o{ shared_deck_listings : publishes
    content_items ||--o{ content_embeddings : indexes

    profiles {
        uuid user_id PK
        text full_name
        text avatar_url
        int current_semester
        jsonb study_goals
        int streak_days
        int streak_freezes
    }
    subscriptions {
        uuid id PK
        uuid user_id FK
        text plan_code
        text status
        text gateway_customer_id
        timestamptz current_period_end
    }
    cohorts {
        uuid id PK
        uuid institution_id FK
        text slug UK
        text name
        text invite_code UK
        text crest_url
        jsonb grading_rules
    }
    srs_cards {
        uuid id PK
        uuid user_id FK
        text entity_type
        text entity_id
        float stability
        float difficulty
        int lapses
        timestamptz due_at
    }
    content_items {
        uuid id PK
        text slug UK
        text kind
        text license_tier
        text review_status
        jsonb provenance
        jsonb payload
    }
```

## 4. Políticas de RLS (Row Level Security)
- `profiles`, `srs_cards`, `study_events`, `exam_attempts`, `focus_sessions`, `user_decks`, `subscriptions`: `auth.uid() = user_id` (leitura/escrita estritamente isolada por usuário; `subscriptions` escrita **apenas** via `service_role` em webhook assinado).
- `cohorts` e `cohort_assessments`: leitura para membros (`EXISTS (SELECT 1 FROM cohort_members WHERE ...)`), escrita apenas para `role IN ('class_rep', 'professor', 'admin')`.
- `content_items`: leitura pública/autenticada filtrada por `license_tier != 'restrito_turma'` (ou checagem de tenant interno) e `status = 'published'`; escrita apenas para `role IN ('author', 'reviewer', 'admin')`.

## 5. Plano de Migração de Dados Sem Quebrar Nenhuma Rota

1. **Etapa 1 (Zero Downtime — Fronteira):** Fechar os 37 imports diretos em `src/lib/repository/` + adicionar `licenseTier` + manter 100% das 55 rotas funcionando com seeds estáticos.
2. **Etapa 2 (Dual-Read / Shadow):** Subir Supabase Postgres, rodar seed inicial (`scripts/db/seed-from-ts.ts`) validando paridade com testes de contrato (`repository-parity.test.ts`).
3. **Etapa 3 (Auth + Sync Local → Cloud):** Lançar Supabase Auth mantendo `localStorage` como cache offline; no 1º login, `migrateLocalStorageToSupabase()` valida as 19 chaves com Zod e faz `upsert` idempotente na nuvem (zero perda de progresso dos alunos atuais!).
4. **Etapa 4 (Cutover & Retrocompatibilidade de URLs):** Todas as 55 rotas antigas (`/livros`, `/disciplinas/[slug]`, `/flashcards`, `/anatomia/*`, `/histologia/*`, `/topicos/*`, `/embriologia`, `/estudar/*`, `/simulados/*`, `/calendario`, `/notas`, `/progresso`, `/turma`) permanecem vivas; adicionar redirects 301 amigáveis (ex.: `/disciplinas/mac-1` → `/disciplinas/morfofuncional-aplicado-a-clinica-i`).
5. **Etapa 5 (Desligar Legado):** Remover `catalog-store.ts` (manifesto JSON no R2) e `ATLAS_SENHA_TURMA` após 100% dos usuários migrados.
