import { NextResponse } from "next/server";
import { MY_ERRORS_LIMIT } from "@/lib/my-errors";
import { buildMistakesDeck } from "@/lib/repository/flashcards";

/**
 * O baralho "Meus erros". As questões erradas moram no aparelho, então a
 * tela manda os ids e o servidor devolve os cartões — o banco inteiro não
 * precisa viajar para o navegador.
 */
export async function POST(request: Request) {
  let ids: string[] = [];
  try {
    const body = (await request.json()) as { ids?: unknown };
    if (Array.isArray(body.ids)) {
      ids = body.ids
        .filter((id): id is string => typeof id === "string" && id.length <= 120)
        .slice(0, MY_ERRORS_LIMIT);
    }
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }
  return NextResponse.json(buildMistakesDeck(ids), {
    headers: { "Cache-Control": "no-store" },
  });
}
