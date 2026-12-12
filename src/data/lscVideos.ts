import type { ActiveView } from '../i18n'

export type LscGlossaryKey =
  | 'tasa-ea'
  | 'tasa-mv'
  | 'interes-compuesto'
  | 'tasa-usura'
  | 'abono-capital'
  | 'abono-vs-reduccion-cuota'
  | 'sistema-frances'
  | 'ea'
  | 'mv'
  | 'avalancha'
  | 'bola-de-nieve'
  | 'cuota-manejo'
  | 'seguro-vida'
  | 'periodo-gracia'
  | 'compra-cartera'
  | 'historial-crediticio'

export type LscBlogSlug =
  | 'trampa-pago-minimo-tarjeta-credito'
  | 'como-entender-tasas-reales-ea-mv-apr'
  | 'metodo-avalancha-vs-bola-de-nieve'
  | 'comprar-a-cuotas-vs-pagar-de-contado'
  | 'psicologia-compra-impulsiva-regla-72-horas'
  | 'mito-cuotas-sin-interes-ganancia-comercio'
  | 'compra-de-cartera-cuando-salva-cuando-trampa'
  | 'costo-invisible-gastos-hormiga-suscripciones'
  | 'creditos-rapidos-apps-gota-a-gota-senales-alerta'
  | 'primer-fondo-emergencia-vs-pagar-deudas'
  | 'tarjeta-credito-como-usarla-a-tu-favor'
  | 'analfabetismo-financiero-7-frases-bancos'
  | 'por-que-vivimos-al-dia-mentalidad-financiera'
  | 'cuanto-vale-una-hora-de-tu-vida-compras-impulsivas'
  | 'regla-50-30-20-vs-presupuesto-base-cero'
  | 'microhabitos-financieros-ahorrar-sin-privarte'
  | 'activos-vs-pasivos-vida-real-colombia'
  | 'pagate-a-ti-mismo-primero-cada-quincena'
  | 'interes-compuesto-explicado-ejemplos-reales'
  | 'deuda-buena-vs-deuda-mala-tarjetas-credito'
  | 'ops-vs-nomina-colombia-cuanto-queda-libre'
  | 'ahorrar-alto-rendimiento-vs-pagar-tarjetas'
  | 'regla-200-usd-amazon-colombia-sin-impuestos-de-mas'

export type LscContentKey = ActiveView | LscGlossaryKey | LscBlogSlug

export interface LscVideoEntry {
  key: LscContentKey
  category: 'section' | 'glossary' | 'blog'
  title: string
  description: string
  /**
   * URL del video en LSC (YouTube, Vimeo o archivo MP4 alojado en Supabase Storage).
   * Déjalo en `null` o `""` mientras el video está en producción.
   */
  videoUrl: string | null
  duration: string
}

export const LSC_VIDEOS: Record<LscContentKey, LscVideoEntry> = {
  calculator: {
    key: 'calculator',
    category: 'section',
    title: 'Calculadora de Crédito en LSC',
    description:
      'Explicación en Lengua de Señas Colombiana sobre cómo ingresar el monto, los meses y comparar tasas E.A. y M.V. reales.',
    videoUrl: null,
    duration: '1:45',
  },
  'debt-payoff': {
    key: 'debt-payoff',
    category: 'section',
    title: 'Simulador Salir de Deudas en LSC',
    description:
      'Guía visual en LSC para registrar tus deudas, agregar un abono extra mensual y elegir entre Avalancha o Bola de Nieve.',
    videoUrl: null,
    duration: '2:10',
  },
  'ops-vs-payroll': {
    key: 'ops-vs-payroll',
    category: 'section',
    title: 'Calculadora OPS vs. Nómina en LSC',
    description:
      'Explicación en Lengua de Señas Colombiana sobre el IBC del 40%, aportes a PILA y prestaciones sociales para comparar ofertas reales en Colombia.',
    videoUrl: null,
    duration: '2:05',
  },
  'expense-radiography': {
    key: 'expense-radiography',
    category: 'section',
    title: 'Radiografía de Gastos en LSC',
    description:
      'Guía en Lengua de Señas Colombiana para clasificar tus gastos en esenciales, deudas y gastos hormiga, y descubrir cuánto dinero libre queda al mes.',
    videoUrl: null,
    duration: '2:00',
  },
  'save-vs-debt': {
    key: 'save-vs-debt',
    category: 'section',
    title: 'Simulador Ahorrar vs. Pagar Deuda en LSC',
    description:
      'Explicación en Lengua de Señas Colombiana de por qué ahorrar al 11% E.A. mientras debes al 25% E.A. te hace perder dinero neto.',
    videoUrl: null,
    duration: '1:55',
  },
  'self-benefits': {
    key: 'self-benefits',
    category: 'section',
    title: 'Planificador de Autoprestaciones en LSC',
    description:
      'Guía en Lengua de Señas Colombiana para separar cada mes tus bolsillos de Prima propia, Vacaciones pagas y Bache de Enero.',
    videoUrl: null,
    duration: '2:00',
  },
  'amazon-vs-local': {
    key: 'amazon-vs-local',
    category: 'section',
    title: 'Calculadora Compra Inteligente (Amazon USA vs. Colombia) en LSC',
    description:
      'Explicación en Lengua de Señas Colombiana sobre envío gratis desde $35 USD, exención de IVA y arancel hasta $200 USD, cálculo CIF sobre $200 USD y comparación contra cuotas en Colombia.',
    videoUrl: null,
    duration: '2:05',
  },
  glossary: {
    key: 'glossary',
    category: 'section',
    title: 'Glosario Financiero en LSC',
    description:
      'Introducción en Lengua de Señas Colombiana a los términos bancarios más comunes traducidos sin letra pequeña.',
    videoUrl: null,
    duration: '1:30',
  },
  blog: {
    key: 'blog',
    category: 'section',
    title: 'Guías y Blog Educativo en LSC',
    description:
      'Resumen en LSC sobre cómo explorar nuestras guías prácticas de tarjetas, tasas reales y hábitos de compra consciente.',
    videoUrl: null,
    duration: '1:25',
  },
  'my-plan': {
    key: 'my-plan',
    category: 'section',
    title: 'Mi Plan Financiero en LSC',
    description:
      'Cómo guardar tus simulaciones, sincronizarlas con tu cuenta y descargar o imprimir tu reporte en PDF.',
    videoUrl: null,
    duration: '1:40',
  },

  // Términos del Glosario Financiero (IDs activos en i18n + claves adicionales)
  'tasa-ea': {
    key: 'tasa-ea',
    category: 'glossary',
    title: 'Tasa Efectiva Anual (E.A.)',
    description:
      'Qué significa la tasa E.A. y por qué sirve para comparar créditos en igualdad de condiciones durante un año completo.',
    videoUrl: null,
    duration: '1:15',
  },
  'tasa-mv': {
    key: 'tasa-mv',
    category: 'glossary',
    title: 'Tasa Mes Vencido (M.V.)',
    description:
      'Cómo se calcula el interés mensual real sin caer en el error de dividir la tasa anual entre 12.',
    videoUrl: null,
    duration: '1:20',
  },
  'interes-compuesto': {
    key: 'interes-compuesto',
    category: 'glossary',
    title: 'Interés Compuesto',
    description:
      'Explicación en LSC del efecto bola de nieve cuando los intereses se suman al saldo mes a mes.',
    videoUrl: null,
    duration: '1:25',
  },
  'tasa-usura': {
    key: 'tasa-usura',
    category: 'glossary',
    title: 'Tasa de Usura en Colombia',
    description:
      'Cuál es el límite máximo legal de interés fijado por la Superfinanciera para proteger tu bolsillo.',
    videoUrl: null,
    duration: '1:10',
  },
  'abono-capital': {
    key: 'abono-capital',
    category: 'glossary',
    title: 'Abono a Capital',
    description:
      'Cómo un pago extra directo a capital reduce intereses futuros y acorta los meses de tu crédito.',
    videoUrl: null,
    duration: '1:20',
  },
  'sistema-frances': {
    key: 'sistema-frances',
    category: 'glossary',
    title: 'Sistema Francés (Cuota Fija)',
    description:
      'Por qué en las primeras cuotas pagas más intereses y en las últimas pagas más capital manteniendo la misma cuota.',
    videoUrl: null,
    duration: '1:30',
  },

  // Claves clave solicitadas para expansión editorial del glosario
  ea: {
    key: 'ea',
    category: 'glossary',
    title: 'Tasa Efectiva Anual (E.A.)',
    description:
      'Definición en LSC de la tasa Efectiva Anual para comparar créditos y tarjetas.',
    videoUrl: null,
    duration: '1:15',
  },
  mv: {
    key: 'mv',
    category: 'glossary',
    title: 'Tasa Mes Vencido (M.V.)',
    description:
      'Conversión real de tasa anual a porcentaje mensual vencido en LSC.',
    videoUrl: null,
    duration: '1:20',
  },
  avalancha: {
    key: 'avalancha',
    category: 'glossary',
    title: 'Método Avalancha',
    description:
      'Estrategia para pagar primero la deuda con mayor tasa E.A. y ahorrar más dinero en intereses.',
    videoUrl: null,
    duration: '1:25',
  },
  'bola-de-nieve': {
    key: 'bola-de-nieve',
    category: 'glossary',
    title: 'Método Bola de Nieve',
    description:
      'Estrategia para liquidar primero la deuda de menor saldo y ganar impulso rápido.',
    videoUrl: null,
    duration: '1:25',
  },
  'cuota-manejo': {
    key: 'cuota-manejo',
    category: 'glossary',
    title: 'Cuota de Manejo',
    description:
      'Cargo fijo mensual que cobran algunas tarjetas y cuentas por administración o uso del plástico.',
    videoUrl: null,
    duration: '1:10',
  },
  'seguro-vida': {
    key: 'seguro-vida',
    category: 'glossary',
    title: 'Seguro de Vida Deudor',
    description:
      'Póliza incluida en créditos para cubrir el saldo ante fallecimiento o incapacidad, y cómo revisar su costo.',
    videoUrl: null,
    duration: '1:20',
  },
  'abono-vs-reduccion-cuota': {
    key: 'abono-vs-reduccion-cuota',
    category: 'glossary',
    title: 'Abono a capital vs. Reducción de cuota',
    description:
      'Diferencia entre acortar el plazo del crédito para ahorrar más intereses o bajar el pago mensual para ganar respiro.',
    videoUrl: null,
    duration: '1:25',
  },
  'periodo-gracia': {
    key: 'periodo-gracia',
    category: 'glossary',
    title: 'Período de Gracia',
    description:
      'Cómo funciona el plazo sin cobro de intereses en tarjetas de crédito o meses iniciales sin abono a capital en préstamos.',
    videoUrl: null,
    duration: '1:15',
  },
  'compra-cartera': {
    key: 'compra-cartera',
    category: 'glossary',
    title: 'Compra de Cartera',
    description:
      'Cuándo conviene trasladar tus deudas a otro banco con menor tasa y qué costos revisar antes de firmar.',
    videoUrl: null,
    duration: '1:30',
  },
  'historial-crediticio': {
    key: 'historial-crediticio',
    category: 'glossary',
    title: 'Historial Crediticio (DataCrédito / Buró)',
    description:
      'Cómo se construye tu puntaje financiero y por qué influye en las tasas que te aprueban los bancos.',
    videoUrl: null,
    duration: '1:25',
  },

  // Guías individuales del Blog (mapeadas por slug para YouTube / Supabase)
  'trampa-pago-minimo-tarjeta-credito': {
    key: 'trampa-pago-minimo-tarjeta-credito',
    category: 'blog',
    title: 'La trampa del pago mínimo en tarjetas de crédito',
    description:
      'Explicación en LSC de por qué pagar solo el mínimo alarga tus deudas por años y cómo salir de ese ciclo.',
    videoUrl: '',
    duration: '4:00',
  },
  'como-entender-tasas-reales-ea-mv-apr': {
    key: 'como-entender-tasas-reales-ea-mv-apr',
    category: 'blog',
    title: 'Cómo entender las tasas reales: E.A. vs. M.V. sin enredos',
    description:
      'Interpretación en LSC para convertir tasas anuales a mensuales reales y comparar créditos sin engaños.',
    videoUrl: '',
    duration: '5:00',
  },
  'metodo-avalancha-vs-bola-de-nieve': {
    key: 'metodo-avalancha-vs-bola-de-nieve',
    category: 'blog',
    title: 'Método Avalancha vs. Bola de Nieve: ¿cuál te conviene más?',
    description:
      'Guía en LSC para decidir si atacar primero la deuda más cara en intereses o la más pequeña en saldo.',
    videoUrl: '',
    duration: '5:00',
  },
  'comprar-a-cuotas-vs-pagar-de-contado': {
    key: 'comprar-a-cuotas-vs-pagar-de-contado',
    category: 'blog',
    title: 'Comprar a cuotas vs. pagar de contado: cuándo vale la pena',
    description:
      'Resumen en LSC para evaluar si diferir una compra te ayuda o te hace pagar mucho más por el mismo producto.',
    videoUrl: '',
    duration: '4:00',
  },
  'psicologia-compra-impulsiva-regla-72-horas': {
    key: 'psicologia-compra-impulsiva-regla-72-horas',
    category: 'blog',
    title: 'Psicología de la compra impulsiva y regla de las 72 horas',
    description:
      'Cómo frenar compras emocionales usando una pausa de 72 horas explicado en Lengua de Señas Colombiana.',
    videoUrl: '',
    duration: '5:00',
  },
  'mito-cuotas-sin-interes-ganancia-comercio': {
    key: 'mito-cuotas-sin-interes-ganancia-comercio',
    category: 'blog',
    title: 'El mito de las "cuotas sin interés": dónde está la ganancia',
    description:
      'Explicación en LSC de los recargos ocultos en precios inflados y seguros cuando te ofrecen cuotas al 0%.',
    videoUrl: '',
    duration: '5:00',
  },
  'compra-de-cartera-cuando-salva-cuando-trampa': {
    key: 'compra-de-cartera-cuando-salva-cuando-trampa',
    category: 'blog',
    title: 'Compra de cartera: cuándo te salva y cuándo es trampa',
    description:
      'Claves en LSC para validar tasa real, seguros y plazo antes de trasladar tus deudas a otro banco.',
    videoUrl: '',
    duration: '5:00',
  },
  'costo-invisible-gastos-hormiga-suscripciones': {
    key: 'costo-invisible-gastos-hormiga-suscripciones',
    category: 'blog',
    title: 'Costo invisible de gastos hormiga y suscripciones fantasma',
    description:
      'Cómo detectar pequeños cobros recurrentes que drenan tu salario explicado en Lengua de Señas Colombiana.',
    videoUrl: '',
    duration: '4:00',
  },
  'creditos-rapidos-apps-gota-a-gota-senales-alerta': {
    key: 'creditos-rapidos-apps-gota-a-gota-senales-alerta',
    category: 'blog',
    title: 'Créditos rápidos y apps "gota a gota": señales de alerta roja',
    description:
      'Cómo identificar préstamos abusivos en aplicaciones digitales y proteger tus datos en LSC.',
    videoUrl: '',
    duration: '5:00',
  },
  'primer-fondo-emergencia-vs-pagar-deudas': {
    key: 'primer-fondo-emergencia-vs-pagar-deudas',
    category: 'blog',
    title: '¿Tu primer fondo de emergencia o pagar deudas primero?',
    description:
      'Guía práctica en LSC para equilibrar un colchón básico de imprevistos mientras reduces tus deudas.',
    videoUrl: '',
    duration: '5:00',
  },
  'tarjeta-credito-como-usarla-a-tu-favor': {
    key: 'tarjeta-credito-como-usarla-a-tu-favor',
    category: 'blog',
    title: 'Tarjeta de crédito: cómo usarla a tu favor sin pagar intereses',
    description:
      'Reglas claras en LSC sobre fecha de corte, 1 cuota y control del cupo para aprovechar beneficios sin deuda.',
    videoUrl: '',
    duration: '4:00',
  },
  'analfabetismo-financiero-7-frases-bancos': {
    key: 'analfabetismo-financiero-7-frases-bancos',
    category: 'blog',
    title: 'Analfabetismo financiero: 7 frases que usan los bancos',
    description:
      'Traducción a lenguaje claro y LSC de las frases comerciales más comunes antes de firmar un crédito.',
    videoUrl: '',
    duration: '6:00',
  },
  'por-que-vivimos-al-dia-mentalidad-financiera': {
    key: 'por-que-vivimos-al-dia-mentalidad-financiera',
    category: 'blog',
    title: 'Por qué el 80 % de las personas vive al día (y cómo frenarlo)',
    description:
      'Explicación en LSC sobre hábitos de consumo, inflación de estilo de vida y el cambio de mentalidad financiera.',
    videoUrl: '',
    duration: '5:00',
  },
  'cuanto-vale-una-hora-de-tu-vida-compras-impulsivas': {
    key: 'cuanto-vale-una-hora-de-tu-vida-compras-impulsivas',
    category: 'blog',
    title: 'Cuánto vale una hora de tu vida antes de comprar por impulso',
    description:
      'Cómo medir el costo real de cualquier compra en horas de tu trabajo explicado en LSC.',
    videoUrl: '',
    duration: '5:00',
  },
  'regla-50-30-20-vs-presupuesto-base-cero': {
    key: 'regla-50-30-20-vs-presupuesto-base-cero',
    category: 'blog',
    title: 'Regla 50/30/20 vs. Presupuesto Base Cero en pesos',
    description:
      'Comparación práctica en LSC para organizar tus ingresos mensuales según tu realidad en Latinoamérica.',
    videoUrl: '',
    duration: '6:00',
  },
  'microhabitos-financieros-ahorrar-sin-privarte': {
    key: 'microhabitos-financieros-ahorrar-sin-privarte',
    category: 'blog',
    title: 'Microhábitos financieros: ahorrar sin sentir que te privas',
    description:
      'Pasos pequeños y sostenibles en LSC para construir ahorro automático mes a mes.',
    videoUrl: '',
    duration: '5:00',
  },
  'activos-vs-pasivos-vida-real-colombia': {
    key: 'activos-vs-pasivos-vida-real-colombia',
    category: 'blog',
    title: 'Activos vs. Pasivos en la vida real: carro, celular o vivienda',
    description:
      'Cómo distinguir qué pone dinero en tu bolsillo y qué genera gastos mensuales explicado en LSC.',
    videoUrl: '',
    duration: '6:00',
  },
  'pagate-a-ti-mismo-primero-cada-quincena': {
    key: 'pagate-a-ti-mismo-primero-cada-quincena',
    category: 'blog',
    title: 'El principio de "Págate a ti mismo primero" cada quincena',
    description:
      'Cómo separar tu ahorro apenas llega el sueldo de forma automática explicado en Lengua de Señas Colombiana.',
    videoUrl: '',
    duration: '5:00',
  },
  'interes-compuesto-explicado-ejemplos-reales': {
    key: 'interes-compuesto-explicado-ejemplos-reales',
    category: 'blog',
    title: 'Interés compuesto explicado con ejemplos reales',
    description:
      'Por qué empezar hoy con montos pequeños multiplica tu ahorro en el tiempo explicado en LSC.',
    videoUrl: '',
    duration: '5:00',
  },
  'deuda-buena-vs-deuda-mala-tarjetas-credito': {
    key: 'deuda-buena-vs-deuda-mala-tarjetas-credito',
    category: 'blog',
    title: 'Deuda buena vs. Deuda mala: cómo salir del círculo de tarjetas',
    description:
      'Criterios claros en LSC para diferenciar apalancamiento productivo de deudas de consumo costosas.',
    videoUrl: '',
    duration: '5:00',
  },
  'ops-vs-nomina-colombia-cuanto-queda-libre': {
    key: 'ops-vs-nomina-colombia-cuanto-queda-libre',
    category: 'blog',
    title: 'OPS vs. Nómina en Colombia: cómo calcular cuánto te queda libre',
    description:
      'Explicación en LSC del IBC 40%, pagos de PILA y valor real de las prestaciones sociales.',
    videoUrl: '',
    duration: '5:00',
  },
  'ahorrar-alto-rendimiento-vs-pagar-tarjetas': {
    key: 'ahorrar-alto-rendimiento-vs-pagar-tarjetas',
    category: 'blog',
    title: '¿Ahorrar en cuenta de alto rendimiento o pagar tarjetas primero?',
    description:
      'Comparación en LSC entre rendimientos netos en CDT/cuentas remuneradas y tasa efectiva de tarjetas.',
    videoUrl: '',
    duration: '4:30',
  },
  'regla-200-usd-amazon-colombia-sin-impuestos-de-mas': {
    key: 'regla-200-usd-amazon-colombia-sin-impuestos-de-mas',
    category: 'blog',
    title: 'Regla de los $200 USD en Amazon Colombia: compra sin pagar de más',
    description:
      'Guía en LSC sobre envío gratis desde $35 USD, exención hasta $200 USD y cálculo CIF aduanero.',
    videoUrl: '',
    duration: '5:00',
  },
}

export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1)
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        return rawUrl
      }
      const id = parsed.searchParams.get('v')
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null
    }
    return null
  } catch {
    return null
  }
}

function isLscKey(key: string): key is LscContentKey {
  return Object.prototype.hasOwnProperty.call(LSC_VIDEOS, key)
}

export function getLscVideoEntry(
  activeView: ActiveView,
  selectedGlossaryTermId: string | null,
  selectedBlogSlug: string | null = null,
): LscVideoEntry {
  if (
    activeView === 'glossary' &&
    selectedGlossaryTermId &&
    isLscKey(selectedGlossaryTermId)
  ) {
    return LSC_VIDEOS[selectedGlossaryTermId]
  }
  if (
    activeView === 'blog' &&
    selectedBlogSlug &&
    isLscKey(selectedBlogSlug)
  ) {
    return LSC_VIDEOS[selectedBlogSlug]
  }
  return LSC_VIDEOS[activeView]
}
