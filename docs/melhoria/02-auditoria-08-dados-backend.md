# 02.8 — Auditoria de Dados e Backend

> **Navegação:** [← Arquitetura](./02-auditoria-07-arquitetura-codigo.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Arquitetura Alvo](./07-arquitetura-alvo.md) · [Próxima: Segurança →](./02-auditoria-09-seguranca-privacidade.md)

## 1. Limites do Modelo Atual ("Sem Banco" + `localStorage` + Manifesto JSON no R2)

### FATO (evidências do repositório)
1. **Dados estáticos em TypeScript/JSON (`src/lib/data/`):** Todo catálogo, questões (813), flashcards (1.612), tópicos (106), módulos (84), lâminas (26) e anatomia (205 estruturas) são empacotados no código-fonte. Alterar 1 questão ou publicar 1 tópico exige commit + rebuild completo (88 s).
2. **Manifestos mutáveis em JSON único no R2 (`src/lib/catalog-store.ts`, `src/lib/flashcard-store.ts`):**
   - `catalogo/manifest.json` guarda edições do admin **e contadores de acesso** (`recordAccess` em `src/lib/repository/index.ts:242-250` reescreve o manifesto inteiro a cada abertura de livro!).
   - `flashcards/turma.json` guarda todos os baralhos compartilhados da turma.
   - **Concorrência quebrada em serverless:** ambos usam fila em memória no processo Node (`catalog-store.ts:130-143`, `flashcard-store.ts:100-113`), **sem `ETag`/`If-Match`**. Na Vercel (múltiplas lambdas paralelas), duas escritas simultâneas causam **lost update silencioso**.
3. **100% do progresso do estudante preso em 19 chaves de `localStorage`:**
   - Chaves inventariadas: `atlas-theme`, `atlas-favoritos`, `atlas:imagem-erros:v1`, `atlas:flashcards:opcoes`, `atlas:som:v1`, `atlas:anatomia:v1`, `atlas:tentativas:v1`, `atlas:flashcards:v1` (incluindo `OwnDeck.published.token`!), `atlas:foco:v1`, `atlas_notas_v1`, `atlas:metas:v1`, `atlas:perfil:v1` (avatar JPEG base64), `atlas:revisoes:v1`, `atlas:pratica:v1`, `atlas:estudo:v1` (até 5.000 eventos), `atlas:fila-erros:v1`, `atlas:agora:v1`, `atlas:trilhas:v1`, `atlas:sequencias:v1`.
   - **Consequência fatal para SaaS:** trocar de celular, limpar cache ou usar notebook + iPad apaga **todo o histórico** do aluno, inclusive o token de autoria dos baralhos publicados.
   - **Risco de cota (~5 MB):** todos os módulos engolem `QuotaExceededError` silenciosamente.

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **DATA-01** | **Progresso do aluno isolado em 19 chaves de `localStorage` sem sincronização nem backup:** `src/lib/*-storage.ts`, `study-log.ts`, `home-storage.ts`, `anatomy-progress.ts`, `topic-progress.ts`. | **P0** | **G** | Sincronização multi-dispositivo (notebook + celular + tablet) é requisito mínimo para retenção D30 em SaaS pago. |
| **DATA-02** | **Race condition (lost update) em `catalog-store.ts` e `flashcard-store.ts` no R2:** Sem locking otimista (`If-Match` / ETag) e com `recordAccess` (`repository/index.ts:242`) reescrevendo `manifest.json` inteiro a cada leitura de livro. | **P0** | **M** | Evita corrupção/perda de dados em produção com usuários concorrentes. |
| **DATA-03** | **Ausência de modelo multi-tenant (Faculdades / Turmas / Períodos / Usuários):** Disciplinas (`disciplines.ts`), provas (`assessments.ts`), curso (`course.ts`) e regras de nota (`grading.ts`) são single-tenant para 1 turma do UNIEURO. | **P0** | **G** | Habilita centenas de turmas/faculdades simultâneas sobre um currículo canônico compartilhado. |
| **DATA-04** | **Dois esquemas de SRS incompatíveis no cliente:** `atlas:flashcards:v1` (Leitner, ISO dates) vs. `atlas:anatomia:v1` (intervalos próprios, ms timestamps). | **P1** | **M** | Unificação em tabela única `srs_cards` (FSRS) no Postgres simplifica sync, analytics e `Estudar Agora`. |
| **DATA-05** | **Nomenclatura inconsistente de chaves e falta de validação Zod no `localStorage`:** Mistura `atlas-*`, `atlas_*_v1` e `atlas:*:v1`, com `JSON.parse(...) as T` sem schema. | **P2** | **P** | Evita crashes após migrações de formato e facilita importação única para a nuvem no primeiro login. |

## 3. Diretriz de Migração para Postgres / Supabase (resumo — detalhes em [07-arquitetura-alvo.md](./07-arquitetura-alvo.md))

- **Manter a fronteira `src/lib/repository/`:** fechar primeiro os 37 imports diretos, depois trocar a implementação interna do repositório por Postgres/Supabase (com Drizzle ORM ou Supabase SDK tipado) sem quebrar nenhuma página.
- **Estratégia híbrida inteligente (preservando o que é bom):**
  - **Vai para Postgres/Supabase (com RLS rigoroso):** `users`, `profiles`, `subscriptions`, `institutions`, `cohorts` (turmas), `cohort_members`, `cohort_assessments`, `study_events`, `srs_cards` (FSRS unificado), `exam_attempts`, `focus_sessions`, `user_decks`, `shared_decks`, `bookmarks`, `content_items` (CMS/catálogo dinâmico, questões, tópicos, metadados de licença).
  - **Fica em R2 (object storage + CDN):** blocos Deep Zoom de histologia, modelo GLB 3D dividido por região, vídeos/sprites de embriologia, sons `.mp3`, figuras licenciadas e uploads de alunos (PDFs/áudios privados com TTL).
  - **Fica versionado no Git (ou sincronizado por seed/pipeline):** geometrias/contornos de histologia (`src/lib/data/histologia/contornos/*.json`) e malhas/coordenadas 3D (`acidentes.json`, `miolab.json`) até haver editor visual dedicado.
- **Migração sem dor do `localStorage`:** No primeiro login do aluno existente, um assistente (`importLocalProgressToCloud`) lê as 19 chaves válidas do navegador, valida com Zod, envia em lote idempotente para o Postgres e marca `atlas:migrated:v1`.
- **Backup & Recovery:** Point-in-Time Recovery (PITR) nativo do Supabase Pro + export diário criptografado de tabelas críticas no R2.
