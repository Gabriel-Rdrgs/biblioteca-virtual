import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { histologiaConjuntivoObjetivas } from "./histologia-conjuntivo";
import { histologiaObjetivas } from "./histologia-objetivas";

/**
 * Histologia: um eixo por tema, e cada tema é uma lâmina do microscópio
 * (data/histologia). O eixo vira tópico com o fluxo completo — a aula
 * (topicos/aulas), os cartões (flashcards/histologia.json), estas questões
 * e a lâmina, nos modos estudo e prova.
 *
 * Os temas não dependem de turma nem de aula: valem para qualquer
 * disciplina que estude o tecido. `disciplineId` só diz onde ele cai na
 * grade de MAC I.
 */
export const histologiaArea: QuestionArea = {
  id: "histologia",
  disciplineId: "mac-1",
  label: "Histologia",
  shortLabel: "Histologia",
  sourceNote:
    "Questões escritas a partir de Gartner, Tratado de Histologia em Cores (GEN Guanabara Koogan), com a página de cada resposta. Imagens: lâminas do GTEx (CC BY 4.0).",
  axes: [
    {
      id: "nervo-periferico",
      label: "Nervo periférico",
      group: "tecido nervoso",
      remedy:
        "Volte à lâmina: do nervo inteiro (epineuro) ao fascículo (perineuro) e à fibra (endoneuro, mielina). Diga em voz alta o que cada bainha envolve.",
    },
    {
      id: "musculo-esqueletico",
      label: "Músculo estriado esquelético",
      group: "tecido muscular",
      remedy: "Núcleo na borda e estrias: esquelético. Revise as três bainhas — epimísio, perimísio, endomísio — e o que cada uma envolve.",
    },
    {
      id: "musculo-cardiaco",
      label: "Músculo estriado cardíaco",
      group: "tecido muscular",
      remedy: "Núcleo central, células que se ramificam e discos intercalares: revise as duas partes do disco e por que o coração cicatriza.",
    },
    {
      id: "musculo-liso",
      label: "Músculo liso",
      group: "tecido muscular",
      remedy: "Sem estrias, célula fusiforme com núcleo central: compare na tabela dos três músculos.",
    },
    {
      id: "esofago",
      label: "Epitélio estratificado pavimentoso não queratinizado",
      group: "tecido epitelial",
      remedy: "Superfície achatada e com núcleo: não queratinizado. Compare com a pele (córnea) e a bexiga (abóbada).",
    },
    {
      id: "pele",
      label: "Pele",
      group: "tecido epitelial",
      remedy: "Epiderme queratinizada sobre derme densa: revise as camadas de baixo para cima e o que cada uma tem.",
    },
    {
      id: "bexiga",
      label: "Epitélio de transição (urotélio)",
      group: "tecido epitelial",
      remedy: "Superfície de células grandes e abauladas, só no trato urinário: compare com os outros estratificados.",
    },
    {
      id: "aorta",
      label: "Artéria elástica",
      group: "tecido conjuntivo",
      remedy: "Uma média enorme de membranas elásticas fenestradas: revise as três túnicas e o que cada uma tem.",
    },
    {
      id: "conjuntivo-geral",
      label: "Matriz extracelular, fibras e células do conjuntivo",
      group: "tecido conjuntivo",
      remedy:
        "Siga a cadeia causal: GAGs/proteoglicanos (compressão e gel), membrana basal (lúcida + densa + reticular), fibras (colágeno I–VII, reticulares argirófilas, elastina/desmosina) e células residentes vs. transitórias.",
    },
    {
      id: "tcpd",
      label: "Tecido conjuntivo propriamente dito e variedades especiais",
      group: "tecido conjuntivo",
      remedy:
        "Compare proporção de SFA, células e orientação das fibras: frouxo (trocas/defesa), denso não modelado (tração multidirecional), denso modelado (tendão, reparo lento) e especiais (elástico, reticular e mucoso).",
    },
    {
      id: "tecido-adiposo",
      label: "Tecido adiposo unilocular e multilocular",
      group: "tecido conjuntivo",
      remedy:
        "Compare unilocular (anel de sinete, LPL, LHS, leptina) com multilocular (múltiplas gotas, núcleo central, termogenina) — e não confunda com o pulmão.",
    },
    {
      id: "tecido-osseo",
      label: "Tecido ósseo, ossificação e placa epifisária",
      group: "tecido conjuntivo",
      remedy:
        "Revise a matriz (65% hidroxiapatita / 35% colágeno I), o eixo indireto PTH → osteoblasto → OPGL → osteoclasto, ósteons vs. trabéculas e as 5 zonas da placa epifisária.",
    },
    {
      id: "pulmao",
      label: "Pulmão",
      group: "órgãos",
      remedy: "Os dois pneumócitos, o macrófago e o septo com capilares.",
    },
    {
      id: "cortex-cerebral",
      label: "Córtex cerebral",
      group: "tecido nervoso",
      remedy: "Seis camadas de substância cinzenta sobre a branca: compare com o cerebelo.",
    },
    {
      id: "cerebelo",
      label: "Cerebelo",
      group: "tecido nervoso",
      remedy: "Molecular, Purkinje e granulosa, de fora para dentro: ache cada uma na folha.",
    },
    {
      id: "arteria-muscular",
      label: "Artéria muscular",
      group: "tecido conjuntivo",
      remedy: "Média de músculo liso entre as limitantes elásticas: compare com a aorta.",
    },
    {
      id: "glandula-salivar",
      label: "Glândula salivar",
      group: "tecido epitelial",
      remedy: "Ácinos serosos e mucosos, mioepiteliais e ductos: o caminho da saliva.",
    },
    {
      id: "tireoide",
      label: "Tireoide",
      group: "órgãos",
      remedy: "Folículo = epitélio cúbico + coloide: o hormônio guardado fora da célula.",
    },
    {
      id: "colon",
      label: "Cólon",
      group: "órgãos",
      remedy: "Sem vilosidades, criptas com caliciformes, muscular externa com o plexo de Auerbach.",
    },
    {
      id: "esfregaco-sangue",
      label: "Esfregaço de sangue",
      group: "tecido conjuntivo",
      remedy: "Olhe o núcleo do leucócito: lóbulos, dois lóbulos com grânulos rosa-escuros, redondo e denso, ou grande em rim.",
    },
    {
      id: "cartilagem",
      label: "Cartilagem",
      group: "tecido conjuntivo",
      remedy: "Lacuna, grupo isógeno, pericôndrio: ache cada um na placa e lembre que a cartilagem não tem vasos.",
    },
    {
      id: "medula-espinal",
      label: "Medula espinal e gânglio sensitivo",
      group: "tecido nervoso",
      remedy: "Na medula, a cinzenta é o H por dentro; no gânglio, corpos pseudounipolares com células capsulares.",
    },
  ],
  figures: [],
};

export const histologiaQuestions: readonly BankQuestion[] = [
  ...histologiaObjetivas,
  ...histologiaConjuntivoObjetivas,
];
