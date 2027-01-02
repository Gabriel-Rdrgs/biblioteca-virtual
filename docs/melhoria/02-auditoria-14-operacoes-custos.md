# 02.14 — Auditoria de Operações, Custos e Unit Economics

> **Navegação:** [← Crescimento](./02-auditoria-13-crescimento-monetizacao.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Métricas e DoD](./09-metricas-e-definicao-de-pronto.md)

## 1. Diagnóstico Operacional Atual (FATO)

- **Infraestrutura atual:** Vercel (plano gratuito/Pro) + Cloudflare R2 (~2 GB de PDFs/figuras/lâminas). Custo atual próximo de **R$ 0–120/mês** para ~60 alunos de 1 turma.
- **Lacunas operacionais críticas para SaaS:**
  - **Zero observabilidade:** sem Sentry (erros), sem analytics de produto (PostHog), sem monitoramento de uptime nem alertas de falha em webhooks de pagamento.
  - **Zero automação de suporte/moderação:** baralhos da turma só podem ser ocultados manualmente em `/admin`; não há botão "Reportar erro na questão/baralho" nem SLA de suporte.
  - **Gargalo de deploy e banda:** 61 MB de assets em `public/` trafegados pela Vercel (Fast Data Transfer excedente custa US$ 0,15/GB na Vercel Pro, enquanto no Cloudflare R2 egress é **US$ 0,00/GB**!).

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **OPS-01** | **61 MB de mídia estática em `public/` gera risco de explosão de custo na Vercel:** Com 10.000 MAU baixando 15 MB/mês (GLB + embriologia + sons), são 150 GB/mês (15 TB com 100k MAU). Mover para **Cloudflare R2 + CDN** reduz custo de egress a **US$ 0**. | **P1** | **M** | Economia de ~US$ 200–2.000/mês conforme escala. |
| **OPS-02** | **Ausência de monitoramento de erros, uptime e analytics de negócio:** Sem Sentry, PostHog e dashboard de MRR/Churn/LTV/CAC. | **P1** | **P** | Detecção proativa de falhas de pagamento, bugs mobile e queda de retenção. |
| **OPS-03** | **Sem governança de custo de IA (tokens):** Ao lançar Tutor Socrático e gerador de flashcards de aula/PDF (Fase 3), sem cotas por plano, cache semântico e roteamento de modelos (ex.: Gemini 2.5 Flash para tarefas rápidas, Pro apenas para raciocínio complexo), um usuário "heavy" pode destruir a margem do plano de R$ 34,90. | **P1** | **M** | Protege margem bruta alvo ≥ 75% mesmo com IA ativa. |
| **OPS-04** | **Sem canal de "Reportar erro" e fila de moderação:** Em conteúdo médico, usuários encontram erros de gabarito/digitação rápido; sem fluxo estruturado, reclamam no WhatsApp/Reclame Aqui em vez de ajudar a melhorar o banco. | **P2** | **P** | Transforma a base de alunos em QA editorial contínuo. |

## 3. Estimativa de Custo por Usuário Ativo e Unit Economics (HIPÓTESE modelada)

### Infraestrutura Base (1.000 pagantes / ~5.000 MAU incluindo free)
| Item | Provedor Sugerido | Custo Mensal Estimado (USD) | Custo (BRL ~R$ 5,80) |
|---|---|---:|---:|
| Frontend/SSR | Vercel Pro (1 seat) | US$ 20 | R$ 116 |
| Banco + Auth + Storage metadados | Supabase Pro (8 GB DB, 100k MAU) | US$ 25 | R$ 145 |
| Assets 3D, Lâminas, Embriologia, Sons | Cloudflare R2 (50 GB, egress $0) | US$ 2 | R$ 12 |
| Rate limit / Cache / Filas | Upstash Redis (Pay-as-you-go) | US$ 10 | R$ 58 |
| Emails transacionais | Resend Pro | US$ 20 | R$ 116 |
| Observabilidade & Analytics | Sentry + PostHog (free/starter) | US$ 0–29 | R$ 0–168 |
| **Total Infra (sem IA)** | — | **~US$ 77–106** | **~R$ 447–615/mês** |

- **Custo de infra por MAU (sem IA):** **~R$ 0,12/usuário ativo/mês** (margem de infra > 98%!).
- **Custo de IA (plano Pro + IA, com roteamento Flash + cache + cota mensal justa):** ~R$ 3,50 a R$ 6,00/assinante ativo/mês (ex.: 150 interações RAG + 5 PDFs/mês).
- **Gateway de pagamento (Asaas/Stripe/Pagar.me):** ~3,5% a 4,5% no cartão / ~1% no Pix (~R$ 1,50/mês).
- **Impostos (Simples Nacional — Anexo III/V):** ~6% a 15,5% inicial.

### Unit Economics Alvo (Plano Anual R$ 34,90/mês = R$ 418,80/ano)
- **ARPU mensal médio (blended):** R$ 36,00
- **Margem Bruta estimada:** **~80–85%** (sem IA) / **~72–78%** (com IA)
- **Churn mensal alvo:** ≤ 4,5% (equivalente a retenção média ~22 meses no ciclo básico+clínico, alavancada por planos anuais/semestrais)
- **LTV estimado (margem líquida):** R$ 36 × 0,78 × 18 meses ≈ **R$ 505**
- **CAC alvo (blended PLG + Turmas + Influenciadores):** **R$ 45–90** → **Relação LTV/CAC = 5,6× a 11×** (saudável > 3×) com **Payback < 3 meses**.
