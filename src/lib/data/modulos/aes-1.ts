import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de AES 1 (Introdução ao Estudo da Medicina), na ordem de
 * aprendizado da ementa do plano de ensino 2026.2: primeiro a célula e o
 * que mantém o meio interno constante, depois as moléculas que a constroem,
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
    title: "A célula e a membrana",
    subtitle: "Organelas, membrana plasmática, homeostase e transporte",
    goal: "Ligar cada estrutura da célula à sua função e explicar como a membrana mantém o meio interno.",
    syllabus: [
      "Introdução ao estudo da célula",
      "Processos celulares relacionados à homeostase",
      "Princípios de anatomia e fisiologia",
    ],
    topics: [
      cel("celula-organelas-membrana", "Célula, organelas e membrana plasmática"),
      cel("homeostase-transporte", "Homeostase e transporte pela membrana"),
    ],
  },
  {
    id: "aes1-biomoleculas",
    order: 2,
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
    order: 3,
    title: "Tecido muscular e contração",
    subtitle: "Os três tecidos musculares e a contração do músculo esquelético",
    goal: "Diferenciar os tecidos musculares e descrever a contração do músculo esquelético.",
    syllabus: ["Princípios de anatomia e fisiologia"],
    topics: [cel("musculo-contracao", "Tecidos musculares e contração")],
  },
  {
    id: "aes1-historia",
    order: 4,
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
    order: 5,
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
    motif: i < 3 ? "bioquimica" : "humanidades",
    seed: 191 + i,
  } as const,
}));
