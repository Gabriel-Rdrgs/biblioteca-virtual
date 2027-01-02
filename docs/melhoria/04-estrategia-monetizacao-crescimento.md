# 04 — Estratégia de Monetização e Crescimento (12 Meses)

> **Navegação:** [← Análise Competitiva](./03-analise-competitiva.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Ideias Priorizadas →](./05-ideias-priorizadas.md)

## 1. Arquitetura de Planos e Preços (BRL)

Baseado nos benchmarks reais de 2026 (SanarFlix R$ 41,57/mês anual; MEDsimple R$ 84,90/mês; Complete Anatomy ~R$ 230–430/ano), propomos um modelo **Freemium + 3 Planos Pagos + Desconto Coletivo de Turma**, com pagamento via **Pix (10% OFF à vista no anual)** e **Cartão em até 12×** (essencial no Brasil):

| Plano | Preço Mensal | Preço Anual (12×) | Público-Alvo | O que Inclui |
|---|---:|---:|---|---|
| **Atlas Free** | R$ 0 | R$ 0 | Aquisição PLG / SEO / Curiosos | Atlas 3D (sistema esquelético), 5 lâminas de histologia, 1 estágio de embriologia, 15 questões/dia, 1 baralho próprio (até 100 cartões), Modo Foco + Sons, Agenda da Turma e Boletim. |
| **Atlas Pro** *(Carro-chefe)* | R$ 49,90/mês | **R$ 34,90/mês** *(R$ 418,80/ano)* | Graduandos 1º–6º ano | **Tudo ilimitado:** Atlas 3D completo (ossos, acidentes, músculos, nervos + 67 lições), todas as 26+ lâminas Deep Zoom, Embriologia 2D/3D completa, FSRS ilimitado, Banco de Questões + Simulados + Prova Prática + ENAMED, Tópicos/Resumos completos, Sync multi-dispositivo, Modo Offline (PWA), Import/Export Anki. |
| **Atlas Pro + IA** | R$ 79,90/mês | **R$ 54,90/mês** *(R$ 658,80/ano)* | Alunos intensivos / véspera de prova / 4º–6º ano | Tudo do Pro + **Tutor Socrático RAG** (citando livro/página), **Gerador de Flashcards/Questões a partir de PDF/Slides/Áudio/Foto do caderno** (com revisão assistida), **Casos Clínicos Adaptativos** e **Plano de Estudos Adaptativo com Previsão de Nota**. |
| **Plano Turma (B2C Coletivo)** | — | **R$ 27,90/mês** *(15+ alunos)* · **R$ 22,90/mês** *(30+ alunos)* | Turmas inteiras (via Representante) | Mesmo acesso do Atlas Pro + Calendário/Provas da turma sincronizados + Ranking da turma + Emblema/Brasão próprio da turma + 1 licença grátis para o Representante. |
| **Institucional (B2B)** | — | **R$ 19,90–24,90/aluno/mês** *(mín. 50 licenças)* | Faculdades, Ligas Acadêmicas, Cursinhos | Painel de coordenador/professor/monitor, criação de simulados/gincanas práticas da IES, analytics de lacunas da turma (anonimizado/LGPD), SSO/domínio institucional. |

### Estratégia de Paywall e Trial
- **Trial reverso de 7 dias sem cartão** (ou 7 dias com cartão no Pro) ao completar o onboarding e configurar a primeira prova — o aluno sente o poder do 3D completo, microscópio e plano até a prova antes de ver o paywall.
- **Paywall contextual (não agressivo):** aparece exatamente no momento de alto valor (ex.: ao tentar abrir o 2º sistema do Atlas 3D, a 16ª questão do dia, ou gerar o plano adaptativo completo da prova), mostrando quantos colegas da mesma faculdade já usam.
- **Garantia incondicional de 14 dias** (reduz fricção de compra no anual).

## 2. Motor de Crescimento Orgânico e Viralidade (PLG + Loops)

### Loop 1 — "Turma como Cavalo de Troia" (Canal #1 — WhatsApp)
1. Representante de turma (ou aluno organizado) cria a turma grátis em 2 min, cadastra as 4–8 datas de prova do semestre e sobe o brasão da turma.
2. O Atlas gera um link público bonito (com OG image Córtex): `atlasmed.com.br/turma/med-ufmg-2027-1` → *"Calendário de Provas + Plano de Revisão da Turma"*.
3. O representante manda no grupo de WhatsApp da turma (60–120 alunos).
4. Cada colega que entra ganha o calendário + contagem regressiva grátis e vê a barra de progresso coletiva: *"12 de 15 alunos na turma — faltam 3 para liberar 20% OFF vitalício no semestre!"*.

### Loop 2 — SEO Programático de Cauda Longa (Canal #2 — Google)
- Abrir ao Google (sem senha, com JSON-LD + `generateStaticParams`) **350+ páginas ricas**:
  - 205 fichas de Anatomia (*"Músculo bíceps braquial: origem, inserção, ação, inervação e visão 3D"*).
  - 44 fichas de Nervos (*"Nervo facial (NC VII): trajeto, ramos e lesões"*).
  - 26 lâminas de Histologia (*"Histologia do esôfago: como identificar no microscópio"*).
  - 100+ resumos/tópicos nativos limpos.
- Cada página oferece preview interativo (3D/lâmina travada após 30s ou 3 cliques) + CTA *"Treinar este assunto em 3D grátis"*.

### Loop 3 — Viralidade Social (Canal #3 — Instagram Stories & TikTok)
- **Desafio 3D / Microscópio do Dia:** 1 estrutura ou campo histológico por dia (estilo Wordle/Termo da Medicina). Ao acertar, gera card preto+dourado 9:16 pronto para Instagram Stories (*"Acertei o Desafio Atlas #42 em 4s — você sabe que tecido é esse?"*).
- **Atlas Wrapped (Fim de Semestre/Ano):** Retrospectiva estilo Spotify com horas focadas, estrutura 3D mais errada, taxa de acerto e "arquétipo de estudante" — compartilhável em 1 toque.
- **Indique e Ganhe (Member-Get-Member):** Link pessoal dá **14 dias de Pro grátis** para quem indica e **14 dias grátis** para o amigo (teto de 6 meses grátis por ano).

### Loop 4 — Ligas Acadêmicas & Micro-influenciadores Médicos (Canal #4)
- Parcerias com **Ligas de Anatomia, Histologia, Cirurgia e Clínica** (4.000+ no Brasil): licença Pro gratuita para a diretoria + ferramenta grátis de "Prova de Admissão da Liga" no Atlas em troca de cupom exclusivo da liga (20% de comissão recorrente para o caixa da liga!).
- Micro-influenciadores de Medicina no TikTok/Reels (5k–50k seguidores, formato *Study Vlog* / *Rotina de Med*): demonstração real de 15s do Microscópio Deep Zoom + Atlas 3D + Embriologia — conteúdo visualmente hipnótico que converte organicamente.

## 3. Metas de 12 Meses (Cenário Base — HIPÓTESE modelada)

| Marco | Período | Usuários Cadastrados | MAU | Assinantes Pagantes | Conversão Free→Paid | MRR (BRL) | ARR Run-Rate |
|---|---|---:|---:|---:|---:|---:|---:|
| **M3 (Lançamento Beta Público)** | Meses 1–3 | 1.500 | 800 | 120 | 8,0% | R$ 4.200 | R$ 50k |
| **M6 (Tração Turmas + SEO)** | Meses 4–6 | 8.000 | 4.500 | 650 | 8,1% | R$ 23.400 | R$ 281k |
| **M9 (Lançamento IA + Social)** | Meses 7–9 | 22.000 | 12.000 | 1.900 | 8,6% | R$ 72.200 | R$ 866k |
| **M12 (Escala Nacional + B2B)** | Meses 10–12 | 50.000 | 26.000 | 4.500 | 9,0% | **R$ 175.500** | **R$ 2,1M** |

*(Premissas: ARPU evoluindo de R$ 35 → R$ 39 com mix Pro + Pro IA; penetração de apenas 1,5% dos ~300.000 estudantes de Medicina do Brasil no M12.)*
