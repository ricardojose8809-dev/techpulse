import Link from "next/link";
import BookmarkButton from "@/components/BookmarkButton";
import type { Article } from "@/types/article";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:border-cyan-500">
      {article.cover_image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.cover_image}
          alt={article.title}
          loading="lazy"
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-slate-800 text-4xl">
          💻
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <ul className="flex flex-wrap gap-2">
            {article.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-cyan-300"
              >
                #{tag}
              </li>
            ))}
          </ul>
          <BookmarkButton article={article} />
        </div>

        <h2 className="text-lg font-semibold leading-snug">
          <Link href={`/articles/${article.id}`} className="hover:text-cyan-400">
            {article.title}
          </Link>
        </h2>

        <p className="line-clamp-3 text-sm text-slate-400">
          {article.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-slate-500">
          <span>
            {article.user.name} · {article.readable_publish_date}
          </span>
          <span>
            ❤ {article.positive_reactions_count} · {article.reading_time_minutes} min
          </span>
        </div>
      </div>
    </article>
  );
}