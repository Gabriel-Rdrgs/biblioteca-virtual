import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de AES 2 (crescimento e diferenciação celular): da estrutura
 * da célula ao genoma e à expressão gênica, daí à genética, ao destino da
 * célula (diferenciação, ciclo, morte) e, por fim, aos tecidos. Os eixos do
 * plano ainda sem tópico entram como previstos.
 */
export const aes2Modules: readonly StudyModule[] = [
  {
    id: "celular-estrutura",
    order: 1,
    title: "A célula",
    subtitle: "Membrana, citoplasma e organelas",
    goal: "Ligar cada estrutura da célula à sua função.",
    syllabus: ["Biologia celular — estrutura e função"],
    topics: [{ slug: "biologia-celular-estrutura-funcao", title: "Estrutura e função da célula" }],
  },
  {
    id: "celular-genoma",
    order: 2,
    title: "Genoma e replicação",
    subtitle: "Ácidos nucleicos e cópia do DNA",
    goal: "Descrever a organização do genoma e como o DNA se replica.",
    syllabus: ["Biologia molecular da célula"],
    topics: ["biologia-celular-genoma", "biologia-celular-replicacao"],
  },
  {
    id: "celular-expressao",
    order: 3,
    title: "Expressão gênica",
    subtitle: "Transcrição, tradução e regulação",
    goal: "Seguir o caminho do gene à proteína e o que o regula.",
    syllabus: ["Biologia molecular da célula"],
    topics: ["biologia-celular-transcricao-traducao", "biologia-celular-regulacao-epigenetica"],
  },
  {
    id: "celular-genetica",
    order: 4,
    title: "Fundamentos de genética",
    subtitle: "Herança e variação",
    goal: "Usar os fundamentos da genética para explicar a herança de um traço.",
    syllabus: ["Fundamentos de genética"],
    topics: [{ slug: "biologia-celular-genetica", title: "Fundamentos de genética" }],
  },
  {
    id: "celular-diferenciacao",
    order: 5,
    title: "Diferenciação",
    subtitle: "Células-tronco e adaptações",
    goal: "Explicar a diferenciação e as adaptações celulares.",
    syllabus: ["Crescimento, diferenciação e ciclo celular"],
    topics: ["biologia-celular-celulas-tronco"],
  },
  {
    id: "celular-ciclo-morte",
    order: 6,
    title: "Ciclo celular e morte",
    subtitle: "Ciclo, neoplasia, senescência e apoptose",
    goal: "Ligar o controle do ciclo celular à neoplasia, à senescência e à apoptose.",
    syllabus: ["Crescimento, diferenciação e ciclo celular"],
    topics: ["biologia-celular-ciclo-neoplasia", "biologia-celular-senescencia-apoptose"],
  },
  {
    id: "celular-tecidos",
    order: 7,
    title: "Histologia dos tecidos",
    subtitle: "Os quatro tecidos básicos",
    goal: "Reconhecer os quatro tecidos básicos e o que cada um faz.",
    syllabus: ["Histologia dos tecidos"],
    topics: [{ slug: "biologia-celular-tecidos", title: "Os tecidos básicos" }],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "aes-2",
  area: "Celular",
  cover: { kind: "arte", motif: "bioquimica", seed: 111 + i } as const,
}));
