"use client";

import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { useBookmarks } from "@/hooks/useBookmarks";

export default function BookmarksList() {
  const { bookmarks } = useBookmarks();

  if (bookmarks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-700 py-16 text-center">
        <p className="mb-4 text-slate-400">Aún no has guardado artículos.</p>
        <Link
          href="/articles"
          className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400"
        >
          Explorar artículos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {bookmarks.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  );
}