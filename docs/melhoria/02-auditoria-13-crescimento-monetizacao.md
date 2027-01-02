# 02.13 — Auditoria de Crescimento e Monetização

> **Navegação:** [← Licenças & IP](./02-auditoria-12-conteudo-legal-licencas.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Estratégia Completa](./04-estrategia-monetizacao-crescimento.md) · [Próxima: Operações →](./02-auditoria-14-operacoes-custos.md)

## 1. Diagnóstico do Funil AARRR Atual (FATO)

| Etapa do Funil | Estado Atual no Repositório | Nota | Gargalo Principal |
|---|---|---:|---|
| **Aquisição** | 0% (site fechado por senha + `robots: noindex` em produção) | **0/5** | Não há landing page, SEO nem páginas públicas de amostra (ex.: páginas de músculos/ossos/lâminas abertas ao Google). |
| **Ativação** | Sem onboarding; visitante cai na Home vazia após senha | **1/5** | Falta "uau" guiado em 60s (abrir 3D + responder 3 cards + configurar próxima prova). |
| **Retenção** | Boa base de hábito (Córtex, Foco, `Estudar Agora`, Streak), mas sem sync na nuvem, sem notificações e sem modo retomada | **2,5/5** | Perda de dados no `localStorage` entre dispositivos e ausência de push/email inteligente. |
| **Referral (Viralidade)** | 0 mecânicas virais (sem convite, sem compartilhamento de baralho/prancha/conquista, sem OG images dinâmicas) | **0/5** | Estudantes de Medicina vivem em grupos de WhatsApp de turma e Instagram — zero aproveitamento desse canal. |
| **Receita** | R$ 0 (sem contas, sem paywall, sem checkout, sem planos) | **0/5** | Toda a infraestrutura comercial ainda será construída na Fase 2. |

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **GRO-01** | **SEO bloqueado por arquitetura (`noindex` + gate em `src/middleware.ts`):** 161 páginas estáticas de anatomia (`licao`, `nervo`, `regiao`), 26 lâminas de histologia e 106 tópicos poderiam rankear para dezenas de milhares de buscas mensais (*"origem inserção bíceps braquial"*, *"lâmina esôfago histologia"*, *"neurulação embriologia"*), mas estão 100% invisíveis ao Google. | **P0** | **M** | Aquisição orgânica recorrente com CAC próximo de R$ 0 (estratégia Kenhub/AMBOSS). |
| **GRO-02** | **Ausência de Open Graph (OG) dinâmico e links compartilháveis:** `src/app/layout.tsx` não configura `openGraph` nem `twitter` cards; baralhos da turma, pranchas 3D e conquistas não geram previews bonitos no WhatsApp/Instagram. | **P1** | **P** | Cada link mandado no grupo da turma vira um anúncio nativo do Atlas. |
| **GRO-03** | **Nenhum programa de indicação (Member-Get-Member) nem mecânica de Turma Viral:** Embora `docs/produto/00-plano-mestre.md` cite "turma como porta de entrada", não há código para código de convite, desconto progressivo por turma ou recompensa de dias grátis. | **P1** | **M** | Motor principal de crescimento orgânico (K-factor alvo ≥ 0,35). |
| **GRO-04** | **Sem telemetria de funil nem paywall inteligente:** Não há PostHog/Amplitude nem eventos de produto (`signup_completed`, `first_3d_interaction`, `first_deck_completed`, `paywall_viewed`, `checkout_started`). | **P1** | **P** | Impossível otimizar conversão, preço ou retenção sem dados reais. |
| **GRO-05** | **Ausência de oferta B2B2C para Ligas Acadêmicas, Atléticas e Faculdades:** Existem >4.000 ligas acadêmicas de Medicina no Brasil (anatomia, cirurgia, cardiologia, etc.) que buscam ferramentas para aulas práticas e provas de ingresso. | **P2** | **G** | Canal de distribuição em massa de baixo CAC e alta credibilidade. |

## 3. Alavancas de Crescimento Prioritárias (detalhadas em [04-estrategia-monetizacao-crescimento.md](./04-estrategia-monetizacao-crescimento.md))

1. **PLG + SEO Programático:** Abrir fichas de anatomia (205 estruturas + 44 nervos), 26 páginas de lâminas e resumos públicos (com paywall suave após 3 itens/dia) → tráfego orgânico de estudantes buscando na véspera da prova.
2. **Loop da Turma no WhatsApp:** Representante cria a turma grátis, sobe as datas das provas (N1/N2/P1/P2) e gera um link *"Calendário + Plano de Estudos da Turma X no Atlas"*. Todo colega que entra vê o calendário pronto e desbloqueia desconto coletivo (15 alunos = 20% OFF; 30 alunos = 35% OFF).
3. **Cartões virais para Instagram Stories:** "Desafio 3D do Dia", "Atlas Wrapped do Semestre" (estilo Spotify) e cards de conquista com estética Córtex (preto + dourado).
4. **Programa de Embaixadores & Ligas:** 1 aluno representante ou diretoria de liga ganha Atlas Pro grátis + comissão/bolsa de 20% recorrente em indicações.
