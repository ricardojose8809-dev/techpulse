export default function Loading() {
  return (
    <div role="status" aria-label="Cargando contenido">
      <div className="mx-auto mb-12 h-24 max-w-2xl animate-pulse rounded-xl bg-slate-900" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 animate-pulse rounded-xl border border-slate-800 bg-slate-900"
          />
        ))}
      </div>
    </div>
  );
}