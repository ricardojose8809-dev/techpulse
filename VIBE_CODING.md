# Proceso de Vibe Coding: TechPulse

## Herramienta y enfoque

- **Asistente de IA:** Claude (Anthropic), usado en chat como copiloto principal.
- **Dinámica:** yo definía requisitos y alcance, Claude generaba el código por etapas, yo lo ejecutaba localmente, reportaba errores y pedía correcciones. El código generado no se aceptó a ciegas: cada etapa se probó en el navegador y con comandos de terminal antes de hacer commit.
- **Entorno:** Windows + PowerShell, pnpm, Next.js 16, TypeScript, Tailwind CSS.

## Prompts principales (resumidos)

| # | Prompt / solicitud | Resultado |
| --- | --- | --- |
| 1 | Compartí el enunciado y la rúbrica de la actividad y pedí construir la app con pnpm siguiendo todos los requisitos | Plan por etapas y propuesta de arquitectura |
| 2 | Elegí temática tech | Propuesta de **TechPulse** con la API de Dev.to (sin API key), con 5 rutas y Route Handlers |
| 3 | Reporté un error 404 al probar las rutas de la API y pedí revisarlas | Checklist de diagnóstico (ubicación y nombre de archivos, reinicio del servidor) |
| 4 | Pedí adaptar los comandos de terminal a PowerShell | Equivalentes (`Get-ChildItem`, `Move-Item -LiteralPath`, `curl.exe`) |
| 5 | Confirmé que la API ya respondía JSON y pedí continuar | Navbar responsive, layout, home, `loading.tsx` y `error.tsx` |
| 6 | Pedí corregir el espaciado: el encabezado y los artículos se veían pegados al borde | Contenedor `max-w-7xl` con padding responsive (`px-4 sm:px-6 lg:px-8`) |
| 7 | Pedí agrupar más trabajo por paso para avanzar más rápido | Explorador con filtros, detalle, guardados, about y not-found en un solo paso |
| 8 | Reporté un error de parseo en `ArticleCard.tsx` tras agregar el botón de guardado | Versión completa del componente con la estructura JSX corregida |
| 9 | Reporté el conflicto "route and page at /api/articles/[id]" | Mover `page.tsx` a `src/app/articles/[id]/` |
| 10 | Pedí el cierre del proyecto | `.env.example`, README, esta bitácora y guía de despliegue |
| 11 | Reporté el error del build en Vercel (`usePathname() outside of <Suspense>`) pegando el log completo | Diagnóstico: Cache Components activo en la config; propuesta de desactivarlo |
| 12 | Reporté el segundo error (`partialPrefetching requires cacheComponents`) | Eliminar también `partialPrefetching` de `next.config.ts` |
| 13 | Pedí finalizar la tarea y el README | Ajustes finales de documentación y checklist de verificación |

## Iteraciones realizadas

1. **Base de datos y API:** tipos TypeScript, cliente de Dev.to (`lib/devto.ts`) y dos Route Handlers.
2. **Layout y home:** navbar responsive, home como Server Component, estados de carga y error.
3. **Ajuste visual:** corrección de márgenes laterales tras revisar la app en el navegador.
4. **Páginas restantes:** explorador (`/articles`), detalle, guardados, about y 404.
5. **Correcciones:** error de sintaxis JSX y conflicto de rutas.
6. **Cierre:** variables de entorno, documentación y despliegue.

## Decisiones técnicas

- **Route Handlers sobre la API externa:** el cliente consume `/api/articles` en lugar de llamar directo a Dev.to, así la API externa queda encapsulada y se puede cambiar sin tocar los componentes.
- **Server Components para datos, Client Components para interacción:** home y detalle hacen el fetch en el servidor; el explorador, los guardados y el navbar son Client Components porque usan estado, efectos y `localStorage`.
- **`useSyncExternalStore` para los guardados:** evita desajustes de hidratación y mantiene sincronizados todos los botones y las pestañas del navegador.
- **`AbortController` en el `useEffect` del explorador:** evita condiciones de carrera al cambiar de tag rápidamente.
- **`revalidate: 300` en los fetch del servidor:** cachea las respuestas 5 minutos para reducir llamadas a la API.
- **Normalización de tags (`normalizeTags`):** Dev.to devuelve `tag_list` como array en el listado y como string en el detalle; se unifica en una sola función.
- **`<img>` en lugar de `next/image`:** evita configurar dominios remotos, ya que las imágenes provienen de varios hosts de Dev.to. Es un compromiso de simplicidad frente a optimización.
- **Búsqueda por texto en el cliente:** filtra los artículos ya cargados, sin llamadas extra al servidor. Es más simple, aunque no busca en toda la base de Dev.to.
- **`@tailwindcss/typography`:** para renderizar el HTML del cuerpo del artículo con estilos legibles.
- **`dangerouslySetInnerHTML` en el detalle:** el HTML viene de Dev.to, que ya lo sanitiza. En un proyecto productivo convendría agregar un sanitizador adicional.
- **`toSummary`:** guarda solo los datos livianos del artículo en `localStorage`, sin el `body_html`.
- **Variables de entorno:** `DEVTO_API_URL` y `NEXT_PUBLIC_SITE_URL`, documentadas en `.env.example`.

## Desafíos encontrados y cómo se resolvieron

| Desafío | Causa | Solución |
| --- | --- | --- |
| Error 404 al probar `/api/articles` | Un archivo de Route Handler estaba mal nombrado | Renombrarlo a `route.ts`. La IA sugirió revisar ubicación, nombres y reiniciar el servidor; tras corregirlo, la API respondió JSON |
| Comandos incompatibles con mi terminal | Las instrucciones iniciales usaban sintaxis de bash | Pedí a la IA adaptarlos a PowerShell (`-LiteralPath` por los corchetes de `[id]`, ausencia de `&&`) |
| Contenido pegado al borde del navegador | Padding lateral fijo de 16px en todas las pantallas | Padding responsive en un contenedor compartido por navbar, contenido y footer |
| `Expression expected` en `ArticleCard.tsx` | Al pegar el bloque nuevo quedó la estructura JSX desbalanceada | Reemplazar el archivo completo por la versión corregida |
| `Conflicting route and page at /api/articles/[id]` | El `page.tsx` quedó en la carpeta del Route Handler | Moverlo a `src/app/articles/[id]/`; las páginas y las rutas de API no pueden compartir carpeta |
| `.env.example` ignorado por Git | La regla `.env*` del `.gitignore` por defecto | Agregar la excepción `!.env.example` |

## Validación y revisión del código generado

- Cada etapa se probó localmente (`pnpm dev`) antes de cada commit: navegación entre rutas, filtros, guardados con recarga de página, responsive al redimensionar, estado de error forzado cambiando temporalmente la URL de la API, y rutas inexistentes para el 404.
- Se ejecutó `pnpm build` y `pnpm lint` antes del despliegue.
- **[Agrega aquí tus propias observaciones: qué cambiaste a mano, qué probaste, qué aprendiste.]**

## Aprendizajes

- Los errores de la IA suelen ser de contexto (ubicación de archivos, versión del entorno), así que describir el entorno y pegar el error completo acelera la corrección.
- Pedir cambios en bloques grandes ahorra iteraciones, pero se pierde el control fino. Los archivos completos son más seguros que los fragmentos para reemplazar.
- Dirigir la arquitectura (qué es Server y qué es Client, dónde viven las rutas de API) sigue siendo responsabilidad del desarrollador.
