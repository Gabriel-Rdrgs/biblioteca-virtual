import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 7): saúde planetária e meio ambiente. Três conceitos
 * (saúde ambiental, Uma Só Saúde e saúde planetária); o ambiente na
 * Constituição e na Lei 8.080; o clima como multiplicador de ameaças; a
 * vigilância em saúde ambiental e o AdaptaSUS; e o caminho de uma mudança
 * ambiental até o agravo atendido na UBS.
 *
 * Fontes lidas em 17/12/2026: CF (arts. 200 e 225) e Lei 8.080 no Planalto;
 * páginas de saúde ambiental e do AdaptaSUS do Ministério; fact sheets da OMS
 * sobre clima (2023) e Uma Só Saúde; artigos de Veiga (2020, CC BY-NC, só
 * citado), Moraes Filho e Tavares (2024) e Dias e colaboradoras (2009) na
 * SciELO, lidos por agente de leitura. Os slides da turma não tratam do tema:
 * o arquivo “Tema 7” repete o tema 5. O texto do AdaptaSUS não foi lido,
 * só a página do Ministério que o resume.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

const MS = "ms-pagina-saude-ambiental";

export const PL_SRC = {
  cf225: ref("constituicao-federal-1988", "Meio ambiente", "art. 225, caput"),
  cf200: ref("constituicao-federal-1988", "Atribuições do SUS", "art. 200, VIII"),
  l8080Art3: ref("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
  l8080Amb: ref(
    "lei-8080-1990",
    "Meio ambiente na lei do SUS",
    "arts. 6º, II e V; 7º, X; 13, II; 17, V; 18, VI",
  ),
  msSa: ref(MS, "Saúde ambiental e vigilâncias", "página “Saúde Ambiental”"),
  msAdapta: ref(MS, "AdaptaSUS", "página “Ações e Políticas”"),
  whoClima: ref("oms-clima-saude-2023", "Clima e saúde", "Key facts, Overview e Equity"),
  whoOne: ref("oms-uma-so-saude-2026", "Uma Só Saúde", "Key facts e Overview"),
  veigaConceito: ref(
    "veiga-2020-saude-sustentabilidade",
    "Origem e crítica do conceito",
    "seções “Principais iniciativas”, “Rápida ascensão” e “Definições e conceitos”",
  ),
  moraesAps: ref(
    "moraes-filho-2024-enfermagem-saude-planetaria",
    "Saúde planetária e atenção primária",
    "introdução e implicações",
  ),
  diasAps: ref(
    "dias-2009-saude-ambiental-aps",
    "Saúde ambiental na APS",
    "seções sobre ações no SUS e possibilidades",
  ),
} as const satisfies Record<string, Provenance>;

const S = PL_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A saúde das pessoas depende do **estado do planeta**: água, ar, solo, clima, animais e ecossistemas. Quando o ambiente muda, a mudança chega à **UBS** como diarreia, dengue, crise de calor ou ansiedade. A equipe pode agir em **cada elo** desse caminho, e quem sofre primeiro são os **mais vulneráveis**.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "A expressão da OMS",
    text: "A mudança do clima é um **multiplicador de ameaças**: afeta a saúde **direta** (calor, enchentes, tempestades) e **indiretamente** (água, alimento, vetores, renda, serviços de saúde).",
  },

  { type: "secao", title: "1. Linha do tempo" },
  {
    type: "esquema",
    spec: { kind: "pl-linha-tempo" },
    caption:
      "Marcos citados na Constituição, no artigo de Veiga (2020) e na página do Ministério sobre o AdaptaSUS.",
  },
  {
    type: "texto",
    text: "A Constituição de **1988** fez do meio ambiente ecologicamente equilibrado um **direito de todos** e um dever do poder público e da coletividade, também para as **futuras gerações** (art. 225). Em **2009**, Rockström e colaboradores propuseram as **fronteiras planetárias**. Em **2013**, Richard Horton, editor da revista The Lancet, falou em visão planetária da saúde; em **2015**, a **Comissão Rockefeller Foundation–Lancet** (Whitmee e colaboradores) publicou o relatório que é a referência do conceito. No SUS, um grupo de trabalho criado em **2024** (Portaria GM/MS 3.058) preparou o **AdaptaSUS**, lançado em **novembro de 2025**.",
  },
  fontes(S.cf225, S.veigaConceito, S.msAdapta),

  { type: "secao", title: "2. Três conceitos" },
  {
    type: "esquema",
    spec: { kind: "pl-conceitos" },
    caption:
      "Saúde ambiental (Ministério da Saúde), Uma Só Saúde (OMS) e saúde planetária (relatório de 2015, citado por Veiga e por Moraes Filho e Tavares).",
  },
  {
    type: "texto",
    text: "**Saúde ambiental**, para o Ministério, estuda e reduz os impactos de fatores ambientais, **naturais ou humanos**, sobre a saúde. **Uma Só Saúde** (One Health), para a OMS, é a abordagem que integra a saúde de **pessoas, animais, plantas e ecossistemas**; mais de **60%** das doenças infecciosas emergentes vêm de animais. **Saúde planetária** é a saúde da **civilização humana** e do estado dos **sistemas naturais** de que ela depende; o campo estuda como a degradação desses sistemas, causada pela atividade humana, volta como doença.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Um conceito em debate",
    text: "Veiga (2020) critica o termo: acha a definição de saúde planetária quase igual à de **desenvolvimento sustentável** e diz que “saúde global” seria nome mais adequado. Para a prova, saiba a definição e saiba que o conceito é **recente e discutido**.",
  },
  fontes(S.msSa, S.whoOne, S.veigaConceito, S.moraesAps),

  { type: "secao", title: "3. O que a lei já diz" },
  {
    type: "esquema",
    spec: { kind: "pl-lei" },
    caption: "O meio ambiente na Constituição e na Lei 8.080.",
  },
  {
    type: "texto",
    text: "A Constituição manda o SUS **colaborar na proteção do meio ambiente**, inclusive o do trabalho (art. 200, VIII). A Lei 8.080 põe o **meio ambiente e o saneamento** entre os determinantes da saúde (art. 3º); inclui no campo do SUS a participação no **saneamento básico** e a colaboração na **proteção do ambiente** (art. 6º, II e V); pede a integração executiva de saúde, meio ambiente e saneamento (art. 7º, X); cria comissões intersetoriais com saneamento e meio ambiente (art. 13, II); e dá aos estados (art. 17, V) e aos municípios (art. 18, VI) papel no controle e na fiscalização das **agressões ao ambiente** que afetam a saúde.",
  },
  fontes(S.cf225, S.cf200, S.l8080Art3, S.l8080Amb),

  { type: "secao", title: "4. Clima e saúde" },
  {
    type: "texto",
    text: "Segundo a OMS, **3,6 bilhões** de pessoas já vivem em áreas muito suscetíveis à mudança do clima, e se esperam cerca de **250 mil mortes a mais por ano** entre 2030 e 2050, só por desnutrição, malária, diarreia e estresse por calor. Os efeitos vêm de eventos extremos (ondas de calor, tempestades, enchentes, secas, incêndios), da desorganização dos sistemas alimentares, do aumento de zoonoses e de doenças transmitidas por água, alimento e vetores, e de problemas de **saúde mental**. O clima também desgasta os **determinantes sociais** e a capacidade dos serviços.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Equidade",
    text: "A OMS afirma que os mais atingidos são os que **menos contribuíram** para o problema e têm menos meios de se proteger: mulheres, crianças, minorias étnicas, comunidades pobres, migrantes, idosos e pessoas com doenças prévias. O AdaptaSUS tem a **equidade** como princípio central.",
  },
  fontes(S.whoClima, S.msAdapta),

  { type: "secao", title: "5. O SUS diante do ambiente" },
  {
    type: "esquema",
    spec: { kind: "pl-vsa" },
    caption: "As vigilâncias da saúde ambiental listadas pelo Ministério da Saúde e o AdaptaSUS.",
  },
  {
    type: "texto",
    text: "A **vigilância em saúde ambiental**, coordenada pelo Ministério, identifica e monitora mudanças nos fatores ambientais que afetam a saúde: a qualidade da **água** para consumo humano (Vigiagua), a **poluição do ar** (Vigiar), as populações expostas a **substâncias químicas** como agrotóxicos, amianto, mercúrio, benzeno e chumbo (Vigipeq), a **avaliação de risco** de populações expostas (ARSH), com o apoio dos **agentes de combate às endemias**.",
  },
  {
    type: "esquema",
    spec: { kind: "pl-adaptasus" },
    caption: "Eixos do AdaptaSUS segundo a página do Ministério da Saúde.",
  },
  {
    type: "texto",
    text: "O **AdaptaSUS**, plano setorial de adaptação à mudança do clima dentro do Plano Clima, quer reduzir os impactos do clima na saúde da população e nos **serviços de saúde** e orientar estados e municípios. Tem quatro eixos temáticos (vigilância, atenção, promoção e ciência, tecnologia, inovação e produção), cinco eixos transversais, **27 objetivos** e **93 metas** até **2035**.",
  },
  fontes(S.msSa, S.msAdapta),

  { type: "secao", title: "6. Na UBS: do ambiente ao agravo" },
  {
    type: "esquema",
    spec: { kind: "pl-caminho" },
    caption:
      "O caminho de uma mudança ambiental até o agravo, com base na OMS, e o lugar da atenção primária, com base em Dias e colaboradoras (2009).",
  },
  {
    type: "texto",
    text: "Dias e colaboradoras mostram que a **territorialização** ajuda a reconhecer situações de risco que vêm dos processos produtivos e do ambiente, e que os **ACS** e as equipes já fazem ações de saúde ambiental, embora a assistência costume ocupar o lugar da vigilância e da promoção. Moraes Filho e Tavares destacam a atenção primária como **porta de entrada**, próxima das comunidades e das particularidades de cada território, e o papel educativo dos profissionais na promoção da saúde ambiental e planetária.",
  },
  {
    type: "cartoes",
    items: [
      {
        title: "Onda de calor",
        blocks: [
          {
            type: "texto",
            text: "Identificar quem tem mais risco (idosos que moram sós, pessoas com doenças crônicas) e fazer busca ativa com o ACS.",
          },
        ],
      },
      {
        title: "Enchente",
        blocks: [
          {
            type: "texto",
            text: "Água contaminada e casas alagadas: atenção a diarreia e a doenças transmitidas pela água; acionar vigilância e outros setores.",
          },
        ],
      },
      {
        title: "Agrotóxico",
        blocks: [
          {
            type: "texto",
            text: "Perguntar a ocupação, mapear lavouras do território e notificar; a vigilância de populações expostas acompanha.",
          },
        ],
      },
    ],
  },
  fontes(S.whoClima, S.diasAps, S.moraesAps, S.msSa),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Meio ambiente não é assunto do SUS.”** Errado: a CF manda o SUS colaborar na proteção do ambiente (art. 200, VIII), e a Lei 8.080 o põe entre os determinantes (art. 3º).",
      "**“Uma Só Saúde trata só de doenças de animais.”** Errado: integra a saúde de pessoas, animais, plantas e ecossistemas.",
      "**“A mudança do clima afeta só por eventos extremos.”** Errado: age também de forma indireta, por água, alimento, vetores, renda e serviços.",
      "**“O clima atinge todos por igual.”** Errado: para a OMS, os mais vulneráveis e os que menos contribuíram sofrem primeiro e mais.",
      "**“Saúde planetária é um conceito antigo e consensual.”** Errado: é um campo recente, consolidado em 2015, e há quem o critique.",
    ],
  },
  fontes(S.cf200, S.l8080Art3, S.whoOne, S.whoClima, S.veigaConceito),

  {
    type: "caderno",
    title: "Saúde planetária: para o caderno",
    lines: [
      "CF 225: ambiente equilibrado, direito de todos, futuras gerações",
      "CF 200, VIII: SUS colabora na proteção do ambiente",
      "Lei 8.080: ambiente e saneamento são determinantes (art. 3º)",
      "Saúde ambiental · Uma Só Saúde · saúde planetária (2015)",
      "Clima = multiplicador de ameaças; efeito direto e indireto",
      "OMS: 3,6 bi em áreas suscetíveis; ~250 mil mortes a mais por ano",
      "VSA: Vigiagua · Vigiar · Vigipeq · ARSH · ACE",
      "AdaptaSUS (2025): equidade; 27 objetivos, 93 metas até 2035",
      "UBS: território, vigilância, ACS e ACE, educação, intersetorial",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "O que diz o art. 225 da Constituição?",
        a: "Que todos têm direito ao meio ambiente ecologicamente equilibrado, essencial à qualidade de vida, cabendo ao poder público e à coletividade defendê-lo para as presentes e futuras gerações.",
        sources: toSourceRefs([S.cf225]),
      },
      {
        q: "Como o Ministério da Saúde define saúde ambiental?",
        a: "Como a área da saúde pública que estuda e reduz os impactos de fatores ambientais, naturais ou resultantes da atividade humana, sobre a saúde.",
        sources: toSourceRefs([S.msSa]),
      },
      {
        q: "O que é Uma Só Saúde para a OMS?",
        a: "A abordagem integrada que busca equilibrar e otimizar a saúde de pessoas, animais, plantas e ecossistemas.",
        sources: toSourceRefs([S.whoOne]),
      },
      {
        q: "O que é saúde planetária?",
        a: "A saúde da civilização humana e do estado dos sistemas naturais de que ela depende; o conceito se consolidou com o relatório da Comissão Rockefeller Foundation–Lancet, de 2015.",
        sources: toSourceRefs([S.veigaConceito, S.moraesAps]),
      },
      {
        q: "Por que a OMS chama a mudança do clima de multiplicador de ameaças?",
        a: "Porque afeta o ambiente, os sistemas sociais e econômicos e os serviços de saúde, de forma direta e indireta, podendo desfazer avanços de décadas.",
        sources: toSourceRefs([S.whoClima]),
      },
      {
        q: "Quais são as vigilâncias da saúde ambiental citadas pelo Ministério?",
        a: "Vigiagua (água para consumo), Vigiar (ar), Vigipeq (substâncias químicas) e ARSH (avaliação de risco), com os agentes de combate às endemias.",
        sources: toSourceRefs([S.msSa]),
      },
      {
        q: "O que é o AdaptaSUS?",
        a: "O plano setorial de adaptação à mudança do clima na saúde, lançado em novembro de 2025, com a equidade como princípio central, quatro eixos temáticos, cinco transversais, 27 objetivos e 93 metas até 2035.",
        sources: toSourceRefs([S.msAdapta]),
      },
      {
        q: "Como a territorialização ajuda na saúde ambiental?",
        a: "Ela facilita reconhecer situações de risco originadas nos processos produtivos e no ambiente do território, abrindo caminho para a vigilância.",
        sources: toSourceRefs([S.diasAps]),
      },
    ],
  },
];

export const susApsSaudePlanetaria: Lesson = {
  areaId: "sus-aps",
  axisId: "saude-planetaria",
  lead: "Saúde ambiental, Uma Só Saúde e saúde planetária; o ambiente na Constituição e na Lei 8.080; clima e saúde; vigilância ambiental, AdaptaSUS e o caminho do ambiente até a UBS.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "O ambiente entre os determinantes sociais da saúde",
    },
    {
      kind: "topico",
      slug: "sus-aps-promocao-da-saude",
      why: "Ambientes favoráveis e desenvolvimento sustentável na promoção",
    },
  ],
  sources: PL_SRC,
};
