import { NextRequest, NextResponse } from "next/server";
import { getArticles } from "@/lib/devto";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tag = searchParams.get("tag") ?? undefined;
  const page = Number(searchParams.get("page") ?? 1);

  try {
    const articles = await getArticles({ tag, page });
    return NextResponse.json(articles);
  } catch {
    return NextResponse.json(
      { error: "No se pudieron cargar los artículos" },
      { status: 502 }
    );
  }
}