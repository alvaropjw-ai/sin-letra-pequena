# Loop de Mejora Continua (Kaizen) — Sin Letra Pequeña (`comprainteligente.me`)

Este documento define el ciclo operativo semanal o quincenal para evolucionar **Sin Letra Pequeña** de forma disciplinada, manteniendo el sitio rápido, claro, accesible y alineado con las búsquedas reales en Colombia.

---

## Fase A: Medir (Datos reales sin invadir la privacidad)

1. **Google Search Console (`comprainteligente.me`):**
   - Revisar impresiones, clics, CTR y posición promedio de la página principal (`/`), herramientas (`/salir-de-deudas`, `/glosario`) y artículos en `/blog/[slug]`.
   - Identificar consultas reales de usuarios en Colombia (ej. *"convertir EA a MV"*, *"cómo salir de deudas tarjeta crédito"*, *"cuotas sin interés verdad"*) con altas impresiones y bajo CTR o sin artículo dedicado todavía.
   - Confirmar el estado de indexación del mapa del sitio (`https://comprainteligente.me/sitemap.xml`) y revisar que no existan errores de rastreo ni páginas excluidas por error.
2. **Métricas agregadas de producto (`src/utils/analytics.ts`):**
   - Monitorear los eventos clave sin cookies invasivas:
     - `calculate_credit` (uso de la Calculadora de Crédito)
     - `calculate_debt` (uso del Simulador Salir de Deudas)
     - `share_whatsapp` (simulaciones compartidas por WhatsApp)
     - `export_pdf` (reportes impresos o descargados desde Mi Plan)
     - `open_lsc` (activaciones del Intérprete en Lengua de Señas Colombiana)
     - `read_blog_post` (lecturas de guías del blog)

---

## Fase B: Priorizar (Regla de 1 sola mejora por iteración)

Para evitar cambios dispersos y mantener la calidad técnica, en cada ciclo semanal o quincenal se elige **una sola mejora de alto impacto**:

1. **Actualización mensual regulatoria (`src/data/regulatoryRates.ts`):**
   - Al inicio de cada mes, actualizar `usuraConsumoEA`, `lastUpdated` y `resolutionRef` según la certificación vigente de la **Superintendencia Financiera de Colombia (SFC)**, y revisar las tasas referenciales en `src/data/bankRates.ts` (o en la tabla de Supabase).
2. **Contenido en Lengua de Señas Colombiana (`src/data/lscVideos.ts`):**
   - Grabar o vincular progresivamente un nuevo video en LSC (YouTube o MP4 en Supabase Storage) reemplazando `videoUrl: null` por la URL final en `LSC_VIDEOS`.
3. **Expansión editorial basada en búsquedas reales (`src/data/blogPosts.ts`):**
   - Publicar 1 artículo nuevo cuando Search Console muestre demanda clara no cubierta, asegurando su traducción (`es`, `en`, `pt`), portada editorial en Unsplash verificada, `slug` limpio y registro en `public/sitemap.xml`.

---

## Fase C: Construir y Validar (Checklist pre-despliegue)

Antes de generar el paquete final para producción, ejecutar siempre desde la raíz del proyecto:

```bash
npm run lint
npm run build
```

Verificar obligatoriamente:
1. **0 errores y 0 advertencias** en `oxlint` (`npm run lint`) y compilación limpia en TypeScript + Vite (`npm run build`).
2. **Preservación de archivos críticos en `dist/`:**
   - `dist/.htaccess` (reglas de reescritura SPA para rutas limpias `/salir-de-deudas`, `/glosario`, `/blog/...`, `/mi-plan`)
   - `dist/sitemap.xml` (con todas las rutas activas y los artículos publicados)
   - `dist/robots.txt`
   - `dist/ads.txt`
   - Archivo de verificación de propiedad de Google Search Console (`googlee9301aa0622f21f0.html`, manteniéndolo intacto en `public/` o en `public_html` del servidor).

---

## Fase D: Desplegar en Hostinger y Reindexar

1. **Subir el build a Hostinger:**
   - Subir el contenido actualizado de la carpeta `dist/` hacia `public_html/` en el hosting de `comprainteligente.me`.
   - Confirmar que `.htaccess` y `googlee9301aa0622f21f0.html` permanecen presentes en `public_html/`.
2. **Prueba rápida post-despliegue:**
   - Abrir directamente en el navegador rutas como `https://comprainteligente.me/salir-de-deudas` y `https://comprainteligente.me/blog/trampa-pago-minimo-tarjeta-credito` y recargar (`F5`) para confirmar que no hay errores `404`.
   - Verificar funcionamiento de Supabase (`Mi Plan` e inicio de sesión), botón "Compartir por WhatsApp" y exportación a PDF.
3. **Google Search Console:**
   - Si se agregaron nuevos artículos o rutas en `sitemap.xml`, reenviar `https://comprainteligente.me/sitemap.xml` en Search Console y solicitar indexación de las URLs nuevas.
