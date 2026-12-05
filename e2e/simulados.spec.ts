import { expect, test, type Page } from "@playwright/test";

/**
 * The simulado flow end to end: answer, correct, read the axis map.
 *
 * The scoring itself is covered by unit tests; what matters here is that an
 * attempt survives a reload, that the figures are served behind the gate,
 * and that correcting really produces the feedback the student came for.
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

async function openExam(page: Page) {
  await page.goto("/simulados/mac-1-n1-parasitologia/fazer");
  await expect(page.getByText("de 60 respondidas")).toBeVisible();
}

/** Jumps to a question through the palette. */
async function goToQuestion(page: Page, number: string) {
  await page.getByRole("button", { name: "Ver todas as questões" }).click();
  await page.getByRole("button", { name: number, exact: true }).click();
}

test("the simulado is listed with its bank and opens its cover", async ({ page }) => {
  // /simulados é a aba "Praticar" da seção Estudar.
  await page.goto("/simulados");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Praticar");
  // Both áreas of MAC I appear with the size of their bank.
  // (as opções escondidas do lançador também têm esses nomes: só o que se vê)
  await expect(page.getByText("Anatomia clínica").filter({ visible: true }).first()).toBeVisible();
  await expect(page.getByText("Parasitologia").filter({ visible: true }).first()).toBeVisible();
  await expect(page.getByText("60 questões").first()).toBeVisible();

  // Three simulados share the MAC I group; each row opens its own cover.
  await page.getByRole("link", { name: /^Simulado N1 — Parasitologia/ }).click();
  await expect(page).toHaveURL(/\/simulados\/mac-1-n1-parasitologia$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Simulado N1 — Parasitologia");
  // Cover states the shape of the exam.
  await expect(page.getByText("discursivas").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Baixar para imprimir/ })).toBeVisible();
});

test("figures are served behind the class password", async ({ page }) => {
  const figure = await page.request.get("/api/simulados/paras-fig-02.png", { maxRedirects: 0 });
  // storage/simulados/ is not in git: a fresh clone has no figures to serve.
  test.skip(figure.status() === 404, "storage/simulados/ não está nesta máquina");
  // 200 from disk, or a signed redirect when running against R2.
  expect([200, 302]).toContain(figure.status());
  if (figure.status() === 200) {
    expect(figure.headers()["content-type"]).toBe("image/png");
    expect((await figure.body()).length).toBeGreaterThan(1000);
  }

  await page.context().clearCookies();
  const gated = await page.request.get("/api/simulados/paras-fig-02.png", { maxRedirects: 0 });
  if (process.env.ATLAS_SENHA_TURMA) expect(gated.status()).toBe(307);
});

test("a question with a figure shows it with its attribution", async ({ page }) => {
  const figure = await page.request.get("/api/simulados/paras-fig-02.png", { maxRedirects: 0 });
  test.skip(figure.status() === 404, "storage/simulados/ não está nesta máquina");
  await openExam(page);
  await goToQuestion(page, "2");
  const image = page.locator("figure img").first();
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("naturalWidth", 610);
  await expect(page.getByText(/Parasitologia Contemporânea, fig\. 8\.6/)).toBeVisible();
});

test("an answer survives a reload, because it is kept on the device", async ({ page }) => {
  await openExam(page);
  await goToQuestion(page, "16");
  await page.getByRole("button", { name: /reservatório animal de uma zoonose/ }).click();
  await expect(page.getByText("1 de 60 respondidas")).toBeVisible();

  await page.reload();
  await expect(page.getByText("1 de 60 respondidas")).toBeVisible();
  await goToQuestion(page, "16");
  await expect(
    page.getByRole("button", { name: /reservatório animal de uma zoonose/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("correcting scores the objectives and maps the weak axes", async ({ page }) => {
  await openExam(page);

  // Three questions of one axis, answered right; everything else left blank.
  await goToQuestion(page, "16");
  await page.getByRole("button", { name: /reservatório animal de uma zoonose/ }).click();
  await goToQuestion(page, "17");
  await page.getByRole("button", { name: "I, II e III." }).click();
  await goToQuestion(page, "18");
  await page.getByRole("button", { name: /comensalismo/ }).click();

  await page.getByRole("button", { name: "Corrigir" }).first().click();

  // Discursives come first: self-assessment against the marking scheme.
  await expect(page.getByRole("heading", { name: "Corrija suas discursivas" })).toBeVisible();
  await page.getByRole("button", { name: "Ver o resultado" }).click();

  await expect(page.getByRole("heading", { name: "Resultado" })).toBeVisible();
  // 3 of 45 objectives right, nothing on the discursives.
  await expect(page.getByText("3,0 de 60 pontos")).toBeVisible();

  // Three of the four points of that axis: the objectives were right, the
  // discursive was left blank, so it lands in the middle band.
  const intro = page
    .locator("li")
    .filter({ hasText: "Introdução à Parasitologia" })
    .filter({ hasText: "/ 4 ·" })
    .first();
  await expect(intro.getByText("quase lá")).toBeVisible();
  await expect(intro.getByText("3,0 / 4 · 75%")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Comece por aqui" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Refazer as \d+ que errei/ })).toBeVisible();
});

test("a drill is composed from the bank and can be redone from wrong answers", async ({ page }) => {
  await page.goto("/simulados/treino?materia=mac-1&partes=parasitologia:1:5");
  await expect(page.getByText("de 6 respondidas")).toBeVisible();
  await expect(page.getByText("Treino").first()).toBeVisible();

  // Rebuilding from a set of ids yields exactly those questions.
  await page.goto("/simulados/treino?materia=mac-1&questoes=paras-o16,paras-o41,paras-o58");
  await expect(page.getByText("de 3 respondidas")).toBeVisible();
  await expect(page.getByText("Refazendo o que errei").first()).toBeVisible();
});

test("asking for a drill with no recipe explains what to do", async ({ page }) => {
  await page.goto("/simulados/treino");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Monte o treino primeiro");
});

test("the result points at the chapter that fixes the weak axis", async ({ page }) => {
  // A drill of one teníase question, answered wrong on purpose.
  await page.goto("/simulados/treino?materia=mac-1&questoes=paras-o41");
  await page.locator("ul li button[aria-pressed]").first().click();
  await page.getByRole("button", { name: "Corrigir" }).first().click();
  await expect(page.getByRole("heading", { name: "Resultado" })).toBeVisible();

  const reading = page.getByRole("link", { name: /Os Cestoides/ }).first();
  await expect(reading).toBeVisible();
  await expect(reading).toHaveAttribute(
    "href",
    "/livros/parasitologia-contemporanea/ler?pagina=751",
  );

  // And the link really opens the reader on that page.
  await reading.click();
  await expect(page).toHaveURL(/\/livros\/parasitologia-contemporanea\/ler\?pagina=751$/);
  // The reader draws the page only when the PDF is on disk (storage/livros/
  // is not in git; a fresh clone answers 404), as in the smoke test.
  const file = await page.request.get("/api/arquivos/parasitologia-contemporanea", {
    maxRedirects: 0,
    headers: { Range: "bytes=0-0" },
  });
  if (file.status() === 206) {
    await expect(page.getByLabel("Ir para a página")).toHaveValue("751", { timeout: 60_000 });
  }
});

test("IC I e AES 2 têm caderno próprio, cada um com seus eixos", async ({ page }) => {
  await page.goto("/simulados");
  // Os quatro cadernos (240), os 40 rascunhos da N2 de anatomia, as 7 da aula de irrigação
  // e as 69 objetivas de histologia.
  await expect(page.getByText("356 questões no banco da turma")).toBeVisible();

  const liso = (t: string) => t.replace(/\s+/g, " ");
  // Cada matéria é um grupo; os de IC I e AES 2 começam recolhidos.
  for (const [grupo, simulado, eixos] of [
    ["IC I", "Simulado N1 — Iniciação Científica", "8 eixos"],
    ["AES 2", "Simulado N1 — Crescimento e diferenciação celular", "7 eixos"],
  ] as const) {
    await page.goto("/simulados");
    // O resumo do grupo traz a sigla da matéria ("IC I", "AES 2") num elemento próprio.
    await page
      .locator("details summary")
      .filter({ has: page.getByText(grupo, { exact: true }) })
      .click();
    const linha = page.getByRole("link", { name: new RegExp(`^${simulado}`) });
    await expect(linha).toBeVisible();
    expect(liso(await linha.innerText())).toContain("60 questões");
    // A capa diz o formato: questões, discursivas, objetivas e eixos.
    await linha.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(simulado);
    expect(liso(await page.locator("main").innerText())).toContain(eixos);
  }
});

test("as figuras desenhadas para o caderno de IC chegam ao navegador", async ({ page }) => {
  // Doze figuras, todas SVG servidas pela mesma rota protegida dos livros.
  const probe = await page.request.get("/api/simulados/ic-fig-01.svg");
  // Geradas por `npm run draw:figuras` em storage/simulados/, fora do git.
  test.skip(probe.status() === 404, "storage/simulados/ não está nesta máquina");
  for (const file of ["ic-fig-01.svg", "ic-fig-12.svg", "aes-fig-01.svg"]) {
    const response = await page.request.get(`/api/simulados/${file}`);
    expect(response.status(), file).toBe(200);
    expect(response.headers()["content-type"], file).toContain("image/svg+xml");
  }

  await page.goto("/simulados/ic-1-n1/fazer");
  await page.getByRole("button", { name: /próxima/i }).click();
  const figura = page.getByRole("img", { name: /etapas de uma investigação/i });
  await expect(figura).toBeVisible();
  // Desenhou de verdade, e não como ícone quebrado.
  await expect
    .poll(() => figura.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(100);
});

test("o código genético fica junto da questão que manda consultá-lo", async ({ page }) => {
  await page.goto("/simulados/aes-2-n1/fazer");
  await goToQuestion(page, "28");
  await expect(page.getByText(/converte, no RNAm, o códon CAG em UAG/)).toBeVisible();
  await expect(page.getByRole("img", { name: /código genético/i })).toBeVisible();
});

test("o lançador do Praticar monta o treino pela matéria, o jeito e o assunto", async ({ page }) => {
  await page.goto("/simulados");
  const lancador = page.getByRole("region", { name: "Praticar agora" });
  const comecar = lancador.getByRole("link", { name: "Começar" });
  await lancador.getByRole("button", { name: "MAC I", exact: true }).click();
  await lancador.getByRole("button", { name: "Questões" }).click();
  await lancador.getByRole("combobox").selectOption("irrigacao-ms");
  await lancador.getByRole("button", { name: "20", exact: true }).click();
  await expect(comecar).toHaveAttribute("href", "/estudar/rapido?areas=anatomia&eixos=irrigacao-ms&n=20");
  await lancador.getByRole("button", { name: "Meus erros" }).click();
  await expect(comecar).toHaveAttribute("href", "/estudar/erros");
  await lancador.getByRole("button", { name: "No corpo 3D" }).click();
  await expect(comecar).toHaveAttribute("href", "/anatomia/quiz");
});
