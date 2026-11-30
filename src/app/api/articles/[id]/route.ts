import { NextRequest, NextResponse } from "next/server";
import { getArticle } from "@/lib/devto";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const article = await getArticle(id);
    if (!article) {
      return NextResponse.json({ error: "Artículo no encontrado" }, { status: 404 });
    }
    return NextResponse.json(article);
  } catch {
    return NextResponse.json(
      { error: "No se pudo cargar el artículo" },
      { status: 502 }
    );
  }
}