import type { Article, ArticleDetail } from "@/types/article";

const BASE = process.env.DEVTO_API_URL ?? "https://dev.to/api";

// Dev.to devuelve tag_list como array en el listado y como string en el detalle
function normalizeTags(tagList: unknown): string[] {
  if (Array.isArray(tagList)) return tagList.map(String);
  return String(tagList ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalize(raw: any): Article {
  return { ...raw, tags: normalizeTags(raw.tag_list) };
}

export async function getArticles(opts: {
  tag?: string;
  page?: number;
  perPage?: number;
  top?: number;
} = {}): Promise<Article[]> {
  const params = new URLSearchParams({
    page: String(opts.page ?? 1),
    per_page: String(opts.perPage ?? 12),
  });
  if (opts.tag) params.set("tag", opts.tag);
  if (opts.top) params.set("top", String(opts.top));

  const res = await fetch(`${BASE}/articles?${params}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Dev.to API respondió ${res.status}`);
  return (await res.json()).map(normalize);
}

export async function getArticle(id: string): Promise<ArticleDetail | null> {
  const res = await fetch(`${BASE}/articles/${id}`, {
    next: { revalidate: 300 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Dev.to API respondió ${res.status}`);
  return normalize(await res.json()) as ArticleDetail;
}
// Versión liviana del artículo (sin body_html) para guardarlo en localStorage
export function toSummary(a: ArticleDetail): Article {
  return {
    id: a.id,
    title: a.title,
    description: a.description,
    url: a.url,
    cover_image: a.cover_image,
    readable_publish_date: a.readable_publish_date,
    reading_time_minutes: a.reading_time_minutes,
    positive_reactions_count: a.positive_reactions_count,
    comments_count: a.comments_count,
    tags: a.tags,
    user: a.user,
  };
}