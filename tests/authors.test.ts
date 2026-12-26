import { describe, expect, it } from "vitest";
import { formatAuthors, surnameOf } from "@/lib/utils";

describe("surnameOf", () => {
  it("extrai o sobrenome antes da vírgula e normaliza caixa alta", () => {
    expect(surnameOf("BICKLEY, Lynn S.")).toBe("Bickley");
    expect(surnameOf("MOORE, Keith L.")).toBe("Moore");
  });

  it("trata sobrenome composto preservando partículas curtas e normalizando palavras longas em caixa alta", () => {
    expect(surnameOf("DE SOUZA, Maria")).toBe("DE Souza");
    expect(surnameOf("Silva Neto, João")).toBe("Silva Neto");
    expect(surnameOf("DOS SANTOS, Ana")).toBe("Dos Santos");
  });

  it("funciona quando não há vírgula e remove espaços nas bordas", () => {
    expect(surnameOf("  GUYTON  ")).toBe("Guyton");
    expect(surnameOf("Conselho Federal de Medicina")).toBe("Conselho Federal de Medicina");
  });
});

describe("formatAuthors", () => {
  it("devolve mensagem padrão quando a lista está vazia ou tem apenas 'et al.'", () => {
    expect(formatAuthors([])).toBe("Autoria não informada");
    expect(formatAuthors(["et al."])).toBe("Autoria não informada");
  });

  it("formata um ou dois autores sem 'e mais'", () => {
    expect(formatAuthors(["BICKLEY, Lynn S."])).toBe("Bickley");
    expect(formatAuthors(["BICKLEY, Lynn S.", "SZILAGYI, Peter G."])).toBe("Bickley e Szilagyi");
  });

  it("respeita max = 2 por padrão e resume o restante com 'e mais N'", () => {
    expect(
      formatAuthors(["BICKLEY, Lynn S.", "SZILAGYI, Peter G.", "HOFFMAN, Richard M."]),
    ).toBe("Bickley, Szilagyi e mais 1");
    expect(
      formatAuthors([
        "BICKLEY, Lynn S.",
        "SZILAGYI, Peter G.",
        "HOFFMAN, Richard M.",
        "SORIANO, Rainier P.",
      ]),
    ).toBe("Bickley, Szilagyi e mais 2");
  });

  it("remove 'et al.' literal da saída e conta como '+1' restante", () => {
    expect(formatAuthors(["BICKLEY, Lynn S.", "et al."])).toBe("Bickley e mais 1");
    expect(formatAuthors(["BICKLEY, Lynn S.", "SZILAGYI, Peter G.", "et al."])).toBe(
      "Bickley, Szilagyi e mais 1",
    );
  });

  it("aceita max customizado para mostrar mais sobrenomes", () => {
    expect(
      formatAuthors(["BICKLEY, Lynn S.", "SZILAGYI, Peter G.", "HOFFMAN, Richard M."], 3),
    ).toBe("Bickley, Szilagyi e Hoffman");
  });
});
