import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookmarkButton from "@/components/BookmarkButton";
import { getArticle, toSummary } from "@/lib/devto";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticle(id).catch(() => null);
  if (!article) return { title: "Artículo no encontrado" };
  return { title: article.title, description: article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/articles"
        className="mb-6 inline-block text-sm text-slate-400 hover:text-cyan-400"
      >
        ← Volver a artículos
      </Link>

      {article.cover_image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.cover_image}
          alt={article.title}
          className="mb-8 max-h-96 w-full rounded-xl object-cover"
        />
      )}

      <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
        {article.title}
      </h1>

      <div className="mb-4 flex items-center gap-3 text-sm text-slate-400">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.user.profile_image}
          alt={article.user.name}
          className="h-9 w-9 rounded-full"
        />
        <span>
          {article.user.name} · {article.readable_publish_date} ·{" "}
          {article.reading_time_minutes} min de lectura
        </span>
      </div>

      <ul className="mb-6 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-cyan-300"
          >
            #{tag}
          </li>
        ))}
      </ul>

      <div className="mb-10 flex flex-wrap gap-3">
        <BookmarkButton article={toSummary(article)} variant="full" />
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-500"
        >
          Leer en Dev.to ↗
        </a>
      </div>

      <div
        className="prose prose-invert max-w-none prose-a:text-cyan-400 prose-img:rounded-xl"
        dangerouslySetInnerHTML={{ __html: article.body_html }}
      />
    </article>
  );
}