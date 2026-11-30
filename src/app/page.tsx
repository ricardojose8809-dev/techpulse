import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getArticles } from "@/lib/devto";

export default async function HomePage() {
  const articles = await getArticles({ top: 7, perPage: 9 });

  return (
    <>
      <section className="mb-14 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Lo mejor del mundo <span className="text-cyan-400">tech</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Los artículos más populares de la semana en desarrollo web, IA, cloud y más.
        </p>
        <Link
          href="/articles"
          className="mt-6 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-cyan-400"
        >
          Explorar artículos
        </Link>
      </section>

      <h2 className="mb-6 text-2xl font-semibold">Tendencias de la semana</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </>
  );
}