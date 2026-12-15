import { expect, test } from "@playwright/test";

/**
 * As aulas: o tópico abre com a explicação (tabelas, fontes por seção, o
 * caderno), os nomes no texto levam às fichas e a ficha do nervo leva de
 * volta à aula.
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

test("a aula de irrigação liga o texto às fichas e volta pela ficha do nervo", async ({ page }) => {
  await page.goto("/topicos/anatomia-irrigacao-ms");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Irrigação do membro superior");
  await expect(page.getByRole("heading", { name: "1. Uma artéria, três nomes" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "2. A axilar: a regra do 1-2-3" })).toBeVisible();
  // A aula é texto corrido, não o esqueleto de rascunho.
  await expect(page.getByText("Resumo em construção")).toHaveCount(0);
  await expect(page.getByText("Para o caderno")).toBeVisible();

  // Cada seção fecha com a página do Moore.
  await expect(
    page.locator('a[href="/livros/moore-anatomia-clinica/ler?pagina=298"]').first(),
  ).toBeAttached();

  // O nome no texto abre a ficha no painel, sem sair da aula…
  await page.locator('article a[href="/anatomia/nervo/axilar"]:visible').first().click();
  const painel = page.getByRole("dialog", { name: "Nervo axilar" });
  await expect(painel).toBeVisible();
  await expect(page).toHaveURL(/\/topicos\/anatomia-irrigacao-ms$/);
  await expect(painel.getByText("Função motora")).toBeVisible();
  // …um músculo do território troca a ficha, e a seta volta.
  await painel.getByRole("button", { name: "Deltoide" }).click();
  await expect(page.getByRole("dialog", { name: "Deltoide" })).toBeVisible();
  await page.getByRole("button", { name: "Voltar à ficha anterior" }).click();
  await expect(page.getByRole("dialog", { name: "Nervo axilar" })).toBeVisible();
  // A ficha completa continua a um toque.
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Ficha completa/ })
    .click();
  await expect(page).toHaveURL(/\/anatomia\/nervo\/axilar$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nervo axilar");

  // …e a ficha sabe em que aula o nervo aparece.
  const back = page.getByRole("region", { name: "Aparece nas aulas" });
  await back.getByRole("link", { name: /Irrigação do membro superior/ }).click();
  await expect(page).toHaveURL(/\/topicos\/anatomia-irrigacao-ms$/);
});

test("as questões da aula entram no banco do eixo", async ({ page }) => {
  await page.goto("/estudar/rapido?questoes=anat-irr-o2");
  await page.getByRole("button", { name: /Alternativa B/ }).click();
  await expect(page.getByText(/não revisad/)).toHaveCount(0);
  await expect(
    page.locator('a[href="/livros/moore-anatomia-clinica/ler?pagina=287"]').first(),
  ).toBeAttached();
});

test("a aula de referenciais abre o tópico e termina na revisão rápida", async ({ page }) => {
  await page.goto("/topicos/anatomia-referenciais");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Referenciais anatômicos");
  await expect(page.getByRole("heading", { name: "2. A posição anatômica" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "9. Armadilhas de prova" })).toBeVisible();
  await expect(page.getByText("Resumo em construção")).toHaveCount(0);
  // Fontes por seção, no cap. 1 do Moore.
  await expect(
    page.locator('a[href="/livros/moore-anatomia-clinica/ler?pagina=37"]').first(),
  ).toBeAttached();
  // Os pontos-chave escritos à parte vêm depois da aula.
  await expect(page.getByRole("heading", { name: "Revisão rápida" })).toBeVisible();
});

test("a aula de referenciais tem esquemas, renders do atlas e o corpo 3D", async ({ page }) => {
  await page.goto("/topicos/anatomia-referenciais");
  const article = page.locator("article");
  // Seis esquemas próprios, cada um uma imagem com nome acessível.
  for (const name of [
    "Esquema da posição anatômica",
    "Esquema dos planos anatômicos",
    "Esquema dos tipos de corte",
    "Esquema dos termos de relação",
    "Esquema de planos, eixos e movimentos",
    "Esquema da leitura do lado nas imagens",
  ]) {
    await expect(article.getByRole("img", { name: new RegExp(`^${name}`) })).toBeAttached();
  }
  // Os renders do atlas 3D com o crédito da licença junto da figura.
  const fotos = article.locator('img[src*="/api/flashcards/figuras/anat3d-ref-"]');
  expect(await fotos.count()).toBeGreaterThanOrEqual(6);
  await expect(article.getByRole("link", { name: "CC BY-SA 4.0" }).first()).toBeAttached();
  // A figura do Moore só é apontada, nas fontes da seção.
  await expect(article.getByText(/Figura 1\.2/).first()).toBeAttached();
  await expect(page.getByRole("region", { name: "Corpo 3D" })).toBeAttached();
});

test("a aula de osteologia tem esquemas, renders do atlas, fontes e revisão rápida", async ({
  page,
}) => {
  await page.goto("/topicos/anatomia-osteologia-geral");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Osteologia e remodelação óssea",
  );
  await expect(page.getByRole("heading", { name: "3. O osso longo por dentro" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "10. Armadilhas de prova" })).toBeVisible();
  const article = page.locator("article");
  for (const name of [
    "Esquema de um osso longo em crescimento",
    "Esquema do osso compacto e do osso esponjoso",
  ]) {
    await expect(article.getByRole("img", { name: new RegExp(`^${name}`) })).toBeAttached();
  }
  const fotos = article.locator('img[src*="/api/flashcards/figuras/anat3d-oss-"]');
  expect(await fotos.count()).toBeGreaterThanOrEqual(8);
  // Fontes de quatro livros, com a página.
  await expect(
    page.locator('a[href="/livros/moore-anatomia-clinica/ler?pagina=1093"]').first(),
  ).toBeAttached();
  await expect(page.getByText(/Gartner/).first()).toBeAttached();
  // O atalho do acidente abre o atlas com o osso de um lado só.
  await expect(
    page
      .locator(
        'a[href="/anatomia/atlas?estrutura=femur&acidente=trocanter-maior&sistema=ossos&lado=esquerdo"]',
      )
      .first(),
  ).toBeAttached();
  await expect(page.getByRole("heading", { name: "Revisão rápida" })).toBeVisible();
});
