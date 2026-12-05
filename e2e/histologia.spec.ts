import { expect, test } from "@playwright/test";

/**
 * O microscópio: tocar na lâmina escolhe a estrutura que está ali, que acende
 * inteira enquanto o resto escurece; o cartão diz o nome e o que é. A lista
 * de nomes leva até a estrutura.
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

test("na lâmina, a estrutura escolhida acende, o resto escurece e o cartão explica", async ({
  page,
}) => {
  await page.goto("/histologia/nervo-periferico");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervo periférico");
  await expect(page.getByText("Preparando a lâmina…")).toBeHidden({ timeout: 20_000 });
  const card = page.getByRole("region", { name: "Estrutura escolhida" });
  await expect(card).toContainText("Toque numa estrutura da lâmina");

  // Pelo nome: leva até ela, acende e escurece o resto.
  await page.getByRole("button", { name: /Fibras mielínicas/ }).click();
  await expect(card.getByRole("heading", { name: "Fibras mielínicas" })).toBeVisible();
  await expect(card).toContainText("axônio");
  await expect(page.locator("[data-mascara]")).toHaveCount(1);
  await expect(page.locator('[data-estrutura="fibras-mielinicas"]')).toHaveCount(1);

  // Fechar apaga o destaque.
  await card.getByRole("button", { name: "Fechar" }).click();
  await expect(page.locator("[data-mascara]")).toHaveCount(0);
  await expect(card).toContainText("Toque numa estrutura da lâmina");

  // Pela lâmina: o campo ficou centrado nas fibras; tocar no centro as escolhe.
  await page.waitForTimeout(1200);
  // O click do Playwright rola até a lâmina e confere que nada a cobre (o cabeçalho fixo).
  await page.locator('[aria-label="Lâmina no microscópio"]').click();
  await expect(card.getByRole("heading", { name: "Fibras mielínicas" })).toBeVisible();
  await expect(page.locator("[data-mascara]")).toHaveCount(1);
});

test("no modo prova, os nomes somem, o toque é corrigido na hora e o fim mostra o placar", async ({
  page,
}) => {
  await page.goto("/histologia/nervo-periferico");
  await expect(page.getByText("Preparando a lâmina…")).toBeHidden({ timeout: 20_000 });
  await page.getByRole("button", { name: "Prova" }).click();
  await expect(page.getByText(/^1 de \d+$/)).toBeVisible();
  await expect(page.getByRole("heading", { name: /^Toque:/ })).toBeVisible();
  // O cartão do estudo some: nada de nome à vista.
  await expect(page.getByRole("region", { name: "Estrutura escolhida" })).toHaveCount(0);

  const slide = page.locator('[aria-label="Lâmina no microscópio"]');
  const total = Number((await page.getByText(/^1 de \d+$/).innerText()).split(" de ")[1]);
  for (let i = 0; i < total; i++) {
    await slide.click();
    await expect(page.getByRole("status").filter({ hasText: /Isso\.|Não/ })).toBeVisible();
    await page.getByRole("button", { name: i + 1 < total ? "Próxima" : "Ver o resultado" }).click();
  }
  await expect(page.getByText("Fim da prova")).toBeVisible();
  await expect(page.getByText(new RegExp(`de ${total}`))).toBeVisible();
});

test("o tema de histologia segue resumo → cartões → questões → lâmina, com o crédito das imagens", async ({
  page,
}) => {
  await page.goto("/topicos/histologia-nervo-periferico");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervo periférico");
  await expect(page.getByRole("heading", { name: "Um feixe de feixes" })).toBeVisible();
  // Toda figura de fora diz de onde veio, com a licença.
  await expect(page.getByText(/Imagem: .*GTEx Consortium/).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "CC BY 4.0" }).first()).toBeVisible();
  // A trilha tem o passo da lâmina, que abre o microscópio no modo prova.
  const steps = page.getByRole("list", { name: "Passos" });
  await expect(steps.getByRole("button")).toHaveCount(5);
  await steps.getByRole("button", { name: /Lâmina/ }).click();
  await expect(page.getByRole("heading", { name: /^Toque:/ })).toBeVisible({ timeout: 20_000 });
});
