// Baixa as fotos e micrografias do Wikimedia Commons usadas nos resumos.
//   npm run baixar:commons            (todas)
//   npm run baixar:commons -- <id>    (só uma)
//
// A lista está em src/lib/data/figuras/commons.json, que também dá o crédito
// mostrado no app. Para cada figura: (1) lê o wikitexto da página do arquivo
// e confere que o modelo de licença declarado no JSON está lá e que não há
// licença NC ou ND (o app pode virar comercial); (2) baixa o original e o
// reduz para até 1200 px; (3) grava em storage/resumos/<id>.webp, onde a rota
// /api/resumos serve atrás da senha. Depois, `npm run upload:storage resumos`
// manda para o R2. Imprime as dimensões: se mudarem, atualize o JSON.
// O original vem direto de upload.wikimedia.org, no caminho que o Commons
// monta com o MD5 do nome: as miniaturas saem de outro servidor
// (thumb.wikimedia.org) e o redirecionamento de Special:FilePath conta no
// limite de requisições do wiki.
// Rode com NODE_USE_ENV_PROXY=1 quando a rede sai por proxy.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import sharp from "sharp";

const RAIZ = process.cwd();
const MANIFESTO = join(RAIZ, "src", "lib", "data", "figuras", "commons.json");
const DESTINO = join(RAIZ, "storage", "resumos");
const AGENTE = "atlas-estudo/1.0 (material de estudo; baixa poucas imagens)";
const LARGURA = 1200;
const PROIBIDAS = /\{\{\s*(self\|)?[^}]*\b(cc-by-nc|cc-by-nd|cc-by-sa-nc|nc-|noncommercial)/i;

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const comUnderline = (titulo) => encodeURIComponent(titulo.replaceAll(" ", "_"));

async function buscar(url) {
  for (let tentativa = 1; tentativa <= 4; tentativa += 1) {
    const resposta = await fetch(url, { headers: { "User-Agent": AGENTE } });
    if (resposta.ok) return resposta;
    // O Commons limita clientes anônimos (429): espera e tenta de novo.
    if (resposta.status === 429 && tentativa < 4) {
      await esperar(5000 * tentativa);
      continue;
    }
    throw new Error(`${resposta.status} em ${url}`);
  }
  throw new Error(`sem resposta de ${url}`);
}

async function conferirLicenca(figura) {
  const url = `https://commons.wikimedia.org/w/index.php?title=File:${comUnderline(figura.commons)}&action=raw`;
  const texto = await (await buscar(url)).text();
  if (PROIBIDAS.test(texto)) throw new Error(`${figura.id}: licença NC ou ND na página do Commons`);
  if (
    !texto.toLowerCase().includes(`{{${figura.template.toLowerCase()}`) &&
    !texto.toLowerCase().includes(`|${figura.template.toLowerCase()}`)
  ) {
    throw new Error(
      `${figura.id}: o modelo {{${figura.template}}} não está na página; confira a licença`,
    );
  }
}

async function baixar(figura) {
  const nome = figura.commons.replaceAll(" ", "_");
  const md5 = createHash("md5").update(nome).digest("hex");
  const url = `https://upload.wikimedia.org/wikipedia/commons/${md5[0]}/${md5.slice(0, 2)}/${encodeURIComponent(nome)}`;
  const bytes = Buffer.from(await (await buscar(url)).arrayBuffer());
  const imagem = sharp(bytes)
    .resize({ width: LARGURA, withoutEnlargement: true })
    .webp({ quality: 74 });
  const { data, info } = await imagem.toBuffer({ resolveWithObject: true });
  await writeFile(join(DESTINO, `${figura.id}.webp`), data);
  return info;
}

const { figuras } = JSON.parse(await readFile(MANIFESTO, "utf8"));
const pedidas = process.argv.slice(2);
const lista = pedidas.length ? figuras.filter((f) => pedidas.includes(f.id)) : figuras;
await mkdir(DESTINO, { recursive: true });

let falhas = 0;
for (const figura of lista) {
  try {
    await conferirLicenca(figura);
    const info = await baixar(figura);
    const mudou = info.width !== figura.width || info.height !== figura.height;
    console.log(
      `${figura.id}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB` +
        (mudou ? `  <- o JSON diz ${figura.width}x${figura.height}` : ""),
    );
  } catch (erro) {
    falhas += 1;
    console.error(String(erro instanceof Error ? erro.message : erro));
  }
  await esperar(1500);
}
if (falhas) process.exit(1);
