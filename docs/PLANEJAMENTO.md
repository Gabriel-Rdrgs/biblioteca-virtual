# Planejamento do Atlas

O documento mestre do produto: **o que o Atlas quer ser, o que já existe, tudo o que falta** —
features novas, melhorias das que existem e correções de UI/UX — e em que ordem.

- **Este arquivo** responde "o quê" e "por quê".
- **`docs/PLANO-DE-ACAO.md`** responde "como" e "quem" (fluxo de trabalho, divisão DeepSeek ×
  Claude, escalada, etapas técnicas como Supabase e deploy, backlog miúdo).
- **`docs/TAREFA-ATUAL.md`** é o que está sendo feito agora.

Atualizado em 05/12/2026, a partir do código, do histórico do Git, da auditoria de usabilidade de
30/11/2026 e das decisões do Gabriel nas sessões de trabalho.

**Legenda de status:** ✅ feito · 🟡 em andamento ou parcial · ⏭️ próximo (prioridade) · 📋 planejado
· 💡 ideia (a discutir) · ⏸️ pausado. **Quem:** DS = DeepSeek (Cline), CC = Claude Code, G = Gabriel.

---

## 1. Visão

> Um app de estudo de Medicina **único, útil e bem acabado**, que leve qualquer pessoa **do zero ao
> domínio** de um assunto num **fluxo contínuo** — ler, praticar, revisar —, com **todo o conteúdo
> ligado entre si** e **toda informação com fonte**. Feito para a Turma XVI, mas **independente de
> turma**: serve às próximas turmas e a quem estuda sozinho. Pode virar **comercial** um dia.

### Princípios de produto (valem para toda decisão)

1. **Fluxo contínuo, não telas soltas.** Cada recurso entra numa jornada; nada de criar página nova
   quando um painel, uma aba ou um passo resolve. Endereços antigos nunca quebram (redirecionam).
2. **Conteúdo com fonte, nunca inventado.** Todo fato clínico tem livro e página. Texto com palavras
   próprias, sem copiar trechos. Dúvida vai para o Gabriel, não para a interface.
3. **Sem selos de "não revisado" para o aluno.** O Gabriel (monitor de MAC I) revisa e corrige
   direto; o aviso de pendente aparece só para o administrador.
4. **Celular primeiro.** A turma estuda no celular: tudo precisa funcionar bem a 393 px, com toque.
5. **Organizado por assunto, não por aula.** O conteúdo vale além da turma e do semestre.
6. **Tudo conectado.** Músculo ↔ nervo ↔ lâmina ↔ tópico ↔ questão ↔ cartão ↔ resumo, com links nos
   dois sentidos.
7. **Licenças limpas.** Só CC BY, CC BY-SA, CC0 ou domínio público; nada NC ou ND (o app pode ser
   vendido). Crédito visível sempre.
8. **Identidade Córtex.** Preto da noite, dourado do brasão, cartões lisos; o brasão sempre inteiro.

---

## 2. Onde estamos (dezembro de 2026)

| Área                  | O que existe                                                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navegação**         | 5 destinos (Início, Estudar, Matérias, Biblioteca, Agenda); Estudar com 4 abas (Visão geral/Jornada, Praticar, Atlas, Desempenho)              |
| **Início**            | Mosaico do Córtex: "Continuar", revisões do dia, modo foco, semana e mês, brasão                                                               |
| **Matérias**          | 8 matérias cadastradas do 1º período (MAC I, HA I, IESCG I, HM I, IC I, AES 1–3), planos de ensino, bibliografia                               |
| **Biblioteca**        | Catálogo de livros com PDF atrás da senha; 37 resumos de aula (1 já nativo, 36 em PDF)                                                         |
| **Tópicos**           | `/topicos/<tema>` com trilha resumo → cartões → questões → (lâmina) → concluir                                                                 |
| **Jornada da prova**  | Aba Jornada em `/provas/[id]`: Reconhecer → Entender → Conectar → Aplicar → Prova                                                              |
| **Praticar**          | Lançador único; simulados em tela cheia; modo rápido; Meus erros; simulado de imagem; prova prática (57 estações, 15 temas)                    |
| **Banco de questões** | 366 questões, só de MAC I (anatomia, histologia, parasitologia), AES 2 e IC I, com explicação e fonte                                          |
| **Flashcards**        | Leitner; baralhos oficiais (semiologia, pele, vírus, pressão arterial, histologia), Netter (324 fichas, 29 baralhos), do banco, meus, da turma |
| **Anatomia 3D**       | Z-Anatomy (848 malhas); 146 estruturas, 52 ossos, 120 acidentes, 44 nervos com trajeto; 59 lições; Revisar; Desafiar; painel de ficha          |
| **Aulas**             | Formato de aula ligada: irrigação do membro superior e 19 aulas de histologia                                                                  |
| **Histologia**        | 26 lâminas (GTEx, TCGA, Cancer Moonshot Biobank, Commons) com estruturas que acendem, modos Estudo/Prova/Nomear, aulas, cartões e questões     |
| **Modo foco**         | Cronômetro (livre, 25/5, 50/10), sons de foco, horas por matéria                                                                               |
| **Desempenho**        | Acerto por área e modo, assuntos fracos, semana, simulados                                                                                     |
| **Admin**             | Publicar livro e PDF, ocultar, log; baralhos da turma                                                                                          |
| **Plataforma**        | Vercel + R2; senha da turma; dados do aluno no aparelho (sem conta)                                                                            |

---

## 3. Decisões já tomadas (não reabrir sem motivo novo)

| Data  | Decisão                                                                                                                                              |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30/11 | Reorganização em 5 fases (auditoria de usabilidade): Estudar com 4 abas, painel de ficha, resumos nativos, jornada por prova, Praticar com lançador. |
| 30/11 | Anatomia: flashcards de anatomia **só do Netter**; conteúdo novo de anatomia vira pontos-chave, quiz e aulas.                                        |
| 30/11 | Modelo 3D = Z-Anatomy (tem nervos de verdade).                                                                                                       |
| 30/11 | Formato de **aula ligada** (ideia → regra → tabelas → por que importa → caderno → autoteste), cada seção com fontes.                                 |
| 05/12 | Resumos: reorganizar **por assunto isolado**, sem duplicar aula × assunto (Frente A, pausada).                                                       |
| 05/12 | Histologia: dados em **JSON no repositório** (não Supabase); R2 só para imagens. Contornos **gerados por segmentação**, nunca desenhados à mão.      |
| 05/12 | Imagens: GTEx primeiro, depois acervos abertos com zoom; Commons só em último caso; tabela de fontes antes de baixar.                                |
| 05/12 | **Uso comercial futuro:** nenhuma licença NC ou ND (Michigan e similares fora).                                                                      |
| 05/12 | Selos de "Revisar" saem do app inteiro.                                                                                                              |
| 05/12 | Trabalho do dia a dia com DeepSeek (Cline); Claude para o complexo e o arriscado.                                                                    |

---

## 4. Frentes de trabalho

Cada item: status · quem · descrição. A ordem dentro de cada frente é a sugerida.

### 4.1 Fluxo de estudo e organização (reorganização de 30/11)

| #   | Status | Quem | Item                                                                                                                                                                                                 |
| --- | ------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ✅     | CC   | Estudar com 4 abas e as ferramentas em cartões grandes; "Continuar" na primeira tela da home; um só "Meus erros"                                                                                     |
| 2   | ✅     | CC   | Painel de ficha (nervo, músculo, osso, região) abrindo por cima, sem trocar de página                                                                                                                |
| 3   | 🟡     | CC   | **Resumos nativos**: 1 de 37 convertido (MAC I, aula 10). Os outros 36 estão pausados até a Frente A definir a organização por assunto (4.2)                                                         |
| 4   | ✅     | CC   | Jornada por prova (`/provas/[id]`, aba Jornada)                                                                                                                                                      |
| 5   | ✅     | CC   | Lançador único de Praticar; nervos no 3D                                                                                                                                                             |
| 6   | 📋     | CC   | **Unificar a revisão espaçada**: lições do atlas (1-3-7-14-30 dias), cartões (Leitner), revisões D+1/7/30 dos tópicos e erros das lâminas num único agendador e numa única fila de "revisões do dia" |
| 7   | 📋     | CC   | Lições do atlas e tópicos como **uma coisa só**: lições = nível "Reconhecer" da jornada, contando para o mesmo progresso (problema 2 da auditoria)                                                   |
| 8   | 📋     | DS   | Página da matéria mais curta: sai a aba "Estudar" repetida; entra "Estudar esta matéria" → jornada (problema 7 da auditoria) — confirmar o estado atual antes                                        |
| 9   | 💡     | CC   | Domínio por região e por nível da jornada em Desempenho                                                                                                                                              |

### 4.2 Resumos (Frente A — substituída em 08/12)

> **Substituída pelo plano do produto (`docs/produto/`).** Os itens #1–2 (mapa por assunto,
> duplicidade aula × assunto) viram o mapa de módulos e OAs da linha de produção (documento 07);
> os itens #4–5 e o 4.1 #3 entram na arquitetura de conteúdo (P1, `docs/ARQUITETURA-CONTEUDO.md`).
> O #3 (converter os 36 PDFs) fica congelado: material interno, com figuras de livro, não vendável.

| #   | Status | Quem   | Item                                                                                                                                           |
| --- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ⏸️ ⏭️  | CC + G | **Reorganizar por assunto isolado**, não por aula; propor o mapa de assuntos (por matéria) para o Gabriel aprovar antes de mexer               |
| 2   | ⏸️     | CC     | **Remover a duplicidade** aula × assunto (ex.: "coluna vertebral em construção" consolidado no assunto)                                        |
| 3   | ⏸️     | CC     | Converter os 36 resumos em PDF para blocos nativos, **já no formato por assunto**, conferindo cada um contra o PDF (≈340 páginas, 250 figuras) |
| 4   | 📋     | CC     | Ligar resumos entre si e às ferramentas: links entre temas, busca, tags; cada unidade da jornada mostra o resumo certo                         |
| 5   | 📋     | CC     | Anatomia: resumos integrados ao atlas 3D (estruturas citadas acendem; painel de ficha)                                                         |
| 6   | 📋     | CC + G | **Parasitologia: ferramenta dedicada** — apresentar opções antes de implementar (ver 4.5)                                                      |
| 7   | 💡     | DS     | Exportar resumo em PDF pela impressão (já existe) com layout revisado no celular                                                               |

### 4.3 Histologia (Frente B — fechada em 05/12; melhorias)

| #   | Status | Quem | Item                                                                                                                                                                                                                          |
| --- | ------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ✅     | CC   | 26 lâminas com estruturas que acendem, modos Estudo/Prova/Nomear, aulas, cartões, questões, créditos                                                                                                                          |
| 2   | 📋     | CC   | **Diagnóstico diferencial lado a lado**: comparar duas lâminas parecidas (ex.: músculo esquelético × cardíaco × liso; tireoide × salivar; artéria × veia) num mesmo campo, sincronizando o zoom — pedido do briefing original |
| 3   | 📋     | CC   | **Ligar cada tema de histologia aos de anatomia e fisiologia** (pedido do briefing): ex. músculo esquelético ↔ músculos do 3D; nervo periférico ↔ nervos do atlas; pulmão ↔ tórax                                             |
| 4   | 📋     | CC   | Prova prática de histologia em **estações de lâmina** (campo sorteado, pergunta, tempo), dentro do lançador de Praticar                                                                                                       |
| 5   | 📋     | CC   | Contornos dos **condrócitos** na lâmina de cartilagem (a segmentação por cor falhou)                                                                                                                                          |
| 6   | 📋     | CC   | Lâmina de **osso esponjoso** (o tema da prova prática ainda não tem lâmina)                                                                                                                                                   |
| 7   | 📋     | CC   | **Carregar contornos sob demanda**, por lâmina (hoje ~3 MB de JSON entram no bundle)                                                                                                                                          |
| 8   | 💡     | CC   | Lâminas dos próximos períodos: rim, fígado, estômago, intestino delgado, linfonodo, baço, timo, gônadas (GTEx tem quase todos)                                                                                                |
| 9   | 💡     | CC   | Colorações especiais (tricrômico, PAS, elástica) quando houver fonte aberta                                                                                                                                                   |

### 4.4 Anatomia

| #   | Status | Quem | Item                                                                                               |
| --- | ------ | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | ✅     | CC   | PR1 (cobertura da N2) e PR2 (nervos como entidade, páginas, índice, trajetos 3D, lições de nervos) |
| 2   | 📋     | CC   | PR3 **Compartimentos** (dentro da jornada, não como páginas novas)                                 |
| 3   | 📋     | CC   | PR4 **Casos clínicos** com fonte (modo `anatomia-clinica`)                                         |
| 4   | 📋     | CC   | PR5 **Articulações e ligamentos**                                                                  |
| 5   | 📋     | CC   | PR6 **Discursivas estruturadas**                                                                   |
| 6   | 📋     | CC   | PR7 **Domínio em 4 camadas** (reconhecer → localizar → relacionar → aplicar)                       |
| 7   | 📋     | CC   | Novas aulas ligadas: plexo braquial, irrigação do membro inferior, articulações                    |
| 8   | 💡     | CC   | Tendões, ligamentos e vasos no 3D (avaliar se o Z-Anatomy tem as peças e o peso no celular)        |
| 9   | 💡     | CC   | Cortes seccionais e camadas (pele → fáscia → músculo → osso) no atlas                              |

### 4.5 Ferramentas novas

| #   | Status | Quem   | Item                                                                                                                                                                                                                                                                 |
| --- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 📋     | CC + G | **Embriologia** (cartão "em breve" no Estudar): proposta a apresentar — linha do tempo das semanas, folhetos e derivados, modelos/esquemas com estruturas que acendem, estações da prova prática (gastrulação, neurulação, anexos, ovário, corpo lúteo já são temas) |
| 2   | 📋     | CC + G | **HA · ausculta** (cartão "em breve"): sons cardíacos e pulmonares normais e alterados, com o foco no tórax; exige fonte de áudio com licença aberta                                                                                                                 |
| 3   | 📋     | CC + G | **Parasitologia**: ferramenta dedicada — opções a apresentar (ex.: atlas de parasitos e ovos com estruturas que acendem, no motor do microscópio; ciclos de vida interativos; chave de identificação)                                                                |
| 4   | 💡     | CC     | Microbiologia (vírus já têm baralho): atlas de colorações e morfologias                                                                                                                                                                                              |

### 4.6 Praticar, questões e flashcards

| #   | Status | Quem   | Item                                                                                                                                                     |
| --- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ✅     | CC     | Lançador, modo rápido, simulados, Meus erros, cartão a partir de trecho, digitar resposta                                                                |
| 2   | 📋     | CC + G | Questões para as matérias que ainda não têm banco: HA I, IESCG I, HM I, AES 1 e AES 3 (com fonte; o material vem do Gabriel ou dos livros da biblioteca) |
| 3   | 📋     | DS     | Filtro por dificuldade (1–3) no lançador (o campo `difficulty` já existe nas questões de histologia)                                                     |
| 4   | 📋     | DS     | Estatística por questão (quantas vezes errei, tempo) no Desempenho                                                                                       |
| 5   | 💡     | CC     | Simulado adaptativo: mais questões do eixo mais fraco                                                                                                    |
| 6   | 💡     | DS     | Atalhos de teclado e gestos de deslizar nos cartões no celular                                                                                           |

### 4.7 Biblioteca, catálogo e admin

| #   | Status | Quem    | Item                                                                                                                                                   |
| --- | ------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | ⏭️     | DS + G  | Revisão dos registros com `reviewStatus: "pendente"` (17 ocorrências em `books.ts` e rascunhos em questões e nervos) — gerar a lista, o Gabriel decide |
| 2   | 📋     | CC + DS | Edição de ficha (título, autores, temas) no `/admin`                                                                                                   |
| 3   | 📋     | CC + DS | Importação de novos planos de ensino com tela de revisão humana                                                                                        |
| 4   | 💡     | DS      | Capas reais quando houver permissão (hoje todas são placeholders gerados)                                                                              |
| 5   | 💡     | CC      | Busca dentro dos PDFs e resumos (texto já extraído), abrindo na página                                                                                 |

### 4.8 Plataforma e qualidade

| #   | Status | Quem    | Item                                                                                                                                       |
| --- | ------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | ✅     | —       | Deploy Vercel + R2, senha da turma, admin                                                                                                  |
| 2   | 🟡     | DS      | Testes de `src/lib/domain` e de componentes (backlog do `PLANO-DE-ACAO.md`)                                                                |
| 3   | 📋     | CC + DS | **Fronteira de dados**: ~31 arquivos importam `@/lib/data` direto; migrar para `src/lib/repository` (Claude faz o padrão, DeepSeek repete) |
| 4   | 📋     | CC      | **Contas individuais** (Supabase Auth): progresso, favoritos e histórico na nuvem, entre aparelhos; importar o que está no aparelho        |
| 5   | 📋     | CC      | Migração dos dados do catálogo para Supabase (a histologia fica em JSON por decisão)                                                       |
| 6   | 📋     | DS      | CI no GitHub Actions: `npm run check` em cada PR                                                                                           |
| 7   | 💡     | CC      | PWA e **modo offline** (cartões, questões e resumos sem internet)                                                                          |
| 8   | 💡     | DS      | Acessibilidade: auditoria com axe/Lighthouse nas páginas principais                                                                        |
| 9   | 💡     | CC      | Desempenho no celular: peso do GLB do 3D, imagens, bundle de dados                                                                         |

### 4.9 Caminho comercial (futuro)

| #   | Status | Quem   | Item                                                                                                                                                                                                      |
| --- | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 📋     | G + CC | **Auditoria de licenças antes de qualquer venda**: o Netter Flash Cards e os PDFs de livros **não** podem ir para um produto comercial — hoje só funcionam como material interno da turma, atrás da senha |
| 2   | 💡     | G      | Modelo multi-turma (outras faculdades e períodos) sem depender do calendário de uma turma                                                                                                                 |
| 3   | 💡     | G      | Conteúdo próprio no lugar do material licenciado (cartões de anatomia a partir do 3D e das aulas)                                                                                                         |

---

## 5. UI/UX: correções e melhorias

### 5.1 Os 10 problemas da auditoria de 30/11 — situação

| #   | Problema                                                                       | Situação                                                   |
| --- | ------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 1   | Cinco respostas para "o que eu estudo agora?"                                  | ✅ "Continuar" na home e jornada por prova                 |
| 2   | Dois caminhos para a mesma matéria (lições × tópicos, cada um com sua revisão) | 📋 item 4.1 #6–7                                           |
| 3   | Seis treinos com regras diferentes                                             | ✅ lançador de Praticar                                    |
| 4   | Três "erros"                                                                   | ✅ Meus erros único                                        |
| 5   | Tudo abre página nova                                                          | ✅ painel de ficha (falta lâmina no painel: 💡)            |
| 6   | Ferramentas escondidas no celular (8 abas)                                     | ✅ 4 abas + cartões de ferramenta                          |
| 7   | Página da matéria repete Estudar e é a mais longa                              | 📋 item 4.1 #8 (conferir)                                  |
| 8   | A jornada morava escondida na Agenda                                           | ✅ jornada em Estudar                                      |
| 9   | Home não dizia o próximo passo                                                 | ✅ "Continuar" na primeira tela                            |
| 10  | Resumos e nervos fora do fluxo                                                 | 🟡 nervos no 3D ✅; resumos na jornada depende da Frente A |

### 5.2 Correções e polimentos conhecidos

| Status | Quem | Item                                                                                          |
| ------ | ---- | --------------------------------------------------------------------------------------------- |
| 📋     | DS   | Aviso de React "key" em dev na página da lâmina (não aparece em produção)                     |
| 📋     | DS   | Cards de matéria mais compactos em `/disciplinas` no celular (hoje cada um ocupa meia tela)   |
| 📋     | DS   | Microscópio: nas fotos sem escala, explicar em uma linha por que não há objetivas             |
| 📋     | DS   | Microscópio no celular: área de toque e legenda das estruturas pequenas (revisar com o dedo)  |
| 💡     | DS   | Lâmina dentro do painel de ficha (abrir a lâmina por cima, sem sair do tópico)                |
| 💡     | DS   | Estados vazios e de carregamento uniformes (skeletons) nas telas de estudo                    |
| 💡     | DS   | Modo escuro: revisar contraste dos cartões e das sobreposições do microscópio                 |
| 💡     | DS   | Busca: achar estruturas, nervos, lâminas e unidades e abrir o painel (auditoria, tela /busca) |

---

## 6. Ordem sugerida

> **Desde 08/12, a ordem é a da sprint em `docs/produto/00` e `06`** (preparação até 21/12; sprint
> de 22/12 a 02/02): P1 arquitetura de conteúdo → P2 molde e validador → A1 no módulo de conteúdo
> novo. Os itens 3 e 4 abaixo foram substituídos (ver 4.2); o resto segue como fila para depois.

**Agora (próximas semanas)**

1. Revisão dos pendentes com o Gabriel (4.7 #1) — DS gera a lista.
2. Backlog de testes e documentação do `PLANO-DE-ACAO.md` — DS.
3. **Retomar a Frente A** (4.2 #1): o Claude propõe o mapa de resumos por assunto; o Gabriel aprova.

**Em seguida**

4. Conversão dos resumos por assunto (4.2 #2–5) e resumos dentro da jornada (5.1 #10).
5. Revisão espaçada unificada e lições + tópicos como uma coisa só (4.1 #6–7).
6. Ferramenta de parasitologia (opções → escolha → implementação).
7. Histologia: diferencial lado a lado e ligações com anatomia/fisiologia (4.3 #2–3).

**Depois**

8. Anatomia PR3–PR7 dentro da jornada; novas aulas ligadas.
9. Embriologia e HA · ausculta.
10. Plataforma: fronteira de dados → Supabase → contas individuais; CI; PWA.
11. Caminho comercial (auditoria de licenças primeiro).

---

## 7. Como manter este documento

- Quem terminar um item muda o status aqui no mesmo commit (✅) e anota o commit, se útil.
- Item novo entra na frente certa, com status 💡 até o Gabriel aprovar; aprovado vira 📋.
- Decisão importante do Gabriel entra na seção 3, com a data.
- Detalhe técnico e passo a passo ficam no `PLANO-DE-ACAO.md` e no `TAREFA-ATUAL.md`, não aqui.
