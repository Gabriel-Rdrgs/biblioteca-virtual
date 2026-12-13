import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): desigualdades e determinantes sociais da saúde.
 * Determinantes sociais (definição da CNDSS e modelo de Dahlgren e
 * Whitehead), desigualdade × iniquidade, equidade como princípio que justifica
 * políticas para populações específicas, e a população em situação de rua.
 *
 * Fontes lidas em 12/12/2026: Buss e Pellegrini Filho (2007, Physis); Lei
 * 8.080 (art. 3º); Decreto 7.053/2009; páginas de equidade do Ministério da
 * Saúde; Decreto 7.508 (art. 13, I). Roteiro conferido com os slides do tema 5
 * da disciplina.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const DSS_SRC = {
  bussDss: ref("buss-2007-determinantes-sociais", "Conceito de DSS e a CNDSS", "seção inicial"),
  bussIniq: ref(
    "buss-2007-determinantes-sociais",
    "Iniquidades em saúde",
    "seção sobre iniquidades (Whitehead)",
  ),
  bussModelo: ref(
    "buss-2007-determinantes-sociais",
    "Modelo de Dahlgren e Whitehead",
    "seção sobre modelos de determinação",
  ),
  bussNiveis: ref(
    "buss-2007-determinantes-sociais",
    "Níveis de intervenção",
    "seção sobre intervenções",
  ),
  l8080Art3: ref("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
  cf196: ref("constituicao-federal-1988", "Direito à saúde", "art. 196"),
  d7508: ref("decreto-7508-2011", "Equidade no acesso", "art. 13, I"),
  msEquidade: ref("ms-pagina-equidade", "O que é equidade", "página “O que é Equidade”"),
  msVulneraveis: ref(
    "ms-pagina-equidade",
    "Populações em situação de vulnerabilidade",
    "página “Populações em situação de vulnerabilidade e desigualdade social”",
  ),
  dRua: ref("decreto-7053-2009-populacao-rua", "Princípios e objetivos", "arts. 1º, 5º e 7º"),
  msEsf: ref("ms-pagina-esf", "Tipos de equipe", "seção “Info”"),
} as const satisfies Record<string, Provenance>;

const S = DSS_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "As pessoas não adoecem só por causa do corpo ou do comportamento: renda, escolaridade, trabalho, moradia, raça, gênero e território também **determinam** a saúde. Quando essas diferenças são **evitáveis e injustas**, chamam-se **iniquidades**. O SUS responde com o princípio da **equidade**: dar mais a quem precisa mais, por meio de políticas para populações específicas.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Duas definições para a prova",
    text: "**Determinantes sociais da saúde (CNDSS):** fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam os problemas de saúde e seus fatores de risco. **Iniquidade (Whitehead):** desigualdade sistemática e relevante que é também **evitável, injusta e desnecessária**.",
  },

  { type: "secao", title: "1. Determinantes sociais da saúde" },
  {
    type: "texto",
    text: "No Brasil, a **Comissão Nacional sobre os Determinantes Sociais da Saúde (CNDSS)** foi criada por decreto presidencial em **13 de março de 2006**, com mandato de dois anos. Para ela, os determinantes sociais são os fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam a ocorrência de problemas de saúde e seus fatores de risco. A Organização Mundial da Saúde resume: são as condições sociais em que as pessoas **vivem e trabalham**.",
  },
  {
    type: "texto",
    text: "A Lei 8.080 já dizia isso em 1990: os níveis de saúde **expressam a organização social e econômica** do país, e alimentação, moradia, saneamento, meio ambiente, trabalho, renda, educação, atividade física, transporte, lazer e acesso a bens e serviços essenciais são determinantes e condicionantes da saúde (art. 3º).",
  },
  fontes(S.bussDss, S.l8080Art3),

  { type: "secao", title: "2. O modelo de Dahlgren e Whitehead" },
  {
    type: "esquema",
    spec: { kind: "dss-dahlgren" },
    caption:
      "As camadas do modelo, do indivíduo aos macrodeterminantes, como Buss e Pellegrini Filho (2007) o descrevem. O desenho em faixas é do Atlas.",
  },
  {
    type: "lista",
    items: [
      "**No centro, o indivíduo:** idade, sexo e fatores genéticos.",
      "**Estilo de vida:** os comportamentos individuais, como fumo, alimentação e atividade física.",
      "**Redes sociais e comunitárias:** o apoio que a pessoa tem da família, dos vizinhos e da comunidade.",
      "**Condições de vida e de trabalho:** alimentos, ambientes e serviços essenciais.",
      "**Macrodeterminantes:** condições econômicas, culturais e ambientais da sociedade.",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Comportamento não explica tudo",
    text: "Buss e Pellegrini Filho lembram que as diferenças de mortalidade entre classes sociais persistem mesmo depois de controlar fumo, dieta e sedentarismo. Por isso as intervenções precisam ir além do indivíduo, nos níveis **micro, intermediário e macro**.",
  },
  fontes(S.bussModelo, S.bussNiveis),

  { type: "secao", title: "3. Desigualdade, iniquidade e equidade" },
  {
    type: "esquema",
    spec: { kind: "dss-desigualdade-iniquidade" },
    caption:
      "Desigualdade é diferença; iniquidade é a diferença evitável e injusta. Os exemplos são do Atlas, para fixar a distinção.",
  },
  {
    type: "texto",
    text: "Nem toda diferença de saúde é injusta: idosos têm mais doenças crônicas que jovens por causa da idade. A **iniquidade** é a desigualdade que poderia ser evitada e decorre de condições sociais injustas, como pobreza, racismo e exclusão. A resposta do SUS é a **equidade**, que o Ministério da Saúde liga ao respeito às necessidades, diversidades e especificidades de cada pessoa e grupo, reconhecendo os determinantes sociais.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Lembrete do tema 2",
    text: "A equidade **não** está escrita no art. 7º da Lei 8.080 (que fala em igualdade); aparece no Decreto 7.508 (art. 13, I) e nas políticas de promoção da equidade do Ministério da Saúde.",
  },
  fontes(S.bussIniq, S.msEquidade, S.d7508, S.cf196),

  { type: "secao", title: "4. Políticas para populações específicas" },
  {
    type: "esquema",
    spec: { kind: "dss-politicas-equidade" },
    caption:
      "As principais políticas de promoção da equidade estudadas no tema 5, com a norma de cada uma. Cada população tem aula própria.",
  },
  {
    type: "texto",
    text: "As políticas de equidade não criam um SUS separado: são **estratégias dentro do SUS universal** para reduzir barreiras que atingem certos grupos. Para a população negra, por exemplo, o Ministério destaca a importância de preencher corretamente o campo **raça/cor**, por autodeclaração, nos sistemas de informação, para que a desigualdade apareça nos dados.",
  },
  fontes(S.msVulneraveis, S.msEquidade),

  { type: "secao", title: "5. População em situação de rua" },
  {
    type: "esquema",
    spec: { kind: "dss-situacao-rua" },
    caption: "A definição do Decreto 7.053/2009, em palavras próprias, e a resposta do SUS.",
  },
  {
    type: "texto",
    text: "O Decreto 7.053/2009 instituiu a **Política Nacional para a População em Situação de Rua**. Define esse grupo como **heterogêneo**, com pobreza extrema, vínculos familiares interrompidos ou fragilizados e sem moradia convencional regular, que usa ruas e áreas degradadas como espaço de moradia e sustento, de forma temporária ou permanente. Entre seus princípios estão, além da **igualdade e equidade**, o **atendimento humanizado e universalizado**; entre os objetivos, garantir acesso **amplo, simplificado e seguro** aos serviços de saúde e de outras políticas.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na UBS",
    text: "Pedir comprovante de endereço ou documento como condição para atender quem vive na rua é uma barreira que a política manda remover. A atenção primária conta ainda com a equipe de **consultório na rua (eCR)**.",
  },
  fontes(S.dRua, S.msVulneraveis, S.msEsf),

  { type: "secao", title: "6. Na prática: escuta e território" },
  {
    type: "cartoes",
    items: [
      {
        title: "Escuta ativa",
        blocks: [
          {
            type: "texto",
            text: "A comunidade conhece o território melhor que a equipe. Ouvir antes de propor é a forma concreta de agir sobre os determinantes, e é a base do diagnóstico comunitário do PIC.",
          },
        ],
      },
      {
        title: "Dados por grupo",
        blocks: [
          {
            type: "texto",
            text: "Sem raça/cor, sexo, idade e território nos registros, a iniquidade fica invisível. Cadastro bem feito é instrumento de equidade.",
          },
        ],
      },
      {
        title: "Intersetorialidade",
        blocks: [
          {
            type: "texto",
            text: "Moradia, renda e educação estão fora da UBS. Agir sobre elas exige articulação com assistência social, escola e outros setores.",
          },
        ],
      },
    ],
  },
  fontes(S.bussNiveis, S.msVulneraveis, S.l8080Art3),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Toda desigualdade em saúde é uma iniquidade.”** Errado: iniquidade é a desigualdade **evitável, injusta e desnecessária**.",
      "**“Determinantes sociais são só os hábitos de vida.”** Errado: o estilo de vida é uma camada; há redes sociais, condições de vida e trabalho e macrodeterminantes.",
      "**“Equidade é tratar todos exatamente igual.”** Errado: isso é igualdade; equidade é tratar de forma diferente necessidades diferentes.",
      "**“Políticas para populações específicas ferem a universalidade.”** Errado: são estratégias **dentro** do SUS universal para remover barreiras.",
      "**“A CNDSS foi criada pela Lei 8.080.”** Errado: foi criada por **decreto presidencial em 2006**.",
    ],
  },
  fontes(S.bussIniq, S.bussModelo, S.msEquidade, S.bussDss),

  {
    type: "caderno",
    title: "Desigualdades e determinantes: para o caderno",
    lines: [
      "DSS (CNDSS): fatores sociais, econômicos, culturais, étnico-raciais,",
      "  psicológicos e comportamentais que influenciam saúde e riscos",
      "CNDSS: decreto presidencial, 13/03/2006, mandato de 2 anos",
      "Lei 8.080, art. 3º: saúde expressa a organização social e econômica",
      "Dahlgren e Whitehead: indivíduo → estilo de vida → redes →",
      "  condições de vida e trabalho → macrodeterminantes",
      "Desigualdade = diferença · Iniquidade = evitável, injusta, desnecessária",
      "Equidade = mais a quem precisa mais (não está no art. 7º da Lei 8.080)",
      "Rua (Decreto 7.053/2009): pobreza extrema, vínculos rompidos, sem moradia",
      "  princípios: igualdade, equidade, atendimento humanizado; eCR na APS",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Como a CNDSS define determinantes sociais da saúde?",
        a: "Fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam a ocorrência de problemas de saúde e seus fatores de risco na população.",
        sources: toSourceRefs([S.bussDss]),
      },
      {
        q: "Quando e como foi criada a CNDSS?",
        a: "Em 13 de março de 2006, por decreto presidencial, com mandato de dois anos.",
        sources: toSourceRefs([S.bussDss]),
      },
      {
        q: "Quais são as camadas do modelo de Dahlgren e Whitehead?",
        a: "Indivíduo (idade, sexo, genética), estilo de vida, redes sociais e comunitárias, condições de vida e trabalho e macrodeterminantes.",
        sources: toSourceRefs([S.bussModelo]),
      },
      {
        q: "Qual a diferença entre desigualdade e iniquidade em saúde?",
        a: "Desigualdade é diferença entre grupos; iniquidade é a desigualdade sistemática e relevante que é também evitável, injusta e desnecessária.",
        sources: toSourceRefs([S.bussIniq]),
      },
      {
        q: "Que artigo da Lei 8.080 trata dos determinantes da saúde?",
        a: "O art. 3º, que lista alimentação, moradia, saneamento, meio ambiente, trabalho, renda, educação, atividade física, transporte, lazer e acesso a bens e serviços.",
        sources: toSourceRefs([S.l8080Art3]),
      },
      {
        q: "Por que comportamentos individuais não explicam sozinhos as diferenças de saúde entre classes?",
        a: "Porque as diferenças de mortalidade persistem mesmo controlando fumo, dieta e sedentarismo, segundo Buss e Pellegrini Filho.",
        sources: toSourceRefs([S.bussNiveis]),
      },
      {
        q: "Como o Decreto 7.053/2009 define a população em situação de rua?",
        a: "Grupo heterogêneo com pobreza extrema, vínculos familiares interrompidos ou fragilizados e sem moradia convencional regular, que usa ruas e áreas degradadas para morar e se sustentar, de forma temporária ou permanente.",
        sources: toSourceRefs([S.dRua]),
      },
      {
        q: "Cite dois princípios da Política Nacional para a População em Situação de Rua.",
        a: "Além de igualdade e equidade: dignidade da pessoa humana, convivência familiar e comunitária, valorização da vida e da cidadania, atendimento humanizado e universalizado, respeito às diferenças.",
        sources: toSourceRefs([S.dRua]),
      },
      {
        q: "Como o Ministério da Saúde relaciona equidade e determinantes sociais?",
        a: "A equidade respeita necessidades, diversidades e especificidades e inclui o reconhecimento dos determinantes sociais, como habitação, trabalho, renda, educação e lazer.",
        sources: toSourceRefs([S.msEquidade]),
      },
    ],
  },
];

export const susApsDesigualdadesDeterminantes: Lesson = {
  areaId: "sus-aps",
  axisId: "desigualdades-determinantes",
  lead: "Determinantes sociais, desigualdade e iniquidade, e a equidade como resposta do SUS: o ponto de partida das políticas para populações específicas.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-principios-diretrizes-sus",
      why: "Igualdade e equidade nos princípios do SUS",
    },
  ],
  sources: DSS_SRC,
};
