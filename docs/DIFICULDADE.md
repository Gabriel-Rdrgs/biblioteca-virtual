# Dificuldade das questões (escala de 5 níveis)

Toda questão do banco e toda estação da prova prática tem um campo `difficulty` de 1 a 5. Este
documento diz o que cada nível significa, como classificar uma questão nova e o que o número **não**
mede. O código da escala está em `src/lib/domain/difficulty.ts`; a classificação de cada questão,
com as notas da rubrica, em `docs/dificuldade/classificacao.csv`.

## O que o nível mede (e o que não mede)

É a **dificuldade editorial**: a estimativa de quanto a questão exige de um aluno do 1º período
**que estudou o conteúdo** (a aula, o resumo e os livros indicados). Não é a taxa real de acerto da
turma: essa só se conhece depois que muitos alunos respondem, e pode discordar do nível. Quando
houver dados de acerto, eles servem para revisar a rubrica, não para trocar o nível sozinhos.

| Nível | Rótulo        | Rótulo curto | Soma da rubrica |
| ----- | ------------- | ------------ | --------------- |
| 1     | Muito fácil   | M. fácil     | 0 a 1           |
| 2     | Fácil         | Fácil        | 2 a 3           |
| 3     | Média         | Média        | 4 a 5           |
| 4     | Difícil       | Difícil      | 6 a 7           |
| 5     | Muito difícil | M. difícil   | 8 a 10          |

## A rubrica

Cinco critérios, cada um com nota 0, 1 ou 2. A soma (0 a 10) dá o nível pela tabela acima.

| Critério                 | 0                  | 1                                  | 2                                                            |
| ------------------------ | ------------------ | ---------------------------------- | ------------------------------------------------------------ |
| **A. Demanda cognitiva** | lembrar            | compreender, explicar, diferenciar | aplicar a um caso, analisar ou integrar áreas                |
| **B. Passos**            | um passo           | dois a três                        | quatro ou mais, ou cadeia de causa e efeito                  |
| **C. Contexto**          | pergunta direta    | caso com dados claros              | caso com dados implícitos ou com ruído                       |
| **D. Distratores**       | óbvios             | plausíveis                         | próximos entre si (armadilha, exceção, combinações I-II-III) |
| **D. (discursiva)**      | uma resposta curta | duas a três ideias                 | quatro ou mais ideias, ou argumentação                       |
| **E. Especificidade**    | núcleo do eixo     | importante, mas secundário         | detalhe, exceção, número ou fronteira entre eixos            |

### Regras

1. **Discursiva com vários itens:** um nível só, pesando o item mais exigente.
2. **Resposta literal:** a questão que a aula responde palavra por palavra é no máximo Fácil.
3. **Caso que integra duas áreas** começa em Média.
4. **Eixo concentrado:** se mais de 60% das questões de um eixo caem num nível só, releia o eixo e
   confirme (ou corrija) antes de fechar.
5. **Estação da prova prática:** um nível por estação, pesando a pergunta mais exigente (as perguntas
   das estações não têm id próprio).

### Convenções adotadas na primeira classificação

- **Caso decorativo vale C = 0.** Se o caso só enfeita e a pergunta se responde sem ele, conta como
  pergunta direta.
- **Reconhecer um padrão clínico conhecido vale A = 1**; deduzir a resposta de um mecanismo vale A = 2.
- **Tríade de nomes vizinhos vale D = 2** (epineuro, perineuro e endoneuro; limitante elástica
  interna e externa; epitélio queratinizado e não queratinizado): é a confusão típica.
- **Ler o número ou a seta de uma figura vale C = 1** (o dado está na imagem, não no enunciado).
- **Banco antigo sem aula própria:** o resumo e os livros indicados contam como "a aula" da regra 2.
- **Pressão de tempo** (a prova prática tem 1:30 de leitura e 1:30 de resposta) não entra na rubrica.

## Âncoras: duas questões reais por nível

Use estas questões como régua ao classificar uma nova. A nota entre parênteses segue a ordem
A B C D E.

**1 · Muito fácil**

- `anat-o16` (0 0 0 0 0): o enunciado descreve a "fatia horizontal" da tomografia e pede o nome do
  plano; a definição já está no texto.
- `aes1-mit-o02` (0 0 0 0 0): onde ocorre o ciclo de Krebs. Lembrar um fato central, com
  distratores que não se confundem.

**2 · Fácil**

- `paras-o18` (1 0 1 0 0): amebas comensais num exame admissional; o enunciado diz que não há dano, e
  a tarefa é dar o nome da relação.
- `anat-n2-o14` (1 0 1 0 0): punho caído depois de fratura do úmero; reconhecer o padrão do nervo
  radial.

**3 · Média**

- `paras-o35` (1 1 1 1 0): paciente com AIDS, lesões cerebrais em anel, IgG positiva e IgM negativa;
  concluir que é reativação, e não infecção recente.
- `aes1-tra-o08` (2 1 1 1 0): a ouabaína para a bomba de Na⁺/K⁺ e a absorção de glicose cai; deduzir
  que o simporte depende do gradiente que a bomba mantém.

**4 · Difícil**

- `aes-o49` (2 2 1 1 1): disceratose congênita; ligar telômeros curtos à resposta ao dano do DNA, à
  p53 e ao esgotamento da medula óssea.
- `anat-d4` (2 2 1 2 0): bolada na têmpora com intervalo lúcido; identificar os ossos do ptério na
  figura e explicar a cadeia da fratura à artéria meníngea média e ao hematoma extradural.

**5 · Muito difícil**

- `paras-d15` (2 2 2 2 1): estrongiloidíase com hiperinfecção e sepse depois de corticoide; ciclo na
  figura, autoinfecção, mecanismo da sepse, método diagnóstico e a conduta que evitaria o quadro.
- `ic-d10` (2 2 1 2 1): ler um gráfico de floresta, responder ao comentário de um colega e diferenciar
  revisão narrativa, revisão sistemática e metanálise, com diretriz e ferramenta de avaliação.

## Como classificar uma questão nova

1. Leia a questão como o aluno vai ler, sem olhar o gabarito primeiro.
2. Dê a nota de cada critério (A a E). Na dúvida entre duas notas, compare com as âncoras.
3. Some e converta pela tabela; aplique as regras 1 a 3 (elas podem limitar ou elevar o nível).
4. Escreva o campo `difficulty` na questão e uma linha no `classificacao.csv`
   (`id,area,eixo,tipo,A,B,C,D,E,soma,nivel,nota`). O comando `npm run dificuldade:aplicar` grava o
   nível de cada linha do CSV no arquivo da questão; com `--check`, confere que o diff só mexeu
   em linhas de `difficulty`.
5. Ao fechar um lote, faça a auditoria cega descrita em `docs/dificuldade/auditoria.md`: sorteie 10%
   de cada arquivo (no mínimo 3), reclassifique sem olhar a nota e refaça o arquivo se mais de 10% da
   amostra divergir em mais de um nível.
6. Problemas de conteúdo achados no caminho não se corrigem junto: vão para
   `docs/dificuldade/achados.md`.

## Situação em 13/12/2026

536 questões do banco classificadas (todas as áreas, menos IESCG I, que entra depois) e as 57
estações da prova prática.

| Nível         | Objetivas | Discursivas | Estações |
| ------------- | --------- | ----------- | -------- |
| Muito fácil   | 109       | 0           | 0        |
| Fácil         | 178       | 3           | 45       |
| Média         | 126       | 33          | 12       |
| Difícil       | 25        | 46          | 0        |
| Muito difícil | 1         | 15          | 0        |

As objetivas se concentram entre Muito fácil e Média, e as discursivas entre Média e Muito difícil.
Faltam objetivas de nível 4 e 5 (sobretudo em histologia) e estações de prova prática acima de
Média; é conteúdo a produzir, não a reclassificar.

## Na tela

O selo "Dificuldade: <rótulo>" com cinco pontos aparece no topo de cada questão (componente
`src/components/exam/difficulty-badge.tsx`). Questão sem nível não mostra selo. Não há filtro nem
estatística por nível nesta versão.
