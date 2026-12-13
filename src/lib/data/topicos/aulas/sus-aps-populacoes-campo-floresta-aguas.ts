import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): populações do campo, da floresta e das águas e
 * povos e comunidades tradicionais. A PNSIPCFA (Portarias 2.866/2011 e
 * 2.311/2014), o conceito de territorialidade, as barreiras de acesso e as
 * respostas do SUS (equipes ribeirinhas e fluviais, odontologia móvel,
 * vigilância de agrotóxicos, saúde do trabalhador rural).
 *
 * Fontes lidas em 12/12/2026: página “Povos e Comunidades Tradicionais” do
 * Ministério da Saúde (que resume a PNSIPCFA e os Decretos 6.040/2007,
 * 8.750/2016 e 11.481/2023); páginas da ESF, de saúde bucal na APS e de saúde
 * do trabalhador. O texto das Portarias 2.866/2011 e 2.311/2014 fica na BVS,
 * que recusa este ambiente. Roteiro conferido com os slides do tema 5.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const CFA_SRC = {
  msPovos: ref("ms-pagina-povos-tradicionais", "Povos e comunidades tradicionais", "seção “Info”"),
  msCfa: ref(
    "ms-pagina-povos-tradicionais",
    "Populações do campo, da floresta e das águas",
    "seção “Populações do Campo, da Floresta e das Águas”",
  ),
  msEsf: ref("ms-pagina-esf", "Tipos de equipe da PNAB", "seção “Info”"),
  msTrab: ref(
    "ms-pagina-saude-trabalhador",
    "Renastt e painéis de vigilância",
    "página Renastt (painel VSPEA)",
  ),
  msTrabTodos: ref(
    "ms-pagina-saude-trabalhador",
    "Quem é trabalhador para o SUS",
    "página “Saúde do Trabalhador”",
  ),
  l8080Art3: ref("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
  pnObj: ref(
    "ms-pnsipn-2017",
    "Objetivos específicos da PNSIPN",
    "Anexo B: Portaria 992/2009, cap. II, item 3",
  ),
  sesai: ref(
    "ms-noticia-sesai-16-anos",
    "Logística em áreas de difícil acesso",
    "seção “Logística que garante o atendimento”",
  ),
} as const satisfies Record<string, Provenance>;

const S = CFA_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "Agricultores familiares, assentados, extrativistas, ribeirinhos, pescadores artesanais e muitos povos tradicionais têm em comum um **modo de vida ligado à natureza** e ao **território**. A PNSIPCFA, de 2011, existe porque **distância, transporte, sazonalidade, saneamento e riscos do trabalho** criam barreiras que um serviço pensado para a cidade não alcança.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Nome e normas",
    text: "**Política Nacional de Saúde Integral das Populações do Campo, da Floresta e das Águas (PNSIPCFA):** Portaria **2.866/2011** (campo e floresta), complementada pela Portaria **2.311/2014**, que incluiu as **águas**.",
  },
  {
    type: "esquema",
    spec: { kind: "cfa-linha-tempo" },
    caption:
      "As normas citadas pela página de Povos e Comunidades Tradicionais do Ministério da Saúde.",
  },

  { type: "secao", title: "1. Quem são" },
  {
    type: "esquema",
    spec: { kind: "cfa-quem-sao" },
    caption:
      "Quem a PNSIPCFA abrange e o que essas populações têm em comum, segundo o Ministério da Saúde.",
  },
  {
    type: "texto",
    text: "Para o Ministério, essas populações vivem em **todos os biomas**, no campo e também nas cidades, e não se reduzem ao lugar onde moram nem à atividade econômica: são agricultores, pescadores e pequenos extrativistas, mas também trabalhadores assalariados, profissionais de saúde, trabalhadores da construção, do transporte, do trabalho doméstico e do comércio. O que as define é a **territorialidade**: o sentimento de pertença e a identidade com um modo de vida ancestral e atual.",
  },
  fontes(S.msCfa),

  { type: "secao", title: "2. Povos e comunidades tradicionais" },
  {
    type: "texto",
    text: "O Decreto 6.040/2007 (Política Nacional de Desenvolvimento Sustentável dos Povos e Comunidades Tradicionais) descreve esses povos como grupos **culturalmente diferenciados**, que se reconhecem como tais, com organização social própria, e que usam **territórios e recursos naturais** como condição de sua reprodução cultural, social, religiosa, ancestral e econômica, com conhecimentos transmitidos pela tradição. O Decreto 8.750/2016, atualizado pelo 11.481/2023, lista os reconhecidos nacionalmente, entre eles **quilombolas, povos indígenas, ribeirinhos, pescadores artesanais, extrativistas, quebradeiras de coco babaçu, povos de terreiro, ciganos e caiçaras**.",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Políticas que se cruzam",
    text: "Segundo o Ministério, a PNSIPCFA atende a maioria dos povos tradicionais; a PNSIPN tem diretrizes para **quilombolas** e povos de **terreiro**; há política própria para o povo **cigano**. A PNSIPN também tem entre seus objetivos ampliar o acesso da população negra do **campo e da floresta**, em especial quilombola.",
  },
  fontes(S.msPovos, S.pnObj),

  { type: "secao", title: "3. Barreiras de acesso" },
  {
    type: "esquema",
    spec: { kind: "cfa-barreiras" },
    caption: "Barreiras de acesso discutidas no tema 5. As respostas estão na seção seguinte.",
  },
  {
    type: "texto",
    text: "Onde o serviço está longe, chegar pode depender de **barco**, de **estrada precária** ou até de transporte **aéreo**, e as condições do clima mudam o acesso; a notícia do Ministério sobre a saúde indígena descreve exatamente essa logística. Somam-se o **saneamento** precário (a Lei 8.080 lista saneamento e meio ambiente entre os determinantes da saúde) e os **riscos do trabalho rural**, como a exposição a **agrotóxicos**, que o Ministério acompanha com uma vigilância própria (VSPEA).",
  },
  fontes(S.sesai, S.l8080Art3, S.msTrab),

  { type: "secao", title: "4. Respostas do SUS" },
  {
    type: "esquema",
    spec: { kind: "cfa-respostas" },
    caption:
      "Equipes e serviços do SUS que chegam a essas populações, segundo as páginas do Ministério da Saúde.",
  },
  {
    type: "lista",
    items: [
      "**Equipes de Saúde da Família ribeirinhas e fluviais (eSFR)**, previstas na PNAB.",
      "**Unidades odontológicas móveis**, usadas pelas equipes de saúde bucal para chegar a populações **rurais, quilombolas, assentadas** e de áreas isoladas.",
      "**Vigilância de populações expostas a agrotóxicos (VSPEA)** e a rede de **saúde do trabalhador** (Cerest), que inclui o trabalhador **rural**, formal ou não.",
      "Uma **política própria** (PNSIPCFA), com uma proposta de **cuidado integral** a esse conjunto de populações.",
    ],
  },
  fontes(S.msEsf, S.msTrab, S.msTrabTodos, S.msCfa),

  { type: "secao", title: "5. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A PNSIPCFA nasceu em 2011 já com as águas no nome.”** Errado: em 2011 era do **campo e da floresta**; as **águas** entraram em **2014**.",
      "**“População do campo é só quem planta.”** Errado: inclui extrativistas, pescadores, ribeirinhos e quem tem esse modo de vida, inclusive em outras ocupações.",
      "**“Povos tradicionais são definidos pelo endereço.”** Errado: o que define é o **autorreconhecimento** e a relação com território e tradição.",
      "**“A população rural é atendida pela saúde do trabalhador só se tiver carteira assinada.”** Errado: a saúde do trabalhador do SUS vale para **qualquer vínculo**.",
      "**“Equipe fluvial é um serviço privado conveniado.”** Errado: é um **tipo de equipe da atenção primária** previsto na PNAB.",
    ],
  },
  fontes(S.msPovos, S.msCfa, S.msTrabTodos, S.msEsf),

  {
    type: "caderno",
    title: "Campo, floresta e águas: para o caderno",
    lines: [
      "PNSIPCFA: Portaria 2.866/2011 (campo e floresta) + 2.311/2014 (águas)",
      "Quem: agricultores familiares, assentados, extrativistas, ribeirinhos,",
      "  pescadores artesanais, povos e comunidades tradicionais",
      "Define: modo de vida ligado à natureza; territorialidade (pertença)",
      "Povos tradicionais: Decreto 6.040/2007; lista no 8.750/2016 (11.481/2023)",
      "Barreiras: distância, transporte, sazonalidade, saneamento, agrotóxicos",
      "Respostas: eSFR, unidades fluviais, odontologia móvel, VSPEA, Cerest",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual o nome completo da PNSIPCFA e por quais portarias ela foi criada e ampliada?",
        a: "Política Nacional de Saúde Integral das Populações do Campo, da Floresta e das Águas; Portaria 2.866/2011, complementada pela 2.311/2014, que incluiu as águas.",
        sources: toSourceRefs([S.msPovos]),
      },
      {
        q: "O que une as populações do campo, da floresta e das águas?",
        a: "O modo de vida ligado à natureza e a territorialidade, isto é, a pertença e a identidade com um modo de vida.",
        sources: toSourceRefs([S.msCfa]),
      },
      {
        q: "Essas populações vivem só na zona rural e só trabalham na terra?",
        a: "Não: vivem em todos os biomas, no campo e nas cidades, e podem ser assalariados, comerciantes, profissionais de saúde, entre outros.",
        sources: toSourceRefs([S.msCfa]),
      },
      {
        q: "Como o Decreto 6.040/2007 descreve os povos e comunidades tradicionais?",
        a: "Grupos culturalmente diferenciados, que se reconhecem como tais, com organização própria, que usam território e recursos naturais para sua reprodução cultural, social, religiosa, ancestral e econômica.",
        sources: toSourceRefs([S.msPovos]),
      },
      {
        q: "Cite quatro povos tradicionais reconhecidos nacionalmente.",
        a: "Quilombolas, povos indígenas, ribeirinhos, pescadores artesanais, extrativistas, quebradeiras de coco babaçu, povos de terreiro, ciganos, caiçaras.",
        sources: toSourceRefs([S.msPovos]),
      },
      {
        q: "Cite três barreiras de acesso à saúde dessas populações.",
        a: "Distância e transporte (barco, estrada precária), sazonalidade e clima, saneamento precário, riscos do trabalho como agrotóxicos.",
        sources: toSourceRefs([S.sesai, S.msTrab]),
      },
      {
        q: "Que equipe da APS atende populações ribeirinhas?",
        a: "A equipe de Saúde da Família ribeirinha e fluvial (eSFR).",
        sources: toSourceRefs([S.msEsf]),
      },
      {
        q: "O que é a VSPEA?",
        a: "A vigilância em saúde das populações expostas a agrotóxicos, acompanhada pelo Ministério da Saúde.",
        sources: toSourceRefs([S.msTrab]),
      },
    ],
  },
];

export const susApsPopulacoesCampoFlorestaAguas: Lesson = {
  areaId: "sus-aps",
  axisId: "populacoes-campo-floresta-aguas",
  lead: "Quem são as populações do campo, da floresta e das águas, que barreiras enfrentam e como o SUS chega até elas.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-saude-indigena",
      why: "Outro grupo com política própria e logística parecida",
    },
  ],
  sources: CFA_SRC,
};
