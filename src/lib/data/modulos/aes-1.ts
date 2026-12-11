import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de AES 1 (Introdução ao Estudo da Medicina), na ordem de
 * aprendizado da ementa do plano de ensino 2026.2: primeiro a citologia, em
 * três módulos (a célula e a membrana, as organelas, citoesqueleto e núcleo),
 * depois as moléculas que a constroem,
 * o músculo como exemplo de célula especializada e, por fim, a história e a
 * saúde pública. AES é por tutoria: os tópicos seguem os eixos da ementa.
 *
 * Os slugs dos tópicos são os do banco (`${areaId}-${axisId}`): quando o
 * eixo ganha aula, cartões ou questões, o previsto passa a abrir o tópico.
 * Os antigos `aes1-*` eram só previstos, sem página própria; o módulo é uma
 * âncora em /topicos (#m-<id>), então nenhum endereço salvo deixa de abrir.
 */
const cel = (axis: string, title: string) => ({ slug: `celula-bioquimica-${axis}`, title });
const hist = (axis: string, title: string) => ({ slug: `historia-saude-${axis}`, title });

export const aes1Modules: readonly StudyModule[] = [
  {
    id: "aes1-celula-membrana",
    order: 1,
    title: "Citologia I: a célula e a membrana",
    subtitle: "Visão geral da célula, membrana plasmática, transporte e homeostase",
    goal: "Do que é uma célula até como a membrana separa, reconhece e controla o que entra e sai.",
    syllabus: [
      "Introdução ao estudo da célula",
      "Processos celulares relacionados à homeostase",
      "Princípios de anatomia e fisiologia",
    ],
    topics: [
      cel("celula-organelas-membrana", "A célula: visão geral"),
      cel("membrana-plasmatica", "Membrana plasmática"),
      cel("homeostase-transporte", "Transporte e homeostase"),
    ],
  },
  {
    id: "aes1-citologia-organelas",
    order: 2,
    title: "Citologia II: as organelas",
    subtitle: "Retículo, Golgi, lisossomos, peroxissomos e mitocôndria",
    goal: "Seguir uma proteína do ribossomo ao destino e ligar cada organela à sua função e à doença de quando falha.",
    syllabus: ["Introdução ao estudo da célula"],
    topics: [
      cel("endomembranas", "Retículo, Golgi e via secretora"),
      cel("lisossomos-peroxissomos", "Lisossomos, peroxissomos e autofagia"),
      cel("mitocondria", "Mitocôndria"),
    ],
  },
  {
    id: "aes1-citologia-nucleo",
    order: 3,
    title: "Citologia III: citoesqueleto e núcleo",
    subtitle: "Microtúbulos, actina, filamentos intermediários e o núcleo",
    goal: "Explicar o que dá forma e movimento à célula e como o núcleo guarda e organiza o genoma.",
    syllabus: ["Introdução ao estudo da célula"],
    topics: [cel("citoesqueleto", "Citoesqueleto"), cel("nucleo", "Núcleo")],
  },
  {
    id: "aes1-biomoleculas",
    order: 4,
    title: "Biomoléculas",
    subtitle: "Carboidratos, lipídeos, proteínas, enzimas, ácidos nucleicos e vitaminas",
    goal: "Reconhecer cada classe de biomolécula pela estrutura e explicar a sua função na célula.",
    syllabus: [
      "Características, estrutura molecular, composição, classificações e funções das macromoléculas",
      "Vitaminas",
    ],
    topics: [
      cel("carboidratos-lipideos", "Carboidratos e lipídeos"),
      cel("proteinas-enzimas-acidos-nucleicos", "Proteínas, enzimas e ácidos nucleicos"),
      cel("vitaminas", "Vitaminas"),
    ],
  },
  {
    id: "aes1-musculo",
    order: 5,
    title: "Tecido muscular e contração",
    subtitle: "Os três tecidos musculares e a contração do músculo esquelético",
    goal: "Diferenciar os tecidos musculares e descrever a contração do músculo esquelético.",
    syllabus: ["Princípios de anatomia e fisiologia"],
    topics: [cel("musculo-contracao", "Tecidos musculares e contração")],
  },
  {
    id: "aes1-historia",
    order: 6,
    title: "História da Medicina",
    subtitle: "Das origens às grandes epidemias",
    goal: "Situar as grandes mudanças da medicina e das epidemias no tempo e no contexto social.",
    syllabus: [
      "História da Medicina e das grandes epidemias",
      "Conceitos de saúde ao longo da história",
      "História da Medicina",
    ],
    topics: [
      hist("historia-medicina", "História da Medicina"),
      hist("epidemias", "As grandes epidemias"),
    ],
  },
  {
    id: "aes1-saude-formacao",
    order: 7,
    title: "Saúde pública e formação médica",
    subtitle: "Bases da saúde pública, metodologias ativas e ética",
    goal: "Usar os conceitos de saúde pública e entender como se aprende e se age como médico.",
    syllabus: [
      "Metodologias Ativas: Aprendizagem Baseada em Problemas (ABP)",
      "Saúde pública — bases conceituais",
      "Código de Ética Médica e a formação do médico",
    ],
    topics: [
      hist("saude-publica", "Saúde pública: bases conceituais"),
      hist("metodologias-ativas", "Metodologias ativas e a ABP"),
      hist("etica-formacao", "Código de Ética Médica e a formação do médico"),
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "aes-1",
  area: "AES",
  cover: {
    kind: "arte",
    motif: i < 5 ? "bioquimica" : "humanidades",
    seed: 191 + i,
  } as const,
}));
