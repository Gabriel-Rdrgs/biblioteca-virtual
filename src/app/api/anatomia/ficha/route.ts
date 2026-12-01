import { NextResponse } from "next/server";
import { entitySummary } from "@/lib/entity-summary";

/**
 * A ficha resumida de uma estrutura, para o painel lateral das aulas:
 * GET /api/anatomia/ficha?tipo=nervo&id=axilar (ou tipo=musculo).
 */
export function GET(request: Request) {
  const url = new URL(request.url);
  const tipo = url.searchParams.get("tipo");
  const id = url.searchParams.get("id") ?? "";
  if ((tipo !== "nervo" && tipo !== "musculo") || !/^[a-z0-9-]{1,80}$/.test(id)) {
    return NextResponse.json({ erro: "pedido inválido" }, { status: 400 });
  }
  const summary = entitySummary({ kind: tipo, id });
  if (!summary) return NextResponse.json({ erro: "não encontrada" }, { status: 404 });
  return NextResponse.json(summary, {
    headers: { "Cache-Control": "private, max-age=3600" },
  });
}
