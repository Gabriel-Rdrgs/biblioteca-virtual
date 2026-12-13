import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): saúde da população negra. A PNSIPN (Portaria
 * 992/2009), o Estatuto da Igualdade Racial (Lei 12.288/2010), o racismo
 * institucional como determinante, o quesito raça/cor (Portaria 344/2017) e
 * as condições de saúde que a política destaca.
 *
 * Fontes lidas em 12/12/2026: a publicação oficial da PNSIPN (3ª ed., 2017,
 * no gov.br), que reproduz as Portarias 992/2009 e 344/2017; a Lei 12.288 no
 * Planalto; a página de equidade do Ministério. Os dados de doenças são os da
 * publicação de 2017 e aparecem com essa data. Roteiro conferido com os
 * slides do tema 5.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const PN_SRC = {
  pnMarca: ref("ms-pnsipn-2017", "Marca da PNSIPN", "Anexo B: Portaria 992/2009, cap. I, item 2"),
  pnPrincipios: ref(
    "ms-pnsipn-2017",
    "Princípios gerais",
    "Anexo B: Portaria 992/2009, cap. I, item 1",
  ),
  pnDiretrizes: ref(
    "ms-pnsipn-2017",
    "Diretrizes e objetivos",
    "Anexo B: Portaria 992/2009, cap. II",
  ),
  pnAvancos: ref("ms-pnsipn-2017", "Avanços da política", "seção sobre os avanços desde 2009"),
  pnDoencas: ref(
    "ms-pnsipn-2017",
    "Doenças mais comuns na população negra",
    "seção sobre doenças genéticas ou hereditárias",
  ),
  pnRacismo: ref("ms-pnsipn-2017", "Racismo institucional", "nota sobre racismo institucional"),
  pnQuesito: ref("ms-pnsipn-2017", "Quesito raça/cor", "Portaria 344/2017, arts. 1º a 3º"),
  estatuto: ref("lei-12288-2010-estatuto-igualdade-racial", "Direito à saúde", "arts. 6º a 8º"),
  msVulneraveis: ref(
    "ms-pagina-equidade",
    "Saúde integral da população negra",
    "página “Populações em situação de vulnerabilidade”",
  ),
  bussIniq: ref(
    "buss-2007-determinantes-sociais",
    "Iniquidades em saúde",
    "seção sobre iniquidades",
  ),
} as const satisfies Record<string, Provenance>;

const S = PN_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A Política Nacional de Saúde Integral da População Negra (PNSIPN), de 2009, parte de um reconhecimento: o **racismo**, inclusive o **institucional**, é **determinante social** das condições de saúde. Ela não cria um sistema à parte; orienta o SUS a reduzir desigualdades étnico-raciais, combater a discriminação nos serviços e produzir dados que mostrem essas desigualdades.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "A marca da PNSIPN",
    text: "Reconhecimento do **racismo**, das **desigualdades étnico-raciais** e do **racismo institucional** como **determinantes sociais** das condições de saúde, com vistas à promoção da **equidade**.",
  },
  {
    type: "esquema",
    spec: { kind: "pn-linha-tempo" },
    caption:
      "Os marcos da saúde da população negra no SUS citados na publicação oficial da PNSIPN e no Estatuto da Igualdade Racial.",
  },

  { type: "secao", title: "1. A política e suas bases" },
  {
    type: "texto",
    text: "A **Portaria GM/MS 992, de 13 de maio de 2009**, instituiu a PNSIPN. Ela se apoia na Constituição (cidadania, dignidade, repúdio ao racismo, igualdade), reafirma os princípios do SUS e afirma que a igualdade deve desdobrar-se em **equidade**: priorizar ações em razão das situações de risco e das condições de vida de certos grupos. Tem como princípio organizativo a **transversalidade**, isto é, atravessar as demais políticas de saúde.",
  },
  {
    type: "texto",
    text: "Um ano depois, o **Estatuto da Igualdade Racial (Lei 12.288/2010)** deu força de lei a essa política: o direito à saúde da população negra será garantido por políticas universais, sociais e econômicas (art. 6º), e o conjunto dessas ações **constitui a PNSIPN** (art. 7º). O parágrafo único do art. 8º prevê incentivos específicos para os moradores de **comunidades quilombolas**.",
  },
  fontes(S.pnPrincipios, S.estatuto),

  { type: "secao", title: "2. Objetivo e diretrizes" },
  {
    type: "esquema",
    spec: { kind: "pn-marca-objetivo" },
    caption:
      "Marca, objetivo geral e algumas diretrizes e objetivos específicos da PNSIPN, em palavras próprias.",
  },
  {
    type: "lista",
    items: [
      "**Objetivo geral:** promover a saúde integral da população negra, priorizando a redução das desigualdades étnico-raciais e o combate ao racismo e à discriminação nas instituições e nos serviços do SUS.",
      "**Diretrizes:** incluir racismo e saúde da população negra na formação dos trabalhadores e no controle social; fortalecer o movimento social negro nas instâncias de participação; produzir conhecimento; reconhecer saberes e práticas populares, inclusive das religiões de matriz africana; monitorar as ações; comunicar para desconstruir estigmas.",
      "**Alguns objetivos específicos:** ampliar o acesso nas **periferias urbanas** e no **campo e na floresta**, em especial **quilombolas**; incluir o quesito cor em todos os instrumentos de coleta; qualificar os dados desagregados por raça, cor, etnia e gênero.",
    ],
  },
  fontes(S.pnDiretrizes, S.pnMarca),

  { type: "secao", title: "3. Racismo institucional" },
  {
    type: "texto",
    text: "A publicação oficial define **racismo institucional** como o racismo que ocorre **dentro das instituições** (órgãos públicos, empresas, universidades) por meio de discriminação, estereótipos, omissão, desrespeito, desconfiança e desvalorização. Não depende de alguém se declarar racista: está nas rotinas e nos resultados.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na prática clínica",
    text: "O racismo institucional pode aparecer quando a **mesma** queixa recebe respostas diferentes conforme a cor da pessoa (tempo de espera, exame pedido, analgesia oferecida). Por isso a PNSIPN pede **monitorar** os dados por raça/cor e incluir o tema na **formação** dos profissionais.",
  },
  fontes(S.pnRacismo, S.pnDiretrizes, S.bussIniq),

  { type: "secao", title: "4. O quesito raça/cor" },
  {
    type: "esquema",
    spec: { kind: "pn-quesito-raca-cor" },
    caption: "As cinco categorias do IBGE e quem declara, pela Portaria 344/2017.",
  },
  {
    type: "texto",
    text: "A **Portaria 344, de 1º de fevereiro de 2017**, tornou **obrigatórios** a coleta do quesito cor e o preenchimento do campo raça/cor pelos profissionais, respeitando a **autodeclaração** do usuário, nas categorias do IBGE: branca, preta, amarela, parda ou indígena. Se a pessoa não pode declarar (recém-nascido, óbito, impossibilidade), declaram a família ou o responsável; se não houver ninguém, o profissional preenche.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Quem decide a cor é a pessoa",
    text: "O profissional **não** classifica pela aparência quando a pessoa pode responder: **pergunta**. Preencher por conta própria fere a regra da autodeclaração e piora a qualidade dos dados que a política usa para enxergar a desigualdade.",
  },
  fontes(S.pnQuesito, S.msVulneraveis),

  { type: "secao", title: "5. Condições de saúde em destaque" },
  {
    type: "esquema",
    spec: { kind: "pn-condicoes" },
    caption: "Condições que a publicação de 2017 da PNSIPN destaca, com os números dela.",
  },
  {
    type: "lista",
    items: [
      "**Anemia falciforme:** doença hereditária; o gene aparece em 2% a 6% da população brasileira em geral e em 6% a 10% da população negra (dados da publicação de 2017).",
      "**Diabetes tipo 2:** mais frequente em homens negros (9% a mais que em brancos) e em mulheres negras (cerca de 50% a mais).",
      "**Hipertensão arterial:** tende a ser mais complicada em pessoas negras de ambos os sexos.",
      "**Deficiência de G6PD:** distúrbio genético ligado ao X, que causa anemia hemolítica.",
    ],
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Genética não é a única explicação",
    text: "Algumas condições têm componente hereditário; outras refletem **condições de vida** e acesso desigual. A marca da política é justamente reconhecer o racismo como determinante social, ao lado da genética.",
  },
  fontes(S.pnDoencas, S.pnMarca),

  { type: "secao", title: "6. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A PNSIPN cria um serviço de saúde só para negros.”** Errado: é uma política **transversal dentro do SUS** universal.",
      "**“O profissional deve classificar a cor pela aparência do paciente.”** Errado: vale a **autodeclaração**; só sem responsável o profissional preenche.",
      "**“Racismo institucional exige um ato intencional de discriminação.”** Errado: está nas **práticas e rotinas** das instituições, inclusive por omissão.",
      "**“A PNSIPN foi criada pelo Estatuto da Igualdade Racial.”** Errado: a política é de **2009 (Portaria 992)**; o Estatuto (2010) a incorporou em lei.",
      "**“O quesito raça/cor é opcional nos sistemas do SUS.”** Errado: desde a **Portaria 344/2017** é **obrigatório**.",
    ],
  },
  fontes(S.pnPrincipios, S.pnQuesito, S.pnRacismo, S.estatuto),

  {
    type: "caderno",
    title: "Saúde da população negra: para o caderno",
    lines: [
      "PNSIPN: Portaria 992, de 13/05/2009 · transversal no SUS",
      "Marca: racismo, desigualdades étnico-raciais e racismo institucional",
      "  como determinantes sociais → equidade",
      "Objetivo: saúde integral; reduzir desigualdades; combater racismo no SUS",
      "Estatuto da Igualdade Racial (Lei 12.288/2010), arts. 6º a 8º;",
      "  quilombolas com incentivos específicos (art. 8º, parágrafo único)",
      "Portaria 344/2017: raça/cor obrigatória, autodeclaração, 5 categorias IBGE",
      "  sem condição de declarar: família; sem responsável: profissional",
      "Destaques: anemia falciforme, diabetes 2, hipertensão, G6PD",
      "Antecedentes: Comitê Técnico (2004), doença falciforme (2005)",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual norma instituiu a PNSIPN e quando?",
        a: "A Portaria GM/MS 992, de 13 de maio de 2009.",
        sources: toSourceRefs([S.pnPrincipios]),
      },
      {
        q: "Qual é a marca da PNSIPN?",
        a: "O reconhecimento do racismo, das desigualdades étnico-raciais e do racismo institucional como determinantes sociais das condições de saúde, com vistas à equidade.",
        sources: toSourceRefs([S.pnMarca]),
      },
      {
        q: "Qual é o objetivo geral da PNSIPN?",
        a: "Promover a saúde integral da população negra, priorizando a redução das desigualdades étnico-raciais e o combate ao racismo e à discriminação nas instituições e serviços do SUS.",
        sources: toSourceRefs([S.pnDiretrizes]),
      },
      {
        q: "O que o Estatuto da Igualdade Racial diz sobre saúde?",
        a: "Garante o direito à saúde da população negra por políticas universais, sociais e econômicas; diz que o conjunto dessas ações constitui a PNSIPN; prevê incentivos para quilombolas.",
        sources: toSourceRefs([S.estatuto]),
      },
      {
        q: "O que é racismo institucional?",
        a: "O racismo que ocorre dentro das instituições, por discriminação, estereótipos, omissão, desrespeito, desconfiança e desvalorização.",
        sources: toSourceRefs([S.pnRacismo]),
      },
      {
        q: "Como deve ser preenchido o campo raça/cor?",
        a: "Por autodeclaração do usuário, nas categorias do IBGE; se ele não puder, a família ou o responsável declara; sem responsável, o profissional preenche.",
        sources: toSourceRefs([S.pnQuesito]),
      },
      {
        q: "Quais são as cinco categorias de raça/cor do IBGE usadas no SUS?",
        a: "Branca, preta, amarela, parda e indígena.",
        sources: toSourceRefs([S.pnQuesito]),
      },
      {
        q: "Cite três condições de saúde que a publicação da PNSIPN destaca.",
        a: "Anemia falciforme, diabetes tipo 2, hipertensão arterial e deficiência de G6PD.",
        sources: toSourceRefs([S.pnDoencas]),
      },
      {
        q: "O que é transversalidade na PNSIPN?",
        a: "Princípio organizativo pelo qual a política atravessa e reforça as demais políticas de saúde, em vez de funcionar isolada.",
        sources: toSourceRefs([S.pnPrincipios]),
      },
    ],
  },
];

export const susApsSaudePopulacaoNegra: Lesson = {
  areaId: "sus-aps",
  axisId: "saude-populacao-negra",
  lead: "A PNSIPN e o Estatuto da Igualdade Racial: racismo como determinante social, quesito raça/cor e as condições de saúde que a política destaca.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "Determinantes sociais e iniquidade",
    },
  ],
  sources: PN_SRC,
};
