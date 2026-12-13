import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): saúde indígena. O Subsistema de Atenção à Saúde
 * Indígena (SasiSUS), criado pela Lei 9.836/1999 dentro da Lei 8.080 (arts.
 * 19-A a 19-H, com alterações da Lei 14.021/2020); os Distritos Sanitários
 * Especiais Indígenas; a Sesai; as equipes e os agentes indígenas; o diálogo
 * intercultural e o controle social.
 *
 * Fontes lidas em 12/12/2026: o texto compilado da Lei 8.080 no Planalto e a
 * notícia oficial do Ministério da Saúde “Sesai completa 16 anos” (19/10/2026).
 * Os números (34 DSEI; mais de 830 mil indígenas aldeados) são dessa notícia.
 * Roteiro conferido com os slides do tema 5.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const IND_SRC = {
  l19ab: ref(
    "lei-8080-1990",
    "Subsistema de Atenção à Saúde Indígena",
    "arts. 19-A e 19-B (Lei 9.836/1999)",
  ),
  l19ce: ref(
    "lei-8080-1990",
    "Financiamento do subsistema",
    "arts. 19-C e 19-E (Lei 14.021/2020 no art. 19-E)",
  ),
  l19f: ref("lei-8080-1990", "Abordagem diferenciada", "art. 19-F"),
  l19g: ref(
    "lei-8080-1990",
    "Organização e retaguarda do SUS",
    "art. 19-G, §§ 1º a 3º (§§ 1º-A e 1º-B pela Lei 14.021/2020)",
  ),
  l19h: ref("lei-8080-1990", "Participação indígena", "art. 19-H"),
  lei9836: ref("lei-9836-1999", "Criação do subsistema", "art. 1º"),
  sesai: ref(
    "ms-noticia-sesai-16-anos",
    "Sesai, DSEI e organização do cuidado",
    "texto da notícia",
  ),
  dRacaCor: ref("ms-pnsipn-2017", "Quesito raça/cor", "Portaria 344/2017, art. 1º"),
} as const satisfies Record<string, Provenance>;

const S = IND_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A saúde indígena tem um **subsistema próprio dentro do SUS**, o SasiSUS, criado em 1999. Ele é **financiado pela União**, organizado em **34 Distritos Sanitários Especiais Indígenas (DSEI)** traçados pelo território dos povos, e tem uma **abordagem diferenciada**, que respeita cultura e saberes tradicionais. O resto do SUS é a **retaguarda**, para o que não se resolve no território.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Quem faz o quê",
    text: "**União** financia (art. 19-C). **Sesai**, no Ministério da Saúde, coordena e executa a política e gere o subsistema. **DSEI** é a base da organização (art. 19-G, § 1º). **Estados e municípios** podem atuar de forma **complementar** (art. 19-E).",
  },
  {
    type: "esquema",
    spec: { kind: "ind-linha-tempo" },
    caption: "Da Lei 9.836/1999 aos números de 2026 divulgados pelo Ministério da Saúde.",
  },

  { type: "secao", title: "1. O subsistema na lei" },
  {
    type: "esquema",
    spec: { kind: "ind-sasisus" },
    caption:
      "Os artigos 19-A a 19-H da Lei 8.080, incluídos pela Lei 9.836/1999, em palavras próprias.",
  },
  {
    type: "lista",
    items: [
      "**Componente do SUS (19-B):** o subsistema funciona em integração com o SUS, não fora dele.",
      "**Financiamento (19-C e 19-E):** a União financia com recursos próprios; estados, municípios e outras instituições podem atuar de forma complementar. Desde 2020 (Lei 14.021), a União deve criar financiamento específico quando houver necessidade de atenção secundária e terciária fora dos territórios, e garantir recursos adicionais em emergências.",
      "**Organização (19-G):** descentralizado, hierarquizado e regionalizado, como o SUS, com base nos **DSEI**; o SUS é **retaguarda e referência**, sem discriminação, em todos os níveis.",
      "**Registro (19-G, § 1º-A):** desde 2020, a rede do SUS deve registrar a **raça ou cor**, garantindo a identificação dos indígenas atendidos.",
      "**Participação (19-H):** os indígenas participam dos conselhos de saúde nacional, estaduais e municipais.",
    ],
  },
  fontes(S.l19ab, S.l19ce, S.l19g, S.l19h, S.lei9836),

  { type: "secao", title: "2. Uma abordagem diferenciada" },
  {
    type: "texto",
    text: "O art. 19-F obriga a considerar a **realidade local** e a **cultura** de cada povo, com uma abordagem **diferenciada e global** que inclui assistência, **saneamento**, **nutrição**, **habitação**, **meio ambiente**, **demarcação de terras**, educação sanitária e integração institucional. Saúde indígena, na lei, não é só consulta: é território, água e terra.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Diálogo intercultural",
    text: "O Ministério descreve o trabalho das equipes como atento às **práticas próprias de saúde** das comunidades, promovendo o **diálogo intercultural**. A medicina ocidental não substitui os saberes tradicionais; conversa com eles.",
  },
  fontes(S.l19f, S.sesai),

  { type: "secao", title: "3. Como o cuidado se organiza" },
  {
    type: "esquema",
    spec: { kind: "ind-rede" },
    caption:
      "Do território à rede de referência do SUS, segundo a notícia oficial de 2026 sobre a Sesai.",
  },
  {
    type: "texto",
    text: "A **Sesai**, criada em 2010, assumiu a coordenação da atenção primária indígena, antes com a **Funasa**. Hoje o cuidado se organiza em **34 DSEI**, delimitados por critérios territoriais, populacionais e socioculturais, e não pelas fronteiras de estados e municípios, atendendo **mais de 830 mil indígenas aldeados** (dados de 2026). No território trabalham as **Equipes Multidisciplinares de Saúde Indígena (EMSI)**, com os **Agentes Indígenas de Saúde (AIS)** e de **Saneamento (Aisan)**, que aproximam serviço e comunidade, inclusive pela língua.",
  },
  {
    type: "texto",
    text: "Quando é preciso consulta, exame ou tratamento fora do território, o paciente segue para a **rede de referência do SUS**, e as **Casas de Saúde Indígena (Casai)** dão acolhimento e apoio durante a permanência fora da aldeia. O controle social se faz nos **Conselhos Distritais de Saúde Indígena (Condisi)**.",
  },
  fontes(S.sesai, S.l19g),

  { type: "secao", title: "4. Os desafios" },
  {
    type: "esquema",
    spec: { kind: "ind-desafios" },
    caption:
      "Desafios que a lei e o Ministério apontam: logística, cultura, saneamento e informação.",
  },
  {
    type: "texto",
    text: "Em áreas de difícil acesso, levar profissionais, pacientes, medicamentos e equipamentos pode exigir viagens por **rios, estradas e avião**, e o **clima** interfere. A Sesai também faz **saneamento**: água segura previne doenças diarreicas, sobretudo onde há isolamento e eventos climáticos extremos.",
  },
  fontes(S.sesai, S.l19g, S.dRacaCor),

  { type: "secao", title: "5. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A saúde indígena fica fora do SUS, com a Funai.”** Errado: o subsistema é **componente do SUS** (art. 19-B) e é coordenado pela **Sesai**, no Ministério da Saúde.",
      "**“Os municípios financiam a saúde indígena.”** Errado: quem financia é a **União**; estados e municípios atuam de forma **complementar**.",
      "**“Os DSEI seguem os limites dos estados.”** Errado: são traçados por critérios **territoriais, populacionais e socioculturais**.",
      "**“O indígena só pode ser atendido dentro do território.”** Errado: o SUS é **retaguarda e referência** em todos os níveis, e a Casai apoia quem precisa sair.",
      "**“A atenção indígena deve substituir as práticas tradicionais pela medicina ocidental.”** Errado: a lei pede abordagem **diferenciada**, e o Ministério fala em **diálogo intercultural**.",
    ],
  },
  fontes(S.l19ab, S.l19ce, S.sesai, S.l19g, S.l19f),

  {
    type: "caderno",
    title: "Saúde indígena: para o caderno",
    lines: [
      "Lei 9.836/1999 → Lei 8.080, arts. 19-A a 19-H: SasiSUS, parte do SUS",
      "União financia (19-C); estados e municípios complementam (19-E)",
      "Descentralizado, hierarquizado, regionalizado; base nos DSEI (19-G)",
      "SUS = retaguarda e referência, sem discriminação (19-G, § 2º)",
      "Abordagem diferenciada e global: saneamento, nutrição, terra (19-F)",
      "Participação nos conselhos de saúde (19-H); Condisi no distrito",
      "Sesai (2010) substituiu a Funasa · 34 DSEI · 830 mil aldeados (2026)",
      "EMSI + AIS + Aisan no território; Casai fora da aldeia",
      "Lei 14.021/2020: raça/cor registrada; recursos em emergências",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual lei criou o Subsistema de Atenção à Saúde Indígena e onde ele está?",
        a: "A Lei 9.836/1999, que incluiu os arts. 19-A a 19-H na Lei 8.080.",
        sources: toSourceRefs([S.lei9836, S.l19ab]),
      },
      {
        q: "Quem financia o subsistema?",
        a: "A União, com recursos próprios; estados, municípios e outras instituições podem atuar de forma complementar.",
        sources: toSourceRefs([S.l19ce]),
      },
      {
        q: "Qual é a base de organização do subsistema?",
        a: "Os Distritos Sanitários Especiais Indígenas (DSEI).",
        sources: toSourceRefs([S.l19g]),
      },
      {
        q: "Quantos DSEI existem e como são delimitados?",
        a: "34, por critérios territoriais, populacionais e socioculturais, não pelos limites dos estados (dados de 2026).",
        sources: toSourceRefs([S.sesai]),
      },
      {
        q: "O que a lei exige da abordagem à saúde indígena?",
        a: "Que seja diferenciada e global, considerando cultura e realidade local, com assistência, saneamento, nutrição, habitação, meio ambiente, demarcação de terras, educação sanitária e integração institucional.",
        sources: toSourceRefs([S.l19f]),
      },
      {
        q: "Qual o papel do restante do SUS para os indígenas?",
        a: "Ser retaguarda e referência em todos os níveis de atenção, sem discriminação.",
        sources: toSourceRefs([S.l19g]),
      },
      {
        q: "O que são AIS, Aisan, EMSI e Casai?",
        a: "Agentes indígenas de saúde e de saneamento; equipes multidisciplinares de saúde indígena; casas que acolhem o indígena em tratamento fora da aldeia.",
        sources: toSourceRefs([S.sesai]),
      },
      {
        q: "Quando a Sesai foi criada e quem fazia o trabalho antes?",
        a: "Em 2010; antes, a Funasa geria os serviços.",
        sources: toSourceRefs([S.sesai]),
      },
      {
        q: "Como se faz o controle social na saúde indígena?",
        a: "Pela participação nos conselhos de saúde de todas as esferas e pelos Conselhos Distritais de Saúde Indígena (Condisi).",
        sources: toSourceRefs([S.l19h, S.sesai]),
      },
    ],
  },
];

export const susApsSaudeIndigena: Lesson = {
  areaId: "sus-aps",
  axisId: "saude-indigena",
  lead: "O Subsistema de Atenção à Saúde Indígena: financiado pela União, organizado em DSEI, com abordagem diferenciada e o SUS como retaguarda.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "Por que existem políticas diferenciadas",
    },
  ],
  sources: IND_SRC,
};
