import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Garante que os tokens de cor definidos em `src/app/globals.css` atendam
 * ao mínimo de contraste WCAG 2.2 AA (4,5:1 para texto normal) nos temas
 * claro e escuro.
 */

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function luminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function extractBlockTokens(css: string, marker: string): Record<string, string> {
  const start = css.indexOf(marker);
  if (start < 0) return {};
  const open = css.indexOf("{", start);
  let depth = 0;
  let end = open;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const body = css.slice(open + 1, end);
  const tokens: Record<string, string> = {};
  for (const match of body.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    const key = match[1];
    const value = match[2];
    if (key && value) tokens[key] = value;
  }
  return tokens;
}

describe("Córtex v2 Design Tokens — WCAG 2.2 AA (WP-005)", () => {
  const css = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf8");
  const light = extractBlockTokens(css, ":root {");
  const dark = extractBlockTokens(css, ':root[data-theme="dark"] {');

  it("atende contraste >= 4.5:1 para todos os tokens de texto no tema claro", () => {
    const surface = light["--surface"]!;
    const canvas = light["--canvas"]!;
    const textTokens = [
      "--ink",
      "--ink-muted",
      "--ink-faint",
      "--accent",
      "--sage",
      "--danger",
      "--domain-anatomy",
      "--domain-histology",
      "--domain-embryology",
      "--domain-physiology",
      "--domain-clinical",
      "--domain-pharma",
    ];

    for (const token of textTokens) {
      const color = light[token];
      expect(color, `Token ${token} ausente no tema claro`).toBeDefined();
      expect(
        contrastRatio(color!, surface),
        `${token} (${color}) sobre --surface (${surface})`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(color!, canvas),
        `${token} (${color}) sobre --canvas (${canvas})`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("atende contraste >= 4.5:1 para todos os tokens de texto no tema escuro", () => {
    const surface = dark["--surface"]!;
    const canvas = dark["--canvas"]!;
    const textTokens = [
      "--ink",
      "--ink-muted",
      "--ink-faint",
      "--accent",
      "--gold",
      "--sage",
      "--danger",
      "--domain-anatomy",
      "--domain-histology",
      "--domain-embryology",
      "--domain-physiology",
      "--domain-clinical",
      "--domain-pharma",
    ];

    for (const token of textTokens) {
      const color = dark[token];
      expect(color, `Token ${token} ausente no tema escuro`).toBeDefined();
      expect(
        contrastRatio(color!, surface),
        `${token} (${color}) sobre --surface (${surface})`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(color!, canvas),
        `${token} (${color}) sobre --canvas (${canvas})`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
