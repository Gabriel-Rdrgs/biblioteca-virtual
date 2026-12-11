import { expect, test } from "@playwright/test";

/**
 * O modo "Planos e movimentos" do atlas 3D: abre pelo atlas, mostra os
 * planos e os eixos, troca de movimento (o esqueleto gira: `data-motion` no
 * palco diz qual e em que ângulo) e para na ponta pedida no endereço.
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

test("planos e eixos acendem e os movimentos giram o esqueleto", async ({ page }) => {
  test.slow();
  await page.goto("/anatomia/atlas?modo=planos");
  await expect(page.getByRole("heading", { name: "Planos e eixos" })).toBeVisible();
  await expect(page.locator('[data-state="ready"]')).toHaveCount(1, { timeout: 90_000 });

  const frontal = page.getByRole("button", { name: /Plano frontal/ });
  await expect(frontal).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Eixo longitudinal/ }).click();
  await expect(page.getByText("Ao longo do corpo ou da parte.")).toBeVisible();

  await page.getByRole("tab", { name: "Movimentos" }).click();
  await page.getByRole("button", { name: "Flexão dorsal e flexão plantar" }).click();
  await expect(
    page.getByRole("heading", { name: "Tornozelo: flexão dorsal e flexão plantar" }),
  ).toBeVisible();
  await expect(page.locator('[data-motion^="tornozelo-dorsiflexao-plantar:"]')).toHaveCount(1);

  // Pausado, o controle de ângulo manda.
  await page.getByRole("button", { name: "Pausar" }).click();
  await page.getByLabel("Ângulo do movimento").fill("30");
  await expect(page.locator('[data-motion="tornozelo-dorsiflexao-plantar:30"]')).toHaveCount(1);
});

test("o endereço abre o movimento parado na ponta, com a armadilha de prova", async ({ page }) => {
  test.slow();
  await page.goto("/anatomia/atlas?modo=planos&movimento=joelho-flexao-extensao&fase=b");
  await expect(page.getByRole("heading", { name: "Joelho: flexão e extensão" })).toBeVisible();
  await expect(page.getByText("no joelho, não", { exact: false })).toBeVisible();
  await expect(page.locator('[data-motion="joelho-flexao-extensao:120"]')).toHaveCount(1, {
    timeout: 90_000,
  });
});

test("o atlas leva ao modo planos", async ({ page }) => {
  await page.goto("/anatomia/atlas");
  await page.getByRole("link", { name: "Planos e movimentos" }).first().click();
  await expect(page).toHaveURL(/modo=planos/);
});
