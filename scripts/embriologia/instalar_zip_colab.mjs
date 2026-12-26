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

const candidates = [
  process.argv[2],
  path.join(os.homedir(), "Downloads", "embriologia_gpu_assets.zip"),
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

const modelsDir = path.join(targetDir, "models");
const glbs = fs.existsSync(modelsDir) ? fs.readdirSync(modelsDir).filter((f) => f.endsWith(".glb")) : [];
console.log(`\nPronto! ${glbs.length} modelos 3D .glb instalados em public/assets/embriologia/models/:`);
for (const f of glbs) console.log(`  - ${f}`);
console.log("\nRecarregue http://localhost:3000/embriologia e clique em 'Modelos GLB (Colab)' no visualizador 3D!");
