import { expect, test, type Page } from "@playwright/test";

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

/** No celular a ficha fica num painel recolhido: um toque abre. */
async function abrirFicha(page: Page) {
  const abrir = page.getByRole("button", { name: /Toque para ver a ficha/ });
  if (await abrir.isVisible().catch(() => false)) await abrir.click();
}

test("no atlas, o nervo do músculo abre a ficha do nervo no mesmo painel", async ({ page }) => {
  await page.goto("/anatomia/atlas?estrutura=deltoide");
  await abrirFicha(page);
  const nervo = page.getByRole("button", { name: "Nervo axilar" }).filter({ visible: true }).first();
  await expect(nervo).toBeVisible({ timeout: 30_000 });
  await nervo.click();
  // Sem trocar de página: a ficha do nervo, com o trajeto e os músculos.
  await expect(page).toHaveURL(/\/anatomia\/atlas\?estrutura=deltoide$/);
  await abrirFicha(page);
  const ficha = page.getByRole("article").filter({ has: page.getByRole("heading", { name: "Nervo axilar" }) }).filter({ visible: true });
  await expect(ficha).toBeVisible();
  await expect(ficha.getByText(/no modelo 3D \(Z-Anatomy\)/)).toBeVisible();
  await expect(ficha.getByRole("link", { name: /Ficha completa do nervo/ })).toHaveAttribute(
    "href",
    "/anatomia/nervo/axilar",
  );

  // Um músculo do território volta para a ficha do músculo.
  await ficha.getByRole("button", { name: "Redondo menor" }).click();
  await abrirFicha(page);
  await expect(
    page.getByRole("heading", { name: "Redondo menor" }).filter({ visible: true }),
  ).toBeVisible();
});

test("o atlas abre direto num nervo, e a ficha do nervo leva ao trajeto no 3D", async ({ page }) => {
  await page.goto("/anatomia/nervo/radial");
  await page.getByRole("link", { name: /Ver o trajeto no atlas 3D/ }).click();
  await expect(page).toHaveURL(/\/anatomia\/atlas\?nervo=radial$/);
  await abrirFicha(page);
  const ficha = page.getByRole("article").filter({ has: page.getByRole("heading", { name: "Nervo radial" }) }).filter({ visible: true });
  await expect(ficha).toBeVisible();
  // O ramo profundo aparece como ramo, e um toque troca de nervo.
  await ficha.getByRole("button", { name: "interósseo posterior" }).click();
  await abrirFicha(page);
  await expect(
    page.getByRole("heading", { name: "Nervo interósseo posterior" }).filter({ visible: true }),
  ).toBeVisible();
});

test("o índice do atlas tem a aba dos nervos, por plexo", async ({ page, isMobile }) => {
  await page.goto("/anatomia/atlas");
  if (isMobile) await page.getByRole("button", { name: "Índice" }).click();
  const indice = page.getByRole("tab", { name: "Nervos" }).filter({ visible: true });
  await indice.click();
  await expect(page.getByText("Plexo sacral").filter({ visible: true })).toBeVisible();
  await page.getByRole("button", { name: /^Nervo isquiático/ }).filter({ visible: true }).click();
  await abrirFicha(page);
  await expect(
    page.getByRole("heading", { name: "Nervo isquiático" }).filter({ visible: true }),
  ).toBeVisible();
});

test("as lições de nervos: o filtro mostra a etapa, e a lição pede o nome do nervo", async ({ page }) => {
  await page.goto("/anatomia/licoes");
  await page.getByRole("tab", { name: "Nervos", exact: true }).click();
  // O filtro recolhe as regiões: abre a do ombro e braço.
  await page.getByRole("button", { name: /Ombro e braço/ }).first().click();
  const licao = page.locator('a[href="/anatomia/licao/ombro-braco-nervos-1"]').first();
  await expect(licao).toBeVisible();
  await licao.click();
  await expect(page).toHaveURL(/\/anatomia\/licao\/ombro-braco-nervos-1$/);
  await expect(page.getByText("Ombro e braço · Nervos").first()).toBeVisible();
  // A primeira rodada mostra o nome e a dica com o plexo, sem a palavra "nervo" no nome.
  await expect(page.getByText(/Plexo braquial/).first()).toBeVisible();
});
