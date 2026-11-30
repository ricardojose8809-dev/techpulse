import type { Metadata } from "next";

export const metadata: Metadata = { title: "Acerca de" };

const stack = [
  "Next.js 16 (App Router) y TypeScript",
  "Tailwind CSS con @tailwindcss/typography",
  "Route Handlers como capa propia sobre la API de Dev.to",
  "Server Components para datos y Client Components para interacción",
  "Desplegado en Vercel",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-3xl font-bold">Acerca de TechPulse</h1>
      <p className="mb-6 text-slate-300">
        TechPulse es un lector de artículos tech construido con Next.js usando
        un flujo de Vibe Coding: la IA genera el código y yo dirijo, valido y
        corrijo cada iteración. Los datos provienen de la API pública de
        Dev.to.
      </p>

      <h2 className="mb-3 text-xl font-semibold">Stack</h2>
      <ul className="list-disc space-y-2 pl-5 text-slate-300">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}