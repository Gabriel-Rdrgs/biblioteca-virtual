#!/usr/bin/env node
/**
 * Instalador automático do pacote `embriologia_gpu_assets.zip` baixado do Google Colab.
 *
 * Uso:
 *   npm run embriologia:instalar-gpu
 *   (ou passe o caminho do .zip: node scripts/embriologia/instalar_zip_colab.mjs caminho/do.zip)
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const targetDir = path.join(root, "public", "assets", "embriologia");

const dlDir = path.join(os.homedir(), "Downloads");
const dlZips = fs.existsSync(dlDir)
  ? fs
      .readdirSync(dlDir)
      .filter((f) => /^(embriologia_gpu_assets|embriologia_sprites_60fps|embriologia_videos_hd60).*\.zip$/i.test(f))
      .map((f) => path.join(dlDir, f))
      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)
  : [];

const candidates = [
  process.argv[2],
  ...dlZips,
  path.join(os.homedir(), "Desktop", "embriologia_gpu_assets.zip"),
  path.join(root, "embriologia_gpu_assets.zip"),
].filter(Boolean);

const zipPath = candidates.find((p) => fs.existsSync(p));

if (!zipPath) {
  console.error("Nao encontrei 'embriologia_gpu_assets.zip' em Downloads, Desktop ou na pasta do projeto.");
  console.error("1. No Google Colab, clique no icone de pasta (Arquivos) a esquerda.");
  console.error("2. Clique nos 3 pontinhos ao lado de 'embriologia_gpu_assets.zip' -> 'Fazer download'.");
  console.error("3. Depois rode novamente: npm run embriologia:instalar-gpu");
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });
console.log(`Extraindo ${zipPath} para ${targetDir}...`);

execFileSync(
  "powershell.exe",
  [
    "-NoProfile",
    "-Command",
    `Expand-Archive -Path '${zipPath.replace(/'/g, "''")}' -DestinationPath '${targetDir.replace(/'/g, "''")}' -Force`,
  ],
  { stdio: "inherit" },
);

// Também instala sprite sheets 2D do Notebook 04 caso estejam soltos em Downloads!
const spriteFiles = ["sprites_morula_blastocisto.webp", "sprites_meta.json"];
const spritesOut = path.join(targetDir, "sprites");
let installedSprites = 0;
for (const sf of spriteFiles) {
  const src = path.join(dlDir, sf);
  if (fs.existsSync(src)) {
    fs.mkdirSync(spritesOut, { recursive: true });
    fs.copyFileSync(src, path.join(spritesOut, sf));
    installedSprites++;
  }
}

const modelsDir = path.join(targetDir, "models");
const glbs = fs.existsSync(modelsDir) ? fs.readdirSync(modelsDir).filter((f) => f.endsWith(".glb")) : [];
console.log(`\nPronto! ${glbs.length} modelos 3D .glb instalados em public/assets/embriologia/models/:`);
for (const f of glbs) console.log(`  - ${f}`);
if (installedSprites > 0) {
  console.log(`Sprite Sheet 2D instalado (${installedSprites} arquivos) em public/assets/embriologia/sprites/!`);
}
console.log("\nRecarregue http://localhost:3000/embriologia!");
