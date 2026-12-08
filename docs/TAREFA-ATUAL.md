# Tarefa atual

## Título e objetivo

**Primeiras melhorias visíveis ao aluno (celular e Praticar).** Ao final: os cards de matéria
compactos em `/disciplinas`, o filtro por dificuldade no lançador de Praticar e, se o plano for
aprovado, a estatística por questão no Desempenho. Esta é a primeira tarefa em que o código de
`src/` muda para valer: o critério de sucesso é o que o aluno vê, não o número de testes.

## Contexto

- Vem de `docs/PLANEJAMENTO.md`: seção 5.2 (polimentos de UI), item 4.6 #3 (filtro por
  dificuldade) e item 4.6 #4 (estatística por questão). Todos marcados como DS (DeepSeek).
- As três tarefas anteriores (testes de `dedupe`, `public-view`, `topic-progress`, `study-now`,
  `typed-answer` e o README) estão encerradas. O registro antigo está em
  `docs/historico-andamento.md`; não precisa ler.
- Trabalhe na branch atual: não crie branch nova e não faça push (o push é do Gabriel, e publica na
  Vercel). Confirme a branch com `git branch --show-current` e confirme com `git status` se há
  commits locais ainda não publicados.
- A `main` estava em `c0cd5cf` na última conferência, com `npm run check` verde (38 arquivos,
  567 testes).

## Estado atual

- **Feito:** passo 1 (cards de `/disciplinas` compactos no celular), na branch `feat/disciplinas-cards`.
- **Pela metade:** nada.
- **Falta:** os passos 2 e 3 abaixo.
- **Resolvido pelo Claude (08/12):** o `masetter` continua "errado"; só o comentário de
  `typed-answer.ts` mudou (`72ebad4`). Não mexa na régua de `checkAnswer`.
- **Auditoria dos pares "quase" (Claude, 08/12):** 9 pares; os 2 perigosos estão em
  `FORBIDDEN_NEAR_PAIRS`. Se o teste de guarda de `tests/typed-answer.test.ts` falhar depois de um
  cartão novo, siga a mensagem dele (a/b/c).

### Fatos conferidos (não precisa explorar)

- Os cards de `/disciplinas` ocupam cerca de meia tela no celular (393 px), segundo
  `docs/PLANEJAMENTO.md`, seção 5.2.
- O campo `difficulty` (1 a 3) já existe nas questões de histologia. As outras questões podem não
  ter o campo: o filtro não pode inventar dificuldade para elas.
- O banco tem 366 questões, só de MAC I (anatomia, histologia, parasitologia), AES 2 e IC I.
- Dados do aluno ficam no aparelho (`localStorage`); não existe conta individual na v1.
- Registros de dados carregam `provenance`; dúvida vira escalada, nunca correção silenciosa.

## Próximos passos

Cada passo tem o seu próprio commit pequeno. Antes de começar, rode `npm run check` uma vez e anote
o resultado. Use o modo Plan e me mostre a lista de arquivos antes de editar.

1. **Cards de matéria compactos em `/disciplinas` (celular).**
   - Localize a página e o componente do card com `search_files` ou `git grep`; não procure por
     tentativa e erro.
   - Reduza a altura do card (menos espaçamento, texto em menos linhas, informação secundária em
     uma linha), usando só os tokens e as classes Tailwind que o projeto já usa em
     `src/app/globals.css`. Não mude cores nem o brasão.
   - Em largura de 393 px, devem caber pelo menos 3 cards na primeira tela, sem cortar texto.
   - Verificar: `npm run check`; abra `/disciplinas` com `npm run dev`, a 393 px, nos temas claro e
     escuro, e descreva o que viu.
2. **Filtro por dificuldade no lançador de Praticar.**
   - Localize o lançador (modo rápido e simulados) e onde as questões são filtradas por área e
     eixo.
   - Acrescente um filtro opcional de dificuldade (1, 2, 3 e "todas"). O padrão é "todas", e o
     comportamento atual não pode mudar quando o filtro não for usado.
   - Questões sem `difficulty` não aparecem quando o filtro estiver em 1, 2 ou 3, e aparecem em
     "todas". Se nenhuma questão de uma área tiver o campo, esconda o filtro nessa área em vez de
     mostrar uma opção vazia.
   - Escreva testes para a função de filtragem (com questões montadas à mão, sem importar os
     seeds) e um teste de componente do filtro.
   - Verificar: `npm run check`; no navegador, escolha uma área de histologia, filtre por
     dificuldade e confira que a contagem de questões muda.
3. **Estatística por questão no Desempenho (só com plano aprovado).**
   - Primeiro descubra como o diário de estudo guarda cada resposta (formato, chave do
     `localStorage`, versão). Escreva um plano curto: o que mostrar (quantas vezes errou e o
     tempo), onde (que aba de Desempenho) e se o formato dos dados atuais já tem o necessário.
   - **Pare e me mostre o plano antes de codar.** Se for preciso mudar o formato dos dados do
     aluno no aparelho, isso é escalada para o Claude.

## Critérios de aceite

- [x] Passo 1: `/disciplinas` mostra pelo menos 3 cards na primeira tela a 393 px, nos dois temas
- [ ] Passo 2: filtro por dificuldade funciona, com "todas" como padrão e sem mudar o fluxo atual
- [ ] Passo 2: testes novos da filtragem e do componente passando
- [ ] Passo 3: plano escrito e aprovado pelo Gabriel (código só depois)
- [ ] `npm run check` verde ao fim de cada passo
- [ ] Nenhum dado em `src/lib/data` alterado
- [ ] Nenhum arquivo de `storage/`, PDF ou `.env*` aberto

## Armadilhas e pontos de atenção

- Não crie uma página nova quando um painel, uma aba ou um controle resolvem (princípio de produto
  do `docs/PLANEJAMENTO.md`).
- Não invente dificuldade para questões que não têm o campo, nem altere os seeds para "completar".
- Não remova nem recorte o brasão da Turma XVI; não mexa nos créditos de licença.
- Endereços antigos nunca quebram: se mudar uma rota, ela redireciona.
- Em teste de componente, o jsdom tem armadilha com `localStorage`: o espião de `setItem` tem de ser
  em `Storage.prototype`, e o relógio de teste é fixo (`vi.spyOn(Date, "now")`).
- Use o Node 24 do projeto; o Node 26 quebra o `localStorage` do jsdom nos testes.

## Gatilhos de escalada desta tarefa

- `npm run check` falhar por motivo que não seja o código novo.
- A mudança exigir tocar em `src/lib/auth.ts`, rotas `/api`, `src/lib/repository` ou o formato do
  que o aluno guarda no aparelho.
- O filtro por dificuldade exigir criar ou alterar dados de questões.
- Mais de 8 arquivos alterados em um único passo.
- Falhou duas vezes na mesma correção: troque para `deepseek-v4-pro` uma vez; se falhar de novo,
  escale para o Claude com o pacote de escalada (objetivo, erro exato, arquivos, o que foi
  tentado, saída dos comandos).

## Registro de andamento

Máximo de 5 linhas, 2 frases cada. O detalhe completo vai para `docs/historico-andamento.md`.

| Data       | Quem    | O que foi feito                                                                                                                                                                                                                                                                                           | Próximo passo                                                        |
| ---------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 08/12/2026 | Gabriel | Tarefa criada; registro antigo movido para `docs/historico-andamento.md`                                                                                                                                                                                                                                  | DeepSeek: passo 1 (cards de `/disciplinas`)                          |
| 08/12/2026 | Claude  | `masetter` decidido (opção A: só o comentário, régua mantida; 583 testes), docs commitados, 14 branches locais e 1 remota apagadas e push da `main`. Detalhe em `docs/historico-andamento.md`.                                                                                                            | DeepSeek: passo 1 (cards de `/disciplinas`)                          |
| 08/12/2026 | Cline   | Passo 1 na branch `feat/disciplinas-cards`: o card de matéria deitou no celular (faixa do motivo à esquerda, descrição em 1 linha) e caiu de ~360 px para 129 px, com 3 cards acima da barra fixa a 393 px. Teste novo em `e2e/smoke.spec.ts` mede isso; `npm run check` verde (39 arquivos, 583 testes). | Gabriel: revisar e commitar; depois passo 2 (filtro por dificuldade) |
| 08/12/2026 | Claude  | Revisão do passo 1: aceito (só tokens, desktop intacto com `sm:`, teste com folga). E2E `smoke.spec.ts` verde: 20 passaram, 2 pulados (senha).                                                                                                                                                            | Gabriel: aprovar o fast-forward da `main`; depois passo 2            |
| 08/12/2026 | Claude  | Auditoria dos pares "quase": 9 pares (não 37); macro × microcefalia e cervicais anteriores × posteriores viraram "errado" por `FORBIDDEN_NEAR_PAIRS`, e uma guarda no teste cobra a auditoria de par novo. `npm run check` verde (39 arquivos, 588 testes).                                               | Gabriel: commitar; depois passo 2 (Cline)                            |
