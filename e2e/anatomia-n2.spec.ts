import { expect, test } from "@playwright/test";

/**
 * PR 1 — a N2 de MAC I: a trilha de um eixo novo mostra o selo de revisão e
 * a fonte de cada ponto-chave (com link para o livro na página), e a
 * correção das questões novas também.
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

test("o tópico da N2 avisa que é rascunho e mostra a fonte de cada ponto", async ({ page }) => {
  await page.goto("/topicos/anatomia-miologia-ms");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Miologia do membro superior",
  );
  await expect(page.getByText("Revisar").first()).toBeVisible();
  await expect(page.getByText(/ainda não revisado pela turma/)).toBeVisible();

  // Abre o primeiro ponto-chave: a resposta traz a fonte, que abre o Moore na página.
  const first = page.locator("#perguntas details").first();
  await first.locator("summary").click();
  // Um ponto pode ter mais de uma fonte: confere a primeira.
  const source = first.getByRole("link", { name: /Moore, 9ª ed\., cap\. 3/ }).first();
  await expect(source).toBeVisible();
  await expect(source).toHaveAttribute(
    "href",
    /^\/livros\/moore-anatomia-clinica\/ler\?pagina=\d+$/,
  );
});

test("a correção de uma questão nova mostra a fonte e o selo", async ({ page }) => {
  await page.goto("/estudar/rapido?eixos=plexo-braquial-nervos-ms&n=3");
  await expect(page.getByText("Plexo braquial e nervos do membro superior").first()).toBeVisible();
  await expect(page.getByText("Revisar").first()).toBeVisible();

  // Responde qualquer alternativa: a correção aparece com a fonte.
  await page.locator("article ul button").first().click();
  await expect(page.getByText(/ainda não revisada pela turma/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Moore, 9ª ed\./ }).first()).toHaveAttribute(
    "href",
    /^\/livros\/moore-anatomia-clinica\/ler\?pagina=\d+$/,
  );
});
