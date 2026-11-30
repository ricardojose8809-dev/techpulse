import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: { default: "TechPulse", template: "%s | TechPulse" },
  description: "Lector de artículos tech con datos de Dev.to",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-slate-800 px-4 py-8 text-center text-sm text-slate-500">
          TechPulse · Datos de la API pública de Dev.to
        </footer>
      </body>
    </html>
  );
}