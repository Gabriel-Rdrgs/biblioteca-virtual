import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 3): a Estratégia Saúde da Família e as equipes da
 * atenção primária: eSF, eAP, eSB, eMulti e as equipes para populações
 * específicas; parâmetros de pessoas vinculadas e o cofinanciamento federal.
 *
 * Fontes: as páginas oficiais da Secretaria de Atenção Primária do
 * Ministério da Saúde (ESF, eSF, eAP, eMulti, perguntas frequentes do
 * cofinanciamento), lidas em 12/12/2026, que resumem as portarias vigentes
 * (PNAB 2017; Portaria GM/MS 635/2023; Portaria GM/MS 3.493/2024). O texto das
 * portarias fica no Diário Oficial e na BVS, que recusam este ambiente; por
 * isso a citação é a página do Ministério que reproduz cada regra. Os artigos
 * de Melo et al. e Morosini et al. (2018) dão o contexto das mudanças.
 *
 * Roteiro conferido com os slides do tema 3 da disciplina.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const ESF_SRC = {
  msEsf: ref("ms-pagina-esf", "Estratégia Saúde da Família", "seções “Info” e “Objetivos”"),
  msEquipe: ref(
    "ms-pagina-esf-equipe",
    "Equipe de Saúde da Família",
    "seção “Info” e tabela do Anexo III",
  ),
  msParametro: ref(
    "ms-pagina-esf-equipe",
    "Parâmetro populacional das eSF",
    "FAQ “Qual é o parâmetro populacional das equipes de Saúde da Família?”",
  ),
  msEap: ref("ms-pagina-eap", "Equipe de Atenção Primária", "seção “Info” e tabela de parâmetros"),
  msEmulti: ref("ms-pagina-emulti", "eMulti", "páginas “eMulti”, “Composição” e “Histórico”"),
  msCofin: ref(
    "ms-faq-cofinanciamento-aps",
    "Componentes, vigência e requisitos",
    "perguntas sobre componentes, vigência e requisitos",
  ),
  morAcs: ref("morosini-2018-pnab-2017", "Cobertura e ACS nas PNAB", "seção sobre a cobertura"),
  meloComparacao: ref(
    "melo-2018-mudancas-pnab",
    "PNAB 2011 × 2017",
    "resultados: organização das equipes",
  ),
  meloCobertura: ref("melo-2018-mudancas-pnab", "Expansão da ESF", "introdução (dados de 2017)"),
} as const satisfies Record<string, Provenance>;

const S = ESF_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A Estratégia Saúde da Família organiza a atenção primária em **equipes multiprofissionais** responsáveis por uma **população de um território**, com vínculo, visita domiciliar e cuidado contínuo. A **eSF** é a equipe **prioritária**; as outras (eAP, eSB, eMulti, ribeirinhas, consultório na rua, prisional) completam ou adaptam o modelo a realidades específicas.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Os números que mais caem",
    text: "eSF mínima: **médico, enfermeiro, auxiliar ou técnico de enfermagem e ACS**, todos com **40 horas**. eAP: **20 h** (50% da população de uma eSF) ou **30 h** (75%). eMulti: **ampliada** (10 a 12 equipes, 300 h), **complementar** (5 a 9, 200 h), **estratégica** (1 a 4, 100 h).",
  },

  { type: "secao", title: "1. Para que serve a ESF" },
  {
    type: "texto",
    text: "Para o Ministério da Saúde, a ESF coloca a saúde no centro das necessidades da **pessoa, da família e do território** e é o modelo **prioritário** de reorganização da atenção primária. Seus objetivos incluem: expandir a cobertura, priorizando regiões e populações **vulneráveis**; promover o **vínculo** com cadastro qualificado e **visitas domiciliares**; coordenar o cuidado e apoiar a regulação; estimular a **participação** da comunidade; e garantir atenção integral à população adscrita.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na UBS",
    text: "As ações da eSF acontecem na UBS, nos **domicílios** e em espaços comunitários, como **escolas e associações**: consultas, vacinação, procedimentos, visitas e grupos. A equipe olha os **determinantes** dos agravos mais comuns do território, não só a queixa de quem chega.",
  },
  {
    type: "texto",
    text: "Para o Ministério, a ESF contribuiu para reduzir a **mortalidade infantil** e a mortalidade adulta por **condições sensíveis à atenção primária**, e as **hospitalizações evitáveis**. Em 2017, havia 42.467 eSF, cobrindo cerca de 63,7% da população, segundo dados oficiais citados por Melo et al. (2018).",
  },
  fontes(S.msEsf, S.msEquipe, S.meloCobertura),

  { type: "secao", title: "2. A equipe de Saúde da Família" },
  {
    type: "esquema",
    spec: { kind: "esf-composicao" },
    caption:
      "A composição mínima da eSF e quem pode se vincular a ela, segundo a página do Ministério da Saúde.",
  },
  {
    type: "lista",
    items: [
      "**Composição mínima:** médico (generalista, especialista em Saúde da Família ou de Família e Comunidade); enfermeiro (generalista ou especialista em Saúde da Família); auxiliar ou técnico de enfermagem; **agentes comunitários de saúde**.",
      "**Carga horária:** **40 horas** semanais para **todos**; por isso cada profissional só pode estar em **uma** eSF no cadastro nacional de estabelecimentos (SCNES).",
      "**Podem se vincular:** o **agente de combate às endemias** (ACE); a **equipe de saúde bucal** (cirurgião-dentista, de preferência especialista em Saúde da Família, e auxiliar ou técnico em saúde bucal); a **eMulti**.",
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Quantos ACS?",
    text: "A PNAB 2017 deixou de fixar quatro ACS por equipe: o mínimo passou a ser **um**. Em áreas de **risco e vulnerabilidade**, inclusive de grande dispersão territorial, o número de ACS deve cobrir **100%** da população, com **até 750 pessoas por agente**.",
  },
  fontes(S.msEquipe, S.morAcs, S.meloComparacao),

  { type: "secao", title: "3. Os outros tipos de equipe" },
  {
    type: "esquema",
    spec: { kind: "esf-tipos-equipes" },
    caption:
      "As equipes previstas na PNAB e listadas pelo Ministério da Saúde. A eSF é a prioritária; a eAP é uma modalidade secundária.",
  },
  {
    type: "tabela",
    caption: "eSF × eAP",
    head: ["", "eSF", "eAP"],
    rows: [
      [
        "Papel",
        "equipe **prioritária** da APS",
        "modalidade **secundária**, para necessidades de certos municípios; pode ser convertida em eSF",
      ],
      [
        "Composição mínima",
        "médico, enfermeiro, auxiliar ou técnico de enfermagem e ACS",
        "**médico e enfermeiro**; pode agregar técnicos, saúde bucal, ACS e ACE",
      ],
      [
        "Carga horária",
        "40 h para todos",
        "**modalidade I: 20 h** (50% da população de uma eSF) · **modalidade II: 30 h** (75%)",
      ],
    ],
  },
  {
    type: "lista",
    items: [
      "**eSB:** a equipe de saúde bucal trabalha nas UBS e nas **unidades odontológicas móveis**, que levam cuidado a populações rurais, quilombolas, assentadas e de difícil acesso.",
      "**eSFR:** equipes de Saúde da Família **ribeirinhas e fluviais**.",
      "**eCR:** equipe de **consultório na rua**.",
      "**eAPP:** atenção primária **prisional**.",
    ],
  },
  fontes(S.msEsf, S.msEap),

  { type: "secao", title: "4. eMulti: o apoio multiprofissional" },
  {
    type: "texto",
    text: "A **eMulti** foi instituída pela **Portaria GM/MS 635/2023**. É formada por profissionais de várias áreas que atuam de forma **complementar e integrada** às eSF, eSFR, eCR, eAP e às unidades fluviais, sendo responsáveis pela **mesma população e território** e articulando-se com outros setores, como educação, assistência social, cultura e esporte. Ela dá continuidade ao trabalho do **Nasf** (2008), com mais financiamento federal, novas especialidades médicas, **atendimento remoto** e mais carga horária.",
  },
  {
    type: "esquema",
    spec: { kind: "esf-emulti" },
    caption:
      "As três modalidades de eMulti, pela carga horária e pelo número de equipes vinculadas, e as categorias que podem compô-las.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Quem pode estar na eMulti",
    text: "Arte-educador, assistente social, farmacêutico clínico, fisioterapeuta, fonoaudiólogo, médico veterinário, nutricionista, profissional de educação física, psicólogo, sanitarista e terapeuta ocupacional; e médicos acupunturista, cardiologista, dermatologista, endocrinologista, geriatra, ginecologista e obstetra, hansenologista, homeopata, infectologista, pediatra e psiquiatra.",
  },
  fontes(S.msEmulti),

  { type: "secao", title: "5. Quantas pessoas por equipe" },
  {
    type: "esquema",
    spec: { kind: "esf-parametros" },
    caption:
      "Parâmetros de pessoas vinculadas por equipe, pelo porte do município, usados no financiamento federal desde 2024; e a recomendação da PNAB 2017.",
  },
  {
    type: "texto",
    text: "Para o **pagamento** das equipes, a Portaria GM/MS 3.493/2024 fixou o número de pessoas vinculadas por eSF segundo o porte do município: **2.000** (até 20 mil habitantes), **2.500** (20 a 50 mil), **2.750** (50 a 100 mil) e **3.000** (acima de 100 mil). Para a eAP, os parâmetros são proporcionais à carga horária. A PNAB 2017 **recomenda** de 2.000 a 3.500 pessoas por equipe, ajustando à vulnerabilidade do território.",
  },
  fontes(S.msParametro, S.msEap, S.meloComparacao),

  { type: "secao", title: "6. Como a União financia as equipes" },
  {
    type: "esquema",
    spec: { kind: "esf-cofinanciamento" },
    caption:
      "Os três componentes do cofinanciamento federal das eSF e eAP, segundo as perguntas frequentes do Ministério da Saúde.",
  },
  {
    type: "lista",
    items: [
      "**Componente fixo:** valor mensal por equipe homologada, que depende da classificação do município pelo **Índice de Equidade e Dimensionamento (IED)**.",
      "**Vínculo e acompanhamento territorial:** considera crianças menores de 5 anos, pessoas com mais de 60, beneficiários do **BPC** e do **Bolsa Família**, a completude do cadastro, o acompanhamento e a **satisfação do usuário**.",
      "**Qualidade:** depende do alcance dos **indicadores** pactuados e da classificação da equipe.",
      "**Requisitos:** equipes credenciadas pelo Ministério e cadastradas no SCNES pelo gestor municipal, sem irregularidades que motivem suspensão.",
    ],
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Por que isso importa para o estudante",
    text: "O cadastro e o acompanhamento que a equipe registra no prontuário entram no cálculo do financiamento. Cadastro mal feito é dinheiro a menos para a UBS. Isso volta na aula de visita domiciliar e e-SUS (tema 4).",
  },
  fontes(S.msCofin),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A eAP precisa ter ACS.”** Errado: a composição mínima da eAP é **médico e enfermeiro**; ACS podem ser agregados.",
      "**“Na eSF, o médico pode ter 20 horas.”** Errado pela regra atual: **todos** os profissionais da eSF têm **40 horas**.",
      "**“A eMulti estratégica é a maior.”** Errado: a **ampliada** é a maior (10 a 12 equipes, 300 h); a estratégica é a menor (1 a 4 equipes, 100 h).",
      "**“A eMulti é uma equipe à parte, que atende sua própria população.”** Errado: atua de forma **complementar e integrada**, com a **mesma população e território** das equipes que apoia.",
      "**“O parâmetro de pessoas por eSF é igual em todo o país.”** Errado: para o financiamento, varia pelo **porte** do município, de 2.000 a 3.000.",
    ],
  },
  fontes(S.msEap, S.msEquipe, S.msEmulti, S.msParametro),

  {
    type: "caderno",
    title: "Estratégia Saúde da Família: para o caderno",
    lines: [
      "ESF = modelo prioritário; pessoa, família e território; vínculo e visita",
      "eSF mínima: médico + enfermeiro + aux./téc. enfermagem + ACS · todos 40 h",
      "  pode vincular: ACE, eSB (dentista + aux./téc. SB), eMulti",
      "ACS: mínimo 1 (PNAB 2017); 100% e até 750 por ACS em área de risco",
      "eAP: médico + enfermeiro · I = 20 h (50%) · II = 30 h (75%)",
      "Outras: eSB, eSFR (ribeirinha/fluvial), eCR (rua), eAPP (prisional)",
      "eMulti (Portaria 635/2023; continua o Nasf de 2008):",
      "  ampliada 10–12 eq, 300 h · complementar 5–9, 200 h · estratégica 1–4, 100 h",
      "Pessoas por eSF (financiamento): 2.000 · 2.500 · 2.750 · 3.000 pelo porte",
      "PNAB 2017 recomenda 2.000–3.500",
      "Cofinanciamento (Portaria 3.493/2024): fixo (IED) + vínculo + qualidade",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual é a composição mínima de uma eSF?",
        a: "Médico, enfermeiro, auxiliar ou técnico de enfermagem e agentes comunitários de saúde.",
        sources: toSourceRefs([S.msEquipe]),
      },
      {
        q: "Qual a carga horária dos profissionais da eSF e por que isso importa?",
        a: "40 horas semanais para todos; por isso cada um só pode estar vinculado a uma eSF no SCNES.",
        sources: toSourceRefs([S.msEquipe]),
      },
      {
        q: "Quem pode se vincular à eSF além da composição mínima?",
        a: "O agente de combate às endemias, a equipe de saúde bucal e a eMulti.",
        sources: toSourceRefs([S.msEquipe]),
      },
      {
        q: "O que diferencia a eAP da eSF?",
        a: "A eAP tem como mínimo médico e enfermeiro e trabalha em 20 h (modalidade I, 50% da população de uma eSF) ou 30 h (modalidade II, 75%); é modalidade secundária.",
        sources: toSourceRefs([S.msEap]),
      },
      {
        q: "Quais são as modalidades de eMulti?",
        a: "Ampliada (10 a 12 equipes, 300 h), complementar (5 a 9 equipes, 200 h) e estratégica (1 a 4 equipes, 100 h).",
        sources: toSourceRefs([S.msEmulti]),
      },
      {
        q: "Que programa a eMulti continua?",
        a: "O Núcleo Ampliado de Saúde da Família (Nasf), com mudanças.",
        sources: toSourceRefs([S.msEmulti]),
      },
      {
        q: "Qual o parâmetro de pessoas vinculadas por eSF num município de 30 mil habitantes?",
        a: "2.500 pessoas (faixa de 20 a 50 mil habitantes), pela Portaria 3.493/2024.",
        sources: toSourceRefs([S.msParametro]),
      },
      {
        q: "Quais são os componentes do cofinanciamento federal das eSF e eAP?",
        a: "Fixo (pelo Índice de Equidade e Dimensionamento), vínculo e acompanhamento territorial e qualidade.",
        sources: toSourceRefs([S.msCofin]),
      },
      {
        q: "Em que situação a PNAB 2017 exige ACS para 100% da população?",
        a: "Em áreas de risco e vulnerabilidade social, inclusive de grande dispersão territorial, com até 750 pessoas por agente.",
        sources: toSourceRefs([S.morAcs]),
      },
      {
        q: "Cite três equipes da APS para populações específicas.",
        a: "Ribeirinha e fluvial (eSFR), consultório na rua (eCR) e atenção primária prisional (eAPP).",
        sources: toSourceRefs([S.msEsf]),
      },
    ],
  },
];

export const susApsEstrategiaSaudeFamilia: Lesson = {
  areaId: "sus-aps",
  axisId: "estrategia-saude-familia",
  lead: "A equipe de Saúde da Família e as demais equipes da atenção primária: quem compõe, quantas pessoas acompanha e como é financiada.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-aps-historia-pnab",
      why: "Como a Saúde da Família virou estratégia",
    },
  ],
  sources: ESF_SRC,
};
