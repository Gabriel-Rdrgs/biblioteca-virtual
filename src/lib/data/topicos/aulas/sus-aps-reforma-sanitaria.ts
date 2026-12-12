import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 1): a Reforma Sanitária Brasileira, do Cebes (1976) à
 * Lei Orgânica da Saúde (1990). Quem eram os atores, o que propunham, o que a
 * 8ª Conferência aprovou e onde cada proposta virou norma.
 *
 * Fontes: o relatório final da 8ª Conferência está no portal do Conselho
 * Nacional de Saúde atrás de login, e a BVS recusa o acesso deste ambiente;
 * por isso o contexto vem de dois artigos revisados por pares lidos na
 * SciELO em 12/12/2026 (Paiva e Teixeira, 2014; Carvalho, 2013), e as normas
 * do texto oficial do Planalto. O relatório entra quando puder ser lido.
 * Onde os historiadores divergem (ruptura ou continuidade), a aula mostra as
 * leituras lado a lado, sem tomar partido.
 */

const pt = (section: string, locator: string): Provenance => ({
  book: "paiva-teixeira-2014-reforma-sanitaria",
  section,
  locator,
});

const norma = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const REFORMA_SRC = {
  ptSistema: pt(
    "O sistema dividido e a política dos governos militares",
    "seção sobre os anos 1960 e 1970",
  ),
  ptOrigem: pt(
    "Cebes, Abrasco e os sanitaristas no Estado",
    "seção sobre o surgimento do movimento",
  ),
  ptSimposio: pt(
    "O 1º Simpósio de Política Nacional de Saúde (1979)",
    "seção sobre o surgimento do movimento",
  ),
  ptMovimentos: pt(
    "Movimento popular e movimento médico",
    "seção sobre os movimentos sociais (Gerschman)",
  ),
  ptCrise: pt("Crise da previdência, Conasp e Ações Integradas", "seção sobre os anos 1980"),
  ptOitava: pt("A 8ª Conferência Nacional de Saúde", "seção sobre os anos 1980"),
  ptLeituras: pt(
    "As leituras da reforma",
    "seção historiográfica (Oliveira, Campos, Paim, Fleury)",
  ),
  carvAtores: norma(
    "carvalho-2013-saude-publica-no-brasil",
    "Os protagonistas da Reforma Sanitária",
    "movimentos, universidades, partidos e prefeituras",
  ),
  carvOitava: norma(
    "carvalho-2013-saude-publica-no-brasil",
    "AIS, SUDS e VIII Conferência",
    "seção inicial, parágrafos finais",
  ),
  carvAcordo: norma(
    "carvalho-2013-saude-publica-no-brasil",
    "A Constituinte",
    "seção inicial, parágrafo sobre a Constituinte",
  ),
  suds: norma("decreto-94657-1987-suds", "Criação do SUDS", "arts. 1º e 2º"),
  cf196: norma("constituicao-federal-1988", "Direito à saúde", "art. 196"),
  cf197: norma("constituicao-federal-1988", "Relevância pública", "art. 197"),
  cf198: norma("constituicao-federal-1988", "Sistema único e diretrizes", "art. 198, I a III"),
  l8080Art3: norma("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
  l8080Art7: norma("lei-8080-1990", "Princípios", "art. 7º, IX"),
  l8142: norma("lei-8142-1990", "Conferências e conselhos", "art. 1º, §§ 1º, 2º e 4º"),
} as const satisfies Record<string, Provenance>;

const S = REFORMA_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A Reforma Sanitária foi um **movimento político e social**, nascido na segunda metade dos anos 1970 e misturado à luta pela redemocratização, que propôs trocar um sistema **dividido** (previdência para quem tinha carteira, saúde pública para o resto) por um **sistema único, público e universal**, com **participação da sociedade**. A 8ª Conferência (1986) reuniu essas propostas; a Constituição de 1988 e as leis de 1990 deram forma de norma a boa parte delas.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Reforma Sanitária não é sinônimo de SUS",
    text: "A **Reforma** é o movimento e o processo (atores, ideias, propostas); o **SUS** é o sistema criado pela Constituição e pelas Leis 8.080 e 8.142. Uma produziu o outro, mas não são a mesma coisa.",
  },
  {
    type: "esquema",
    spec: { kind: "rs-linha-tempo" },
    caption:
      "Do Cebes à Lei Orgânica da Saúde. As datas vêm de Paiva e Teixeira (2014) e das normas; a 8ª Conferência é o ponto de encontro das propostas.",
  },

  { type: "secao", title: "1. O sistema que se queria mudar" },
  {
    type: "texto",
    text: "Nos anos 1960 e 1970, o país vivia a **duplicidade** entre a medicina previdenciária, voltada à saúde individual dos trabalhadores formais, sobretudo urbanos, e a saúde pública do Ministério da Saúde, dirigida principalmente às zonas rurais e aos mais pobres, com ações sobretudo preventivas.",
  },
  {
    type: "texto",
    text: "Segundo Paiva e Teixeira, a política do período estimulou o **setor privado**: a previdência ampliou a compra de serviços, e empresas ganharam incentivo para contratar planos para os empregados. O INPS pagava os prestadores por **unidade de serviço**, modelo que os autores descrevem como indutor de procedimentos desnecessários e de fraude. Ao mesmo tempo, a fatia da saúde no orçamento da União caiu de **2,21% para 1,40%** entre 1968 e 1972, segundo dados que eles citam.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Expansão e exclusão ao mesmo tempo",
    text: "O mesmo período ampliou a cobertura previdenciária (acidentes de trabalho em 1967, trabalhadores rurais com o Prorural em 1971, empregadas domésticas em 1972, autônomos no ano seguinte). Não é contradição: a cobertura crescia **por categoria**, sem virar direito de todos.",
  },
  fontes(S.ptSistema),

  { type: "secao", title: "2. Onde o movimento nasce" },
  {
    type: "texto",
    text: "As narrativas costumam situar a origem do movimento na **segunda metade dos anos 1970**, com a criação do **Cebes** (Centro Brasileiro de Estudos de Saúde), em julho de 1976, por sanitaristas da Universidade de São Paulo, para editar a revista **Saúde em Debate**; e da **Abrasco** (Associação Brasileira de Pós-graduação em Saúde Coletiva), em setembro de 1979. As raízes vêm de antes: os cursos de medicina preventiva desde os anos 1950 e a oposição ao regime autoritário.",
  },
  {
    type: "texto",
    text: "Parte dos sanitaristas progressistas entrou na burocracia do Estado. Dali saiu, em agosto de 1976, o **Piass** (Programa de Interiorização de Ações de Saúde e Saneamento), que levava **atenção primária** ao interior, com pessoal auxiliar recrutado no local, e buscava regionalizar e hierarquizar a assistência.",
  },
  {
    type: "esquema",
    spec: { kind: "rs-atores" },
    caption:
      "Os atores da Reforma: movimentos, academia, técnicos dentro do Estado, prefeituras e o ambiente internacional, convergindo na 8ª Conferência.",
  },
  fontes(S.ptOrigem, S.carvAtores),

  { type: "secao", title: "3. 1979: o primeiro programa" },
  {
    type: "texto",
    text: "Em outubro de 1979, o **1º Simpósio sobre Política Nacional de Saúde**, na Câmara dos Deputados, reuniu as lideranças do movimento. O documento aprovado, preparado pelo Cebes e por pesquisadores do Instituto de Medicina Social da UERJ, trazia as ideias que a Reforma levaria adiante:",
  },
  {
    type: "lista",
    items: [
      "**direito universal** à saúde;",
      "determinantes da saúde que vão **além do setor saúde** (caráter intersetorial);",
      "**Estado regulador** do mercado de saúde;",
      "**descentralização, regionalização e hierarquização** do sistema;",
      "**participação popular** e controle democrático;",
      "e, sobretudo, **integrar** a saúde previdenciária à saúde pública.",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Compare com a Constituição",
    text: "Quase cada item dessa lista tem um endereço na Constituição de 1988 ou nas leis de 1990. É a comparação que a seção 7 desenha.",
  },
  fontes(S.ptSimposio),

  { type: "secao", title: "4. Os movimentos da sociedade" },
  {
    type: "cartoes",
    items: [
      {
        title: "Movimento popular",
        blocks: [
          {
            type: "texto",
            text: "Grupos de bairros pobres das grandes cidades, apoiados pela Igreja católica e pela militância de esquerda. Nos anos 1980, passam da ação comunitária local à exigência de **controle social** dos serviços e de melhores condições de vida.",
          },
        ],
      },
      {
        title: "Movimento médico",
        blocks: [
          {
            type: "texto",
            text: "Associações e sindicatos médicos, com greves por condições de trabalho e por mudanças no sistema, num momento em que o médico deixava de ser profissional liberal típico para virar assalariado.",
          },
        ],
      },
      {
        title: "Prefeituras",
        blocks: [
          {
            type: "texto",
            text: "A partir de 1976, administrações municipais assumem a saúde da população sem cobertura, com sanitaristas e universidades: é o **movimento municipalista** de saúde.",
          },
        ],
      },
    ],
  },
  fontes(S.ptMovimentos, S.carvAtores),

  { type: "secao", title: "5. A crise da previdência e as respostas por dentro" },
  {
    type: "texto",
    text: "Em março de 1980, a **7ª Conferência Nacional de Saúde** teve como tema a extensão das ações de saúde por meio dos **serviços básicos**, em sintonia com a OMS e a Opas, que após **Alma-Ata (1978)** propunham a atenção primária como caminho para a meta de “saúde para todos no ano 2000”.",
  },
  {
    type: "texto",
    text: "No mesmo ano, a **crise financeira da previdência** veio a público: recessão e desemprego reduziam a receita, e a compra de serviços privados custava caro. O **Conasp** mudou o pagamento dos hospitais, abandonando a unidade de serviço, e técnicos do INAMPS criaram as **Ações Integradas de Saúde (AIS)**, que ligavam as redes públicas federal, estadual e municipal com base em regionalização e hierarquização. Em 1987, o **SUDS** levou adiante essas ações integradas.",
  },
  fontes(S.ptCrise, S.suds),

  { type: "secao", title: "6. A 8ª Conferência Nacional de Saúde (1986)" },
  {
    type: "texto",
    text: "Com o fim do regime militar, em 1985, a **8ª Conferência** foi convocada pela Presidência da República, a pedido do ministro da Saúde, em julho de 1985, e realizada a partir de março de 1986, em Brasília. As plenárias reuniram **quase cinco mil participantes**, cerca de **mil** deles delegados indicados por instituições e organizações da sociedade.",
  },
  {
    type: "esquema",
    spec: { kind: "rs-8cns" },
    caption:
      "Os três temas da 8ª Conferência e o que ela aprovou, segundo Paiva e Teixeira (2014). O relatório final não pôde ser lido nesta versão da aula.",
  },
  {
    type: "texto",
    text: "Os temas foram a **saúde como dever do Estado e direito do cidadão**, a **reformulação do sistema nacional de saúde** e o **financiamento do setor**. As demandas aprovadas: fortalecer o setor público, estender a cobertura a **todos** e **integrar** a medicina previdenciária à saúde pública num **sistema único**.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Quantos eram? As fontes divergem",
    text: "Paiva e Teixeira (2014) falam em **quase cinco mil** participantes e Carvalho (2013), em **cerca de cinco mil**; o material da disciplina cita **4 mil**. O número exato está no relatório final, que esta aula ainda não pôde ler. Na prova, o que importa é a ideia: foi a primeira grande conferência com a sociedade civil.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Por que tanta gente pôde participar",
    text: "Carvalho (2013) lembra que as AIS exigiam **conselhos de saúde com participação comunitária** em cada município como condição de adesão. Esses conselhos ajudaram a levar usuários à conferência: a participação vinha sendo exercitada antes de virar lei.",
  },
  fontes(S.ptOitava, S.carvOitava),

  { type: "secao", title: "7. Da conferência à norma" },
  {
    type: "esquema",
    spec: { kind: "rs-propostas-lei" },
    caption:
      "As propostas do simpósio de 1979 e da 8ª Conferência ao lado dos dispositivos que as acolheram.",
  },
  {
    type: "tabela",
    caption: "Onde as propostas da Reforma viraram texto",
    head: ["Proposta", "Onde está", "Em palavras próprias"],
    rows: [
      [
        "direito universal",
        "CF, art. 196",
        "saúde é direito de todos e dever do Estado, com acesso universal e igualitário",
      ],
      [
        "sistema único",
        "CF, art. 198",
        "as ações e serviços públicos formam um sistema único, em rede regionalizada e hierarquizada",
      ],
      [
        "descentralização",
        "CF, art. 198, I; Lei 8.080, art. 7º, IX",
        "direção única em cada esfera, com ênfase nos municípios",
      ],
      [
        "participação",
        "CF, art. 198, III; Lei 8.142, art. 1º",
        "conferências a cada quatro anos e conselhos permanentes, com usuários paritários",
      ],
      [
        "determinantes",
        "CF, art. 196; Lei 8.080, art. 3º",
        "políticas sociais e econômicas; alimentação, moradia, trabalho, renda e outros fatores",
      ],
      [
        "Estado regulador",
        "CF, art. 197",
        "o poder público regulamenta, fiscaliza e controla as ações e serviços de saúde",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Nem tudo passou",
    text: "Carvalho (2013) observa que os constituintes não absorveram todas as propostas, faltou sobretudo definir melhor o **financiamento**, e que o SUS nasceu de um **acordo entre conservadores e progressistas**. A participação privada, por exemplo, ficou garantida (CF, art. 199).",
  },
  fontes(S.cf196, S.cf197, S.cf198, S.l8080Art3, S.l8080Art7, S.l8142, S.carvAcordo),

  { type: "secao", title: "8. O que foi a Reforma? Leituras diferentes" },
  {
    type: "texto",
    text: "Os historiadores discordam sobre o sentido da Reforma, e muitos deles foram também atores dela. Paiva e Teixeira resumem quatro leituras; a prova pode pedir que você as reconheça, não que escolha uma.",
  },
  {
    type: "esquema",
    spec: { kind: "rs-interpretacoes" },
    caption:
      "Ruptura, continuidade, um processo em cinco níveis ou uma reforma inconclusa: quatro leituras resumidas por Paiva e Teixeira (2014).",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "A leitura de Paim",
    text: "Paim (2008) separa o movimento do sistema que dele resultou e lê a Reforma em cinco níveis: **ideia, proposta, projeto, movimento e processo**. Para ele, a Reforma não transformou a sociedade como esperava, mas difundiu o **direito à saúde** como parte da cidadania.",
  },
  fontes(S.ptLeituras),

  { type: "secao", title: "9. O que isso explica na UBS de hoje" },
  {
    type: "texto",
    text: "O conselho municipal de saúde, a conferência a cada quatro anos e a presença de usuários em metade dos assentos são a forma legal da **participação** que a Reforma reivindicava. Na visita à UBS, procure saber se existe conselho local ou gestor e quem participa: é material para o diário de campo e para o diagnóstico do PIC.",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Correlações",
    text: "**Humanidades médicas:** a ideia de saúde como direito de cidadania. **AES 1 e epidemiologia:** os determinantes sociais (Lei 8.080, art. 3º) voltam na aula de desigualdades. **PIC:** a participação comunitária não é enfeite do projeto; é diretriz constitucional (art. 198, III).",
  },
  fontes(S.l8142, S.cf198, S.l8080Art3),

  { type: "secao", title: "10. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A 8ª Conferência criou o SUS.”** Errado: a conferência **propôs**; o SUS foi criado pela **Constituição de 1988** e organizado pelas **Leis 8.080 e 8.142 de 1990**.",
      "**“A Reforma Sanitária começou com a Constituinte.”** Errado: as narrativas situam a origem na segunda metade dos anos **1970** (Cebes, 1976; Abrasco, 1979), com raízes anteriores.",
      "**“AIS, SUDS e SUS são a mesma coisa.”** Errado: AIS e SUDS foram estratégias dos anos 1980 dentro do sistema antigo; o SUS é o sistema da Constituição.",
      "**“A 8ª Conferência foi uma reunião de técnicos do governo.”** Errado: foi marcada pela presença da sociedade, com quase cinco mil participantes e cerca de mil delegados indicados por instituições e organizações.",
      "**“Todas as propostas da Reforma entraram na Constituição.”** Errado: o financiamento ficou mal definido e o sistema nasceu de um acordo; o privado, por exemplo, continua livre e pode ser complementar.",
    ],
  },
  fontes(S.ptOitava, S.ptOrigem, S.ptCrise, S.carvAcordo),

  {
    type: "caderno",
    title: "Reforma Sanitária: para o caderno",
    lines: [
      "Reforma Sanitária = movimento e processo; SUS = sistema criado pela CF",
      "Antes: duplicidade previdência (formais) × saúde pública (pobres, rural)",
      "1976: Cebes (Saúde em Debate) e Piass (APS no interior)",
      "1979: Abrasco; 1º Simpósio na Câmara (documento do Cebes e IMS/UERJ)",
      "Propostas: direito universal, intersetorial, Estado regulador,",
      "  descentralizar/regionalizar/hierarquizar, participação, unificar",
      "Atores: movimento popular, médico, academia, técnicos no Estado, prefeituras",
      "1980: 7ª CNS (serviços básicos); crise da previdência; Conasp; AIS",
      "1986: 8ª CNS — ~5 mil participantes, ~1 mil delegados",
      "  Temas: direito/dever; reformular o sistema; financiamento",
      "1987: SUDS · 1988: CF arts. 196–200 · 1990: Leis 8.080 e 8.142",
      "Leituras: ruptura (Oliveira) × continuidade (Campos) × 5 níveis (Paim) × inconclusa (Fleury)",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual era a “duplicidade” do sistema de saúde que a Reforma queria superar?",
        a: "A separação entre a medicina previdenciária, para trabalhadores formais, e a saúde pública do Ministério da Saúde, voltada aos pobres e às zonas rurais, com ações preventivas.",
        sources: toSourceRefs([S.ptSistema]),
      },
      {
        q: "Quando e por quem o Cebes foi criado, e com que objetivo principal?",
        a: "Em julho de 1976, por sanitaristas da Universidade de São Paulo, para editar a revista Saúde em Debate.",
        sources: toSourceRefs([S.ptOrigem]),
      },
      {
        q: "O que foi o Piass?",
        a: "O Programa de Interiorização de Ações de Saúde e Saneamento (1976), que expandia a atenção primária no interior, com pessoal auxiliar local, buscando regionalizar e hierarquizar a assistência.",
        sources: toSourceRefs([S.ptOrigem]),
      },
      {
        q: "Cite quatro princípios do documento aprovado no simpósio de 1979.",
        a: "Direito universal à saúde; caráter intersetorial dos determinantes; Estado regulador do mercado; descentralização, regionalização e hierarquização; participação popular e controle democrático; integração entre saúde previdenciária e saúde pública.",
        sources: toSourceRefs([S.ptSimposio]),
      },
      {
        q: "O que foram as Ações Integradas de Saúde?",
        a: "Medidas dos técnicos do INAMPS, nos anos 1980, para reduzir gastos com o privado e ampliar o público, interligando as redes federal, estadual e municipal com regionalização e hierarquização.",
        sources: toSourceRefs([S.ptCrise]),
      },
      {
        q: "Quais foram os três temas da 8ª Conferência Nacional de Saúde?",
        a: "Saúde como dever do Estado e direito do cidadão; reformulação do sistema nacional de saúde; financiamento do setor.",
        sources: toSourceRefs([S.ptOitava]),
      },
      {
        q: "Qual o tamanho aproximado da 8ª Conferência?",
        a: "Quase cinco mil participantes nas plenárias, cerca de mil deles delegados.",
        sources: toSourceRefs([S.ptOitava]),
      },
      {
        q: "Em que dispositivo a proposta de participação popular virou norma?",
        a: "Na Constituição, art. 198, III (participação da comunidade), e na Lei 8.142, art. 1º (conferências e conselhos de saúde).",
        sources: toSourceRefs([S.cf198, S.l8142]),
      },
      {
        q: "Qual a leitura de Paim sobre a Reforma Sanitária?",
        a: "Um fenômeno em cinco níveis (ideia, proposta, projeto, movimento e processo) que não fez a transformação esperada, mas difundiu o direito à saúde como parte da cidadania.",
        sources: toSourceRefs([S.ptLeituras]),
      },
      {
        q: "Por que se diz que o SUS nasceu de um acordo?",
        a: "Porque os constituintes não absorveram todas as propostas: o financiamento ficou mal definido e o sistema resultou de acordo entre conservadores e progressistas, segundo Carvalho (2013).",
        sources: toSourceRefs([S.carvAcordo]),
      },
    ],
  },
];

export const susApsReformaSanitaria: Lesson = {
  areaId: "sus-aps",
  axisId: "reforma-sanitaria",
  lead: "Do Cebes à 8ª Conferência: o movimento que propôs trocar um sistema dividido por um sistema único, público e com participação.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-historia-politicas-saude",
      why: "O sistema antigo, da caixa de 1923 ao INAMPS",
    },
  ],
  sources: REFORMA_SRC,
};
