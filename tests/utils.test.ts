import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn: junta o que não conflita", () => {
  it("classes de grupos diferentes ficam as duas, na ordem em que chegaram", () => {
    expect(cn("bg-surface", "text-ink")).toBe("bg-surface text-ink");
    expect(cn("flex", "gap-2", "border-line")).toBe("flex gap-2 border-line");
  });

  it("padding diferente do padding geral convive", () => {
    expect(cn("px-2", "py-4")).toBe("px-2 py-4");
    expect(cn("p-2", "px-4")).toBe("p-2 px-4");
  });

  it("cor de borda e espessura de borda são grupos separados", () => {
    expect(cn("border-line", "border-2")).toBe("border-line border-2");
  });
});

describe("cn: no mesmo grupo, o último vence", () => {
  it("padding", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("p-4", "p-2")).toBe("p-2");
  });

  it("cor de fundo, de texto e tamanho de fonte", () => {
    expect(cn("bg-surface", "bg-surface-sunken")).toBe("bg-surface-sunken");
    expect(cn("text-ink", "text-gold")).toBe("text-gold");
    expect(cn("text-sm", "text-lg")).toBe("text-lg");
  });

  it("arredondamento e largura", () => {
    expect(cn("rounded-lg", "rounded-full")).toBe("rounded-full");
    expect(cn("w-1/2", "w-full")).toBe("w-full");
  });

  it("o empate volta para a última classe escrita, não para a primeira", () => {
    expect(cn("p-2", "p-4", "p-2")).toBe("p-2");
  });
});

describe("cn: variante e valor arbitrário", () => {
  it("a variante faz parte do grupo: hover não briga com o estado normal", () => {
    expect(cn("hover:text-gold", "hover:text-ink")).toBe("hover:text-ink");
    expect(cn("text-ink", "hover:text-gold")).toBe("text-ink hover:text-gold");
  });

  it("valor arbitrário também é resolvido", () => {
    expect(cn("text-[13px]", "text-[15px]")).toBe("text-[15px]");
  });
});

describe("cn: o que é falso não vira classe", () => {
  it("false, null, undefined, vazio, 0 e NaN somem sem deixar 'undefined' na string", () => {
    expect(cn("bg-surface", false, null, undefined, "", 0, NaN, "text-ink")).toBe(
      "bg-surface text-ink",
    );
  });
});

describe("cn: aceita as formas do clsx", () => {
  it("objeto liga a classe pelo valor", () => {
    expect(cn({ "text-gold": true, "text-ink": false })).toBe("text-gold");
  });

  it("array, inclusive aninhado, é achatado", () => {
    expect(cn(["bg-surface", ["text-ink", null]])).toBe("bg-surface text-ink");
  });

  it("sem argumento devolve string vazia", () => {
    expect(cn()).toBe("");
  });
});

describe("cn: espaço e repetição", () => {
  it("espaço sobrando não vira espaço duplo na saída", () => {
    expect(cn("  bg-surface   text-ink  ")).toBe("bg-surface text-ink");
  });

  it("a mesma classe repetida aparece uma vez só", () => {
    expect(cn("p-4", "p-4")).toBe("p-4");
  });
});
