import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de AES 3 (agressão e defesa), guiados pelo plano de ensino e
 * ainda previstos: primeiro os agressores, depois a defesa inespecífica, a
 * específica e, por fim, o que dá errado (imunopatologia).
 */
const p = (slug: string, title: string) => ({ slug: `aes3-${slug}`, title });

export const aes3Modules: readonly StudyModule[] = [
  {
    id: "aes3-agentes-biologicos",
    order: 1,
    title: "Agentes biológicos",
    subtitle: "Bactérias, fungos e vírus",
    goal: "Comparar bactérias, fungos e vírus como agentes de doença.",
    syllabus: ["Agentes biológicos: bactérias, fungos e vírus"],
    topics: [p("bacterias", "Bactérias"), p("fungos", "Fungos"), p("virus", "Vírus")],
  },
  {
    id: "aes3-agentes-quimicos-fisicos",
    order: 2,
    title: "Agentes químicos e físicos",
    subtitle: "Lesão por agentes não biológicos",
    goal: "Reconhecer como agentes químicos e físicos lesam o organismo.",
    syllabus: ["Agentes químicos e físicos"],
    topics: [p("quimicos-fisicos", "Agentes químicos e físicos")],
  },
  {
    id: "aes3-antimicrobianos",
    order: 3,
    title: "Antimicrobianos e resistência",
    subtitle: "Fármacos e mecanismos de resistência",
    goal: "Ligar a classe do antimicrobiano ao alvo e à resistência.",
    syllabus: ["Fármacos antimicrobianos e resistência"],
    topics: [p("antimicrobianos", "Fármacos antimicrobianos e resistência")],
  },
  {
    id: "aes3-imunidade-inata",
    order: 4,
    title: "Imunidade inata",
    subtitle: "Barreiras, fagócitos, complemento e inflamação",
    goal: "Descrever a defesa inespecífica, da barreira à inflamação.",
    syllabus: [
      "Barreiras físicas e químicas",
      "Células: fagócitos",
      "Sistema complemento",
      "Inflamação",
    ],
    topics: [
      p("barreiras", "Barreiras físicas e químicas"),
      p("fagocitos", "Fagócitos"),
      p("complemento", "Sistema complemento"),
      p("inflamacao", "Inflamação"),
    ],
  },
  {
    id: "aes3-imunidade-adquirida",
    order: 5,
    title: "Imunidade adquirida",
    subtitle: "Linfócitos, APC, anticorpos, tolerância e memória",
    goal: "Explicar a resposta específica, da apresentação do antígeno à memória.",
    syllabus: [
      "Células: linfócitos e APC",
      "Anticorpos",
      "Tolerância (próprio/não próprio)",
      "Memória imunológica",
    ],
    topics: [
      p("linfocitos-apc", "Linfócitos e células apresentadoras"),
      p("anticorpos", "Anticorpos"),
      p("tolerancia", "Tolerância: próprio e não próprio"),
      p("memoria", "Memória imunológica"),
    ],
  },
  {
    id: "aes3-imunopatologia",
    order: 6,
    title: "Imunopatologia",
    subtitle: "Autoimunidade, imunodeficiência e hipersensibilidade",
    goal: "Classificar o que dá errado na resposta imune e dar um exemplo de cada.",
    syllabus: ["Doenças autoimunes", "Imunodeficiência", "Hipersensibilidade"],
    topics: [
      p("autoimunes", "Doenças autoimunes"),
      p("imunodeficiencia", "Imunodeficiência"),
      p("hipersensibilidade", "Hipersensibilidade"),
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "aes-3",
  area: "AES",
  cover: { kind: "arte", motif: "bioquimica", seed: 211 + i } as const,
}));
