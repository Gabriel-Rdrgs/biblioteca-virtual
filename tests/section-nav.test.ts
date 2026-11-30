import { describe, expect, it } from "vitest";
import { sectionNavFor } from "@/components/app-shell/study-nav";
import { isActive, navItems } from "@/lib/navigation";

const active = (path: string) => sectionNavFor(path)?.active ?? null;

describe("a barra de abas de cada seção", () => {
  it("Estudar tem quatro abas, que cabem no celular", () => {
    const tabs = sectionNavFor("/estudar")!.section.tabs.map((t) => t.label);
    expect(tabs).toEqual(["Visão geral", "Praticar", "Atlas", "Desempenho"]);
  });

  it("acende a aba mais específica em Estudar", () => {
    expect(active("/estudar")).toBe("/estudar");
    expect(active("/estudar/agora")).toBe("/estudar");
    expect(active("/topicos/anatomia-cranio")).toBe("/estudar");
    // Praticar: questões, simulados, cartões, prova prática e os erros.
    expect(active("/estudar/rapido")).toBe("/simulados");
    expect(active("/estudar/erros")).toBe("/simulados");
    expect(active("/simulados/n2-mac")).toBe("/simulados");
    expect(active("/estudar/pratica")).toBe("/simulados");
    expect(active("/estudar/imagem")).toBe("/simulados");
    expect(active("/flashcards")).toBe("/simulados");
    expect(active("/flashcards/erros")).toBe("/simulados");
    // Atlas: as ferramentas — anatomia 3D e microscópio.
    expect(active("/anatomia/atlas")).toBe("/anatomia");
    expect(active("/anatomia/nervo/radial")).toBe("/anatomia");
    expect(active("/histologia/pele")).toBe("/anatomia");
    expect(active("/progresso")).toBe("/progresso");
  });

  it("as outras seções têm a própria barra", () => {
    expect(active("/planos-de-ensino")).toBe("/planos-de-ensino");
    expect(active("/disciplinas/mac-1")).toBe("/disciplinas");
    expect(active("/resumos")).toBe("/resumos");
    expect(active("/notas")).toBe("/notas");
    expect(active("/provas/mac-1-n2")).toBe("/calendario");
  });

  it("some na prova em andamento, na leitura e fora das seções", () => {
    expect(sectionNavFor("/simulados/n2-mac/fazer")).toBeNull();
    expect(sectionNavFor("/estudar/pratica/simulado")).toBeNull();
    expect(sectionNavFor("/livros/moore/ler")).toBeNull();
    expect(sectionNavFor("/resumos/aula-3")).toBeNull();
    expect(sectionNavFor("/")).toBeNull();
    expect(sectionNavFor("/turma")).toBeNull();
  });

  it("o menu de cima concorda: a prova é da Agenda", () => {
    const agenda = navItems.find((n) => n.href === "/calendario");
    const estudar = navItems.find((n) => n.href === "/estudar");
    expect(agenda && isActive(agenda, "/provas/mac-1-n2")).toBe(true);
    expect(estudar && isActive(estudar, "/provas/mac-1-n2")).toBe(false);
    expect(estudar && isActive(estudar, "/flashcards/erros")).toBe(true);
  });
});
