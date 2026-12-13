import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 6): educação em saúde, nas três formas que a prova
 * cobra. Educação permanente (PNEPS, 2004, com novas diretrizes em 2007),
 * educação continuada (o modelo que a PNEPS critica) e educação popular
 * (PNEP-SUS, 2013).
 *
 * Fontes lidas em 13/12/2026: a publicação da PNEPS do Ministério da Saúde
 * (2009, com a Portaria 1.996/2007), a página da SGTES sobre a PNEPS, o texto
 * da PNEP-SUS apresentado à CIT em maio de 2013, o caderno de promoção da
 * saúde do Ministério (2021) e, no Planalto, a CF (art. 200, III) e a Lei
 * 8.080 (art. 14). As portarias 198/2004 e 2.761/2013 ficam na BVS, que recusa
 * este ambiente: números e datas vêm da página da SGTES e do caderno. Os
 * slides dizem que a PNEPS foi “republicada em 2017”, provavelmente na
 * consolidação das portarias daquele ano; não conferido.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const EDU_SRC = {
  cf200: ref("constituicao-federal-1988", "Formação de recursos humanos", "art. 200, III"),
  l8080Art14: ref("lei-8080-1990", "Comissões de integração ensino-serviço", "art. 14"),
  pagPneps: ref("ms-pagina-pneps", "Sobre a política", "página da SGTES"),
  pnepsConceito: ref(
    "ms-pneps-2009",
    "Conceito de educação permanente",
    "Anexo II da Portaria 1.996/2007, item 1",
  ),
  pnepsContraste: ref(
    "ms-pneps-2009",
    "Educação continuada e educação permanente",
    "texto de referência, seção 3.4 (mudanças nos enfoques educativos)",
  ),
  port1996: ref("ms-pneps-2009", "Portaria GM/MS nº 1.996/2007", "arts. 1º a 6º"),
  pnepPrincipios: ref("ms-pnep-sus-2013", "Princípios", "seção 3"),
  pnepEixos: ref("ms-pnep-sus-2013", "Eixos estratégicos e objetivos", "seções 4 e 5"),
  cadEps: ref(
    "ms-promocao-saude-caderno-1-2021",
    "Formação em promoção da saúde",
    "seção 2.1.5 e linha do tempo (2013)",
  ),
} as const satisfies Record<string, Provenance>;

const S = EDU_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "No SUS, educar tem três sentidos que a prova separa. **Permanente**: a equipe aprende **no trabalho**, a partir dos problemas reais, para mudar a prática. **Continuada**: cursos de **atualização**, no modelo escolar. **Popular**: **diálogo** entre o saber técnico e o saber da população, com participação.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Três políticas, três datas",
    text: "**PNEPS** (permanente): Portaria 198, de **2004**; novas diretrizes na Portaria 1.996, de **2007**. **PNEP-SUS** (popular): Portaria 2.761, de **2013**. Por trás de tudo, a Constituição: compete ao SUS **ordenar a formação** de recursos humanos (art. 200, III).",
  },

  { type: "secao", title: "1. Linha do tempo" },
  {
    type: "esquema",
    spec: { kind: "ed-pneps-linha" },
    caption: "Marcos da educação na saúde no SUS, da Constituição à educação popular.",
  },
  {
    type: "texto",
    text: "A Constituição deu ao SUS a tarefa de **ordenar a formação** dos trabalhadores da saúde (art. 200, III), e a Lei 8.080 mandou criar **comissões permanentes de integração** entre serviços e instituições de ensino (art. 14). Em **2003**, o Ministério criou a **Secretaria de Gestão do Trabalho e da Educação na Saúde (SGTES)**; em **2004**, instituiu a **Política Nacional de Educação Permanente em Saúde** (Portaria 198/GM, de 13 de fevereiro). Uma pesquisa com a USP sobre a implantação levou a **novas diretrizes** em **2007** (Portaria GM/MS 1.996, de 20 de agosto). Em **19 de novembro de 2013**, a Portaria 2.761 instituiu a **Política Nacional de Educação Popular em Saúde (PNEP-SUS)**.",
  },
  fontes(S.cf200, S.l8080Art14, S.pagPneps, S.cadEps),

  { type: "secao", title: "2. As três educações" },
  {
    type: "esquema",
    spec: { kind: "ed-tres-educacoes" },
    caption: "Educação permanente, continuada e popular em saúde, em palavras próprias.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "A lei usa a palavra antiga",
    text: "O parágrafo único do art. 14 da Lei 8.080 fala em formação e **educação continuada**. A expressão **educação permanente** como política nacional só chega em 2004. Se a questão perguntar o que diz a Lei 8.080, a palavra é “continuada”.",
  },
  fontes(S.l8080Art14, S.pnepsContraste, S.pnepPrincipios),

  { type: "secao", title: "3. Permanente × continuada" },
  {
    type: "texto",
    text: "Para a PNEPS, educação permanente é **aprendizagem no trabalho**: o aprender e o ensinar entram no **cotidiano** das organizações. Baseia-se na **aprendizagem significativa**, parte dos **problemas enfrentados na realidade**, considera o que as pessoas já sabem e **problematiza o processo de trabalho**. As necessidades de formação são guiadas pelas **necessidades de saúde** das pessoas, e o objetivo é **transformar as práticas** e a própria organização do trabalho.",
  },
  {
    type: "esquema",
    spec: { kind: "ed-continuada-permanente" },
    caption:
      "O contraste entre os dois paradigmas apresentado na publicação da PNEPS do Ministério da Saúde.",
  },
  {
    type: "texto",
    text: "A educação **continuada** prolonga o modelo escolar: atualiza conhecimentos com enfoque disciplinar, em cursos periódicos e sem sequência, separa o saber da prática e historicamente se dirigiu a cada categoria (sobretudo médicos). A **permanente** inverte a lógica: o ensino acontece no contexto real, a prática vira fonte de problemas, os trabalhadores são **atores reflexivos** e a **equipe** é a unidade que aprende. A proposta rompe com a compra de cursos pela oferta e parte da análise dos processos de trabalho.",
  },
  fontes(S.pnepsConceito, S.pnepsContraste),

  { type: "secao", title: "4. Quem conduz a PNEPS" },
  {
    type: "esquema",
    spec: { kind: "ed-pneps-regiao" },
    caption:
      "A condução regional da PNEPS na Portaria 1.996/2007. O colegiado regional da época corresponde hoje à Comissão Intergestores Regional.",
  },
  {
    type: "texto",
    text: "A Portaria 1.996/2007 adequou a política ao Pacto pela Saúde e levou sua condução para a **região de saúde**. O **colegiado de gestão regional** (gestores municipais da região e representantes do estado) constrói o **Plano de Ação Regional de Educação Permanente**, que a **CIB homologa**. As **Comissões Permanentes de Integração Ensino-Serviço (CIES)**, previstas no art. 14 da Lei 8.080, são instâncias intersetoriais e interinstitucionais que apoiam o colegiado. Nelas entram gestores da saúde e da educação, **trabalhadores do SUS**, **instituições de ensino** da saúde e **movimentos sociais** ligados ao controle social.",
  },
  fontes(S.port1996, S.l8080Art14),

  { type: "secao", title: "5. Educação popular: PNEP-SUS" },
  {
    type: "esquema",
    spec: { kind: "ed-pnep" },
    caption: "Os seis princípios e os quatro eixos estratégicos da PNEP-SUS.",
  },
  {
    type: "texto",
    text: "A PNEP-SUS reafirma **universalidade, equidade, integralidade e participação popular** e propõe uma prática político-pedagógica que valoriza os **saberes populares** e a ancestralidade. Seus princípios: **diálogo** (ninguém sabe tudo nem nada; relação horizontal, não bate-papo), **amorosidade** (o afeto e a escuta como parte do cuidado, sem infantilizar), **problematização** (ler criticamente a realidade e agir sobre ela), **construção compartilhada do conhecimento**, **emancipação** (superar opressões que adoecem) e **compromisso com o projeto democrático e popular**. O objetivo geral é implementar a educação popular no SUS, contribuindo com a participação, a gestão participativa, o controle social, o cuidado, a formação e as práticas educativas.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Contra a prática prescritiva",
    text: "O texto da política opõe o diálogo à **prática prescritiva**: em vez de só dizer o que a população deve fazer, parte da **escuta** e do que as pessoas já sabem. Palestra de mão única não é educação popular.",
  },
  fontes(S.pnepPrincipios, S.pnepEixos),

  { type: "secao", title: "6. Na UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Educação permanente",
        blocks: [
          {
            type: "texto",
            text: "A equipe discute um problema real do serviço (por exemplo, faltosos no pré-natal), analisa o próprio processo de trabalho e muda a rotina.",
          },
        ],
      },
      {
        title: "Educação continuada",
        blocks: [
          {
            type: "texto",
            text: "Um curso de atualização sobre um protocolo novo. É útil, mas sozinho não transforma o processo de trabalho.",
          },
        ],
      },
      {
        title: "Educação popular",
        blocks: [
          {
            type: "texto",
            text: "Uma roda de conversa com o grupo de gestantes ou com a associação do bairro, que parte do que as pessoas sabem e decidem juntas.",
          },
        ],
      },
    ],
  },
  fontes(S.pnepsConceito, S.pnepsContraste, S.pnepEixos),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Educação permanente é o mesmo que educação continuada.”** Errado: a continuada atualiza conhecimento em cursos; a permanente aprende no trabalho para transformá-lo.",
      "**“A PNEPS foi criada em 2007.”** Errado: foi instituída em **2004** (Portaria 198); em 2007, a Portaria 1.996 trouxe novas diretrizes.",
      "**“Educação permanente é só para médicos.”** Errado: foi a continuada que historicamente se centrou em cada categoria; a permanente trabalha com a **equipe**.",
      "**“Educação popular em saúde é dar palestra para a comunidade.”** Errado: é diálogo, escuta e construção compartilhada, contra a prática prescritiva.",
      "**“A CIES é formada só por gestores.”** Errado: inclui trabalhadores, instituições de ensino e movimentos sociais (Portaria 1.996, art. 5º).",
    ],
  },
  fontes(S.pnepsContraste, S.pagPneps, S.port1996, S.pnepPrincipios),

  {
    type: "caderno",
    title: "Educação em saúde: para o caderno",
    lines: [
      "CF 200, III: SUS ordena a formação de recursos humanos",
      "Lei 8.080, art. 14: comissões ensino-serviço (diz “continuada”)",
      "2003 SGTES · 2004 PNEPS (Port. 198) · 2007 Port. 1.996",
      "Permanente: aprender NO trabalho, problematizar, transformar",
      "Continuada: atualizar em cursos, modelo escolar, por categoria",
      "Região: colegiado faz o plano → CIB homologa; CIES apoia",
      "2013 PNEP-SUS (Port. 2.761): diálogo, amorosidade,",
      "  problematização, construção compartilhada, emancipação,",
      "  projeto democrático e popular",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Que dispositivo da Constituição fundamenta a política de educação na saúde?",
        a: "O art. 200, III: compete ao SUS ordenar a formação de recursos humanos na área de saúde.",
        sources: toSourceRefs([S.cf200]),
      },
      {
        q: "Quando e por qual portaria foi instituída a PNEPS?",
        a: "Em 2004, pela Portaria nº 198/GM, de 13 de fevereiro. A Portaria GM/MS nº 1.996/2007 trouxe novas diretrizes.",
        sources: toSourceRefs([S.pagPneps]),
      },
      {
        q: "Como a PNEPS define educação permanente?",
        a: "Como aprendizagem no trabalho, em que aprender e ensinar se incorporam ao cotidiano, a partir dos problemas reais e com o objetivo de transformar as práticas.",
        sources: toSourceRefs([S.pnepsConceito]),
      },
      {
        q: "Cite duas características da educação continuada segundo a publicação da PNEPS.",
        a: "Por exemplo: continua o modelo escolar centrado na atualização de conhecimentos; é descontínua, em cursos periódicos; separa o saber da prática; centra-se em cada categoria profissional.",
        sources: toSourceRefs([S.pnepsContraste]),
      },
      {
        q: "O que são as CIES?",
        a: "Comissões Permanentes de Integração Ensino-Serviço: instâncias intersetoriais e interinstitucionais que participam da formulação e condução da educação permanente e apoiam o colegiado regional.",
        sources: toSourceRefs([S.port1996]),
      },
      {
        q: "Quem homologa o plano regional de educação permanente?",
        a: "A Comissão Intergestores Bipartite (CIB), segundo a Portaria 1.996/2007.",
        sources: toSourceRefs([S.port1996]),
      },
      {
        q: "Quais são os princípios da PNEP-SUS?",
        a: "Diálogo, amorosidade, problematização, construção compartilhada do conhecimento, emancipação e compromisso com a construção do projeto democrático e popular.",
        sources: toSourceRefs([S.pnepPrincipios]),
      },
      {
        q: "Quais são os eixos estratégicos da PNEP-SUS?",
        a: "Participação, controle social e gestão participativa; formação, comunicação e produção de conhecimento; cuidado em saúde; intersetorialidade e diálogos multiculturais.",
        sources: toSourceRefs([S.pnepEixos]),
      },
      {
        q: "A que tipo de prática o diálogo da educação popular se opõe?",
        a: "À prática prescritiva, que só diz à população o que fazer sem partir da escuta e dos seus saberes.",
        sources: toSourceRefs([S.pnepPrincipios]),
      },
    ],
  },
];

export const susApsEducacaoEmSaude: Lesson = {
  areaId: "sus-aps",
  axisId: "educacao-em-saude",
  lead: "Educação permanente, continuada e popular: o que cada uma é, as políticas (PNEPS e PNEP-SUS), quem conduz a educação permanente na região e como isso aparece na UBS.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-promocao-da-saude",
      why: "A educação permanente como tema da promoção da saúde",
    },
    {
      kind: "topico",
      slug: "sus-aps-organizacao-gestao-controle-social",
      why: "CIB, CIR e controle social, que conduzem as políticas",
    },
  ],
  sources: EDU_SRC,
};
