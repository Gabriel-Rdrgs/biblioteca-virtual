/**
 * Fotografa o atlas 3D para a aula e o baralho de osteologia: um osso de cada
 * tipo (longo, curto, plano, irregular, sesamoide) e os acidentes
 * ósseos acesos no fêmur, no úmero, na tíbia e em outros ossos.
 *
 * Rode com o app no ar (`npm run dev` ou `npm start`) e depois
 * `npm run render:osteologia` (ou `node tools/render-osteologia.mjs
 * http://localhost:3100`, em outra porta; `SHOT=tipo-femur,...` refaz só
 * algumas). As imagens saem em storage/flashcards/anat3d-oss-*.jpg (e a
 * figura de questão em storage/simulados), que não são versionados — este
 * arquivo é que é a fonte delas. O modelo é o Z-Anatomy (CC BY-SA 4.0): o
 * crédito vai na legenda de cada figura (data/flashcards/anatomia.json, a aula
 * e a figura da questão). Para publicar: `npm run upload:storage flashcards`
 * e `npm run upload:storage simulados`.
 *
 * Cada foto é o atlas normal (`/anatomia/atlas?estrutura=…&acidente=…`): o
 * osso escolhido aceso e, quando há, o acidente brilhando na superfície. Só o
 * canvas entra na foto — um estilo injetado esconde a interface, inclusive os
 * números dos acidentes (a resposta não pode aparecer escrita na frente do
 * cartão). O JPEG é o formato que a rota das figuras dos cartões serve.
 *
 * Se a turma tiver senha, passe-a no ambiente (ATLAS_SENHA_TURMA), nunca
 * escrita aqui.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.argv[2] ?? "http://localhost:3000";
const SIZE = 1000;

/** Esconde tudo menos o canvas do corpo. */
const ONLY_CANVAS =
  "nextjs-portal{display:none!important} html,body{background:#0b0b0c!important}" +
  " body *{visibility:hidden!important} canvas{visibility:visible!important}";

// Só os ossos (sem músculos e pele) e só o lado esquerdo: o osso par não
// arrasta a câmera para o corpo inteiro.
const VIEW = "sistema=ossos&lado=esquerdo";
const osso = (id) => `estrutura=${id}&${VIEW}`;
const acidente = (id, mark) => `estrutura=${id}&acidente=${mark}&${VIEW}`;

/**
 * nome → consulta do atlas. `focusY` (0 a 1) é a altura do centro do
 * recorte quadrado (e `focusX`, a posição horizontal); `crop`, a fração do
 * lado do quadrado que entra na foto; `out` troca a pasta e o nome do arquivo (a figura de
 * questão).
 */
export const SHOTS = {
  // Tipos de osso pela forma (Moore, cap. 1, PDF p. 55; Lippert, cap. 2, Tabela 2.2).
  // `crop`: o osso inteiro sai pequeno no enquadramento do atlas, então a
  // foto recorta um quadrado menor (fração do lado) em volta dele.
  "tipo-umero": { query: osso("umero"), crop: 0.5, focusX: 0.52, focusY: 0.51 },
  "tipo-femur": { query: osso("femur"), crop: 0.55, focusY: 0.67 },
  "tipo-capitato": { query: osso("capitato"), crop: 0.6, focusX: 0.45, focusY: 0.6 },
  "tipo-calcaneo": { query: osso("calcaneo") },
  "tipo-parietal": { query: osso("parietal"), crop: 0.5, focusX: 0.6, focusY: 0.72 },
  "tipo-esterno": { query: osso("esterno"), crop: 0.55, focusX: 0.55, focusY: 0.6 },
  "tipo-escapula": { query: osso("escapula"), crop: 0.7, focusX: 0.55, focusY: 0.55 },
  "tipo-vertebras-lombares": { query: osso("vertebras-lombares"), crop: 0.55, focusY: 0.68 },
  "tipo-maxila": { query: osso("maxila") },
  "tipo-patela": { query: osso("patela") },
  // Acidentes ósseos (Moore, PDF pp. 56–58; Lippert, Tabela 2.3).
  "acid-femur-cabeca": { query: acidente("femur", "cabeca-femur") },
  "acid-femur-trocanter-maior": { query: acidente("femur", "trocanter-maior") },
  "acid-femur-trocanter-menor": { query: acidente("femur", "trocanter-menor") },
  "acid-femur-epicondilo-lateral": { query: acidente("femur", "epicondilo-lateral-femur") },
  "acid-femur-linha-aspera": { query: acidente("femur", "linha-aspera") },
  "acid-umero-cabeca": { query: acidente("umero", "cabeca-umero") },
  "acid-umero-tuberculo-maior": { query: acidente("umero", "tuberculo-maior") },
  "acid-umero-tuberculo-menor": { query: acidente("umero", "tuberculo-menor") },
  "acid-umero-troclea": { query: acidente("umero", "troclea") },
  "acid-umero-epicondilo-medial": { query: acidente("umero", "epicondilo-medial") },
  "acid-esterno-incisura-jugular": { query: acidente("esterno", "incisura-jugular") },
  "acid-tibia-tuberosidade": { query: acidente("tibia", "tuberosidade-tibia") },
  "acid-tibia-maleolo-medial": { query: acidente("tibia", "maleolo-medial") },
  // Figura de questão (anatomiaArea.figures): um osso do carpo aceso.
  "questao-carpo": {
    query: osso("capitato"),
    crop: 0.6,
    focusX: 0.45,
    focusY: 0.6,
    out: path.join("simulados", "anat-fig-oss-01.jpg"),
  },
};

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 },
    // Triplo de pixels: mesmo o recorte fechado sai nítido em 1000 × 1000.
    deviceScaleFactor: 3,
    reducedMotion: "reduce",
    colorScheme: "dark",
  });
  const senha = process.env.ATLAS_SENHA_TURMA;
  if (senha) await context.request.post(`${BASE}/api/entrar`, { form: { senha, proximo: "/" } });
  const only = process.env.SHOT ? new Set(process.env.SHOT.split(",")) : null;

  for (const [name, shot] of Object.entries(SHOTS)) {
    if (only && !only.has(name)) continue;
    // Uma página por foto: o contexto WebGL da anterior não fica preso.
    const page = await context.newPage();
    await page.goto(`${BASE}/anatomia/atlas?${shot.query}`, { timeout: 180_000 });
    await page.waitForSelector('[data-state="ready"]', { state: "attached", timeout: 180_000 });
    // A câmera anda até a estrutura (e o acidente): espera parar.
    await page.waitForTimeout(2500);
    await page.addStyleTag({ content: ONLY_CANVAS });
    await page.waitForTimeout(300);
    // Recorte da página na caixa do canvas: com o acidente aceso, o canvas
    // nunca fica "estável" para a foto de elemento do Playwright.
    const box = await page.locator("canvas").first().boundingBox();
    if (!box) throw new Error(`${name}: o canvas não apareceu`);
    const buffer = await page.screenshot({ type: "png", clip: box });

    // Recorte quadrado no centro (ou em `focusX`/`focusY`), com lado
    // `crop` do quadrado inteiro, em 1000 × 1000.
    const meta = await sharp(buffer).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    const full = Math.min(w, h);
    const side = Math.round(full * (shot.crop ?? 1));
    const squareTop = (h - full) / 2;
    const squareLeft = (w - full) / 2;
    const clamp = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
    const top = clamp(squareTop + full * (shot.focusY ?? 0.5) - side / 2, h - side);
    const left = clamp(squareLeft + full * (shot.focusX ?? 0.5) - side / 2, w - side);
    const file = path.join(
      ROOT,
      "storage",
      shot.out ?? path.join("flashcards", `anat3d-oss-${name}.jpg`),
    );
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await sharp(buffer)
      .extract({ left, top, width: side, height: side })
      .resize(SIZE, SIZE)
      .jpeg({ quality: 84 })
      .toFile(file);
    console.log(`  ${path.relative(ROOT, file)}`);
    await page.close();
  }
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
