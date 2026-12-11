/**
 * Fotografa o atlas 3D para o baralho de referenciais anatômicos.
 *
 * Rode com o app no ar (`npm run dev` ou `npm start`) e depois
 * `npm run render:referenciais` (ou `node tools/render-referenciais.mjs
 * http://localhost:3100`, em outra porta). As imagens saem em
 * storage/flashcards/anat3d-ref-*.jpg, que não é versionado — este arquivo
 * é que é a fonte delas; o modelo é o Z-Anatomy (CC BY-SA 4.0), e o crédito
 * vai na legenda de cada figura no baralho (data/flashcards/anatomia.json).
 * Para publicar: `npm run upload:storage flashcards`.
 *
 * Cada imagem é o modo `?modo=planos&captura=1` do atlas: só o corpo, sem
 * etiquetas (a resposta não pode aparecer escrita na frente do cartão), com
 * o movimento parado numa das pontas (`fase=a` é o começo do intervalo,
 * `fase=b` o fim — ver lib/domain/body-frames.ts).
 *
 * Se a turma tiver senha, passe-a no ambiente (ATLAS_SENHA_TURMA), nunca
 * escrita aqui.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "storage", "flashcards");
const BASE = process.argv[2] ?? "http://localhost:3000";
const SIZE = 1000;

/** nome do arquivo → parâmetros do modo planos. */
export const SHOTS = {
  "plano-mediano": "plano=mediano&vista=perspective",
  "plano-sagital": "plano=sagital&vista=perspective",
  "plano-frontal": "plano=frontal&vista=perspective",
  "plano-transverso": "plano=transverso&vista=perspective",
  "eixo-laterolateral": "eixo=laterolateral&vista=perspective",
  "eixo-anteroposterior": "eixo=anteroposterior&vista=perspective",
  "eixo-longitudinal": "eixo=longitudinal&vista=perspective",
  "ombro-flexao": "movimento=ombro-flexao-extensao&fase=a",
  "ombro-extensao": "movimento=ombro-flexao-extensao&fase=b",
  "ombro-abducao": "movimento=ombro-abducao-aducao&fase=b",
  "ombro-rotacao-lateral": "movimento=ombro-rotacao&fase=a",
  "ombro-rotacao-medial": "movimento=ombro-rotacao&fase=b",
  "cotovelo-flexao": "movimento=cotovelo-flexao-extensao&fase=a",
  "antebraco-pronacao": "movimento=antebraco-pronacao-supinacao&fase=b",
  "quadril-flexao": "movimento=quadril-flexao-extensao&fase=a",
  "quadril-extensao": "movimento=quadril-flexao-extensao&fase=b",
  "quadril-abducao": "movimento=quadril-abducao-aducao&fase=b",
  "joelho-flexao": "movimento=joelho-flexao-extensao&fase=b",
  "tornozelo-flexao-dorsal": "movimento=tornozelo-dorsiflexao-plantar&fase=a",
  "tornozelo-flexao-plantar": "movimento=tornozelo-dorsiflexao-plantar&fase=b",
  "pe-inversao": "movimento=pe-inversao-eversao&fase=a",
  "pe-eversao": "movimento=pe-inversao-eversao&fase=b",
  "cabeca-flexao": "movimento=cabeca-flexao-extensao&fase=b",
  "cabeca-extensao": "movimento=cabeca-flexao-extensao&fase=a",
  "cabeca-flexao-lateral": "movimento=cabeca-flexao-lateral&fase=a",
  "cabeca-rotacao": "movimento=cabeca-rotacao&fase=b",
};

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: SIZE, height: SIZE },
    deviceScaleFactor: 1,
    // Câmera sem animação: a foto sai no enquadramento final.
    reducedMotion: "reduce",
  });
  const senha = process.env.ATLAS_SENHA_TURMA;
  if (senha) {
    await context.request.post(`${BASE}/api/entrar`, { form: { senha, proximo: "/" } });
  }
  const page = await context.newPage();
  const only = process.env.SHOT ? new Set(process.env.SHOT.split(",")) : null;
  for (const [name, query] of Object.entries(SHOTS)) {
    if (only && !only.has(name)) continue;
    await page.goto(`${BASE}/anatomia/atlas?modo=planos&captura=1&${query}`);
    await page.waitForSelector('[data-state="ready"]', { timeout: 180_000 });
    if (query.includes("movimento=")) {
      await page.waitForSelector("[data-motion]", { timeout: 30_000 });
    }
    // O selo do Next em desenvolvimento não entra na foto.
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.waitForTimeout(900);
    const file = path.join(OUT, `anat3d-ref-${name}.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 86 });
    console.log(`  ${path.relative(ROOT, file)}`);
  }
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
