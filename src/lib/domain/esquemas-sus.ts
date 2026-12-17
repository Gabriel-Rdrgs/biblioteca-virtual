/**
 * Os quadros e linhas do tempo das aulas de IESCG I (SUS e atenção primária).
 *
 * Diferente dos esquemas de célula e anatomia, desenhados um a um, estes são
 * dados: caixas numa grade, setas entre elas e notas, ou marcos numa linha do
 * tempo. O mesmo dado gera o desenho (components/topics/esquemas-sus) e a
 * descrição para quem não vê a imagem (describeSusFigure), então os dois
 * nunca dizem coisas diferentes. Cada texto vem de uma norma ou documento lido
 * para a aula; o dispositivo vai entre parênteses, como na aula.
 */

export type SusTone = "primary" | "gold" | "sage" | "accent" | "danger" | "sus" | "transicao";

export interface SusBox {
  readonly id: string;
  readonly col: number;
  readonly row: number;
  /** Quantas colunas a caixa ocupa (padrão 1). */
  readonly span?: number;
  readonly tone: SusTone;
  readonly title: string;
  /** Linhas já quebradas, curtas o bastante para a largura da coluna. */
  readonly lines?: readonly string[];
}

export interface SusGrade {
  readonly type: "grade";
  /** O nome acessível: começa com "Esquema d". */
  readonly title: string;
  /** O título escrito no alto do desenho. */
  readonly heading: string;
  readonly cols: number;
  readonly rows: number;
  /** Altura de cada linha da grade, em unidades do SVG. */
  readonly rowH: number;
  /** Alturas por linha, quando as linhas precisam de tamanhos diferentes. */
  readonly rowHeights?: readonly number[];
  readonly boxes: readonly SusBox[];
  /** Setas de uma caixa para outra, pelos ids. */
  readonly arrows?: readonly (readonly [string, string])[];
  readonly notes?: readonly string[];
}

export interface SusTimeline {
  readonly type: "linha";
  readonly title: string;
  readonly heading: string;
  readonly marcos: readonly {
    readonly ano: string;
    readonly texto: readonly [string, string];
    readonly tone: SusTone;
  }[];
  readonly legend: readonly { readonly tone: SusTone; readonly label: string }[];
}

export type SusFigure = SusGrade | SusTimeline;

const box = (
  id: string,
  col: number,
  row: number,
  tone: SusTone,
  title: string,
  lines: readonly string[] = [],
  span = 1,
): SusBox => ({ id, col, row, tone, title, lines, span });

export const SUS_FIGURES = {
  // ------------------------------------------------ Reforma Sanitária (T1)
  "rs-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da Reforma Sanitária, de 1976 a 1990",
    heading: "da oposição à ditadura à lei orgânica: 1976 a 1990",
    marcos: [
      { ano: "1976", texto: ["Cebes e", "Piass"], tone: "gold" },
      { ano: "1979", texto: ["Abrasco e 1º", "Simpósio na Câmara"], tone: "gold" },
      { ano: "1980", texto: ["7ª Conferência:", "serviços básicos"], tone: "sage" },
      { ano: "1985", texto: ["fim do regime;", "8ª convocada"], tone: "sage" },
      { ano: "1986", texto: ["8ª Conferência", "Nacional de Saúde"], tone: "transicao" },
      { ano: "1987", texto: ["SUDS nos", "estados"], tone: "transicao" },
      { ano: "1988", texto: ["Constituição:", "art. 196 a 200"], tone: "sus" },
      { ano: "1990", texto: ["Leis 8.080", "e 8.142"], tone: "sus" },
    ],
    legend: [
      { tone: "gold", label: "movimento e academia" },
      { tone: "sage", label: "Estado" },
      { tone: "transicao", label: "ponte" },
      { tone: "sus", label: "SUS" },
    ],
  },
  "rs-atores": {
    type: "grade",
    title: "Esquema dos atores da Reforma Sanitária",
    heading: "quem fez a Reforma Sanitária",
    cols: 3,
    rows: 4,
    rowH: 84,
    boxes: [
      box("pop", 0, 0, "gold", "Movimento popular", [
        "periferias, Igreja, militância",
        "de esquerda: controle social",
      ]),
      box("med", 1, 0, "gold", "Movimento médico", [
        "greves e sindicatos: trabalho",
        "e democratização",
      ]),
      box("acad", 2, 0, "gold", "Academia", ["Cebes (1976), Abrasco (1979):", "a saúde coletiva"]),
      box("est", 0, 1, "sage", "Sanitaristas no Estado", [
        "Piass (1976), Conasp,",
        "Ações Integradas",
      ]),
      box("pref", 1, 1, "sage", "Prefeituras", [
        "movimento municipalista:",
        "saúde para toda a população",
      ]),
      box("int", 2, 1, "sage", "Agências internacionais", [
        "OMS e Opas: atenção primária,",
        "Alma-Ata (1978)",
      ]),
      box(
        "cns",
        0,
        2,
        "transicao",
        "8ª Conferência Nacional de Saúde (1986)",
        ["fortalecer o público, cobrir todos, unificar previdência e saúde pública"],
        3,
      ),
      box(
        "cf",
        0,
        3,
        "sus",
        "Constituinte: saúde como direito de todos e sistema único (1988)",
        [],
        3,
      ),
    ],
    arrows: [
      ["est", "cns"],
      ["pref", "cns"],
      ["int", "cns"],
      ["cns", "cf"],
    ],
  },
  "rs-propostas-lei": {
    type: "grade",
    title: "Esquema das propostas da Reforma Sanitária e de onde viraram norma",
    heading: "o que se pediu (1979 e 1986) e onde virou texto legal",
    cols: 2,
    rows: 6,
    rowH: 52,
    boxes: [
      box("p1", 0, 0, "gold", "direito universal à saúde"),
      box("n1", 1, 0, "sus", "CF, art. 196"),
      box("p2", 0, 1, "gold", "unir previdência e saúde pública"),
      box("n2", 1, 1, "sus", "CF, art. 198: sistema único"),
      box("p3", 0, 2, "gold", "descentralizar, regionalizar, hierarquizar"),
      box("n3", 1, 2, "sus", "CF, art. 198, I; Lei 8.080, art. 7º, IX"),
      box("p4", 0, 3, "gold", "participação popular"),
      box("n4", 1, 3, "sus", "CF, art. 198, III; Lei 8.142, art. 1º"),
      box("p5", 0, 4, "gold", "determinantes intersetoriais"),
      box("n5", 1, 4, "sus", "CF, art. 196; Lei 8.080, art. 3º"),
      box("p6", 0, 5, "gold", "Estado regula o mercado de saúde"),
      box("n6", 1, 5, "sus", "CF, art. 197: regulamentar e fiscalizar"),
    ],
    arrows: [
      ["p1", "n1"],
      ["p2", "n2"],
      ["p3", "n3"],
      ["p4", "n4"],
      ["p5", "n5"],
      ["p6", "n6"],
    ],
  },
  "rs-8cns": {
    type: "grade",
    title: "Esquema da 8ª Conferência Nacional de Saúde",
    heading: "a 8ª Conferência Nacional de Saúde (Brasília, 1986)",
    cols: 3,
    rows: 3,
    rowH: 92,
    boxes: [
      box(
        "conv",
        0,
        0,
        "sage",
        "Convocação e tamanho",
        [
          "convocada em julho de 1985, a pedido do Ministério da Saúde;",
          "cerca de 5 mil participantes e perto de mil delegados",
        ],
        3,
      ),
      box("t1", 0, 1, "gold", "Tema 1", ["saúde como dever do Estado", "e direito do cidadão"]),
      box("t2", 1, 1, "gold", "Tema 2", ["reformulação do sistema", "nacional de saúde"]),
      box("t3", 2, 1, "gold", "Tema 3", ["financiamento", "do setor"]),
      box(
        "res",
        0,
        2,
        "sus",
        "O que aprovou",
        [
          "fortalecer o setor público, estender a cobertura a todos",
          "e juntar previdência e saúde pública num sistema único",
        ],
        3,
      ),
    ],
    arrows: [
      ["t1", "res"],
      ["t2", "res"],
      ["t3", "res"],
    ],
  },
  "rs-interpretacoes": {
    type: "grade",
    title: "Esquema das leituras da Reforma Sanitária",
    heading: "o que foi a Reforma Sanitária? quatro leituras",
    cols: 2,
    rows: 2,
    rowH: 104,
    boxes: [
      box("oli", 0, 0, "gold", "Oliveira (1988): ruptura", [
        "projeto contra-hegemônico,",
        "democratizar o Estado e",
        "ampliar a consciência sanitária",
      ]),
      box("cam", 1, 0, "accent", "Campos (1988): continuidade", [
        "elite técnica ocupa o Estado",
        "e muda políticas sem mudar",
        "a estrutura do modelo",
      ]),
      box("pai", 0, 1, "sage", "Paim (2008): cinco níveis", [
        "ideia, proposta, projeto,",
        "movimento e processo; difundiu",
        "o direito à saúde",
      ]),
      box("fle", 1, 1, "danger", "Fleury (2009): inconclusa", [
        "não chegou a fazer",
        "da saúde um bem público;",
        "a reforma continua",
      ]),
    ],
    notes: ["leituras resumidas por Paiva e Teixeira (2014)"],
  },

  // ----------------------------------------- Princípios e diretrizes (T2)
  "sus-lei-x-classificacao": {
    type: "grade",
    title: "Esquema do que diz a lei e do que diz a classificação didática",
    heading: "o texto da lei e a classificação de manual",
    cols: 2,
    rows: 2,
    rowH: 112,
    boxes: [
      box("cf", 0, 0, "sus", "CF, art. 198: “diretrizes”", [
        "I descentralização, direção única",
        "II atendimento integral",
        "III participação da comunidade",
        "IV ACS e ACE (EC 140/2026)",
      ]),
      box("ms1", 1, 0, "sage", "Ministério: “princípios”", [
        "universalização",
        "equidade",
        "integralidade",
      ]),
      box("lei", 0, 1, "sus", "Lei 8.080, art. 7º: “princípios”", [
        "16 incisos: universalidade,",
        "integralidade, igualdade,",
        "participação, descentralização…",
      ]),
      box("ms2", 1, 1, "sage", "Ministério: “organizativos”", [
        "regionalização e hierarquização",
        "descentralização e comando único",
        "participação popular",
      ]),
    ],
    notes: [
      "esquerda: o que está escrito na lei; direita: como a página do SUS ensina",
      "“equidade” não está no art. 7º; aparece no Decreto 7.508 (art. 13, I)",
    ],
  },
  "sus-art7-mapa": {
    type: "grade",
    title: "Esquema dos dezesseis incisos do art. 7º da Lei 8.080, em grupos",
    heading: "os 16 incisos do art. 7º, agrupados pelo Atlas",
    cols: 3,
    rows: 2,
    rowH: 116,
    boxes: [
      box("ac", 0, 0, "primary", "Acesso", [
        "I universalidade",
        "IV igualdade, sem privilégios",
        "XII capacidade de resolução",
      ]),
      box("cu", 1, 0, "primary", "Cuidado", [
        "II integralidade",
        "III autonomia das pessoas",
        "XVI atenção humanizada (2025)",
      ]),
      box("in", 2, 0, "primary", "Informação", [
        "V informação a quem é atendido",
        "VI divulgar os serviços",
        "VII epidemiologia: prioridades",
      ]),
      box("ge", 0, 1, "sage", "Gestão", [
        "VIII participação",
        "IX descentralização",
        "XI recursos · XIII sem duplicar",
      ]),
      box("se", 1, 1, "sage", "Intersetorial", [
        "X integrar saúde,",
        "meio ambiente e",
        "saneamento básico",
      ]),
      box("pr", 2, 1, "danger", "Proteção (incluídos)", [
        "XIV mulheres e vítimas de",
        "violência doméstica",
        "XV crianças e jovens (2023)",
      ]),
    ],
    notes: ["os grupos são do Atlas, para estudar; a lei só numera"],
  },
  "sus-universal-igual-equidade": {
    type: "grade",
    title: "Esquema da universalidade, da igualdade e da equidade com exemplos de UBS",
    heading: "três palavras que a prova mistura",
    cols: 3,
    rows: 2,
    rowH: 104,
    boxes: [
      box("u", 0, 0, "primary", "Universalidade", [
        "acesso para todos, em todos",
        "os níveis de assistência",
        "(Lei 8.080, art. 7º, I)",
      ]),
      box("i", 1, 0, "primary", "Igualdade", [
        "assistência sem preconceitos",
        "ou privilégios de espécie alguma",
        "(Lei 8.080, art. 7º, IV)",
      ]),
      box("e", 2, 0, "sage", "Equidade", [
        "mais a quem precisa mais",
        "(página do SUS); acesso por",
        "risco (Dec. 7.508, arts. 11, 13)",
      ]),
      box("ue", 0, 1, "gold", "Na UBS", ["quem nunca teve carteira", "assinada é atendido"]),
      box("ie", 1, 1, "gold", "Na UBS", [
        "ninguém passa à frente por",
        "conhecer alguém da equipe",
      ]),
      box("ee", 2, 1, "gold", "Na UBS", [
        "o caso mais grave é atendido",
        "antes, depois a ordem de chegada",
      ]),
    ],
    arrows: [
      ["u", "ue"],
      ["i", "ie"],
      ["e", "ee"],
    ],
  },
  "sus-integralidade": {
    type: "grade",
    title: "Esquema da integralidade da assistência",
    heading: "integralidade: um conjunto articulado e contínuo",
    cols: 3,
    rows: 3,
    rowH: 84,
    boxes: [
      box(
        "def",
        0,
        0,
        "sus",
        "Lei 8.080, art. 7º, II",
        ["ações e serviços exigidos para cada caso, em todos os níveis de complexidade"],
        3,
      ),
      box("pc", 0, 1, "primary", "Preventivas e curativas", [
        "prevenir e tratar,",
        "não um ou outro",
      ]),
      box("ic", 1, 1, "primary", "Individuais e coletivas", [
        "a consulta e a ação",
        "no território",
      ]),
      box("nv", 2, 1, "primary", "Todos os níveis", [
        "da UBS ao hospital,",
        "sem o cuidado se perder",
      ]),
      box(
        "cf",
        0,
        2,
        "sage",
        "CF, art. 198, II",
        [
          "atendimento integral, com prioridade para as atividades preventivas,",
          "sem prejuízo dos serviços assistenciais",
        ],
        3,
      ),
    ],
    arrows: [
      ["def", "pc"],
      ["def", "ic"],
      ["def", "nv"],
    ],
  },
  "sus-diretrizes-cf": {
    type: "grade",
    title: "Esquema das diretrizes do art. 198 e das leis que as detalham",
    heading: "art. 198 da Constituição e onde cada diretriz se detalha",
    cols: 2,
    rows: 5,
    rowH: 58,
    boxes: [
      box("cap", 0, 0, "sus", "caput: rede regionalizada e hierarquizada, sistema único", [], 2),
      box("d1", 0, 1, "primary", "I descentralização, direção única"),
      box("l1", 1, 1, "sage", "Lei 8.080, arts. 7º, IX, e 9º"),
      box("d2", 0, 2, "primary", "II atendimento integral"),
      box("l2", 1, 2, "sage", "Lei 8.080, art. 7º, II"),
      box("d3", 0, 3, "primary", "III participação da comunidade"),
      box("l3", 1, 3, "sage", "Lei 8.142, art. 1º"),
      box("d4", 0, 4, "primary", "IV ACS e ACE obrigatórios"),
      box("l4", 1, 4, "sage", "EC 140/2026 (§§ 4º-A e 4º-B)"),
    ],
    arrows: [
      ["d1", "l1"],
      ["d2", "l2"],
      ["d3", "l3"],
      ["d4", "l4"],
    ],
  },

  "sus-campo-atuacao": {
    type: "grade",
    title: "Esquema do campo de atuação do SUS",
    heading: "o SUS faz muito mais do que consulta (CF, art. 200; Lei 8.080, art. 6º)",
    cols: 3,
    rows: 3,
    rowH: 96,
    boxes: [
      box("vig", 0, 0, "sus", "Vigilâncias", [
        "sanitária, epidemiológica",
        "e saúde do trabalhador",
        "(CF, art. 200, II)",
      ]),
      box("ins", 1, 0, "primary", "Insumos e produtos", [
        "controlar e fiscalizar;",
        "produzir medicamentos",
        "e imunobiológicos (I)",
      ]),
      box("ali", 2, 0, "primary", "Alimentos e água", [
        "fiscalizar alimentos, bebidas",
        "e água para consumo",
        "(VI)",
      ]),
      box("rh", 0, 1, "sage", "Formação", [
        "ordenar a formação de",
        "recursos humanos",
        "em saúde (III)",
      ]),
      box("san", 1, 1, "sage", "Saneamento e ambiente", [
        "saneamento básico (IV);",
        "proteger o ambiente,",
        "inclusive o do trabalho (VIII)",
      ]),
      box("cti", 2, 1, "sage", "Ciência e tóxicos", [
        "ciência, tecnologia e",
        "inovação (V); psicoativos,",
        "tóxicos, radioativos (VII)",
      ]),
      box(
        "lei",
        0,
        2,
        "gold",
        "Lei 8.080, art. 6º: também assistência terapêutica e farmacêutica, saúde bucal (2023)",
        [
          "sangue, nutrição, informação toxicológica (2023) e o Complexo Econômico-Industrial da Saúde (2026)",
        ],
        3,
      ),
    ],
  },

  // ------------------------- Organização, gestão e controle social (T2)
  "sus-portas-ras": {
    type: "grade",
    title: "Esquema das portas de entrada e da rede de atenção à saúde",
    heading: "por onde se entra no SUS e para onde se segue",
    cols: 4,
    rows: 3,
    rowH: 84,
    boxes: [
      box("aps", 0, 0, "sus", "Atenção primária", ["a UBS"]),
      box("urg", 1, 0, "primary", "Urgência", ["e emergência"]),
      box("psi", 2, 0, "primary", "Atenção", ["psicossocial"]),
      box("esp", 3, 0, "primary", "Especiais de", ["acesso aberto"]),
      box(
        "ref",
        0,
        1,
        "sage",
        "Referenciados pelas portas (art. 10)",
        ["atenção ambulatorial especializada e hospitalar, de maior complexidade"],
        4,
      ),
      box(
        "ord",
        0,
        2,
        "gold",
        "Acesso ordenado pela atenção primária (art. 11)",
        ["pela gravidade do risco individual e coletivo e, depois, pela ordem de chegada"],
        4,
      ),
    ],
    arrows: [
      ["aps", "ref"],
      ["urg", "ref"],
      ["psi", "ref"],
      ["esp", "ref"],
    ],
    notes: ["portas de entrada do Decreto 7.508, art. 9º"],
  },
  "sus-regiao-saude": {
    type: "grade",
    title: "Esquema da região de saúde",
    heading: "a região de saúde (Decreto 7.508)",
    cols: 5,
    rows: 3,
    rowH: 84,
    boxes: [
      box(
        "def",
        0,
        0,
        "sus",
        "Municípios limítrofes, com cultura, economia e transporte em comum (art. 2º, I)",
        ["instituída pelo estado, em articulação com os municípios (art. 4º)"],
        5,
      ),
      box("s1", 0, 1, "primary", "Atenção", ["primária"]),
      box("s2", 1, 1, "primary", "Urgência e", ["emergência"]),
      box("s3", 2, 1, "primary", "Atenção", ["psicossocial"]),
      box("s4", 3, 1, "primary", "Ambulatorial", ["esp. e hospitalar"]),
      box("s5", 4, 1, "primary", "Vigilância", ["em saúde"]),
      box("cir", 0, 2, "sage", "CIR", ["pactua na região"], 2),
      box("coap", 2, 2, "sage", "COAP", ["contrato entre os entes"], 2),
      box("rep", 4, 2, "gold", "Repasses", ["base (art. 6º)"]),
    ],
    notes: ["no mínimo esses cinco serviços para instituir a região (art. 5º)"],
  },
  "sus-governanca": {
    type: "grade",
    title: "Esquema da gestão do SUS nas três esferas",
    heading: "quem decide o quê em cada esfera",
    cols: 3,
    rows: 4,
    rowH: 66,
    boxes: [
      box("u1", 0, 0, "sus", "União", ["Ministério da Saúde"]),
      box("e1", 1, 0, "sus", "Estado e DF", ["secretaria de saúde"]),
      box("m1", 2, 0, "sus", "Município", ["secretaria de saúde"]),
      box("u2", 0, 1, "sage", "CIT", ["pactua entre os gestores"]),
      box("e2", 1, 1, "sage", "CIB (e CIR na região)", ["pactua entre os gestores"]),
      box("m2", 2, 1, "sage", "na CIB e na CIR", ["representado pelo Cosems"]),
      box("u3", 0, 2, "gold", "Conselho Nacional", ["permanente e deliberativo"]),
      box("e3", 1, 2, "gold", "Conselho estadual", ["permanente e deliberativo"]),
      box("m3", 2, 2, "gold", "Conselho municipal", ["permanente e deliberativo"]),
      box("u4", 0, 3, "primary", "Fundo Nacional", ["de Saúde"]),
      box("e4", 1, 3, "primary", "Fundo estadual", ["de saúde"]),
      box("m4", 2, 3, "primary", "Fundo municipal", ["de saúde"]),
    ],
    notes: [
      "linhas: gestor (Lei 8.080, art. 9º) · comissões (Decreto 7.508, art. 30)",
      "conselhos (Lei 8.142, art. 1º) · fundos (Lei 8.142, arts. 2º e 4º)",
    ],
  },
  "sus-financiamento-pisos": {
    type: "grade",
    title: "Esquema dos pisos de aplicação em saúde e do repasse fundo a fundo",
    heading: "quanto cada ente aplica, no mínimo, e como o dinheiro desce",
    cols: 3,
    rows: 3,
    rowH: 92,
    rowHeights: [100, 92, 92],
    boxes: [
      box("u", 0, 0, "sus", "União", [
        "15% da receita corrente",
        "líquida (CF, art. 198,",
        "§ 2º, I; EC 86/2015)",
      ]),
      box("e", 1, 0, "sus", "Estados e DF", [
        "12% dos impostos e",
        "transferências próprios",
        "(LC 141, art. 6º)",
      ]),
      box("m", 2, 0, "sus", "Municípios e DF", [
        "15% dos impostos e",
        "transferências próprios",
        "(LC 141, art. 7º)",
      ]),
      box(
        "fns",
        0,
        1,
        "gold",
        "Fundo Nacional → fundos de estados e municípios",
        ["repasse regular e automático; ao menos 70% aos municípios (Lei 8.142, art. 3º)"],
        3,
      ),
      box(
        "req",
        0,
        2,
        "sage",
        "Para receber (Lei 8.142, art. 4º)",
        [
          "fundo de saúde · conselho paritário · plano de saúde · relatório de gestão",
          "contrapartida no orçamento · comissão do plano de carreira",
        ],
        3,
      ),
    ],
    arrows: [
      ["u", "fns"],
      ["fns", "req"],
    ],
  },
  "sus-competencias": {
    type: "grade",
    title: "Esquema das competências da União, dos estados e dos municípios no SUS",
    heading: "o que cabe a cada direção do SUS (Lei 8.080, arts. 16 a 18)",
    cols: 3,
    rows: 1,
    rowH: 170,
    boxes: [
      box("u", 0, 0, "sus", "União (art. 16)", [
        "formular e coordenar",
        "políticas nacionais",
        "vigilância de portos,",
        "aeroportos e fronteiras",
        "cooperação técnica e",
        "financeira · auditoria",
      ]),
      box("e", 1, 0, "sus", "Estado (art. 17)", [
        "descentralizar para",
        "os municípios",
        "apoio técnico e financeiro",
        "executar supletivamente",
        "laboratórios e",
        "hemocentros da rede",
      ]),
      box("m", 2, 0, "sus", "Município (art. 18)", [
        "planejar, gerir e executar",
        "os serviços públicos",
        "vigilâncias, saúde do",
        "trabalhador, saúde bucal",
        "consórcios · contratar e",
        "controlar o privado",
      ]),
    ],
  },
  "sus-conselho-conferencia": {
    type: "grade",
    title: "Esquema do conselho e da conferência de saúde",
    heading: "conselho × conferência (Lei 8.142, art. 1º)",
    cols: 2,
    rows: 2,
    rowH: 120,
    rowHeights: [132, 76],
    boxes: [
      box("con", 0, 0, "gold", "Conselho de Saúde", [
        "permanente e deliberativo",
        "governo, prestadores,",
        "profissionais e usuários",
        "formula estratégias e controla",
        "a execução, inclusive o dinheiro",
      ]),
      box("cnf", 1, 0, "sage", "Conferência de Saúde", [
        "a cada quatro anos",
        "vários segmentos sociais",
        "avalia a situação de saúde",
        "propõe diretrizes da política",
        "convoca: Executivo ou conselho",
      ]),
      box(
        "par",
        0,
        1,
        "sus",
        "Usuários: paridade",
        ["metade da representação, frente ao conjunto dos demais segmentos (§ 4º)"],
        2,
      ),
    ],
    notes: ["as decisões do conselho são homologadas pelo chefe do poder em cada esfera (§ 2º)"],
  },

  // ------------------------------------------- Atenção primária (T3)
  "aps-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da atenção primária no Brasil, de 1978 a 2024",
    heading: "de Alma-Ata ao novo cofinanciamento: 1978 a 2024",
    marcos: [
      { ano: "1978", texto: ["Alma-Ata:", "APS no centro"], tone: "gold" },
      { ano: "1991", texto: ["PACS: agentes", "comunitários"], tone: "gold" },
      { ano: "1994", texto: ["PSF: equipes", "de família"], tone: "gold" },
      { ano: "1996", texto: ["NOB 96: PSF é", "estratégia; PAB"], tone: "sage" },
      { ano: "2006", texto: ["1ª PNAB", "(Pacto pela Saúde)"], tone: "sus" },
      { ano: "2008", texto: ["criados", "os Nasf"], tone: "sage" },
      { ano: "2011", texto: ["2ª PNAB: PMAQ,", "Mais Médicos"], tone: "sus" },
      { ano: "2017", texto: ["3ª PNAB:", "mínimo 1 ACS"], tone: "sus" },
      { ano: "2023", texto: ["eMulti retoma", "o trabalho do Nasf"], tone: "transicao" },
      { ano: "2024", texto: ["novo cofinan-", "ciamento da APS"], tone: "transicao" },
    ],
    legend: [
      { tone: "gold", label: "programas" },
      { tone: "sage", label: "gestão e apoio" },
      { tone: "sus", label: "PNAB" },
      { tone: "transicao", label: "regras atuais" },
    ],
  },
  "aps-alma-ata": {
    type: "grade",
    title: "Esquema da atenção primária na Declaração de Alma-Ata",
    heading: "a atenção primária na Declaração de Alma-Ata (1978)",
    cols: 2,
    rows: 3,
    rowH: 92,
    boxes: [
      box(
        "def",
        0,
        0,
        "sus",
        "Cuidados essenciais",
        [
          "métodos práticos, científicos e socialmente aceitos, acessíveis a todos,",
          "com plena participação e a um custo que o país e a comunidade sustentem",
        ],
        2,
      ),
      box("c1", 0, 1, "primary", "Primeiro nível de contato", [
        "leva o cuidado para perto de onde",
        "as pessoas vivem e trabalham",
      ]),
      box("c2", 1, 1, "primary", "Centro do sistema", [
        "função central do sistema de saúde",
        "e parte do desenvolvimento social",
      ]),
      box("c3", 0, 2, "sage", "Saúde é direito humano", [
        "e exige a ação de outros setores",
        "sociais e econômicos, não só a saúde",
      ]),
      box("c4", 1, 2, "danger", "Desigualdade inaceitável", [
        "entre países e dentro deles; o povo",
        "tem direito e dever de participar",
      ]),
    ],
    notes: ["meta: saúde para todos no ano 2000 · nova declaração em Astana, em 2018"],
  },
  "aps-pnab-versoes": {
    type: "grade",
    title: "Esquema das três versões da Política Nacional de Atenção Básica",
    heading: "as três PNAB: 2006, 2011 e 2017",
    cols: 3,
    rows: 1,
    rowH: 196,
    boxes: [
      box("p06", 0, 0, "primary", "PNAB 2006", [
        "no Pacto pela Saúde",
        "Saúde da Família substitui",
        "o modelo tradicional",
        "UBS com ou sem ESF",
        "ACS: até 750 pessoas cada",
        "e até 12 por equipe",
      ]),
      box("p11", 1, 0, "primary", "PNAB 2011", [
        "PMAQ e Mais Médicos",
        "Requalifica UBS, e-SUS AB",
        "consultório na rua, fluviais",
        "até 4.000 pessoas por equipe",
        "(média recomendada 3.000)",
        "até 8 h para formação",
        "médico de 20 ou 30 h possível",
      ]),
      box("p17", 2, 0, "sus", "PNAB 2017", [
        "2.000 a 3.500 por equipe",
        "ACS: mínimo de 1 por equipe",
        "100% de ACS só em área de risco",
        "todos os médicos: 40 h",
        "equipe de AB tradicional",
        "gerente de UBS",
        "padrão essencial e ampliado",
        "Nasf vira Nasf-AB",
      ]),
    ],
    notes: ["comparação de Melo et al. (2018) e Morosini et al. (2018)"],
  },
  "aps-atributos": {
    type: "grade",
    title: "Esquema dos atributos da atenção primária e de seus papéis na rede",
    heading: "o que define uma atenção primária forte",
    cols: 3,
    rows: 3,
    rowH: 70,
    boxes: [
      box("a1", 0, 0, "primary", "Primeiro contato", ["é onde se procura primeiro"]),
      box("a2", 1, 0, "primary", "Abordagem integral", ["a pessoa inteira"]),
      box("a3", 2, 0, "primary", "Longitudinalidade", ["vínculo ao longo do tempo"]),
      box("a4", 0, 1, "primary", "Coordenação", ["casos e fluxos na rede"]),
      box("a5", 1, 1, "primary", "Família e comunidade", ["o contexto do usuário"]),
      box("a6", 2, 1, "sage", "Território", ["responsabilidade sanitária"]),
      box(
        "pap",
        0,
        2,
        "sus",
        "Na rede: porta de entrada principal, coordenadora do cuidado e ordenadora da RAS",
        [],
        3,
      ),
    ],
  },

  // --------------------------------- Estratégia Saúde da Família (T3)
  "esf-composicao": {
    type: "grade",
    title: "Esquema da composição da equipe de Saúde da Família",
    heading: "a equipe de Saúde da Família (eSF)",
    cols: 4,
    rows: 3,
    rowH: 80,
    boxes: [
      box("reg", 0, 0, "sus", "Todos com 40 horas semanais, cada um em uma só eSF no SCNES", [], 4),
      box("med", 0, 1, "primary", "Médico", ["generalista ou de", "família e comunidade"]),
      box("enf", 1, 1, "primary", "Enfermeiro", ["generalista ou de", "saúde da família"]),
      box("tec", 2, 1, "primary", "Auxiliar ou técnico", ["de enfermagem"]),
      box("acs", 3, 1, "primary", "ACS", ["agentes comunitários", "de saúde"]),
      box("ace", 0, 2, "gold", "ACE", ["pode ser vinculado"]),
      box("esb", 1, 2, "gold", "Saúde bucal (eSB)", ["dentista e auxiliar", "ou técnico"]),
      box("emu", 2, 2, "gold", "eMulti", ["apoio complementar", "e integrado"], 2),
    ],
    notes: ["mínimo: médico, enfermeiro, auxiliar ou técnico de enfermagem e ACS"],
  },
  "esf-tipos-equipes": {
    type: "grade",
    title: "Esquema dos tipos de equipe da atenção primária",
    heading: "as equipes da atenção primária",
    cols: 4,
    rows: 2,
    rowH: 92,
    boxes: [
      box("esf", 0, 0, "sus", "eSF", ["Saúde da Família:", "a prioritária"]),
      box("eap", 1, 0, "primary", "eAP", ["I: 20 h, 50% da eSF", "II: 30 h, 75% da eSF"]),
      box("esb", 2, 0, "primary", "eSB", ["saúde bucal"]),
      box("emu", 3, 0, "primary", "eMulti", ["multiprofissional", "de apoio"]),
      box("esfr", 0, 1, "sage", "eSFR", ["ribeirinha", "e fluvial"]),
      box("ecr", 1, 1, "sage", "eCR", ["consultório", "na rua"]),
      box("eapp", 2, 1, "sage", "eAPP", ["atenção primária", "prisional"]),
    ],
  },
  "esf-parametros": {
    type: "grade",
    title: "Esquema dos parâmetros de pessoas vinculadas por equipe",
    heading: "pessoas vinculadas por equipe, pelo porte do município",
    cols: 4,
    rows: 2,
    rowH: 104,
    boxes: [
      box("p1", 0, 0, "primary", "Até 20 mil", [
        "eSF: 2.000",
        "eAP 30 h: 1.500",
        "eAP 20 h: 1.000",
      ]),
      box("p2", 1, 0, "primary", "20 a 50 mil", [
        "eSF: 2.500",
        "eAP 30 h: 1.875",
        "eAP 20 h: 1.250",
      ]),
      box("p3", 2, 0, "primary", "50 a 100 mil", [
        "eSF: 2.750",
        "eAP 30 h: 2.063",
        "eAP 20 h: 1.375",
      ]),
      box("p4", 3, 0, "primary", "Mais de 100 mil", [
        "eSF: 3.000",
        "eAP 30 h: 2.250",
        "eAP 20 h: 1.500",
      ]),
      box(
        "pnab",
        0,
        1,
        "gold",
        "PNAB 2017: recomenda 2.000 a 3.500 pessoas por equipe",
        ["os números de cima são os do financiamento (Portaria 3.493/2024, Anexo III)"],
        4,
      ),
    ],
  },
  "esf-emulti": {
    type: "grade",
    title: "Esquema das modalidades de eMulti",
    heading: "as três modalidades de eMulti (Portaria 635/2023)",
    cols: 3,
    rows: 2,
    rowH: 100,
    boxes: [
      box("amp", 0, 0, "sus", "Ampliada", [
        "10 a 12 equipes vinculadas",
        "mínimo de 300 h semanais",
        "até 120 h por categoria",
      ]),
      box("com", 1, 0, "primary", "Complementar", [
        "5 a 9 equipes vinculadas",
        "mínimo de 200 h semanais",
        "até 80 h por categoria",
      ]),
      box("est", 2, 0, "sage", "Estratégica", [
        "1 a 4 equipes vinculadas",
        "mínimo de 100 h semanais",
        "até 40 h por categoria",
      ]),
      box(
        "pro",
        0,
        1,
        "gold",
        "Quem pode compor",
        [
          "assistente social, farmacêutico, fisioterapeuta, fonoaudiólogo, nutricionista, psicólogo,",
          "educador físico, sanitarista, terapeuta ocupacional, arte-educador, veterinário e médicos",
        ],
        3,
      ),
    ],
  },
  "esf-cofinanciamento": {
    type: "grade",
    title: "Esquema dos componentes do cofinanciamento federal da atenção primária",
    heading: "como a União paga as eSF e eAP (Portaria 3.493/2024)",
    cols: 3,
    rows: 1,
    rowH: 126,
    boxes: [
      box("fix", 0, 0, "sus", "Componente fixo", [
        "valor mensal por equipe,",
        "pelo Índice de Equidade",
        "e Dimensionamento",
      ]),
      box("vin", 1, 0, "primary", "Vínculo e território", [
        "cadastro e acompanhamento;",
        "crianças, idosos, BPC e",
        "Bolsa Família; satisfação",
      ]),
      box("qua", 2, 0, "sage", "Qualidade", [
        "indicadores pactuados",
        "e classificação",
        "da equipe",
      ]),
    ],
    notes: ["efeitos financeiros desde a parcela de maio de 2024"],
  },

  // ------------------------------- Desigualdades e determinantes (T5)
  "dss-dahlgren": {
    type: "grade",
    title: "Esquema do modelo de determinantes sociais de Dahlgren e Whitehead",
    heading: "o modelo de Dahlgren e Whitehead, de fora para dentro",
    cols: 1,
    rows: 5,
    rowH: 66,
    boxes: [
      box("macro", 0, 0, "sus", "Macrodeterminantes", [
        "condições econômicas, culturais e ambientais da sociedade",
      ]),
      box("vida", 0, 1, "gold", "Condições de vida e de trabalho", [
        "disponibilidade de alimentos e acesso a ambientes e serviços essenciais",
      ]),
      box("redes", 0, 2, "sage", "Redes sociais e comunitárias", [
        "apoio da família, dos vizinhos e da comunidade",
      ]),
      box("estilo", 0, 3, "primary", "Estilo de vida", [
        "comportamentos individuais, como fumo, dieta e atividade física",
      ]),
      box("ind", 0, 4, "primary", "Indivíduo", ["idade, sexo e fatores genéticos"]),
    ],
    notes: ["as camadas de fora condicionam as de dentro (Buss e Pellegrini Filho, 2007)"],
  },
  "dss-desigualdade-iniquidade": {
    type: "grade",
    title: "Esquema da diferença entre desigualdade e iniquidade em saúde",
    heading: "toda iniquidade é desigualdade; nem toda desigualdade é iniquidade",
    cols: 2,
    rows: 2,
    rowH: 104,
    boxes: [
      box("des", 0, 0, "primary", "Desigualdade em saúde", [
        "diferença observável entre grupos",
        "no acesso, no cuidado ou no resultado",
        "de saúde",
      ]),
      box("ini", 1, 0, "danger", "Iniquidade em saúde", [
        "desigualdade sistemática e relevante",
        "que é também evitável, injusta",
        "e desnecessária",
      ]),
      box("ex1", 0, 1, "sage", "Exemplo", [
        "idosos têm mais doenças crônicas",
        "que jovens: diferença ligada",
        "à idade",
      ]),
      box("ex2", 1, 1, "gold", "Exemplo", [
        "mais mortes por causas evitáveis",
        "onde há pobreza e racismo:",
        "injusta e corrigível",
      ]),
    ],
    notes: ["definição de iniquidade: Whitehead, citada por Buss e Pellegrini Filho (2007)"],
  },
  "dss-politicas-equidade": {
    type: "grade",
    title: "Esquema das políticas de promoção da equidade no SUS",
    heading: "equidade na prática: políticas para populações específicas",
    cols: 3,
    rows: 2,
    rowH: 96,
    boxes: [
      box("neg", 0, 0, "primary", "População negra", [
        "PNSIPN (Portaria 992/2009)",
        "e Estatuto da Igualdade",
        "Racial (Lei 12.288/2010)",
      ]),
      box("ind", 1, 0, "primary", "Povos indígenas", [
        "Subsistema de Atenção",
        "à Saúde Indígena",
        "(Lei 9.836/1999)",
      ]),
      box("cfa", 2, 0, "primary", "Campo, floresta e águas", [
        "PNSIPCFA",
        "(Portarias 2.866/2011",
        "e 2.311/2014)",
      ]),
      box("pcd", 0, 1, "sage", "Pessoa com deficiência", [
        "LBI (Lei 13.146/2015)",
        "e PNAISPD",
        "(Portaria 1.526/2023)",
      ]),
      box("rua", 1, 1, "sage", "Situação de rua", [
        "Política Nacional",
        "(Decreto 7.053/2009)",
        "e consultório na rua",
      ]),
      box("trab", 2, 1, "sage", "Trabalhadores", ["Lei 8.080, art. 6º, § 3º,", "Renastt e Cerest"]),
    ],
  },
  "dss-situacao-rua": {
    type: "grade",
    title: "Esquema da definição de população em situação de rua",
    heading: "quem é a população em situação de rua (Decreto 7.053/2009)",
    cols: 3,
    rows: 2,
    rowH: 84,
    boxes: [
      box("pob", 0, 0, "danger", "Pobreza extrema", [
        "em comum a todo o grupo,",
        "que é heterogêneo",
      ]),
      box("vin", 1, 0, "danger", "Vínculos familiares", ["interrompidos", "ou fragilizados"]),
      box("mor", 2, 0, "danger", "Sem moradia regular", [
        "usa ruas e áreas",
        "degradadas para viver",
      ]),
      box(
        "res",
        0,
        1,
        "sus",
        "Resposta do SUS",
        ["acesso amplo e simplificado aos serviços (art. 7º) e equipes de consultório na rua"],
        3,
      ),
    ],
    notes: ["de forma temporária ou permanente; pode usar unidades de acolhimento"],
  },

  // ---------------------------------------- População negra (T5)
  "pn-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da saúde da população negra no SUS",
    heading: "saúde da população negra: marcos de 2004 a 2017",
    marcos: [
      { ano: "2004", texto: ["Comitê Técnico", "no Ministério"], tone: "sage" },
      { ano: "2005", texto: ["política de doença", "falciforme"], tone: "sage" },
      { ano: "2009", texto: ["PNSIPN", "(Portaria 992)"], tone: "sus" },
      { ano: "2010", texto: ["Estatuto da", "Igualdade Racial"], tone: "gold" },
      { ano: "2017", texto: ["raça e cor obrigatórias;", "III Plano Operativo"], tone: "sus" },
    ],
    legend: [
      { tone: "sage", label: "antecedentes" },
      { tone: "sus", label: "normas da PNSIPN" },
      { tone: "gold", label: "lei" },
    ],
  },
  "pn-marca-objetivo": {
    type: "grade",
    title: "Esquema da marca, do objetivo e das diretrizes da PNSIPN",
    heading: "a PNSIPN (Portaria 992/2009)",
    cols: 2,
    rows: 3,
    rowH: 92,
    rowHeights: [92, 96, 92],
    boxes: [
      box(
        "marca",
        0,
        0,
        "sus",
        "Marca",
        [
          "reconhecer o racismo, as desigualdades étnico-raciais e o racismo institucional",
          "como determinantes sociais das condições de saúde, para promover equidade",
        ],
        2,
      ),
      box("obj", 0, 1, "primary", "Objetivo geral", [
        "saúde integral da população negra,",
        "reduzindo desigualdades e combatendo",
        "o racismo nos serviços do SUS",
      ]),
      box("dir", 1, 1, "primary", "Algumas diretrizes", [
        "racismo na formação dos profissionais",
        "movimento negro no controle social",
        "saberes de matriz africana",
      ]),
      box("info", 0, 2, "gold", "Informação", [
        "dados desagregados por raça e cor",
        "em todos os sistemas do SUS",
      ]),
      box("terr", 1, 2, "gold", "Acesso", ["periferias urbanas, campo,", "floresta e quilombolas"]),
    ],
  },
  "pn-quesito-raca-cor": {
    type: "grade",
    title: "Esquema do quesito raça e cor no SUS",
    heading: "o quesito raça/cor (Portaria 344/2017)",
    cols: 5,
    rows: 3,
    rowH: 70,
    boxes: [
      box("b", 0, 0, "primary", "branca"),
      box("p", 1, 0, "primary", "preta"),
      box("a", 2, 0, "primary", "amarela"),
      box("pa", 3, 0, "primary", "parda"),
      box("i", 4, 0, "primary", "indígena"),
      box(
        "auto",
        0,
        1,
        "sus",
        "Regra: a própria pessoa declara (autodeclaração), nas categorias do IBGE",
        [],
        5,
      ),
      box(
        "exc",
        0,
        2,
        "gold",
        "Recém-nascido, óbito ou quem não pode declarar: a família ou o responsável",
        ["sem responsável: o profissional que atende preenche"],
        5,
      ),
    ],
  },
  "pn-condicoes": {
    type: "grade",
    title: "Esquema de condições de saúde mais frequentes na população negra",
    heading: "condições que a PNSIPN destaca (dados da publicação de 2017)",
    cols: 2,
    rows: 2,
    rowH: 100,
    boxes: [
      box("af", 0, 0, "danger", "Anemia falciforme", [
        "gene em 6% a 10% da população negra,",
        "contra 2% a 6% na população geral",
      ]),
      box("dm", 1, 0, "gold", "Diabetes tipo 2", [
        "mais frequente em homens negros (9% a mais)",
        "e mulheres negras (cerca de 50% a mais)",
      ]),
      box("has", 0, 1, "gold", "Hipertensão arterial", [
        "tende a ser mais complicada",
        "em pessoas negras",
      ]),
      box("g6pd", 1, 1, "sage", "Deficiência de G6PD", [
        "ligada ao cromossomo X;",
        "causa anemia hemolítica",
      ]),
    ],
    notes: ["genética e desigualdade social se somam: o racismo também é determinante"],
  },

  // ------------------------------------------ Saúde indígena (T5)
  "ind-sasisus": {
    type: "grade",
    title: "Esquema do Subsistema de Atenção à Saúde Indígena na Lei 8.080",
    heading: "o SasiSUS na Lei 8.080 (arts. 19-A a 19-H, pela Lei 9.836/1999)",
    cols: 3,
    rows: 2,
    rowH: 96,
    boxes: [
      box("comp", 0, 0, "sus", "Parte do SUS", ["subsistema integrado", "ao SUS (art. 19-B)"]),
      box("fin", 1, 0, "primary", "Quem financia", [
        "a União, com recursos",
        "próprios; estados e municípios",
        "complementam (19-C e 19-E)",
      ]),
      box("org", 2, 0, "primary", "Como se organiza", [
        "descentralizado, hierarquizado",
        "e regionalizado, com base",
        "nos DSEI (19-G)",
      ]),
      box("ret", 0, 1, "sage", "SUS como retaguarda", [
        "referência em todos os níveis,",
        "sem discriminação (19-G)",
      ]),
      box("dif", 1, 1, "sage", "Abordagem diferenciada", [
        "cultura, saneamento, nutrição,",
        "habitação, terras (19-F)",
      ]),
      box("par", 2, 1, "sage", "Participação", [
        "nos conselhos de saúde",
        "de todas as esferas (19-H)",
      ]),
    ],
  },
  "ind-rede": {
    type: "grade",
    title: "Esquema de como se organiza o cuidado à saúde indígena",
    heading: "do território à rede do SUS",
    cols: 3,
    rows: 3,
    rowH: 84,
    boxes: [
      box("emsi", 0, 0, "primary", "EMSI", ["equipe multidisciplinar", "de saúde indígena"]),
      box("ais", 1, 0, "primary", "AIS e Aisan", ["agentes indígenas de", "saúde e de saneamento"]),
      box("trad", 2, 0, "sage", "Saberes tradicionais", [
        "diálogo intercultural",
        "com as práticas do povo",
      ]),
      box(
        "dsei",
        0,
        1,
        "sus",
        "34 DSEI: distritos traçados por território, população e cultura, não por estados",
        [],
        3,
      ),
      box("ref", 0, 2, "gold", "Rede do SUS", ["consultas, exames", "e tratamentos"], 2),
      box("casai", 2, 2, "gold", "Casai", ["acolhe fora", "da aldeia"]),
    ],
    notes: ["controle social: Conselhos Distritais de Saúde Indígena (Condisi)"],
  },
  "ind-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da saúde indígena no SUS",
    heading: "saúde indígena no SUS: 1999 a 2026",
    marcos: [
      { ano: "1999", texto: ["Lei 9.836 cria", "o subsistema"], tone: "sus" },
      { ano: "2010", texto: ["criada a Sesai;", "sai a Funasa"], tone: "sage" },
      { ano: "2020", texto: ["Lei 14.021: raça/cor", "e emergência"], tone: "gold" },
      { ano: "2026", texto: ["34 DSEI; mais de", "830 mil aldeados"], tone: "transicao" },
    ],
    legend: [
      { tone: "sus", label: "lei" },
      { tone: "sage", label: "gestão" },
      { tone: "gold", label: "alteração" },
      { tone: "transicao", label: "hoje" },
    ],
  },
  "ind-desafios": {
    type: "grade",
    title: "Esquema dos desafios da atenção à saúde indígena",
    heading: "o que torna o cuidado diferente",
    cols: 2,
    rows: 2,
    rowH: 92,
    boxes: [
      box("geo", 0, 0, "gold", "Distância e logística", [
        "rios, estradas e transporte aéreo;",
        "clima interfere no atendimento",
      ]),
      box("cul", 1, 0, "gold", "Língua e cultura", [
        "agentes indígenas fazem a ponte",
        "entre equipe e comunidade",
      ]),
      box("san", 0, 1, "sage", "Água e saneamento", ["água segura previne", "doenças diarreicas"]),
      box("reg", 1, 1, "sage", "Registro e informação", [
        "declarar raça ou cor identifica",
        "o indígena em toda a rede",
      ]),
    ],
  },

  // ---------------------------- Campo, floresta e águas (T5)
  "cfa-quem-sao": {
    type: "grade",
    title: "Esquema de quem são as populações do campo, da floresta e das águas",
    heading: "populações do campo, da floresta e das águas",
    cols: 3,
    rows: 2,
    rowH: 92,
    boxes: [
      box("campo", 0, 0, "gold", "Campo", ["agricultores familiares,", "assentados, camponeses"]),
      box("flor", 1, 0, "sage", "Floresta", ["extrativistas, povos", "e comunidades tradicionais"]),
      box("agua", 2, 0, "primary", "Águas", ["ribeirinhos, pescadores", "artesanais"]),
      box(
        "terr",
        0,
        1,
        "sus",
        "O que os une: modo de vida ligado à natureza e territorialidade (pertença e identidade)",
        ["também trabalham como assalariados, no comércio, no transporte e em serviços"],
        3,
      ),
    ],
  },
  "cfa-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo das políticas para povos do campo e tradicionais",
    heading: "campo, floresta, águas e povos tradicionais: 2007 a 2023",
    marcos: [
      { ano: "2007", texto: ["política dos povos", "tradicionais"], tone: "sage" },
      { ano: "2011", texto: ["PNSIPCFA", "(campo e floresta)"], tone: "sus" },
      { ano: "2014", texto: ["entram", "as “águas”"], tone: "sus" },
      { ano: "2016", texto: ["lista de povos", "tradicionais"], tone: "gold" },
      { ano: "2023", texto: ["lista", "atualizada"], tone: "gold" },
    ],
    legend: [
      { tone: "sage", label: "povos tradicionais" },
      { tone: "sus", label: "política de saúde" },
      { tone: "gold", label: "reconhecimento" },
    ],
  },
  "cfa-barreiras": {
    type: "grade",
    title: "Esquema das barreiras de acesso no campo, na floresta e nas águas",
    heading: "por que o acesso é mais difícil",
    cols: 2,
    rows: 2,
    rowH: 92,
    boxes: [
      box("dist", 0, 0, "danger", "Distância", [
        "serviço longe; transporte por",
        "barco ou estrada precária",
      ]),
      box("saz", 1, 0, "danger", "Sazonalidade", [
        "cheias e secas mudam",
        "o acesso ao longo do ano",
      ]),
      box("trab", 0, 1, "gold", "Riscos do trabalho", [
        "agrotóxicos e acidentes",
        "do trabalho rural",
      ]),
      box("san", 1, 1, "gold", "Saneamento", ["menos água tratada", "e esgoto"]),
    ],
    notes: ["respostas: eSFR, unidades fluviais, odontologia móvel e vigilância de agrotóxicos"],
  },
  "cfa-respostas": {
    type: "grade",
    title: "Esquema das respostas do SUS para populações do campo, da floresta e das águas",
    heading: "o que o SUS oferece a essas populações",
    cols: 4,
    rows: 2,
    rowH: 84,
    boxes: [
      box("esfr", 0, 0, "sus", "eSFR", ["Saúde da Família", "ribeirinha e fluvial"]),
      box("uom", 1, 0, "primary", "Odontologia móvel", [
        "rurais, quilombolas,",
        "assentados, isolados",
      ]),
      box("vspea", 2, 0, "primary", "VSPEA", ["vigilância de quem", "se expõe a agrotóxicos"]),
      box("cer", 3, 0, "primary", "Cerest", ["saúde do trabalhador", "rural e urbano"]),
      box(
        "pol",
        0,
        1,
        "gold",
        "PNSIPCFA: proposta de cuidado integral a esse conjunto de populações",
        [],
        4,
      ),
    ],
  },

  // --------------------------------- Pessoa com deficiência (T5)
  "pcd-modelo": {
    type: "grade",
    title: "Esquema do conceito de deficiência na Lei Brasileira de Inclusão",
    heading: "deficiência = impedimento em interação com barreiras (LBI, art. 2º)",
    cols: 3,
    rows: 2,
    rowH: 92,
    boxes: [
      box("imp", 0, 0, "primary", "Impedimento", [
        "de longo prazo: físico, mental,",
        "intelectual ou sensorial",
      ]),
      box("bar", 1, 0, "danger", "Barreiras", [
        "no ambiente, na comunicação,",
        "nas atitudes, na tecnologia",
      ]),
      box("res", 2, 0, "gold", "Resultado", ["participação plena", "pode ser obstruída"]),
      box(
        "aval",
        0,
        1,
        "sus",
        "Avaliação biopsicossocial",
        [
          "equipe multiprofissional: corpo, fatores socioambientais e pessoais, atividades e participação",
        ],
        3,
      ),
    ],
    arrows: [
      ["imp", "bar"],
      ["bar", "res"],
    ],
  },
  "pcd-barreiras": {
    type: "grade",
    title: "Esquema dos seis tipos de barreira da Lei Brasileira de Inclusão",
    heading: "os seis tipos de barreira (LBI, art. 3º, IV)",
    cols: 3,
    rows: 2,
    rowH: 84,
    boxes: [
      box("urb", 0, 0, "gold", "Urbanísticas", ["vias e espaços abertos", "ao público"]),
      box("arq", 1, 0, "gold", "Arquitetônicas", ["dentro dos edifícios", "públicos e privados"]),
      box("tra", 2, 0, "gold", "Nos transportes", ["sistemas e meios", "de transporte"]),
      box("com", 0, 1, "danger", "Comunicação e informação", [
        "impedem expressar ou",
        "receber mensagens",
      ]),
      box("ati", 1, 1, "danger", "Atitudinais", ["atitudes que impedem", "a participação"]),
      box("tec", 2, 1, "danger", "Tecnológicas", ["impedem o acesso", "às tecnologias"]),
    ],
  },
  "pcd-rede": {
    type: "grade",
    title: "Esquema do cuidado à pessoa com deficiência na rede",
    heading: "onde a pessoa com deficiência é cuidada",
    cols: 3,
    rows: 2,
    rowH: 96,
    boxes: [
      box("aps", 0, 0, "sus", "Atenção primária", [
        "vacina, consultas, saúde bucal:",
        "o mesmo direito de todos",
      ]),
      box("cer", 1, 0, "primary", "CER II, III ou IV", [
        "diagnóstico, reabilitação",
        "e tecnologia assistiva",
      ]),
      box("ofi", 2, 0, "primary", "Oficina ortopédica", [
        "órteses, próteses e",
        "meios de locomoção",
      ]),
      box(
        "pts",
        0,
        1,
        "gold",
        "Projeto terapêutico singular",
        ["equipe interdisciplinar com cuidadores e família, conforme a necessidade de cada um"],
        3,
      ),
    ],
    arrows: [
      ["aps", "cer"],
      ["cer", "ofi"],
    ],
  },
  "pcd-pnaispd": {
    type: "grade",
    title:
      "Esquema dos eixos da Política Nacional de Atenção Integral à Saúde da Pessoa com Deficiência",
    heading: "PNAISPD (Portaria 1.526/2023): oito eixos",
    cols: 2,
    rows: 4,
    rowH: 52,
    boxes: [
      box("e1", 0, 0, "primary", "promoção e prevenção"),
      box("e2", 1, 0, "primary", "redes de atenção à saúde"),
      box("e3", 0, 1, "primary", "formação biopsicossocial"),
      box("e4", 1, 1, "primary", "articulação intersetorial"),
      box("e5", 0, 2, "sage", "pesquisa e conhecimento"),
      box("e6", 1, 2, "sage", "informação e comunicação"),
      box("e7", 0, 3, "sage", "dados e sistemas"),
      box("e8", 1, 3, "sage", "participação e controle social"),
    ],
  },

  // ---------------------------------- Saúde do trabalhador (T5)
  "trab-lei": {
    type: "grade",
    title: "Esquema da saúde do trabalhador na Lei 8.080",
    heading: "saúde do trabalhador na Lei 8.080 (art. 6º, § 3º)",
    cols: 2,
    rows: 3,
    rowH: 84,
    boxes: [
      box(
        "def",
        0,
        0,
        "sus",
        "Vigilância epidemiológica e sanitária para promover, proteger e reabilitar",
        ["a saúde de quem está exposto a riscos e agravos do trabalho"],
        2,
      ),
      box("ass", 0, 1, "primary", "Assistência", [
        "vítima de acidente ou",
        "doença do trabalho (I)",
      ]),
      box("ris", 1, 1, "primary", "Riscos e normas", [
        "estudos, fiscalização de máquinas",
        "e substâncias (II, III, VI)",
      ]),
      box("inf", 0, 2, "gold", "Informação", ["ao trabalhador, ao sindicato", "e às empresas (V)"]),
      box("int", 1, 2, "danger", "Interdição", [
        "sindicato pode pedir a interdição",
        "diante de risco iminente (VIII)",
      ]),
    ],
  },
  "trab-renastt": {
    type: "grade",
    title: "Esquema da Renastt e dos Cerest",
    heading: "a Renastt e seus Cerest",
    cols: 3,
    rows: 2,
    rowH: 92,
    boxes: [
      box("aps", 0, 0, "primary", "Atenção primária", [
        "identifica e encaminha",
        "o adoecimento do trabalho",
      ]),
      box("cer", 1, 0, "sus", "Cerest", ["assistência especializada", "e vigilância"]),
      box("vig", 2, 0, "primary", "Vigilâncias", ["investiga o ambiente", "de trabalho"]),
      box(
        "num",
        0,
        1,
        "gold",
        "215 Cerest: 26 estaduais, 1 distrital, 185 regionais ou municipais",
        [
          "cobrem 3.981 municípios e 70,7% das regiões de saúde (página do Ministério, consulta em 12/12/2026)",
        ],
        3,
      ),
    ],
    arrows: [
      ["aps", "cer"],
      ["cer", "vig"],
    ],
  },
  "trab-cerest": {
    type: "grade",
    title: "Esquema do que o Cerest faz e não faz",
    heading: "Cerest: o que faz e o que não faz",
    cols: 2,
    rows: 1,
    rowH: 150,
    boxes: [
      box("faz", 0, 0, "sage", "Faz", [
        "assistência especializada a doença",
        "ou agravo do trabalho",
        "promoção, proteção e recuperação",
        "investiga o ambiente com a",
        "vigilância sanitária",
      ]),
      box("nao", 1, 0, "danger", "Não faz", [
        "atendimento de emergência",
        "exames admissionais",
        "e demissionais",
        "exames periódicos",
        "exame de mudança de função",
      ]),
    ],
  },
  "trab-quem": {
    type: "grade",
    title: "Esquema de quem a saúde do trabalhador do SUS protege",
    heading: "todo trabalhador, qualquer que seja o vínculo",
    cols: 4,
    rows: 2,
    rowH: 70,
    boxes: [
      box("f", 0, 0, "primary", "formal", ["público ou privado"]),
      box("i", 1, 0, "primary", "informal", ["sem carteira"]),
      box("a", 2, 0, "primary", "autônomo", ["e avulso"]),
      box("r", 3, 0, "primary", "rural", ["e urbano"]),
      box("d", 0, 1, "sage", "doméstico", ["e temporário"]),
      box("ap", 1, 1, "sage", "aprendiz", ["e estagiário"]),
      box("de", 2, 1, "sage", "desempregado", ["com doença do trabalho"]),
      box("apo", 3, 1, "sage", "aposentado", ["também conta"]),
    ],
    notes: ["diferente da Previdência e do Trabalho, que cuidam sobretudo dos formais"],
  },
  // ---------------------------------- Promoção da saúde (T6)
  "ps-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da promoção da saúde",
    heading: "promoção da saúde: de Ottawa à PNPS revisada",
    marcos: [
      { ano: "1986", texto: ["Carta de Ottawa", "(1ª conferência)"], tone: "gold" },
      { ano: "1988", texto: ["Adelaide", "(2ª conferência)"], tone: "gold" },
      { ano: "2006", texto: ["Ministério lança", "a PNPS"], tone: "sus" },
      { ano: "2014", texto: ["PNPS revisada", "(Portaria 2.446)"], tone: "sus" },
      { ano: "2016", texto: ["Curitiba e", "Xangai"], tone: "gold" },
    ],
    legend: [
      { tone: "gold", label: "conferências" },
      { tone: "sus", label: "política brasileira" },
    ],
  },
  "ps-ottawa": {
    type: "grade",
    title: "Esquema das estratégias e dos campos de ação da Carta de Ottawa",
    heading: "Ottawa (1986): 3 estratégias e 5 campos de ação",
    cols: 3,
    rows: 3,
    rowH: 60,
    rowHeights: [84, 56, 56],
    boxes: [
      box("adv", 0, 0, "gold", "Advogar", ["defender a saúde nas", "decisões de governo"]),
      box("cap", 1, 0, "gold", "Capacitar", [
        "dar às pessoas meios de",
        "controlar a própria saúde",
      ]),
      box("med", 2, 0, "gold", "Mediar", ["conciliar interesses", "de setores diferentes"]),
      box("pol", 0, 1, "sus", "Políticas públicas saudáveis"),
      box("amb", 1, 1, "sus", "Ambientes favoráveis"),
      box("com", 2, 1, "sus", "Reforço da ação comunitária"),
      box("hab", 0, 2, "sus", "Habilidades pessoais"),
      box("ser", 1, 2, "sus", "Reorientação dos serviços", [], 2),
    ],
    notes: ["em cima, as estratégias; embaixo, os cinco campos de ação"],
  },
  "ps-condicoes": {
    type: "grade",
    title: "Esquema das condições fundamentais para a saúde segundo a Carta de Ottawa",
    heading: "o que a saúde exige antes do serviço (Ottawa, 1986)",
    cols: 3,
    rows: 3,
    rowH: 48,
    boxes: [
      box("paz", 0, 0, "primary", "paz"),
      box("hab", 1, 0, "primary", "habitação"),
      box("edu", 2, 0, "primary", "educação"),
      box("ali", 0, 1, "primary", "alimentação"),
      box("ren", 1, 1, "primary", "renda"),
      box("eco", 2, 1, "sage", "ecossistema estável"),
      box("rec", 0, 2, "sage", "recursos sustentáveis"),
      box("jus", 1, 2, "gold", "justiça social"),
      box("equ", 2, 2, "gold", "equidade"),
    ],
  },
  "ps-temas": {
    type: "grade",
    title: "Esquema dos oito temas prioritários da Política Nacional de Promoção da Saúde",
    heading: "PNPS revisada em 2014: oito temas prioritários",
    cols: 2,
    rows: 4,
    rowH: 52,
    boxes: [
      box("t1", 0, 0, "sus", "formação e educação permanente"),
      box("t2", 1, 0, "primary", "alimentação adequada e saudável"),
      box("t3", 0, 1, "primary", "práticas corporais e atividade física"),
      box("t4", 1, 1, "danger", "enfrentamento do tabaco"),
      box("t5", 0, 2, "danger", "álcool e outras drogas"),
      box("t6", 1, 2, "gold", "mobilidade segura"),
      box("t7", 0, 3, "gold", "cultura de paz e direitos humanos"),
      box("t8", 1, 3, "sage", "desenvolvimento sustentável"),
    ],
    notes: ["municípios e estados podem acrescentar temas conforme a realidade local"],
  },
  "ps-prevencao-promocao": {
    type: "grade",
    title: "Esquema da diferença entre prevenção de doenças e promoção da saúde",
    heading: "prevenção × promoção: duas intenções diferentes",
    cols: 2,
    rows: 1,
    rowH: 150,
    boxes: [
      box("pre", 0, 0, "primary", "Prevenção de doenças", [
        "marco: história natural da doença",
        "foco: a doença e seus fatores de risco",
        "via: campanha e recomendação",
        "ação pontual",
        "sujeito receptivo",
      ]),
      box("pro", 1, 0, "sus", "Promoção da saúde", [
        "marco: determinantes sociais",
        "foco: mudar o que gera iniquidade",
        "via: cidades, políticas, participação",
        "ação multiestratégica e intersetorial",
        "sujeito participativo e corresponsável",
      ]),
    ],
    notes: ["as duas são necessárias e podem conviver na mesma ação"],
  },
  "ps-principios-eixos": {
    type: "grade",
    title: "Esquema dos princípios e dos eixos operacionais da promoção da saúde",
    heading: "princípios (o porquê) e eixos operacionais (o como)",
    cols: 2,
    rows: 1,
    rowH: 190,
    boxes: [
      box("pri", 0, 0, "sus", "7 princípios", [
        "equidade",
        "intersetorialidade",
        "empoderamento",
        "participação social",
        "sustentabilidade",
        "autonomia",
        "integralidade",
      ]),
      box("eix", 1, 0, "primary", "9 eixos operacionais", [
        "territorialização",
        "articulação intra e intersetorial",
        "Redes de Atenção à Saúde",
        "participação e controle social",
        "gestão",
        "educação e formação",
        "vigilância, monitoramento e avaliação",
        "produção e disseminação de conhecimento",
        "comunicação social e mídia",
      ]),
    ],
  },

  // ---------------------------------- Educação em saúde (T6)
  "ed-tres-educacoes": {
    type: "grade",
    title: "Esquema das educações permanente, continuada e popular em saúde",
    heading: "três educações que a prova gosta de misturar",
    cols: 3,
    rows: 1,
    rowH: 130,
    boxes: [
      box("per", 0, 0, "sus", "Permanente", [
        "aprender no trabalho",
        "parte dos problemas reais",
        "transforma a prática",
        "política: PNEPS (2004)",
      ]),
      box("con", 1, 0, "transicao", "Continuada", [
        "atualizar conhecimento",
        "cursos periódicos",
        "modelo escolar",
        "por categoria profissional",
      ]),
      box("pop", 2, 0, "gold", "Popular", [
        "diálogo com saberes",
        "da população",
        "participação social",
        "política: PNEP-SUS (2013)",
      ]),
    ],
  },
  "ed-continuada-permanente": {
    type: "grade",
    title: "Esquema do contraste entre educação continuada e educação permanente",
    heading: "continuada × permanente, segundo a PNEPS",
    cols: 2,
    rows: 1,
    rowH: 150,
    boxes: [
      box("con", 0, 0, "transicao", "Educação continuada", [
        "continua o modelo escolar",
        "atualiza conhecimentos por disciplina",
        "cursos com rupturas no tempo",
        "saber longe da prática",
        "centrada em cada categoria",
      ]),
      box("per", 1, 0, "sus", "Educação permanente", [
        "ensino no cotidiano do serviço",
        "a prática é fonte de problemas",
        "trabalhador como ator reflexivo",
        "a equipe aprende junta",
        "espaços fora da sala de aula",
      ]),
    ],
  },
  "ed-pneps-linha": {
    type: "linha",
    title: "Esquema da linha do tempo da educação na saúde no SUS",
    heading: "educação na saúde no SUS: marcos de 1988 a 2013",
    marcos: [
      { ano: "1988", texto: ["formação pelo SUS", "(CF, art. 200, III)"], tone: "gold" },
      { ano: "2003", texto: ["Ministério cria", "a SGTES"], tone: "transicao" },
      { ano: "2004", texto: ["PNEPS", "(Portaria 198)"], tone: "sus" },
      { ano: "2007", texto: ["novas diretrizes", "(Portaria 1.996)"], tone: "sus" },
      { ano: "2013", texto: ["PNEP-SUS", "(Portaria 2.761)"], tone: "sus" },
    ],
    legend: [
      { tone: "gold", label: "Constituição" },
      { tone: "transicao", label: "Ministério" },
      { tone: "sus", label: "políticas de educação" },
    ],
  },
  "ed-pneps-regiao": {
    type: "grade",
    title: "Esquema da condução regional da educação permanente em saúde",
    heading: "quem conduz a PNEPS na região (Portaria 1.996/2007)",
    cols: 3,
    rows: 2,
    rowH: 96,
    rowHeights: [96, 80],
    boxes: [
      box("cgr", 1, 0, "sus", "Colegiado regional", [
        "gestores da região; faz",
        "o plano de ação (arts. 3º e 4º)",
      ]),
      box("cies", 0, 0, "primary", "CIES", [
        "integração ensino-serviço;",
        "apoia o colegiado (art. 6º)",
      ]),
      box("cib", 2, 0, "gold", "CIB", ["homologa o plano", "regional (art. 4º, II)"]),
      box(
        "comp",
        0,
        1,
        "sage",
        "Na CIES: gestores, trabalhadores, escolas da saúde e movimentos sociais",
        ["composição do art. 5º; hoje o colegiado regional é a CIR (Decreto 7.508/2011)"],
        3,
      ),
    ],
    arrows: [
      ["cies", "cgr"],
      ["cgr", "cib"],
    ],
  },
  "ed-pnep": {
    type: "grade",
    title: "Esquema dos princípios e eixos da Política Nacional de Educação Popular em Saúde",
    heading: "PNEP-SUS: seis princípios e quatro eixos",
    cols: 3,
    rows: 3,
    rowH: 52,
    rowHeights: [52, 52, 96],
    boxes: [
      box("dia", 0, 0, "gold", "diálogo"),
      box("amo", 1, 0, "gold", "amorosidade"),
      box("pro", 2, 0, "gold", "problematização"),
      box("cons", 0, 1, "gold", "construção compartilhada"),
      box("ema", 1, 1, "gold", "emancipação"),
      box("pdp", 2, 1, "gold", "projeto democrático"),
      box(
        "eix",
        0,
        2,
        "sus",
        "Eixos estratégicos",
        [
          "participação, controle social e gestão participativa · formação, comunicação",
          "e produção de conhecimento · cuidado em saúde · intersetorialidade e diálogos multiculturais",
        ],
        3,
      ),
    ],
  },
  // ---------------------------------- Visita domiciliar e ACS (T4)
  "acs-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo do agente comunitário de saúde",
    heading: "o ACS: do programa de 1991 à Constituição de 2026",
    marcos: [
      { ano: "1991", texto: ["PACS", "(programa)"], tone: "transicao" },
      { ano: "2002", texto: ["profissão criada", "(Lei 10.507)"], tone: "gold" },
      { ano: "2006", texto: ["EC 51 e", "Lei 11.350"], tone: "sus" },
      { ano: "2018", texto: ["atribuições detalhadas", "(Lei 13.595)"], tone: "sus" },
      { ano: "2026", texto: ["ACS na CF, art. 198,", "IV (EC 140)"], tone: "sus" },
    ],
    legend: [
      { tone: "transicao", label: "programa" },
      { tone: "gold", label: "lei revogada" },
      { tone: "sus", label: "norma vigente" },
    ],
  },
  "acs-requisitos": {
    type: "grade",
    title: "Esquema dos requisitos para ser agente comunitário de saúde",
    heading: "para ser ACS (Lei 11.350, art. 6º)",
    cols: 3,
    rows: 2,
    rowH: 84,
    boxes: [
      box("res", 0, 0, "sus", "Morar na área", ["desde o edital do", "processo seletivo (I)"]),
      box("cur", 1, 0, "primary", "Curso de formação", ["inicial, de no mínimo", "40 horas (II)"]),
      box("med", 2, 0, "primary", "Ensino médio", [
        "fundamental, se faltar",
        "candidato: 3 anos (§ 1º)",
      ]),
      box(
        "fora",
        0,
        1,
        "danger",
        "Não pode atuar fora da sua área (§ 2º)",
        ["a área muda se houver ameaça ao ACS ou à família dele (§ 4º)"],
        3,
      ),
    ],
  },
  "acs-atividades": {
    type: "grade",
    title: "Esquema das atividades do agente comunitário de saúde na Lei 11.350",
    heading: "o que o ACS faz (Lei 11.350, art. 3º)",
    cols: 2,
    rows: 2,
    rowH: 110,
    boxes: [
      box("pre", 0, 0, "sus", "Precípua (§ 2º)", [
        "visita casa a casa para achar",
        "sinais e sintomas e encaminhar",
        "à unidade de referência",
      ]),
      box("tip", 1, 0, "primary", "Típicas (§ 3º)", [
        "diagnóstico demográfico,",
        "registro, mobilização, visitas",
        "a grupos, condicionalidades (Cras)",
      ]),
      box("tec", 0, 1, "gold", "Com curso técnico (§ 4º)", [
        "PA, glicemia e temperatura",
        "só em caráter excepcional,",
        "assistido e encaminhando",
      ]),
      box("com", 1, 1, "sage", "Com a equipe (§ 5º)", [
        "planejar, mapear, analisar",
        "os dados das visitas e",
        "orientar fluxos da UBS",
      ]),
    ],
  },
  "acs-ciclo-visita": {
    type: "grade",
    title: "Esquema do ciclo da visita domiciliar na equipe",
    heading: "a visita não termina na porta da casa",
    cols: 4,
    rows: 1,
    rowH: 96,
    boxes: [
      box("pla", 0, 0, "primary", "Planejar", ["quem visitar", "e por quê"]),
      box("exe", 1, 0, "sus", "Visitar", ["acolher, observar", "e orientar"]),
      box("reg", 2, 0, "gold", "Registrar", ["dados para", "planejamento"]),
      box("ret", 3, 0, "sage", "Levar à equipe", ["analisar, decidir", "e replanejar"]),
    ],
    arrows: [
      ["pla", "exe"],
      ["exe", "reg"],
      ["reg", "ret"],
    ],
    notes: ["Lei 11.350, art. 3º, §§ 3º, II, e 5º, II; Caderno de Atenção Domiciliar, cap. 2"],
  },
  "acs-ad1": {
    type: "grade",
    title: "Esquema da diferença entre ações no domicílio e atenção domiciliar AD1",
    heading: "nem toda ida à casa é atenção domiciliar",
    cols: 2,
    rows: 2,
    rowH: 110,
    rowHeights: [110, 80],
    boxes: [
      box("acoes", 0, 0, "primary", "Ações no domicílio", [
        "cadastramento",
        "busca ativa",
        "vigilância",
        "educação em saúde",
      ]),
      box("ad1", 1, 0, "sus", "Atenção domiciliar AD1", [
        "pessoa que não consegue ir à UBS",
        "problema controlado, cuidado contínuo",
        "feita pela atenção básica",
        "visitas mais espaçadas",
      ]),
      box(
        "sad",
        0,
        1,
        "gold",
        "AD2 e AD3: mais complexas, com o Serviço de Atenção Domiciliar (EMAD e EMAP)",
        ["a mesma pessoa pode mudar de modalidade conforme evolui"],
        2,
      ),
    ],
  },

  // ---------------------------------- Abordagem familiar e comunitária (T4)
  "fam-genograma": {
    type: "grade",
    title: "Esquema dos símbolos básicos do genograma",
    heading: "genograma: a família em pelo menos três gerações",
    cols: 3,
    rows: 2,
    rowH: 82,
    boxes: [
      box("h", 0, 0, "primary", "Quadrado", ["homem"]),
      box("m", 1, 0, "primary", "Círculo", ["mulher"]),
      box("x", 2, 0, "danger", "X no símbolo", ["falecido, com idade", "e causa da morte"]),
      box("cas", 0, 1, "sus", "Linha contínua", ["casamento; dela", "descem os filhos"]),
      box("sep", 1, 1, "gold", "Pontilhada ou cortada", ["união sem casamento;", "separação"]),
      box("dom", 2, 1, "sage", "Linha em volta", ["quem mora", "no mesmo domicílio"]),
    ],
    notes: ["cada pessoa ganha nome, idade, ocupação e doenças atuais"],
  },
  "fam-ecomapa": {
    type: "grade",
    title: "Esquema de como se desenha o ecomapa",
    heading: "ecomapa: a família e o mundo em volta dela",
    cols: 4,
    rows: 2,
    rowH: 70,
    rowHeights: [70, 82],
    boxes: [
      box(
        "cen",
        0,
        0,
        "sus",
        "No centro, a família; em círculos externos, escola, UBS, igreja, trabalho, vizinhos",
        [],
        4,
      ),
      box("for", 0, 1, "primary", "Contínua", ["ligação forte"]),
      box("fra", 1, 1, "primary", "Pontilhada", ["ligação frágil"]),
      box("tor", 2, 1, "danger", "Tortuosa", ["estresse e conflito"]),
      box("set", 3, 1, "gold", "Seta", ["fluxo de energia", "e de recursos"]),
    ],
  },
  "fam-geno-eco": {
    type: "grade",
    title: "Esquema da diferença entre genograma e ecomapa",
    heading: "genograma × ecomapa: que pergunta cada um responde",
    cols: 2,
    rows: 1,
    rowH: 130,
    boxes: [
      box("gen", 0, 0, "primary", "Genograma", [
        "quem é a família e como se relaciona?",
        "que doenças se repetem nas gerações?",
        "estrutura e dinâmica interna",
        "pelo menos três gerações",
      ]),
      box("eco", 1, 0, "sus", "Ecomapa", [
        "com que apoios a família conta?",
        "que ligações são fortes ou frágeis?",
        "relação com a comunidade",
        "retrato de um momento da família",
      ]),
    ],
  },
  "fam-cuidador": {
    type: "grade",
    title: "Esquema do cuidador e da pactuação com a família na atenção domiciliar",
    heading: "cuidar em casa é pacto, não imposição",
    cols: 3,
    rows: 1,
    rowH: 120,
    boxes: [
      box("con", 0, 0, "sus", "Consentimento", [
        "da família e do usuário,",
        "por escrito; a atenção",
        "domiciliar não é imposta",
      ]),
      box("cui", 1, 0, "primary", "Cuidador", [
        "familiar ou não, sem",
        "formação técnica; é elo",
        "entre usuário e equipe",
      ]),
      box("pac", 2, 0, "gold", "Pactuação", [
        "reuniões com a família",
        "para planejar e rever;",
        "apoio ao cuidador",
      ]),
    ],
    notes: ["Caderno de Atenção Domiciliar, v. 1, itens 2.3.2, 2.4 e 2.6.2"],
  },
  "fam-comunidade": {
    type: "grade",
    title: "Esquema da abordagem comunitária da equipe e do agente comunitário",
    heading: "da casa para a comunidade",
    cols: 3,
    rows: 2,
    rowH: 84,
    boxes: [
      box("map", 0, 0, "primary", "Mapear", ["diagnóstico demográfico", "e sociocultural"]),
      box("mob", 1, 0, "sus", "Mobilizar", ["estimular participação", "nas políticas públicas"]),
      box("red", 2, 0, "sage", "Fazer redes", ["igrejas, associações,", "ONGs, voluntários"]),
      box("cra", 0, 1, "gold", "Cras", ["condicionalidades", "de programas sociais"]),
      box("dev", 1, 1, "primary", "Devolver", ["dados levantados", "à comunidade"]),
      box("pla", 2, 1, "sus", "Planejar junto", ["ações sobre os", "determinantes"]),
    ],
    notes: ["Lei 11.350, art. 3º, §§ 3º e 5º; Caderno de Atenção Domiciliar, item 2.3.4"],
  },
  // ---------------------------------- Saúde planetária (T7)
  "pl-linha-tempo": {
    type: "linha",
    title: "Esquema da linha do tempo da saúde ambiental à saúde planetária",
    heading: "do ambiente na Constituição ao plano de adaptação do SUS",
    marcos: [
      { ano: "1988", texto: ["CF, art. 225:", "meio ambiente"], tone: "gold" },
      { ano: "2009", texto: ["fronteiras", "planetárias"], tone: "transicao" },
      { ano: "2015", texto: ["Comissão", "Rockefeller–Lancet"], tone: "transicao" },
      { ano: "2024", texto: ["grupo do AdaptaSUS", "(Portaria 3.058)"], tone: "sus" },
      { ano: "2025", texto: ["AdaptaSUS", "lançado"], tone: "sus" },
    ],
    legend: [
      { tone: "gold", label: "Constituição" },
      { tone: "transicao", label: "ciência" },
      { tone: "sus", label: "SUS" },
    ],
  },
  "pl-conceitos": {
    type: "grade",
    title: "Esquema dos conceitos de saúde ambiental, Uma Só Saúde e saúde planetária",
    heading: "três lentes, do mais próximo ao mais amplo",
    cols: 3,
    rows: 1,
    rowH: 120,
    boxes: [
      box("amb", 0, 0, "primary", "Saúde ambiental", [
        "impactos de fatores",
        "ambientais, naturais ou",
        "humanos, na saúde",
      ]),
      box("one", 1, 0, "sage", "Uma Só Saúde", [
        "pessoas, animais, plantas",
        "e ecossistemas juntos;",
        "zoonoses, resistência",
      ]),
      box("pla", 2, 0, "sus", "Saúde planetária", [
        "saúde da civilização",
        "humana e dos sistemas",
        "naturais de que depende",
      ]),
    ],
    arrows: [
      ["amb", "one"],
      ["one", "pla"],
    ],
  },
  "pl-caminho": {
    type: "grade",
    title: "Esquema do caminho de uma mudança ambiental até um agravo atendido na UBS",
    heading: "do clima ao consultório: cada elo tem uma ação",
    cols: 4,
    rows: 2,
    rowH: 96,
    rowHeights: [96, 84],
    boxes: [
      box("mud", 0, 0, "gold", "Mudança", ["calor extremo, chuva,", "seca, queimada"]),
      box("exp", 1, 0, "primary", "Exposição", ["água, ar, alimento,", "vetores, moradia"]),
      box("agr", 2, 0, "danger", "Agravo", ["diarreia, dengue,", "calor, fome, ansiedade"]),
      box("ubs", 3, 0, "sus", "Na UBS", ["acolher, tratar,", "notificar, vigiar"]),
      box(
        "acoes",
        0,
        1,
        "sage",
        "Em cada elo: território, vigilância ambiental, ACS e ACE, educação, outros setores",
        ["os mais pobres, crianças, idosos e doentes crônicos sofrem primeiro (OMS)"],
        4,
      ),
    ],
    arrows: [
      ["mud", "exp"],
      ["exp", "agr"],
      ["agr", "ubs"],
    ],
  },
  "pl-vsa": {
    type: "grade",
    title: "Esquema dos programas de vigilância em saúde ambiental do Ministério da Saúde",
    heading: "vigilância em saúde ambiental: o que se vigia",
    cols: 3,
    rows: 2,
    rowH: 84,
    boxes: [
      box("agua", 0, 0, "primary", "Vigiagua", ["água para consumo", "humano"]),
      box("ar", 1, 0, "primary", "Vigiar", ["poluentes do ar,", "partículas e gases"]),
      box("peq", 2, 0, "danger", "Vigipeq", ["agrotóxicos, amianto,", "mercúrio, benzeno, chumbo"]),
      box("arsh", 0, 1, "gold", "ARSH", ["avaliação de risco de", "populações expostas"]),
      box("ace", 1, 1, "sage", "ACE", ["combate às endemias", "no território"]),
      box("clima", 2, 1, "sus", "AdaptaSUS", ["adaptação à", "mudança do clima"]),
    ],
  },
  "pl-adaptasus": {
    type: "grade",
    title: "Esquema dos eixos do plano de adaptação do SUS à mudança do clima",
    heading: "AdaptaSUS (2025): eixos, com a equidade no centro",
    cols: 4,
    rows: 2,
    rowH: 60,
    rowHeights: [60, 84],
    boxes: [
      box("vig", 0, 0, "sus", "Vigilância"),
      box("ate", 1, 0, "sus", "Atenção"),
      box("pro", 2, 0, "sus", "Promoção"),
      box("cti", 3, 0, "sus", "Ciência e produção"),
      box(
        "tra",
        0,
        1,
        "gold",
        "Transversais: insumos, infraestrutura, financiamento, força de trabalho, informação",
        ["27 objetivos e 93 metas, com prazos até 2035"],
        4,
      ),
    ],
  },
  "pl-lei": {
    type: "grade",
    title: "Esquema do meio ambiente na Constituição e na Lei 8.080",
    heading: "o ambiente já é assunto do SUS por lei",
    cols: 2,
    rows: 2,
    rowH: 98,
    boxes: [
      box("c225", 0, 0, "gold", "CF, art. 225", [
        "meio ambiente equilibrado,",
        "dever do poder público e de",
        "todos, para as futuras gerações",
      ]),
      box("c200", 1, 0, "gold", "CF, art. 200, VIII", [
        "SUS colabora na proteção",
        "do meio ambiente, inclusive",
        "o do trabalho",
      ]),
      box("l6", 0, 1, "sus", "Lei 8.080, arts. 3º e 6º", [
        "ambiente e saneamento são",
        "determinantes (3º); SUS atua no",
        "saneamento e no ambiente (6º)",
      ]),
      box("l18", 1, 1, "sus", "Lei 8.080, art. 18, VI", [
        "município colabora na",
        "fiscalização das agressões",
        "ao ambiente que afetam a saúde",
      ]),
    ],
  },
} as const satisfies Record<string, SusFigure>;

export type SusFigureKind = keyof typeof SUS_FIGURES;

export const SUS_FIGURE_KINDS = Object.keys(SUS_FIGURES) as [SusFigureKind, ...SusFigureKind[]];

/** A descrição do quadro para quem não vê: título, cada caixa e as notas. */
export function describeSusFigure(kind: SusFigureKind): string {
  return describeDataFigure(SUS_FIGURES[kind]);
}

/**
 * A descrição de qualquer quadro feito de dados (os de IESCG I e os da aula de
 * osteologia, em domain/esquemas-osso), a partir do próprio dado do desenho.
 */
export function describeDataFigure(f: SusFigure): string {
  if (f.type === "linha") {
    const marcos = f.marcos.map((m) => `${m.ano}: ${m.texto.join(" ")}`).join(". ");
    const legenda = f.legend.map((l) => l.label).join(", ");
    return `Linha do tempo: ${f.heading}. ${marcos}. As cores separam: ${legenda}.`;
  }
  const caixas = f.boxes
    .map((b) => (b.lines?.length ? `${b.title}: ${b.lines.join(" ")}` : b.title))
    .join(". ");
  const notas = f.notes?.length ? ` ${f.notes.join(". ")}.` : "";
  return `Quadro: ${f.heading}. ${caixas}.${notas}`;
}

/** O topo de cada linha da grade e a altura total das linhas. */
export function gradeRows(f: SusGrade): {
  readonly tops: readonly number[];
  readonly total: number;
} {
  const heights = Array.from({ length: f.rows }, (_, i) => f.rowHeights?.[i] ?? f.rowH);
  const tops: number[] = [];
  let acc = 0;
  for (const h of heights) {
    tops.push(acc);
    acc += h;
  }
  return { tops, total: acc };
}

/** A altura de uma linha da grade. */
export function gradeRowHeight(f: SusGrade, row: number): number {
  return f.rowHeights?.[row] ?? f.rowH;
}
