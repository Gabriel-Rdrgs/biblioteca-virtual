# 09 · Meu planejamento de agora (Gabriel): 08/12 a 21/12 e a sprint

Plano de ação pessoal para chegar pronto a 22/12. Ajuste os horários à sua carga de prova e de faculdade; o que importa são as **dependências**, não a hora de cada coisa. Duração estimada entre parênteses.

## Regra geral

Faça primeiro o que **destrava os outros**: a arquitetura (Claude), a ficha do módulo (Gemini) e a ferramenta de validação. O resto roda em paralelo no Cline e com o Antônio.

## Dia a dia

| Data                 | O que fazer                                                                                                                                                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ter 08/12 (hoje)** | (1) Copiar os documentos 00 a 10 e o manifesto para `docs/produto/` e `content/`; commitar (Cline, 15 min). (2) Conferir se os prompts anteriores foram executados: o do Cline (histórico e TAREFA-ATUAL) e o do Claude (masseter, commits, branches e push). (3) Mandar este pacote ao Antônio e marcar a conversa de sexta |
| **Qua 09/12**        | Sessão Claude 1 (`/clear` antes): prompt mestre (documento 08), checagem de contradições e depois o **P1** (arquitetura). Em paralelo, Cline: tarefa atual do TAREFA-ATUAL (cards e filtro). Você: reunir o plano de ensino de Bioquímica e confirmar a matéria da grade (60 min)                                            |
| **Qui 10/12**        | Revisar o `ARQUITETURA-CONTEUDO.md` e responder às perguntas do Claude (45 min). Montar o notebook "Atlas · Bioquímica" (E0), nomear fontes e conferir se o Lehninger está extraído por página (60 min)                                                                                                                      |
| **Sex 11/12**        | **Conversa com o Antônio** (45 min): papéis, acordo escrito simples, setup de gravação, agenda do equipamento. Definir o **revisor científico** de Bioquímica. Levantar o calendário de provas de dez/jan (30 min). Rodar G8 com o seu roteiro e o plano; começar a revisão dos OAs (60 min)                                 |
| **Sáb 12/12**        | Fechar a ficha do M1 (documento 10 com os ajustes do plano). Rodar G2 no tópico-piloto (Aula 1, bloco 1) e G6. Antônio: G1 do Crânio                                                                                                                                                                                         |
| **Dom 13/12**        | Rodar G2 mais 2 tópicos curtos (um com tabela, um com fluxo) para servir de **arquivos-piloto** da ferramenta; guardar em `content/entrada/`. Descanso                                                                                                                                                                       |
| **Seg 14/12**        | **Sessão Claude 2:** P2 (molde + ferramenta conversora/validadora), usando os 3 arquivos-piloto. Revisar a ficha do Crânio com o Antônio                                                                                                                                                                                     |
| **Ter 15/12**        | Continuar o P2 se a sessão pediu mais. Cline: CI no GitHub Actions. Você: roteiro da aula 1 do M1 (G5), usando o seu roteiro (90 min)                                                                                                                                                                                        |
| **Qua 16/12**        | Primeiro teste da linha: rodar o validador no resumo da aula 1; DeepSeek corrige formato; registrar rendimento e defeitos no manifesto. Montar o modelo de slides e de tela (60 min)                                                                                                                                         |
| **Qui 17/12**        | Revisão científica do piloto (você e o Antônio). Desenhar os primeiros 3 diagramas próprios do M1 (60 a 90 min). Teste curto de gravação de áudio                                                                                                                                                                            |
| **Sex 18/12**        | Antônio grava um trecho de 10 min como teste. Fichas do M1 e do Crânio **aprovadas**; manifesto preenchido. Claude: sessão curta de auditoria do piloto (P4) se sobrar limite                                                                                                                                                |
| **Sáb 19/12**        | Buffer para o que atrasou. Preparar a agenda do equipamento e o quadro de tarefas das semanas S1 e S2                                                                                                                                                                                                                        |
| **Dom 20/12**        | Descanso e revisão do plano; conferir `git status` e o backup dos arquivos                                                                                                                                                                                                                                                   |
| **Seg 21/12**        | **G0** (45 min, você e o Antônio): arquitetura aprovada, ferramenta funcionando em 3 tópicos, fichas aprovadas, gravação testada, revisor científico definido. Se falhar, a sprint começa com 2 a 3 dias de preparação                                                                                                       |

## Durante a sprint (resumo das suas semanas)

- **S1 (22 a 28/12):** resumo mestre do M1 pelo pipeline; roteiro, gravação e **medição de tempo** da aula 1; decidir o escopo no G1 (28/12).
- **S2 (29/12 a 04/01):** edição e publicação da aula 1; roteiro e gravação da aula 2; flashcards.
- **S3 (05 a 11/01):** edição da aula 2; aula 3 (aprofundamento); questões.
- **S4 (12 a 18/01):** edição da aula 3; simulado; resumo mestre do M2.
- **S5 (19 a 25/01):** cartões e questões do M2; ENAMED; revisão cruzada do Crânio.
- **S6 (26/01 a 01/02):** integração, piloto com a turma e fechamento do M2 em versão texto.

Rotina de cada dia: 10 min de abertura, 3 blocos de 70 min, 2 pausas de 10 min e registro no fim (documento 02).

## O que delegar e o que não delegar

- **Delegue ao Cline:** CI, filtros e telas pequenas, preenchimento do registro de conteúdo, correção de formato do validador, conversão de cartões e questões para seeds.
- **Delegue ao Gemini:** rascunho de resumos, cartões, questões e roteiros (sempre com as regras G0 e depois G6).
- **Reserve ao Claude:** arquitetura, ferramenta de validação, segurança e contas, agendador, auditoria semanal.
- **Não delegue:** revisão científica, decisão de `reviewStatus`, licença das imagens e o acordo entre você e o Antônio.

## Decisões que ainda dependem de você

1. Matéria da grade em que a Bioquímica aparece e o que o plano diz sobre carboidratos.
2. Revisor científico de Bioquímica.
3. Se Natal (25/12) e Ano-Novo (01/01) entram nas 4 horas diárias.
4. Calendário de provas de dezembro e janeiro e como ele afeta a sprint.
5. Hospedagem de vídeo (200 min por módulo) e orçamento.
6. Acordo societário e direitos autorais com o Antônio.
