import { expect, test } from "@playwright/test";

/**
 * PR 2 — os nervos: a lista por plexo, a ficha com fonte e lesões, o caminho
 * da busca da anatomia até o nervo e da ficha do nervo até o músculo.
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

test("a lista de nervos leva à ficha, com fonte, lesão e músculos", async ({ page }) => {
  await page.goto("/anatomia/nervos");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervos");
  await expect(page.getByRole("heading", { name: "Plexo braquial" })).toBeVisible();

  await page.getByRole("link", { name: /^Nervo radial/ }).click();
  await expect(page).toHaveURL(/\/anatomia\/nervo\/radial$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervo radial");
  await expect(page.getByText("Revisar").first()).toBeVisible();

  // A lesão clássica, com o sinal e a fonte que abre o Moore na página.
  await expect(page.getByText("Queda do punho")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Lesão do nervo radial · Figura B3\.18/ }),
  ).toHaveAttribute("href", "/livros/moore-anatomia-clinica/ler?pagina=316");

  // Os músculos saem das fichas do atlas, com o ramo por onde chegam.
  const extensor = page.getByRole("link", { name: /^Extensor dos dedos/ });
  await expect(extensor).toContainText("pelo interósseo posterior");
  await expect(extensor).toHaveAttribute("href", "/anatomia/atlas?estrutura=extensor-dos-dedos");
});

test("nervo sem ficha clínica mostra os músculos e diz que está em construção", async ({
  page,
}) => {
  await page.goto("/anatomia/nervo/facial");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervo facial (VII)");
  await expect(page.getByText(/Ficha clínica em construção/)).toBeVisible();
  await expect(page.getByRole("link", { name: /^Orbicular do olho/ })).toBeVisible();
});

test("a busca da anatomia acha o nervo e abre a ficha dele", async ({ page }) => {
  await page.goto("/anatomia");
  await expect(page.getByRole("link", { name: /^Nervos/ })).toBeVisible();
  await page.getByRole("searchbox", { name: "Buscar no atlas" }).fill("musculocutaneo");
  await page.getByRole("link", { name: /Nervo musculocutâneo/ }).click();
  await expect(page).toHaveURL(/\/anatomia\/nervo\/musculocutaneo$/);
  await expect(page.getByText("Pele da face lateral do antebraço.")).toBeVisible();
});

test("o tópico de plexo braquial leva às fichas dos nervos", async ({ page }) => {
  await page.goto("/topicos/anatomia-plexo-braquial-nervos-ms");
  await page
    .getByRole("link", { name: /^Nervo axilar/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/anatomia\/nervo\/axilar$/);
});

test("a ficha do músculo, no atlas, leva ao nervo que o inerva", async ({ page }) => {
  await page.goto("/anatomia/atlas?estrutura=deltoide");
  // No celular a ficha fica num painel recolhido: um toque abre.
  const abrir = page.getByRole("button", { name: /Toque para ver a ficha/ });
  if (await abrir.isVisible().catch(() => false)) await abrir.click();
  const nervo = page.getByRole("link", { name: "Nervo axilar" }).first();
  await expect(nervo).toBeVisible({ timeout: 30_000 });
  await expect(nervo).toHaveAttribute("href", "/anatomia/nervo/axilar");
});
