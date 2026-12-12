import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 2): como o SUS se organiza, quem o dirige, de onde
 * vem o dinheiro e como a sociedade participa. Rede de atenção, região de
 * saúde e portas de entrada (Decreto 7.508/2011); competências das três
 * esferas e comissões intergestores (Lei 8.080, com a Lei 12.466/2011);
 * financiamento (CF, art. 198, §§ 1º a 3º; LC 141/2012; Lei 8.142); conselhos
 * e conferências (Lei 8.142); incorporação de tecnologias (Lei 12.401/2011).
 *
 * Todo o texto legal foi lido no Planalto em 12/12/2026. Onde a lei
 * complementar ainda traz uma regra que a Constituição substituiu (o mínimo
 * da União), a aula mostra as duas e diz qual vale.
 */

const norma = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const ORGANIZACAO_SRC = {
  d7508Defs: norma("decreto-7508-2011", "Definições", "art. 2º, I a VI"),
  d7508Regiao: norma("decreto-7508-2011", "Regiões de saúde", "arts. 4º a 7º"),
  d7508Portas: norma("decreto-7508-2011", "Portas de entrada e hierarquização", "arts. 8º a 11"),
  d7508Renases: norma("decreto-7508-2011", "RENASES e RENAME", "arts. 21 a 26"),
  d7508Comissoes: norma("decreto-7508-2011", "Comissões intergestores", "arts. 30 a 32"),
  d7508Coap: norma("decreto-7508-2011", "Contrato organizativo", "arts. 33 a 36"),
  l8080Art8: norma("lei-8080-1990", "Organização regionalizada e hierarquizada", "art. 8º"),
  l8080Art9: norma("lei-8080-1990", "Direção única", "art. 9º"),
  l8080Art10: norma("lei-8080-1990", "Consórcios e distritos", "art. 10"),
  l8080Art14: norma(
    "lei-8080-1990",
    "CIB, CIT, Conass, Conasems e Cosems",
    "arts. 14-A e 14-B (Lei 12.466/2011)",
  ),
  l8080Art16: norma("lei-8080-1990", "Competências da União", "art. 16"),
  l8080Art17: norma("lei-8080-1990", "Competências do estado", "art. 17"),
  l8080Art18: norma(
    "lei-8080-1990",
    "Competências do município",
    "art. 18 (redação da Lei 14.572/2023)",
  ),
  l8080Art19q: norma(
    "lei-8080-1990",
    "Incorporação de tecnologias",
    "arts. 19-M e 19-Q (Leis 12.401/2011 e 15.120/2025)",
  ),
  l8080Art33: norma("lei-8080-1990", "Gestão financeira", "arts. 33 e 35"),
  l8142Art1: norma("lei-8142-1990", "Conferências e conselhos", "art. 1º, §§ 1º a 5º"),
  l8142Art3: norma("lei-8142-1990", "Fundo Nacional e repasses", "arts. 2º e 3º"),
  l8142Art4: norma("lei-8142-1990", "Requisitos para receber", "art. 4º"),
  cf198Fin: norma("constituicao-federal-1988", "Financiamento do SUS", "art. 198, §§ 1º a 3º"),
  adct110: norma(
    "constituicao-federal-1988",
    "Novo Regime Fiscal (revogado)",
    "ADCT, art. 110 (revogado pela EC 126/2022)",
  ),
  lc141Art5: norma("lei-complementar-141-2012", "Aplicação da União", "art. 5º"),
  lc141Art6: norma(
    "lei-complementar-141-2012",
    "Aplicação dos estados e municípios",
    "arts. 6º e 7º (redação da LC 227/2026)",
  ),
  lei12466: norma(
    "lei-12466-2011",
    "Comissões intergestores",
    "art. 1º (arts. 14-A e 14-B da Lei 8.080)",
  ),
  lei12401: norma(
    "lei-12401-2011",
    "Incorporação de tecnologias",
    "art. 1º (arts. 19-M a 19-U da Lei 8.080)",
  ),
  msEsferas: norma(
    "ms-pagina-sus-estrutura-principios",
    "Estrutura do SUS",
    "seção sobre as secretarias estaduais e municipais",
  ),
} as const satisfies Record<string, Provenance>;

const S = ORGANIZACAO_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "O SUS é **um sistema com três gestores**: União, estado e município, cada um com direção única na sua esfera. Eles **negociam** nas comissões intergestores, **prestam contas** aos conselhos de saúde e **financiam juntos**, cada um com um mínimo obrigatório. O usuário entra pelas **portas de entrada**, sobretudo a atenção primária, e segue pela **rede regionalizada e hierarquizada** da sua região de saúde.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Quatro perguntas organizam o eixo",
    text: "**Por onde se entra** (portas de entrada)? **Onde se atende** (região de saúde e rede)? **Quem decide** (gestores, comissões, conselhos)? **Quem paga** (pisos e fundos)?",
  },

  { type: "secao", title: "1. Rede de atenção e portas de entrada" },
  {
    type: "texto",
    text: "O Decreto 7.508/2011 regulamenta a organização da Lei 8.080. Ele define **rede de atenção à saúde** como o conjunto de ações e serviços articulados em níveis de complexidade crescente, para garantir a **integralidade**. O acesso universal e igualitário começa pelas **portas de entrada** e se completa na rede regionalizada e hierarquizada (art. 8º).",
  },
  {
    type: "esquema",
    spec: { kind: "sus-portas-ras" },
    caption:
      "As quatro portas de entrada do Decreto 7.508, os serviços referenciados por elas e a regra que ordena o acesso.",
  },
  {
    type: "lista",
    items: [
      "**Portas de entrada (art. 9º):** atenção primária; urgência e emergência; atenção psicossocial; serviços especiais de acesso aberto (para quem precisa de atendimento especial por agravo ou situação laboral). Os entes podem criar outras, com justificativa técnica e pactuação.",
      "**Referenciados (art. 10):** atenção hospitalar e ambulatorial especializada, de maior complexidade, chegam-se a eles pelas portas.",
      "**Ordem do acesso (art. 11):** **ordenado pela atenção primária**, com base na **gravidade do risco** individual e coletivo e no critério cronológico. A população indígena tem regras próprias de acesso.",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "A UBS é porta, não a única",
    text: "A prova gosta de afirmar que “a atenção primária é a única porta de entrada”. Pelo decreto, são **quatro** tipos de porta; a atenção primária é a que **ordena** o acesso.",
  },
  fontes(S.d7508Defs, S.d7508Portas, S.l8080Art8),

  { type: "secao", title: "2. Região de saúde" },
  {
    type: "texto",
    text: "**Região de saúde** é um espaço geográfico contínuo de **municípios limítrofes**, delimitado por identidades culturais, econômicas e sociais e por redes de comunicação e transporte compartilhadas, para integrar organização, planejamento e execução das ações. Quem a institui é o **estado, em articulação com os municípios**, seguindo diretrizes pactuadas na CIT (art. 4º).",
  },
  {
    type: "esquema",
    spec: { kind: "sus-regiao-saude" },
    caption:
      "Para existir, a região precisa oferecer, no mínimo, cinco tipos de ação e serviço; pactua na CIR, contrata pelo COAP e é referência para os repasses.",
  },
  {
    type: "lista",
    items: [
      "**Mínimo para instituir (art. 5º):** atenção primária; urgência e emergência; atenção psicossocial; atenção ambulatorial especializada e hospitalar; vigilância em saúde.",
      "**Repasses (art. 6º):** a região é referência para as transferências entre os entes.",
      "**COAP (arts. 33 a 36):** o Contrato Organizativo da Ação Pública da Saúde é o acordo entre os entes de uma região, com responsabilidades, indicadores, metas, recursos e formas de controle.",
      "**Consórcios (Lei 8.080, art. 10):** os municípios podem se consorciar para fazer juntos ações e serviços; vale também ali a direção única.",
    ],
  },
  {
    type: "tabela",
    caption: "Duas listas do Decreto 7.508 que a prova confunde",
    head: ["Lista", "O que é", "Quem dispõe"],
    rows: [
      [
        "RENASES",
        "todas as ações e serviços que o SUS oferece para a integralidade",
        "Ministério da Saúde, com diretrizes da CIT (arts. 21 e 22)",
      ],
      [
        "RENAME",
        "seleção e padronização de medicamentos para doenças e agravos no SUS",
        "Ministério da Saúde, com o Formulário Terapêutico Nacional (arts. 25 e 26)",
      ],
    ],
  },
  fontes(S.d7508Defs, S.d7508Regiao, S.d7508Coap, S.l8080Art10, S.d7508Renases),

  { type: "secao", title: "3. Quem decide: gestores e comissões" },
  {
    type: "texto",
    text: "Cada esfera tem **direção única** (Lei 8.080, art. 9º): o **Ministério da Saúde** na União, a **secretaria de saúde** nos estados e no DF e a **secretaria municipal** nos municípios. Como as decisões de um afetam os outros, a lei criou espaços de **pactuação** entre gestores.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-governanca" },
    caption:
      "Em cada esfera, quatro peças: o gestor, a comissão em que ele pactua, o conselho que o fiscaliza e o fundo por onde passa o dinheiro.",
  },
  {
    type: "lista",
    items: [
      "**CIT e CIB (Lei 8.080, art. 14-A, pela Lei 12.466/2011):** foros de **negociação e pactuação** entre gestores sobre os aspectos operacionais, financeiros e administrativos da gestão compartilhada, conforme os planos aprovados pelos conselhos.",
      "**CIR (Decreto 7.508, art. 30):** a comissão intergestores **regional**, vinculada à secretaria estadual, que segue as diretrizes da CIB.",
      "**Conass, Conasems e Cosems (art. 14-B):** representam os secretários estaduais, as secretarias municipais e, em cada estado, os municípios; podem representar os gestores nas comissões (Decreto 7.508, art. 31).",
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Comissão não é conselho",
    text: "**Comissão intergestores** reúne **só gestores** e pactua por consenso. **Conselho de saúde** reúne governo, prestadores, profissionais e **usuários**, é deliberativo e **fiscaliza** a execução da política, inclusive o dinheiro.",
  },
  fontes(S.l8080Art9, S.l8080Art14, S.lei12466, S.d7508Comissoes),

  { type: "secao", title: "4. O que cabe a cada esfera" },
  {
    type: "esquema",
    spec: { kind: "sus-competencias" },
    caption:
      "Algumas competências de cada direção do SUS, nos arts. 16 a 18 da Lei 8.080. A lei é bem mais longa; estas são as que mais aparecem em prova.",
  },
  {
    type: "texto",
    text: "A regra geral é a **descentralização para os municípios**: o município **planeja, organiza, gere e executa** os serviços públicos e executa as vigilâncias epidemiológica e sanitária, alimentação e nutrição, saúde do trabalhador e saúde bucal (art. 18, com redação de 2023). O **estado** promove a descentralização, apoia técnica e financeiramente os municípios e **executa em caráter supletivo** o que eles não conseguem (art. 17). A **União** formula e coordena políticas nacionais, faz a vigilância sanitária de portos, aeroportos e fronteiras, coopera técnica e financeiramente e coordena o Sistema Nacional de Auditoria (art. 16).",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na UBS",
    text: "A UBS é, em regra, **municipal**: é a secretaria municipal que contrata a equipe, abastece a farmácia e organiza o fluxo para a especialidade. A página do Ministério resume: a secretaria municipal planeja, organiza, controla, avalia e executa, em articulação com o conselho municipal e com o estado.",
  },
  fontes(S.l8080Art16, S.l8080Art17, S.l8080Art18, S.msEsferas),

  { type: "secao", title: "5. Quem paga: financiamento" },
  {
    type: "texto",
    text: "O SUS é financiado com recursos do **orçamento da seguridade social**, da **União**, dos **estados**, do **DF** e dos **municípios**, além de outras fontes (CF, art. 198, § 1º). Desde a EC 29/2000, cada ente tem um **mínimo** a aplicar em ações e serviços públicos de saúde (§ 2º), e uma lei complementar define percentuais, rateio e fiscalização (§ 3º): é a **LC 141/2012**.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-financiamento-pisos" },
    caption:
      "Os pisos de cada ente, o caminho do dinheiro do Fundo Nacional aos fundos de estados e municípios e o que eles precisam ter para receber.",
  },
  {
    type: "tabela",
    caption: "O mínimo de cada ente, no texto vigente",
    head: ["Ente", "Mínimo", "Fonte"],
    rows: [
      ["União", "**15%** da receita corrente líquida do ano", "CF, art. 198, § 2º, I (EC 86/2015)"],
      [
        "Estados e DF",
        "**12%** dos impostos estaduais e das transferências recebidas, menos o que repassam aos municípios",
        "LC 141, art. 6º (redação de 2026)",
      ],
      [
        "Municípios e DF",
        "**15%** dos impostos municipais e das transferências recebidas",
        "LC 141, art. 7º (redação de 2026)",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "A regra da União mudou duas vezes",
    text: "O art. 5º da LC 141 ainda traz a regra de 2012: o valor empenhado no ano anterior mais a variação nominal do PIB. A **EC 86/2015** pôs na Constituição o piso de **15% da receita corrente líquida**. A **EC 95/2016** criou o Novo Regime Fiscal, previsto para vinte exercícios, com regra própria para o mínimo da saúde (ADCT, art. 110), mas esse artigo foi **revogado pela EC 126/2022**. No texto vigente, vale o piso constitucional de 15%.",
  },
  {
    type: "texto",
    text: "O dinheiro federal sai do **Fundo Nacional de Saúde** e é repassado **de forma regular e automática** a estados, DF e municípios, **pelo menos 70% aos municípios** (Lei 8.142, arts. 2º e 3º). Os critérios incluem perfil demográfico e epidemiológico, características da rede, desempenho e participação da saúde nos orçamentos locais (Lei 8.080, art. 35). Em cada esfera, os recursos ficam em **conta especial**, movimentada sob **fiscalização do conselho de saúde** (art. 33).",
  },
  {
    type: "lista",
    items: [
      "**Para receber (Lei 8.142, art. 4º):** fundo de saúde; conselho de saúde paritário; plano de saúde; relatórios de gestão; contrapartida de recursos no orçamento; comissão para o plano de carreira, cargos e salários.",
      "**Se faltar algum requisito:** os recursos passam a ser administrados pelo estado (no caso do município) ou pela União (no caso do estado).",
    ],
  },
  fontes(S.cf198Fin, S.adct110, S.lc141Art5, S.lc141Art6, S.l8142Art3, S.l8142Art4, S.l8080Art33),

  { type: "secao", title: "6. Controle social: conselhos e conferências" },
  {
    type: "esquema",
    spec: { kind: "sus-conselho-conferencia" },
    caption:
      "As duas instâncias colegiadas da Lei 8.142, em cada esfera de governo, e a paridade dos usuários.",
  },
  {
    type: "tabela",
    caption: "Conselho × conferência (Lei 8.142, art. 1º)",
    head: ["", "Conselho de Saúde", "Conferência de Saúde"],
    rows: [
      ["Quando", "**permanente**", "a cada **quatro anos**"],
      [
        "Natureza",
        "**deliberativo**; decisões homologadas pelo chefe do poder",
        "avalia a situação e **propõe diretrizes**",
      ],
      [
        "Quem",
        "governo, prestadores, profissionais e usuários",
        "representação dos vários segmentos sociais",
      ],
      [
        "Faz o quê",
        "formula estratégias e **controla a execução**, inclusive a parte financeira",
        "orienta a formulação da política na esfera",
      ],
      [
        "Convocação",
        "regimento próprio",
        "pelo Executivo ou, extraordinariamente, pela própria conferência ou pelo conselho",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Paridade",
    text: "A representação dos **usuários** é **paritária em relação ao conjunto dos demais segmentos** (§ 4º): usuários de um lado, todos os outros somados do outro, metade cada. O Conass e o Conasems têm assento no Conselho Nacional (§ 3º).",
  },
  fontes(S.l8142Art1),

  { type: "secao", title: "7. O que entra no SUS: tecnologias" },
  {
    type: "texto",
    text: "A Lei 12.401/2011 acrescentou à Lei 8.080 um capítulo sobre **assistência terapêutica** e **incorporação de tecnologias**. A assistência terapêutica integral inclui a **dispensação de medicamentos** prescritos conforme protocolo clínico e a oferta de procedimentos das tabelas do SUS (art. 19-M). **Incorporar, excluir ou alterar** medicamentos, produtos e procedimentos, e criar ou alterar protocolos, é atribuição do **Ministério da Saúde**, assessorado pela **Conitec** (art. 19-Q), que tem representantes do Conselho Nacional de Saúde, do CFM, da AMB e de uma organização da sociedade civil (redação de 2025).",
  },
  fontes(S.l8080Art19q, S.lei12401),

  { type: "secao", title: "8. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A atenção primária é a única porta de entrada do SUS.”** Errado: são quatro portas (art. 9º do Decreto 7.508); a atenção primária **ordena** o acesso.",
      "**“A comissão intergestores bipartite é o órgão de controle social.”** Errado: CIB e CIT reúnem **gestores** para pactuar; o controle social é dos **conselhos** e das **conferências**.",
      "**“Quem institui a região de saúde é o Ministério da Saúde.”** Errado: é o **estado, em articulação com os municípios**, seguindo diretrizes da CIT.",
      "**“O mínimo da União é o valor do ano anterior mais a variação do PIB.”** Desatualizado: a regra está na LC 141, mas a Constituição (EC 86/2015) fixou **15% da receita corrente líquida**, e a regra da EC 95 (ADCT, art. 110) foi revogada em 2022.",
      "**“Usuários têm 25% dos assentos no conselho.”** Errado pela Lei 8.142: os usuários são **paritários em relação a todos os demais segmentos somados**, isto é, metade.",
    ],
  },
  fontes(
    S.d7508Portas,
    S.l8080Art14,
    S.d7508Regiao,
    S.cf198Fin,
    S.adct110,
    S.lc141Art5,
    S.l8142Art1,
  ),

  {
    type: "caderno",
    title: "Organização, gestão e controle social: para o caderno",
    lines: [
      "Decreto 7.508/2011: RAS = serviços articulados em complexidade crescente",
      "Portas (art. 9º): APS · urgência · psicossocial · especiais de acesso aberto",
      "Acesso ordenado pela APS: risco, depois ordem de chegada (art. 11)",
      "Região: municípios limítrofes; instituída pelo estado com os municípios",
      "  mínimo: APS, urgência, psicossocial, ambulatorial/hospitalar, vigilância",
      "CIT (União) · CIB (estado) · CIR (região) = só gestores, pactuação",
      "Conass · Conasems · Cosems = representação dos gestores",
      "COAP = contrato da região · RENASES = ações · RENAME = medicamentos",
      "Município: planeja, gere e executa · Estado: apoia e supre · União: coordena",
      "Pisos: União 15% RCL (CF; EC 86) · estados 12% · municípios 15% (LC 141)",
      "FNS → fundos: regular e automático, ≥70% aos municípios (Lei 8.142)",
      "Para receber: fundo, conselho, plano, relatório, contrapartida, PCCS",
      "Conselho: permanente, deliberativo, fiscaliza · Conferência: 4 em 4 anos",
      "Usuários = metade (paridade com todos os demais somados)",
      "Conitec assessora o Ministério na incorporação de tecnologias",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Quais são as portas de entrada do SUS no Decreto 7.508?",
        a: "Atenção primária; urgência e emergência; atenção psicossocial; serviços especiais de acesso aberto.",
        sources: toSourceRefs([S.d7508Portas]),
      },
      {
        q: "Quem ordena o acesso universal e igualitário, e por quais critérios?",
        a: "A atenção primária, com base na gravidade do risco individual e coletivo e no critério cronológico.",
        sources: toSourceRefs([S.d7508Portas]),
      },
      {
        q: "O que uma região de saúde precisa oferecer, no mínimo, para ser instituída?",
        a: "Atenção primária; urgência e emergência; atenção psicossocial; atenção ambulatorial especializada e hospitalar; vigilância em saúde.",
        sources: toSourceRefs([S.d7508Regiao]),
      },
      {
        q: "Qual a diferença entre CIB e conselho estadual de saúde?",
        a: "A CIB reúne gestores para negociar e pactuar a gestão compartilhada; o conselho reúne governo, prestadores, profissionais e usuários, é deliberativo e fiscaliza a execução da política.",
        sources: toSourceRefs([S.l8080Art14, S.l8142Art1]),
      },
      {
        q: "Qual o mínimo que a União deve aplicar em saúde no texto vigente?",
        a: "15% da receita corrente líquida do exercício (CF, art. 198, § 2º, I, pela EC 86/2015).",
        sources: toSourceRefs([S.cf198Fin]),
      },
      {
        q: "Quais são os mínimos de estados e municípios?",
        a: "Estados e DF, 12%; municípios e DF, 15% dos impostos e transferências definidos na LC 141 (arts. 6º e 7º).",
        sources: toSourceRefs([S.lc141Art6]),
      },
      {
        q: "O que um município precisa ter para receber os repasses automáticos da Lei 8.142?",
        a: "Fundo de saúde, conselho paritário, plano de saúde, relatórios de gestão, contrapartida no orçamento e comissão do plano de carreira, cargos e salários.",
        sources: toSourceRefs([S.l8142Art4]),
      },
      {
        q: "Com que frequência se reúne a conferência de saúde e o que ela faz?",
        a: "A cada quatro anos, para avaliar a situação de saúde e propor diretrizes para a política.",
        sources: toSourceRefs([S.l8142Art1]),
      },
      {
        q: "O que significa a paridade dos usuários nos conselhos?",
        a: "A representação dos usuários é igual à soma de todos os demais segmentos: metade do conselho.",
        sources: toSourceRefs([S.l8142Art1]),
      },
      {
        q: "Quem decide incorporar um medicamento novo ao SUS?",
        a: "O Ministério da Saúde, assessorado pela Conitec.",
        sources: toSourceRefs([S.l8080Art19q]),
      },
    ],
  },
];

export const susApsOrganizacaoGestao: Lesson = {
  areaId: "sus-aps",
  axisId: "organizacao-gestao-controle-social",
  lead: "Portas de entrada, região de saúde, três gestores, comissões, pisos de financiamento, conselhos e conferências: como o SUS funciona por dentro.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-principios-diretrizes-sus",
      why: "Os princípios que essa organização cumpre",
    },
  ],
  sources: ORGANIZACAO_SRC,
};
