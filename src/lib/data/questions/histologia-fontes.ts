import type { Provenance } from "@/lib/domain/provenance";

/**
 * As páginas do Gartner usadas no conteúdo de histologia (resumos, cartões,
 * questões). `page` é a página do PDF da biblioteca, que abre no leitor;
 * `printed`, a impressa (conferida no PDF: no corpo do livro é a do PDF
 * menos 1, mas no começo a diferença é outra).
 */
export const gartner = (
  chapter: string,
  section: string,
  page: number,
  printed: number,
  locator?: string,
): Provenance => ({
  book: "gartner-tratado-de-histologia",
  chapter,
  section,
  page,
  printedPage: String(printed),
  ...(locator ? { locator } : {}),
});

const NERVOSO = "9 — Tecido nervoso";
const MUSCULO = "8 — Músculo";
const EPITELIO = "5 — Epitélio e glândulas";
const SANGUE = "10 — Sangue e hematopoese";
const CARTILAGEM = "7 — Cartilagem e osso";
const RESPIRATORIO = "15 — Sistema respiratório";
const MEC = "4 — Matriz extracelular";
const CONJUNTIVO = "6 — Tecido conjuntivo";

export const GARTNER = {
  // Cap. 4 — Matriz extracelular
  mecVisaoGeral: gartner(MEC, "Matriz extracelular — visão geral, origem mesenquimal e líquido tissular", 56, 55),
  mecSfaGags: gartner(MEC, "Substância fundamental amorfa — glicosaminoglicanos (GAGs)", 57, 56, "Quadro 4.1"),
  mecProteoglicanos: gartner(MEC, "Proteoglicanos e agregados de agrecano em escova de garrafa", 58, 57, "Fig. 4.3"),
  mecGlicoproteinas: gartner(MEC, "Glicoproteínas multiadesivas, integrinas e distroglicanos", 60, 59),
  mecMembranaBasal: gartner(MEC, "Membrana basal — lâmina lúcida, lâmina densa e lâmina reticular", 61, 60),
  mecColageno: gartner(MEC, "Fibras colágenas — tropocolágeno, biossíntese e estrias de 67 nm", 63, 62),
  mecColagenoTipos: gartner(MEC, "Tipos de colágeno (I, II, III, IV, V e VII)", 65, 64, "Quadro 4.2"),
  mecReticularesElastinas: gartner(MEC, "Fibras reticulares (colágeno III) e fibras elásticas (elastina e desmosina)", 67, 66),
  // Cap. 6 — Tecido conjuntivo
  conjuntivoCelulasFixas: gartner(CONJUNTIVO, "Células fixas — fibroblastos, pericitos, mastócitos e macrófagos", 91, 90),
  conjuntivoMastocitos: gartner(CONJUNTIVO, "Mastócitos — mediadores primários e secundários", 96, 95, "Fig. 6.11 e Quadro 6.1"),
  conjuntivoCelulasTransitorias: gartner(CONJUNTIVO, "Células transitórias — plasmócitos, neutrófilos, eosinófilos, basófilos, monócitos e linfócitos", 98, 97),
  conjuntivoFrouxoDenso: gartner(CONJUNTIVO, "TCPD — conjuntivo frouxo, denso não modelado e denso modelado", 101, 100),
  conjuntivoEspeciais: gartner(CONJUNTIVO, "Variedades especiais — tecidos elástico, reticular e mucoso", 104, 103),
  adiposoBioquimica: gartner(CONJUNTIVO, "Tecido adiposo — lipogênese (LPL), lipólise (LHS) e regulação endócrina (leptina)", 95, 94),
  adiposoPardo: gartner(CONJUNTIVO, "Tecido adiposo multilocular (pardo) e termogenina", 95, 94),
  // Cap. 7 — Cartilagem e osso
  cartilagem: gartner(CARTILAGEM, "Cartilagem — condrócitos em lacunas, sem vasos; pericôndrio", 106, 105),
  cartilagemCrescimento: gartner(CARTILAGEM, "Grupos isógenos; as duas camadas do pericôndrio; crescimento", 107, 106, "Fig. 7.1"),
  cartilagemTipos: gartner(CARTILAGEM, "Tipos de cartilagem; matriz territorial e interterritorial", 108, 107, "Quadro 7.1"),
  cartilagemRegulacao: gartner(CARTILAGEM, "Regulação hormonal e vitamínica da cartilagem; disco intervertebral e reparo", 110, 109, "Quadro 7.2"),
  ossoMatriz: gartner(CARTILAGEM, "Matriz óssea — componente inorgânico (hidroxiapatita) e orgânico (colágeno I); métodos de preparo", 112, 111),
  ossoCelulas: gartner(CARTILAGEM, "Células ósseas — osteoprogenitoras, osteoblastos, osteócitos e osteoclastos", 113, 112),
  ossoControleHormonal: gartner(CARTILAGEM, "Acoplamento PTH/OPGL/OPG/calcitonina e 4 regiões do osteoclasto", 115, 114),
  ossoTipos: gartner(CARTILAGEM, "Osso compacto (cortical) vs. osso esponjoso (trabecular)", 116, 115),
  ossoOssificacao: gartner(CARTILAGEM, "Ossificação intramembranosa e endocondral; 5 zonas da placa epifisária", 120, 119, "Quadro 7.3"),
  ossoRemodelacaoFraturas: gartner(CARTILAGEM, "Remodelação óssea, consolidação de fraturas (calo externo) e vitaminas A, C e D", 124, 123, "Quadro 7.4"),
  // Cap. 10 — Sangue e hematopoese
  sanguePlasmaProteinas: gartner(SANGUE, "Plasma vs. soro, hematócrito e proteínas plasmáticas", 181, 180, "Quadro 10.1"),
  plaquetasUltraestrutura: gartner(SANGUE, "Plaquetas — túbulo aberto, túbulo denso e grânulos α, δ e λ", 192, 191, "Quadro 10.4"),
  medulaOssea: gartner(SANGUE, "Medula óssea vermelha e amarela; fases pré-natais da hematopoese", 194, 193),
  hematopoeseFatores: gartner(SANGUE, "Hematopoese pós-natal, fator steel e fatores de crescimento hematopoéticos", 196, 195, "Quadro 10.6"),
  eritropoese: gartner(SANGUE, "Eritropoese — estágios de maturação do pró-eritroblasto ao eritrócito", 199, 198, "Quadro 10.7"),
  granulocitopoese: gartner(SANGUE, "Granulocitopoese, monocitopoese, trombocitopoese (endomitose) e linfopoese", 201, 200, "Quadro 10.8"),
  bronquiolo: gartner(RESPIRATORIO, "Bronquíolos — sem cartilagem, com células de Clara", 288, 290),
  bronquioloParede: gartner(RESPIRATORIO, "Bronquíolos — epitélio, lâmina própria sem glândulas, músculo liso", 289, 291),
  prata: gartner("9 — Tecido nervoso", "Neurofibrilas na impregnação pela prata", 154, 153),
  ganglioSensitivo: gartner("9 — Tecido nervoso", "Gânglios sensitivos — corpos pseudounipolares e células capsulares", 171, 170),
  ganglioCapsula: gartner("9 — Tecido nervoso", "Gânglios sensitivos — cápsula; prolongamentos central e periférico", 172, 171),
  medulaEspinal: gartner("9 — Tecido nervoso", "Sistema nervoso central — substância branca e cinzenta; medula espinhal em H", 173, 172),
  osteon: gartner(CARTILAGEM, "Osso compacto — sistemas lamelares e sistema de Havers", 117, 116),
  canaisHaversVolkmann: gartner(CARTILAGEM, "Canais de Havers e de Volkmann", 118, 117),
  conjuntivoDensoModelado: gartner("6 — Tecido conjuntivo", "Tecido conjuntivo denso modelado — tendões", 103, 102),
  sangueTecido: gartner(SANGUE, "Sangue — tecido conjuntivo especializado", 180, 179, "Fig. 10.1"),
  sangueEsfregaco: gartner(SANGUE, "Sangue — o esfregaço e os corantes", 181, 180),
  hemacias: gartner(SANGUE, "Hemácias", 182, 181, "Fig. 10.3"),
  hemaciasCor: gartner(SANGUE, "Hemácias — sem núcleo; cor no Giemsa e no Wright; 120 dias", 183, 182),
  leucocitos: gartner(SANGUE, "Leucócitos; neutrófilos", 185, 184),
  quadroLeucocitos: gartner(SANGUE, "Leucócitos", 186, 185, "Quadro 10.3"),
  eosinofilos: gartner(SANGUE, "Eosinófilos", 188, 187),
  basofilos: gartner(SANGUE, "Basófilos", 189, 188),
  monocitosLinfocitos: gartner(SANGUE, "Monócitos e linfócitos", 190, 189),
  plaquetas: gartner(SANGUE, "Plaquetas", 191, 190),
  membranaLipidios: gartner("2 — Citoplasma", "Plasmalema", 15, 11),
  adiposoExtraido: gartner("6 — Tecido conjuntivo", "Tecido adiposo", 94, 93, "Fig. 6.6"),
  schwann: gartner(NERVOSO, "Células de Schwann", 159, 158),
  ranvier: gartner(NERVOSO, "Células de Schwann — nódulos de Ranvier e lâmina basal", 160, 159),
  nervosPerifericos: gartner(NERVOSO, "Nervos periféricos — envoltório de tecido conjuntivo", 166, 165),
  endoneuro: gartner(NERVOSO, "Nervos periféricos — endoneuro; classificação funcional", 167, 166, "Fig. 9.22"),
  conducao: gartner(NERVOSO, "Velocidade de condução", 168, 167),
  musculoEnvoltorios: gartner(MUSCULO, "Músculo esquelético — envoltórios; microscopia óptica", 129, 128),
  musculoCorteTransversal: gartner(MUSCULO, "Músculo esquelético — microscopia óptica", 131, 130, "Fig. 8.3"),
  cardiacoDiscos: gartner(MUSCULO, "Músculo cardíaco — discos intercalares", 143, 142, "Figs. 8.17 e 8.18"),
  cardiacoDiagrama: gartner(MUSCULO, "Músculo cardíaco", 144, 143, "Fig. 8.19"),
  liso: gartner(MUSCULO, "Músculo liso", 145, 144),
  lisoCorposDensos: gartner(MUSCULO, "Músculo liso — corpos densos", 146, 145),
  cardiacoRegeneracao: gartner(MUSCULO, "Regeneração do músculo cardíaco", 148, 147),
  quadroMusculos: gartner(MUSCULO, "Comparação entre os três tipos de músculo", 149, 148, "Quadro 8.3"),
  epitelioNaoQueratinizado: gartner(EPITELIO, "Epitélio pavimentoso estratificado (não queratinizado)", 72, 71, "Fig. 5.1"),
  epitelioQueratinizadoTransicao: gartner(EPITELIO, "Epitélio queratinizado; epitélio de transição", 73, 72),
  pele: gartner("14 — Tegumento", "Pele: epiderme, derme e hipoderme", 264, 265),
  peleQuadro: gartner("14 — Tegumento", "Camadas da pele espessa", 266, 267, "Quadro 14.1"),
  esofago: gartner("17 — Canal alimentar", "Esôfago", 310, 313),
  arteriaElastica: gartner("11 — Sistema circulatório", "Artérias elásticas", 209, 208),
  adventiciaVasa: gartner("11 — Sistema circulatório", "Túnica adventícia; vasa vasorum", 207, 206),
  adiposo: gartner("6 — Tecido conjuntivo", "Tecido adiposo unilocular", 94, 93, "Fig. 6.6"),
  alveolo: gartner("15 — Sistema respiratório", "Alvéolos — pneumócitos do tipo I", 291, 293),
  septoInteralveolar: gartner("15 — Sistema respiratório", "Septo interalveolar", 290, 292),
  pneumocitoII: gartner("15 — Sistema respiratório", "Pneumócitos do tipo II", 292, 294),
  macrofagoAlveolar: gartner("15 — Sistema respiratório", "Macrófagos alveolares", 293, 295),
  cortexCerebral: gartner(NERVOSO, "Córtex cerebral", 176, 175),
  cerebelo: gartner(NERVOSO, "Córtex cerebelar", 177, 176),
  arteriaMuscular: gartner("11 — Sistema circulatório", "Túnicas da parede; limitante elástica interna; média", 207, 206),
  tireoide: gartner("13 — Sistema endócrino", "Tireoide — folículos", 252, 252),
  salivarSecretora: gartner("18 — Glândulas do sistema digestivo", "Glândulas salivares — porção secretora", 334, 337),
  salivarMioepitelial: gartner("18 — Glândulas do sistema digestivo", "Glândulas salivares — células mioepiteliais", 335, 338, "Fig. 18.1"),
  muscularExterna: gartner("17 — Canal alimentar", "Muscular externa", 308, 311),
  colon: gartner("17 — Canal alimentar", "Intestino grosso — cólon", 330, 333),
  colonMuco: gartner("17 — Canal alimentar", "Cólon — muco e HCO3-", 331, 334),
} as const;
