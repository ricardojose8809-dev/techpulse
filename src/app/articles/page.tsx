import type { Metadata } from "next";
import ArticleExplorer from "@/components/ArticleExplorer";

export const metadata: Metadata = { title: "Artículos" };

export default function ArticlesPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">Artículos</h1>
      <p className="mb-8 text-slate-400">
        Explora por tema y filtra los resultados por texto.
      </p>
      <ArticleExplorer />
    </>
  );
}