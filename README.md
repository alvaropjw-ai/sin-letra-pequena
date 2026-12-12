# Sin Letra Pequeña — Compra Inteligente (`comprainteligente.me`)

**Enlace en vivo:** [https://comprainteligente.me](https://comprainteligente.me)

Plataforma web de educación financiera clara para Colombia, diseñada para traducir tasas, costos ocultos y decisiones cotidianas de dinero a cifras reales y accionables, sin tecnicismos confusos ni "letra pequeña".

---

## El problema que resuelve

En Colombia, las ofertas de crédito, compras a cuotas y productos financieros suelen expresarse en tasas Efectivas Anuales (**E.A.**), mientras que el flujo de caja de las personas ocurre mes a mes (**M.V.**). A esto se suman decisiones complejas como priorizar pagos de múltiples deudas, evaluar si conviene importar un producto o comprarlo localmente, o entender el ingreso real entre prestación de servicios (OPS) y nómina.

**Sin Letra Pequeña** centraliza herramientas matemáticas transparentes y pedagógicas:

- **Calculadora de Crédito y Compras a Cuotas:** conversión exponencial real de **E.A. a M.V.** (`(1 + E.A.)^(1/12) - 1`), cálculo de cuota fija bajo sistema francés, intereses totales y comparación con referencias del mercado y tasa de usura.
- **Simulador de Salida de Deudas (Avalancha vs. Bola de Nieve):** proyección mes a mes comparando la estrategia matemática de menor costo (**Avalancha**, mayor tasa primero) frente a la estrategia de impulso psicológico (**Bola de Nieve**, menor saldo primero), calculando meses e intereses ahorrados con abonos extra.
- **Comparador Amazon USA vs. Colombia:** estimación del costo real puesto en Colombia frente al precio local, considerando TRM, envío, aranceles e IVA según umbrales aplicables.
- **Suite complementaria de finanzas personales:** radiografía de gastos, comparador **OPS vs. Nómina**, simulador **Ahorrar vs. Pagar Deuda**, planificador de prestaciones para independientes, **Mi Plan** (escenarios guardados), **Blog educativo** y **Glosario financiero**.

---

## Stack tecnológico

- **Frontend:** React 19, TypeScript, Vite y Tailwind CSS v4.
- **Backend y persistencia:** Supabase (Autenticación y PostgreSQL con Row Level Security — RLS), con respaldo automático en `localStorage` para uso sin registro.
- **Analítica y privacidad:** Google Analytics 4 (`gtag.js` / `G-ZQQZ1CPQBY`) con eventos personalizados (`calculate_credit`, `calculate_debt`, `export_pdf`, `share_whatsapp`, `open_lsc`, `read_blog_post`) y control de preferencias de cookies integrado en la Política de Privacidad.
- **SEO técnico:** metadatos dinámicos por ruta, etiquetas Open Graph y Twitter Cards, `robots.txt`, `sitemap.xml` y rutas limpias.

---

## Características destacadas

- **Arquitectura modular y pura por dominio:** lógica financiera separada de la UI en módulos tipados como [`src/utils/finance.ts`](src/utils/finance.ts), [`src/utils/debtPayoff.ts`](src/utils/debtPayoff.ts), [`src/utils/amazonImportCalc.ts`](src/utils/amazonImportCalc.ts), [`src/utils/colombiaPayroll.ts`](src/utils/colombiaPayroll.ts), [`src/utils/budgetAnalyzer.ts`](src/utils/budgetAnalyzer.ts), [`src/utils/saveVsDebt.ts`](src/utils/saveVsDebt.ts) y [`src/utils/selfBenefits.ts`](src/utils/selfBenefits.ts).
- **Soporte trilingüe (`ES | EN | PT`):** internacionalización completa en español, inglés y portugués (`src/i18n/`).
- **Exportación a PDF:** generación de reportes listos para imprimir o guardar en PDF desde **Mi Plan** con estilos dedicados de impresión.
- **Accesibilidad visual e infraestructura LSC:** widget de accesibilidad (tamaño de texto, alto contraste, fuente amigable para dislexia y espaciado) e infraestructura integrada para interpretación en **Lengua de Señas Colombiana (LSC)** mediante ventana flotante/acoplable (`LscInterpreterWindow`) conectada al glosario y artículos del blog.

---

## Instalación y ejecución local

### Requisitos previos

- Node.js 18 o superior
- npm

### Pasos

1. **Clona el repositorio e instala las dependencias:**

   ```bash
   git clone <url-del-repositorio>
   cd Sin-letra-pequena
   npm install
   ```

2. **Configura las variables de entorno (opcional):**

   La aplicación funciona de inmediato en modo local usando `localStorage`. Si deseas habilitar la sincronización de cuentas y escenarios con Supabase, copia `.env.example` a `.env` y completa tus credenciales públicas de proyecto:

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_clave_publica_anon
   ```

3. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. **Comandos de verificación:**

   ```bash
   npm run lint
   npm run build
   ```
