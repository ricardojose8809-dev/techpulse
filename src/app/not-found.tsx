import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="mb-2 text-5xl">🛰️</p>
      <h1 className="mb-2 text-2xl font-bold">Página no encontrada</h1>
      <p className="mb-6 text-slate-400">
        Lo que buscas no existe o fue movido.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400"
      >
        Volver al inicio
      </Link>
    </div>
  );
}