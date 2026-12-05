/**
 * Envia os blocos Deep Zoom e a miniatura de lâminas novas ao R2.
 *
 *   node scripts/histologia/enviar-laminas.mjs <lâmina> [...]
 *
 * Lê as variáveis R2_* de .env.local (nunca as imprime). Lista o que já está
 * no bucket sob histologia/<lâmina>/ e envia só o que falta ou mudou de
 * tamanho, 16 de cada vez — são milhares de arquivos pequenos. Usa o mesmo
 * cliente S3 do app (o enviar.py precisa do boto3).
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .replace(/^﻿/, "")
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
const TYPES = { ".jpg": "image/jpeg", ".dzi": "application/xml" };

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

for (const slug of process.argv.slice(2)) {
  const root = join("storage", "histologia");
  const existing = new Map();
  let token;
  do {
    const page = await client.send(
      new ListObjectsV2Command({ Bucket: env.R2_BUCKET, Prefix: `histologia/${slug}/`, ContinuationToken: token }),
    );
    for (const o of page.Contents ?? []) existing.set(o.Key, o.Size);
    token = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (token);

  const files = walk(join(root, slug)).filter((p) => TYPES[extname(p).toLowerCase()]);
  const todo = files.filter((p) => existing.get(`histologia/${relative(root, p).split(sep).join("/")}`) !== statSync(p).size);
  let sent = 0;
  for (let i = 0; i < todo.length; i += 16) {
    await Promise.all(
      todo.slice(i, i + 16).map((p) =>
        client.send(
          new PutObjectCommand({
            Bucket: env.R2_BUCKET,
            Key: `histologia/${relative(root, p).split(sep).join("/")}`,
            Body: readFileSync(p),
            ContentType: TYPES[extname(p).toLowerCase()],
          }),
        ),
      ),
    );
    sent += Math.min(16, todo.length - i);
  }
  console.log(`${slug}: ${files.length} arquivos, ${sent} enviados agora`);
}
