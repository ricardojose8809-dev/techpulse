import type { Metadata } from "next";
import BookmarksList from "@/components/BookmarksList";

export const metadata: Metadata = { title: "Guardados" };

export default function BookmarksPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">Guardados</h1>
      <p className="mb-8 text-slate-400">
        Tus artículos favoritos, almacenados en este navegador.
      </p>
      <BookmarksList />
    </>
  );
}