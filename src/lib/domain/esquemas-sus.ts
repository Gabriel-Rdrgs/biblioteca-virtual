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
} as const satisfies Record<string, SusFigure>;

export type SusFigureKind = keyof typeof SUS_FIGURES;

export const SUS_FIGURE_KINDS = Object.keys(SUS_FIGURES) as [SusFigureKind, ...SusFigureKind[]];

/** A descrição do quadro para quem não vê: título, cada caixa e as notas. */
export function describeSusFigure(kind: SusFigureKind): string {
  const f: SusFigure = SUS_FIGURES[kind];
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
