/**
 * Envia as figuras dos resumos de histologia (storage/histologia/figuras/*.webp) ao R2.
 *
 *   node scripts/histologia/enviar-figuras.mjs
 *
 * Lê as variáveis R2_* de .env.local (nunca as imprime). As figuras vão para
 * histologia/figuras/, ao lado dos blocos das lâminas, servidas pela rota
 * /api/histologia/figuras/<arquivo>, atrás da senha da turma. Envia só o que falta ou
 * mudou de tamanho. Usa o cliente S3 que o app já tem.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith("#") && l.includes("="))
    .map((l) => {
      const at = l.indexOf("=");
      return [l.slice(0, at).trim(), l.slice(at + 1).trim().replace(/^["']|["']$/g, "")];
    }),
);
const need = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET"].filter((k) => !env[k]);
if (need.length) {
  console.error(`Faltam variáveis em .env.local: ${need.join(", ")}`);
  process.exit(1);
}
const client = new S3Client({
  region: "auto",
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
});
const TYPES = { ".webp": "image/webp", ".png": "image/png" };

const existing = new Map();
let token;
do {
  const page = await client.send(
    new ListObjectsV2Command({ Bucket: env.R2_BUCKET, Prefix: "histologia/figuras/", ContinuationToken: token }),
  );
  for (const o of page.Contents ?? []) existing.set(o.Key, o.Size);
  token = page.IsTruncated ? page.NextContinuationToken : undefined;
} while (token);

const root = join("storage", "histologia", "figuras");
let sent = 0;
for (const name of readdirSync(root).sort()) {
  const type = TYPES[extname(name).toLowerCase()];
  if (!type) continue;
  const path = join(root, name);
  const key = `histologia/figuras/${name}`;
  if (existing.get(key) === statSync(path).size) continue;
  await client.send(
    new PutObjectCommand({ Bucket: env.R2_BUCKET, Key: key, Body: readFileSync(path), ContentType: type }),
  );
  sent++;
}
console.log(`Figuras enviadas agora: ${sent}`);
