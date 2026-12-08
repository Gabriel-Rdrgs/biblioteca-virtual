# 01 · Metodologia: como dimensionar matérias, módulos e conteúdos

Objetivo: transformar o plano de ensino de cada matéria em um plano de conteúdo com **módulos, aulas de ~50 minutos, resumos, flashcards, questões e ferramentas**, com números justificados e revisáveis. Os números abaixo são **parâmetros iniciais**: a semana 1 da sprint mede os tempos reais, e a planilha `plano-de-conteudo.xlsx` recalcula tudo.

## 1. Vocabulário (para todo mundo usar igual)

| Termo   | Significado                                                                                                               |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| Matéria | Unidade da grade da faculdade (MAC I, HA I, IESCG I...). Não contém conteúdo; aponta para módulos                         |
| Área    | Campo do conhecimento (Anatomia, Histologia, Embriologia, Parasitologia...)                                               |
| Módulo  | Conjunto coeso de assuntos de uma área (ex.: "Crânio"). Tem 30 a 50 OAs e 1 resumo mestre                                 |
| Aula    | Videoaula de cerca de 50 min (dois blocos com pausa no meio), resumo curto, cartões e questões. Um módulo tem 3 a 5 aulas |
| OA      | Objetivo de aprendizagem: frase observável "o aluno consegue...". É a unidade de contagem de tudo                         |
| Recurso | Qualquer item ligado a uma aula ou módulo: vídeo, resumo, cartões, questões, ferramenta, simulado                         |
| Lição   | Termo que já existe no app (atlas 3D e aulas ligadas). Não reutilizar para "aula"                                         |

## 2. Processo para gerar o plano de uma matéria (7 passos)

1. **Reunir insumos:** plano de ensino (ementa, cronograma, bibliografia), calendário de provas, provas antigas se existirem, lista de livros já na biblioteca.
2. **Extrair OAs com o Gemini** (prompt G1, documento 05), uma unidade do plano por vez. Saída: tabela de OAs por tema, com página da bibliografia.
3. **Agrupar OAs em módulos.** Regra: um módulo tem entre 30 e 50 OAs (3 a 5 aulas de cerca de 10 OAs) e um tema coeso. Menos de 30, junte com um vizinho; mais de 50, divida.
4. **Dimensionar** com as fórmulas da seção 3 (a planilha faz isso).
5. **Priorizar** pelo peso na prova e pela complexidade (seção 5).
6. **Decidir as ferramentas** com a matriz da seção 4.
7. **Aprovar a ficha do módulo** (seção 6). O Gabriel revisa e aprova; o Claude só entra se houver dúvida estrutural. A ficha aprovada vira uma linha do manifesto de produção.

## 3. Fórmulas de dimensionamento (parâmetros iniciais)

Seja N = número de OAs do módulo, C = complexidade (1 baixa, 2 média, 3 alta).

| Item                  | Regra inicial                                                                           | Exemplo, N = 40, C = 2 |
| --------------------- | --------------------------------------------------------------------------------------- | ---------------------- |
| Aulas                 | arredondar para cima (N ÷ 10); 8 a 12 OAs por aula, cerca de 5 min de explicação por OA | 4 aulas                |
| Duração do vídeo      | cerca de 50 min por aula: bloco 1 (~22 min), pausa de 5 min, bloco 2 (~22 min)          | 200 min no total       |
| Resumo mestre         | 1 por módulo; cobre 100% dos OAs                                                        | 1                      |
| Resumo curto por aula | 1 por aula, 1 a 2 telas, só o essencial da aula                                         | 4                      |
| Flashcards            | 4 por OA; × 1,2 se C = 2; × 1,5 se C = 3; um conceito por cartão                        | 192                    |
| Questões              | 3 por OA; × 1,2 se C = 2; × 1,5 se C = 3                                                | 144                    |
| Mix de questões       | 60% fixação, 30% aplicação/caso, 10% integração entre áreas                             | 86 / 43 / 14           |
| Simulado do módulo    | 20 a 30 questões amostradas do banco do módulo                                          | 1                      |
| Autoteste do resumo   | 1 pergunta por OA, dentro do resumo                                                     | 40                     |
| Discursivas           | 1 por 5 OAs, só nas matérias que têm prova discursiva ou prática                        | 8                      |

Observação: o app usa 4 alternativas nas objetivas (mesmo formato do ENAMED). Toda questão tem explicação, fonte com página, dificuldade (1 a 3) e etiquetas ENAMED.

### Estimativa de horas por módulo (hipóteses a medir na S1)

| Atividade                                                                                              | Hora estimada                   |
| ------------------------------------------------------------------------------------------------------ | ------------------------------- |
| Aula de 50 min pronta (roteiro 3 h, gravação 2 h, edição 4 h, revisão 2 h, publicação e capítulos 1 h) | 12 h por aula (faixa 8 a 16 h)  |
| Resumo mestre via pipeline (Gemini, conversão, revisão humana)                                         | 0,3 h por OA (12 h para 40 OAs) |
| Revisão humana de flashcards                                                                           | 33 cartões por hora             |
| Revisão humana de questões                                                                             | cerca de 7 por hora             |
| QA, links, matriz de completude                                                                        | 4 h por módulo                  |

Exemplo (N = 40, C = 2): 4 aulas × 12 = 48 h; resumo 12 h; 192 cartões ÷ 33 = 5,8 h; 144 questões ÷ 6,7 = 21,5 h; QA 4 h. Total aproximado: **91 h** (43 h sem o vídeo). Se o piloto mostrar tempos diferentes, troque os parâmetros na planilha.

### Como reduzir o tempo por aula sem perder profundidade

- Modelo de slides e de tela padrão para todas as aulas; cada aula só preenche conteúdo.
- Roteiro rascunhado pelo Gemini (prompt G5), revisado e reescrito por vocês.
- Gravar cada bloco de 22 min de uma vez, com ensaio curto antes; cortar só erros.
- Um grava e o outro edita, em paralelo, na semana seguinte.
- Reaproveitar o atlas 3D, as lâminas e os esquemas próprios em várias aulas.

### Desenho da aula de 50 minutos

| Trecho     | Duração   | Conteúdo                                                                                            |
| ---------- | --------- | --------------------------------------------------------------------------------------------------- |
| Abertura   | 2 a 3 min | Objetivos da aula (OAs) e por que importa                                                           |
| Bloco 1    | ~22 min   | 3 a 4 capítulos de 4 a 8 min, cada um com um grupo de OAs; fecha com 2 a 3 perguntas de verificação |
| Pausa      | 5 min     | Tela de pausa no player (estilo Pomodoro); sem conteúdo novo                                        |
| Bloco 2    | ~22 min   | 3 a 4 capítulos; caso clínico e erros comuns; fecha com verificação                                 |
| Fechamento | 2 a 3 min | 3 pontos-chave e o que fazer depois (cartões e questões da aula)                                    |

Cada capítulo tem marcação de tempo e pode ser assistido sozinho. O player lembra onde o aluno parou e registra em que minuto ele abandona.

Nota de evidência: pesquisas com vídeos de cursos abertos online (MOOCs) mostram que o engajamento cai em vídeos longos, mas esses dados vêm de cursos abertos e não de alunos preparando prova; um estudo com alunos de graduação sugere uma regra prática de 12 a 20 minutos por sessão de vídeo. Aulas de 50 min são uma escolha de produto legítima, e o que as sustenta é a segmentação em capítulos, a pausa e a verificação ativa. Pausas fixas reduzem a fadiga, mas os estudos não mostram ganho de produtividade, e 25 minutos não é um número mágico. Por isso: **meça o abandono e teste o tamanho dos blocos com a turma**.

## 4. Matriz de decisão: a ferramenta vale a pena?

Cada ferramenta candidata recebe nota de 0 a 3 em seis critérios. O critério de licença é um portão: nota 0 elimina.

| Critério                  | Peso       | Pergunta                                                                                                       |
| ------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------- |
| Necessidade interativa    | 3          | O aluno aprende algo que texto e vídeo não ensinam (ver em 3D, comparar lâminas, ouvir um som)?                |
| Peso na prova e no ENAMED | 3          | A prova cobra isso de forma prática ou visual?                                                                 |
| Reaproveitamento          | 2          | Serve para 3 ou mais módulos?                                                                                  |
| Licença da fonte          | 2 (portão) | Existe fonte de imagem, áudio ou modelo com licença que permita venda (CC BY, CC BY-SA, CC0, domínio público)? |
| Facilidade de construir   | 2          | Quanto mais fácil, maior a nota (3 = poucos dias; 0 = semanas)                                                 |
| Diferencial de mercado    | 1          | Os concorrentes não oferecem isso? (hipótese a validar)                                                        |

Nota final = soma (peso × nota) ÷ (3 × soma dos pesos). Decisão: **70% ou mais, construir; 40% a 69%, adiar; abaixo de 40%, descartar**. Ferramenta só entra em um módulo se passar na matriz **e** o módulo tiver conteúdo suficiente para usá-la. A planilha traz a matriz pronta com exemplos em rascunho.

## 5. Priorização de módulos

Pontuação = (peso na prova × 10) + complexidade. Peso na prova: 1 (pouco cobrado), 2, 3 (muito cobrado). Ordene em ordem decrescente e produza de cima para baixo, até acabar a capacidade da sprint (a planilha marca "Cabe" e "Fora da sprint"). Desempate: módulos que já têm ativos prontos (3D, lâminas, cartões) saem mais baratos.

## 6. Ficha de módulo (modelo)

Preencha uma por módulo e guarde em `docs/produto/modulos/<id>.md`.

```
id: anat.cranio
matéria(s) da grade: MAC I
área: Anatomia
título: Crânio
responsável pelo conteúdo: ...
responsável pelo vídeo: ...
prova(s) que cobram: ... (data)
bibliografia: livro, capítulos, páginas
OAs (N = ...):
  1. O aluno consegue ... [livro p. X]
  2. ...
complexidade (1-3): ...  peso na prova (1-3): ...
aulas (cada uma com os OAs que cobre):
  a01 ... (50 min): OA 1-10
  a02 ... (50 min): OA 11-20
metas: resumo mestre 1 · flashcards ... · questões ... · simulado 1 · vídeos: ... aulas de ~50 min
ferramentas decididas (matriz): ...
etiquetas ENAMED: área ..., etapa (2º/4º/6º ano) ..., base para ...
dependências (módulos que vêm antes): ...
estado: planejado | em produção | em revisão | completo
```

## 7. Etiquetas ENAMED

Cada aula (e cada questão e cartão) carrega: `enamed.area` (conforme a matriz oficial vigente do Inep, com a **versão da matriz** registrada), `enamed.etapa` (2º, 4º ou 6º ano) e `enamed.papel` (`base` quando o conteúdo é fundamento para uma área clínica, `direto` quando é cobrado como tal). A etiqueta fica separada do conteúdo, para poder mudar quando o Inep atualizar a matriz. Conferir a matriz no manual do participante antes de preencher.

## 8. Do plano de conteúdo ao plano de estudo do aluno

O plano de conteúdo alimenta o motor de estudo. Cada aula informa sua **duração estimada de estudo** (vídeo de ~50 min + pausa + resumo + cartões + questões, em minutos) e seus **pré-requisitos**. Com isso o motor:

- distribui as aulas pelas semanas a partir do calendário da turma (uma aula de 50 min ocupa um bloco de estudo inteiro);
- prioriza por peso na prova quando o aluno tem pouco tempo (por exemplo, indicando os capítulos de maior peso dentro de cada aula);
- agenda as revisões espaçadas dos itens (cartões, questões, erros e checkpoints de aula);
- gera o modo pré-prova (revisão por área e por fraqueza) e, depois, o modo ENAMED.

A IA do aluno só converte a rotina dele (horas livres, dias) em parâmetros; o motor determinístico monta o plano. A IA da turma só lê planos de ensino e calendários para montar a grade, e um humano confere.

## 9. Perguntas para decidir em cada matéria

- Qual é a prova e quando? O que cai de cada módulo?
- Qual é o livro-base e onde o aluno costuma travar?
- Quais OAs são visuais ou espaciais (candidatos a ferramenta)?
- Há material oficial da turma (resumos, aulas) que possa ser reaproveitado, com permissão?
- Quantas horas o aluno médio dedica por semana a essa matéria?
