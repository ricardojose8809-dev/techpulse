# ⚡ TechPulse

Lector de artículos tech construido con **Next.js 16 (App Router)** y **TypeScript**, con datos de la API pública de [Dev.to](https://developers.forem.com/api). Proyecto desarrollado con el flujo de **Vibe Coding** (ver [VIBE_CODING.md](./VIBE_CODING.md)).

🔗 **Demo en producción:** https://techpulse-five-livid.vercel.app

## Funcionalidades

- Home con las tendencias de la semana (Server Component)
- Explorador de artículos con filtro por tag, búsqueda por texto y paginación (Client Component)
- Detalle de artículo con contenido formateado y metadatos dinámicos
- Guardados persistentes en `localStorage`
- Diseño responsive (móvil y escritorio) con navbar adaptable
- Estados de carga (`loading.tsx`, skeletons) y de error (`error.tsx`, reintento), más página 404

## Stack

- Next.js 16 (App Router) · React · TypeScript
- Tailwind CSS + `@tailwindcss/typography`
- Route Handlers como capa propia sobre la API de Dev.to
- pnpm · Vercel

## Rutas

| Ruta | Descripción | Tipo |
| --- | --- | --- |
| `/` | Tendencias de la semana | Server |
| `/articles` | Listado con filtros y paginación | Server + Client |
| `/articles/[id]` | Detalle del artículo | Server |
| `/bookmarks` | Artículos guardados | Server + Client |
| `/about` | Información del proyecto | Server |
| `/api/articles` | Route Handler: listado (`?tag=&page=`) | API |
| `/api/articles/[id]` | Route Handler: detalle | API |

## Instalación

Requisitos: Node.js 20.9 o superior y [pnpm](https://pnpm.io).

```bash
git clone https://github.com/ricardojose8809-dev/techpulse.git
cd techpulse
pnpm install
cp .env.example .env.local   # en PowerShell: Copy-Item .env.example .env.local
pnpm dev
```

La app queda disponible en http://localhost:3000.

## Variables de entorno

| Variable | Descripción | Valor por defecto |
| --- | --- | --- |
| `DEVTO_API_URL` | URL base de la API de Dev.to (solo servidor) | `https://dev.to/api` |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (metadatos SEO) | `http://localhost:3000` |

No se requieren claves secretas. Los valores se definen en `.env.local` (no versionado); `.env.example` documenta las variables necesarias.

## Scripts

```bash
pnpm dev      # servidor de desarrollo
pnpm build    # build de producción
pnpm start    # servidor de producción
pnpm lint     # ESLint
```

## Estructura

```
src/
├── app/
│   ├── api/articles/          # Route Handlers
│   ├── articles/              # listado y detalle
│   ├── bookmarks/ · about/
│   ├── layout.tsx · page.tsx
│   └── loading.tsx · error.tsx · not-found.tsx
├── components/                # Navbar, ArticleCard, ArticleExplorer, ...
├── hooks/useBookmarks.ts
├── lib/devto.ts               # cliente de la API
└── types/article.ts
```

## Despliegue

Desplegado en Vercel desde la rama `main`. Para replicarlo: importar el repositorio en Vercel y definir `NEXT_PUBLIC_SITE_URL` con la URL de producción.

## Proceso de desarrollo

El registro de prompts, iteraciones, decisiones técnicas y desafíos está en [VIBE_CODING.md](./VIBE_CODING.md).