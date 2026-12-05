import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { signedFileUrl, storageMode } from "@/lib/storage";

/**
 * Os blocos das lâminas do microscópio (Deep Zoom), atrás da senha da turma.
 *
 * `/api/histologia/<lâmina>/<lâmina>_files/<nível>/<x>_<y>.jpg` e a
 * miniatura. No R2, redireciona para um endereço assinado (a imagem vem
 * direto do bucket, sem passar pelo servidor); o redirecionamento fica em
 * cache no navegador por quase uma hora, para o mesmo bloco não ser assinado
 * de novo a cada zoom. Um bloco que não existe é fundo de lâmina: o
 * visualizador deixa em branco.
 */
const STORAGE_DIR = resolve(process.cwd(), "storage", "histologia");
const SEGMENT = /^[a-z0-9][a-z0-9_.-]{0,80}$/;
const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".dzi": "application/xml",
  // As figuras dos resumos de histologia (recortes das lâminas): /api/histologia/figuras/<nome>.webp
  ".webp": "image/webp",
};

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ caminho: string[] }> },
) {
  const { caminho } = await context.params;
  if (!caminho.length || caminho.length > 4 || !caminho.every((p) => SEGMENT.test(p))) {
    return new Response("Caminho inválido.", { status: 400 });
  }
  const name = caminho.join("/");
  const contentType = TYPES[extname(name).toLowerCase()];
  if (!contentType) return new Response("Tipo não servido.", { status: 400 });

  if (storageMode() === "r2") {
    const url = await signedFileUrl(name, {
      download: false,
      downloadName: caminho[caminho.length - 1] ?? "bloco.jpg",
      expiresIn: 3600,
      folder: "histologia",
      contentType,
    });
    return NextResponse.redirect(url, {
      status: 302,
      headers: { "Cache-Control": "private, max-age=3300" },
    });
  }

  const path = resolve(STORAGE_DIR, ...caminho);
  if (!path.startsWith(STORAGE_DIR + sep)) return new Response("Caminho inválido.", { status: 400 });
  let size: number;
  try {
    size = (await stat(path)).size;
  } catch {
    return new Response("Não encontrado.", { status: 404 });
  }
  return new Response(Readable.toWeb(createReadStream(path)) as ReadableStream, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(size),
      "Cache-Control": "private, max-age=86400",
    },
  });
}

export const dynamic = "force-dynamic";
