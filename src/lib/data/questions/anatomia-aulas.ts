import type { BankQuestion } from "@/lib/domain/exam-types";
import type { Provenance } from "@/lib/domain/provenance";

/**
 * Questões dos eixos que têm aula escrita (data/topicos/aulas). Saem dos
 * mesmos trechos do Moore citados na aula — nada aqui que não esteja na
 * fonte. Revisadas pelo Gabriel em 05/12/2026.
 */

const moore = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

const base = { areaId: "anatomia", reviewStatus: "ok", kind: "objetiva", points: 1 } as const;
const irrigacao = { ...base, axisId: "irrigacao-ms", topic: "Irrigação do membro superior" } as const;

export const anatomiaAulasObjetivas: BankQuestion[] = [
  {
    ...irrigacao,
    id: "anat-irr-o1",
    difficulty: 2,
    stem: "Na dissecção da axila, o professor rebate o músculo peitoral menor e pede os ramos da parte da artéria axilar que fica posterior a ele.",
    command: "Essa parte da artéria axilar dá origem às artérias:",
    options: {
      a: "torácica superior, apenas.",
      b: "subescapular e circunflexas anterior e posterior do úmero.",
      c: "toracoacromial e torácica lateral.",
      d: "supraescapular e dorsal da escápula.",
    },
    answer: "c",
    explanation:
      "O peitoral menor divide a axilar em três partes, e o número da parte é o número de ramos. A 2ª parte, posterior ao músculo, dá dois: toracoacromial e torácica lateral. A 1ª dá a torácica superior; a 3ª, a subescapular e as circunflexas do úmero.",
    provenance: [moore("3", "Axila — Artéria axilar", 287)],
  },
  {
    ...irrigacao,
    id: "anat-irr-o2",
    difficulty: 2,
    stem: "Ao descrever uma angiografia do membro superior, o residente precisa dizer em que ponto a artéria axilar passa a se chamar artéria braquial.",
    command: "A artéria axilar termina:",
    options: {
      a: "na margem lateral da costela I.",
      b: "na margem inferior do músculo redondo maior.",
      c: "na margem medial do músculo peitoral menor.",
      d: "na fossa cubital, diante do colo do rádio.",
    },
    answer: "b",
    explanation:
      "A axilar começa na margem lateral da costela I, como continuação da subclávia, e vira braquial na margem inferior do redondo maior. A braquial termina na fossa cubital, onde se divide em radial e ulnar.",
    provenance: [
      moore("3", "Axila — Artéria axilar", 287),
      moore("3", "Braço — Artéria braquial", 308),
    ],
  },
  {
    ...irrigacao,
    id: "anat-irr-o3",
    difficulty: 5,
    stem: "Um paciente com ferimento na axila precisa ter a artéria axilar ligada entre a costela I e a origem da artéria subescapular.",
    command: "O braço continua irrigado porque:",
    options: {
      a: "as anastomoses ao redor da escápula levam o sangue da subclávia à subescapular, cujo fluxo se inverte até a 3ª parte da axilar.",
      b: "a artéria braquial profunda passa a receber sangue diretamente da subclávia.",
      c: "a artéria torácica lateral assume a irrigação do braço pela parede torácica.",
      d: "as anastomoses periarticulares do cotovelo levam o sangue de volta até a axila.",
    },
    answer: "a",
    explanation:
      "Supraescapular, dorsal da escápula e intercostais se anastomosam com a subescapular (pela circunflexa da escápula). Com a ligadura acima da subescapular, o fluxo nela se inverte e o sangue chega à 3ª parte da axilar. Abaixo da subescapular (até a braquial profunda), a colateral é inadequada.",
    provenance: [
      moore("3", "Anatomia clínica: Axila — Anastomoses arteriais periescapulares", 298),
    ],
  },
  {
    ...irrigacao,
    id: "anat-irr-o4",
    difficulty: 2,
    stem: "Um jogador de futebol cai sobre o ombro e sofre fratura do colo cirúrgico do úmero.",
    command:
      "O nervo em contato com essa região do osso e a artéria que o acompanha pelo espaço quadrangular são, respectivamente:",
    options: {
      a: "radial e braquial profunda.",
      b: "ulnar e colateral ulnar superior.",
      c: "musculocutâneo e circunflexa anterior do úmero.",
      d: "axilar e circunflexa posterior do úmero.",
    },
    answer: "d",
    explanation:
      "O colo cirúrgico está em contato com o nervo axilar. A circunflexa posterior do úmero atravessa o espaço quadrangular com ele; as duas circunflexas circundam o colo cirúrgico.",
    provenance: [
      moore("3", "Anatomia clínica: Ossos do membro superior — Fraturas do úmero", 245),
      moore("3", "Axila — Artéria axilar", 289, "Quadro 3.7 e texto"),
    ],
  },
  {
    ...irrigacao,
    id: "anat-irr-o5",
    difficulty: 1,
    stem: "Na dissecção da região braquial posterior, a cabeça lateral do tríceps braquial é rebatida para expor o sulco do nervo radial.",
    command: "No sulco, o nervo radial é acompanhado pela artéria:",
    options: {
      a: "colateral ulnar inferior.",
      b: "braquial profunda.",
      c: "circunflexa posterior do úmero.",
      d: "nutrícia do úmero.",
    },
    answer: "b",
    explanation:
      "A braquial profunda, maior ramo e de origem mais alta da braquial, acompanha o nervo radial no sulco do nervo radial e irriga o compartimento posterior do braço.",
    provenance: [moore("3", "Braço — Artéria braquial", 309)],
  },
  {
    ...irrigacao,
    id: "anat-irr-o6",
    difficulty: 3,
    stem: "Artéria e nervo supraescapulares chegam juntos à margem superior da escápula, onde o ligamento transverso superior fecha a incisura da escápula.",
    command: "Em relação a esse ligamento:",
    options: {
      a: "artéria e nervo passam sob o ligamento.",
      b: "a artéria passa sob o ligamento, e o nervo, sobre ele.",
      c: "a artéria passa sobre o ligamento, e o nervo, sob ele.",
      d: "artéria e nervo passam sobre o ligamento.",
    },
    answer: "c",
    explanation:
      "A artéria supraescapular passa sobre o ligamento transverso da escápula até a fossa supraespinal; o nervo supraescapular passa pela incisura, inferiormente ao ligamento.",
    provenance: [
      moore("3", "Axila — Artéria axilar", 289, "Quadro 3.7"),
      moore("3", "Axila — Plexo braquial", 294, "Quadro 3.8"),
    ],
  },
  {
    ...irrigacao,
    id: "anat-irr-o7",
    difficulty: 3,
    stem: "Um ferimento no antebraço sangra muito, e é preciso comprimir a artéria braquial até a chegada ao centro cirúrgico.",
    command: "O melhor local para comprimir a artéria braquial é:",
    options: {
      a: "lateralmente ao úmero, no sulco do nervo radial.",
      b: "na fossa cubital, sob a aponeurose do bíceps braquial.",
      c: "na axila, contra a costela I.",
      d: "medialmente ao úmero, perto do meio do braço.",
    },
    answer: "d",
    explanation:
      "Comprime-se a braquial medialmente ao úmero, perto da parte média do braço. Distalmente à braquial profunda ela pode até ser clampeada, porque as anastomoses ao redor do cotovelo mantêm a radial e a ulnar.",
    provenance: [
      moore("3", "Anatomia clínica: Braço — Interrupção do fluxo sanguíneo na artéria braquial", 315),
    ],
  },
];
