import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 6): promoção da saúde. O conceito de Ottawa, as
 * condições para a saúde, a diferença entre prevenir e promover, as
 * estratégias e os campos de ação, e a Política Nacional de Promoção da Saúde
 * (2006, revisada em 2014) com princípios, eixos operacionais e temas.
 *
 * Fontes lidas em 13/12/2026: o caderno “Promoção da Saúde: aproximações ao
 * tema” (Ministério da Saúde, 2021, no gov.br; licença CC BY-NC-SA, por isso só
 * citado e parafraseado), a página da OMS sobre a Carta de Ottawa e, no
 * Planalto, a CF (art. 196) e a Lei 8.080 (art. 3º). O texto da Portaria
 * 2.446/2014 fica na BVS, que recusa este ambiente: princípios, eixos e temas
 * vêm do caderno do Ministério. Divergência a conferir: no mosaico dos temas
 * do caderno, o quadro de alimentação traz o rótulo “incentivo ao aleitamento
 * materno”, mas o conteúdo é de alimentação adequada e saudável.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

const CAD = "ms-promocao-saude-caderno-1-2021";

export const PS_SRC = {
  ottawa: ref(
    "oms-carta-ottawa-1986",
    "Carta de Ottawa",
    "definição, pré-requisitos e estratégias",
  ),
  cadConceito: ref(CAD, "Conceito e princípios", "cap. 1, abertura"),
  cadPrevencao: ref(CAD, "Promoção e prevenção", "seção 1.2, quadro 1"),
  cadAps: ref(CAD, "Promoção da saúde na APS", "seção 1.4"),
  cadPnps: ref(CAD, "A PNPS", "seção 2.1 (objetivo, revisão de 2014, temas e eixos)"),
  cadTerritorio: ref(CAD, "Conhecer o território", "seção 2.1.1 (Asis)"),
  cadRedes: ref(CAD, "Redes e intersetorialidade", "seção 2.1.2"),
  cadCampos: ref(CAD, "Campos de ação e estratégias", "seção 2.1.5"),
  cadLinha: ref(CAD, "Linha do tempo", "cap. 3"),
  cf196: ref("constituicao-federal-1988", "Direito à saúde", "art. 196"),
  l8080Art3: ref("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
} as const satisfies Record<string, Provenance>;

const S = PS_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "Promover saúde é **dar às pessoas e às comunidades meios de controlar o que determina a própria saúde**. Não é só mudar hábitos: é mexer nas **condições de vida** (renda, moradia, ambiente, paz), o que exige **vários setores**, não apenas o da saúde.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "A frase que cai",
    text: "Ottawa (1986): a saúde é um **recurso para a vida**, não o objetivo de viver. Por isso a promoção da saúde **não é responsabilidade exclusiva do setor saúde**.",
  },

  { type: "secao", title: "1. Linha do tempo" },
  {
    type: "esquema",
    spec: { kind: "ps-linha-tempo" },
    caption:
      "Conferências internacionais e marcos da política brasileira citados na linha do tempo do caderno do Ministério da Saúde (2021).",
  },
  {
    type: "texto",
    text: "A **1ª Conferência Internacional sobre Promoção da Saúde** reuniu-se em **Ottawa, em 21 de novembro de 1986**, e lançou a carta que dá nome ao movimento, apoiada na Declaração de Alma-Ata. Vieram depois Adelaide (1988), Sundsvall (1991, saúde e ambiente), Jacarta (1997), México (2000, equidade) e outras. No Brasil, a Constituição de 1988 pôs a **promoção** ao lado da proteção e da recuperação (art. 196); o Ministério lançou a **PNPS em 2006** e a **revisou em 2014**. Em 2016, Curitiba sediou a 22ª Conferência Mundial de Promoção da Saúde, e Xangai, a 9ª Conferência Global de Promoção da Saúde.",
  },
  fontes(S.ottawa, S.cadLinha, S.cf196),

  { type: "secao", title: "2. O que é promover saúde" },
  {
    type: "texto",
    text: "Para a OMS, promoção da saúde é o **processo de capacitar as pessoas** para aumentar o controle sobre a própria saúde e melhorá-la. O caderno do Ministério traduz a ideia como **capacitação da comunidade** para agir na melhoria da qualidade de vida, com **mais participação no controle desse processo**. A carta pede uma base segura de condições: sem elas, nenhum serviço resolve.",
  },
  {
    type: "esquema",
    spec: { kind: "ps-condicoes" },
    caption: "As condições e os recursos fundamentais para a saúde listados na Carta de Ottawa.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Na lei brasileira",
    text: "A Lei 8.080 diz que os níveis de saúde **expressam a organização social e econômica** do país e cita, entre os determinantes, alimentação, moradia, saneamento, meio ambiente, trabalho, renda, educação, atividade física, transporte, lazer e acesso a bens e serviços (art. 3º). É a mesma lógica de Ottawa.",
  },
  fontes(S.ottawa, S.cadConceito, S.l8080Art3),

  { type: "secao", title: "3. Promoção não é prevenção" },
  {
    type: "esquema",
    spec: { kind: "ps-prevencao-promocao" },
    caption:
      "Comparação em palavras próprias, com base no quadro 1 do caderno do Ministério da Saúde (2021).",
  },
  {
    type: "texto",
    text: "A **prevenção** parte da **história natural da doença**: quer evitar que ela surja ou se espalhe, olhando causas, transmissão e fatores de risco, e costuma agir por campanhas e recomendações a um sujeito que recebe a mensagem. A **promoção** parte dos **determinantes sociais**: quer transformar as condições que geram iniquidade, com ações em várias frentes e vários setores, e um sujeito que **participa** e divide a responsabilidade. O caderno insiste: não é disputa, as duas são necessárias e podem andar juntas.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Pegadinha clássica",
    text: "“Mexa-se!”, “Evite!”, “Prevenir é o melhor remédio” são expressões típicas da **prevenção**. “Participe”, “ambientes”, “cidades”, “equidade” e “qualidade de vida” são da **promoção**.",
  },
  fontes(S.cadPrevencao),

  { type: "secao", title: "4. Ottawa: como agir" },
  {
    type: "esquema",
    spec: { kind: "ps-ottawa" },
    caption:
      "As três estratégias (página da OMS) e os cinco campos de ação (caderno do Ministério da Saúde) da Carta de Ottawa.",
  },
  {
    type: "texto",
    text: "Três estratégias atravessam a carta: **advogar** pela saúde (tornar as condições políticas, econômicas e sociais favoráveis), **capacitar** (reduzir diferenças e dar a todos oportunidades de alcançar seu potencial de saúde) e **mediar** (articular governo, setores, sociedade, mídia e indústria, porque o setor saúde sozinho não garante as condições). Os **cinco campos de ação** são: políticas públicas saudáveis, ambientes favoráveis, reforço da ação comunitária, desenvolvimento de habilidades pessoais e reorientação dos serviços de saúde.",
  },
  fontes(S.ottawa, S.cadCampos),

  { type: "secao", title: "5. A política brasileira: PNPS" },
  {
    type: "texto",
    text: "A **Política Nacional de Promoção da Saúde** saiu em **2006**, com o objetivo geral de promover **equidade** e melhorar as condições e os modos de viver, ampliando a potencialidade da saúde e **reduzindo vulnerabilidades e riscos** que vêm dos determinantes sociais, econômicos, políticos, culturais e ambientais. Em **2014** foi revisada (**Portaria GM/MS 2.446, de 11 de novembro**), com valores, princípios, diretrizes, competências das três esferas e **eixos operacionais** ligados à atenção primária e à vigilância.",
  },
  {
    type: "esquema",
    spec: { kind: "ps-principios-eixos" },
    caption:
      "Os sete princípios da promoção da saúde e os nove eixos operacionais da PNPS, segundo o caderno do Ministério da Saúde.",
  },
  {
    type: "esquema",
    spec: { kind: "ps-temas" },
    caption:
      "Os oito temas prioritários da PNPS, agenda que estados e municípios podem ampliar conforme a realidade local.",
  },
  {
    type: "texto",
    text: "Os temas tratam da **formação e educação permanente**, do **desenvolvimento sustentável** e dos fatores de proteção contra as **doenças crônicas não transmissíveis, as violências e os acidentes de trânsito**, que juntos respondem por quase todas as mortes no país. O caderno lembra que **intersetorialidade não é soma**: é construir com os outros setores algo que pertence a todos, em relação horizontal.",
  },
  fontes(S.cadPnps, S.cadRedes),

  { type: "secao", title: "6. Na UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Conhecer o território",
        blocks: [
          {
            type: "texto",
            text: "A análise de situação de saúde (Asis) usa dados oficiais (demográficos, condições de vida, doenças e fatores de risco) para mostrar o perfil do território e orientar o serviço.",
          },
        ],
      },
      {
        title: "Pôr a promoção no cuidado",
        blocks: [
          {
            type: "texto",
            text: "Prever ações de promoção nos protocolos, na carteira de serviços, nas linhas de cuidado e na educação permanente da equipe, em vez de deixá-las como apêndice.",
          },
        ],
      },
      {
        title: "Fazer com outros setores",
        blocks: [
          {
            type: "texto",
            text: "Escola, assistência social, transporte e associações do bairro. Programas como o Saúde na Escola e o Academia da Saúde fazem parte da APS.",
          },
        ],
      },
    ],
  },
  fontes(S.cadTerritorio, S.cadAps),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Promoção da saúde é o mesmo que prevenção de doenças.”** Errado: a prevenção parte da história natural da doença; a promoção, dos determinantes sociais.",
      "**“Promover saúde é ensinar estilo de vida saudável.”** Errado: Ottawa vai além dos estilos de vida, até o bem-estar e as condições de vida.",
      "**“A promoção da saúde é tarefa do setor saúde.”** Errado: a carta diz que não é responsabilidade exclusiva dele; exige ação de vários setores.",
      "**“A PNPS é de 2014.”** Errado: foi lançada em **2006** e **revisada** em 2014 (Portaria 2.446).",
      "**“Intersetorialidade é somar o que cada setor já faz.”** Errado: é construir em conjunto, com objetivos comuns e relação horizontal.",
    ],
  },
  fontes(S.cadPrevencao, S.ottawa, S.cadPnps, S.cadRedes),

  {
    type: "caderno",
    title: "Promoção da saúde: para o caderno",
    lines: [
      "Ottawa, 21 nov 1986: capacitar pessoas a controlar a própria saúde",
      "Saúde = recurso para a vida; não é tarefa só do setor saúde",
      "Condições: paz, habitação, educação, alimentação, renda,",
      "  ecossistema, recursos sustentáveis, justiça social, equidade",
      "Estratégias: advogar · capacitar · mediar",
      "Campos: políticas saudáveis · ambientes · ação comunitária ·",
      "  habilidades pessoais · reorientar serviços",
      "Prevenção: história natural │ Promoção: determinantes sociais",
      "PNPS 2006 → revisada em 2014 (Portaria 2.446): 7 princípios,",
      "  9 eixos operacionais, 8 temas prioritários",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Como a Carta de Ottawa define promoção da saúde?",
        a: "Como o processo de capacitar as pessoas para aumentar o controle sobre a própria saúde e melhorá-la.",
        sources: toSourceRefs([S.ottawa, S.cadConceito]),
      },
      {
        q: "Quais são as condições fundamentais para a saúde segundo Ottawa?",
        a: "Paz, habitação, educação, alimentação, renda, ecossistema estável, recursos sustentáveis, justiça social e equidade.",
        sources: toSourceRefs([S.ottawa]),
      },
      {
        q: "Quais são as três estratégias da Carta de Ottawa?",
        a: "Advogar pela saúde, capacitar as pessoas e mediar entre os diferentes interesses e setores.",
        sources: toSourceRefs([S.ottawa, S.cadCampos]),
      },
      {
        q: "Quais são os cinco campos de ação da Carta de Ottawa?",
        a: "Políticas públicas saudáveis, ambientes favoráveis, reforço da ação comunitária, desenvolvimento de habilidades pessoais e reorientação dos serviços de saúde.",
        sources: toSourceRefs([S.cadCampos]),
      },
      {
        q: "Qual o marco conceitual da prevenção e qual o da promoção?",
        a: "A prevenção parte da história natural das doenças; a promoção, dos determinantes sociais da saúde.",
        sources: toSourceRefs([S.cadPrevencao]),
      },
      {
        q: "Quando a PNPS foi lançada e quando foi revisada?",
        a: "Lançada em 2006 e revisada em 2014, pela Portaria GM/MS nº 2.446, de 11 de novembro.",
        sources: toSourceRefs([S.cadPnps, S.cadLinha]),
      },
      {
        q: "Quais são os princípios da promoção da saúde citados pelo Ministério?",
        a: "Equidade, intersetorialidade, empoderamento, participação social, sustentabilidade, autonomia e integralidade.",
        sources: toSourceRefs([S.cadConceito, S.cadPnps]),
      },
      {
        q: "Cite três temas prioritários da PNPS.",
        a: "Por exemplo: alimentação adequada e saudável, práticas corporais e atividade física, enfrentamento do tabaco, álcool e outras drogas, mobilidade segura, cultura de paz e direitos humanos, desenvolvimento sustentável, formação e educação permanente.",
        sources: toSourceRefs([S.cadPnps]),
      },
      {
        q: "Por que intersetorialidade não é soma?",
        a: "Porque é construir com outros setores algo que pertence a todos, com objetivos comuns e relação horizontal, e não juntar ações que continuam separadas.",
        sources: toSourceRefs([S.cadRedes]),
      },
    ],
  },
];

export const susApsPromocaoDaSaude: Lesson = {
  areaId: "sus-aps",
  axisId: "promocao-da-saude",
  lead: "Da Carta de Ottawa à PNPS: o que é promover saúde, por que não é o mesmo que prevenir, as estratégias, os campos de ação, os princípios, os eixos e os temas.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-educacao-em-saude",
      why: "A educação em saúde e a educação permanente, tema da PNPS",
    },
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "Os determinantes sociais, ponto de partida da promoção",
    },
  ],
  sources: PS_SRC,
};
