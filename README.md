# Atlas — Biblioteca Médica

Biblioteca de referência da turma de Medicina do 1º período do UNIEURO, semestre 2026.2.
Reúne, em um só catálogo, a bibliografia das sete unidades curriculares — transcrita
diretamente dos planos de ensino oficiais, com proveniência rastreável por seção e página.

## Regra central

**Um livro, muitas disciplinas.** Cada título existe uma única vez em `src/lib/data/books.ts`
e se relaciona com as disciplinas por `src/lib/data/book-disciplines.ts`, que registra o tipo
de bibliografia (básica, básica virtual, complementar, outras referências) em cada uma.
Quatro títulos aparecem em dois planos e têm um só registro.

## Acesso fechado e PDFs da turma

O Atlas é **fechado para a turma**: uma senha compartilhada (`ATLAS_SENHA_TURMA`) protege todas
as páginas, os planos de ensino e os PDFs. Enquanto a variável estiver vazia o site fica aberto
e mostra um aviso no topo.

```bash
cp .env.example .env.local   # preencha ATLAS_SENHA_TURMA e ATLAS_COOKIE_SECRET
```

PDFs dos livros ficam em `storage/livros/` (fora de `public/`, nunca versionados) e são servidos
só por `/api/arquivos/<id>`, atrás da senha. Cada arquivo registra **origem** e **autorização**
no registro do livro — veja `storage/livros/README.md` para publicar um.

- Livro com PDF → `class_only`: "Ler PDF" e "Baixar".
- Livro sem PDF → `reference_only`: _"Referência catalogada — arquivo ainda não disponibilizado"_.
- Documento aberto (ex.: Código de Ética Médica no site do CFM) → `public`, link para a fonte.
- Para tirar um livro do catálogo sem perder a proveniência: `visibility: "oculto"`.

Regras completas em `/uso-responsavel`.

## Stack

Next.js 15 (App Router) · TypeScript strict · Tailwind CSS 4 · Lucide · Zod · Vitest ·
Testing Library · Playwright · ESLint · Prettier.

Sem banco de dados na v1: os dados vivem em módulos TypeScript versionados, acessados apenas
por `src/lib/repository`. Migrar para Supabase significa reimplementar essa interface —
nenhuma página precisa mudar.

## Scripts

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção (77 páginas estáticas)
npm start            # serve o build
npm test             # testes unitários e de componentes (Vitest)
npm run e2e          # end-to-end (npx playwright install chromium); com ATLAS_SENHA_TURMA definida testa também o login
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run format       # Prettier
npm run check        # typecheck + lint + testes (é o que roda antes de cada commit)
npm run extract:planos  # re-extrai o texto dos PDFs em Downloads (pdfjs-dist)
```

## Estrutura

```
src/
  app/                    rotas (home, livros, disciplinas, planos-de-ensino, busca, uso-responsavel)
  components/
    app-shell/            Header, MobileNav, Footer, ThemeToggle
    book/                 BookCover, BookCard, BookGrid, badges, FavoriteButton, motifs das capas
    catalog/              CatalogBrowser, FilterPanel, FilterChips
    discipline/           DisciplineCard
    search/               GlobalSearch
    ui/                   Breadcrumbs, EmptyState, StatsCard, skeletons, AccessNotice
  lib/
    data/                 seeds: books, disciplines, book-disciplines, teaching-plans
    domain/               types, normalize, search, dedupe
    auth.ts               senha da turma, cookie HMAC
    repository/           a fronteira de dados
tests/                    Vitest
e2e/                      Playwright
docs/extracao-planos/     texto extraído de cada PDF, para auditoria
public/planos/            os 7 planos de ensino (também atrás da senha)
storage/livros/           PDFs postados pela turma (não versionados)
tools/                    extrator de texto dos PDFs
```

## Dados e revisão

Os registros carregam `provenance` com plano de origem, seção, página e citação literal.
O selo **Revisar** saiu do app (commit `481aa8e`): o aluno não vê selo no catálogo, e o aviso
de pendente aparece só para o administrador, com a nota explicativa na página do livro — nada
é corrigido em silêncio; o selo continua no código, para o próximo registro que precisar.
**Nenhum registro está pendente desde 05/12/2026:** os 99 que existiam foram revisados um a
um com o Gabriel e aprovados como estão — o que a busca na web não confirmou ficou com o
motivo registrado ao lado. `getBooksPendingReview()` devolve lista vazia e o painel mostra
**0**. A lista completa, a decisão item por item e como reconferir estão em
`docs/pendentes.md` (seções 10 e 11).

Capas: todas são placeholders editoriais gerados (`coverSource: "placeholder"`), com uma
linguagem visual por área. A página do livro deixa isso explícito.

## Navegação

Cinco destinos, iguais no topo e na barra do celular (`src/lib/navigation.ts`):
**Início** (o seu dia, e só ele), **Estudar**, **Matérias**, **Biblioteca** e
**Agenda**. Cada destino com mais de uma tela ganha, logo abaixo do cabeçalho,
uma barra de abas fixa (`src/components/app-shell/study-nav.tsx`):

- Estudar: Visão geral · Flashcards · Questões · Prova prática · Anatomia 3D · Desempenho;
- Matérias: Matérias · Planos de ensino;
- Biblioteca: Livros · Resumos;
- Agenda: Datas (com a página de cada prova) · Minhas notas.

A barra some nas telas que pedem a tela inteira (simulado em andamento,
leitura de livro ou resumo). Dentro de uma página, o que é a mesma coisa vista
de jeitos diferentes vai em abas (`src/components/ui/tabs.tsx`), com a aba no
endereço (`#aba`): os baralhos (para revisar, por matéria, meus, da turma), a
matéria (estudar, notas, plano de ensino, bibliografia), a prova (como estou,
plano, material) e o desempenho (semana, respostas, simulados). Toda página
abre com o mesmo cabeçalho (`PageHeader`): título, uma frase, a ação principal.
Os endereços antigos continuam valendo.

## Visual

A estética é a do **Córtex**, a home que a turma desenhou: o preto da noite e
o dourado do brasão (`#e2b552`), cartões claros e lisos de borda fina, a ação
principal em tinta preta e o botão dourado com degrau para o que importa (o
cronômetro). Tipografia Inter Tight, com horas e datas em Geist Mono. Os
tokens moram em `src/app/globals.css` (claro e escuro).

A home é o mosaico do Córtex (`src/components/home/home-dashboard.tsx`): o
banner com a foto de `public/home/`, o seu nome, o anel da meta de horas e os
dias seguidos; o brasão; o modo foco; os números do dia (tempo, questões,
flashcards, caderno de erros); a semana com o que vence em cada dia e as
revisões que você agenda; e o mês com as datas de prova. Cronômetro, metas,
nome, foto e revisões agendadas ficam no aparelho (`src/lib/home-storage.ts`).

**Modo foco** (`src/lib/focus.ts`): cronômetro de estudo líquido em três
ritmos — livre (para sozinho em 3 h), pomodoro 25/5 e bloco 50/10, com som e
notificação no fim do bloco. Cada bloco fecha no dia e na matéria escolhida;
o histórico (horas por dia e por matéria) fica em Desempenho. Enquanto corre,
uma pílula no cabeçalho mostra o relógio em qualquer página. Um bloco de
10 min ou mais oferece agendar as revisões D+1, D+7 e D+30 do assunto.

**Som para focar** (`src/lib/ambient.ts`): gravações reais de chuva, mar,
floresta, cabine de avião e lareira, em domínio público ou CC0 (créditos no
próprio painel), mais o ruído marrom gerado no navegador. As gravações ficam
em `public/sons`, preparadas por `scripts/sons/preparar.py` (trecho mais
estável, agudos e picos amaciados, volume baixo) e tocam em loop com
transição cruzada. Pode tocar só durante os blocos de foco; continua tocando
ao navegar pelo app e para pela pílula do cabeçalho.

**Plano até a prova** (`src/lib/domain/study-plan.ts`): na página de cada prova,
o que cai distribuído pelos dias que faltam — cada assunto estudado uma vez e
revisto no meio do caminho, a véspera só de revisão — e um botão que põe tudo
nas revisões programadas da home.

**Turma XVI** (`/turma`, `src/lib/domain/course.ts`): o brasão da home leva à
jornada da turma — os doze períodos até 2032.1, o semestre de agora (o anel
dourado em volta do brasão), as matérias com a próxima prova de cada uma e
os dias até a formatura. As datas de semestre são estimadas até a faculdade
publicar o calendário.

O **brasão da Turma XVI** entra no cabeçalho, no rodapé, no início e na entrada
(`src/components/ui/brasao.tsx`, renderizado do vetor oficial em
`public/brasao/`) — sempre inteiro, sem recorte nem recoloração, como pede o
contrato da arte. Na home ele flutua e um brilho passa por cima ao apontar:
luz sobre a arte, recortada no contorno dela, que não muda o desenho.

## Tópicos de estudo

Um tópico (`/topicos/<tema>`) é um assunto do jeito que a prova cobra, com
tudo junto: o **resumo nativo** (blocos — esquema, ficha, destaques, perguntas
de revisão —, lido no app e exportado em PDF pela impressão), os baralhos, as
questões do banco, a região do corpo 3D, o tema da prova prática e, quando
existirem, as ferramentas de histologia, embriologia e HA
(`src/lib/topic-links.ts`, registro `TOOLS`). Nos de anatomia, o resumo traz o
**corpo 3D embutido** com as estruturas do tópico acesas (carrega só quando
chega à tela) e as **pranchas do Netter** que mostram o assunto; nos temas da
prova prática, também os esquemas e lâminas das estações; nas outras matérias,
as figuras dos cartões curados.

Cada tópico é uma **trilha conduzida na própria página**, um passo por vez:
o resumo; os cartões jogáveis ali mesmo (o Netter na anatomia; sem baralho,
um quiz com as perguntas do resumo); as questões do banco ali mesmo, no modo
rápido; e concluir, que agenda as revisões D+1, D+7 e D+30. O progresso é lido
do diário de estudo, que avisa a página a cada resposta
(`src/lib/domain/topic-trail.ts`).

Toda tarefa das **revisões programadas** da home abre a sua trilha: a
revisão de um tópico abre o tópico; uma linha ampla do plano até a prova
("Histologia: epitelial, conjuntivo…") vira uma **sequência** de tópicos
(`src/lib/domain/topic-match.ts`), com "próximo tópico" ao concluir cada um, e
a tarefa só se fecha no último. Na linha, só um círculo de concluído.

Os tópicos nascem do que já existe (`src/lib/data/topicos/`): os 15 temas da
prova prática de MAC I (resumos completos) e os eixos do banco com pontos-chave
escritos pela turma (resumo marcado como rascunho até ganhar o texto corrido).

## Histologia: o microscópio

`/histologia` é um microscópio virtual com **lâminas inteiras** e zoom contínuo
(OpenSeadragon, blocos Deep Zoom): revólver de objetivas (4×, 10×, 20×, 40× e,
nas lâminas escaneadas a ~0,25 µm/px, a de imersão de 100×), barra de escala que
acompanha o zoom, mapa da lâmina e ocular redonda. Nas fotos sem escala o visor
não mostra objetivas nem barra de escala. Ao lado de cada lâmina, o que procurar,
como reconhecer e com o que não confundir. "Que tecido é esse?" sorteia um campo
de uma lâmina num aumento sorteado; as respostas entram no diário de estudo
(modo `histologia`).

**Onde moram os dados.** Três JSON por lâmina, versionados no repositório, são a
fonte da verdade: `src/lib/data/histologia/laminas/<lâmina>.json` (os textos, a
fonte da imagem e as estruturas — nome, sinônimos, descrição, ponto da seta e
objetiva), `src/lib/data/histologia/contornos/<lâmina>.json` (as peças que
acendem e o método que as gerou) e `src/lib/data/histologia/medidas.json`
(tamanho, escala e os pontos de tecido do "Que tecido é esse?"). O registro das
lâminas fica em `src/lib/data/histologia/index.ts`.

**As 26 lâminas e as licenças.**

- **GTEx Consortium**, pelo NCI Imaging Data Commons, **CC BY 4.0** — 16 lâminas
  de tecido humano normal em HE, a 0,49 µm/px: nervo periférico, músculos
  esquelético, cardíaco e liso, esôfago, pele, bexiga, aorta, artéria muscular,
  tecido adiposo, pulmão, cerebelo, córtex cerebral, glândula salivar, tireoide e
  cólon.
- **Cancer Moonshot Biobank**, **CC BY 4.0** — 1: o esfregaço de sangue
  (Giemsa/Wright, 0,25 µm/px).
- **TCGA**, **CC BY 3.0** — 3: cartilagem, mucosa oral e bronquíolo.
- **Wikimedia Commons**, 6 fotos sem escala: cerebelo na prata e tendão
  (**CC BY-SA 4.0**), medula espinal e gânglio espinal (**CC BY-SA 3.0**), osso
  compacto (**CC BY 4.0**) e fibrocartilagem (**CC0**).

O crédito de cada lâmina fica no campo `source` do JSON dela e aparece embaixo da
lâmina.

**Como o acervo é montado.** `scripts/histologia/laminas.py` recorta a maior peça
de cada lâmina do GTEx e do TCGA, monta a pirâmide de blocos (pulando o fundo) em
`storage/histologia/` e mede a escala; `esfregaco.py` monta o esfregaço de
sangue; `estaticas.py` traz as fotos do Commons, conferindo a licença de cada
uma; `figuras.py` prepara as figuras das aulas. `enviar-laminas.mjs` e
`enviar-figuras.mjs` enviam ao R2, e a rota `/api/histologia/...` serve os blocos
atrás da senha. `contornos.py`, `estruturas_spec.json`, `migrar.py` e `enviar.py`
são da primeira versão (legado).

**Estruturas destacadas.** Cada lâmina tem estruturas com contorno (a região que
acende, em dourado, como num atlas) e um ponto de seta, em três modos. Em
**Estudo**, tocar na lâmina escolhe a estrutura que está ali: ela acende inteira
e o resto escurece, com o nome, o que é e como reconhecer; tocar num nome da
lista leva o microscópio até a estrutura, no tamanho que cabe na tela, e
"Contornar todas" traceja as demais. Em **Prova**, os nomes somem: o app pede
"toque no perineuro" e corrige na hora. Em **Nomear**, só a seta — a pessoa
escreve o nome (aceita sinônimos, sem acento e com erro de digitação) e, depois,
a região acende. `/histologia/nomear` faz o mesmo com todas as lâminas.

**Como os contornos são feitos.** Por segmentação automática, em
`scripts/histologia/segmentar/*.py` (cor, textura e morfologia), com o relatório
de qualidade em `scripts/histologia/segmentar/relatorios/`. Ninguém desenha à mão:
em algumas lâminas os centros das estruturas foram marcados de olho e o contorno
cresce a partir deles, como está escrito no script de cada peça. O teste garante
que toda estrutura tem contorno e que a seta cai dentro dele.

**O acervo** (`/histologia`) busca por lâmina, órgão ou estrutura e agrupa por
tecido ou por sistema; cada cartão mostra quantas estruturas a pessoa já
acerta no treino.

Ligações: os músculos do atlas 3D têm "Ver ao microscópio"; a lâmina do
músculo esquelético (gastrocnêmio) e a de nervo e pele levam ao corpo 3D; o
tópico de nervo da prova prática abre a lâmina.

## Estudar

Tudo o que é do aluno — tentativas, progresso dos cartões, diário de estudo,
fila de erros — fica **no aparelho** (localStorage), porque não há conta
individual. A exceção são os baralhos publicados para a turma.

- **Estudar agora** (`/estudar/agora`): a pessoa diz quanto tempo tem (15, 30
  ou 60 min) e a sessão é montada em `src/lib/domain/session-plan.ts` — fila
  de erros, cartões vencidos, revisões agendadas para hoje e questões da
  próxima prova, nessa ordem, cada uma com teto. Liga o modo foco; cada passo
  abre o modo de estudo e o progresso é lido do diário de estudo, sem marcar à
  mão. Uma pílula no cabeçalho leva de volta à sessão.
- **Como estou para a prova** (página de cada prova, `src/lib/domain/readiness.ts`):
  semáforo de 0 a 100 com acerto nas áreas da prova, banco feito, cartões
  dominados, plano até a prova e horas de foco na matéria, e o próximo passo
  (o eixo mais fraco, os cartões vencidos…).
- **Resumo da semana** (`src/lib/domain/weekly.ts`): os últimos 7 dias contra os
  7 anteriores, em Desempenho e no Estudar agora.
- **Meus erros** (`/flashcards/erros`): cada objetiva errada vira cartão (caso na
  frente, gabarito comentado no verso), pela rota `/api/flashcards/erros`.
- **Digitar a resposta** nos flashcards de resposta curta, com correção que
  perdoa acento e um erro de digitação (`src/lib/domain/typed-answer.ts`).
- **Cartão a partir de um trecho**: nos resumos e livros, o leitor de PDF tem a
  camada de texto do PDF.js; selecionar um trecho oferece criar um cartão
  num baralho próprio.
- **Simulados** (`/simulados/<slug>`): a prova inteira, corrigida no fim, com
  autoavaliação das discursivas e mapa por eixo.
- **Modo rápido** (`/estudar/rapido`): uma objetiva por vez, corrigida na hora,
  por área ou por eixo. Teclas 1–4 e Enter.
- **Simulado de imagem** (`/estudar/imagem`): uma figura sem legenda e um
  relógio por figura, como na TV da prova prática; a pessoa revela e marca se
  acertou.
- **Fila de erros** (`/estudar/erros`): toda objetiva errada (no modo rápido ou
  num simulado corrigido) entra, e só sai com dois acertos seguidos.
- **Prova prática** (`/estudar/pratica`): o simulador da N2 prática de MAC I
  que a turma usava, trazido para o Atlas. O **simulado** tem 10 estações
  (Anatomia alternando com Embriologia/Histologia, duas questões cada): em cada
  questão, leitura travada e depois o tempo de resposta (1:30 + 1:30, ou 0:30 +
  1:00 no treino rápido), gabarito comentado e, no fim, relatório por tema. São
  57 estações — peças do Netter, esquemas do Moore, lâminas do Gartner (com o
  número perguntado circulado ou uma seta) e o modelo do laboratório. Os **15
  temas** (`/estudar/pratica/tema/<id>`) trazem esquema, figuras com gabarito,
  ficha de cinco campos, resposta-modelo, pegadinhas, autorrevisão e, na
  anatomia, atalhos para o mesmo osso ou músculo no corpo em 3D. Dados em
  `src/lib/data/pratica/mac1.json`, extraídos por `scripts/pratica/extrair.py`;
  as figuras (`pratica-*.jpg`) moram com as dos flashcards, atrás da senha.
- **Desempenho** (`/progresso`): respostas de todos os modos — acerto por área
  e por modo, assuntos mais fracos, últimos 14 dias, sessões recentes — e, logo
  abaixo, a evolução prova a prova dos simulados completos.

### Flashcards (`/flashcards`)

Revisão espaçada em caixas de Leitner (`src/lib/domain/flashcard-review.ts`):
**Errei** volta para a primeira caixa e reaparece na mesma sessão daqui a 4
cartões; **Quase** fica na caixa e volta amanhã; **Sei** sobe e demora mais
(1, 3, 7, 16, 35 dias). Espaço vira, 1-2-3 dão a nota.

Quatro origens:

- **Oficiais** — `src/lib/data/flashcards/*.json`, importados dos roteiros
  interativos de semiologia de cabeça e pescoço (fotos de crânio e fácies, linfonodos),
  lesões elementares de pele (fotos) e vírus (Tortora, cap. 13, com as
  figuras do livro no verso). As
  figuras ficam em `storage/flashcards/` (fora do Git, como as dos simulados) e
  são servidas por `/api/flashcards/figuras/<arquivo>`, atrás da senha.
- **Netter** — a anatomia é **só** a do **Netter Flash Cards de Anatomia** (Hansen,
  3ª ed.): as 324 fichas, em 29 baralhos por região (`netter.json`), no
  cartão `prancha` — a figura numerada na frente; no verso, o nome de cada
  número, origem/inserção/ação/inervação, comentário, correlação clínica e a
  página original do verso para ampliar. O texto do verso vem do OCR do PDF,
  corrigido por `scripts/netter/` (`textos.py` → `indice.py` → `versos.py` →
  `baralhos.py`; o que a regra não pega fica em `versos-correcoes.json`).
  Nenhum outro baralho de anatomia existe: os antigos cartões conceituais
  (`anat-*`) viraram os pontos-chave dos tópicos de anatomia
  (`src/lib/data/topicos/anatomia-pontos.json`), os de membros superiores do
  Moore saíram, e o banco não gera baralho de anatomia (`NETTER_ONLY_AREAS`).
  As figuras do Wikimedia Commons ficaram só nas outras matérias.
- **Do banco** — gerados na hora a partir do banco de questões, fora da
  anatomia: cada objetiva vira um cartão, cada item discursivo outro.
- **Meus** — escritos pelo aluno, guardados no navegador. Exportam e importam
  em `.atlas.json`, e importam também texto com TAB do Anki e do Quizlet.
- **Da turma** — um baralho próprio publicado. Mora em
  `storage/flashcards-turma.json` (local) ou `flashcards/turma.json` (bucket),
  separado do manifesto do catálogo. Quem publica recebe um segredo, guardado
  no aparelho; só com ele se atualiza ou retira (o servidor guarda só o hash).
  O admin oculta ou exclui em `/admin`. Só texto: imagem de aluno exigiria
  upload aberto a qualquer um com a senha da turma.

### Atlas de anatomia (`/anatomia`)

Organizado como um atlas: primeiro achar, depois estudar.

- **Início** (`/anatomia`): busca (português, inglês ou latim), os dois
  sistemas (esquelético e muscular), as oito regiões do corpo e, embaixo,
  Lições, Revisar e Desafiar.
- **Região** (`/anatomia/regiao/<id>`): o sumário da região — as lições dela,
  os ossos, os acidentes (cada um abre o atlas com o ponto aceso:
  `?estrutura=femur&acidente=trocanter-maior`), músculos superficiais,
  profundos e outras estruturas —, com "Ver em 3D".
- **Atlas 3D** (`/anatomia/atlas`): índice em árvore (Ossos/Músculos → região
  → estrutura, uma região aberta por vez) e o corpo em 3D. Entradas:
  `?estrutura=femur`, `?sistema=ossos` (músculos desligados), `?regiao=coxa`
  (câmera na região). Passar o mouse acende e nomeia; escolher prende uma
  etiqueta e leva a câmera até a estrutura; dá para destacar (o resto apagado),
  esmaecer, ver em raio-X, isolar ou ocultar. **Nos ossos, os acidentes aparecem como pontos
  numerados no modelo**, ligados à lista da ficha. No celular, o índice abre
  por cima e a ficha sobe numa gaveta com os acidentes numa fileira.
- **Lições** (`/anatomia/licoes`, `/anatomia/licao/<região>-<etapa>-<n>`):
  organizadas como um curso — cada região é um módulo, e as etapas seguem a
  ordem de um atlas: **ossos → acidentes ósseos → músculos superficiais →
  músculos profundos**, em lições de até 7 itens divididas por igual (59
  lições: 142 músculos, 52 ossos, 120 acidentes). A estrutura acende e a
  pessoa escreve o nome, corrigido letra por letra (acento e maiúscula não
  contam). Três rodadas — com o nome à vista, só com a primeira letra, de
  memória olhando o outro lado. Nos acidentes, a própria região acende na
  superfície do osso — uma mancha vermelha com contorno, que pulsa de leve,
  sobre o osso na cor natural (verde no acerto) —, a câmera chega perto,
  olhando a superfície de frente, e o nome só aparece depois da resposta. É
  só um shader no material: a geometria do modelo não muda.
  Um filtro no topo mostra uma etapa só no corpo inteiro; o módulo da próxima
  lição abre sozinho. Dois jeitos de ver, que o aluno alterna a qualquer momento (e que
  valem também no Desafiar): **Corpo** — o corpo inteiro, os outros músculos
  apagados e o alvo aceso; se o alvo é profundo ou é um osso, só o que está na
  frente dele vira véu translúcido — e **Raio-X** — só o alvo sólido, o resto
  em vulto. Começa em Corpo; a escolha fica guardada no aparelho.
- **Revisar** (`/anatomia/revisar`): o que acertou de memória volta em 1, 3,
  7, 14 e 30 dias; o que errou volta no mesmo dia.
- **Desafiar** (`/anatomia/quiz`): músculos, ossos e acidentes. Identificar
  (a estrutura acende; o acidente, como região acesa no osso), localizar
  tocando (para ossos e acidentes os músculos saem do caminho; no acidente vale
  o toque a até 3 cm do ponto ou da linha, de qualquer lado) e, nos músculos,
  reconhecer pela ação, origem ou inserção.

Tudo entra no diário de estudo como "Anatomia 3D"; o progresso fica no
aparelho (`atlas:anatomia:v1`).

- Modelo: `public/anatomia/z-anatomy.meshopt.glb` (compressão meshopt), o
  **Z-Anatomy**, **CC BY-SA 4.0**, sobre a BodyParts3D (**CC BY 4.0**). O crédito
  aparece no rodapé das páginas e num canto do treino, e não pode sair.
- Fichas: `src/lib/data/anatomia/miolab.json` — 146 estruturas (141 músculos)
  em 8 regiões, mais `musculos-atlas.json` com o que o MioLab deixou de fora
  (o oponente do dedo mínimo do pé, inconstante), cada uma com a camada (superficial/profunda) lida do modelo.
  Cada estrutura lista as peças do modelo pelo nome em inglês sem o lado
  (`meshKey`), e é isso que liga a malha tocada à ficha.
- Ossos: `src/lib/data/anatomia/ossos.json` — 52 ossos com ficha (classificação,
  articulações, acidentes, músculos que se prendem, o que passa pelos forames,
  ponto de prova), escritos para o Atlas com base em Moore e Netter, mais
  discos, cartilagens, dentes, orelha e olho com resumo. Cobrem as 165 peças do
  esqueleto do modelo. Gerado por um script a partir de uma lista revisável;
  para corrigir uma ficha, edite o JSON.
- Acidentes: `src/lib/data/anatomia/acidentes.json` — 120 pontos em 37 ossos,
  calculados sobre a malha de cada osso por `scripts/anatomia/acidentes.py`
  (regra por acidente: na faixa de altura do osso, o vértice mais extremo numa
  direção) e conferidos em folhas de vista anterior e lateral. O script lê o
  GLB com um decodificador do meshopt em Python puro (`glbgeom.py`, só numpy).
  O ponto guardado é o do lado esquerdo; o modelo é simétrico (mediana de
  0,9 mm entre o ponto espelhado e o osso direito), então o atlas espelha.
  Cristas, margens e a linha áspera são **linhas** (`path`, até 8 pontos
  tirados em fatias ao longo do osso): o destaque segue a borda em vez de ser
  uma mancha redonda.
- Próximas etapas: nervos, tendões e ligamentos, que pedem um modelo com
  essas estruturas (Z-Anatomy).

## Administração (/admin)

Senha própria (`ATLAS_SENHA_ADMIN`), diferente da senha da turma; sem ela a
área não existe. Lá se publica um livro novo (PDF + ficha + disciplinas + origem
e autorização), anexa-se, substitui-se ou remove-se o PDF de qualquer registro,
oculta-se ou mostra-se um livro, e excluem-se registros criados pelo admin
(os que vêm dos planos só podem ser ocultados). Toda ação fica no log.

O upload vai do navegador direto ao storage (bucket R2 em produção, disco em
desenvolvimento), com barra de progresso e cancelamento. O servidor confere o
tamanho e a assinatura `%PDF-` antes de gravar o registro; ISBN repetido é
recusado e uma provável duplicata pede confirmação.

As alterações do admin ficam num **manifesto** (`storage/catalogo.json` local,
`catalogo/manifest.json` no bucket) que se soma às seeds em tempo de execução —
nada de rebuild. **Livros sem PDF e sem link aberto ficam ocultos por padrão**;
anexar um PDF os torna visíveis.

## Deploy: Vercel + Cloudflare R2

A aplicação roda na Vercel; os PDFs (≈2 GB) ficam num bucket **privado** do
Cloudflare R2, que não cobra tráfego de saída. Com as variáveis `R2_*`
definidas, o app deixa de servir do disco e passa a emitir links assinados
(1 h para leitura, 10 min para download) depois de checar a senha.

### 1. Cloudflare R2

1. Crie a conta em cloudflare.com → **R2 Object Storage** → _Create bucket_
   com o nome `atlas-livros` (deixe privado — não ative acesso público).
2. Em **Manage R2 API Tokens** → _Create API token_, permissão
   **Object Read & Write**, restrito ao bucket. Guarde _Access Key ID_ e
   _Secret Access Key_. O _Account ID_ aparece na página do R2.
3. No bucket, aba **Settings → CORS policy**, cole (troque o domínio):

   ```json
   [
     {
       "AllowedOrigins": ["https://SEU-PROJETO.vercel.app", "http://localhost:3000"],
       "AllowedMethods": ["GET", "HEAD", "PUT"],
       "AllowedHeaders": ["range", "content-type"],
       "ExposeHeaders": [
         "Content-Range",
         "Accept-Ranges",
         "Content-Length",
         "Content-Type",
         "ETag"
       ],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

   Sem isso o leitor não consegue buscar as páginas direto do bucket.

4. Preencha `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` e
   `R2_BUCKET` em `.env.local` e envie os arquivos:

   ```bash
   npm run upload:storage
   ```

   Reexecute sempre que colocar PDFs novos em `storage/livros`; só o que mudou
   é enviado. As figuras dos flashcards vão junto (`storage/flashcards`); para
   mandar só elas: `npm run upload:storage flashcards`.

### 2. Vercel

1. Suba o repositório para o GitHub (privado) e importe-o em vercel.com.
   Framework: Next.js; nada mais a configurar.
2. Em **Settings → Environment Variables**, cadastre `ATLAS_SENHA_TURMA`,
   `ATLAS_SENHA_ADMIN`, `ATLAS_COOKIE_SECRET` e as quatro `R2_*`.
3. Faça o deploy. Volte ao CORS do R2 e coloque a URL final do projeto.

Cada `git push` gera um deploy novo. Os PDFs não passam pelo Git nem pela
Vercel — vivem só no bucket.

### Alternativa: servidor próprio

Qualquer máquina com Node 20+ roda `npm run build && npm start` servindo os
PDFs de `storage/livros`, sem R2. Precisa de HTTPS na frente (Caddy resolve
em duas linhas) para o cookie de sessão ser aceito fora de `localhost`.

## Próximos passos previstos

O planejamento completo — visão, o que já existe, features novas, melhorias, correções de UI/UX e
a ordem de prioridade — está em [`docs/PLANEJAMENTO.md`](docs/PLANEJAMENTO.md). O processo de
trabalho e as etapas técnicas (Supabase, contas, deploy) estão em
[`docs/PLANO-DE-ACAO.md`](docs/PLANO-DE-ACAO.md).
