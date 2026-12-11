import { expect, test, type Page } from "@playwright/test";

/**
 * Os módulos de estudo: em /topicos e na aba Estudar, cada matéria vira uma
 * grade de módulos numerados; o módulo abre ali mesmo com os tópicos (1.1,
 * 1.2…), e o tópico mostra em que módulo está, com anterior e próximo. Os
 * endereços antigos continuam valendo.
 */

test.beforeEach(async ({ page }) => {
  const senha = process.env.ATLAS_SENHA_TURMA;
  if (!senha) return;
  const response = await page.request.post("/api/entrar", {
    form: { senha, proximo: "/" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
});

const card = (page: Page, title: string) =>
  page.locator("li").filter({ has: page.getByRole("button", { name: title, exact: true }) });

test("em /topicos, a matéria e a área por chips, e o módulo abre com os tópicos numerados", async ({
  page,
}) => {
  await page.goto("/topicos?materia=mac-1");
  await expect(page.getByRole("button", { name: "MAC I" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("group", { name: "Área" }).getByRole("button", { name: "Anatomia" }).click();

  const modulo = card(page, "Linguagem anatômica");
  await expect(modulo.getByText("Módulo 1", { exact: false })).toBeVisible();
  await modulo.getByRole("button", { name: "Linguagem anatômica" }).click();
  const painel = page.getByRole("region", { name: "Módulo 1: Linguagem anatômica" });
  await expect(painel.getByRole("link", { name: /1\.1\s*Referenciais anatômicos/ })).toBeVisible();
  await expect(page).toHaveURL(/#m-anatomia-linguagem$/);

  // Embriologia: os previstos pelo plano aparecem sem link.
  await page
    .getByRole("group", { name: "Área" })
    .getByRole("button", { name: "Embriologia" })
    .click();
  await page.getByRole("button", { name: "Gametogênese e ciclo ovariano", exact: true }).click();
  const gametas = page.getByRole("region", { name: /Módulo 1: Gametogênese/ });
  await expect(gametas.getByText("Espermatogênese e ovogênese")).toBeVisible();
  await expect(gametas.getByRole("link", { name: /Espermatogênese/ })).toHaveCount(0);
  await expect(gametas.getByRole("link", { name: /Estação prática do módulo/ })).toBeVisible();

  // Uma matéria sem material: módulos do plano de ensino, todos "em breve".
  await page.getByRole("group", { name: "Matéria" }).getByRole("button", { name: "HA I" }).click();
  await expect(page.getByRole("button", { name: "Sinais vitais", exact: true })).toBeVisible();
  await expect(page.getByText("Capas dos módulos:")).toBeVisible();
});

test("o tópico mostra o módulo nas migalhas e leva ao anterior e ao próximo", async ({ page }) => {
  await page.goto("/topicos/anatomia-articulacoes-ms");
  const trilha = page.getByRole("navigation", { name: "Trilha de navegação" });
  await expect(trilha.getByRole("link", { name: "Anatomia · Módulo 8" })).toHaveAttribute(
    "href",
    "/topicos?materia=mac-1#m-anatomia-membro-superior-esqueleto",
  );
  await expect(trilha.getByText("8.2")).toBeVisible();
  const faixa = page.getByRole("navigation", { name: "Neste módulo" });
  await expect(faixa.getByText("Membro superior: ossos e articulações")).toBeVisible();
  await faixa.getByRole("link", { name: /Próximo · 8\.3/ }).click();
  await expect(page).toHaveURL(/\/topicos\/anatomia-umero$/);
  await page
    .getByRole("navigation", { name: "Neste módulo" })
    .getByRole("link", { name: /Anterior · 8\.2/ })
    .click();
  await expect(page).toHaveURL(/\/topicos\/anatomia-articulacoes-ms$/);
});

test("os músculos trazem ação, inervação e movimentos", async ({ page }) => {
  await page.goto("/topicos/anatomia-miologia-ms");
  await expect(
    page.getByRole("heading", { name: "Ação e inervação de cada músculo" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "O território de cada nervo" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Os movimentos da região" })).toBeVisible();
});

test("os endereços antigos continuam valendo", async ({ page }) => {
  await page.goto("/topicos#mac-1");
  await expect(page.getByRole("button", { name: "MAC I" })).toHaveAttribute("aria-pressed", "true");
  const response = await page.goto("/topicos/anatomia-cranio");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Osteologia do crânio");
});

test("a aba Estudar da matéria abre nos módulos", async ({ page }) => {
  await page.goto("/disciplinas/morfofuncional-aplicado-a-clinica-i");
  await expect(page.getByRole("heading", { name: "Módulos de estudo" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Linguagem anatômica", exact: true }),
  ).toBeVisible();
  // Na página da matéria, a matéria já está escolhida.
  await expect(page.getByRole("group", { name: "Matéria" })).toHaveCount(0);
});

test("a estação do módulo junta lâminas e questões", async ({ page }) => {
  await page.goto("/topicos/modulo/histologia-musculo/estacao");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Estação prática: Tecido muscular",
  );
  await expect(page.getByRole("tab", { name: /Nas lâminas/ })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Questões" })).toBeVisible();
  const fora = await page.goto("/topicos/modulo/ha-sinais-vitais/estacao");
  expect(fora?.status()).toBe(404);
});

test.describe("no celular", () => {
  test.use({ viewport: { width: 393, height: 852 } });

  test("dois cards de módulo inteiros na primeira tela, sem cortar texto", async ({ page }) => {
    await page.goto("/topicos?materia=mac-1");
    const cards = page.locator('li[id^="modulo-"]');
    await expect(cards.first()).toBeVisible();
    const segundo = await cards.nth(1).boundingBox();
    expect(segundo).not.toBeNull();
    // A barra de baixo do celular cobre a faixa final da tela.
    expect((segundo?.y ?? 0) + (segundo?.height ?? 0)).toBeLessThan(852 - 70);
    const sobra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sobra).toBe(0);
    // O título e o objetivo quebram linha em vez de cortar.
    for (const i of [0, 1]) {
      const cortado = await cards
        .nth(i)
        .locator("h3, p")
        .evaluateAll((els) => els.some((el) => el.scrollWidth > el.clientWidth + 1));
      expect(cortado).toBe(false);
    }
  });
});
