# 04 · Guia do Cline (DeepSeek)

Para o Gabriel configurar o Cline e para o próprio agente seguir. Parte deste conteúdo deve ir para o `.clinerules` e para o `CLAUDE.md` (itens da seção 2).

## 1. Configuração

- Modelo padrão: `deepseek-flash`. Troque para `deepseek-v4-pro` só depois de duas falhas seguidas na mesma tarefa; se o Pro também falhar, escale para o Claude com o pacote de escalada (documento 03, P5).
- Trabalhar na branch atual, sem criar branches novas e sem fazer push. O push é do Gabriel.
- Terminal: Node 24 do projeto; no Windows, usar `npm.cmd` se o PowerShell bloquear scripts.
- Antes de começar qualquer sessão: ler `CLAUDE.md`, `.clinerules`, `docs/PLANO-DE-ACAO.md`, `docs/TAREFA-ATUAL.md` e, para esta sprint, `docs/produto/00-plano-mestre.md`. Não ler `docs/historico-andamento.md` salvo se o Gabriel pedir.

## 2. Regras para o `.clinerules` (resumo)

1. Uma tarefa por vez; modo Plan antes de Act; mostrar os arquivos que vai alterar.
2. Commits pequenos, um por passo, com `npm run check` verde antes de cada commit.
3. Se um comando falhar duas vezes, parar e avisar; não tentar variações às cegas.
4. Nunca ler `.env*`, `storage/`, PDFs; nunca colocar segredo em arquivo.
5. Nunca alterar conteúdo clínico (texto, questões, cartões) para "melhorar". Só corrigir **formato** apontado pela ferramenta de resumos. Dúvida de conteúdo vai para o Gabriel.
6. Nunca definir `reviewStatus: "ok"`. Só o Gabriel.
7. Não criar página nova quando um painel, aba ou controle resolve.
8. Não tocar em: `src/lib/auth.ts`, rotas `/api`, `src/lib/repository` (estrutura), formato dos dados do aluno no aparelho, créditos de licença, brasão. Para isso, escalar.
9. Manter o `TAREFA-ATUAL.md` curto (no máximo 5 linhas no registro) e escrever o detalhe em `docs/historico-andamento.md`.
10. Em cada tarefa de interface, descrever o que viu no navegador a 393 px, nos dois temas.

## 3. Backlog do Cline para a preparação e a sprint

| Quando     | Tarefa                                                                                                                                                                                               | Critério de aceite                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 09 a 18/12 | Itens do `TAREFA-ATUAL.md` atual (cards de `/disciplinas`, filtro de dificuldade)                                                                                                                    | Aceites do arquivo                                      |
| 14 a 18/12 | CI no GitHub Actions rodando `npm run check` em cada PR                                                                                                                                              | Workflow verde na branch                                |
| após P3    | Preencher o registro de conteúdo com as matérias, áreas e módulos aprovados                                                                                                                          | Matriz de completude lista todos os módulos aprovados   |
| após P3    | **Player de aula** (interface): capítulos clicáveis com tempo, tela de pausa de 5 min entre os dois blocos, retomada de onde parou, registro do minuto de abandono (no aparelho), 393 px, dois temas | Testes de componente; descrição do que viu no navegador |
| contínuo   | Converter conteúdos aprovados do Gemini para o formato v1 e rodar o conversor                                                                                                                        | Zero erros do validador                                 |
| contínuo   | Corrigir erros de formato apontados pelo validador, sem mudar o sentido                                                                                                                              | `npm run resumo:validar` verde                          |
| contínuo   | Converter flashcards e questões (formato do documento 05) em JSON dos seeds                                                                                                                          | Testes dos seeds verdes                                 |
| S2 a S5    | Páginas de módulo e de aula conforme `ARQUITETURA-CONTEUDO.md` (parte mecânica)                                                                                                                      | Telas a 393 px, testes de componente                    |
| S3 a S5    | Etiquetas ENAMED nos conteúdos novos                                                                                                                                                                 | Campo preenchido e validado pelo esquema                |
| S6         | Polimentos de UI e acessibilidade da lista do `PLANEJAMENTO.md` (seção 5.2)                                                                                                                          | Aceites por item                                        |
| S6         | Painel de feedback do piloto (formulário simples, sem conta)                                                                                                                                         | A confirmar com o Gabriel                               |

## 4. Prompt de início de sessão

```text
Leia CLAUDE.md, .clinerules, docs/PLANO-DE-ACAO.md, docs/produto/00-plano-mestre.md e docs/TAREFA-ATUAL.md (não leia docs/historico-andamento.md). Confirme a branch com git branch --show-current e o estado com git status. Rode npm run check uma vez e me mostre o resultado. Em modo Plan, proponha o passo 1 da tarefa atual com a lista de arquivos que vai alterar. Se um comando falhar duas vezes, pare e me avise.
```

## 5. Prompt de fim de sessão

```text
Feche a sessão: (1) rode npm run check; (2) acrescente UMA linha curta (no máximo 2 frases) no registro do docs/TAREFA-ATUAL.md e a linha completa no fim de docs/historico-andamento.md; (3) se o registro do TAREFA-ATUAL passar de 5 linhas, mova as mais antigas para o histórico; (4) liste o que ficou pendente e qual é o próximo passo; (5) não faça push. Mostre o git log --oneline dos commits da sessão.
```

## 6. Prompt para corrigir erros do validador de resumos

```text
Rode npm run resumo:validar e corrija APENAS os erros de formato do arquivo [slug], seguindo docs/produto/ferramenta-resumos.md. Não altere fatos, números, nomes de estruturas, fontes ou páginas. Se o erro disser que uma página ou afirmação não confere com a fonte, ou que há sobreposição com o livro, NÃO corrija: liste o trecho e a mensagem em docs/produto/duvidas.md e siga para o próximo arquivo. Rode a validação de novo e me diga quantos arquivos ficaram verdes e quais estão pendentes de revisão do Gabriel.
```

## 7. Prompt para converter flashcards e questões em seeds

```text
Converta o arquivo [caminho] (formato do documento 05, seções de flashcards e questões) para o JSON dos seeds seguindo o padrão de [arquivo de seed existente]. Preserve o texto exatamente; apenas estruture. Preencha fonte, dificuldade e etiquetas ENAMED como vierem no arquivo; se faltar algo, deixe vazio e liste no relatório (não invente). Não defina reviewStatus "ok". Escreva testes de esquema, rode npm run check e relate quantos itens foram convertidos e quantos ficaram incompletos.
```

## 8. Quando escalar

Parar e avisar o Gabriel se: o `npm run check` falhar por motivo alheio ao código novo; a tarefa exigir mexer em auth, rotas `/api`, repositório (estrutura) ou formato de dados do aluno; mais de 8 arquivos mudarem em um passo; um teste novo revelar dado clínico errado; o validador reprovar por sobreposição com o livro; duas falhas seguidas no mesmo ponto (trocar para o Pro uma vez; se falhar de novo, pacote de escalada ao Claude).

## 9. Controle de custo

- Sessões curtas, uma tarefa por sessão; começar sessão nova ao mudar de assunto.
- Usar o Flash por padrão; desligar o modo de raciocínio em tarefas mecânicas, se a versão do Cline permitir.
- Não pedir ao agente que "explore o projeto"; apontar arquivos.
- Acompanhar o saldo no painel da DeepSeek uma vez por semana e anotar o gasto semanal no registro de segunda-feira.
