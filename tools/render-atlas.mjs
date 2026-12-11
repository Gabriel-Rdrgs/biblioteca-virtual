/**
 * Fotografa o atlas 3D a partir de um manifesto: as capas dos módulos, as
 * figuras de uma aula — qualquer lista de estruturas e câmeras.
 *
 *   npm run render:atlas -- capas            (tools/atlas-shots/capas.mjs)
 *   npm run render:atlas -- capas http://localhost:3100
 *   SHOT=modulo-anatomia-cranio npm run render:atlas -- capas   (só uma)
 *
 * Rode com o app no ar (`npm run dev` ou `npm start`). As imagens saem na
 * pasta do manifesto dentro de storage/ (não versionado — o manifesto é que
 * é a fonte delas) e sobem ao R2 com `npm run upload:storage <pasta>`. O
 * modelo é o Z-Anatomy (CC BY-SA 4.0): o crédito vai no registro de quem usa
 * a imagem (o módulo, o bloco da aula).
 *
 * Cada foto é uma das duas câmeras do atlas:
 *
 * - `atlas`: o atlas normal (`/anatomia/atlas?…`, com `estrutura=`,
 *   `regiao=`, `sistema=ossos`, `nervo=`). A foto é só do canvas: um estilo
 *   injetado esconde o resto da página na hora da foto — nada muda no app;
 * - `planos`: o modo planos e movimentos com `captura=1` (só o corpo).
 *
 * Depois, o sharp recorta na proporção pedida (com `focusY` dizendo a altura
 * do centro do recorte, de 0 a 1), reduz ao tamanho de exibição e grava em
 * WebP, baixando a qualidade até caber em `maxKB`. Se não couber, para.
 *
 * Se a turma tiver senha, passe-a no ambiente (ATLAS_SENHA_TURMA), nunca
 * escrita aqui.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [name, base = "http://localhost:3000"] = process.argv.slice(2);

if (!name) {
  const list = fs
    .readdirSync(path.join(ROOT, "tools", "atlas-shots"))
    .map((f) => f.replace(/\.mjs$/, ""));
  console.error(`Diga o manifesto: npm run render:atlas -- <${list.join("|")}>`);
  process.exit(1);
}

/** @type {{ folder: string, width: number, height: number, maxKB: number, shots: { name: string, mode?: "atlas" | "planos", query: string, focusY?: number }[] }} */
const manifest = (
  await import(pathToFileURL(path.join(ROOT, "tools", "atlas-shots", `${name}.mjs`)).href)
).default;
const OUT = path.join(ROOT, "storage", manifest.folder);

/** Esconde tudo menos o canvas do corpo: a foto é do modelo, sem a interface. */
const ONLY_CANVAS =
  "nextjs-portal{display:none!important} html,body{background:#0b0b0c!important}" +
  " body *{visibility:hidden!important} canvas{visibility:visible!important}";

async function encode(input, file) {
  const meta = await sharp(input.buffer).metadata();
  const ratio = manifest.width / manifest.height;
  const w = meta.width ?? 0;
  const h = Math.min(meta.height ?? 0, Math.round(w / ratio));
  const cw = Math.round(h * ratio);
  const focus = (meta.height ?? 0) * (input.focusY ?? 0.5);
  const top = Math.max(0, Math.min((meta.height ?? 0) - h, Math.round(focus - h / 2)));
  const left = Math.max(0, Math.round((w - cw) / 2));
  for (let quality = 76; quality >= 40; quality -= 6) {
    const buffer = await sharp(input.buffer)
      .extract({ left, top, width: cw, height: h })
      .resize(manifest.width, manifest.height)
      .webp({ quality })
      .toBuffer();
    if (buffer.length <= manifest.maxKB * 1024) {
      fs.writeFileSync(file, buffer);
      return { kb: Math.round(buffer.length / 1024), quality };
    }
  }
  throw new Error(`${path.basename(file)}: não coube em ${manifest.maxKB} KB`);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 },
    // Dobro de pixels: o recorte sai nítido no tamanho de exibição.
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    colorScheme: "dark",
  });
  const senha = process.env.ATLAS_SENHA_TURMA;
  if (senha) await context.request.post(`${base}/api/entrar`, { form: { senha, proximo: "/" } });
  const only = process.env.SHOT ? new Set(process.env.SHOT.split(",")) : null;

  for (const shot of manifest.shots) {
    if (only && !only.has(shot.name)) continue;
    const planos = shot.mode === "planos";
    // Uma página por foto: o contexto WebGL da anterior não fica preso.
    const page = await context.newPage();
    await page.goto(
      planos
        ? `${base}/anatomia/atlas?modo=planos&captura=1&${shot.query}`
        : `${base}/anatomia/atlas?${shot.query}`,
    );
    await page.waitForSelector('[data-state="ready"]', { timeout: 180_000 });
    // A câmera anda até a região ou a estrutura: espera parar.
    await page.waitForTimeout(2500);
    await page.addStyleTag({
      content: planos ? "nextjs-portal{display:none!important}" : ONLY_CANVAS,
    });
    await page.waitForTimeout(300);
    const buffer = planos
      ? await page.screenshot({ type: "png" })
      : await page.locator("canvas").first().screenshot({ type: "png" });
    const file = path.join(OUT, `${shot.name}.webp`);
    const { kb, quality } = await encode({ buffer, focusY: shot.focusY ?? 0.5 }, file);
    console.log(`  ${path.relative(ROOT, file)}  ${kb} KB (q${quality})`);
    await page.close();
  }
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
