# 07 · Linha de produção de resumos, cartões e questões (Gemini → ferramenta → DeepSeek → humano)

Manual da linha de produção. Objetivo: produzir conteúdo didático, profundo e **no mesmo padrão sempre**, com o mínimo de desperdício de limite de IA e de horas humanas. A ideia central: **o que uma máquina consegue barrar, a máquina barra; o humano revisa só o que exige julgamento médico e didático.**

## 1. Princípios

1. **Uma fonte de verdade.** Livros e plano de ensino anexados no notebook. Nada de conhecimento "de memória" do modelo.
2. **Um tópico por vez.** Rascunhos pequenos e verificáveis rendem mais qualidade do que "resuma o capítulo".
3. **Formato fixo.** Todo rascunho nasce no formato v1 (documento 05) para a ferramenta conseguir ler e validar.
4. **Defeito barrado cedo.** Erros de formato, ligação, página e cópia são pegos por script antes de qualquer revisão humana.
5. **Humano decide o que é verdade.** Só o responsável marca `reviewStatus: ok`.
6. **Parar a linha quando o defeito se repete** (regra "andon", seção 9).
7. **Tudo rastreável.** Cada item tem linha no manifesto com status, versão do molde, erros e horas reais.

## 2. As estações

| Estação                | O que acontece                                                                                                                                  | Quem                                         | Entrada                | Saída                                           | Portão para passar                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| E0 Preparação          | Notebook da matéria criado; livros nomeados no padrão; instrução do notebook colada (G0); texto do livro extraído por página (para o validador) | Gabriel ou Antônio                           | PDFs, plano de ensino  | Notebook pronto e extração por página           | 3 páginas sorteadas conferem com o PDF                       |
| E1 Ficha do módulo     | G8 (do roteiro do autor) ou G1 (do plano) gera OAs e módulos; autor revisa                                                                      | Autor                                        | Roteiro, plano, livros | Ficha aprovada (`docs/produto/modulos/<id>.md`) | 30 a 50 OAs, cada um com livro e página; aprovada pelo autor |
| E2 Rascunho            | G2 gera o resumo no formato v1, um tópico por vez                                                                                               | Autor (usa o Gemini)                         | Ficha                  | `content/entrada/<slug>.md`                     | Formato v1 completo, todas as seções                         |
| E3 Verificação cruzada | G6 lista afirmações sem apoio, páginas erradas, cópia próxima e imprecisões                                                                     | Autor (usa o Gemini)                         | Rascunho               | Relatório de defeitos                           | Zero defeitos críticos (D1, D3, D9) abertos                  |
| E4 Validação           | `npm run resumo:validar` converte e valida                                                                                                      | Ferramenta (feita pelo Claude)               | Rascunho corrigido     | JSON de blocos ou lista de erros                | Validador verde                                              |
| E5 Correção de formato | DeepSeek corrige só o que o validador apontar                                                                                                   | Cline                                        | Erros do validador     | Validador verde                                 | Verde, e nenhum fato alterado (diff revisado)                |
| E6 Revisão científica  | Revisão humana com checklist (seção 8)                                                                                                          | Autor + revisor cruzado + revisor científico | Resumo validado        | `reviewStatus`                                  | Zero erros factuais críticos; amostra de páginas conferida   |
| E7 Cartões e questões  | G3 e G4 geram; conversão para seeds; revisão humana de **100%**                                                                                 | Autor                                        | OAs aprovados          | Seeds e testes verdes                           | Checklist de questão (documento 02)                          |
| E8 Publicação          | Commit, manifesto atualizado, matriz de completude                                                                                              | Cline                                        | Itens aprovados        | Módulo em verde na matriz                       | `npm run check` verde                                        |
| E9 Auditoria           | Claude audita 1 item a cada ~10                                                                                                                 | Claude                                       | Amostra                | Veredito e regras novas                         | Seguir, ajustar ou parar o lote                              |

## 3. Estrutura de pastas e nomes

```
content/
  entrada/                 rascunhos do Gemini (formato v1)
    <slug>.md              resumo
    <slug>.cartoes.md      flashcards
    <slug>.questoes.md     questões
    <slug>.roteiro.md      roteiro da videoaula
  manifesto-producao.csv   um item por linha (ver seção 4)
docs/produto/
  modulos/<id>.md          ficha do módulo
  duvidas.md               dúvidas de conteúdo para professor ou revisor
  escaladas.md             fila de escaladas do Cline para o Claude
src/lib/data/topicos/gerados/<slug>.json   saída da ferramenta
```

Slug: `<area>-<modulo>-<aula>` em minúsculas, sem acento (ex.: `bioq-carb-est-a01`). O slug nunca muda depois de publicado.

## 4. Manifesto de produção

Arquivo `content/manifesto-producao.csv`, modelo entregue junto com este documento. Uma linha por item (aula, resumo mestre, conjunto de cartões, conjunto de questões). Colunas: id, slug, matéria, área, módulo, aula, tipo, responsável, revisor, status, fonte do livro, páginas, versão do molde, data de geração, erros do validador, erros da revisão, horas reais e observações.

Status permitidos, nesta ordem: `planejado` → `rascunho` → `verificado` → `validado` → `corrigido` → `revisado` → `publicado`. Um item não pula etapa. `bloqueado` é permitido com o motivo em observações.

## 5. Gemini Notebook: configuração

- **Um notebook por matéria** (ou por área, se houver muitos livros). Nome do notebook: `Atlas · <matéria>`.
- **Fontes:** livros da bibliografia e o plano de ensino. Nome padronizado: `livro-id | título | edição`.
- **Instrução do notebook (G0):** cole o texto da seção 6 uma vez, nas instruções do notebook (se o produto permitir), e reforce no começo de cada prompt.
- **Limites:** o uso do Gemini Notebook é limitado por janela. Planeje **sessões de geração** de 60 a 90 minutos com uma fila de 4 a 6 tópicos já escolhidos, e não gere "para ver o que sai".
- **Piloto antes do lote:** 3 tópicos, medir (seção 9), só então lotes de 5.

## 6. Prompts da linha

Os prompts G1 a G6 estão no documento 05. Acrescente estes:

**G0 · Instrução do notebook**

```text
Você é um redator didático de Medicina. Use somente as fontes deste notebook. Escreva em palavras próprias, nunca copie frases dos livros. Cite sempre [livro-id p. N] com a página do PDF. Se algo não estiver nas fontes, escreva "NÃO ENCONTRADO NAS FONTES". Não invente números, doses, classificações nem nomes. Nunca cite "Figura X" dos livros. Explique o porquê antes do detalhe, do simples ao complexo, com exemplo clínico quando houver. Português do Brasil. Siga exatamente o formato pedido em cada prompt.
```

**G7 · Reescrita didática (sem mudar fatos)**

```text
[REGRAS]
Tarefa: reescreva o texto a seguir para ficar mais didático: ordem do simples ao complexo, definir antes de usar, um conceito novo por parágrafo, frases curtas, exemplo ou analogia correta onde ajudar. NÃO acrescente fatos novos, NÃO retire fontes, NÃO mude números. Mantenha exatamente o formato e as citações [livro-id p. N]. Depois liste em 5 linhas o que você mudou e qualquer ponto em que a mudança possa ter alterado o sentido.
[cole o texto]
```

**G8 · Do roteiro do autor para OAs**

```text
[REGRAS]
Tarefa: abaixo está o roteiro de conteúdo que o professor-autor pensou para o módulo [TÍTULO]. Transforme-o em objetivos de aprendizagem (OA), mantendo a ordem que ele definiu. Cada OA começa com "O aluno consegue" e um verbo observável. Depois, compare com o plano de ensino e as fontes: (a) marque [ACRESCENTADO] qualquer OA que você incluiu por ser exigido pelo plano ou essencial para entender o resto; (b) marque [FORA DO PLANO] qualquer OA do roteiro que não esteja no plano; (c) liste o que o plano exige e o roteiro não cobre. Para cada OA, indique livro e página, complexidade (1 a 3) e se é visual/espacial. Proponha a divisão em aulas de cerca de 10 OAs (50 min) e, se houver tema clínico separável, uma aula de aprofundamento de cerca de 8 OAs (30 min).
[cole o roteiro]
```

## 7. Guia de estilo didático (para todos os textos)

1. **Comece pelo porquê.** O aluno precisa saber por que aquilo importa antes de saber o que é.
2. **Defina antes de usar.** Todo termo técnico é definido na primeira vez; inglês entre parênteses se for o termo usado nos livros.
3. **Um conceito novo por parágrafo.** Parágrafos curtos.
4. **Do simples ao complexo.** Camadas: essencial (o que cai na prova), compreensão (como e por quê) e aprofundamento (destaque do tipo "aprofundar").
5. **Compare em tabela;** descreva processo em fluxo ou etapas; destaque o que memorizar.
6. **Exemplo concreto.** Clínico, numérico ou do cotidiano, sempre correto.
7. **Mostre o erro comum.** Cada módulo tem uma seção de armadilhas.
8. **Ligue às outras áreas.** Anatomia, fisiologia, histologia, clínica, com link no app.
9. **Sem enrolação.** Nada de "como se sabe", "é importante lembrar" sem dizer o quê.
10. **Fonte em tudo.** Livro e página no fim de cada seção.
11. **Autoteste.** Uma pergunta por OA, com resposta e fonte.
12. **Linguagem do aluno de 1º e 2º ano:** clara, sem simplificar a ponto de errar.

Mapa para os blocos do app: `conceito` (definição), `memorize` (o que decorar), `atencao` (armadilha), `clinica` (correlação), `prova` (como é cobrado), `aprofundar` (camada extra).

## 8. Checklist de revisão científica (E6)

- [ ] Cada afirmação confere com a página citada (conferir **todas** as páginas das seções-chave e uma amostra do resto)
- [ ] Nomes de enzimas, estruturas, classificações e valores estão corretos
- [ ] Nada copiado: leia 3 parágrafos ao acaso e compare com o livro
- [ ] Os OAs da ficha estão todos cobertos, na ordem
- [ ] Os exemplos clínicos são verdadeiros e proporcionais
- [ ] Não há "Figura X" do livro nem imagem sem licença
- [ ] As ligações do app abrem o destino certo
- [ ] Dúvida registrada em `docs/produto/duvidas.md` e **não publicada**

## 9. Defeitos, métricas e a regra de parar a linha

| Código | Defeito                                                                                                                                                                           | Gravidade | Quem pega                                | Ação                                                                                                          |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| D1     | Afirmação sem apoio nas fontes                                                                                                                                                    | Crítico   | G6, revisor                              | Corrigir ou remover                                                                                           |
| D2     | Página citada errada                                                                                                                                                              | Alto      | Validador, revisor                       | Corrigir a página                                                                                             |
| D3     | Cópia próxima do livro                                                                                                                                                            | Crítico   | Validador, G6                            | Reescrever                                                                                                    |
| D4     | Erro de formato                                                                                                                                                                   | Baixo     | Validador                                | DeepSeek corrige                                                                                              |
| D5     | Ligação do app quebrada                                                                                                                                                           | Médio     | Validador                                | DeepSeek corrige                                                                                              |
| D6     | Termo sem definição                                                                                                                                                               | Médio     | Revisor                                  | Reescrever (G7)                                                                                               |
| D7     | Ordem didática ruim                                                                                                                                                               | Médio     | Revisor                                  | Reescrever (G7)                                                                                               |
| D8     | OA sem cobertura                                                                                                                                                                  | Alto      | Revisor                                  | Gerar a parte que falta                                                                                       |
| D9     | Número, nome ou valor errado                                                                                                                                                      | Crítico   | Revisor                                  | Corrigir com a fonte                                                                                          |
| D10    | Referência a figura de livro                                                                                                                                                      | Alto      | Validador, revisor                       | Remover                                                                                                       |
| D11    | Gabarito ambíguo: gabarito dentro da régua do "quase" de outro gabarito do mesmo baralho (≤1 erro de letra nas respostas curtas; 1 a cada 6 letras nas longas), sem classificação | Alto      | Validador (mesma régua de `checkAnswer`) | O Gabriel classifica: inofensivo (registrar), perigoso (par proibido) ou reescrever. O Cline nunca classifica |

Métricas por lote: rendimento de primeira passagem (percentual de rascunhos que passam no validador sem correção), defeitos por 1.000 palavras, horas reais por etapa e por tópico, e itens devolvidos na revisão.

**Regra de parar a linha:** se dois rascunhos seguidos tiverem defeito crítico (D1, D3 ou D9), ou se o rendimento de primeira passagem de um lote de 5 for menor que 60%, **pare**. Revise o prompt (aumente a versão do molde), registre a mudança e refaça só o último lote. Não tente "consertar no volume".

## 10. Cadência

- **Piloto:** 3 tópicos, passando por todas as estações, com horas medidas.
- **Lotes:** 5 tópicos por lote; estações E2 e E3 em sessão de geração; E6 em blocos de revisão no dia seguinte.
- **Revisão cruzada:** em até 48 h; o revisor trabalha com o checklist da seção 8.
- **Auditoria do Claude:** a cada 10 itens publicados.
- **Versionamento do molde:** `modelo: v1`; qualquer mudança no formato ou no prompt vira v2 e entra no registro de mudanças (`docs/produto/molde-mudancas.md`).

## 11. Primeira execução: piloto na aula 1 do M1 (Bioquímica)

1. E0: notebook "Atlas · Bioquímica" com o Lehninger e o plano; instrução G0.
2. E1: rodar G8 com o roteiro do Gabriel; aprovar a ficha (documento 10).
3. E2: G2 para a Aula 1, bloco 1; depois bloco 2.
4. E3: G6 sobre o rascunho; corrigir.
5. E4 a E5: validador e DeepSeek (assim que a ferramenta existir; até lá, validar à mão com o checklist).
6. E6: revisão do Antônio e do revisor científico.
7. E7: G3 e G4 só depois de o resumo estar aprovado.
8. Anotar horas reais e defeitos no manifesto; decidir no G1 (28/12) se a linha segue como está.
