# 05 · Guia do Gemini Notebook

O Gemini Notebook (antigo NotebookLM) é a **fábrica de rascunhos**: lê os livros e planos de ensino e devolve texto estruturado e com citação. Ele não publica nada. Todo rascunho passa pela ferramenta de conversão, pelo DeepSeek (só formato) e pela revisão humana.

## 1. Organização dos notebooks

- Um notebook por **matéria** (ex.: "MAC I"), com os livros da bibliografia básica e o plano de ensino como fontes. Se uma matéria tiver muitos livros, um notebook por **área** (Anatomia, Histologia...).
- Nomear fontes de forma padronizada: `livro-id | título | edição`. O `livro-id` é o mesmo do catálogo do Atlas.
- Conferir os limites do plano (fontes por notebook, tamanho por fonte, uso por janela) logo no primeiro dia e anotar. Os limites de uso se renovam por janela, então enfileire as tarefas do dia.
- Subir para o notebook só material que vocês podem usar. Os rascunhos são para uso interno; o produto final é paráfrase própria.

## 2. Regras fixas para todo prompt

Cole este bloco no começo de qualquer prompt:

```text
REGRAS: use SOMENTE as fontes deste notebook. Escreva sempre em palavras próprias, sem copiar frases do livro. Cite a fonte de cada afirmação no formato [livro-id p. N], com a página do PDF. Se a informação não estiver nas fontes, escreva "NÃO ENCONTRADO NAS FONTES" em vez de completar de memória. Não invente valores, doses, classificações nem nomes. Não faça introduções nem conclusões fora do formato pedido. Responda em português do Brasil. Use exatamente o formato indicado.
```

## 3. G1 · Extrair OAs e módulos de um plano de ensino

```text
[REGRAS]
Tarefa: leia o plano de ensino da matéria [MATÉRIA] e a unidade/tema [TEMA]. Gere uma tabela com os objetivos de aprendizagem (OA). Cada OA começa com "O aluno consegue" e um verbo observável (identificar, comparar, explicar, aplicar, interpretar...). Colunas: nº | OA | tema do plano | livro e página onde está o conteúdo | complexidade (1 baixa, 2 média, 3 alta) | OA visual/espacial? (sim/não). Depois da tabela, proponha o agrupamento em módulos de 30 a 50 OAs, cada módulo dividido em aulas de cerca de 10 OAs (cada aula equivale a uma videoaula de uns 50 minutos), com um título para cada módulo e cada aula. Por fim, liste os OAs do plano que NÃO têm conteúdo nas fontes anexadas.
```

## 4. G2 · Resumo no formato v1

```text
[REGRAS]
Tarefa: escreva o resumo didático do tópico [TÓPICO], cobrindo os OAs [lista de OAs]. Público: aluno do [período]. Do simples para o complexo; explique o porquê antes do detalhe; use um exemplo clínico; sem listas soltas de fatos. Aprofunde: este material deve permitir que alguém entenda o assunto sem ler o livro, então explique os mecanismos e as relações, e não só os nomes. Use EXATAMENTE este formato:

---
slug: [slug-do-modulo-ou-aula]
materia: [matéria]
area: [área]
fontes: [livro-id, livro-id]
modelo: v1
---
## IDEIA CENTRAL
(2 a 4 frases)
## POR QUE IMPORTA
(clínica e prova, 3 a 5 frases)
## OBJETIVOS
1. O aluno consegue ...
## CONCEITOS-CHAVE
### [Nome do conceito] [livro-id p. N]
(explicação em parágrafos curtos; destaque o que é mais cobrado)
## COMO FUNCIONA
(passo a passo; use "1. 2. 3." quando for processo) [livro-id p. N]
## TABELA: [o que se compara]
| item | característica A | característica B |
(com fonte abaixo da tabela)
## ERROS COMUNS
- ... [livro-id p. N]
## CLÍNICA
(caso curto ou correlação clínica) [livro-id p. N]
## LIGAÇÕES
- tipo:id | porque se liga (tipos aceitos: nervo, musculo, topico, ferramenta)
## AUTOTESTE
Q: ... | A: ... | fonte: [livro-id p. N]
(1 por OA)
## CADERNO
(8 a 15 linhas curtas para copiar no caderno)
## FONTES
- livro-id p. N-M: o que foi usado
```

## 5. G3 · Flashcards

```text
[REGRAS]
Tarefa: crie flashcards para os OAs [lista]. Um conceito por cartão; a frente pede lembrar, não reconhecer. Quantidade: [N] cartões. Formato, uma linha por cartão:
F: frente | V: verso curto | fonte: [livro-id p. N] | OA: [nº] | dificuldade: 1-3
Não repita conteúdo entre cartões. Não use "todas as anteriores" nem pegadinhas.
```

## 6. G4 · Questões objetivas

```text
[REGRAS]
Tarefa: crie [N] questões objetivas para os OAs [lista], com mix de 60% fixação, 30% aplicação/caso clínico e 10% integração. Uma única alternativa correta; 4 alternativas (A a D); distratores plausíveis do mesmo tipo da resposta correta. Formato:
Q[nº]: enunciado
A) ... B) ... C) ... D) ...
GABARITO: letra
EXPLICAÇÃO: por que a correta está certa e por que cada outra está errada
FONTE: [livro-id p. N]
OA: [nº] | DIFICULDADE: 1-3 | TIPO: fixação|aplicação|integração
Não use "nenhuma das anteriores". Não repita o enunciado do livro.
```

## 7. G5 · Roteiro de videoaula de 50 minutos (rascunho)

```text
[REGRAS]
Tarefa: escreva o roteiro da aula [título], cobrindo os OAs [lista de cerca de 10 OAs], para um vídeo de cerca de 50 minutos falado por um estudante de medicina, completo, aprofundado e muito didático, de modo que qualquer pessoa entenda. Estrutura obrigatória:
1. ABERTURA (2 a 3 min): objetivos da aula e por que importa.
2. BLOCO 1 (cerca de 22 min): 3 a 4 CAPÍTULOS de 4 a 8 min. Para cada capítulo: título | OAs cobertos | o que dizer (explicação em etapas, do simples ao complexo, com uma analogia só se ajudar) | o que mostrar na tela (sem imagens de livros; sugira estrutura 3D, lâmina, esquema desenhado ou tabela) | tempo estimado. Feche o bloco com 2 a 3 perguntas de verificação com resposta.
3. PAUSA (5 min): uma frase de chamada para o aluno descansar e o que ele deve lembrar ao voltar.
4. BLOCO 2 (cerca de 22 min): mesmo formato, incluindo um caso clínico curto e os erros mais comuns. Feche com 2 a 3 perguntas de verificação.
5. FECHAMENTO (2 a 3 min): 3 pontos-chave e o que fazer depois (cartões e questões da aula).
Cite a fonte de cada capítulo [livro-id p. N]. Marque com [CONFERIR] qualquer ponto em que a fonte seja fraca.
```

## 8. G6 · Verificação cruzada (antes de converter)

```text
[REGRAS]
Tarefa: leia o texto a seguir. Liste (1) as afirmações que NÃO têm apoio nas fontes do notebook; (2) as afirmações com página citada errada; (3) trechos que reproduzem frases do livro quase literalmente; (4) afirmações que parecem corretas mas imprecisas (valores, nomes, classificações). Para cada item: trecho, problema, página correta se houver.
[cole o rascunho]
```

## 9. Fluxo de uma unidade

1. G1 para o plano de ensino → ficha do módulo aprovada.
2. G2 para cada aula e para o resumo mestre (um tópico por vez).
3. G6 no rascunho; corrigir o que for apontado.
4. Salvar em `content/entrada/<slug>.md`.
5. G3 e G4 para cartões e questões; salvar em `content/entrada/<slug>.cartoes.md` e `.questoes.md`.
6. G5 para o roteiro da aula de 50 min (o roteiro final é de vocês).
7. Rodar o conversor (documento 03/04); revisão humana; registro no manifesto.

## 10. Cuidados

- O Gemini às vezes completa com conhecimento próprio: por isso a regra "NÃO ENCONTRADO NAS FONTES" e o G6.
- Um tópico por vez rende mais qualidade do que "resuma o livro". Para roteiros de 50 min, gere um bloco por vez (bloco 1, depois bloco 2) se a resposta vier curta.
- Cuidado com figuras: o Gemini pode referir "Figura X" do livro. Remova toda referência a figuras de livro; o app usa o 3D, as lâminas e esquemas próprios.
- Guarde o prompt usado no cabeçalho do arquivo (campo `modelo`) para reprodutibilidade; se mudar o molde, aumente a versão.
