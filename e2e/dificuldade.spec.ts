import { expect, test, type Page } from "@playwright/test";

/**
 * O selo de dificuldade no topo de cada questão (docs/DIFICULDADE.md).
 *
 * No celular de 393 px o selo encolhe para o rótulo curto e os pontos, sem
 * empurrar a página para o lado; nos dois temas o texto continua lá.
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

async function semRolagemLateral(page: Page) {
  const largura = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    tela: document.documentElement.clientWidth,
  }));
  expect(largura.scroll).toBeLessThanOrEqual(largura.tela);
}

for (const tema of ["light", "dark"] as const) {
  test.describe(`modo rápido a 393 px, tema ${tema === "light" ? "claro" : "escuro"}`, () => {
    test.use({ viewport: { width: 393, height: 851 }, colorScheme: tema });

    test("o selo mostra o rótulo curto e os pontos, sem rolagem lateral", async ({ page }) => {
      // aes1-mit-o02 é âncora de Muito fácil; aes-o49, de Difícil.
      await page.goto("/estudar/rapido?questoes=aes1-mit-o02,aes-o49");
      const selo = page.getByRole("img", { name: /^Dificuldade .+, \d de 5$/ });
      await expect(selo).toBeVisible();
      const nome = await selo.getAttribute("aria-label");
      expect(["Dificuldade muito fácil, 1 de 5", "Dificuldade difícil, 4 de 5"]).toContain(nome);
      // No celular só o rótulo curto aparece; "Dificuldade:" fica escondido.
      await expect(selo.getByText("Dificuldade:")).toBeHidden();
      await expect(
        selo.getByText(nome?.includes("1 de 5") ? "M. fácil" : "Difícil").first(),
      ).toBeVisible();
      await semRolagemLateral(page);
    });
  });
}

test("no modo rápido em tela larga, o selo diz o nível por extenso", async ({ page, isMobile }) => {
  test.skip(isMobile, "o rótulo completo é da tela larga");
  await page.goto("/estudar/rapido?questoes=aes1-mit-o02");
  const selo = page.getByRole("img", { name: "Dificuldade muito fácil, 1 de 5" });
  await expect(selo).toBeVisible();
  await expect(selo).toContainText("Dificuldade:");
  await expect(selo.getByText("Muito fácil")).toBeVisible();
});

test("o simulado mostra o selo depois do número da questão", async ({ page }) => {
  await page.goto("/simulados/mac-1-n1-parasitologia/fazer");
  await expect(page.getByText("de 60 respondidas")).toBeVisible();
  await expect(page.getByRole("img", { name: /^Dificuldade .+, \d de 5$/ })).toBeVisible();
  await semRolagemLateral(page);
});

test("o simulado da prova prática mostra o selo da estação", async ({ page }) => {
  await page.goto("/estudar/pratica/simulado");
  await page.getByRole("button", { name: /Começar o simulado/ }).click();
  await expect(page.getByRole("img", { name: /^Dificuldade .+, \d de 5$/ })).toBeVisible();
  await semRolagemLateral(page);
});
