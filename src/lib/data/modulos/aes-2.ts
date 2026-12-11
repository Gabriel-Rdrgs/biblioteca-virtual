import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de biologia celular de AES 2: do genoma à expressão gênica e
 * daí ao destino da célula (diferenciação, ciclo, morte).
 */
export const aes2Modules: readonly StudyModule[] = [
  {
    id: "celular-genoma",
    order: 1,
    title: "Genoma e replicação",
    subtitle: "Ácidos nucleicos e cópia do DNA",
    goal: "Descrever a organização do genoma e como o DNA se replica.",
    topics: ["biologia-celular-genoma", "biologia-celular-replicacao"],
  },
  {
    id: "celular-expressao",
    order: 2,
    title: "Expressão gênica",
    subtitle: "Transcrição, tradução e regulação",
    goal: "Seguir o caminho do gene à proteína e o que o regula.",
    topics: ["biologia-celular-transcricao-traducao", "biologia-celular-regulacao-epigenetica"],
  },
  {
    id: "celular-diferenciacao",
    order: 3,
    title: "Diferenciação",
    subtitle: "Células-tronco e adaptações",
    goal: "Explicar a diferenciação e as adaptações celulares.",
    topics: ["biologia-celular-celulas-tronco"],
  },
  {
    id: "celular-ciclo-morte",
    order: 4,
    title: "Ciclo celular e morte",
    subtitle: "Ciclo, neoplasia, senescência e apoptose",
    goal: "Ligar o controle do ciclo celular à neoplasia, à senescência e à apoptose.",
    topics: ["biologia-celular-ciclo-neoplasia", "biologia-celular-senescencia-apoptose"],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "aes-2",
  area: "Celular",
  cover: { kind: "arte", motif: "bioquimica", seed: 111 + i } as const,
}));
