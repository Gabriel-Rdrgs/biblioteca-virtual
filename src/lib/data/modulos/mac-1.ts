import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de MAC I, por área. A ordem é a do aprendizado: na anatomia,
 * a linguagem e os princípios gerais antes das regiões, e em cada região
 * ossos → articulações → músculos → nervos e vasos; na histologia, os
 * tecidos básicos antes dos de suporte, dos excitáveis e dos órgãos; na
 * embriologia, a ordem cronológica (da gametogênese à quarta semana; os
 * tópicos ainda sem material aparecem como previstos); na parasitologia, a biológica
 * (protozoários → helmintos).
 *
 * Os temas da prova prática (úmero, fêmur, gastrulação…) ficam dentro do
 * módulo do assunto, depois da teoria. As capas da anatomia são renders do
 * atlas 3D; as demais, arte gerada por código até os recortes das lâminas entrarem.
 */

const art = (motif: "anatomia" | "histologia" | "bioquimica", seed: number) =>
  ({ kind: "arte", motif, seed }) as const;

/**
 * Capas da anatomia: renders do atlas 3D (Z-Anatomy), gerados por
 * `npm run render:atlas -- capas` em `storage/resumos` e servidos pela rota
 * protegida de figuras. Sem o arquivo, a capa cai na arte gerada por código.
 */
const Z_ANATOMY = {
  author: "Z-Anatomy (Gauthier Kervyn e colaboradores, sobre a BodyParts3D)",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const ANATOMY_ALT: Record<string, string> = {
  "anatomia-linguagem":
    "Corpo em posição anatômica no atlas 3D, com um plano de referência destacado",
  "anatomia-ossos-articulacoes-geral": "Esqueleto inteiro em vista anterior, do tórax aos joelhos",
  "anatomia-musculo-geral": "Musculatura do tronco e dos braços com o bíceps braquial destacado",
  "anatomia-cranio": "Crânio em vista anterior",
  "anatomia-face-pescoco": "Músculos da face em vista anterior",
  "anatomia-coluna-dorso": "Caixa torácica e coluna vertebral em vista anterior",
  "anatomia-paredes-tronco": "Musculatura da parede anterior do tórax e do abdome",
  "anatomia-membro-superior-esqueleto": "Esqueleto do tronco com os dois úmeros destacados",
  "anatomia-membro-superior-musculos": "Musculatura do tronco com o deltoide destacado",
  "anatomia-membro-superior-nervos-vasos": "Braço e tronco com o trajeto do nervo radial",
  "anatomia-membro-inferior-esqueleto": "Fêmures e joelhos em vista anterior",
  "anatomia-membro-inferior-musculos": "Membros inferiores com o reto femoral destacado",
  "anatomia-membro-inferior-nervos":
    "Membros inferiores no atlas 3D, na região do nervo isquiático",
};

const anatomyCover = (id: string) =>
  ({
    kind: "imagem",
    src: `/api/resumos/modulo-${id}.webp`,
    width: 800,
    height: 400,
    alt: ANATOMY_ALT[id] ?? "Render do atlas de anatomia 3D",
    credit: Z_ANATOMY,
  }) as const;

const anatomia: StudyModule[] = [
  {
    id: "anatomia-linguagem",
    syllabus: ["Referenciais anatômicos — planos, eixos e terminologia"],
    order: 1,
    title: "Linguagem anatômica",
    subtitle: "Posição, planos, termos e movimentos",
    goal: "Descrever qualquer estrutura e movimento com os termos e planos certos.",
    topics: ["anatomia-referenciais"],
  },
  {
    id: "anatomia-ossos-articulacoes-geral",
    syllabus: [
      "Osteologia e fisiologia da remodelação óssea",
      "Artrologia — tipos de articulação, cápsula e líquido sinovial",
    ],
    order: 2,
    title: "Ossos e articulações",
    subtitle: "Osteologia, artrologia e amplitude de movimento",
    goal: "Classificar ossos e articulações e ligar a forma da articulação ao movimento.",
    topics: [
      "anatomia-osteologia-geral",
      "anatomia-artrologia-geral",
      "anatomia-pratica-articular",
    ],
  },
  {
    id: "anatomia-musculo-geral",
    order: 3,
    title: "Músculo esquelético",
    subtitle: "Estrutura e contração",
    goal: "Explicar como o músculo esquelético se organiza e se contrai.",
    topics: ["anatomia-contracao"],
  },
  {
    id: "anatomia-cranio",
    order: 4,
    title: "Crânio",
    subtitle: "Neurocrânio e viscerocrânio",
    goal: "Reconhecer os ossos do crânio, as suturas e os principais acidentes.",
    topics: ["anatomia-cranio"],
  },
  {
    id: "anatomia-face-pescoco",
    syllabus: ["Miologia da face, pescoço e tronco"],
    order: 5,
    title: "Músculos da face e do pescoço",
    subtitle: "Expressão facial, mastigação e pescoço",
    goal: "Situar os músculos da face e do pescoço e dizer a ação de cada grupo.",
    topics: ["anatomia-miologia"],
  },
  {
    id: "anatomia-coluna-dorso",
    syllabus: ["Esqueleto axial — coluna vertebral", "Miologia da face, pescoço e tronco"],
    order: 6,
    title: "Coluna e dorso",
    subtitle: "Vértebras, discos e músculos do dorso",
    goal: "Diferenciar as vértebras de cada região e os músculos que movem o dorso.",
    topics: ["anatomia-coluna", "anatomia-dorso"],
  },
  {
    id: "anatomia-paredes-tronco",
    syllabus: ["Miologia da face, pescoço e tronco"],
    order: 7,
    title: "Paredes do abdome e da pelve",
    subtitle: "Parede abdominal e assoalho pélvico",
    goal: "Descrever as camadas da parede abdominal e os músculos do assoalho pélvico.",
    topics: ["anatomia-parede-abdominal", "anatomia-assoalho-pelvico"],
  },
  {
    id: "anatomia-membro-superior-esqueleto",
    syllabus: [
      "Esqueleto apendicular — membro superior e inferior",
      "Artrologia — tipos de articulação, cápsula e líquido sinovial",
    ],
    order: 8,
    title: "Membro superior: ossos e articulações",
    subtitle: "Cíngulo, úmero, antebraço, mão e articulações",
    goal: "Identificar os ossos do membro superior, seus acidentes e suas articulações.",
    topics: ["anatomia-esqueleto-ms", "anatomia-articulacoes-ms", "anatomia-umero"],
  },
  {
    id: "anatomia-membro-superior-musculos",
    order: 9,
    title: "Membro superior: músculos",
    subtitle: "Ombro, braço, antebraço e mão",
    goal: "Ligar cada músculo do membro superior à sua ação e inervação.",
    topics: ["anatomia-miologia-ms", "anatomia-biceps", "anatomia-cotovelo"],
  },
  {
    id: "anatomia-membro-superior-nervos-vasos",
    order: 10,
    title: "Membro superior: nervos e vasos",
    subtitle: "Plexo braquial e irrigação",
    goal: "Seguir o plexo braquial e as artérias do membro e prever o déficit de cada lesão.",
    topics: ["anatomia-plexo-braquial-nervos-ms", "anatomia-irrigacao-ms", "anatomia-radial"],
  },
  {
    id: "anatomia-membro-inferior-esqueleto",
    syllabus: [
      "Esqueleto apendicular — membro superior e inferior",
      "Artrologia — tipos de articulação, cápsula e líquido sinovial",
    ],
    order: 11,
    title: "Membro inferior: ossos e articulações",
    subtitle: "Quadril, fêmur, perna, pé e articulações",
    goal: "Identificar os ossos do membro inferior, seus acidentes e suas articulações.",
    topics: ["anatomia-esqueleto-mi", "anatomia-articulacoes-mi", "anatomia-femur"],
  },
  {
    id: "anatomia-membro-inferior-musculos",
    order: 12,
    title: "Membro inferior: músculos",
    subtitle: "Quadril, coxa, perna e pé",
    goal: "Ligar cada músculo do membro inferior à sua ação e inervação.",
    topics: ["anatomia-miologia-mi", "anatomia-joelho"],
  },
  {
    id: "anatomia-membro-inferior-nervos",
    order: 13,
    title: "Membro inferior: nervos",
    subtitle: "Plexo lombossacral",
    goal: "Seguir os nervos do plexo lombossacral e prever o déficit de cada lesão.",
    topics: ["anatomia-nervos-mi-plexo-lombossacral"],
  },
].map((m) => ({
  ...m,
  disciplineId: "mac-1",
  area: "Anatomia",
  cover: anatomyCover(m.id),
}));

const histologia: StudyModule[] = [
  {
    id: "histologia-epitelios",
    syllabus: ["Tecido epitelial de revestimento e glandular"],
    order: 1,
    title: "Epitélios de revestimento",
    subtitle: "Estratificado pavimentoso e de transição",
    goal: "Classificar um epitélio de revestimento pela forma e pelo número de camadas.",
    topics: ["histologia-esofago", "histologia-bexiga"],
  },
  {
    id: "histologia-conjuntivo",
    syllabus: ["Tecido conjuntivo propriamente dito e especial"],
    order: 2,
    title: "Tecido conjuntivo",
    subtitle: "MEC, células, TCPD, tendão e adiposo",
    goal: "Dominar a matriz extracelular, as células, os subtipos do TCPD e o tecido adiposo.",
    topics: [
      "histologia-conjuntivo-geral",
      "histologia-tcpd",
      "histologia-denso",
      "histologia-tecido-adiposo",
    ],
  },
  {
    id: "histologia-cartilagem",
    syllabus: ["Tecido ósseo e cartilaginoso"],
    order: 3,
    title: "Cartilagem",
    subtitle: "Hialina, elástica e fibrosa",
    goal: "Distinguir os três tipos de cartilagem numa lâmina.",
    topics: ["histologia-cartilagem"],
  },
  {
    id: "histologia-osso",
    syllabus: ["Tecido ósseo e cartilaginoso"],
    order: 4,
    title: "Tecido ósseo",
    subtitle: "Matriz, células, ossificação, compacto e esponjoso",
    goal: "Dominar a biologia óssea, a ossificação e reconhecer osso compacto e esponjoso.",
    topics: ["histologia-tecido-osseo", "histologia-compacto", "histologia-esponjoso"],
  },
  {
    id: "histologia-sangue",
    syllabus: ["Tecido conjuntivo propriamente dito e especial"],
    order: 5,
    title: "Sangue",
    subtitle: "Esfregaço",
    goal: "Identificar as células do sangue num esfregaço.",
    topics: ["histologia-esfregaco-sangue"],
  },
  {
    id: "histologia-musculo",
    syllabus: ["Tecidos musculares"],
    order: 6,
    title: "Tecido muscular",
    subtitle: "Esquelético, cardíaco e liso",
    goal: "Diferenciar os três tipos de músculo pela forma da célula e pelo núcleo.",
    topics: [
      "histologia-musculo-esqueletico",
      "histologia-musculo-cardiaco",
      "histologia-musculo-liso",
    ],
  },
  {
    id: "histologia-nervo-medula",
    syllabus: ["Tecido nervoso — cérebro, cerebelo, medula espinhal, nervo e gânglio"],
    order: 7,
    title: "Nervo e medula espinal",
    subtitle: "Nervo periférico, medula e gânglio",
    goal: "Reconhecer os envoltórios do nervo e a organização da medula espinal.",
    topics: ["histologia-nervo-periferico", "histologia-medula-espinal"],
  },
  {
    id: "histologia-encefalo",
    syllabus: ["Tecido nervoso — cérebro, cerebelo, medula espinhal, nervo e gânglio"],
    order: 8,
    title: "Encéfalo",
    subtitle: "Córtex cerebral e cerebelo",
    goal: "Distinguir as camadas do córtex cerebral e do cerebelo.",
    topics: ["histologia-cortex-cerebral", "histologia-cerebelo"],
  },
  {
    id: "histologia-vasos",
    order: 9,
    title: "Vasos sanguíneos",
    subtitle: "Artéria elástica e artéria muscular",
    goal: "Diferenciar a artéria elástica da muscular pelas túnicas.",
    topics: ["histologia-aorta", "histologia-arteria-muscular"],
  },
  {
    id: "histologia-pele",
    order: 10,
    title: "Pele",
    subtitle: "Epiderme, derme e anexos",
    goal: "Reconhecer as camadas da pele e os seus anexos.",
    topics: ["histologia-pele"],
  },
  {
    id: "histologia-pulmao",
    order: 11,
    title: "Pulmão",
    subtitle: "Vias aéreas e alvéolos",
    goal: "Seguir a árvore respiratória na lâmina até o alvéolo.",
    topics: ["histologia-pulmao"],
  },
  {
    id: "histologia-glandulas",
    syllabus: ["Tecido epitelial de revestimento e glandular"],
    order: 12,
    title: "Glândulas",
    subtitle: "Glândula salivar e tireoide",
    goal: "Distinguir uma glândula exócrina de uma endócrina na lâmina.",
    topics: ["histologia-glandula-salivar", "histologia-tireoide"],
  },
  {
    id: "histologia-tubo-digestivo",
    order: 13,
    title: "Tubo digestivo",
    subtitle: "Cólon",
    goal: "Reconhecer as camadas da parede do cólon.",
    topics: ["histologia-colon"],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "mac-1",
  area: "Histologia",
  cover: art("histologia", 31 + i),
}));

const embriologia: StudyModule[] = [
  {
    id: "embriologia-gametogenese",
    order: 1,
    title: "Gametogênese e ciclo ovariano",
    subtitle: "Espermatogênese, ovogênese, ciclo ovariano e folículos",
    goal: "Comparar a formação dos gametas e seguir o folículo ao longo do ciclo ovariano.",
    syllabus: ["Oogênese e espermatogênese"],
    topics: [
      { slug: "embriologia-gametogenese", title: "Espermatogênese e ovogênese" },
      { slug: "embriologia-ciclo-ovariano", title: "Ciclo ovariano e ovulação" },
      "embriologia-ovario",
    ],
  },
  {
    id: "embriologia-primeira-semana",
    order: 2,
    title: "Primeira semana",
    subtitle: "Fecundação, clivagem, blastocisto e corpo lúteo",
    goal: "Seguir o zigoto da fecundação ao blastocisto e explicar o papel do corpo lúteo.",
    syllabus: ["Primeira, segunda, terceira e quarta semanas do desenvolvimento embrionário"],
    topics: [
      { slug: "embriologia-fecundacao", title: "Fecundação, clivagem e blastocisto" },
      "embriologia-luteo",
    ],
  },
  {
    id: "embriologia-segunda-semana",
    order: 3,
    title: "Segunda semana",
    subtitle: "Implantação, disco bilaminar e anexos",
    goal: "Descrever o disco bilaminar e as estruturas extraembrionárias da segunda semana.",
    syllabus: ["Primeira, segunda, terceira e quarta semanas do desenvolvimento embrionário"],
    topics: [
      { slug: "embriologia-disco-bilaminar", title: "Implantação e disco bilaminar" },
      "embriologia-extra",
    ],
  },
  {
    id: "embriologia-gastrulacao",
    order: 4,
    title: "Terceira semana",
    subtitle: "Gastrulação e folhetos",
    goal: "Descrever a gastrulação e o destino de cada folheto germinativo.",
    syllabus: ["Primeira, segunda, terceira e quarta semanas do desenvolvimento embrionário"],
    topics: ["embriologia-gastr"],
  },
  {
    id: "embriologia-neurulacao",
    order: 5,
    title: "Quarta semana",
    subtitle: "Neurulação, somitos e dobramento",
    goal: "Descrever a formação do tubo neural, dos somitos e o dobramento do embrião.",
    syllabus: ["Primeira, segunda, terceira e quarta semanas do desenvolvimento embrionário"],
    topics: [
      "embriologia-neuro",
      { slug: "embriologia-dobramento", title: "Dobramento do embrião" },
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "mac-1",
  area: "Embriologia",
  cover: art("histologia", 51 + i),
}));

const parasitologia: StudyModule[] = [
  {
    id: "parasitologia-introducao",
    order: 1,
    title: "Introdução à Parasitologia",
    subtitle: "Conceitos, ciclos e hospedeiros",
    goal: "Usar os conceitos de ciclo, hospedeiro e transmissão em qualquer parasitose.",
    topics: ["parasitologia-introducao"],
  },
  {
    id: "parasitologia-protozoarios-mucosas",
    syllabus: [
      "Protozoários intestinais — giardíase e amebíase",
      "Protozoário urogenital — tricomoníase",
    ],
    order: 2,
    title: "Protozoários intestinais e urogenitais",
    subtitle: "Giardíase, amebíase e tricomoníase",
    goal: "Ligar cada protozoário intestinal ou urogenital ao seu ciclo e diagnóstico.",
    topics: ["parasitologia-giardia-amebiase", "parasitologia-tricomoniase"],
  },
  {
    id: "parasitologia-protozoarios-sangue-tecidos",
    syllabus: [
      "Protozoários hemáticos — malária e doença de Chagas",
      "Protozoários teciduais — leishmaniose e toxoplasmose",
    ],
    order: 3,
    title: "Protozoários do sangue e dos tecidos",
    subtitle: "Malária, Chagas, leishmaniose e toxoplasmose",
    goal: "Comparar vetor, ciclo e diagnóstico dos protozoários do sangue e dos tecidos.",
    topics: ["parasitologia-malaria-chagas", "parasitologia-leishmania-toxo"],
  },
  {
    id: "parasitologia-cestodeos",
    syllabus: ["Platelmintos — teníase, cisticercose e esquistossomose"],
    order: 4,
    title: "Cestódeos",
    subtitle: "Teníase e cisticercose",
    goal: "Diferenciar teníase de cisticercose pelo modo de infecção.",
    topics: ["parasitologia-tenia"],
  },
  {
    id: "parasitologia-trematodeos",
    syllabus: ["Platelmintos — teníase, cisticercose e esquistossomose"],
    order: 5,
    title: "Trematódeos",
    subtitle: "Esquistossomose",
    goal: "Seguir o ciclo do Schistosoma, do caramujo ao quadro clínico.",
    topics: ["parasitologia-esquistossomose"],
  },
  {
    id: "parasitologia-nematodeos",
    syllabus: ["Nematelmintos teciduais, de transmissão fecal-oral e percutânea"],
    order: 6,
    title: "Nematódeos",
    subtitle: "Áscaris, oxiúro, ancilóstomo, estrongiloide e larva migrans",
    goal: "Comparar os nematódeos pela via de infecção, pelo ciclo e pelo diagnóstico.",
    topics: [
      "parasitologia-ascaris-enterobius",
      "parasitologia-ancilostoma-strongyloides",
      "parasitologia-larva-migrans",
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "mac-1",
  area: "Parasito",
  cover: art("bioquimica", 71 + i),
}));

export const mac1Modules: readonly StudyModule[] = [
  ...anatomia,
  ...histologia,
  ...embriologia,
  ...parasitologia,
];
