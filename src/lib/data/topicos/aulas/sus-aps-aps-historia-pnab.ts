import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 3): a história da atenção primária no Brasil e a
 * Política Nacional de Atenção Básica, de Alma-Ata (1978) à PNAB de 2017 e às
 * regras atuais.
 *
 * Fontes: o texto das portarias (PNAB 2006, 2011 e 2017; Portarias de
 * Consolidação) está no Diário Oficial e na BVS, que recusam este ambiente.
 * Por isso a aula usa: a página da OMS sobre Alma-Ata; as páginas oficiais da
 * Secretaria de Atenção Primária do Ministério da Saúde; e três artigos
 * revisados por pares da SciELO, que comparam as versões da PNAB e reproduzem
 * seus dispositivos (Melo et al., 2018; Morosini et al., 2018; Filgueiras e
 * Silva, 2011). Tudo lido em 12/12/2026. As avaliações críticas dos artigos
 * aparecem atribuídas aos autores; a aula não toma partido.
 *
 * Roteiro conferido com os slides do tema 3 da disciplina.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const APS_SRC = {
  alma: ref(
    "oms-declaracao-alma-ata-1978",
    "Trechos da Declaração",
    "página da OMS: excertos da Declaração",
  ),
  filgPacs: ref("filgueiras-2011-acs", "PACS e PSF", "resumo e introdução"),
  filgLeis: ref("filgueiras-2011-acs", "Normas do ACS", "seções de método e de estratégia"),
  morPsf: ref(
    "morosini-2018-pnab-2017",
    "Do PSF à PNAB",
    "introdução (PSF, NOB 96, Pacto pela Vida)",
  ),
  morAcs: ref("morosini-2018-pnab-2017", "Cobertura e ACS nas PNAB", "seção sobre a cobertura"),
  meloAtributos: ref("melo-2018-mudancas-pnab", "Atributos da APS", "introdução"),
  meloHistoria: ref("melo-2018-mudancas-pnab", "APS no Brasil e as edições da PNAB", "introdução"),
  meloComparacao: ref(
    "melo-2018-mudancas-pnab",
    "PNAB 2011 × 2017",
    "resultados: princípios, organização, gestão e financiamento",
  ),
  msEsf: ref("ms-pagina-esf", "Estratégia Saúde da Família", "seções “Info” e “Objetivos”"),
  msEquipe: ref("ms-pagina-esf-equipe", "Equipe de Saúde da Família", "seção “Info”"),
  msLeg: ref("ms-pagina-esf-legislacao", "Legislação da ESF", "lista de portarias"),
  msCofin: ref(
    "ms-faq-cofinanciamento-aps",
    "Componentes do cofinanciamento",
    "primeiras perguntas",
  ),
} as const satisfies Record<string, Provenance>;

const S = APS_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A atenção primária é o **primeiro contato** da pessoa com o sistema, perto de onde ela vive, e o lugar que **acompanha** a pessoa ao longo do tempo e **coordena** o resto do cuidado. No Brasil, ela cresceu de programas focalizados (agentes comunitários em 1991, Saúde da Família em 1994) até virar **estratégia** e ganhar uma **política nacional**, a PNAB, editada em 2006, 2011 e 2017.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "AB ou APS?",
    text: "No Brasil, **atenção básica** e **atenção primária à saúde** são usadas como **equivalentes**; a PNAB de 2017 manteve a equivalência. O termo “atenção básica” surgiu como forma de marcar distância de uma APS **seletiva**, restrita a poucas ações para os mais pobres.",
  },
  {
    type: "esquema",
    spec: { kind: "aps-linha-tempo" },
    caption:
      "Da Declaração de Alma-Ata ao novo cofinanciamento federal. As datas vêm dos artigos e das páginas do Ministério citadas em cada seção.",
  },

  { type: "secao", title: "1. Alma-Ata (1978)" },
  {
    type: "texto",
    text: "Em setembro de 1978, a **Conferência Internacional sobre Cuidados Primários de Saúde**, convocada pela **OMS e pelo UNICEF** em Alma-Ata (então URSS), pôs a atenção primária no centro da meta de **“saúde para todos no ano 2000”**. A declaração descreve a atenção primária como cuidados **essenciais**, baseados em métodos práticos, cientificamente fundamentados e socialmente aceitáveis, **acessíveis a todos** na comunidade, com **participação** plena e a um custo que o país possa manter.",
  },
  {
    type: "esquema",
    spec: { kind: "aps-alma-ata" },
    caption:
      "O que a Declaração de Alma-Ata diz da atenção primária, em palavras próprias, a partir dos trechos publicados pela OMS.",
  },
  {
    type: "lista",
    items: [
      "**Primeiro nível de contato** das pessoas, da família e da comunidade com o sistema, levando o cuidado para perto de onde vivem e trabalham, como primeiro elemento de um cuidado contínuo.",
      "**Função central** do sistema de saúde e parte do desenvolvimento social e econômico da comunidade.",
      "Saúde como **direito humano fundamental**, que exige a ação de outros setores sociais e econômicos.",
      "A **desigualdade** de saúde entre países e dentro deles é inaceitável; as pessoas têm o **direito e o dever** de participar do planejamento do seu cuidado.",
    ],
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "E Astana?",
    text: "Em outubro de 2018, quarenta anos depois, uma nova declaração sobre atenção primária foi assinada em **Astana**, no Cazaquistão. Ela volta na aula de promoção da saúde (tema 6).",
  },
  fontes(S.alma),

  { type: "secao", title: "2. Dos agentes à Saúde da Família (1991 a 2006)" },
  {
    type: "lista",
    items: [
      "**1991 · PACS.** O Ministério da Saúde propõe o **Programa de Agentes Comunitários de Saúde**, como estratégia para implantar o SUS. As normas do programa vêm em 1997 (Portaria 1.886), e a **profissão de ACS** é criada em 2002 (Lei 10.507).",
      "**1994 · PSF.** O Ministério propõe o **Programa Saúde da Família**, para reorganizar o modelo de atenção, inicialmente voltado à população mais vulnerável, com equipe, base territorial e **responsabilidade sanitária**.",
      "**1996 · NOB 96.** O PSF passa a ser **estratégia** de reorientação da atenção primária, em substituição às formas tradicionais. A norma cria o **Piso da Atenção Básica (PAB)** fixo e variável e incentivos regulares e automáticos para os municípios com PACS e PSF.",
      "**1998.** Primeiro pacto de indicadores da atenção básica e o Sistema de Informação da Atenção Básica (SIAB).",
      "**2006.** A Saúde da Família entra entre as prioridades do **Pacto pela Vida**, e sai a **primeira PNAB**.",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Programa × estratégia",
    text: "“Programa” sugere algo vertical e temporário; “estratégia” é o jeito de reorganizar toda a atenção primária. É por isso que o PSF virou **ESF**. A cronologia exata do nome varia entre autores; o essencial é a mudança de papel, que a NOB 96 marca.",
  },
  fontes(S.filgPacs, S.filgLeis, S.morPsf, S.meloHistoria),

  { type: "secao", title: "3. O que é atenção básica na PNAB" },
  {
    type: "texto",
    text: "A PNAB descreve a atenção básica como um conjunto de ações **individuais, familiares e coletivas** de promoção, prevenção, proteção, diagnóstico, tratamento, reabilitação, redução de danos, cuidados paliativos e vigilância em saúde, feitas por **equipe multiprofissional** para uma população de **território definido**, sobre a qual a equipe assume **responsabilidade sanitária**. O Ministério usa a mesma descrição para a equipe de Saúde da Família e a chama de **principal porta de entrada** dos serviços de saúde.",
  },
  {
    type: "esquema",
    spec: { kind: "aps-atributos" },
    caption:
      "Os atributos clássicos da atenção primária, citados por Melo et al. (2018), e o papel que as PNAB dão a ela na rede de atenção.",
  },
  {
    type: "texto",
    text: "As PNAB de 2006 e 2011 queriam uma atenção primária **forte**: capaz de estender a cobertura, dar cuidado integral e fazer promoção da saúde, como **porta de entrada principal**, **eixo de coordenação do cuidado** e **ordenadora da rede de atenção**. A PNAB 2017 detalha mais as noções de **rede e região** e proíbe expressamente exclusões no acesso por idade, gênero, orientação sexual, raça e cor, entre outras condições.",
  },
  fontes(S.msEquipe, S.meloAtributos, S.morPsf, S.meloComparacao),

  { type: "secao", title: "4. As três PNAB" },
  {
    type: "esquema",
    spec: { kind: "aps-pnab-versoes" },
    caption:
      "O que marcou cada PNAB, a partir da comparação de Melo et al. (2018) e de Morosini et al. (2018).",
  },
  {
    type: "tabela",
    caption: "O que a prova costuma comparar",
    head: ["Ponto", "PNAB 2006 e 2011", "PNAB 2017"],
    rows: [
      [
        "Pessoas por equipe",
        "2011: até 4.000, média recomendada de 3.000",
        "2.000 a 3.500, ajustado à vulnerabilidade do território",
      ],
      [
        "ACS na eSF",
        "suficientes para 100% da população cadastrada; até 750 pessoas por ACS e até 12 ACS por equipe",
        "**mínimo de 1** por equipe; cobertura de 100% só em áreas de risco e vulnerabilidade (até 750 por ACS)",
      ],
      [
        "Carga horária médica",
        "2011 admitia médicos de 20 ou 30 horas na eSF",
        "todos os médicos da eSF com 40 horas",
      ],
      [
        "Modelos de equipe",
        "Saúde da Família como modelo prioritário e substitutivo",
        "Saúde da Família continua prioritária, mas abre financiamento para equipes de AB “tradicionais”",
      ],
      [
        "Novidades de gestão",
        "2011: PMAQ, Mais Médicos, Requalifica UBS, e-SUS AB, consultório na rua, equipes fluviais",
        "gerente de UBS; padrões “essencial” e “ampliado”; Nasf passa a Nasf-AB; integração ACS e ACE",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "A PNAB 2017 foi controversa",
    text: "Melo et al. (2018) veem a base conceitual preservada, mas **flexibilização** na organização das equipes; Morosini et al. (2018) falam em relativização da cobertura universal e segmentação do acesso. Para a prova: saiba **o que mudou** no texto (ACS, carga horária, tipos de equipe) e que houve **críticas**, sem precisar adotar uma posição.",
  },
  fontes(S.meloComparacao, S.morAcs, S.meloHistoria),

  { type: "secao", title: "5. O que vale hoje" },
  {
    type: "texto",
    text: "As normas da atenção primária estão reunidas em **portarias de consolidação**: a nº 2/2017 junta as políticas nacionais de saúde; a nº 6/2017, o financiamento; e a nº 1/2021, as normas da atenção primária. Em abril de 2024, a **Portaria GM/MS nº 3.493** alterou a nº 6 e criou uma **nova metodologia de cofinanciamento federal** da atenção primária, com efeitos a partir de maio de 2024: um componente **fixo**, um de **vínculo e acompanhamento territorial** e um de **qualidade**.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Dois números para a mesma equipe",
    text: "A PNAB 2017 **recomenda** de 2.000 a 3.500 pessoas por equipe. Para o **financiamento**, a Portaria 3.493/2024 fixou um **parâmetro** pelo porte do município, de 2.000 a 3.000 pessoas por eSF. Os dois convivem; a aula de Estratégia Saúde da Família detalha.",
  },
  fontes(S.msLeg, S.msCofin, S.meloComparacao),

  { type: "secao", title: "6. O que isso explica na visita à UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Território e mapa",
        blocks: [
          {
            type: "texto",
            text: "A equipe tem **população adscrita** e responsabilidade sanitária por ela: é por isso que a UBS trabalha com mapa do território e microáreas dos ACS.",
          },
        ],
      },
      {
        title: "Quantos ACS?",
        blocks: [
          {
            type: "texto",
            text: "Pergunte quantos ACS a equipe tem e se cobrem toda a área. A resposta mostra, na prática, a diferença entre a regra antiga (até 750 por ACS, 100% da população) e a de 2017 (mínimo de um).",
          },
        ],
      },
      {
        title: "Coordenação",
        blocks: [
          {
            type: "texto",
            text: "Siga um encaminhamento: quem marca a especialidade, quem recebe a contrarreferência. É o atributo de **coordenação** em funcionamento.",
          },
        ],
      },
    ],
  },
  fontes(S.msEquipe, S.morAcs, S.meloAtributos),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“O PSF veio antes do PACS.”** Errado: o **PACS é de 1991** e o **PSF, de 1994**.",
      "**“A primeira PNAB é de 1994.”** Errado: em 1994 veio o PSF; a primeira **PNAB é de 2006**, revista em 2011 e 2017.",
      "**“A PNAB 2017 manteve o mínimo de quatro ACS por equipe.”** Errado: passou a exigir **no mínimo um**, com cobertura de 100% só em áreas de risco e vulnerabilidade.",
      "**“Alma-Ata foi uma conferência brasileira que criou o SUS.”** Errado: foi uma conferência **internacional** da OMS e do UNICEF, em 1978, que pôs a atenção primária no centro da meta de saúde para todos.",
      "**“Atenção básica e atenção primária são níveis diferentes.”** Errado: no Brasil, os termos são **equivalentes**.",
    ],
  },
  fontes(S.filgPacs, S.morPsf, S.morAcs, S.alma, S.meloHistoria),

  {
    type: "caderno",
    title: "História da APS e PNAB: para o caderno",
    lines: [
      "AB = APS no Brasil (equivalentes; AB marca distância da APS seletiva)",
      "1978 Alma-Ata (OMS + UNICEF): APS essencial, acessível, participativa;",
      "  primeiro contato; saúde para todos no ano 2000",
      "1991 PACS · 1994 PSF · 1996 NOB 96: PSF vira estratégia; PAB fixo e variável",
      "1997 Portaria 1.886 (normas do PACS) · 2002 Lei 10.507 (profissão de ACS)",
      "2006 1ª PNAB (Pacto pela Vida) · 2008 Nasf · 2011 2ª PNAB · 2017 3ª PNAB",
      "Atributos: primeiro contato, integralidade, longitudinalidade, coordenação,",
      "  abordagem familiar e comunitária",
      "PNAB: porta de entrada principal, coordena o cuidado, ordena a RAS",
      "2017: 2.000–3.500 pessoas por equipe; ACS mínimo 1; médicos 40 h; gerente",
      "2006/2011: ACS até 750 pessoas e até 12 por equipe; 2011: até 4.000 pessoas",
      "Hoje: PRC 2 (políticas), PRC 6 (financiamento), PRC 1/2021 (APS)",
      "2024 Portaria 3.493: cofinanciamento fixo + vínculo + qualidade",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Quem convocou a Conferência de Alma-Ata e qual meta ela reforçou?",
        a: "A OMS e o UNICEF, em 1978; a meta de saúde para todos no ano 2000, com a atenção primária como chave.",
        sources: toSourceRefs([S.alma]),
      },
      {
        q: "Como a Declaração de Alma-Ata descreve a atenção primária?",
        a: "Cuidados essenciais, com métodos práticos, científicos e socialmente aceitáveis, acessíveis a todos, com participação da comunidade e custo sustentável; primeiro nível de contato com o sistema.",
        sources: toSourceRefs([S.alma]),
      },
      {
        q: "Em que anos foram propostos o PACS e o PSF?",
        a: "O PACS em 1991 e o PSF em 1994.",
        sources: toSourceRefs([S.filgPacs]),
      },
      {
        q: "O que a NOB 96 fez pela Saúde da Família?",
        a: "Tornou o PSF estratégia de reorientação da atenção primária, criou o PAB fixo e variável e deu incentivos regulares e automáticos aos municípios com PACS e PSF.",
        sources: toSourceRefs([S.morPsf]),
      },
      {
        q: "Quais são as três edições da PNAB?",
        a: "2006, 2011 e 2017.",
        sources: toSourceRefs([S.meloHistoria]),
      },
      {
        q: "Cite três atributos da atenção primária.",
        a: "Primeiro contato, abordagem integral, longitudinalidade, coordenação, abordagem familiar e comunitária.",
        sources: toSourceRefs([S.meloAtributos]),
      },
      {
        q: "O que a PNAB 2017 mudou no número de ACS por equipe?",
        a: "Passou a exigir no mínimo um ACS por equipe; a cobertura de 100% da população, com até 750 pessoas por ACS, ficou restrita a áreas de risco e vulnerabilidade.",
        sources: toSourceRefs([S.morAcs, S.meloComparacao]),
      },
      {
        q: "Quantas pessoas por equipe a PNAB 2017 recomenda, e quanto recomendava a de 2011?",
        a: "2017: de 2.000 a 3.500. 2011: até 4.000, com média recomendada de 3.000.",
        sources: toSourceRefs([S.meloComparacao]),
      },
      {
        q: "Quais são os componentes do cofinanciamento federal da APS desde 2024?",
        a: "Componente fixo, componente de vínculo e acompanhamento territorial e componente de qualidade (Portaria GM/MS 3.493/2024).",
        sources: toSourceRefs([S.msCofin]),
      },
      {
        q: "Por que no Brasil se usa “atenção básica”?",
        a: "É usada como equivalente de atenção primária à saúde, e surgiu para marcar distância de uma APS seletiva.",
        sources: toSourceRefs([S.meloHistoria]),
      },
    ],
  },
];

export const susApsApsHistoriaPnab: Lesson = {
  areaId: "sus-aps",
  axisId: "aps-historia-pnab",
  lead: "De Alma-Ata às três PNAB: como a atenção primária passou de programa a estratégia e o que mudou em 2006, 2011, 2017 e 2024.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-organizacao-gestao-controle-social",
      why: "A rede que a atenção primária ordena",
    },
  ],
  sources: APS_SRC,
};
