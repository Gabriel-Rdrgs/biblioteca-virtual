# 00 · Plano mestre: Atlas como produto (sprint 22/12/2026 a 02/02/2027)

Documento para: Gabriel, Antônio, Claude Code, Cline (DeepSeek) e Gemini Notebook.
Estado: versão 2 (08/12/2026), já com a decisão de **aulas de cerca de 50 minutos**. Tudo marcado "(a confirmar)" depende de uma decisão de vocês.

## 1. Objetivo da sprint

Transformar o Atlas de ferramenta da Turma XVI em um produto com **estrutura de conteúdo organizada**, uma **linha de produção validada** e um **primeiro conjunto de módulos completos** (videoaulas aprofundadas, resumo, flashcards, questões, ferramentas), prontos para um piloto fechado e uma pré-venda.

Não é objetivo desta sprint cobrir todas as matérias. É provar que a linha de produção funciona, medir quanto custa cada módulo em horas e decidir com dados o que escalar.

## 2. Tese comercial (decisão tomada em 08/12/2026)

- Vender para o **aluno**, usando a **turma como porta de entrada**: o representante cria a turma de graça, anexa planos de ensino e calendário; cada aluno assina individualmente, com desconto de turma por limiar de adesão.
- Venda para a faculdade (B2B) fica para depois de existirem turmas ativas e resultados.
- Todo conteúdo comercial precisa de licença limpa: nada NC/ND; PDFs de livros e Netter Flash Cards não entram em produto vendido; videoaulas e textos são próprios.
- Pré-requisitos técnicos para cobrar: contas individuais (Supabase Auth), pagamento, métricas de uso, termos de uso e política de privacidade (LGPD).

## 3. Decisão de formato das aulas

Videoaulas **completas e aprofundadas, de cerca de 50 minutos**, com uma pausa no meio (estilo Pomodoro) para o aluno descansar e consolidar. Cada aula cobre cerca de 10 objetivos de aprendizagem (OAs). Um módulo de 40 OAs tem 4 aulas (200 minutos de vídeo). Detalhes do desenho da aula no documento 01.

## 4. Escopo da sprint

| Nível    | Entrega                                                                                                                             | Critério                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Mínimo   | 2 módulos completos (4 aulas de 50 min cada) + arquitetura de conteúdo no app + pipeline de resumos operando                        | Matriz de completude mostra 2 módulos 100%        |
| Meta     | 2 módulos completos + 1 a 2 módulos "versão texto" (resumo mestre, cartões, questões, sem vídeo ainda) + piloto fechado com a turma | Pelo menos 15 alunos usando por 1 semana          |
| Esticada | 3 módulos completos + etiquetas ENAMED em todo o conteúdo novo                                                                      | Só se a calibragem da S1 mostrar até 8 h por aula |

Um "módulo completo" segue a definição do item 9. Um módulo "versão texto" tem tudo menos vídeo e ferramentas, e recebe os vídeos na sprint seguinte.

## 5. Capacidade

Premissas (editáveis em `plano-de-conteudo.xlsx`, aba Parametros):

- Período: terça 22/12/2026 a terça 02/02/2027 = **43 dias corridos** (6 semanas + 1 dia).
- 4 horas por dia, por pessoa, 2 pessoas (Gabriel e Antônio), incluindo fins de semana e feriados (Natal 25/12 e Ano-Novo 01/01 caem em sextas).
- Fator de foco de 0,8 (imprevistos, descanso, retrabalho).

| Item                                                 | Cálculo   | Resultado |
| ---------------------------------------------------- | --------- | --------- |
| Horas brutas por pessoa                              | 43 × 4    | 172 h     |
| Horas brutas da dupla                                | 172 × 2   | 344 h     |
| Horas efetivas da dupla (fator 0,8)                  | 344 × 0,8 | **275 h** |
| Reserva para planejamento, piloto e calibragem (15%) |           | 41 h      |
| Reserva para integração, QA e buffer (10%)           |           | 28 h      |
| Horas de produção de conteúdo                        |           | **206 h** |

Com aulas de 50 min, um módulo de 40 OAs (complexidade média, aula pronta em 12 h) consome cerca de **91 h**: 48 h de vídeo, 12 h de resumo mestre, 27 h de cartões e questões e 4 h de QA. Um módulo "versão texto" consome cerca de 43 h. Esses tempos são **hipóteses**: a semana 1 serve para medi-los.

| Horas por aula de 50 min pronta | Horas de um módulo completo (40 OAs) | Módulos completos em 206 h |
| ------------------------------- | ------------------------------------ | -------------------------- |
| 8 h                             | 75 h                                 | 2,7                        |
| 10 h                            | 83 h                                 | 2,5                        |
| 12 h (base)                     | 91 h                                 | 2,3                        |
| 14 h                            | 99 h                                 | 2,1                        |
| 16 h                            | 107 h                                | 1,9                        |

No cenário base cabem **2 módulos completos** e sobram cerca de 24 h, o suficiente para meio módulo "versão texto". As alavancas para ampliar: reduzir o tempo por aula (modelo de slides, roteiro rascunhado pelo Gemini, gravar cada bloco de uma vez, edição só de cortes), dividir funções (um grava, outro edita), reaproveitar atlas 3D e lâminas, e estender a sprint.

## 6. Preparação (09/12 a 21/12)

Esta fase não usa as 4 h diárias, mas decide se a sprint começa pronta.

| Prazo       | Dono              | Entrega                                                                                                                          |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 11/12 (sex) | Gabriel e Antônio | Conversa de sociedade e papéis; acordo escrito simples sobre quem é dono do conteúdo (a confirmar com advogado)                  |
| 11/12 (sex) | Gabriel           | Planos de ensino de todas as matérias reunidos; lista de matérias prioritárias; calendário de provas da turma para dez/jan       |
| 14/12 (seg) | Claude + Gabriel  | `docs/ARQUITETURA-CONTEUDO.md` aprovado (prompt P1, documento 03), incluindo o recurso de vídeo com blocos, capítulos e pausa    |
| 14 a 18/12  | Cline             | Tarefa atual do `TAREFA-ATUAL.md` encerrada; CI no GitHub Actions                                                                |
| 14 a 18/12  | Claude            | Molde de resumo v1 e ferramenta conversora/validadora com 3 tópicos-piloto (prompt P2)                                           |
| 15 a 18/12  | Gabriel           | Notebooks do Gemini criados por matéria (documento 05); G1 rodado nos planos de ensino                                           |
| 18/12 (sex) | Gabriel + Gemini  | Mapa de módulos das matérias prioritárias (30 a 50 OAs cada), com OAs, para aprovação                                            |
| 18/12 (sex) | Antônio           | Setup de gravação testado: áudio, luz, enquadramento, modelo de slides, 1 trecho-teste de 10 min                                 |
| 21/12 (seg) | Todos             | **G0**: revisão. Critério: arquitetura aprovada, ferramenta funcionando em 3 tópicos, mapa de módulos aprovado, gravação testada |

Se o G0 falhar, a sprint começa com 2 a 3 dias de preparação em vez de produção.

## 7. Cronograma da sprint

Semanas de terça a segunda; revisão semanal toda segunda-feira (45 min).

| Bloco | Datas         | Foco                                                                                                                                                      | Gate (segunda)                                                |
| ----- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| S1    | 22 a 28/12    | Calibragem: gravar a aula 1 do módulo 1 inteira (50 min) e medir horas reais por etapa; resumo mestre do módulo 1 pelo pipeline; medir cartões e questões | **G1 28/12**: tempos medidos; decidir escopo (2 ou 3 módulos) |
| S2    | 29/12 a 04/01 | Módulo 1: aulas 2 e 3; cartões e questões em paralelo                                                                                                     | **G2 04/01**: módulo 1 em 60%                                 |
| S3    | 05 a 11/01    | Módulo 1: aula 4, simulado, ferramentas do módulo, revisão cruzada                                                                                        | 11/01: módulo 1 completo                                      |
| S4    | 12 a 18/01    | Módulo 2: aulas 1 e 2; resumo mestre e cartões                                                                                                            | **G3 18/01**: módulo 2 em 50%                                 |
| S5    | 19 a 25/01    | Módulo 2: aulas 3 e 4; questões, simulado, etiquetas ENAMED                                                                                               | 25/01: módulo 2 completo                                      |
| S6    | 26/01 a 01/02 | Integração, matriz de completude, piloto fechado com a turma, correções; texto do módulo 3 com a sobra de horas                                           | **G4 01/02**: critério de escopo (seção 4)                    |
| S7    | 02/02         | Retrospectiva e decisão: pré-venda, preço, próxima sprint                                                                                                 |                                                               |

Regra de ouro: se um gate falhar, **corta-se escopo**, nunca qualidade. Corta-se, nessa ordem: módulo "versão texto", etiquetas ENAMED, ferramentas novas, a 4ª aula do módulo 2 (que passa para a sprint seguinte). Não se corta a revisão cruzada.

## 8. Distribuição de horas (275 h)

Cenário base: 2 módulos completos de 40 OAs, aulas de 50 min, 12 h por aula pronta.

| Atividade                                                                   | Horas   |
| --------------------------------------------------------------------------- | ------- |
| Planejamento, piloto, calibragem                                            | 41      |
| Videoaulas (8 aulas × 12 h: roteiro, gravação, edição, revisão, publicação) | 96      |
| Resumos mestres pela linha de produção (2 × 12 h)                           | 24      |
| Flashcards e questões, revisão humana (2 × 27 h)                            | 55      |
| QA dos módulos (2 × 4 h)                                                    | 8       |
| Integração, teste com a turma, buffer                                       | 28      |
| Sobra para módulo "versão texto"                                            | 23      |
| **Total**                                                                   | **275** |

## 9. Definição de pronto de um módulo

- [ ] Ficha do módulo aprovada (documento 01), com todos os OAs listados.
- [ ] Aulas de cerca de 50 minutos (dois blocos com pausa no meio), gravadas, revisadas por uma segunda pessoa, com legenda e capítulos registrados.
- [ ] Resumo mestre no formato nativo, validado pela ferramenta, com fontes (livro e página) e revisado pelo Gabriel (`reviewStatus: ok`).
- [ ] Flashcards e questões com fonte, explicação e etiqueta de dificuldade e ENAMED.
- [ ] Simulado do módulo montado.
- [ ] Ferramentas do módulo conectadas (3D, lâminas, prática), se a decisão da matriz foi "construir".
- [ ] Revisões espaçadas agendadas.
- [ ] `npm run check` verde e a matriz de completude do `/admin` mostrando o módulo em verde.

## 10. Métricas

Por semana: horas reais por tipo de entrega (e por aula de 50 min); módulos completos; erros que a ferramenta barrou; itens devolvidos na revisão. No piloto: alunos ativos por semana, sessões por aluno, **em que minuto os alunos abandonam as aulas de 50 min** (o player deve registrar), conclusão das revisões do dia, questões respondidas e a nota que dão ao conteúdo (1 a 5).

## 11. Riscos

| Risco                                                          | Mitigação                                                                                                                                                               |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Provas da turma em dez/jan competem com as 4 h                 | Mapear calendário até 11/12; reduzir escopo na semana da prova                                                                                                          |
| Gravação e edição mais lentas que o previsto (aulas de 50 min) | Medir na S1; usar modelo de slides e roteiro rascunhado; dividir gravação e edição; cortar a 4ª aula do módulo 2 antes de cortar qualidade                              |
| Aulas longas perdem a atenção do aluno                         | Dois blocos de ~22 min com pausa, capítulos de 4 a 8 min com marcação de tempo, perguntas de verificação ao fim de cada bloco, retomada de onde parou; medir o abandono |
| Erro médico em conteúdo gerado                                 | Fonte com página obrigatória; revisão do Gabriel; revisão cruzada; auditoria do Claude por amostra                                                                      |
| Cópia de trechos dos livros                                    | Verificação de sobreposição na ferramenta; paráfrase; nenhuma figura de livro                                                                                           |
| Limite do Claude estourar                                      | Claude só em 5 tarefas definidas; sessão limpa com `/clear`                                                                                                             |
| Dependência de uma pessoa                                      | Documentos versionados no repositório; revisão cruzada                                                                                                                  |
| Questões societárias e de direito autoral                      | Acordo escrito antes de gravar em volume; advogado e contador                                                                                                           |
| LGPD ao criar contas                                           | Política de privacidade e consentimento antes do piloto                                                                                                                 |

## 12. Decisões em aberto (a confirmar)

1. Papéis exatos de cada um nas videoaulas (quem roteiriza, grava, edita).
2. Hospedagem de vídeo (R2 já existe; avaliar serviço de streaming) e custo, agora com 200 min por módulo.
3. Se 22/12 a 02/02 inclui trabalhar em 25/12 e 01/01.
4. Quais são os 2 módulos prioritários (sugestão: Crânio e mais um com peso alto na próxima prova).
5. Se o ENAMED entra como etiqueta já nesta sprint (recomendado: sim, só como campo).
6. Preço e desconto de turma para a pré-venda.

## 13. Mapa dos documentos

| Arquivo                               | Para quem                      |
| ------------------------------------- | ------------------------------ |
| 00 Plano mestre (este)                | Todos                          |
| 01 Metodologia de dimensionamento     | Gabriel, Antônio, Claude       |
| 02 Guia de trabalho Gabriel e Antônio | Gabriel, Antônio               |
| 03 Guia e prompts do Claude Code      | Gabriel (para colar no Claude) |
| 04 Guia do Cline (DeepSeek)           | Gabriel, Cline                 |
| 05 Guia do Gemini Notebook            | Gabriel, Antônio               |
| plano-de-conteudo.xlsx                | Gabriel, Antônio               |

Sugestão: copie os documentos para `docs/produto/` no repositório e acrescente uma linha no `CLAUDE.md` e no `.clinerules` apontando para esta pasta.
