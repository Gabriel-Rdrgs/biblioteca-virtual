# 03 · Guia e prompts do Claude Code

## 1. Papel do Claude nesta sprint

O Claude Code usa o plano com limite de 5 horas e limite semanal, então cada sessão precisa valer. Ele faz **cinco tipos de trabalho**, e só eles:

1. Arquitetura de conteúdo e decisões estruturais (documento `docs/ARQUITETURA-CONTEUDO.md`).
2. A ferramenta conversora/validadora de resumos e o molde (formato) de resumo.
3. Mudanças em autenticação, contas, pagamento, dados do aluno, rotas `/api` e `src/lib/repository`.
4. Algoritmos delicados: agendador único de revisões, motor do plano de estudo.
5. Auditoria por amostragem (1 item a cada ~10) e bugs que o DeepSeek não resolveu em duas tentativas.

Tudo o mais vai para o Cline com DeepSeek.

## 2. Regras de economia (colar no começo de toda sessão)

- Rodar `/clear` antes de uma tarefa nova; não retomar sessões antigas.
- Não explorar o repositório inteiro: ler só `CLAUDE.md`, `docs/produto/00-plano-mestre.md` e os arquivos citados na tarefa.
- Não ler `.env*`, `storage/`, PDFs nem `docs/historico-andamento.md`.
- Pedir planos curtos e implementar em passos; commits pequenos; `npm run check` ao fim de cada passo.
- Ao terminar, registrar uma linha curta no `TAREFA-ATUAL.md` e a completa em `docs/historico-andamento.md`.
- Não criar branch nova; não fazer push sem a confirmação do Gabriel.

## 3. Calendário de sessões do Claude

| Quando         | Sessão                                                                                            | Prompt                   |
| -------------- | ------------------------------------------------------------------------------------------------- | ------------------------ |
| 09 a 14/12     | Arquitetura de conteúdo (inclui o recurso de vídeo com blocos, capítulos e pausa)                 | P1                       |
| 14 a 18/12     | Molde de resumo + ferramenta conversora + 3 tópicos-piloto                                        | P2                       |
| S1 a S2        | Registro de conteúdo no app (esquema, matriz de completude) e o modelo de dados do player de aula | P3                       |
| S3             | Agendador único de revisões (esboço)                                                              | a definir com base em P1 |
| a cada segunda | Auditoria da semana (amostra)                                                                     | P4                       |
| Sob demanda    | Escalada de bug                                                                                   | P5                       |

## 4. P1 · Arquitetura de conteúdo

```text
Você é o tech lead do Atlas. Responda em português do Brasil e seja econômico no uso do plano.
Leia apenas: CLAUDE.md, docs/produto/00-plano-mestre.md, docs/produto/01-metodologia-dimensionamento.md, docs/PLANEJAMENTO.md, src/lib/domain/types.ts, src/lib/domain/topic-types.ts, src/lib/data/topicos/index.ts e src/lib/navigation.ts. Não leia .env*, storage/ nem PDFs.

Tarefa: escrever docs/ARQUITETURA-CONTEUDO.md, sem alterar código.
O documento deve definir:
1. A hierarquia Curso, Grade (período e matéria), Área, Módulo, Aula, OA e Recurso, e como a Matéria referencia Módulos sem conter conteúdo.
2. O esquema de identificadores estáveis (ex.: anat.cranio.a02-...), as regras de alias e redirecionamento, e como o desmembramento de MAC em Anatomia, Histologia, Embriologia e Parasitologia mantém os endereços antigos funcionando.
3. Os tipos TypeScript propostos (Area, Module, Aula, LearningObjective, Resource com discriminated union por tipo, Grade, Turma opcional) e como convivem com StudyTopic e Lesson atuais, com o glossário que evita o conflito de nomes "Lesson/lição/aula".
4. O registro de conteúdo (onde mora, como é carregado via src/lib/repository) e a matriz de completude do /admin.
5. A etiqueta ENAMED (área, etapa 2º/4º/6º ano, papel base/direto, versão da matriz) como campo separado.
6. O recurso de vídeo: aulas de cerca de 50 min em dois blocos com pausa de 5 min no meio; provedor, id, duração, blocos, capítulos com tempo, ponto de retomada do aluno e evento de abandono (minuto em que parou); como o capítulo se liga aos OAs.
7. O modelo de turma e grade para o futuro (Turma opcional; aluno avulso; grade copiável entre turmas), sem implementar contas.
8. O contrato com o agendador único de revisões (unidade "item", registro de eventos), sem implementá-lo, e como a duração estimada de estudo de uma aula (vídeo + pausa + resumo + cartões + questões) entra no motor de plano.
9. Uma sequência de migração em passos pequenos e reversíveis, marcando quais passos são do Claude e quais podem ir para o DeepSeek, e o que bloqueia o quê (inclui a fronteira de dados: ~31 arquivos que importam @/lib/data direto).
10. Riscos e perguntas que dependem do Gabriel (no máximo 8).
Limite: 250 linhas. Antes de gravar, me mostre em 15 linhas o resumo das decisões. Depois grave, rode npx prettier --check no arquivo e faça um commit "docs(arquitetura): ...". Sem branch nova e sem push.
```

## 5. P2 · Molde de resumo e ferramenta conversora

```text
Contexto: a linha de produção de resumos é Gemini (rascunho no formato intermediário v1) → ferramenta que converte e valida → DeepSeek corrige formato → revisão do Gabriel. Leia CLAUDE.md, docs/ARQUITETURA-CONTEUDO.md, docs/produto/05-guia-gemini-notebook.md (seção do formato v1), src/lib/domain/topic-types.ts, um tópico nativo existente (o resumo da aula 10 de MAC I) e src/lib/data/topicos/index.ts. Não leia .env*, storage/ nem PDFs.

Construa, em passos pequenos, com testes:
1. scripts/resumos/converter.ts (ou o local que fizer mais sentido, confirmando com o padrão do projeto): lê um arquivo .md no formato v1 em content/entrada/<slug>.md e gera o JSON de blocos (SummaryBlock) em src/lib/data/topicos/gerados/<slug>.json.
2. Validações, com mensagens de erro claras e acionáveis (arquivo, seção, o que corrigir):
   a. seções obrigatórias e ordem; mínimos (autoteste = 1 pergunta por OA; ao menos 1 destaque clínico por 3 OAs; ao menos 1 tabela por módulo);
   b. toda seção termina com fonte (livro e página) e os ids de livro existem no catálogo;
   c. a página citada existe no texto extraído do livro e o termo central da afirmação aparece nela (quando houver texto extraído em docs/ ou storage fora do Git; se não houver, só avisa);
   d. todas as ligações (musculo:, nervo:, topico:) resolvem;
   e. sobreposição de sequências de 8 palavras com o texto-fonte abaixo de um limite configurável; acima dele, reprova;
   f. esquema Zod do JSON final;
   g. campo modelo: v1 presente.
3. Comando npm run resumo:converter <slug> e npm run resumo:validar (todos), e a integração com npm run check.
4. Teste com 3 arquivos-piloto fornecidos por mim (um simples, um com tabela e fluxo, um com erro proposital em cada regra).
5. Um doc curto docs/produto/ferramenta-resumos.md com os códigos de erro e como o DeepSeek deve corrigir cada um (e quando deve escalar).
Regras: não altere dados clínicos; nada do que a ferramenta gera fica com reviewStatus "ok" (só o Gabriel muda). Commits pequenos, npm run check verde ao fim de cada passo, sem branch nova, sem push. Ao final, liste o que não ficou pronto.
```

## 6. P3 · Registro de conteúdo, matriz de completude e dados do player

```text
Leia CLAUDE.md, docs/ARQUITETURA-CONTEUDO.md e os arquivos citados nela como pontos de partida. Implemente apenas o passo 1 da sequência de migração (esquema e registro de conteúdo atrás de src/lib/repository, com os tipos Area, Module, Aula, LearningObjective e Resource, incluindo o recurso de vídeo com blocos, capítulos e pausa) e a matriz de completude no /admin (módulos nas linhas, tipos de recurso nas colunas, lacunas em destaque). Defina também o formato de progresso do player (ponto de retomada e minuto de abandono) guardado no aparelho. Não altere o comportamento atual do app nem os endereços. Cubra com testes (Vitest), documente em docs/produto/registro-conteudo.md e deixe uma lista de tarefas mecânicas para o DeepSeek (preencher o registro, migrar imports, construir a interface do player) em docs/TAREFA-ATUAL.md. Commits pequenos; npm run check verde; sem branch nova; sem push.
```

## 7. P4 · Auditoria semanal por amostragem

```text
Audite uma amostra pequena e responda de forma curta. Leia só docs/produto/00-plano-mestre.md e os arquivos listados abaixo.
Itens da amostra: [lista de 2 resumos, 5 questões, 10 cartões, 1 roteiro de aula e 1 diff de código da semana].
Para cada item: (a) erro factual provável com a página que contradiz; (b) trecho que parece cópia do livro; (c) problema didático (ritmo, ordem, falta de exemplo); (d) problema de formato que a ferramenta deveria ter barrado. Termine com: as 3 regras novas que a ferramenta ou o prompt do Gemini devem ganhar e o veredito: seguir, ajustar ou parar o lote. Não edite arquivos.
```

## 8. P5 · Pacote de escalada (colar quando o DeepSeek falhar)

```text
Objetivo: ...
Erro exato (saída do comando): ...
Arquivos envolvidos: ...
O que já foi tentado (2 tentativas): ...
Resultado de npm run check: ...
Pedido: diagnosticar a causa raiz, propor a correção mínima e explicar em 5 linhas o que o DeepSeek deve fazer da próxima vez em casos parecidos. Não leia outros arquivos além dos citados.
```

## 9. Dicas para o limite

Planeje as sessões do Claude nos dias de menor carga do restante do time, evite abrir o chat do Claude no navegador para outras coisas durante a semana, e use `/usage` no começo do dia. Se o limite semanal apertar, a ordem de corte é: auditoria (P4), esboço do agendador, detalhes do /admin.
