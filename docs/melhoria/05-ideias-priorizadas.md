# 05 — Backlog de 44 Ideias Priorizadas (RICE) & Quick Wins

> **Navegação:** [← Monetização & Crescimento](./04-estrategia-monetizacao-crescimento.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Plano Mestre](./08-PLANO-MESTRE.md)

## 1. Metodologia de Priorização (RICE Explícito)

Para cada uma das **44 ideias**, pontuamos:
- **Receita (Rec, 1–5)** · **Viralidade (Vir, 1–5)** · **Retenção (Ret, 1–5)** · **Diferenciação (Dif, 1–5)** · **Risco Legal (RL: B=Baixo, M=Médio, A=Alto)** · **Dependência de Conteúdo (DC: B/M/A)**.
- **Fórmula RICE explícita:**
  - `Reach (R)`: alcance estimado em 12 meses (escala 1–10, onde 10 = 100% da base).
  - `Impact (I)`: impacto composto ponderado = `(Rec × 0,35 + Ret × 0,30 + Vir × 0,20 + Dif × 0,15)` (escala 1–5).
  - `Confidence (C)`: confiança na hipótese (0,5 a 1,0).
  - `Effort (E)`: esforço em pessoas-semana (0,5 a 12).
  - **`RICE = (R × I × C) / E`** (arredondado para 1 casa decimal).

## 2. Quick Wins (< 1 Semana) — Alto Impacto Imediato na Percepção de Valor

| # | Quick Win | Esforço | Por que muda a percepção de valor imediatamente |
|---|---|---|---|
| **QW-1** | **Destravar `/embriologia` na barra de navegação** (`study-nav.tsx:151` + `navigation.ts:37`) | 0,5 dia | Expõe instantaneamente 183 assets próprios 2D/3D hoje escondidos como `"em breve"`. |
| **QW-2** | **Corrigir contraste WCAG AA** (`text-gold` → `text-accent` e `--ink-faint` `#596273`) + **corrigir `MobileNav` ocluindo footer** + **esconder botão Sair em `/entrar`** | 1 dia | Elimina os defeitos visuais mais evidentes no tema claro e no celular. |
| **QW-3** | **Fallback elegante em `/histologia` e `/estudar`** (zero `<img>` quebrado sem R2) + **remover `motion` morta** | 1 dia | Acaba com aparência de app quebrado em dev/offline. |
| **QW-4** | **Landing Page pública + Preview interativo + SEO (`robots`, `sitemap`, `openGraph`, OG Images dinâmicas)** | 3 dias | Abre a vitrine do SaaS para Google, WhatsApp e redes sociais pela primeira vez. |
| **QW-5** | **Onboarding de 60 segundos** (Faculdade, Período, Próxima Prova, 1º desafio 3D imediato) | 2 dias | Cria o "momento uau" nos primeiros 60s e personaliza a Home. |
| **QW-6** | **PWA instalável (`manifest.json`, ícones, splash) + `error.tsx` / `loading.tsx` nas rotas principais** | 2 dias | Permite "instalar na tela inicial" do celular e elimina telas brancas. |
| **QW-7** | **Busca Global `Cmd+K` unificada** (Tópicos, Anatomia 3D, Lâminas, Embriologia, Flashcards, Questões) | 3 dias | Transforma a busca em ferramenta de produtividade real (estilo AMBOSS). |

## 3. Backlog Completo — 44 Ideias Priorizadas por RICE

| Rank | ID | Ideia & Por que faz assinar e indicar | Rec | Vir | Ret | Dif | RL | DC | R | I | C | E | **RICE** |
|---:|---|---|---:|---:|---:|---:|---|---|---:|---:|---:|---:|---:|
| 1 | **ID-01** | **Desafio 3D & Microscópio do Dia (estilo Wordle médico) com card 9:16 para Stories:** Cria hábito diário de 60s e gera compartilhamento espontâneo no Instagram/WhatsApp todo dia. | 3 | 5 | 5 | 5 | B | B | 10 | 4,30 | 0,9 | 1,5 | **25,8** |
| 2 | **ID-02** | **Link Viral da Turma (Calendário + Plano + Desconto Coletivo Progressivo):** Representante compartilha no WhatsApp; cada colega reduz o preço de todos — viralidade embutida no preço. | 5 | 5 | 4 | 4 | B | B | 10 | 4,55 | 0,9 | 2,0 | **20,5** |
| 3 | **ID-03** | **SEO Programático de Fichas 3D, Nervos e Lâminas (350+ páginas abertas com soft-paywall):** Captura o aluno exatamente no momento de dor (buscando no Google na véspera da prova). | 5 | 3 | 3 | 4 | B | B | 10 | 3,85 | 0,9 | 2,0 | **17,3** |
| 4 | **ID-04** | **Migração de Leitner para FSRS v5 (`ts-fsrs`) Unificado (Cards + 3D + Lâminas + Erros):** Reduz 25% do tempo de revisão mantendo 90% de retenção; supera Anki sem exigir configuração. | 4 | 3 | 5 | 4 | B | B | 10 | 4,10 | 0,9 | 2,5 | **14,8** |
| 5 | **ID-05** | **Programa "Indique e Ganhe" (14 dias Pro grátis para ambos):** Incentivo bilateral clássico de altíssima conversão entre colegas de turma. | 4 | 5 | 3 | 2 | B | B | 9 | 3,60 | 0,9 | 2,0 | **14,6** |
| 6 | **ID-06** | **Botão "Reportar Erro" + Recompensa de Contribuidor:** Transforma alunos em auditores médicos contínuos e gera senso de comunidade/qualidade. | 2 | 2 | 4 | 2 | B | B | 8 | 2,60 | 0,9 | 1,5 | **12,5** |
| 7 | **ID-07** | **Plano de Estudos Adaptativo por Prova com Replanejamento Automático e Previsão de Nota:** Responde à maior ansiedade do estudante ("vou passar? o que estudo hoje?") e se ajusta se ele atrasar. | 5 | 3 | 5 | 4 | B | B | 9 | 4,45 | 0,85 | 3,0 | **11,3** |
| 8 | **ID-08** | **Atlas Wrapped (Retrospectiva de Semestre/Ano estilo Spotify):** Cards preto+dourado virais no fim de cada semestre (junho/dezembro) lotando Stories de Medicina. | 3 | 5 | 4 | 4 | B | B | 9 | 3,85 | 0,85 | 2,5 | **11,8** |
| 9 | **ID-09** | **Pranchas 3D e Lâminas Compartilháveis com Link/OG Image + Anotações:** Aluno marca 3 estruturas no 3D/microscópio e manda o link no grupo da turma para explicar a matéria. | 3 | 5 | 4 | 5 | B | B | 8 | 4,00 | 0,85 | 2,5 | **10,9** |
| 10 | **ID-10** | **Modo Retomada ("Voltei após 7 dias") + Streak com Dia de Descanso Planejado:** Previne culpa/burnout e reduz churn de alunos que somem em semana corrida. | 3 | 2 | 5 | 3 | B | B | 9 | 3,40 | 0,85 | 2,5 | **10,4** |
| 11 | **ID-11** | **Caderno de Erros Inteligente com Detecção de Padrão de Erro:** Classifica se o erro foi lacuna conceitual, pegadinha de enunciado ou confusão entre duas estruturas/doenças. | 4 | 2 | 5 | 4 | B | B | 9 | 3,90 | 0,8 | 3,0 | **9,4** |
| 12 | **ID-12** | **Importação/Exportação Completa de Anki (`.apkg` + `.tsv`) sem Lock-in:** Remove a maior objeção de quem já tem baralhos no Anki ("não quero perder meus cards"). | 4 | 3 | 4 | 3 | B | B | 8 | 3,65 | 0,85 | 3,0 | **8,3** |
| 13 | **ID-13** | **Tutor de IA Socrático Ancorado (RAG sobre conteúdo próprio com citação de livro/página):** Ensina perguntando em vez de dar resposta pronta, sem alucinar; principal motor do plano Pro + IA. | 5 | 4 | 5 | 5 | B | M | 9 | 4,80 | 0,8 | 4,5 | **7,7** |
| 14 | **ID-14** | **Gerador de Flashcards, Resumos e Questões a partir de PDF/Slides/Áudio de Aula/Foto do Caderno (OCR) com Revisão Humana:** Economiza 5–8 h/semana do aluno (paridade+ com LuzIA da MEDsimple, integrado ao FSRS). | 5 | 4 | 5 | 4 | M | B | 9 | 4,65 | 0,8 | 5,0 | **6,7** |
| 15 | **ID-15** | **Duelos 1×1 de Questões / Anatomia 3D em Tempo Real (Link de Desafio):** Alunos desafiam colegas no intervalo da aula; gera retenção diária e aquisição orgânica. | 3 | 5 | 5 | 5 | B | B | 8 | 4,30 | 0,75 | 4,0 | **6,5** |
| 16 | **ID-16** | **Modo Offline Real (PWA + IndexedDB Sync):** Essencial para estudar no metrô, ônibus e hospital (onde 4G não pega). | 4 | 2 | 5 | 3 | B | B | 9 | 3,75 | 0,8 | 4,5 | **6,0** |
| 17 | **ID-17** | **Notificações Inteligentes (Web Push / WhatsApp Bot opcional) no Horário de Pico do Aluno:** Lembra a revisão de 10 min na hora exata que o aluno costuma estudar, sem spam. | 3 | 2 | 5 | 3 | B | B | 9 | 3,40 | 0,8 | 4,0 | **6,1** |
| 18 | **ID-18** | **Simulador de Prova Prática 100% Limpo ("Gincana 3D + Lâminas + Embriologia"):** Substitui figuras de livros por estações interativas com câmera travada no 3D e zoom travado no microscópio — único no Brasil! | 5 | 4 | 5 | 5 | B | M | 8 | 4,80 | 0,85 | 5,5 | **5,9** |
| 19 | **ID-19** | **Ranking Saudável por Turma e Faculdade + Ligas Semanais (estilo Duolingo sem toxicidade):** Mostra progresso por constância/meta (não só quem estuda 14h/dia), incentivando adesão coletiva. | 3 | 4 | 5 | 3 | B | B | 8 | 3,80 | 0,8 | 4,0 | **6,1** |
| 20 | **ID-20** | **Modo "Caso Clínico" Passo a Passo (Anamnese → Exame Físico → Hipóteses → Conduta) conectado ao 3D/Histologia:** Faz a ponte do ciclo básico para o clínico/internato e diferencia radicalmente de bancos estáticos. | 5 | 4 | 5 | 5 | B | A | 8 | 4,80 | 0,8 | 6,0 | **5,1** |
| 21 | **ID-21** | **Trilha ENAMED (4º e 6º Ano) + Etiquetas ENAMED/Residência + Simulados Nacionais:** Captura a onda regulatória da Lei nº 15.527/2026 com ranking nacional anônimo. | 5 | 4 | 4 | 4 | B | A | 9 | 4,35 | 0,85 | 6,5 | **5,1** |
| 22 | **ID-22** | **Busca Semântica Global (Híbrida: Lexical + Embeddings pgvector):** Permite perguntar *"qual nervo lesado causa mão caída?"* e abrir diretamente o nervo radial 3D + questões + resumo. | 4 | 3 | 4 | 5 | B | B | 8 | 3,95 | 0,8 | 5,0 | **5,1** |
| 23 | **ID-23** | **Alertas de Bem-Estar & Anti-Burnout (Detector de Fadiga + Pausas Guiadas + Respiração):** Diferencial ético e querido por pais/faculdades; protege retenção de longo prazo. | 2 | 3 | 4 | 4 | B | B | 8 | 3,10 | 0,75 | 3,5 | **5,3** |
| 24 | **ID-24** | **Integração Google Calendar (Sync Bidirecional de Provas e Revisões):** Mantém o Atlas vivo na agenda que o estudante já olha todo dia. | 3 | 2 | 4 | 3 | B | B | 7 | 3,10 | 0,85 | 3,5 | **5,3** |
| 25 | **ID-25** | **Exportação de Resumos e Fichas para Notion / Markdown / PDF Limpo:** Elimina fricção com quem já organiza a faculdade no Notion/Obsidian. | 3 | 3 | 3 | 3 | B | B | 7 | 3,00 | 0,85 | 3,5 | **5,1** |
| 26 | **ID-26** | **Modo "Audio-Review" (Podcast/Revisão em Áudio TTS dos seus Flashcards/Resumos):** Permite revisar no trânsito, academia ou caminhando para o hospital. | 4 | 3 | 5 | 4 | B | B | 8 | 4,10 | 0,75 | 5,0 | **4,9** |
| 27 | **ID-27** | **Marketplace de Baralhos e Resumos de Alunos com Curadoria e Revenue Share (70/30):** Escala conteúdo para todas as 494 faculdades do Brasil sem custo editorial fixo! | 5 | 5 | 4 | 5 | M | B | 8 | 4,70 | 0,75 | 6,0 | **4,7** |
| 28 | **ID-28** | **Painel para Ligas Acadêmicas, Monitores e Professores (B2B2C):** Criação de trilhas, provas de admissão de liga e mapa de calor de erros da turma. | 5 | 4 | 4 | 4 | B | B | 6 | 4,35 | 0,8 | 5,0 | **4,2** |
| 29 | **ID-29** | **Mapas Mentais Interativos Gerados Automaticamente a partir do Tópico/Resumo:** Converte blocos do resumo nativo em grafo clicável (ótimo para revisão de véspera). | 4 | 4 | 4 | 4 | B | B | 8 | 4,00 | 0,75 | 5,5 | **4,4** |
| 30 | **ID-30** | **Linha do Tempo de Revisão Visual (Curva de Esquecimento por Matéria):** Mostra visualmente quais matérias estão "esfriando" antes da prova. | 3 | 2 | 5 | 4 | B | B | 8 | 3,55 | 0,8 | 4,5 | **5,0** |
| 31 | **ID-31** | **Atlas 3D Narrado por IA ("Mostre-me o plexo braquial e explique a lesão de Erb"):** Resposta direta ao Rolandic AI — a IA move a câmera, isola estruturas e narra em português! | 5 | 5 | 4 | 5 | B | M | 8 | 4,70 | 0,7 | 6,5 | **4,0** |
| 32 | **ID-32** | **Modo Laboratório Colaborativo (Sala de Estudo 3D/Microscópio com Cursor Compartilhado):** Grupo de 4 colegas gira o mesmo corpo 3D ou lâmina em tempo real estudando para a prática. | 4 | 5 | 4 | 5 | B | B | 7 | 4,35 | 0,7 | 6,0 | **3,6** |
| 33 | **ID-33** | **Módulo de Ausculta Cardíaca e Pulmonar (HA) + ECG Interativo:** Já há espaço reservado (`HA · ausculta` em `study-nav.tsx:152`); áudio de sopros/estertores CC BY/próprio + quiz de reconhecimento. | 4 | 3 | 4 | 5 | B | M | 7 | 3,95 | 0,8 | 6,0 | **3,7** |
| 34 | **ID-34** | **Correlação 3D ↔ Radiologia (Raio-X, TC e RM em Cortes Sincronizados):** Ponte de ouro entre anatomia do ciclo básico e prática clínica/internato (assets TCIA/NIH CC BY). | 5 | 4 | 4 | 5 | B | A | 7 | 4,50 | 0,75 | 7,0 | **3,4** |
| 35 | **ID-35** | **Simulador de OSCE / Estação Clínica por Voz (Paciente Virtual de IA):** Treina anamnese, empatia e checklist de exame prático para internato/Revalida. | 5 | 4 | 4 | 5 | B | M | 7 | 4,50 | 0,7 | 7,5 | **2,9** |
| 36 | **ID-36** | **Bot de Revisão Rápida no WhatsApp (3 cards/dia direto no chat):** Zero fricção de abrir app; mantém hábito diário vivo no canal nº 1 do estudante brasileiro. | 4 | 4 | 5 | 4 | B | B | 8 | 4,30 | 0,7 | 6,5 | **3,7** |
| 37 | **ID-37** | **Widgets de Tela Inicial (iOS/Android) — Meta do Dia, Streak e Próxima Prova:** Presença constante na tela do celular lembrando o hábito. | 3 | 3 | 5 | 3 | B | B | 7 | 3,60 | 0,75 | 6,0 | **3,2** |
| 38 | **ID-38** | **App Nativo via Capacitor (iOS + Android) com Push, Offline e Compras In-App:** Presença nas lojas App Store/Play Store (alta credibilidade e descoberta). | 4 | 3 | 5 | 3 | B | B | 9 | 3,95 | 0,8 | 8,5 | **3,3** |
| 39 | **ID-39** | **Integração Moodle / Canvas (Importar Datas de Provas e Ementas via ICS/LTI):** Reduz esforço de onboarding de faculdades e turmas B2B. | 4 | 2 | 3 | 3 | B | B | 5 | 3,15 | 0,7 | 5,0 | **2,2** |
| 40 | **ID-40** | **Guia de Bolso de Plantão / Internato (Doses, Escores Clínicos, Fluxogramas Offline):** Mantém o assinante pagando do 5º ao 6º ano (compete com Whitebook). | 5 | 3 | 5 | 3 | M | A | 6 | 4,30 | 0,75 | 9,0 | **2,2** |
| 41 | **ID-41** | **Calibração Empírica de Dificuldade (TRI — Teoria de Resposta ao Item):** Substitui a dificuldade editorial subjetiva por curva real de acertos da base de alunos, gerando nota ENAMED real. | 4 | 2 | 4 | 4 | B | B | 7 | 3,60 | 0,85 | 6,0 | **3,6** |
| 42 | **ID-42** | **Modo "Dissecção em Camadas + Cortes Transversais" no Atlas 3D:** Adiciona slider de profundidade (pele → fáscia → superficial → profundo → vasos/nervos → osso). | 4 | 4 | 4 | 5 | M | M | 7 | 4,15 | 0,75 | 7,0 | **3,1** |
| 43 | **ID-43** | **Certificados Verificáveis de Ligas e Maratonas de Estudo (LinkedIn/Lattes):** Estudantes de Medicina valorizam horas complementares e currículo Lattes para residência. | 3 | 4 | 3 | 3 | B | B | 7 | 3,20 | 0,75 | 4,0 | **4,2** |
| 44 | **ID-44** | **Comunidade de Dúvidas por Questão/Estrutura (Q&A Moderado com Votos + Selo Monitor):** Comentários de colegas e monitores em cada questão (fator decisivo em QConcursos/Estratégia/Sanar). | 4 | 3 | 5 | 3 | B | B | 9 | 3,95 | 0,85 | 4,5 | **6,7** |

*(Nota: todas as 44 ideias foram priorizadas para distribuição realista nas Fases 1 a 5 do [Plano Mestre](./08-PLANO-MESTRE.md).)*
