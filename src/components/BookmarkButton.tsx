"use client";

import { useBookmarks } from "@/hooks/useBookmarks";
import type { Article } from "@/types/article";

export default function BookmarkButton({
  article,
  variant = "icon",
}: {
  article: Article;
  variant?: "icon" | "full";
}) {
  const { isBookmarked, toggle } = useBookmarks();
  const saved = isBookmarked(article.id);

  if (variant === "full") {
    return (
      <button
        onClick={() => toggle(article)}
        aria-pressed={saved}
        className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
          saved
            ? "border-cyan-500 bg-cyan-500/10 text-cyan-300"
            : "border-slate-700 text-slate-300 hover:border-cyan-500"
        }`}
      >
        {saved ? "♥ Guardado" : "♡ Guardar"}
      </button>
    );
  }

  return (
    <button
      onClick={() => toggle(article)}
      aria-pressed={saved}
      aria-label={saved ? "Quitar de guardados" : "Guardar artículo"}
      className={`rounded-full p-1.5 text-lg leading-none transition ${
        saved ? "text-cyan-400" : "text-slate-500 hover:text-cyan-400"
      }`}
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}