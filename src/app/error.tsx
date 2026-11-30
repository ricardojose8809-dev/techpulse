"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-red-900 bg-red-950/40 p-8 text-center">
      <p className="mb-2 text-4xl">⚠️</p>
      <h2 className="mb-2 text-xl font-semibold">Algo salió mal</h2>
      <p className="mb-6 text-sm text-slate-400">
        {error.message || "No pudimos cargar el contenido."}
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400"
      >
        Reintentar
      </button>
    </div>
  );
}