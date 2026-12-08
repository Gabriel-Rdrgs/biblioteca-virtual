# Plano de ação — Atlas

Plano mestre para o trabalho do dia a dia (DeepSeek, via Cline) e para o que fica com o Claude
Code. As regras do projeto estão em `CLAUDE.md`; a tarefa em andamento, em
`docs/TAREFA-ATUAL.md`.

Estado de partida (dezembro de 2026): `main` limpa; 486 testes unitários passando; e2e com 118
passando e 21 pulados; app publicado na Vercel com os arquivos no Cloudflare R2.

---

## a) Objetivo e princípios

**Objetivo:** fazer o projeto andar todo dia com um modelo mais barato, guardando o limite do
Claude para o que é difícil ou arriscado, sem perder a consistência do código e do conteúdo.

Princípios:

1. **Mudança pequena e verificável.** Uma tarefa = um objetivo, poucos arquivos, um commit (ou
   poucos). Se não cabe numa sessão curta, divida.
2. **Plano antes de código.** Toda tarefa começa por uma lista de arquivos e do que muda em cada
   um, aprovada pelo Gabriel.
3. **Testar tudo.** Typecheck, lint e testes antes de cada commit; e2e quando muda tela ou rota.
4. **Seguir o que já existe.** Copie o padrão do arquivo vizinho mais parecido; não invente
   estrutura nova.
5. **Conteúdo com fonte.** Nada de fato médico sem livro e página. Dúvida vira
   `reviewStatus: "pendente"`.
6. **Escalar cedo.** Duas tentativas falhas ou área de risco = pacote de escalada para o Claude.

---

## b) Divisão de trabalho

| Tipo de tarefa                                                                                                                 | Quem     | Por quê                                             |
| ------------------------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------- |
| Ajustes de UI e Tailwind (com os tokens de `globals.css`)                                                                      | DeepSeek | Local, fácil de ver e reverter                      |
| Testes unitários de `src/lib/domain` e de componentes novos                                                                    | DeepSeek | Não muda comportamento                              |
| Cadastro em seeds (livros, tópicos, flashcards, questões) seguindo o formato existente, **com a fonte fornecida pelo Gabriel** | DeepSeek | Mecânico, mas exige fonte                           |
| Correção de lint e typecheck                                                                                                   | DeepSeek | Mecânico                                            |
| Refatorações pequenas (≤ 8 arquivos, sem mudar comportamento)                                                                  | DeepSeek | Coberto por testes                                  |
| Documentação (README, docs/)                                                                                                   | DeepSeek | Sem risco                                           |
| Arquitetura; fronteira `src/lib/repository` (módulos novos, assinaturas)                                                       | Claude   | Afeta o app todo                                    |
| Supabase: dados, Auth, RLS                                                                                                     | Claude   | Segurança e dados de alunos                         |
| `src/lib/auth.ts` (cookie HMAC), `src/middleware.ts`, `src/app/api/**` (arquivos, R2, links assinados, admin)                  | Claude   | Segurança                                           |
| Algoritmos: `flashcard-review`, `study-plan`, `readiness`, `session-plan`, `topic-trail`, `topic-match`                        | Claude   | Delicados; erro silencioso                          |
| Pipelines Python (`scripts/histologia`, `scripts/anatomia`, `scripts/netter`) e contornos de lâminas                           | Claude   | Exigem ver imagens e auditar                        |
| Conteúdo tirado de livros/PDFs (aulas, cartões, questões com página)                                                           | Claude   | O PDF não pode sair da máquina para serviço externo |
| Bug que o DeepSeek não resolveu em 2 tentativas                                                                                | Claude   | Economiza tentativa cega                            |
| Revisão final do diff de tarefas críticas                                                                                      | Claude   | Segunda opinião barata                              |

Ajustes em relação à proposta inicial, depois de ler o código:

- **Pipelines Python e contornos** e **conteúdo extraído de livros** ficaram com o Claude: os
  contornos de histologia são gerados por segmentação e auditados olhando imagens, e o conteúdo
  vem de PDFs que não podem ser enviados a serviços externos.
- **`topic-trail` e `topic-match`** entraram na lista de algoritmos delicados: decidem a trilha de
  cada tópico e qual tópico abre a partir de uma linha do plano.
- **Migrar imports diretos de `@/lib/data` para o repository**: o Claude faz o primeiro módulo
  (define o padrão); o DeepSeek repete o padrão, um arquivo por vez.

---

## c) Fluxo obrigatório de cada tarefa

1. **Ler a tarefa** em `docs/TAREFA-ATUAL.md` (ou no backlog, seção f).
2. **Criar a branch:** `git checkout main && git pull && git checkout -b feat/<nome-curto>`
   (ou `fix/`, `test/`, `docs/`).
3. **Ler os arquivos relevantes** — só os necessários. Ache o padrão no arquivo vizinho mais
   parecido.
4. **Modo Plan:** escrever a lista de arquivos a criar/alterar e, para cada um, o que muda.
   Dizer quais comandos vão verificar.
5. **Esperar a aprovação do Gabriel.** Sem aprovação, não edite.
6. **Implementar em passos pequenos**, um arquivo ou uma função por vez.
7. **Verificar:** `npm run typecheck` → `npm run lint` → `npm test`. Se mudou tela ou rota:
   `npx playwright test e2e/<arquivo>.spec.ts`.
8. **Commit** em Conventional Commits, descrição em português
   (`test(domain): cobre dedupe de ISBN repetido`).
9. **Atualizar `docs/TAREFA-ATUAL.md`**: preencher o registro de andamento.
10. **Abrir PR** (ou pedir revisão ao Gabriel). Tarefa crítica: pedir revisão do diff ao Claude
    antes de juntar na `main`.

Lembrete: cada push na `main` publica na Vercel. Só o Gabriel junta na `main`.

**Manutenção do `TAREFA-ATUAL.md` e do histórico:**

- `docs/TAREFA-ATUAL.md` é curto e descreve só a tarefa atual. Meta: no máximo ~120 linhas.
- O registro de andamento tem no máximo 5 linhas, cada uma com no máximo 2 frases (~300 caracteres):
  o que mudou, o resultado do `npm run check` e o próximo passo.
- Detalhe longo (testes, fatos conferidos, divergências) vai para `docs/historico-andamento.md`, no fim,
  em ordem cronológica, com data e quem fez.
- Ao fechar uma etapa: (1) linha curta no `TAREFA-ATUAL.md`; (2) linha completa no histórico; (3) se o
  registro passar de 5 linhas, mova as mais antigas para o histórico.
- Não leia `docs/historico-andamento.md` no início da sessão — só quando o Gabriel pedir.
- Ao terminar uma tarefa: marque os critérios cumpridos e sugira o próximo passo em uma linha; não
  reescreva o documento inteiro.

---

## d) Protocolo de escalada para o Claude

**Pare e escale quando:**

- falhou **duas vezes** na mesma correção;
- a tarefa toca **autenticação, senhas, cookies, segredos, URLs assinadas, RLS ou dados de
  alunos**;
- mudaria a **fronteira `src/lib/repository`** (módulo novo, assinatura nova);
- exigiria alterar **mais de ~8 arquivos**;
- os **testes passam, mas o comportamento está suspeito**;
- precisaria ler **PDF, `storage/` ou `.env*`**;
- pede **conteúdo médico sem fonte** ou mexe em créditos de licença.

**Pacote de escalada** (desde 08/12, escrito em `docs/produto/escaladas.md`, no formato do
documento 08, seção 4.2; o Gabriel cola a entrada mais recente no Claude; no máximo ~40 linhas):

```markdown
## Escalada: <título curto>

**Objetivo:** <uma frase>
**Branch:** <nome>
**Erro exato:** <mensagem do erro ou comportamento observado × esperado>
**Arquivos envolvidos:** <caminhos, no máximo 6>
**Já tentei:** 1) <tentativa e resultado> 2) <tentativa e resultado>
**Saída dos comandos:** <só as linhas relevantes de typecheck/lint/test/e2e>
**Pergunta:** <o que precisa ser decidido ou feito>
```

Não cole arquivos inteiros: o Claude lê o que precisar.

---

## e) Roadmap

Cada etapa: objetivo · pré-requisitos · quem · arquivos prováveis · aceite · riscos e como
reverter.

### 1. Estabilizar a base

- **Objetivo:** garantir que typecheck, lint, test e build passam e fixar o ponto de partida.
- **Pré-requisitos:** nenhum.
- **Quem:** DeepSeek (corrige o que for mecânico); Claude se algo falhar em área de risco.
- **Arquivos:** nenhum, se tudo passar; os que falharem, se não.
- **Aceite:** os quatro comandos passam; resultado anotado em `docs/TAREFA-ATUAL.md`.
- **Riscos/reverter:** nenhum risco se nada mudar; correções em commits separados (`git revert`).

### 2. Publicação (Vercel + R2) — já no ar; só conferir

- **Objetivo:** confirmar que produção está configurada e documentada.
- **Pré-requisitos:** etapa 1.
- **Quem:** Gabriel (painéis da Vercel e da Cloudflare), com checklist do DeepSeek.
- **Checklist:**
  - [ ] Na Vercel: `ATLAS_SENHA_TURMA`, `ATLAS_SENHA_ADMIN`, `ATLAS_COOKIE_SECRET`,
        `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`.
  - [ ] Bucket R2 **privado**; CORS com a URL final da Vercel e `http://localhost:3000`
        (modelo no README).
  - [ ] Abrir o site em aba anônima: pede senha; PDF abre e baixa; lâmina de histologia carrega.
  - [ ] `/admin` só com a senha de admin.
- **Aceite:** checklist marcado.
- **Riscos/reverter:** variáveis erradas derrubam o login; a Vercel permite voltar ao deploy
  anterior pelo painel (Instant Rollback).

### 3. Cobertura de testes de `src/lib/domain`

- **Objetivo:** todo módulo de domínio com teste.
- **Pré-requisitos:** 1.
- **Quem:** DeepSeek.
- **Arquivos:** `tests/<modulo>.test.ts` novos. Sem teste hoje: `dedupe.ts`, `public-view.ts`
  (e os tipos `flashcard-types.ts`, que não precisam de teste).
- **Aceite:** um arquivo de teste por módulo, cobrindo casos normais e de borda; `npm test` passa.
- **Riscos/reverter:** só adiciona testes. Se um teste revelar bug, **não corrija o código** —
  anote e escale (pode ser regra de negócio).

### 4. Revisão dos registros pendentes

- **Objetivo:** resolver os `reviewStatus: "pendente"` com o Gabriel (monitor de MAC I).
- **Pré-requisitos:** 1.
- **Quem:** DeepSeek gera a lista; Gabriel decide; DeepSeek aplica a decisão com fonte.
- **Arquivos:** `src/lib/data/books.ts` (o README fala em 9 registros; o código tem 17
  ocorrências de `status: "pendente"` — a confirmar quantos livros são), rascunhos de questões
  (`src/lib/data/questions/anatomia-aulas.ts`, `anatomia-n2.ts`), `src/lib/data/anatomia/nervos.json`,
  `src/lib/data/topicos/aulas/irrigacao-ms.ts` e outros (`grep -rn '"pendente"' src/lib/data`).
- **Aceite:** planilha/lista de pendentes com decisão; cada correção com fonte e
  `reviewStatus: "corrigido"`.
- **Riscos/reverter:** corrigir sem fonte é proibido; um commit por grupo de registros.

### 5. Migração dos dados para Supabase

- **Objetivo:** trocar os seeds e o manifesto por banco, reimplementando `src/lib/repository`,
  sem mudar páginas.
- **Pré-requisitos:** 1, 3 e a dívida de imports diretos reduzida (sugestão A1).
- **Quem:** Claude planeja (esquema, RLS, interface); DeepSeek executa partes mecânicas
  (scripts de carga, testes de paridade).
- **Arquivos:** `src/lib/repository/*`, scripts de carga novos, `.env.example`.
- **Aceite:** teste de paridade (repository com seeds × com Supabase dão o mesmo resultado);
  e2e inteiro passando.
- **Riscos/reverter:** manter a implementação de seeds atrás de uma variável até a virada.
- **Atenção:** a histologia (lâminas, estruturas, contornos) fica em JSON no repositório por
  decisão do Gabriel (05/12/2026) — não migra.

### 6. Contas individuais (Supabase Auth)

- **Objetivo:** login por pessoa no lugar das senhas compartilhadas; favoritos, progresso e
  histórico persistidos.
- **Pré-requisitos:** 5.
- **Quem:** Claude.
- **Arquivos:** `src/lib/auth.ts`, `src/middleware.ts`, rotas `src/app/entrar`, `src/app/api/*`,
  módulos `src/lib/*-storage.ts` (migração do localStorage).
- **Aceite:** login, logout, RLS testada (um aluno não lê dados de outro), importação do
  progresso que estava no aparelho.
- **Riscos/reverter:** manter a senha da turma como alternativa até a turma toda migrar.

### 7. Edição de ficha no /admin

- **Objetivo:** editar título, autores e temas de um livro pela área administrativa.
- **Pré-requisitos:** 1.
- **Quem:** Claude (rota de API e validação); DeepSeek (formulário e testes de componente).
- **Arquivos:** `src/app/admin/*`, `src/components/admin/*`, `src/lib/catalog-store.ts`,
  `src/app/api/admin/*`.
- **Aceite:** edição grava no manifesto com log; e2e `e2e/admin.spec.ts` cobre a edição.
- **Riscos/reverter:** manifesto tem cópia `.tmp`; testar com `storage/catalogo.json` local.

### 8. Importação de novos planos de ensino com revisão humana

- **Objetivo:** subir o PDF de um plano, extrair a bibliografia e revisar antes de salvar.
- **Pré-requisitos:** 7.
- **Quem:** Claude (extração e modelo de dados); DeepSeek (tela de revisão).
- **Arquivos:** `tools/extract-plan-text.mjs`, `src/lib/data/teaching-plans.ts`, nova tela em
  `src/app/admin`.
- **Aceite:** nada é salvo sem confirmação; cada item com provenance (seção, página, citação).
- **Riscos/reverter:** importar para rascunho, nunca direto no catálogo.

### 9. Anatomia: tendões e ligamentos

- **Objetivo:** estender o atlas 3D (os nervos já existem, sobre o Z-Anatomy).
- **Pré-requisitos:** avaliar se o modelo Z-Anatomy tem as peças (a confirmar).
- **Quem:** Claude.
- **Arquivos:** `scripts/anatomia/z-anatomy/*`, `public/anatomia/*.glb`, `src/lib/data/anatomia/*`.
- **Aceite:** peças casadas com fichas e créditos mantidos; tamanho do GLB aceitável no celular.
- **Riscos/reverter:** GLB grande; manter o atual até o novo passar no celular.

### 10. Acessibilidade, desempenho e PWA (opcional)

- **Objetivo:** auditoria com Lighthouse/axe; cache dos blocos de lâmina e do GLB.
- **Quem:** DeepSeek (correções de acessibilidade); Claude (PWA/cache, se fizer).
- **Aceite:** sem erros graves no axe nas páginas principais; LCP aceitável no celular.
- **Riscos/reverter:** service worker mal feito serve versão velha — só com plano do Claude.

### Sugestões do tech lead

**Alto valor**

- **A1. Pagar a dívida da fronteira de dados.** ~31 arquivos de `src/app` e `src/components`
  importam `@/lib/data` direto (anatomia, histologia, estudar, flashcards, admin…). O Claude cria
  o primeiro módulo de repository (ex.: histologia) como padrão; o DeepSeek migra o resto, um
  arquivo por PR. Pré-requisito real da etapa 5.
- **A2. Atualizar o README.** Está defasado: a histologia descreve `estruturas.ts` e
  `regioes.json` (hoje são `laminas/` e `contornos/` em JSON, com segmentação automática e
  lâminas do TCGA, do Cancer Moonshot Biobank e do Commons); diz que o selo "Revisar" aparece no
  catálogo (saiu do app); cita o modelo "Ecorche" (hoje é Z-Anatomy).
- **A3. Script `npm run check`** que roda typecheck + lint + test em sequência — um comando só
  antes de cada commit.
- **A4. Fechar lacunas do `.gitignore`:** cobrir `.env.*` (com `!.env.example`) e trocar a lista
  de pastas de `storage/` por `storage/*` + `!storage/livros/README.md`.
- **A5. Contornos de histologia carregados sob demanda.** Hoje os ~2,5 MB de JSON de contornos
  entram no bundle das páginas de histologia; carregar por lâmina (tarefa do Claude).

**Opcional**

- CI no GitHub Actions rodando typecheck, lint e test em cada PR.
- Testes para módulos de `src/lib` sem teste: `study-now.ts`, `topic-progress.ts`,
  `practice-storage.ts`, `anatomy-progress.ts`, `utils.ts` (DeepSeek) e `audience.ts`, que lê o
  cookie de admin (Claude).
- Aviso de React "key" em dev na página de lâmina (já visto em dev, não afeta produção).

---

## f) Backlog pronto para o DeepSeek

> **Situação em 08/12/2026:** os itens 1 a 12 estão feitos (ver o registro em `docs/TAREFA-ATUAL.md`);
> o 13 espera o padrão A1 do Claude. A próxima leva está em `docs/HANDOFF.md`, seção 5, no formato de
> brief abaixo.

**Modelo de brief** (toda tarefa delegada ao DeepSeek):

- **Objetivo**, em uma frase.
- **Ler antes / pode alterar / proibido**: os arquivos de cada grupo.
- **Passos** numerados.
- **Aceite e verificação**: os comandos, com o Node 24 no `PATH` e `npm.cmd` no PowerShell.
- **Limites**: número máximo de arquivos; quando parar e avisar.
- **Escalada**: 2 falhas na mesma correção; qualquer contato com autenticação, segredos, RLS ou dados
  de alunos.
- **Resposta final**: resumo curto do que mudou, arquivos tocados, resultado dos testes.

| #   | Título                                | Descrição                                                                                                                                                 | Critério de aceite                                                                    |
| --- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1   | Teste do dedupe                       | Criar `tests/dedupe.test.ts` para `src/lib/domain/dedupe.ts` (ISBN igual, título parecido, autores diferentes).                                           | Testes passam e cobrem as funções exportadas.                                         |
| 2   | Teste do public-view                  | Criar `tests/public-view.test.ts` para `src/lib/domain/public-view.ts` (o que o aluno vê × o que fica oculto).                                            | Testes passam; nenhum campo interno vaza no objeto público.                           |
| 3   | Teste do utils                        | Testar `cn()` de `src/lib/utils.ts` (junta classes, resolve conflito do Tailwind).                                                                        | Teste passa.                                                                          |
| 4   | Teste do typed-answer: casos de borda | Acrescentar em `tests/` casos de borda de `src/lib/domain/typed-answer.ts` (sinônimos, acento, um erro de digitação, resposta vazia), sem mudar o código. | Testes passam; se algum caso falhar, escalar (não corrigir).                          |
| 5   | Teste do topic-progress               | Testar `src/lib/topic-progress.ts` com `localStorage` do jsdom.                                                                                           | Teste passa; sem tocar o código.                                                      |
| 6   | Teste do study-now                    | Testar `src/lib/study-now.ts`.                                                                                                                            | Teste passa.                                                                          |
| 7   | README: histologia                    | Reescrever a seção "Histologia" com o estado real (laminas/contornos JSON, fontes e licenças, objetiva 100×, lâminas sem escala).                         | Seção confere com `src/lib/data/histologia/index.ts`.                                 |
| 8   | README: revisão e 3D                  | Corrigir "Dados e revisão" (selo só para admin) e o crédito do modelo 3D (Z-Anatomy).                                                                     | Texto confere com o código e o commit `481aa8e`.                                      |
| 9   | Script `check`                        | Adicionar `"check": "npm run typecheck && npm run lint && npm test"` ao `package.json`; citar no `CLAUDE.md`.                                             | `npm run check` roda os três.                                                         |
| 10  | `.gitignore`                          | Aplicar a sugestão A4.                                                                                                                                    | `git status --ignored` mostra `.env.production` ignorado e `.env.example` versionado. |
| 11  | Lista de pendentes                    | Gerar `docs/pendentes.md` com cada `reviewStatus: "pendente"` (arquivo, id, motivo).                                                                      | Lista completa conferida por `grep`.                                                  |
| 12  | Teste de componente: SourceList       | Testar `src/components/ui/source-list.tsx` (mostra livro, página e link).                                                                                 | Teste com Testing Library passa.                                                      |
| 13  | Migração piloto de import (após A1)   | Trocar um import direto de `@/lib/data` por repository numa página, seguindo o padrão que o Claude criar.                                                 | Página igual; typecheck, lint, test e e2e da página passam.                           |

---

## g) Orçamento e custos

- **Sessões curtas:** uma tarefa por sessão; feche e abra outra em vez de acumular conversa.
- **Contexto enxuto:** peça para ler só os arquivos da tarefa; o `.clineignore` já tira os
  arquivos gigantes (contornos, Netter, mídia).
- **Modelo certo:** `deepseek-flash` por padrão (testes, lint, docs, formato); depois de 2 falhas
  na mesma correção, `deepseek-v4-pro` uma vez; se falhar de novo, pacote de escalada.
- **Plano antes de código:** errar no plano custa menos que errar no código.
- **Escale cedo:** duas tentativas falhas viram pacote de escalada, não uma terceira tentativa
  cega.
- **Claude só no que vale:** use o Claude para planejar a etapa grande e revisar o diff, e deixe
  a execução mecânica com o DeepSeek.
- **Acompanhe o gasto** no painel da plataforma da DeepSeek (uso por dia e por modelo) e, se
  existir, defina um alerta ou limite de gasto. Anote no registro de andamento quanto cada tarefa
  custou, para calibrar.

---

## h) Checklist de segurança

**Antes de cada commit**

- [ ] `git diff --staged` não tem senha, token, chave, `.env*` nem URL assinada.
- [ ] Nenhum PDF, figura de livro ou arquivo de `storage/` no commit.
- [ ] Nenhum `console.log` com dado de aluno ou segredo.
- [ ] Créditos de licença e o brasão intactos.
- [ ] typecheck, lint e test passando.

**Antes de cada deploy (merge na `main`)**

- [ ] Mudança em `auth.ts`, `middleware.ts` ou `src/app/api/**` revisada pelo Claude.
- [ ] e2e das telas afetadas passando (e o e2e completo em mudanças grandes).
- [ ] Variáveis novas cadastradas na Vercel **antes** do merge e listadas no `.env.example`.
- [ ] Em aba anônima, depois do deploy: o site pede senha; um PDF abre; `/admin` está fechado.

---

## i) Glossário

- **Atlas:** o nome do app (Biblioteca Médica da turma).
- **Turma XVI:** a turma de Medicina dona do app; tem brasão próprio, que não pode ser alterado.
- **Córtex:** a estética visual do app (preto da noite + dourado do brasão), nome da home que a
  turma desenhou.
- **Modo foco:** cronômetro de estudo (livre, pomodoro 25/5, bloco 50/10) que registra horas por
  matéria.
- **Tópico:** um assunto do jeito que a prova cobra, em `/topicos/<tema>`, com resumo, cartões,
  questões e ferramentas (lâmina, corpo 3D).
- **Trilha:** a sequência de passos dentro de um tópico (resumo → cartões → questões → lâmina →
  concluir), calculada em `src/lib/domain/topic-trail.ts`.
- **Eixo / área:** o assunto (eixo) dentro de uma matéria (área) no banco de questões
  (ex.: área "histologia", eixo "nervo-periferico").
- **provenance:** de onde veio um registro (plano/livro, seção, página, citação). Obrigatório.
- **reviewStatus:** `ok`, `pendente` (precisa de olhar humano, com motivo) ou `corrigido`.
- **class_only / reference_only / public:** acesso de um livro — com PDF só para a turma; só
  catalogado, sem arquivo; ou link aberto para a fonte.
- **Lâmina / estrutura / contorno:** na histologia, a imagem do microscópio, a parte com nome
  (ex.: perineuro) e o polígono que a acende.
- **Netter:** os flashcards de anatomia do Netter, os únicos baralhos de anatomia; ficam atrás
  da senha.
- **MAC I, N1, N2, prova prática:** a matéria Morfofuncional Aplicado à Clínica I (`mac-1`:
  embriologia, histologia, parasitologia e anatomia) e as avaliações (a N2 prática tem estações
  de anatomia e de embriologia/histologia).
