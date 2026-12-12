<div align="center">

# Sin Letra Pequeña — Compra Inteligente

**Plataforma web de educación financiera clara para Colombia (`comprainteligente.me`)**

Traduce tasas, costos ocultos y decisiones cotidianas de dinero a cifras reales, transparentes y accionables, sin tecnicismos confusos ni letra pequeña.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-comprainteligente.me-D95D39?style=for-the-badge&logo=vercel&logoColor=white)](https://comprainteligente.me)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[Ir al sitio en vivo](https://comprainteligente.me) · [Instalación local](#instalación-y-ejecución-local) · [Arquitectura](#arquitectura-y-estructura-de-carpetas) · [Documentación (`docs/`)](#documentación-interna-en-docs)

</div>

---

## El problema financiero que resuelve

En Colombia, los créditos de consumo, tarjetas y compras a cuotas suelen promocionarse en tasas **Efectivas Anuales (E.A.)**, mientras que el presupuesto de las personas se administra mes a mes (**M.V.**). A esa brecha matemática se suman decisiones cotidianas de alto impacto: elegir qué deuda pagar primero, comparar un salario integral o de nómina frente a un contrato por prestación de servicios (**OPS**), evaluar si conviene ahorrar o abonar a capital, o calcular el costo real de importar desde Estados Unidos frente al comercio local.

**Sin Letra Pequeña** convierte esas decisiones en simuladores transparentes con matemática financiera auditable, lenguaje claro y persistencia de escenarios para tomar decisiones informadas.

---

## Funcionalidades principales

- **Calculadora de Crédito y Compras a Cuotas (`/`):** conversión exponencial real de **E.A. a M.V.** (`(1 + E.A.)^(1/12) - 1`), proyección de cuota fija bajo sistema francés, desglose de intereses totales y comparación frente a tasas referenciales de mercado y el límite de usura vigente en Colombia.
- **Simulador de Salida de Deudas — Avalancha vs. Bola de Nieve (`/salir-de-deudas`):** proyección mes a mes para múltiples obligaciones comparando la ruta de menor costo financiero (**Avalancha**, mayor tasa primero) frente a la estrategia de impulso conductual (**Bola de Nieve**, menor saldo primero), calculando meses e intereses ahorrados con abonos extra.
- **Comparador Amazon USA vs. Colombia (`/amazon-usa-vs-colombia`):** estimación del costo puesto en Colombia con TRM editable, reglas de envío e impuestos por tramos (`< $35 USD`, `$35–$200 USD` y `> $200 USD`) y comparación directa frente a tienda local de contado o financiada a cuotas.
- **Suite de finanzas personales y laborales:**
  - **OPS vs. Nómina (`/ops-vs-nomina`):** cálculo de PILA (IBC 40%, Salud, Pensión y ARL niveles I–V) y prestaciones sociales para comparar ofertas reales y encontrar equivalencia neta.
  - **Radiografía de Gastos (`/radiografia-gastos`):** análisis 50/30/20 por categorías (Esenciales, Deudas y Estilo de Vida / Gastos Hormiga) con detección de excedente o déficit y proyección anual.
  - **Ahorrar vs. Pagar Deuda (`/ahorrar-vs-deuda`):** comparación neta entre rendimientos compuestos (descontando retención referencial) e intereses evitados al abonar deuda.
  - **Autoprestaciones para Independientes (`/autoprestaciones`):** planificación de bolsillos para prima propia, vacaciones pagas y reserva para meses sin contrato.
- **Mi Plan, Blog y Glosario:** guardado de escenarios en la nube (Supabase) o en modo local (`localStorage`), exportación/impresión en **PDF**, compartir resúmenes por WhatsApp, guías educativas conectadas a cada herramienta y glosario financiero trilingüe (`ES | EN | PT`).

---

## Accesibilidad e Inclusión (LSC y W3C)

El diseño e implementación priorizan la legibilidad y el acceso universal bajo criterios **WCAG / W3C**:

- **Intérprete en Lengua de Señas Colombiana (LSC):** ventana flotante y acoplable ([`LscInterpreterWindow.tsx`](src/components/LscInterpreterWindow.tsx)) conectada al catálogo de videos ([`lscVideos.ts`](src/data/lscVideos.ts)) según la vista activa, término del glosario o artículo del blog.
- **Widget de Accesibilidad Visual ([`AccessibilityWidget.tsx`](src/components/AccessibilityWidget.tsx)):** cambio de contraste (`standard`, `high-contrast`, `sepia`), escalado tipográfico (`100%`, `115%`, `130%`) y resaltado de enlaces con persistencia local.
- **Lectura en Voz Alta ([`useSpeechReader.ts`](src/hooks/useSpeechReader.ts)):** síntesis de voz nativa (`window.speechSynthesis`) adaptada al idioma activo (`es`, `en`, `pt`).
- **Paleta editorial de alta legibilidad:** sistema de contraste cálido con jerarquía visual clara, navegación accesible por teclado y soporte completo de impresión a PDF.

---

## Pila tecnológica

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite y Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Iconografía** | Lucide React |
| **Backend y Persistencia** | Supabase (Auth + PostgreSQL con Row Level Security) y respaldo automático en `localStorage` |
| **Calidad y Tooling** | Oxlint (`npm run lint`) y compilación estricta TypeScript (`tsc -b`) |
| **Analítica y SEO** | Google Analytics 4 (`gtag.js`), metadatos dinámicos por ruta, Open Graph, `robots.txt` y `sitemap.xml` |

---

## Arquitectura y Estructura de Carpetas

La lógica matemática y regulatoria vive desacoplada de la capa de presentación mediante módulos puros y tipados en `src/utils/` y catálogos en `src/data/`:

```text
Sin-letra-pequena/
├── docs/                       # Especificación técnica, ciclo Kaizen y documentación de estudio/LSC
├── public/                     # Activos estáticos, robots.txt y sitemap.xml
├── src/
│   ├── components/             # Calculadoras, simuladores, navegación, widget WCAG e intérprete LSC
│   ├── context/                # Proveedores globales de Autenticación (AuthContext) e Idioma/Moneda (LanguageContext)
│   ├── data/                   # Tasas bancarias, topes regulatorios (SFC), blog, glosario y videos LSC
│   ├── hooks/                  # Hooks reutilizables (síntesis de voz useSpeechReader)
│   ├── i18n/                   # Diccionarios tipados ES / EN / PT (es.ts, en.ts, pt.ts, types.ts)
│   ├── lib/                    # Inicialización segura del cliente Supabase
│   ├── services/               # Servicios de datos con fallback local (ratesService)
│   └── utils/                  # Motores financieros puros, enrutamiento y analítica
├── .env.example                # Plantilla de variables de entorno públicas
├── package.json                # Scripts y dependencias del proyecto
└── README.md                   # Documentación principal del repositorio
```

### Detalle de carpetas clave

- **`src/utils/`**: contiene los motores matemáticos independientes de React ([`finance.ts`](src/utils/finance.ts), [`debtPayoff.ts`](src/utils/debtPayoff.ts), [`amazonImportCalc.ts`](src/utils/amazonImportCalc.ts), [`colombiaPayroll.ts`](src/utils/colombiaPayroll.ts), [`budgetAnalyzer.ts`](src/utils/budgetAnalyzer.ts), [`saveVsDebt.ts`](src/utils/saveVsDebt.ts), [`selfBenefits.ts`](src/utils/selfBenefits.ts)), además de [`routing.ts`](src/utils/routing.ts) y [`analytics.ts`](src/utils/analytics.ts).
- **`src/data/`**: centraliza [`bankRates.ts`](src/data/bankRates.ts), [`regulatoryRates.ts`](src/data/regulatoryRates.ts), [`blogPosts.ts`](src/data/blogPosts.ts), [`glossary.ts`](src/data/glossary.ts) y [`lscVideos.ts`](src/data/lscVideos.ts).
- **`src/components/`**: agrupa las vistas y componentes interactivos como [`CreditCalculator.tsx`](src/components/CreditCalculator.tsx), [`DebtPayoffSimulator.tsx`](src/components/DebtPayoffSimulator.tsx), [`AmazonVsLocalCalculator.tsx`](src/components/AmazonVsLocalCalculator.tsx), [`OpsVsPayrollCalculator.tsx`](src/components/OpsVsPayrollCalculator.tsx), [`ExpenseRadiography.tsx`](src/components/ExpenseRadiography.tsx), [`SaveVsDebtSimulator.tsx`](src/components/SaveVsDebtSimulator.tsx), [`SelfBenefitsPlanner.tsx`](src/components/SelfBenefitsPlanner.tsx), [`MyPlanSection.tsx`](src/components/MyPlanSection.tsx), [`AccessibilityWidget.tsx`](src/components/AccessibilityWidget.tsx) y [`LscInterpreterWindow.tsx`](src/components/LscInterpreterWindow.tsx).
- **`src/i18n/`**: sistema de internacionalización fuertemente tipado con soporte completo para español (`es.ts`), inglés (`en.ts`) y portugués (`pt.ts`) definido en [`types.ts`](src/i18n/types.ts).

### Documentación interna en `docs/`

- [Especificación Maestra del Sistema](docs/SPECIFICATION.md) — diseño visual, arquitectura de módulos, rutas limpias y reglas de negocio.
- [Loop de Mejora Continua (Kaizen)](docs/KAIZEN_LOOP.md) — protocolo de medición, priorización mensual regulatoria y validación pre-despliegue.
- [Guía de Estudio de Arquitectura (`.docx`)](docs/Guia_Estudio_Arquitectura_CompraInteligente.docx) — documento de estudio sobre la arquitectura del proyecto.
- [Plan de Trabajo de Interpretación LSC (`.docx`)](docs/Plan_Trabajo_Interpretacion_LSC_CompraInteligente.docx) — hoja de ruta de accesibilidad e interpretación en Lengua de Señas Colombiana.

---

## Instalación y Ejecución Local

### Requisitos previos

- **Node.js** 18 o superior
- **npm**

### Pasos

1. **Clona el repositorio e instala dependencias:**

   ```bash
   git clone https://github.com/alvaropjw-ai/sin-letra-pequena.git
   cd sin-letra-pequena
   npm install
   ```

2. **Configura las variables de entorno (opcional para modo local):**

   La aplicación funciona de inmediato sin backend usando `localStorage`. Para habilitar la sincronización de cuentas y escenarios con Supabase, crea `.env` a partir de [`.env.example`](.env.example):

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

4. **Verificación de calidad y compilación de producción:**

   ```bash
   npm run lint
   npm run build
   ```
