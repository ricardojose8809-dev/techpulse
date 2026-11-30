"use client";

import { useEffect, useMemo, useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/types/article";

const TAGS = ["", "nextjs", "react", "typescript", "javascript", "ai", "webdev", "devops", "python"];
const PER_PAGE = 12;

type Status = "loading" | "success" | "error";

export default function ArticleExplorer() {
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [status, setStatus] = useState<Status>("loading");

  // Consume nuestro propio Route Handler (/api/articles)
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const params = new URLSearchParams({ page: String(page) });
        if (tag) params.set("tag", tag);

        const res = await fetch(`/api/articles?${params}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Respuesta no válida");

        const data: Article[] = await res.json();
        setArticles((prev) =>
          page === 1
            ? data
            : [...prev, ...data.filter((d) => !prev.some((p) => p.id === d.id))]
        );
        setHasMore(data.length === PER_PAGE);
        setStatus("success");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setStatus("error");
      }
    }

    load();
    return () => controller.abort(); // evita condiciones de carrera al cambiar de tag
  }, [tag, page, attempt]);

  function selectTag(next: string) {
    if (next === tag) return;
    setTag(next);
    setPage(1);
    setArticles([]);
    setHasMore(true);
    setStatus("loading");
  }

  function loadMore() {
    setPage((p) => p + 1);
    setStatus("loading");
  }

  function retry() {
    setStatus("loading");
    setAttempt((a) => a + 1);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [articles, query]);

  const isInitialLoading = status === "loading" && articles.length === 0;

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filtrar resultados por título o descripción…"
        aria-label="Buscar en los artículos cargados"
        className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {TAGS.map((t) => (
          <button
            key={t || "all"}
            onClick={() => selectTag(t)}
            aria-pressed={tag === t}
            className={`rounded-full px-3 py-1 text-sm transition ${
              tag === t
                ? "bg-cyan-500 font-medium text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {t ? `#${t}` : "Todos"}
          </button>
        ))}
      </div>

      {status === "error" && (
        <div className="mb-8 rounded-xl border border-red-900 bg-red-950/40 p-6 text-center">
          <p className="mb-4 text-slate-300">
            No se pudieron cargar los artículos.
          </p>
          <button
            onClick={retry}
            className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400"
          >
            Reintentar
          </button>
        </div>
      )}

      {isInitialLoading && (
        <div
          role="status"
          aria-label="Cargando artículos"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-xl border border-slate-800 bg-slate-900"
            />
          ))}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      {status === "success" && articles.length === 0 && (
        <p className="py-12 text-center text-slate-400">
          No hay artículos para este tag.
        </p>
      )}

      {articles.length > 0 && filtered.length === 0 && (
        <p className="py-12 text-center text-slate-400">
          Sin resultados para “{query}” en los artículos cargados. Prueba otra
          búsqueda o carga más.
        </p>
      )}

      {articles.length > 0 && hasMore && status !== "error" && (
        <div className="mt-10 text-center">
          <button
            onClick={loadMore}
            disabled={status === "loading"}
            className="rounded-lg border border-slate-700 px-6 py-2.5 text-slate-200 transition hover:border-cyan-500 disabled:opacity-50"
          >
            {status === "loading" ? "Cargando…" : "Cargar más"}
          </button>
        </div>
      )}
    </div>
  );
}