import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 1): a história das políticas públicas de saúde no
 * Brasil, da caixa de aposentadoria dos ferroviários (1923) à extinção do
 * INAMPS (1993). A pergunta que organiza a aula é sempre a mesma: quem tinha
 * direito à assistência, quem pagava e quem prestava o serviço.
 *
 * Fontes: o texto oficial de cada norma, lido no Planalto em 12/12/2026
 * (registros em books.ts, com a vigência na nota), e um artigo revisado por
 * pares da SciELO (Carvalho, 2013) só para o contexto que nenhuma norma
 * registra: a filantropia, o Sesp, as AIS e a 8ª Conferência. Atos oficiais
 * não têm página: a citação é o dispositivo (`locator`). Os trechos entre
 * aspas são curtos e literais; o resto está em palavras próprias.
 *
 * A Reforma Sanitária e a 8ª Conferência têm aula própria (eixo
 * `reforma-sanitaria`); aqui entram só como ponte para 1988.
 */

const norma = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

const carvalho = (section: string, locator: string): Provenance => ({
  book: "carvalho-2013-saude-publica-no-brasil",
  section,
  locator,
});

export const HISTORIA_SRC = {
  // Contexto (artigo)
  carvFilantropia: carvalho("Antecedentes: filantropia e ações do Estado", "seção inicial"),
  carvSesp: carvalho("Sesp e Piass", "seção inicial"),
  carvAtores: carvalho("Os protagonistas da Reforma Sanitária", "movimentos e prefeituras"),
  carvAis: carvalho("AIS, SUDS e VIII Conferência", "seção inicial, parágrafos finais"),
  hochman: {
    book: "hochman-2011-vacinacao-variola",
    section: "A varíola e sua erradicação no Brasil",
    locator: "introdução e seção sobre a Primeira República",
  },
  oliveiraIaps: {
    book: "oliveira-1999-iapb-sindicato",
    section: "Institutos por categoria e por setor; o IAPB",
    locator: "seções iniciais",
  },
  oliveiraLops: {
    book: "oliveira-1999-iapb-sindicato",
    section: "Tentativas de unificação e a LOPS",
    locator: "seção sobre a unificação",
  },
  dl3832: norma("decreto-lei-3832-1941", "Associados do IAPM", "art. 1º"),

  // 1923-1937
  eloyArt1: norma("decreto-4682-1923-eloy-chaves", "Criação das caixas", "art. 1º"),
  eloyArt2: norma("decreto-4682-1923-eloy-chaves", "Quem é empregado", "art. 2º"),
  eloyArt3: norma("decreto-4682-1923-eloy-chaves", "Fundos da caixa", "art. 3º"),
  eloyArt9: norma("decreto-4682-1923-eloy-chaves", "Direitos dos contribuintes", "art. 9º"),
  l159Art1: norma("lei-159-1935", "Contribuição igual e obrigatória", "art. 1º"),
  l159Art2: norma("lei-159-1935", "Contribuição dos empregados", "art. 2º, caput e § 1º"),
  l159Art3: norma("lei-159-1935", "Contribuição dos empregadores", "art. 3º"),
  l378: norma("lei-378-1937", "Ministério da Educação e Saúde", "arts. 1º e 2º"),

  // 1953-1977
  l1920: norma("lei-1920-1953", "Criação do Ministério da Saúde", "arts. 1º e 2º"),
  lops: norma("lei-3807-1960-lops", "Finalidade e segurados", "arts. 1º e 2º"),
  dl72: norma("decreto-lei-72-1966", "Unificação dos institutos", "arts. 1º, 2º e 4º"),
  l6229: norma("lei-6229-1975", "Sistema Nacional de Saúde", "art. 1º, I e II"),
  l6439Sinpas: norma("lei-6439-1977-sinpas", "SINPAS e suas entidades", "arts. 1º, 3º e 4º"),
  l6439Inamps: norma("lei-6439-1977-sinpas", "Programas do INAMPS", "art. 6º, I a IV"),

  // 1987-1993
  suds: norma("decreto-94657-1987-suds", "Criação do SUDS", "arts. 1º e 2º"),
  cf194: norma("constituicao-federal-1988", "Seguridade social", "art. 194"),
  cf196: norma("constituicao-federal-1988", "Direito à saúde", "art. 196"),
  cf198: norma("constituicao-federal-1988", "Sistema único e diretrizes", "art. 198, I a III"),
  cf198p1: norma("constituicao-federal-1988", "Financiamento do SUS", "art. 198, § 1º"),
  cf199: norma("constituicao-federal-1988", "Iniciativa privada", "art. 199, caput, §§ 1º e 2º"),
  ec140: norma(
    "emenda-constitucional-140-2026",
    "Agentes comunitários e de endemias",
    "art. 1º (art. 198, IV, §§ 4º-A e 4º-B da CF)",
  ),
  d99060: norma("decreto-99060-1990", "INAMPS no Ministério da Saúde", "art. 1º"),
  l8080Art2: norma("lei-8080-1990", "A saúde como direito", "art. 2º"),
  l8080Art4: norma("lei-8080-1990", "O que é o SUS", "art. 4º, caput e § 2º"),
  l8080Art7: norma("lei-8080-1990", "Princípios", "art. 7º, I, IV e VII"),
  l8080Art9: norma("lei-8080-1990", "Direção única", "art. 9º"),
  l8142: norma("lei-8142-1990", "Conferências e conselhos", "art. 1º, §§ 1º a 4º"),
  l8689: norma("lei-8689-1993", "Extinção do INAMPS", "art. 1º e parágrafo único"),
} as const satisfies Record<string, Provenance>;

const S = HISTORIA_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "Até 1988, ter direito a ser atendido dependia, na maior parte dos casos, de **contribuir para a previdência**: era o vínculo de trabalho que abria a porta. A Constituição de 1988 inverteu a lógica: a saúde passou a ser **direito de todos e dever do Estado**, e o atendimento deixou de depender da carteira de trabalho.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "As três perguntas de cada período",
    text: "Para qualquer data da linha do tempo, responda: **quem tinha direito**, **quem pagava** e **quem prestava** o serviço. É assim que a prova pede para comparar períodos, e é assim que as respostas ficam lógicas, não decoradas.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-linha-tempo" },
    caption:
      "Os marcos desta aula. Cada data é de uma norma lida no texto oficial; a 8ª Conferência (1986) fica na aula de Reforma Sanitária.",
  },

  { type: "secao", title: "1. Antes das caixas: caridade e campanhas" },
  {
    type: "texto",
    text: "No fim do século XIX e no começo do XX, quem adoecia e não podia pagar dependia da **filantropia**, muitas vezes religiosa: instituições e médicos atendiam por caridade. O Estado agia em situações coletivas, como **epidemias**, saneamento e vacinação (a grande campanha contra a varíola no Rio de Janeiro é o exemplo clássico), e cuidava de algumas doenças, como a doença mental, a hanseníase e a tuberculose.",
  },
  {
    type: "subsecao",
    title: "Oswaldo Cruz e a Revolta da Vacina",
  },
  {
    type: "texto",
    text: "No governo Rodrigues Alves, o médico **Oswaldo Cruz** dirigiu a saúde pública federal (de 1903 a 1909) e comandou campanhas contra a febre amarela, a varíola e a peste bubônica no Rio de Janeiro, então capital. Em 1904, a cidade registrou quase **sete mil casos de varíola**. Oswaldo Cruz levou ao Congresso o projeto que restabelecia a **vacinação obrigatória**, aprovado em **outubro de 1904** depois de debates acalorados. A lei trazia cláusulas duras: multa para quem recusasse e exigência de atestado de vacina para matrícula escolar, emprego público, casamento e viagem, além da entrada dos serviços de saúde nas casas.",
  },
  {
    type: "texto",
    text: "Entre **10 e 16 de novembro de 1904**, a **Revolta da Vacina** parou a cidade, com estado de sítio e repressão. Os historiadores lembram que a revolta juntou motivos diferentes, e não só a vacina. Ainda assim, as campanhas iniciadas em 1904 tiveram papel importante na queda dos casos de varíola nas décadas seguintes.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Modelo campanhista",
    text: "É o nome que se dá a esse jeito de fazer saúde pública: **campanhas** dirigidas a uma doença, com medidas obrigatórias e, muitas vezes, **autoritárias**. A lição para a UBS de hoje é que medida de saúde imposta sem diálogo gera resistência; o SUS escolheu a **participação** como diretriz.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Saúde pública × assistência médica",
    text: "Guarde a separação que atravessa toda a história até o SUS: de um lado, a **saúde pública** (ações coletivas, campanhas, controle de doenças), tarefa do Estado; de outro, a **assistência médica individual**, que era da caridade, do bolso de quem podia pagar e, a partir de 1923, da previdência.",
  },
  fontes(S.carvFilantropia, S.hochman),

  { type: "secao", title: "2. 1923: as caixas dos ferroviários" },
  {
    type: "texto",
    text: "O Decreto nº 4.682, de 24 de janeiro de 1923, conhecido como **Lei Eloy Chaves**, criou uma **caixa de aposentadoria e pensões em cada empresa de estrada de ferro** do país. Note a unidade: era **uma caixa por empresa**, não um sistema nacional. Contavam como empregados tanto os mensalistas quanto os diaristas de serviço permanente (mais de seis meses contínuos na mesma empresa).",
  },
  {
    type: "tabela",
    caption: "O que a caixa de 1923 garantia ao ferroviário que contribuía (art. 9º)",
    head: ["Benefício", "Para quem"],
    rows: [
      ["socorros médicos em caso de doença", "o empregado e a família que morasse com ele"],
      ["medicamentos a preço especial", "o empregado contribuinte"],
      ["aposentadoria (ordinária ou por invalidez)", "o empregado contribuinte"],
      ["pensão", "os herdeiros, em caso de morte"],
    ],
  },
  {
    type: "esquema",
    spec: { kind: "sus-financiamento-caixas" },
    caption:
      "De onde vinha o dinheiro: em 1923, empregado, empresa e um acréscimo nas tarifas; em 1935, contribuição igual de empregado, empregador e União; no SUS, orçamento público dos três entes.",
  },
  {
    type: "texto",
    text: "O dinheiro vinha de três fontes principais: **3% do salário** do empregado, **1% da renda bruta** da empresa e um **acréscimo de 1,5% nas tarifas** da ferrovia, além de joias, multas e juros. Repare no que isso significa: a assistência médica nasce como **benefício do trabalhador que contribui**, e não como direito de quem precisa.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Não é o começo do SUS",
    text: "A caixa de 1923 não era pública nem universal: era um fundo de uma empresa, para os empregados dela. O que ela inaugura é o **modelo previdenciário** de assistência, que vai durar até 1990.",
  },
  fontes(S.eloyArt1, S.eloyArt2, S.eloyArt3, S.eloyArt9, S.carvFilantropia),

  { type: "secao", title: "3. Anos 1930: institutos, caixas e dois ministérios" },
  {
    type: "texto",
    text: "Depois de 1930, no governo Vargas, surgem os **institutos de aposentadoria e pensões (IAPs)**. A diferença para as caixas está na unidade: a caixa era **de uma empresa**; o instituto reunia **uma categoria profissional** inteira em todo o país, como os **marítimos** (IAPM, regido pelo Decreto 22.872, de 29 de junho de 1933), os comerciários e os **bancários** (IAPB, criado pelo Decreto 24.615, de 9 de julho de 1934). O dos **industriários** (IAPI) rompeu com a divisão por categoria e juntou todo um setor econômico.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Previdência desigual",
    text: "Cada instituto tinha seus benefícios e sua capacidade de pagar. A assistência médica, nos primeiros decretos, era opcional (o IAPB “poderá manter” serviços médicos), e a qualidade dependia da força de cada categoria. Isso **reforçava desigualdades** entre trabalhadores, e quem não tinha categoria organizada nem emprego formal ficava de fora.",
  },
  {
    type: "texto",
    text: "A Lei nº 159, de 30 de dezembro de 1935, mostra como eram custeados: a contribuição de **empregados, empregadores e União** devia ser **igual e obrigatória**. O empregado pagava de **3% a 8%** do salário, conforme a situação de cada instituto ou caixa, e o percentual era fixado pelo ministro do Trabalho, Indústria e Comércio; o empregador entrava com uma quota igual à dos seus empregados.",
  },
  {
    type: "texto",
    text: "Enquanto a previdência ficava com o Ministério do Trabalho, a saúde pública estava em outro lugar. A Lei nº 378, de 13 de janeiro de 1937, rebatizou o Ministério da Educação e Saúde Pública como **Ministério da Educação e Saúde** e lhe deu a administração da educação, da **saúde pública** e da assistência médico-social. Duas estruturas, dois públicos: o segurado era assunto do Trabalho; a coletividade, da Saúde.",
  },
  fontes(S.oliveiraIaps, S.dl3832, S.l159Art1, S.l159Art2, S.l159Art3, S.l378, S.carvFilantropia),

  { type: "secao", title: "4. 1953 a 1966: Ministério da Saúde, LOPS e INPS" },
  {
    type: "lista",
    items: [
      "**1953 · Ministério da Saúde.** A Lei nº 1.920, de 25 de julho de 1953, criou o Ministério da Saúde, encarregado dos problemas da saúde humana, e o antigo ministério passou a se chamar Ministério da Educação e Cultura.",
      "**1960 · LOPS.** A Lei nº 3.807, de 26 de agosto de 1960 (Lei Orgânica da Previdência Social), reuniu as regras da previdência. Ela definia como segurados todos os que exerciam emprego ou atividade remunerada no país, com exceções, e incluía entre as finalidades a prestação de serviços de proteção à saúde. Sem unificar os institutos, **uniformizou contribuições e benefícios** e deu a cada instituto uma administração com número igual de empregados, empregadores e governo. O Planalto registra que a LOPS foi revogada pela Lei nº 15.257, de 2025.",
      "**1966 · INPS.** O Decreto-Lei nº 72, de 21 de novembro de 1966, **unificou os institutos de aposentadoria e pensões** no **Instituto Nacional de Previdência Social (INPS)**, autarquia da União dirigida por um presidente indicado pelo ministro do Trabalho e Previdência Social. O decreto-lei foi editado com base no Ato Institucional nº 2.",
    ],
  },
  {
    type: "esquema",
    spec: { kind: "sus-caixas-inamps" },
    caption:
      "A assistência médica previdenciária muda de nome e de tamanho, mas, até 1990, o direito continua sendo do contribuinte e da família dele.",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Um modelo à parte: o Sesp",
    text: "Durante a Segunda Guerra, para atender populações ligadas à extração de borracha e manganês, foram criados os **Serviços Especiais de Saúde Pública (Sesp)**, com apoio dos Estados Unidos, depois transformados em fundação. Juntavam atenção à saúde e saneamento, com equipe multiprofissional, e foram muitas vezes o único serviço de saúde no Norte e no Nordeste.",
  },
  fontes(S.l1920, S.lops, S.oliveiraLops, S.dl72, S.carvSesp),

  { type: "secao", title: "5. 1975 e 1977: Sistema Nacional de Saúde e INAMPS" },
  {
    type: "texto",
    text: "A Lei nº 6.229, de 17 de julho de 1975, chamou de **Sistema Nacional de Saúde** o conjunto de serviços públicos e privados de saúde e **dividiu o trabalho em lei**: o **Ministério da Saúde** formulava a política nacional e cuidava sobretudo das ações de **interesse coletivo**; o **Ministério da Previdência e Assistência Social** cuidava principalmente do **atendimento médico-assistencial individualizado**. A Lei 8.080 revogou essa lei em 1990.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-dois-ministerios" },
    caption:
      "A divisão de 1975 entre Saúde (coletivo) e Previdência (individual) e o que a substituiu: uma direção única em cada esfera de governo.",
  },
  {
    type: "texto",
    text: "Dois anos depois, a Lei nº 6.439, de 1º de setembro de 1977, instituiu o **SINPAS** (Sistema Nacional de Previdência e Assistência Social) e **criou o INAMPS**, o Instituto Nacional de Assistência Médica da Previdência Social. A previdência ficou separada em entidades: o INPS concedia os benefícios em dinheiro; o INAMPS prestava a **assistência médica**.",
  },
  {
    type: "tabela",
    caption: "Os programas de assistência médica do INAMPS (Lei 6.439/1977, art. 6º)",
    head: ["Programa", "A quem se destinava"],
    rows: [
      ["trabalhadores urbanos", "segurados do INPS e dependentes"],
      [
        "servidores do Estado",
        "funcionários públicos civis da União, autarquias e DF, e dependentes",
      ],
      ["rurais", "trabalhadores e empregadores rurais"],
      [
        "programas especiais",
        "serviços da LBA e população carente de certas regiões, **beneficiária ou não**, por convênio",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Nuance que cai em prova",
    text: "A regra do INAMPS era atender o **segurado e seus dependentes**, mas a própria lei previa **programas especiais** para populações carentes de certas regiões, fossem ou não beneficiárias. Por isso, “o INAMPS só atendia quem tinha carteira” é verdade como regra geral, não como afirmação absoluta.",
  },
  fontes(S.l6229, S.l6439Sinpas, S.l6439Inamps),

  { type: "secao", title: "6. Anos 1980: AIS e SUDS, a ponte para o sistema único" },
  {
    type: "texto",
    text: "Na crise da previdência dos anos 1980, aproximaram-se o INAMPS e os serviços públicos de estados e municípios nas **Ações Integradas de Saúde (AIS)**: a previdência repassava recursos para que estados e municípios prestassem cuidados, sobretudo ambulatoriais e primários. As AIS também pediam **conselhos de saúde com participação comunitária** como condição de adesão.",
  },
  {
    type: "texto",
    text: "Em 20 de julho de 1987, o Decreto nº 94.657 criou o **SUDS** (Programa de Desenvolvimento de Sistemas Unificados e Descentralizados de Saúde nos Estados), com o objetivo de consolidar e aprimorar as ações integradas de saúde. As instruções eram dos ministros da **Saúde** e da **Previdência**, em ato conjunto quando a matéria fosse dos dois. O SUDS durou até a implantação do SUS, no começo dos anos 1990; o decreto foi revogado em 05/09/1991.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Pense no SUDS como ensaio",
    text: "Unificar (Saúde + Previdência) e descentralizar (para os estados): as duas palavras do nome do SUDS são as que a Constituição vai transformar em regra do sistema único.",
  },
  {
    type: "texto",
    text: "Na mesma década, movimentos populares, universidades, partidos e prefeituras construíram o projeto da **Reforma Sanitária**, referendado na **VIII Conferência Nacional de Saúde (1986)**, em Brasília, com cerca de cinco mil participantes. Essa história tem aula própria; aqui basta saber que foi ela que levou a proposta de sistema universal à Constituinte.",
  },
  fontes(S.carvAis, S.carvAtores, S.suds),

  { type: "secao", title: "7. 1988: a Constituição muda a pergunta" },
  {
    type: "texto",
    text: "A Constituição de 1988 colocou a saúde dentro da **seguridade social**, ao lado da previdência e da assistência social (art. 194). O art. 196 é a frase que resume a virada: “A saúde é direito de todos e dever do Estado”, garantida por **políticas sociais e econômicas** que reduzam o risco de doença e pelo **acesso universal e igualitário** às ações de promoção, proteção e recuperação.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-acesso-antes-depois" },
    caption:
      "Antes de 1988, a porta de entrada dependia do vínculo de trabalho ou da renda; depois, todos têm o SUS, e o privado participa de forma complementar.",
  },
  {
    type: "lista",
    items: [
      "**Art. 198:** as ações e os serviços públicos formam uma **rede regionalizada e hierarquizada** e um **sistema único**, com as diretrizes de **descentralização** (direção única em cada esfera), **atendimento integral** (prioridade para a prevenção, sem prejuízo da assistência) e **participação da comunidade**.",
      "**Art. 198, § 1º:** o SUS é financiado com recursos do orçamento da seguridade social, da União, dos estados, do DF e dos municípios, além de outras fontes.",
      "**Art. 199:** a assistência à saúde é livre à iniciativa privada; as instituições privadas podem participar do SUS **de forma complementar**, por contrato de direito público ou convênio, com **preferência às filantrópicas** e sem fins lucrativos.",
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "O art. 198 mudou em 2026",
    text: "A **Emenda Constitucional nº 140, de 16/10/2026**, acrescentou ao art. 198 o **inciso IV**: a atuação **obrigatória e permanente** de agentes comunitários de saúde e de agentes de combate às endemias, atividade essencial ao SUS e exclusiva de Estado. A mesma emenda proibiu a contratação temporária ou terceirizada desses agentes, salvo em emergência de saúde pública (§ 4º-A). Material antigo fala em “três diretrizes”: o texto vigente tem quatro incisos.",
  },
  fontes(S.cf194, S.cf196, S.cf198, S.cf198p1, S.cf199, S.ec140),

  { type: "secao", title: "8. 1990 a 1993: as leis do SUS e o fim do INAMPS" },
  {
    type: "etapas",
    items: [
      {
        title: "mar. 1990",
        text: "Decreto 99.060: o INAMPS deixa a Previdência e passa a se vincular ao **Ministério da Saúde**.",
      },
      {
        title: "set. 1990",
        text: "Lei 8.080: a saúde como direito fundamental; o SUS como o conjunto de ações e serviços públicos; o privado, complementar.",
      },
      {
        title: "dez. 1990",
        text: "Lei 8.142: **conferências e conselhos de saúde** em cada esfera de governo, com usuários em representação paritária.",
      },
      {
        title: "jul. 1993",
        text: "Lei 8.689: o INAMPS é **extinto**, e suas funções passam às instâncias federal, estadual e municipal do SUS.",
      },
    ],
  },
  {
    type: "texto",
    text: "A Lei nº 8.080, de 19 de setembro de 1990, diz que a saúde é **direito fundamental** do ser humano e que o dever do Estado **não exclui** o das pessoas, da família, das empresas e da sociedade (art. 2º). Define o SUS como o conjunto de ações e serviços prestados por órgãos e instituições **públicas** das três esferas, com a iniciativa privada em caráter **complementar** (art. 4º), e dá a cada esfera uma **direção única**: o Ministério da Saúde na União e as secretarias de saúde nos estados, no DF e nos municípios (art. 9º).",
  },
  {
    type: "texto",
    text: "A Lei nº 8.142, de 28 de dezembro de 1990, criou em cada esfera duas instâncias colegiadas: a **Conferência de Saúde**, a cada quatro anos, para avaliar a situação de saúde e propor diretrizes; e o **Conselho de Saúde**, permanente e deliberativo, com governo, prestadores, profissionais e usuários. A representação dos usuários é **paritária** em relação ao conjunto dos demais segmentos.",
  },
  fontes(S.d99060, S.l8080Art2, S.l8080Art4, S.l8080Art9, S.l8142, S.l8689),

  { type: "secao", title: "9. O que essa história explica na UBS de hoje" },
  {
    type: "cartoes",
    items: [
      {
        title: "Ninguém pede carteira",
        blocks: [
          {
            type: "texto",
            text: "Na UBS, o atendimento não depende de vínculo de trabalho nem de contribuição: é a **universalidade** de acesso (Lei 8.080, art. 7º, I), oposta à lógica do segurado do INAMPS.",
          },
        ],
      },
      {
        title: "Hospital filantrópico no SUS",
        blocks: [
          {
            type: "texto",
            text: "Quando o município contrata leitos de um hospital filantrópico, está usando a regra do art. 199, § 1º: participação **complementar**, por contrato ou convênio, com preferência às filantrópicas.",
          },
        ],
      },
      {
        title: "O conselho local",
        blocks: [
          {
            type: "texto",
            text: "O conselho de saúde com usuários paritários vem da Lei 8.142; a ideia de conselho com participação da comunidade já aparecia nas AIS dos anos 1980.",
          },
        ],
      },
    ],
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na visita à UBS",
    text: "Pergunte a um usuário mais velho como era ser atendido antes do SUS e compare com o que ele vive hoje. A resposta costuma mostrar, numa conversa, a passagem do segurado para o cidadão — e é um bom material para o diário de campo.",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Correlações com outras unidades",
    text: "**Ética médica (HM I):** o princípio da igualdade da assistência, “sem preconceitos ou privilégios de qualquer espécie” (Lei 8.080, art. 7º, IV), é a versão legal da não discriminação do paciente. **Epidemiologia:** a lei manda usar a epidemiologia para definir prioridades e alocar recursos (art. 7º, VII), o que você vai ver de novo nos indicadores do território. **IC I:** as “Resoluções CNS” de ética em pesquisa são do Conselho Nacional de Saúde, o conselho da esfera federal, que a Lei 8.142 cita ao dar representação ao Conass e ao Conasems (art. 1º, § 3º).",
  },
  fontes(S.l8080Art7, S.cf199, S.l8142, S.carvAis),

  { type: "secao", title: "10. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A Lei Eloy Chaves criou a previdência pública nacional.”** Errado: criou uma caixa **em cada empresa** ferroviária, custeada por empregados, empresa e tarifas. A unificação nacional só vem com o INPS, em 1966.",
      "**“Antes de 1988, o Ministério da Saúde cuidava da assistência médica aos trabalhadores.”** Errado: em 1975 a lei deixava a assistência individual com a **Previdência** (depois, o INAMPS); o Ministério da Saúde ficava com as ações coletivas.",
      "**“O INAMPS foi extinto pela Constituição de 1988.”** Errado: a Constituição criou o sistema único; o INAMPS passou ao Ministério da Saúde em **1990** e só foi extinto pela **Lei 8.689/1993**.",
      "**“O SUS proíbe o setor privado.”** Errado: a assistência é **livre** à iniciativa privada, e o privado pode participar do SUS de forma **complementar**, por contrato ou convênio (CF, art. 199).",
      "**“O art. 198 tem três diretrizes.”** Desatualizado: desde a EC 140/2026 há um **inciso IV**, sobre a atuação obrigatória dos ACS e dos agentes de combate às endemias.",
    ],
  },
  fontes(S.eloyArt1, S.dl72, S.l6229, S.d99060, S.l8689, S.cf199, S.ec140),

  {
    type: "caderno",
    title: "História das políticas de saúde: para o caderno",
    lines: [
      "Pergunta-chave: quem tinha direito? quem pagava? quem prestava?",
      "Até 1923: filantropia + Estado nas epidemias e campanhas",
      "1903–1909 Oswaldo Cruz; out. 1904 vacina obrigatória; 10–16 nov. Revolta",
      "1923 Dec. 4.682 (Eloy Chaves): 1 caixa por ferrovia; 3% + 1% + tarifas",
      "Anos 30: IAPs por categoria (IAPM 1933, IAPB 1934); IAPI por setor",
      "1935 Lei 159: institutos e caixas; empregado = empregador = União",
      "1937 Lei 378: Min. da Educação e Saúde (saúde pública)",
      "1953 Lei 1.920: Ministério da Saúde",
      "1960 LOPS (Lei 3.807): regras da previdência; segurado = quem trabalha",
      "1966 DL 72: INPS unifica os institutos",
      "1975 Lei 6.229: MS = coletivo; Previdência = individual",
      "1977 Lei 6.439: SINPAS; INAMPS = assistência médica",
      "Anos 80: AIS → 1987 SUDS (Dec. 94.657)",
      "1988 CF: art. 194 seguridade; art. 196 direito de todos, dever do Estado",
      "Art. 198: rede regionalizada e hierarquizada; I a III + IV (EC 140/2026)",
      "Art. 199: privado livre; no SUS, complementar, preferência filantrópicas",
      "1990: Dec. 99.060 (INAMPS → MS); Lei 8.080; Lei 8.142",
      "1993 Lei 8.689: INAMPS extinto",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "O que a caixa criada em 1923 garantia ao ferroviário que contribuía?",
        a: "Socorros médicos para ele e para a família que morava com ele, medicamentos a preço especial, aposentadoria e pensão para os herdeiros.",
        sources: toSourceRefs([S.eloyArt9]),
      },
      {
        q: "Por que a Lei Eloy Chaves não é o início de um sistema público de saúde?",
        a: "Porque criava uma caixa por empresa ferroviária, só para os empregados que contribuíam, custeada por eles, pela empresa e por um acréscimo nas tarifas. A assistência era benefício do contribuinte, não direito de todos.",
        sources: toSourceRefs([S.eloyArt1, S.eloyArt3]),
      },
      {
        q: "Como a Lei 159/1935 dividia o custeio dos institutos e das caixas?",
        a: "Em contribuições iguais e obrigatórias de empregados, empregadores e União; o empregado pagava de 3% a 8% do salário.",
        sources: toSourceRefs([S.l159Art1, S.l159Art2]),
      },
      {
        q: "O que o Decreto-Lei 72/1966 fez com os institutos de aposentadoria e pensões?",
        a: "Unificou-os no Instituto Nacional de Previdência Social (INPS), autarquia da União.",
        sources: toSourceRefs([S.dl72]),
      },
      {
        q: "Como a Lei 6.229/1975 dividia o trabalho entre os ministérios?",
        a: "O Ministério da Saúde formulava a política nacional e cuidava das ações de interesse coletivo; o da Previdência e Assistência Social, do atendimento médico-assistencial individualizado.",
        sources: toSourceRefs([S.l6229]),
      },
      {
        q: "Qual entidade a Lei 6.439/1977 criou para a assistência médica e a quem ela atendia?",
        a: "O INAMPS, dentro do SINPAS. Atendia sobretudo segurados e dependentes (urbanos, servidores, rurais), com programas especiais para populações carentes de certas regiões, beneficiárias ou não.",
        sources: toSourceRefs([S.l6439Sinpas, S.l6439Inamps]),
      },
      {
        q: "O que foi o SUDS e por que é visto como ponte para o SUS?",
        a: "Programa criado pelo Decreto 94.657/1987 para consolidar as ações integradas de saúde, unificando e descentralizando serviços nos estados; unificação e descentralização viraram regras do sistema único.",
        sources: toSourceRefs([S.suds, S.carvAis]),
      },
      {
        q: "O que muda, em uma frase, com o art. 196 da Constituição?",
        a: "A saúde passa a ser direito de todos e dever do Estado, com acesso universal e igualitário, e deixa de depender da contribuição previdenciária.",
        sources: toSourceRefs([S.cf196]),
      },
      {
        q: "Quando e por qual norma o INAMPS foi extinto?",
        a: "Em 27 de julho de 1993, pela Lei 8.689; antes, em março de 1990, o Decreto 99.060 já o tinha vinculado ao Ministério da Saúde.",
        sources: toSourceRefs([S.l8689, S.d99060]),
      },
      {
        q: "O que a EC 140/2026 acrescentou ao art. 198 da Constituição?",
        a: "O inciso IV: a atuação obrigatória e permanente de agentes comunitários de saúde e de agentes de combate às endemias, atividade essencial ao SUS e exclusiva de Estado; e vedou a contratação temporária ou terceirizada deles, salvo emergência.",
        sources: toSourceRefs([S.ec140]),
      },
    ],
  },
];

export const susApsHistoriaPoliticas: Lesson = {
  areaId: "sus-aps",
  axisId: "historia-politicas-saude",
  lead: "Da caixa dos ferroviários ao direito de todos: como o Brasil passou da assistência ligada à contribuição para o SUS universal.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "iniciacao-cientifica-etica-humanos",
      why: "As Resoluções CNS de ética em pesquisa vêm do Conselho Nacional de Saúde",
    },
  ],
  sources: HISTORIA_SRC,
};
