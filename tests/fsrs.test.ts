import { describe, expect, it } from "vitest";
import {
  createNewFsrsCard,
  isLeechCard,
  LEECH_LAPSES_THRESHOLD,
  leitnerToFsrs,
  previewFsrsIntervals,
  retrievabilityAt,
  reviewFsrsCard,
} from "@/lib/domain/srs-fsrs";

describe("motor único FSRS v5 (WP-009)", () => {
  const base = new Date("2027-01-02T12:00:00.000Z");

  it("agenda intervalos crescentes conforme a nota (errei < dificil <= bom <= facil)", () => {
    const fresh = createNewFsrsCard(base);
    const again = reviewFsrsCard(fresh, "errei", base);
    const hard = reviewFsrsCard(fresh, "dificil", base);
    const good = reviewFsrsCard(fresh, "bom", base);
    const easy = reviewFsrsCard(fresh, "facil", base);

    expect(new Date(again.due).getTime()).toBeLessThanOrEqual(new Date(hard.due).getTime());
    expect(new Date(hard.due).getTime()).toBeLessThanOrEqual(new Date(good.due).getTime());
    expect(new Date(good.due).getTime()).toBeLessThanOrEqual(new Date(easy.due).getTime());
    expect(good.reps).toBe(1);
  });

  it("gera rótulos legíveis para os 4 botões de revisão", () => {
    const previews = previewFsrsIntervals(undefined, base);
    expect(previews.errei).toMatch(/min|h|dia/);
    expect(previews.dificil).toMatch(/min|h|dia/);
    expect(previews.bom).toMatch(/min|h|dia/);
    expect(previews.facil).toMatch(/min|h|dia/);
  });

  it("detecta cartões sanguessuga (leeches) ao atingir o limiar de lapsos", () => {
    expect(isLeechCard({ lapses: LEECH_LAPSES_THRESHOLD - 1 })).toBe(false);
    expect(isLeechCard({ lapses: LEECH_LAPSES_THRESHOLD })).toBe(true);
  });

  it("calcula decaimento real de recuperabilidade ao longo do tempo", () => {
    let card = createNewFsrsCard(base);
    card = reviewFsrsCard(card, "bom", base);
    const day1 = new Date(base.getTime() + 86_400_000);
    const day30 = new Date(base.getTime() + 30 * 86_400_000);

    const rNow = retrievabilityAt(card, base);
    const rDay1 = retrievabilityAt(card, day1);
    const rDay30 = retrievabilityAt(card, day30);

    expect(rNow).toBeCloseTo(1, 2);
    expect(rDay1).toBeLessThan(rNow);
    expect(rDay30).toBeLessThan(rDay1);
    expect(retrievabilityAt(undefined, base)).toBe(0);
  });

  it("migra cartões legados de Leitner preservando due, reps, lapses e estabilidade proporcional", () => {
    const migrated = leitnerToFsrs({
      box: 4,
      due: "2027-01-18T12:00:00.000Z",
      reps: 6,
      lapses: 1,
      lastReview: "2027-01-02T12:00:00.000Z",
    });

    expect(migrated.due).toBe("2027-01-18T12:00:00.000Z");
    expect(migrated.reps).toBe(6);
    expect(migrated.lapses).toBe(1);
    expect(migrated.stability).toBeGreaterThanOrEqual(16);
  });
});
