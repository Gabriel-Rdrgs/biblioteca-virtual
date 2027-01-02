# 02.1 — Auditoria de Produto e Mercado

> **Navegação:** [← Inventário](./01-inventario-funcionalidades.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Análise Competitiva](./03-analise-competitiva.md) · [Próxima: Design →](./02-auditoria-02-design-identidade.md)

## 1. Sumário Executivo da Auditoria

O **Atlas** já possui um núcleo de produto extraordinariamente diferenciado para o ciclo básico de Medicina — **Atlas 3D interativo + Microscópio Virtual Deep Zoom + Embriologia 2D/3D + Tópicos com Trilha + Flashcards + Banco de Questões + Modo Foco**. Nenhum concorrente brasileiro entrega essa combinação integrada em uma única assinatura acessível. Contudo, hoje o produto está empacotado como **"biblioteca fechada de uma turma do 1º período do UNIEURO"**, o que bloqueia sua escalabilidade comercial, SEO, aquisição orgânica e retenção do 2º ao 12º período.

## 2. Dados de Mercado (FATO vs. HIPÓTESE)

### FATO (fontes públicas verificadas)
- **Tamanho do mercado brasileiro:** Em outubro de 2025, o Brasil alcançou **494 escolas médicas** e **50.974 vagas anuais** (Demografia Médica / FMUSP, out/2025), o que implica uma base ativa estimada de **~280.000 a 300.000 graduandos de Medicina** cursando simultaneamente os 6 anos (12 períodos).
- **Vento a favor regulatório (ENAMED):** Instituído em 2025 e **transformado em lei em novembro de 2026 (Lei nº 15.527/2026)**, o **ENAMED** consolidou-se como avaliação nacional obrigatória inclusive para estudantes do **4º ano de Medicina**, com uso direto para o ENARE/Residência Médica (INEP/MEC, dez/2026). Além disso, o CFM reportou em jan/2026 que ~13 mil formandos vêm de faculdades com conceitos 1 e 2 no ENAMED — gerando **ansiedade aguda por ferramentas externas de estudo estruturado** desde o ciclo básico.
- **Disposição a pagar comprovada:**
  - Ciclo básico/clínico BR: **SanarFlix** (R$ 64,90/mês ou R$ 41,57/mês no anual — Sanarmed, ago/2026); **MEDsimple Pro** (12× R$ 84,90 ou R$ 849,90 à vista — dez/2026).
  - Internato/Residência BR: **Medcel / Estratégia MED / Medway** (R$ 6.000 a R$ 18.409 por pacotes de 1 a 3 anos).
  - Ferramentas internacionais em dólar: **AMBOSS** (US$ 19,99/mês ou US$ 149/ano + Qbank US$ 448/ano), **Kenhub** (US$ 39/mês), **Complete Anatomy** (US$ 39,99 1º ano → US$ 74,99/ano), **Visible Body** (US$ 34,99/ano), **Rolandic AI** (US$ 5,99/mês ou US$ 49,99/ano).

### HIPÓTESE (a validar em pilotos)
- Estudantes do 1º ao 4º ano pagam facilmente **R$ 29,90–49,90/mês** (plano anual) se o Atlas substituir simultaneamente Complete Anatomy + Anki configurado + banco de questões + resumos estruturados + simulador de prova prática.
- A entrada via **turma** (representante cria a turma grátis, sobe calendário de provas, desbloqueia desconto progressivo) reduz o CAC em 60–80% frente a tráfego pago B2C puro.

## 3. Jobs-to-be-Done (JTBD) por Fase da Graduação

| Fase | Dor Dominante | Job-to-be-Done Principal | Cobertura Atual no Atlas |
|---|---|---|---|
| **Ciclo Básico (1º–4º sem.)** | Sobrecarga de anatomia, histologia, embriologia, bioquímica; provas práticas ("gincana"); falta de método | *"Quero dominar a peça 3D, a lâmina e o resumo antes da N1/N2 sem perder horas montando Anki do zero."* | **Forte no 1º sem.** (MAC I, AES 1, IESCG I); **0% nos 2º–4º sem.** |
| **Ciclo Clínico (5º–8º sem.)** | Conectar fisiopatologia à clínica; preparação obrigatória para o **ENAMED do 4º ano** | *"Quero treinar raciocínio clínico e questões estilo ENAMED conectadas ao ciclo básico que já esqueci."* | **0%** (sem casos clínicos estruturados nem banco ENAMED) |
| **Internato (9º–12º sem.)** | Pouquíssimo tempo entre plantões; pressão por Residência Médica e Revalida | *"Quero sessões de 15 min no celular entre atendimentos com revisões inteligentes e questões comentadas."* | **Parcial** (`Estudar Agora` 15 min existe, mas sem conteúdo clínico/residência) |
| **Ligas / Monitores / Faculdades (B2B2C)** | Organizar aulas, provas práticas e monitorar lacunas da turma | *"Quero montar uma gincana prática ou trilha para minha turma/liga e ver onde todos estão errando."* | **0%** (sem painel de monitor/professor) |

## 4. Achados da Auditoria

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **PM-01** | **Acoplamento estrutural a 1 turma / 1 faculdade:** `src/lib/data/disciplines.ts` (8 UCs do 1º período UNIEURO), `src/lib/domain/course.ts` (Turma XVI 2026.2–2032.1), `src/lib/domain/grading.ts` (`N1/N2/ARA`) e `src/components/ui/brasao.tsx` travam o produto fora da UNIEURO. | **P0** | **G** | Destrava TAM nacional (~300 mil alunos em 494 escolas). |
| **PM-02** | **Ausência de vitrine pública (Landing Page + Freemium + SEO):** Na produção (`https://biblioteca-virtual-cyan.vercel.app/`), toda visita é redirecionada para `/entrar` com `<meta name="robots" content="noindex">` (verificado no navegador). Impossível atrair tráfego orgânico ou permitir teste nos primeiros 60 segundos. | **P0** | **M** | Habilita PLG, SEO programático e conversão self-service. |
| **PM-03** | **Conteúdo comercial limpo cobre apenas fração do 1º período:** Apenas `iescg-1` (17 tópicos), `aes-1` (8 tópicos) e parte de `mac-1` (anatomia/histologia/embriologia) têm conteúdo autoral robusto; `ic-1` e `aes-2` estão 100% em rascunho; `ha-1`, `hm-1` e `aes-3` têm 0 questões e 0 tópicos (`src/lib/data/topicos/`, `questions/`). | **P0** | **G** | Viabiliza retenção anual e expansão para todos os semestres. |
| **PM-04** | **Desconexão entre o plano de produto e a execução:** `docs/produto/00-plano-mestre.md` planejava videoaulas de 50 min (12 h de produção/aula) + Bioquímica/Crânio, enquanto `docs/TAREFA-ATUAL.md` produziu aulas textuais do 1º período. Videoaulas longas não escalam com 2 pessoas. | **P1** | **P** | Foco em ativos interativos de alto ROI (3D, microscópio, resumos nativos, questões, casos) em vez de competir em videoaula com SanarFlix/Medcel. |
| **PM-05** | **ENAMED (Lei nº 15.527/2026) ainda sem presença na UI:** Embora `docs/produto/06-adendo` preveja etiquetas ENAMED, nenhuma tela do app filtra ou prepara para ENAMED (4º e 6º ano). | **P1** | **M** | Forte gatilho de urgência e conversão para alunos do 3º ao 6º ano. |
| **PM-06** | **Embriologia 2D/3D (ativo-estrela 100% limpo) escondida:** Rota `/embriologia` funciona em 240 ms, mas aparece desabilitada como `"em breve"` em `src/components/app-shell/study-nav.tsx:L151`. | **P1** | **P** | Aumento imediato de valor percebido nos primeiros 60s. |

## 5. Posicionamento e Proposta de Valor Recomendados (OPINIÃO fundamentada)

- **Não competir de frente** com SanarFlix/Medcel em volume de videoaulas passivas (mercado comoditizado e caro de produzir).
- **Posicionar o Atlas como o "Sistema Operacional de Estudo Ativo da Medicina" (o AMBOSS + Complete Anatomy + Anki brasileiro):**
  - *Pitch em 1 frase:* **"O único app brasileiro que une Atlas 3D, Microscópio Virtual, Embriologia Interativa, Flashcards FSRS e Questões Comentadas com fonte em livro — conectado às provas da sua faculdade e ao ENAMED."**
- **Precificação sugerida (detalhada em [04-estrategia-monetizacao-crescimento.md](./04-estrategia-monetizacao-crescimento.md)):**
  - **Grátis (Freemium):** 3D Esqueleto + 5 lâminas + 15 questões/dia + 1 baralho próprio + Modo Foco + Agenda.
  - **Atlas Pro (B2C):** R$ 49,90/mês · **R$ 34,90/mês no anual (R$ 418,80/ano)** · **R$ 27,90/mês no plano Turma (≥15 alunos)**.
  - **Atlas Pro + IA:** R$ 54,90/mês no anual (Tutor Socrático + gerador de flashcards/questões de aula/PDF).
  - **Institucional (Ligas/Faculdades):** R$ 19,90–24,90/aluno/mês (mínimo 50 licenças).
