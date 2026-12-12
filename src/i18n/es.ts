import type { TranslationDictionary } from './types'

export const es: TranslationDictionary = {
  meta: {
    language: 'es',
    currencyCode: 'COP',
    currencySymbol: '$',
    numberLocale: 'es-CO',
    annualRateShort: 'E.A.',
    monthlyRateShort: 'M.V.',
    decimalSeparator: ',',
    pageTitle: 'Sin Letra Pequeña | Calculadora de Crédito y Finanzas Claras en Colombia',
    metaDescription:
      'Calcula tasas E.A. a M.V. reales, arma tu plan para salir de deudas y descubre cuánto cuestan tus compras a cuotas en pesos colombianos (COP), sin enredos ni letra pequeña.',
    routes: {
      calculator: {
        title:
          'Sin Letra Pequeña | Calculadora de Crédito y Finanzas Claras en Colombia',
        description:
          'Calcula tasas E.A. a M.V. reales, arma tu plan para salir de deudas y descubre cuánto cuestan tus compras a cuotas en pesos colombianos (COP), sin enredos ni letra pequeña.',
      },
      'debt-payoff': {
        title:
          'Simulador Salir de Deudas (Avalancha vs. Bola de Nieve) | Sin Letra Pequeña',
        description:
          'Organiza tus deudas en pesos colombianos (COP), simula abonos extra a capital y compara el método Avalancha vs. Bola de Nieve para quedar en $ 0.',
      },
      'ops-vs-payroll': {
        title:
          'Calculadora OPS vs. Nómina en Colombia (Salario Real) | Sin Letra Pequeña',
        description:
          'Compara un contrato por Prestación de Servicios (OPS) frente a un salario de Nómina en Colombia: calcula IBC 40%, PILA, prestaciones sociales y equivalencia real.',
      },
      'expense-radiography': {
        title:
          'Radiografía de Gastos: ¿En qué se me va la plata? | Sin Letra Pequeña',
        description:
          'Analiza tu presupuesto mensual en 3 bloques (Esenciales, Deudas y Gastos Hormiga), calcula cuánto dinero libre te queda y proyecta tus fugas anuales.',
      },
      'save-vs-debt': {
        title:
          'Simulador Ahorrar vs. Pagar Deuda (CDT vs. Crédito) | Sin Letra Pequeña',
        description:
          'Compara si te conviene más guardar tu dinero en una cuenta de alto rendimiento o CDT frente a abonarlo a capital de tus deudas activas, descontando retención.',
      },
      'self-benefits': {
        title:
          'Planificador de Autoprestaciones (OPS / Freelance) | Sin Letra Pequeña',
        description:
          'Calcula cuánto debes apartar cada mes en bolsillos para tu Prima propia, Vacaciones pagas y el Bache de Enero sin contrato si eres independiente o OPS en Colombia.',
      },
      'amazon-vs-local': {
        title:
          'Calculadora Amazon USA vs. Tienda Local en Colombia | Sin Letra Pequeña',
        description:
          'Calcula el costo real en pesos colombianos (COP) de traer un producto de Amazon USA con envío gratis desde $35 USD, exención hasta $200 USD o IVA y arancel sobre CIF, vs. comprarlo en Colombia de contado o a cuotas.',
      },
      glossary: {
        title:
          'Glosario Financiero Claro (E.A., M.V., Usura) | Sin Letra Pequeña',
        description:
          'Diccionario bancario en español claro para Colombia: aprende qué es tasa E.A., M.V., interés compuesto, tasa de usura y abono a capital sin tecnicismos.',
      },
      blog: {
        title:
          'Blog y Guías Prácticas de Finanzas en Colombia | Sin Letra Pequeña',
        description:
          'Guías prácticas con ejemplos reales en pesos colombianos sobre tarjetas de crédito, tasas reales, compra de cartera y hábitos de compra consciente.',
      },
      'my-plan': {
        title: 'Mi Plan Financiero Guardado | Sin Letra Pequeña',
        description:
          'Consulta, recarga y exporta en PDF tus escenarios de crédito y planes para salir de deudas guardados en Sin Letra Pequeña.',
      },
    },
  },
  navbar: {
    brand: 'Sin Letra Pequeña',
    ariaMainNav: 'Navegación principal',
    ariaToolsNav: 'Herramientas financieras',
    ariaLanguageSelector: 'Selector de idioma',
    toolsMenuLabel: 'Herramientas',
    toolsMenuAria: 'Abrir menú de herramientas y calculadoras',
    tabs: {
      calculator: 'Calculadora de Crédito',
      debtPayoff: 'Salir de Deudas',
      opsVsPayroll: 'OPS vs. Nómina',
      expenseRadiography: 'Radiografía de Gastos',
      saveVsDebt: 'Ahorrar vs. Pagar Deuda',
      selfBenefits: 'Autoprestaciones (OPS)',
      amazonVsLocal: 'Amazon USA vs. Colombia',
      glossary: 'Glosario',
      blog: 'Blog',
      myPlan: 'Mi Plan',
    },
    toolsDescriptions: {
      calculator: 'Cuota mensual, tasa E.A./M.V. y abonos a capital.',
      debtPayoff: 'Plan mes a mes con Avalancha o Bola de Nieve.',
      opsVsPayroll: 'Salario real en Colombia: PILA, prestaciones y equivalencia.',
      expenseRadiography: '¿En qué se te va la plata? Dinero libre y fugas anuales.',
      saveVsDebt: '¿Guardar en CDT/Nu o abonar a tu deuda? Descubre cuánto pierdes o ganas.',
      selfBenefits: 'Bolsillos de Prima, Vacaciones y Bache de Enero para OPS.',
      amazonVsLocal: 'Importación vs. tienda local en COP, exención $200 USD y cuotas.',
    },
    newBadge: 'Nuevo',
    loginButton: 'Entrar',
    signOutButton: 'Salir',
    userMenuAria: 'Cuenta de usuario',
    loginTooltip: 'Iniciar sesión o crear cuenta',
  },
  hero: {
    domain: 'comprainteligente.me',
    currencyPill: 'Pesos colombianos ($ COP)',
    title: 'Sin Letra Pequeña — Finanzas y compras sin enredos',
    subtitle:
      'Calcula cuánto cuesta de verdad pedir plata prestada, salir rápido de deudas o comprar a cuotas en Colombia, en español claro.',
  },
  footer: {
    educationalNoteTitle: 'Nota educativa:',
    educationalNoteBody:
      'Esta herramienta usa la fórmula estándar de cuota fija mensual (sistema francés) con conversión real de tasa Efectiva Anual (E.A.) a Mes Vencido (M.V.). Antes de firmar un crédito o diferir una compra, revisa si tu banco cobra seguros de vida, cuota de manejo o estudios de crédito adicionales.',
    brandRegion: 'Sin Letra Pequeña · Colombia',
    legalNavAria: 'Enlaces legales y de transparencia',
    links: {
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
      affiliates: 'Transparencia y Afiliados',
      about: 'Sobre Nosotros y Contacto',
    },
  },
  transparency: {
    badge: 'Transparencia editorial',
    title: 'Por qué existe Sin Letra Pequeña',
    subtitle:
      'Nacimos en Colombia con una idea sencilla: que cualquier persona pueda entender cuánto le cuesta pedir plata prestada o comprar a cuotas antes de firmar, en español claro y sin enredos bancarios.',
    pillars: [
      {
        title: 'Educación financiera gratuita',
        description:
          'Todas nuestras calculadoras, el simulador para salir de deudas, el glosario y las guías son de acceso libre, sin muros de pago ni registros obligatorios para hacer tus cuentas.',
      },
      {
        title: 'Sin venta de créditos ni letra pequeña',
        description:
          'No somos un banco ni una financiera, no otorgamos préstamos y no vendemos tus datos a terceros ni a centrales de riesgo. Tus simulaciones son privadas y solo para ti.',
      },
      {
        title: 'Listos para recomendaciones verificadas',
        description:
          'Si en el futuro incluimos enlaces a productos de entidades vigiladas o aliados verificados, lo indicaremos de frente. Nunca alteraremos el cálculo real ni esconderemos costos por comisión.',
      },
    ],
    promiseNote:
      'Compromiso Sin Letra Pequeña: tasas comparadas con la misma regla (E.A. a M.V. real) y cuentas claras en pesos colombianos.',
  },
  calculator: {
    badge: 'Simulador de crédito en COP',
    title: '¿Cuánto terminas pagando realmente?',
    subtitle:
      'Calcula tu cuota fija real convirtiendo la tasa Efectiva Anual a Mes Vencido, sin letra pequeña.',
    amountLabel: 'Monto que vas a pedir o financiar',
    amountPlaceholder: '0',
    defaultAmount: '',
    defaultEa: '28',
    monthsLabel: 'Número de cuotas (1 a 60 meses)',
    monthsAriaLabel: 'Número de cuotas en meses',
    monthSingular: 'mes',
    monthPlural: 'meses',
    installmentPlural: 'cuotas',
    monthPresets: [6, 12, 24, 36, 48, 60, 120, 180],
    eaLabel: 'Tasa de interés (E.A. %)',
    eaPlaceholder: '28',
    monthlyRateLabel: 'Tasa mensual (% M.V.)',
    equivMonthlyPrefix: 'Equivale a',
    equivMonthlySuffix: '% M.V. real',
    equivAnnualPrefix: 'Equivale a',
    ratePresets: [
      { label: 'Tarjeta de Crédito ~28% E.A.', rate: 28 },
      { label: 'Libre Inversión ~19% E.A.', rate: 19 },
      { label: 'Vehículo / Libranza ~15% E.A.', rate: 15 },
      { label: 'Crédito Vivienda ~11.5% E.A.', rate: 11.5 },
      { label: 'Sin interés 0% E.A.', rate: 0 },
    ],
    currencySelectAria: 'Seleccionar moneda',
    entitySelectLabel: 'Entidad financiera de referencia',
    entitySelectPlaceholder: 'Elegir entidad / banco de referencia ▾',
    customRateOption: 'Tasa personalizada (manual)',
    rateStepDownAria: 'Disminuir tasa en 0.5%',
    rateStepUpAria: 'Aumentar tasa en 0.5%',
    rateModeAnnual: 'Anual (E.A.)',
    rateModeMonthly: 'Mensual (M.V.)',
    rateModeToggleAria: 'Cambiar entre tasa anual y mensual',
    monthlyPaymentTitle: 'Cuota mensual estimada',
    monthlyPaymentNotePrefix: 'Valor fijo aproximado durante',
    monthlyPaymentNoteSuffix: '(sin incluir seguros ni cuota de manejo).',
    totalPaidTitle: 'Total que terminas pagando',
    originalPrincipalLabel: 'Capital original:',
    interestTitle: 'Dinero extra que se lleva el banco (Intereses)',
    interestExtraSuffix: 'adicional sobre lo que pediste.',
    noInterestLabel: 'Sin intereses extra sobre tu compra.',
    proportionTitle: 'Proporción de tu pago total',
    capitalWord: 'capital',
    interestWord: 'intereses',
    proportionAriaLabel: (capitalPct, interestPct) =>
      `Capital ${capitalPct} por ciento, intereses ${interestPct} por ciento`,
    borrowedLegendPrefix: 'Lo que prestaste',
    interestLegendPrefix: 'Puros intereses',
    extraTrickTitle: 'Truco anti-bancos: Simula un abono extra a capital',
    extraTrickSubtitle:
      'Mira cuántos meses e intereses te ahorras abonando un extra cada mes directo a tu deuda.',
    extraMonthlyLabel: '¿Cuánto extra abonarías al mes?',
    extraPlaceholder: '100.000',
    clearExtraLabel: 'Limpiar ($ 0)',
    perMonthSuffix: 'COP / mes',
    shortcutsLabel: 'Atajos de abono mensual',
    extraPresets: [50000, 100000, 200000],
    extraResultFinishIn: 'Terminas de pagar en',
    extraResultYouSave: 'te ahorras',
    extraResultInInterest: 'en intereses.',
    extraResultTotalMonthlyPrefix: 'Tu pago mensual total sería de',
    extraResultBaseLabel: 'cuota base',
    extraResultExtraLabel: 'abono',
    highRateAlertTitle: 'Alerta de tasa alta en Colombia (cerca del tope de usura):',
    highRateAlertBody: (formattedRate) =>
      `Estás simulando con ${formattedRate}, un costo típico de tarjeta de crédito cercano al límite de usura en Colombia. Evalúa abonar extra a capital o buscar compra de cartera / libranza.`,
    usuraWithinLimit: (formattedLimit) =>
      `Dentro del límite legal en Colombia (Tasa de Usura ref.: ${formattedLimit}% E.A.)`,
    usuraExceeded: (formattedLimit) =>
      `Supera la Tasa de Usura vigente de referencia en Colombia (${formattedLimit}% E.A.)`,
    usuraMeta: (lastUpdated, sourceName) =>
      `${lastUpdated} · ${sourceName}`,
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria: 'Compartir resumen de esta simulación por WhatsApp',
  },
  debtPayoff: {
    badge: 'Planificador anti-deudas en COP',
    title: 'Salir de Deudas Rápido',
    subtitle:
      'Organiza tus deudas reales, elige tu estrategia y mira en qué mes quedas en $ 0.',
    restoreExamples: 'Restaurar ejemplos',
    debtsHeading: (count) => `1. Tus deudas actuales (${count})`,
    debtsSubheading:
      'Agrega tus deudas reales en pesos colombianos para armar tu plan paso a paso.',
    addDebt: 'Agregar otra deuda',
    emptyTitle: 'Empieza con calma: aún no tienes deudas registradas',
    emptySubtitle:
      'Agrega tu primera tarjeta, préstamo o crédito para ver en qué mes quedas en $ 0 y cuánto puedes ahorrar.',
    emptyAddDebt: 'Agregar deuda',
    emptyLoadExamples: 'Agregar deuda',
    debtNameLabel: (index) => `Deuda #${index + 1} (Nombre)`,
    debtNamePlaceholder: 'Ej. Tarjeta de Crédito',
    balanceLabel: 'Saldo actual ($ COP)',
    balancePlaceholder: '2.800.000',
    rateLabel: 'Tasa (% E.A.)',
    ratePlaceholder: '28',
    entityLabel: 'Entidad de referencia (opcional)',
    entitySelectPlaceholder: 'Elegir entidad / banco de referencia ▾',
    rateStepDownAria: 'Disminuir tasa en 0.5%',
    rateStepUpAria: 'Aumentar tasa en 0.5%',
    minPaymentLabel: 'Cuota mínima / mes',
    minPaymentPlaceholder: '160.000',
    termMonthsLabel: 'Plazo pactado (meses, opcional)',
    termMonthsPlaceholder: 'Ej. 48 o 60',
    termMonthsPresets: [12, 24, 36, 48, 60],
    termAutoCalcHint: 'Calcula la cuota fija automáticamente; puedes editarla si tu extracto dice otra.',
    removeDebtAria: (name) => `Eliminar ${name}`,
    removeDebtTitle: 'Eliminar deuda',
    minBelowInterestWarning: (formattedInterest) =>
      `Ojo: esta cuota mínima no alcanza a cubrir el interés mensual aproximado (${formattedInterest}). Sin abono extra, la deuda crecería cada mes.`,
    highRateAlertTitle: 'Alerta de tasa alta (Colombia):',
    highRateAlertBody: (debtName, formattedRate) =>
      `${debtName} tiene una tasa de ${formattedRate}, típica de tarjeta de crédito cercana al tope de usura. Prioriza atacarla primero o evalúa una compra de cartera.`,
    strategyHeading: '2. Elige tu estrategia de ataque',
    strategyInstantHint: 'Cambia al instante',
    avalancheTitle: 'Método Avalancha',
    avalancheBadge: 'Ahorra más dinero',
    avalancheDescPrefix: 'Ataca primero la deuda con la ',
    avalancheDescHighlight: 'tasa E.A. más alta',
    avalancheDescSuffix:
      '. Es la forma matemática más barata de salir de deudas.',
    snowballTitle: 'Método Bola de Nieve',
    snowballBadge: 'Victorias rápidas',
    snowballDescPrefix: 'Ataca primero la deuda con el ',
    snowballDescHighlight: 'saldo más bajo',
    snowballDescSuffix:
      '. Eliminas recibos rápido y mantienes la motivación al máximo.',
    extraMonthlyHeading:
      'Abono extra a capital después de pagar tu cuota del mes ($ COP)',
    extraPrincipalBadge: 'Ahorra meses e intereses',
    extraPrincipalNote:
      'Primero pagas tu cuota mínima del mes en la fecha acordada; todo abono extra va directo a reducir el capital y te ahorra meses e intereses aunque el crédito original sea a 4 o 5 años.',
    extraMonthlyPlaceholder: '100.000',
    clearExtraLabel: 'Limpiar ($ 0)',
    defaultExtraMonthly: '150000',
    extraPresets: [50000, 100000, 200000, 500000],
    oneTimeExtraHeading: 'Abono único / puntual a capital en el mes 1 (opcional)',
    oneTimeExtraHint: '¿Recibes prima, bono o ahorro una sola vez? Se descuenta directo al capital desde el primer mes.',
    oneTimeExtraPlaceholder: '0',
    oneTimePresets: [200000, 500000, 1000000],
    directComparisonBanner: (
      baselineMonths,
      newMonths,
      monthsSaved,
      formattedSaved,
    ) =>
      `De ${baselineMonths} meses obligatorios bajas a ${newMonths} meses (${monthsSaved} ${monthsSaved === 1 ? 'mes' : 'meses'} menos) y te ahorras ${formattedSaved} en intereses.`,
    fromBaselinePrefix: 'Bajas de',
    toNewMonthsConnector: 'a',
    defaultDebts: [
      {
        id: 'debt-tarjeta',
        name: 'Tarjeta de Crédito',
        balance: '2800000',
        ea: '28',
        minPayment: '160000',
      },
      {
        id: 'debt-libre-inversion',
        name: 'Préstamo Libre Inversión',
        balance: '6500000',
        ea: '19',
        minPayment: '240000',
      },
      {
        id: 'debt-celular',
        name: 'Celular a cuotas',
        balance: '1200000',
        ea: '25',
        minPayment: '120000',
      },
    ],
    newDebtDefaultName: (nextIndex) => `Deuda ${nextIndex}`,
    newDebtDefaultBalance: '1000000',
    newDebtDefaultEa: '22',
    newDebtDefaultMin: '100000',
    maxMonthsReachedTitle: 'Tope de seguridad alcanzado (360 meses):',
    maxMonthsReachedBody:
      'con las cuotas actuales, el pago mensual no logra liquidar todas las deudas en 30 años. Aumenta el aporte extra mensual o las cuotas mínimas para salir de deudas.',
    rescuedTitle: '¡Tu plan te rescata a tiempo!',
    rescuedBodyPrefix:
      'Pagando solo las cuotas mínimas sin bola de nieve ni abonos extra, al menos una deuda superaría el tope de 360 meses. Con tu plan actual quedas libre en',
    rescuedBodySuffix: '',
    debtFreeInTitle: 'Libre de deudas en',
    monthsCapLabel: '360+ meses',
    monthsCapHint:
      'Aumenta tu aporte mensual para liquidar todas las deudas.',
    equivalentToPrefix: 'Equivale a',
    lessThanMinOnly: 'menos que pagar solo mínimos.',
    interestSavedTitle: 'Dinero ahorrado en intereses',
    vsMinOnlyPrefix: 'Frente a pagar solo mínimos (',
    vsMinOnlySuffix: 'en intereses sin plan).',
    totalPlanInterestTitle: 'Intereses totales del plan',
    totalDebtLabel: 'Deuda total:',
    monthlyPlanLabel: 'Pago mensual del plan:',
    mathAdvantageTitle: 'Ventaja matemática:',
    transparentFactTitle: 'Dato transparente:',
    avalancheName: 'Método Avalancha',
    snowballName: 'Método Bola de Nieve',
    advantageText: (activeName, formattedDiff, altName) =>
      `con el ${activeName} pagas ${formattedDiff} menos en intereses que usando el ${altName}.`,
    tradeoffText: (altName, formattedDiff) =>
      `con tus deudas actuales, el ${altName} te ahorraría ${formattedDiff} adicionales en intereses, pero la Bola de Nieve te da victorias psicológicas más rápidas.`,
    planTitle: 'Tu plan paso a paso: qué deuda atacar primero este mes',
    planSubtitle:
      'Paga el mínimo en todas y concentra cada peso extra (más las cuotas que vayas liberando) siguiendo este orden exacto.',
    avalancheOrderPill: 'Orden Avalancha (mayor % E.A.)',
    snowballOrderPill: 'Orden Bola de Nieve (menor saldo)',
    attackFirstBadge: 'Ataca primero este mes',
    nextTargetBadge: (rank) => `Siguiente objetivo #${rank}`,
    balanceInlineLabel: 'Saldo:',
    rateInlineLabel: 'Tasa:',
    recommendedThisMonth: 'Pago recomendado este mes',
    minMeanwhile: 'Cuota mínima mientras tanto',
    reachesZeroLabel: 'Queda en $ 0',
    monthPrefix: 'Mes',
    moreThanMaxMonths: 'Más de 360 meses',
    chronologicalOrderTitle:
      'Orden cronológico exacto en que se liquidan tus deudas',
    overMaxShort: '> 360m',
    planTabAttack: 'Plan de ataque paso a paso',
    planTabSchedule: 'Tabla mes a mes (Cuotas hasta $ 0)',
    scheduleTitle: 'Cronograma cuota por cuota hasta quedar en $ 0',
    scheduleSubtitle:
      'Revisa mes a mes cuánto pagas en total, qué parte se va a intereses, cuánto baja tu capital y en qué fecha exacta terminas.',
    scheduleInstallmentsPill: (count) =>
      `${count} ${count === 1 ? 'cuota' : 'cuotas'}`,
    scheduleColMonth: 'Cuota',
    scheduleColDate: 'Fecha est.',
    scheduleColPaid: 'Pago total',
    scheduleColInterest: 'A intereses',
    scheduleColPrincipal: 'Abono a capital',
    scheduleColBalance: 'Saldo restante',
    schedulePaidOffPrefix: 'Liquidas:',
    scheduleZeroBadge: '¡Deuda liquidada en $ 0!',
    scheduleSavedInstallmentsNote: (saved) =>
      `Te ahorraste ${saved} ${saved === 1 ? 'cuota' : 'cuotas'} frente al plazo original`,
    yearSingular: 'año',
    yearPlural: 'años',
    andConnector: 'y',
    monthSingular: 'mes',
    monthPlural: 'meses',
    quickGuide: {
      title: '¿Cómo usar este simulador? Guía en 3 pasos',
      showLabel: 'Ver guía rápida',
      hideLabel: 'Ocultar guía rápida',
      step1Title: 'Paso 1',
      step1Body:
        'Escribe tus deudas actuales y la cuota mínima que pagas al mes en cada una.',
      step2Title: 'Paso 2',
      step2Body:
        'Indica cuánto dinero extra puedes aportar al mes (todo ese extra se concentrará en una sola deuda a la vez).',
      step3Title: 'Paso 3',
      step3Intro: 'Elige cómo atacarlas:',
      avalancheLabel: 'Avalancha:',
      avalancheDesc:
        'paga primero la tasa más alta para ahorrar más dinero.',
      snowballLabel: 'Bola de Nieve:',
      snowballDesc:
        'paga primero la deuda más pequeña para eliminar recibos rápido y ganar impulso.',
    },
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria:
      'Compartir resumen de mi plan para salir de deudas por WhatsApp',
  },
  glossary: {
    badge: 'Diccionario bancario sin enredos',
    title: 'Glosario financiero para dummies',
    subtitle:
      'Toca cada término para ver su traducción sin letra pequeña y un ejemplo en pesos.',
    heroImageAlt:
      'Cuaderno abierto, pluma y gafas de lectura sobre un escritorio luminoso para estudiar finanzas sin enredos',
    exampleLabel: 'Ejemplo en pesos colombianos',
    viewInLscButton: 'Ver seña en LSC',
    viewInLscAria: (term) =>
      `Ver explicación de ${term} en Lengua de Señas Colombiana`,
    terms: [
      {
        id: 'tasa-ea',
        category: 'annual-rate',
        categoryLabel: 'Tasa anual',
        term: 'Tasa Efectiva Anual (E.A.)',
        plainTranslation:
          'Es el costo real completo de un crédito durante todo un año, ya con el efecto de los intereses acumulándose mes a mes.\nTe sirve como regla pareja para comparar cualquier préstamo o tarjeta sin que te confundan con tasas mensuales.',
        example:
          'Si pides $ 1.000.000 al 28% E.A. y lo pagas todo en una sola cuota al cumplir el año, terminas devolviendo $ 1.280.000: tu millón más $ 280.000 de intereses.',
      },
      {
        id: 'tasa-mv',
        category: 'monthly-rate',
        categoryLabel: 'Cobro mensual',
        term: 'Tasa Mes Vencido (M.V.)',
        plainTranslation:
          'Es el porcentaje exacto que te cobran cada mes sobre el saldo que aún debes, calculado al cierre de ese mes.\nOjo: no se saca dividiendo la tasa E.A. entre 12; la fórmula real siempre da un porcentaje mensual un poco menor.',
        example:
          'Una tarjeta al 28% E.A. equivale a 2,08% M.V. (no a 2,33%). Si debes $ 2.000.000 en el mes, el banco te cobra $ 41.569 de intereses ese periodo.',
      },
      {
        id: 'interes-compuesto',
        category: 'compound-interest',
        categoryLabel: 'Efecto bola de nieve',
        term: 'Interés Compuesto',
        plainTranslation:
          'Es el efecto bola de nieve: los intereses que se generan en un periodo se suman al monto base y producen nuevos intereses después.\nCuando ahorras en un CDT multiplica tu plata; cuando te atrasas en una deuda hace que crezca mucho más rápido.',
        example:
          'Si metes $ 1.000.000 a un CDT que paga 1% mensual, el primer mes ganas $ 10.000 (quedas con $ 1.010.000). El segundo mes ganas $ 10.100, porque el 1% se calcula sobre el nuevo total.',
      },
      {
        id: 'tasa-usura',
        category: 'rate-cap',
        categoryLabel: 'Tope legal',
        term: 'Tasa de Usura',
        plainTranslation:
          'Es el techo máximo legal que cualquier banco o financiera en Colombia puede cobrarte por un crédito, publicado por la Superfinanciera.\nCobrar por encima de ese límite es ilegal: si ves una tasa mayor en un préstamo comercial, te están cobrando de más.',
        example:
          'Si la usura del mes está en 28% E.A., nadie puede prestarte $ 5.000.000 al 35% E.A. Al tope legal del 28% E.A., el interés máximo de un mes completo sería $ 103.924.',
      },
      {
        id: 'abono-capital',
        category: 'principal-prepayment',
        categoryLabel: 'Ahorro inteligente',
        term: 'Abono a Capital',
        plainTranslation:
          'Es un pago extra que va directo a reducir la plata que realmente pediste prestada, sin irse a intereses futuros ni seguros.\nAl bajar el saldo base de inmediato, pagas menos intereses en todas las cuotas que siguen o terminas el crédito antes.',
        example:
          'Si debes $ 3.000.000 a 24 meses al 24% E.A. y abonas $ 500.000 a capital manteniendo tu cuota de $ 155.198, terminas casi 5 meses antes y te ahorras $ 242.925 en intereses.',
      },
      {
        id: 'sistema-frances',
        category: 'fixed-amortization',
        categoryLabel: 'Cuota fija',
        term: 'Sistema Francés (Cuota Fija)',
        plainTranslation:
          'Es el método que usan casi todos los bancos en Colombia para créditos de consumo: pagas la misma cuota todos los meses, pero por dentro cambia la proporción.\nEn las primeras cuotas casi todo se va a intereses y muy poco a capital; en las últimas ocurre al revés.',
        example:
          'En un crédito de $ 2.500.000 a 12 meses al 28% E.A., tu cuota fija es $ 237.419. En el mes 1 pagas $ 51.962 de intereses y $ 185.457 a capital; en el mes 12 pagas solo $ 4.834 de intereses.',
      },
      {
        id: 'abono-vs-reduccion-cuota',
        category: 'principal-prepayment',
        categoryLabel: 'Estrategia de abono',
        term: 'Abono a capital vs. Reducción de cuota',
        plainTranslation:
          'Cuando haces un abono extra al crédito puedes pedir dos cosas distintas: reducir el plazo (sigues pagando la misma cuota pero terminas meses antes y ahorras mucho más en intereses) o reducir el valor de la cuota (mantienes los mismos meses, pero tu pago mensual baja para darte respiro).\nSi tu bolsillo aguanta la cuota actual, pedir reducción de plazo es casi siempre el mejor negocio.',
        example:
          'Si debes $ 4.000.000 a 24 meses al 24% E.A. y abonas $ 600.000: con reducción de plazo terminas casi 5 meses antes y ahorras unos $ 345.000 en intereses; con reducción de cuota bajas tu pago mensual de $ 206.931 a $ 175.891.',
      },
      {
        id: 'cuota-manejo',
        category: 'card-fees',
        categoryLabel: 'Cobro fijo',
        term: 'Cuota de manejo',
        plainTranslation:
          'Es un cobro fijo mensual (o trimestral) que algunas tarjetas de crédito y cuentas de ahorros cobran solo por tener el plástico o el producto activo, así no lo uses en todo el mes.\nAntes de aceptar una tarjeta "con beneficios", pregunta si la cuota de manejo es de $ 0 o qué condiciones exige para exonerarla.',
        example:
          'Una tarjeta con cuota de manejo de $ 32.000 al mes te cuesta $ 384.000 al año incluso si solo la guardas en la billetera para emergencias.',
      },
      {
        id: 'seguro-vida',
        category: 'credit-insurance',
        categoryLabel: 'Costo oculto',
        term: 'Seguro de vida deudor',
        plainTranslation:
          'Es una póliza obligatoria que se suma a tu cuota mensual en créditos de consumo, libranzas o tarjetas con saldo para cubrir la deuda en caso de fallecimiento o incapacidad.\nAunque la protección es necesaria, no estás obligado a pagar el seguro caro del banco: por ley puedes endosar una póliza propia más económica si cumple las mismas coberturas.',
        example:
          'En un crédito de $ 10.000.000, un seguro bancario de $ 18.000 mensuales suma $ 648.000 extra en 36 cuotas; comparar o endosar póliza puede bajar ese rubro a la mitad.',
      },
      {
        id: 'periodo-gracia',
        category: 'grace-period',
        categoryLabel: 'Respiro sin interés',
        term: 'Período de gracia',
        plainTranslation:
          'En tarjetas de crédito, es la ventana entre tu fecha de corte y tu fecha límite de pago: si compras a 1 cuota y pagas el total antes de esa fecha, el interés es $ 0.\nOjo: en créditos de consumo o estudio, un "período de gracia" inicial de meses sin pagar cuota sí suele acumular intereses por debajo que luego aumentan el saldo.',
        example:
          'Si tu tarjeta corta el día 15 y vence el 30, una compra de $ 400.000 diferida a 1 cuota el día 16 te da casi 45 días para pagarla sin un peso de intereses.',
      },
      {
        id: 'compra-cartera',
        category: 'debt-consolidation',
        categoryLabel: 'Refinanciación',
        term: 'Compra de cartera',
        plainTranslation:
          'Consiste en que otro banco paga tus deudas actuales (por ejemplo, dos tarjetas al 28% E.A.) y las unifica en un solo crédito nuevo con una tasa más baja.\nSolo conviene si la nueva tasa E.A. es claramente menor, no alargas el plazo innecesariamente y no vuelves a endeudar las tarjetas que quedaron en cero.',
        example:
          'Trasladar $ 6.000.000 de tarjetas al 28% E.A. a una compra de cartera al 15% E.A. a 24 meses te ahorra cerca de $ 950.000 en intereses.',
      },
      {
        id: 'historial-crediticio',
        category: 'credit-score',
        categoryLabel: 'Reputación financiera',
        term: 'Historial crediticio (DataCrédito / Buró)',
        plainTranslation:
          'Es tu hoja de vida financiera: registra cómo pagas tus tarjetas, préstamos, planes de celular o internet.\nPagar puntual y usar menos del 30% del cupo de tus tarjetas construye un puntaje alto que te abre la puerta a tasas mucho más baratas cuando de verdad necesites financiación.',
        example:
          'Si tienes una tarjeta con cupo de $ 2.000.000, mantener tus consumos mensuales por debajo de $ 600.000 y pagar antes de la fecha límite mejora tu puntaje frente a quien copa todo el cupo.',
      },
    ],
  },
  blog: {
    badge: 'Guías Sin Letra Pequeña',
    title: 'Guías prácticas para cuidar tu plata',
    subtitle:
      'Explicaciones cortas, ejemplos reales en pesos y cero tecnicismos bancarios para tomar mejores decisiones.',
    allCategoriesLabel: 'Todas',
    searchPlaceholder: 'Buscar por título o tema (ej. tarjeta, tasas, cuotas)...',
    clearSearchAria: 'Limpiar búsqueda',
    resetFiltersButton: 'Ver todas las guías',
    categories: {
      cards: 'Tarjetas',
      rates: 'Tasas reales',
      debt: 'Salir de deudas',
      shopping: 'Compras y cuotas',
      psychology: 'Psicología y Hábitos',
    },
    minReadSuffix: 'min de lectura',
    readGuideButton: 'Leer guía completa',
    backToGuides: 'Volver a las guías',
    summaryBoxTitle: 'En 30 segundos (Sin letra pequeña)',
    ctaCalculatorTitle: '¿Quieres ver los números exactos con tu propio monto?',
    ctaCalculatorSubtitle:
      'Pon a prueba este concepto en nuestra Calculadora de Crédito en pesos colombianos.',
    ctaCalculatorButton: 'Probar en la Calculadora de Crédito',
    ctaDebtPayoffTitle: '¿Listo para armar tu plan mes a mes y quedar en $ 0?',
    ctaDebtPayoffSubtitle:
      'Compara Avalancha y Bola de Nieve con tus deudas reales en el simulador.',
    ctaDebtPayoffButton: 'Ir al Simulador Salir de Deudas',
    ctaBlockTitle: 'Ponlo a prueba con tus propios números',
    ctaMidPrompt:
      '¿Prefieres pasar de la teoría a tus cifras reales? Abre un simulador y haz la prueba en segundos:',
    ctaSimCalculatorButton: 'Simular este caso en la Calculadora de Crédito',
    ctaSimDebtButton: 'Armar mi plan en Salir de Deudas',
    toolCtas: {
      calculator: {
        title: '¿Quieres ver los números exactos con tu propio monto?',
        subtitle:
          'Pon a prueba este concepto en nuestra Calculadora de Crédito en pesos colombianos.',
        button: 'Probar en la Calculadora de Crédito',
      },
      'debt-payoff': {
        title: '¿Listo para armar tu plan mes a mes y quedar en $ 0?',
        subtitle:
          'Compara Avalancha y Bola de Nieve con tus deudas reales en el simulador.',
        button: 'Ir al Simulador Salir de Deudas',
      },
      'ops-vs-payroll': {
        title: '¿Tienes una oferta en OPS o Nómina? Calcula tu neto real',
        subtitle:
          'Descubre cuánto se va en PILA (IBC 40%), cuánto suman las prestaciones y qué salario equivale.',
        button: 'Abrir Calculadora OPS vs. Nómina',
      },
      'expense-radiography': {
        title: '¿Quieres saber cuánto dinero libre te queda al mes y qué se fuga?',
        subtitle:
          'Ordena tus gastos en Esenciales, Deudas y Gastos Hormiga en menos de dos minutos.',
        button: 'Hacer mi Radiografía de Gastos',
      },
      'save-vs-debt': {
        title: '¿Te conviene guardar en CDT/Nu o abonar directo a tu deuda?',
        subtitle:
          'Compara el rendimiento neto (tras retención del 4%) frente a los intereses compuestos evitados.',
        button: 'Simular Ahorrar vs. Pagar Deuda',
      },
      'self-benefits': {
        title: '¿Eres independiente o OPS? Separa hoy tus autoprestaciones',
        subtitle:
          'Calcula el porcentaje mensual exacto para tu Prima propia, Vacaciones y el Bache de Enero.',
        button: 'Planear mis Autoprestaciones',
      },
      'amazon-vs-local': {
        title: '¿Vale la pena traerlo de Amazon USA o comprarlo en Colombia?',
        subtitle:
          'Calcula TRM, envío gratis desde $35 USD, exención hasta $200 USD o impuestos CIF vs. cuotas locales.',
        button: 'Comparar Amazon USA vs. Colombia',
      },
    },
    emptyCategory:
      'No encontramos guías que coincidan con tu búsqueda o categoría.',
    share: {
      regionAriaLabel: 'Compartir esta guía',
      label: '¿Te sirvió esta guía? Compártela:',
      whatsappButton: 'Compartir por WhatsApp',
      whatsappAria: 'Compartir esta guía por WhatsApp',
      copyLinkButton: 'Copiar enlace',
      copyLinkCopied: '¡Enlace copiado!',
      copyLinkAria: 'Copiar enlace directo de esta guía',
      whatsappMessage: (title, summary, url) =>
        [
          'Te comparto esta guía de Sin Letra Pequeña para entenderlo sin enredos:',
          '',
          `*${title}*`,
          summary,
          '',
          `Léela completa aquí: ${url}`,
        ].join('\n'),
    },
    speechReader: {
      regionAriaLabel: 'Lector de voz de la guía',
      listenButton: 'Escuchar guía',
      pauseButton: 'Pausar',
      resumeButton: 'Reanudar',
      stopButton: 'Detener',
      speakingStatus: 'Leyendo guía en voz alta...',
      pausedStatus: 'Lectura en pausa',
      unsupportedMessage:
        'Tu navegador no soporta la lectura por voz integrada.',
      summaryPrefix: 'En 30 segundos:',
    },
    recommendedResources: {
      badge: 'Lecturas complementarias',
      title: 'Recursos y lecturas recomendadas',
      subtitle:
        'Libros clásicos y prácticos seleccionados para complementar esta guía, fortalecer tus hábitos con el dinero y salir de deudas sin fórmulas mágicas.',
      transparencyNote:
        'Nota de transparencia: Estos enlaces pueden incluir referencias de afiliado. Si compras a través de ellos, podríamos recibir una pequeña comisión sin costo adicional para ti; esto nunca altera nuestras calculadoras ni recomendaciones.',
      viewLinkLabel: 'Ver libro recomendado',
      midArticleBadge: 'Lectura recomendada para profundizar',
      midArticleBestForLabel: 'Ideal para ti si:',
      midArticleCtaLabel: 'Ver libro en Amazon',
      catalog: {
        'la-psicologia-del-dinero': {
          title: 'La psicología del dinero',
          author: 'Morgan Housel',
          description:
            'Explica con historias cotidianas por qué el manejo de tus finanzas depende mucho más de tu calma, tus hábitos y el control de impulsos que de hacer cálculos complicados.',
          bestFor:
            'Quieres entender por qué tomas ciertas decisiones con tu plata y aprender a gastar sin ansiedad ni compararte con los demás.',
          url: 'https://link.amazon/B07odmXGj',
        },
        'tu-dinero-o-tu-vida': {
          title: 'Tu dinero o tu vida',
          author: 'Vicki Robin y Joe Dominguez',
          description:
            'Una guía paso a paso para medir cada compra en horas reales de tu tiempo, frenar los gastos hormiga, liquidar deudas y recuperar tranquilidad en el presupuesto del hogar.',
          bestFor:
            'Sientes que trabajas muchísimo pero la quincena se esfuma sin saber en qué se fue, y buscas un método claro para tomar el control.',
          url: 'https://link.amazon/B0dlPDQIP',
        },
        'habitos-atomicos': {
          title: 'Hábitos atómicos',
          author: 'James Clear',
          description:
            'Un sistema probado de cambios pequeños (1 % diario) para automatizar el ahorro, eliminar fugas por impulso y sostener tu plan financiero sin depender de la fuerza de voluntad.',
          bestFor:
            'Empiezas presupuestos con entusiasmo pero los abandonas a las dos semanas, o quieres automatizar tu ahorro mes a mes.',
          url: 'https://link.amazon/B05oDpRH8',
        },
        'padre-rico-padre-pobre': {
          title: 'Padre Rico, Padre Pobre',
          author: 'Robert Kiyosaki',
          description:
            'Explica de forma directa la diferencia práctica entre comprar activos que generan flujo o valor y acumular pasivos a cuotas que drenan tu sueldo todos los meses.',
          bestFor:
            'Estás evaluando comprar carro, vivienda o financiar metas grandes y quieres evitar caer en deudas que te quitan liquidez.',
          url: 'https://link.amazon/B0iBioYK6',
        },
        'el-hombre-mas-rico-de-babilonia': {
          title: 'El hombre más rico de Babilonia',
          author: 'George S. Clason',
          description:
            'A través de parábolas sencillas y atemporales enseña la regla de oro de pagarte a ti primero (apartar mínimo el 10 % apenas recibes tu ingreso) y proteger tu dinero de deudas caras.',
          bestFor:
            'Buscas una lectura corta, directa y motivadora para arrancar tu primer ahorro constante y ordenar tus prioridades en pesos.',
          url: 'https://link.amazon/B0aI5yCTH',
        },
      },
    },
  },
  accessibility: {
    regionAriaLabel: 'Opciones de accesibilidad visual',
    buttonAriaLabel: 'Abrir menú de accesibilidad visual',
    buttonTooltip: 'Accesibilidad',
    panelTitle: 'Accesibilidad Visual',
    panelSubtitle: 'Ajusta el contraste, tamaño de letra y enfoque a tu comodidad.',
    closeAriaLabel: 'Cerrar panel de accesibilidad',
    contrastLabel: 'Modo de contraste',
    contrastOptions: {
      standard: 'Estándar',
      highContrast: 'Alto Contraste',
      sepia: 'Lectura Cálida / Sepia',
    },
    fontSizeLabel: 'Tamaño de letra',
    fontSizeOptions: {
      '100': '100%',
      '115': '115%',
      '130': '130%',
    },
    highlightLinksLabel: 'Resaltar enlaces y botones',
    highlightLinksDesc: 'Agrega contorno visible de enfoque y subrayado claro.',
    lscToggleLabel: 'Intérprete LSC (Lengua de Señas)',
    lscToggleDesc:
      'Abre una ventana flotante con explicación en Lengua de Señas Colombiana.',
    resetButton: 'Restablecer ajustes',
  },
  auth: {
    modalTitleSignIn: 'Entrar a Mi Plan Financiero',
    modalTitleSignUp: 'Crear cuenta gratuita',
    modalSubtitle:
      'Guarda tus simulaciones, compara entidades y retoma tu plan cuando quieras.',
    tabSignIn: 'Iniciar sesión',
    tabSignUp: 'Crear cuenta',
    nameLabel: 'Tu nombre',
    namePlaceholder: 'Ej. Camila Gómez',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Mínimo 6 caracteres',
    showPassword: 'Mostrar contraseña',
    hidePassword: 'Ocultar contraseña',
    submitSignIn: 'Iniciar sesión',
    submitSignUp: 'Crear mi cuenta',
    submitting: 'Procesando...',
    closeAria: 'Cerrar ventana de acceso',
    modeBadgeSupabase: 'Conectado a Supabase Auth',
    modeBadgeLocal: 'Sesión local persistente (lista para Supabase)',
    errorInvalidEmail: 'Ingresa un correo electrónico válido.',
    errorPasswordLength: 'La contraseña debe tener al menos 6 caracteres.',
    errorWrongCredentials: 'Correo o contraseña incorrectos.',
    errorEmailExists: 'Ya existe una cuenta registrada con ese correo.',
    successSignUpConfirm:
      'Cuenta creada. Revisa tu correo para confirmar el acceso.',
    forgotPasswordLink: '¿Olvidaste tu contraseña?',
    resetPasswordTitle: 'Recuperar contraseña',
    resetPasswordSubtitle:
      'Ingresa tu correo y te enviaremos un enlace seguro para restablecer tu acceso.',
    resetSubmitButton: 'Enviar enlace de recuperación',
    backToSignIn: '← Volver a Iniciar sesión',
    resetEmailSentSuccess:
      '¡Listo! Si ese correo está registrado, enviamos un enlace para restablecer tu contraseña. Revisa tu bandeja de entrada o spam.',
    resetLocalModeNotice:
      'Estás en modo sesión local (sin servidor de correo conectado). Puedes crear una cuenta nueva en este navegador o configurar Supabase Auth para enviar enlaces por correo.',
    newPasswordTitle: 'Establece tu nueva contraseña',
    newPasswordSubtitle:
      'Tu enlace de recuperación fue verificado. Escribe una nueva contraseña de al menos 6 caracteres.',
    newPasswordLabel: 'Nueva contraseña',
    newPasswordSubmit: 'Guardar nueva contraseña',
    newPasswordSuccess: '¡Contraseña actualizada correctamente! Ya puedes continuar en tu cuenta.',
  },
  myPlan: {
    saveButton: 'Guardar en Mi Plan',
    saveDialogTitle: 'Guardar escenario en Mi Plan',
    planNameLabel: 'Nombre del escenario',
    planNamePlaceholderCalculator: 'Ej. Crédito Bancolombia 12 meses',
    planNamePlaceholderDebt: 'Ej. Plan salir de tarjetas 2026',
    planNamePlaceholderOps: 'Ej. Oferta OPS $ 6M vs. Nómina',
    planNamePlaceholderRadiography: 'Ej. Presupuesto hogar diciembre 2026',
    planNamePlaceholderSaveVsDebt: 'Ej. Prima $ 5M: Nu 11% vs. Tarjeta 25%',
    planNamePlaceholderSelfBenefits: 'Ej. Mis bolsillos OPS 2026 (2 meses bache)',
    planNamePlaceholderAmazonVsLocal: 'Ej. Audífonos Amazon $149 USD vs. Tienda local',
    confirmSave: 'Guardar escenario',
    cancelSave: 'Cancelar',
    savedFeedback: '¡Escenario guardado en Mi Plan!',
    viewInMyPlan: 'Ver en Mi Plan',
    badge: 'Mi Plan Financiero',
    title: 'Tus escenarios y metas guardadas',
    subtitle:
      'Recarga cualquier cálculo con un clic para comparar entidades, ajustar tasas o seguir tu progreso.',
    guestNoticeTitle: 'Guardando localmente en este navegador',
    guestNoticeBody:
      'Inicia sesión o crea una cuenta gratuita para vincular tus escenarios a tu perfil.',
    openAuthButton: 'Entrar / Crear cuenta',
    signedInAs: 'Sesión activa:',
    emptyTitle: 'Aún no tienes escenarios guardados',
    emptyBody:
      'Usa cualquiera de nuestras calculadoras y pulsa "Guardar en Mi Plan" para compararlos aquí.',
    goToCalculator: 'Ir a Calculadora',
    goToDebtPayoff: 'Ir a Salir de Deudas',
    goToOpsVsPayroll: 'Ir a OPS vs. Nómina',
    goToRadiography: 'Ir a Radiografía de Gastos',
    goToSaveVsDebt: 'Ir a Ahorrar vs. Deuda',
    goToSelfBenefits: 'Ir a Autoprestaciones',
    goToAmazonVsLocal: 'Ir a Amazon USA vs. Colombia',
    typeCalculator: 'Calculadora de Crédito',
    typeDebtPayoff: 'Salir de Deudas',
    typeOpsVsPayroll: 'OPS vs. Nómina',
    typeExpenseRadiography: 'Radiografía de Gastos',
    typeSaveVsDebt: 'Ahorrar vs. Deuda',
    typeSelfBenefits: 'Autoprestaciones OPS',
    typeAmazonVsLocal: 'Amazon USA vs. Colombia',
    entityRateLabel: 'Entidad / Tasa',
    currencyLabel: 'Moneda',
    savedOnLabel: 'Guardado',
    loadButton: 'Cargar en simulador',
    deleteButton: 'Eliminar',
    deleteAria: (name) => `Eliminar escenario ${name}`,
    metricMonthlyPayment: 'Cuota estimada',
    metricTotalInterest: 'Intereses',
    metricDebtFreeIn: 'Libre en',
    metricInterestSaved: 'Ahorro en intereses',
    metricOpsNet: 'Neto OPS al bolsillo',
    metricPayrollReal: 'Paquete real Nómina',
    metricFreeSurplus: 'Dinero libre / mes',
    metricAnnualLeak: 'Fuga hormiga / año',
    metricSavingsNetGain: 'Rendimiento neto ahorro',
    metricDebtInterestSaved: 'Intereses evitados deuda',
    metricSelfReserveMonthly: 'Apartado a bolsillos',
    metricSpendableSalary: 'Sueldo real gastable',
    metricAmazonTotalCop: 'Total Amazon USA',
    metricLocalTotalCop: 'Total tienda local',
    monthsSuffix: 'meses',
    syncingLabel: 'Sincronizando planes con la nube...',
    cloudSyncedBadge: 'Sincronizado con Supabase',
    localBackupBadge: 'Guardado localmente en el navegador',
    printAllButton: 'Descargar / Imprimir Plan (PDF)',
    printSingleButton: 'Imprimir / PDF',
    printSingleAria: (name) => `Descargar o imprimir escenario ${name} en PDF`,
    printReportBrand: 'Sin Letra Pequeña — comprainteligente.me',
    printReportTitle: 'Reporte personal de escenarios financieros',
    printReportGeneratedLabel: 'Fecha de generación',
    printReportUserLabel: 'Titular / Sesión',
    printReportGuestUser: 'Sesión local en este navegador',
    printColScenario: 'Escenario',
    printColType: 'Simulación',
    printColEntityRate: 'Entidad / Tasa',
    printColTerm: 'Plazo',
    printColPayment: 'Cuota estimada',
    printColInterest: 'Total intereses',
    printColSavings: 'Ahorro proyectado',
    printNoSavings: 'Sin abono extra',
    printAmountLabel: 'Monto',
    printStrategyLabel: 'Estrategia',
    printOpsOfferLabel: 'Oferta OPS',
    printPayrollOfferLabel: 'Oferta Nómina',
    printRadiographyIncomeLabel: 'Ingreso neto',
    printSaveVsDebtCapitalLabel: 'Capital comparado',
    printSelfBenefitsIncomeLabel: 'Ingreso neto OPS',
    printAmazonVsLocalLabel: 'Precio Amazon USA',
    printFooterTitle: 'Nota educativa antes de firmar:',
    printFooterBody:
      'Estas cifras corresponden a simulaciones educativas calculadas con conversión real de tasa Efectiva Anual (E.A.) a Mes Vencido (M.V.). Antes de firmar un crédito o aceptar una tarjeta, verifica siempre si la entidad cobra seguro de vida deudor, cuota de manejo, avales o comisiones adicionales.',
  },
  legal: {
    closeAria: 'Cerrar documento legal',
    navAria: 'Documentos legales y contacto',
    lastUpdatedLabel: 'Última actualización: diciembre de 2026',
    tabs: {
      privacy: 'Privacidad',
      terms: 'Términos',
      affiliates: 'Transparencia y Afiliados',
      about: 'Sobre Nosotros y Contacto',
    },
    privacy: {
      title: 'Política de Privacidad',
      subtitle:
        'Explicamos con total claridad qué datos se guardan en Sin Letra Pequeña (comprainteligente.me), cómo protegemos tu cuenta y cómo funcionarán las futuras cookies publicitarias.',
      sections: [
        {
          heading: '1. Datos de cuenta y simulaciones (Supabase)',
          body: 'Puedes usar todas las calculadoras, el glosario y el blog sin crear cuenta. Si decides registrarte o iniciar sesión en "Mi Plan", tu correo electrónico, tu nombre y los escenarios que guardes voluntariamente se almacenan de forma segura mediante Supabase (autenticación y base de datos con acceso restringido a tu usuario). Si no inicias sesión, los planes que guardes permanecen únicamente en el almacenamiento local (localStorage) de tu propio navegador.',
        },
        {
          heading: '2. Lo que nunca hacemos con tu información',
          body: 'No somos una entidad financiera, no consultamos centrales de riesgo (como Datacrédito o TransUnion), no solicitamos número de cédula ni datos bancarios confidenciales y jamás vendemos ni alquilamos tu información a terceros o corredores de créditos.',
        },
        {
          heading: '3. Analítica web, cookies de terceros y Google AdSense',
          body: 'Para medir el uso general del sitio y sostener la plataforma gratuita en el futuro, podremos utilizar analítica web agregada y redes publicitarias como Google AdSense, respaldadas por nuestro archivo público /ads.txt. Google y sus proveedores socios pueden usar cookies para mostrar anuncios basados en visitas previas a este u otros sitios web. Puedes gestionar tus preferencias aquí abajo o desactivar la publicidad personalizada directamente en la configuración de anuncios de Google.',
        },
        {
          heading: '4. Tus derechos sobre tus datos',
          body: 'En Colombia, conforme a la Ley 1581 de 2012 de protección de datos personales, puedes eliminar tus escenarios guardados directamente desde "Mi Plan" o solicitar la eliminación definitiva de tu cuenta escribiendo a contacto@comprainteligente.me.',
        },
      ],
      preferencesTitle: 'Preferencias de cookies y publicidad',
      preferencesSubtitle:
        'Elige cómo quieres que se guarde tu preferencia de privacidad en este navegador:',
      preferenceEssentialLabel: 'Solo cookies y almacenamiento esencial (cuentas, idioma y accesibilidad)',
      preferenceAllLabel: 'Permitir analítica y publicidad personalizada futura (Google AdSense)',
      preferenceSavedText: 'Preferencia guardada en este navegador.',
      adSettingsLinkLabel: 'Configurar anuncios en Google Ads Settings',
    },
    terms: {
      title: 'Términos y Condiciones de Uso',
      subtitle:
        'Condiciones claras sobre el alcance educativo de las calculadoras y guías publicadas en comprainteligente.me.',
      sections: [
        {
          heading: '1. Carácter exclusivamente educativo e informativo',
          body: 'Sin Letra Pequeña es una plataforma educativa independiente. Todas las calculadoras de crédito en pesos colombianos (COP) —y sus vistas en USD o BRL—, el simulador para salir de deudas, el glosario y los artículos del blog tienen fines estrictamente informativos y pedagógicos.',
        },
        {
          heading: '2. Tasas referenciales y costos adicionales de cada entidad',
          body: 'Las tasas Efectiva Anual (E.A.) y Mes Vencido (M.V.) mostradas por entidad financiera son valores referenciales de ejemplo basados en promedios públicos y pueden variar según tu perfil crediticio, producto, vigencia o políticas de cada banco. Antes de firmar un crédito o usar una tarjeta, verifica directamente con la entidad los seguros de vida deudor, cuotas de manejo, avales, IVA y estudios de crédito.',
        },
        {
          heading: '3. Sin asesoría financiera ni oferta vinculante',
          body: 'Los resultados generados por los simuladores usan la fórmula matemática estándar de cuota fija (sistema francés) y conversión exponencial de tasas, pero no constituyen aprobación de crédito, asesoría financiera personalizada, recomendación legal ni oferta comercial vinculante.',
        },
        {
          heading: '4. Propiedad intelectual y uso responsable',
          body: 'Puedes imprimir o guardar tus reportes personales desde "Mi Plan" para uso propio o familiar. Queda prohibido reproducir masivamente el contenido o presentar las simulaciones como ofertas oficiales de terceros.',
        },
      ],
    },
    affiliates: {
      title: 'Política de Transparencia y Afiliados',
      subtitle:
        'Cómo se sostiene Sin Letra Pequeña sin venderte créditos ni esconder letra pequeña.',
      sections: [
        {
          heading: '1. Enlaces recomendados y comisiones de afiliado',
          body: 'En secciones editoriales como "Recursos y lecturas recomendadas" dentro del blog, algunos enlaces hacia libros, materiales educativos o herramientas verificadas pueden incluir identificadores de afiliado (marcados claramente con atributos rel="nofollow sponsored noopener noreferrer"). Si decides comprar o suscribirte a través de esos enlaces, podríamos recibir una comisión sin que el precio suba ni un peso para ti.',
        },
        {
          heading: '2. Independencia absoluta en calculadoras y tasas',
          body: 'Ninguna entidad bancaria, fintech o programa de afiliados puede pagar para alterar la conversión matemática de E.A. a M.V., modificar el orden de ataque en Avalancha/Bola de Nieve ni ocultar intereses o costos dentro de nuestras herramientas.',
        },
        {
          heading: '3. Publicidad claramente diferenciada',
          body: 'Cuando incorporemos anuncios a través de redes verificadas como Google AdSense (declaradas en /ads.txt), estos se mostrarán separados del contenido editorial para que nunca se confundan con una recomendación propia de Sin Letra Pequeña.',
        },
      ],
    },
    about: {
      title: 'Sobre Nosotros y Contacto',
      subtitle:
        'Educación financiera en español claro para tomar decisiones conscientes con tu plata en Colombia.',
      sections: [
        {
          heading: 'Nuestra misión',
          body: 'Sin Letra Pequeña (comprainteligente.me) nació para traducir los enredos bancarios al lenguaje cotidiano. Creemos que entender una tasa E.A., comparar el costo real de diferir a cuotas o armar un plan para quedar en $ 0 de deudas debería tomar minutos y estar al alcance de cualquiera, gratis y sin letra pequeña.',
        },
        {
          heading: 'Contacto directo',
          body: '¿Encontraste un error en una guía, quieres sugerir una entidad financiera o tienes dudas sobre tus datos y privacidad? Escríbenos directamente; leemos cada mensaje.',
        },
      ],
      contactTitle: 'Escríbenos directamente',
      contactEmailLabel: 'Correo electrónico:',
      contactEmail: 'contacto@comprainteligente.me',
      formNameLabel: 'Tu nombre',
      formNamePlaceholder: 'Ej. Andrés Mejía',
      formEmailLabel: 'Tu correo',
      formEmailPlaceholder: 'tu@correo.com',
      formMessageLabel: 'Mensaje o sugerencia',
      formMessagePlaceholder: 'Cuéntanos en qué podemos ayudarte o qué guía te gustaría ver...',
      formSubmitButton: 'Enviar sugerencia o mensaje',
      formSubmittingButton: 'Enviando...',
      formSentNotice:
        'Abrimos tu aplicación de correo dirigida a contacto@comprainteligente.me. Si prefieres, también puedes escribirnos directo a esa dirección.',
      formSentSupabaseNotice:
        '¡Gracias! Recibimos tu sugerencia en nuestro buzón y la revisaremos muy pronto.',
      formFallbackEmailPrompt: '¿Prefieres escribirnos por correo directo?',
      formErrorNotice:
        'No pudimos registrar tu mensaje en este momento. Escríbenos directamente a contacto@comprainteligente.me.',
    },
  },
  lsc: {
    regionAriaLabel: 'Ventana de intérprete en Lengua de Señas Colombiana',
    windowTitle: 'Intérprete LSC',
    sectionBadge: 'Sección actual',
    glossaryBadge: 'Término del glosario',
    blogBadge: 'Guía del blog',
    minimizeAria: 'Minimizar ventana de intérprete LSC',
    expandAria: 'Expandir ventana de intérprete LSC',
    theaterEnableAria: 'Ampliar ventana LSC a modo teatro (520px)',
    theaterDisableAria: 'Volver ventana LSC al tamaño normal',
    closeAria: 'Cerrar intérprete LSC',
    minimizedHint: 'Toca para ampliar el video en LSC',
    backToSectionButton: 'Ver explicación de la sección',
    durationLabel: 'Duración estimada:',
    productionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta sección',
    blogProductionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta guía',
    openButton: 'Ver interpretación en LSC',
    activeButton: 'Intérprete LSC activo',
    blogHeaderBoxTitle: 'Apoyo visual en Lengua de Señas Colombiana (LSC)',
    blogHeaderBoxSubtitle:
      'Activa el recuadro de LSC para acompañar cada guía financiera sin cubrir el texto mientras lees.',
    inlineRegionAriaLabel:
      'Recuadro integrado de intérprete en Lengua de Señas Colombiana para esta guía',
    dockFloatingButton: 'Ver como ventana flotante',
    closeInlineAria: 'Ocultar recuadro LSC',
  },
  opsVsPayroll: {
    badge: 'Salario Real Colombia · COP',
    title: 'Calculadora OPS vs. Nómina (Sin letra pequeña)',
    subtitle:
      'Descubre cuánto dinero queda realmente en tu bolsillo tras pagar PILA en Prestación de Servicios y cuánto vale un contrato laboral con todas sus prestaciones.',
    modeLabel: '¿Qué oferta quieres evaluar?',
    modeOpsButton: 'Tengo una oferta en OPS',
    modePayrollButton: 'Tengo una oferta en Nómina',
    amountLabelOps: 'Honorarios mensuales brutos en OPS (COP)',
    amountLabelPayroll: 'Salario mensual bruto en Nómina (COP)',
    amountPlaceholder: '0',
    quickExampleButton: 'Probar ejemplo ($ 5.000.000)',
    clearButton: 'Limpiar',
    presets: [
      { label: '$ 3M', amount: 3_000_000 },
      { label: '$ 5M', amount: 5_000_000 },
      { label: '$ 8M', amount: 8_000_000 },
      { label: '$ 12M', amount: 12_000_000 },
    ],
    arlLabel: 'Nivel de riesgo ARL (aplica a OPS)',
    arlAria: 'Seleccionar nivel de riesgo ARL para OPS',
    arlLevels: {
      I: 'Nivel I · Riesgo mínimo (0,522% — oficina / remoto)',
      II: 'Nivel II · Riesgo bajo (1,044% — comercio / logística)',
      III: 'Nivel III · Riesgo medio (2,436% — manufactura)',
      IV: 'Nivel IV · Riesgo alto (4,350% — transporte / obra)',
      V: 'Nivel V · Riesgo máximo (6,960% — altura / minería)',
    },
    smmlvNote: (formattedSmmlv) =>
      `Referencia Colombia 2026: 1 SMMLV = ${formattedSmmlv} COP. Si el 40% de tus honorarios es menor a 1 SMMLV, la ley obliga a cotizar PILA sobre 1 SMMLV.`,
    emptyTitle: 'Ingresa el valor mensual para destapar la letra pequeña',
    emptySubtitle:
      'Empieza escribiendo la cifra de tu oferta en pesos colombianos o usa el botón de ejemplo rápido para comparar OPS vs. Nómina al instante.',
    verdictBadge: 'Veredicto Sin Letra Pequeña',
    verdictOpsTitle: (formattedOpsGross, formattedPayrollGross) =>
      `Una OPS de ${formattedOpsGross} equivale a un salario de Nómina de ${formattedPayrollGross}`,
    verdictOpsSubtitle: (formattedNetOps, formattedSameNominalDiff) =>
      `Al descontar Salud, Pensión y ARL, tu ingreso real en OPS es ${formattedNetOps}/mes. Si esa misma cifra te la pagaran por Nómina, ganarías ${formattedSameNominalDiff}/mes adicionales en valor total.`,
    verdictPayrollTitle: (formattedPayrollGross, formattedOpsGross) =>
      `Para igualar una Nómina de ${formattedPayrollGross}, debes facturar ${formattedOpsGross} en OPS`,
    verdictPayrollSubtitle: (
      formattedRealPayroll,
      premiumPct,
      formattedSameNominalDiff,
    ) =>
      `Entre salario neto, prima, cesantías, intereses y vacaciones, esa Nómina vale ${formattedRealPayroll}/mes reales. En OPS tendrías que cobrar ~${premiumPct}% más bruto (o perderías ${formattedSameNominalDiff}/mes aceptando el mismo monto nominal).`,
    sameNominalBannerTitle: '¿Y si te ofrecen exactamente el mismo monto en ambas modalidades?',
    sameNominalBannerBody: (
      formattedAmount,
      formattedOpsNet,
      formattedPayrollReal,
      formattedDiff,
      formattedYearlyDiff,
    ) =>
      `A ${formattedAmount} brutos/mes, en OPS te quedan ${formattedOpsNet} libres al bolsillo, mientras que en Nómina tu paquete real suma ${formattedPayrollReal}/mes. La Nómina supera a la OPS por ${formattedDiff} cada mes (${formattedYearlyDiff} al año).`,
    opsCardBadgeOffer: 'Tu oferta actual',
    opsCardBadgeEquivalent: 'Facturación OPS equivalente',
    opsCardTitle: 'Contrato OPS (Prestación de Servicios)',
    opsGrossLabel: 'Honorarios brutos mensuales',
    opsIbcLabel: 'IBC obligatorio (40% del bruto)',
    opsIbcFloorWarning: (formattedSmmlv) =>
      `Piso mínimo aplicado: 1 SMMLV (${formattedSmmlv}). Cotizas sobre este piso aunque tu 40% sea menor.`,
    opsHealthLabel: 'Salud obligatoria (12,5% del IBC)',
    opsPensionLabel: 'Pensión obligatoria (16% del IBC)',
    opsArlLabel: (level, rateLabel) => `ARL Nivel ${level} (${rateLabel} del IBC)`,
    opsTotalPilaLabel: 'Total PILA a pagar cada mes',
    opsNetPocketLabel: 'Ingreso neto real al bolsillo',
    opsNetPocketHint: (retentionPct) =>
      `Descuento efectivo por seguridad social: ${retentionPct}% del ingreso bruto (sin incluir posible Retefuente o ICA).`,
    payrollCardBadgeOffer: 'Tu oferta actual',
    payrollCardBadgeEquivalent: 'Salario Nómina equivalente',
    payrollCardTitle: 'Contrato Laboral (Nómina)',
    payrollGrossLabel: 'Salario básico mensual bruto',
    payrollEmployeeDeductionsTitle: 'Descuentos directos al empleado',
    payrollHealthLabel: 'Aporte Salud (4% del salario)',
    payrollPensionLabel: 'Aporte Pensión (4% del salario)',
    payrollNetMonthlyLabel: 'Neto mensual directo a tu cuenta (92%)',
    payrollBenefitsTitle: 'Prestaciones pagadas por la empresa (valor mensual)',
    payrollPrimaLabel: 'Prima de servicios (8,33%)',
    payrollCesantiasLabel: 'Cesantías (8,33%)',
    payrollInteresesLabel: 'Intereses sobre cesantías (1%)',
    payrollVacacionesLabel: 'Provisión vacaciones pagas (4,17%)',
    payrollTotalBenefitsLabel: 'Total prestaciones mensuales (+21,83%)',
    payrollRealValueLabel: 'Paquete económico real mensual',
    payrollRealValueHint:
      'Suma tu salario neto mensual más las prestaciones sociales de ley prorrateadas al mes.',
    transparencyNote:
      'Cálculo educativo referencial para Colombia (sin incluir auxilio de transporte, retención en la fuente, Fondo de Solidaridad Pensional para IBC >= 4 SMMLV ni costos ocultos de incapacidad o liquidación). Úsalo como guía clara antes de negociar.',
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria:
      'Compartir esta comparación OPS vs. Nómina por WhatsApp',
    whatsappMessage: ({
      modeLabel,
      arlLevel,
      opsGross,
      opsNet,
      payrollGross,
      payrollNet,
      payrollReal,
    }) =>
      [
        'Comparación OPS vs. Nómina en Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Escenario: ${modeLabel} (ARL Nivel ${arlLevel})`,
        `• En OPS facturando ${opsGross}: te quedan ${opsNet} libres tras PILA`,
        `• Equivale en Nómina a un básico de ${payrollGross}:`,
        `  - Neto mensual en cuenta: ${payrollNet}`,
        `  - Paquete real con prestaciones: ${payrollReal}/mes`,
        '',
        'Calcula tu salario real sin letra pequeña aquí: https://comprainteligente.me/ops-vs-nomina',
      ].join('\n'),
  },
  expenseRadiography: {
    badge: 'Regla 50/30/20 · Diagnóstico',
    title: 'Radiografía de Gastos: ¿En qué se me va la plata?',
    subtitle:
      'Ordena tus gastos en Esenciales, Deudas y Gastos Hormiga para descubrir cuánto dinero libre te queda realmente cada mes y cuánto se fuga al año.',
    incomeLabel: 'Tu ingreso neto recibido',
    incomePlaceholder: '0',
    frequencyLabel: 'Frecuencia',
    frequencyMonthly: 'Mensual',
    frequencyBiweekly: 'Quincenal (× 2)',
    biweeklyCalculatedHint: (formattedMonthly) =>
      `Equivale a ${formattedMonthly} netos al mes.`,
    currencySelectAria: 'Cambiar moneda de la radiografía de gastos',
    loadExampleButton: 'Cargar ejemplo típico',
    clearAllButton: 'Limpiar todo',
    emptyTitle: 'Ingresa tu sueldo neto y tus gastos para ver la radiografía',
    emptySubtitle:
      'Empieza todo en $ 0 o carga un ejemplo típico en pesos para visualizar al instante tu dinero libre y tus fugas anuales.',
    distributionTitle: 'Distribución visual de tu ingreso mensual',
    distributionRuleHint: 'Guía referencial: 50% Esenciales · 30% Estilo de vida · 20% Deudas/Ahorro',
    freeSurplusLegend: 'Dinero libre',
    deficitLegend: 'Déficit mensual',
    diagnosticFreeTitle: (formattedAmount) =>
      `Te quedan libres ${formattedAmount} al mes`,
    diagnosticFreeSubtitle: (surplusPct) =>
      `Representa el ${surplusPct}% de tu ingreso neto. Puedes enviarlo directo a liquidar deudas o automatizar tu fondo de emergencia.`,
    diagnosticZeroTitle: 'Estás tablas: gastas exactamente lo que ganas ($ 0 libre)',
    diagnosticZeroSubtitle:
      'No estás en negativo, pero cualquier imprevisto te empujará a usar tarjeta de crédito. Revisa el bloque de gastos hormiga.',
    diagnosticDeficitTitle: (formattedDeficit) =>
      `Alerta: estás en déficit de ${formattedDeficit} cada mes`,
    diagnosticDeficitSubtitle:
      'Gastas más de lo que ingresa a tu cuenta. Prioriza recortar salidas, suscripciones y compras diarias antes de adquirir nuevas cuotas.',
    cardTotalSpentLabel: 'Total gastado al mes',
    cardTotalSpentSub: (pctOfIncome) => `Consume el ${pctOfIncome}% de tu ingreso neto`,
    cardFreeCashLabel: 'Dinero libre real al mes',
    cardDeficitCashLabel: 'Faltante mensual (déficit)',
    cardAnnualLeakLabel: 'Fuga anual en gastos hormiga',
    cardAnnualLeakSub: (formattedMonthly) =>
      `${formattedMonthly}/mes × 12 meses en estilo de vida y antojos`,
    transferSurplusButton: 'Llevar este excedente a Salir de Deudas',
    transferSurplusDisabledHint:
      'Necesitas un saldo libre mayor a $ 0 para enviarlo como abono extra a Salir de Deudas.',
    shareWhatsappButton: 'Compartir diagnóstico por WhatsApp',
    shareWhatsappAria:
      'Compartir resumen de mi radiografía de gastos por WhatsApp',
    groupMeta: {
      essentials: {
        title: 'Esenciales (Necesidades)',
        subtitle: 'Vivienda, servicios, mercado, transporte y salud.',
        benchmarkLabel: 'Meta ref. ≤ 50%',
      },
      debts: {
        title: 'Deudas y Compromisos',
        subtitle: 'Tarjetas de crédito, préstamos personales y libranzas.',
        benchmarkLabel: 'Meta ref. ≤ 20%',
      },
      lifestyle: {
        title: 'Estilo de Vida y Gastos Hormiga',
        subtitle: 'Salidas, domicilios, suscripciones, cafés y antojos.',
        benchmarkLabel: 'Meta ref. ≤ 30%',
      },
    },
    ofIncomeSuffix: '% del ingreso',
    amountInputAria: (itemLabel) => `Monto mensual para ${itemLabel}`,
    removeCustomItemAria: (itemLabel) => `Eliminar rubro ${itemLabel}`,
    addItemButton: '+ Agregar rubro',
    addItemPlaceholder: 'Nombre del gasto (ej. Gimnasio, Mascota)',
    addItemConfirm: 'Agregar',
    addItemCancel: 'Cancelar',
    defaultItems: [
      {
        id: 'rent',
        group: 'essentials',
        label: 'Arriendo / Hipoteca',
        exampleAmount: 1_200_000,
      },
      {
        id: 'utilities',
        group: 'essentials',
        label: 'Servicios Públicos (agua, luz, internet)',
        exampleAmount: 220_000,
      },
      {
        id: 'groceries',
        group: 'essentials',
        label: 'Mercado / Alimentación',
        exampleAmount: 750_000,
      },
      {
        id: 'transport',
        group: 'essentials',
        label: 'Transporte / Gasolina',
        exampleAmount: 280_000,
      },
      {
        id: 'health-edu',
        group: 'essentials',
        label: 'Salud / Educación',
        exampleAmount: 180_000,
      },
      {
        id: 'cards',
        group: 'debts',
        label: 'Cuotas de tarjetas de crédito',
        exampleAmount: 320_000,
      },
      {
        id: 'loans',
        group: 'debts',
        label: 'Préstamos / Créditos',
        exampleAmount: 250_000,
      },
      {
        id: 'payroll-deductions',
        group: 'debts',
        label: 'Libranzas',
        exampleAmount: 0,
      },
      {
        id: 'dining-delivery',
        group: 'lifestyle',
        label: 'Salidas / Domicilios',
        exampleAmount: 260_000,
        isAntExpense: true,
      },
      {
        id: 'subscriptions',
        group: 'lifestyle',
        label: 'Suscripciones (streaming, apps)',
        exampleAmount: 95_000,
        isAntExpense: true,
      },
      {
        id: 'treats-coffee',
        group: 'lifestyle',
        label: 'Antojos / Cafés / Gastos diarios',
        exampleAmount: 180_000,
        isAntExpense: true,
      },
    ],
    exampleIncome: '4200000',
    transparencyNote:
      'La regla 50/30/20 es una guía educativa flexible: en ciudades con arriendo alto tus esenciales pueden superar el 50%. Lo clave es medir tu saldo libre real cada mes sin engañarte.',
    whatsappMessage: ({
      monthlyIncome,
      totalSpent,
      freeOrDeficitLine,
      essentialsTotal,
      debtsTotal,
      lifestyleTotal,
      annualLeak,
    }) =>
      [
        'Mi Radiografía de Gastos en Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Ingreso neto mensual: ${monthlyIncome}`,
        `• Total gastado: ${totalSpent}`,
        `• ${freeOrDeficitLine}`,
        `• Esenciales: ${essentialsTotal} | Deudas: ${debtsTotal} | Estilo de vida y hormiga: ${lifestyleTotal}`,
        `• Proyección anual en gastos hormiga y estilo de vida: ${annualLeak}/año`,
        '',
        'Haz tu radiografía gratis aquí: https://comprainteligente.me/radiografia-gastos',
      ].join('\n'),
  },
  saveVsDebt: {
    badge: 'Decisión Inteligente · E.A.',
    title: 'Simulador Ahorrar vs. Pagar Deuda',
    subtitle:
      '¿Tienes una prima, bono o ahorro mensual y también deudas activas? Descubre si te conviene más ahorrarlo en CDT/cuenta rentable o abonarlo directo a tu deuda.',
    modeLabel: '¿Cómo tienes ese dinero disponible?',
    modeLumpSum: 'Monto único (prima / bono / ahorro)',
    modeMonthly: 'Aporte mensual equivalente',
    amountLabelLumpSum: 'Dinero disponible hoy',
    amountLabelMonthly: 'Aporte que harías cada mes',
    amountPlaceholder: '0',
    currencySelectAria: 'Cambiar moneda del simulador Ahorrar vs. Pagar Deuda',
    loadExampleButton: 'Cargar ejemplo típico ($ 5.000.000)',
    clearButton: 'Limpiar',
    exampleAmount: '5000000',
    savingsRateLabel: 'Tasa de tu cuenta o CDT (% E.A.)',
    savingsPresets: [
      { label: 'Cuenta Alto Rendimiento Nu/Lulo ~11% E.A.', rate: 11 },
      { label: 'CDT ~10,5% E.A.', rate: 10.5 },
      { label: 'Fiducuenta / Bolsillo ~9% E.A.', rate: 9 },
    ],
    debtRateLabel: 'Tasa de tu deuda activa (% E.A.)',
    debtPresets: [
      { label: 'Tarjeta Crédito ~25% E.A.', rate: 25 },
      { label: 'Libre Inversión ~18,5% E.A.', rate: 18.5 },
      { label: 'Crédito Subsidiado ~9% E.A.', rate: 9 },
    ],
    monthsLabel: 'Horizonte de comparación',
    monthsPresets: [6, 12, 24, 36, 48, 60],
    monthPlural: 'meses',
    emptyTitle: 'Ingresa el monto disponible para ver la verdad matemática',
    emptySubtitle:
      'Escribe cuánto dinero tienes (o usa el ejemplo típico) y compáralo entre una cuenta al 11% E.A. frente a una deuda al 25% E.A.',
    verdictBadge: 'Veredicto Sin Letra Pequeña',
    verdictPayDebtTitle: (formattedLoss, savingsRate, debtRate) =>
      `Sin letra pequeña: pierdes ${formattedLoss} netos si ahorras al ${savingsRate}% E.A. mientras debes al ${debtRate}% E.A.`,
    verdictPayDebtSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `Tu ahorro rendiría ${formattedSavingsNet} netos (ya descontada retención del 4%), pero esa misma deuda te costará ${formattedDebtSaved} en intereses. Abonar a la deuda te da un retorno libre de impuestos del ${formattedDebtSaved}.`,
    verdictSaveTitle: (formattedGain, debtRate) =>
      `Sin letra pequeña: ahorrar te deja ${formattedGain} netos a favor frente a una deuda al ${debtRate}% E.A.`,
    verdictSaveSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `El rendimiento neto de tu ahorro (${formattedSavingsNet}) supera los intereses de esa deuda (${formattedDebtSaved}). En este caso puntual, mantener el dinero invertido te conviene más.`,
    verdictTieTitle: 'Empate técnico entre ahorrar y abonar a la deuda',
    verdictTieSubtitle:
      'La rentabilidad neta de tu ahorro después de retención iguala prácticamente el costo financiero de tu deuda.',
    scenarioABadge: 'Escenario A · Ahorrar',
    scenarioATitle: 'Guardar en cuenta de alto rendimiento / CDT',
    scenarioAContributedLabel: 'Capital total aportado',
    scenarioAGrossYieldLabel: 'Rendimiento bruto generado',
    scenarioAWithholdingLabel: 'Retención en la fuente ref. (4%)',
    scenarioANetYieldLabel: 'Rendimiento neto real al bolsillo',
    scenarioAFinalBalanceLabel: 'Saldo final neto acumulado',
    scenarioBBadge: 'Escenario B · Abonar a Deuda',
    scenarioBTitle: 'Abonar ese dinero a capital de tu deuda',
    scenarioBAppliedLabel: 'Capital abonado a deuda',
    scenarioBDebtRateLabel: 'Tasa anual de la deuda',
    scenarioBInterestSavedLabel: 'Intereses que dejas de pagar',
    scenarioBTotalBenefitLabel: 'Impacto total liberado (capital + intereses)',
    scenarioBHint:
      'Cada peso que abonas a capital deja de generar intereses compuestos en tu contra; equivale a una inversión garantizada y libre de impuestos a la tasa de tu deuda.',
    transparencyNote:
      'Nota educativa: en Colombia la retención en la fuente sobre rendimientos financieros es referencial del 4% sobre intereses ganados (en CDT o cuentas remuneradas gravadas). Recuerda mantener primero un pequeño fondo de emergencia antes de usar todo tu efectivo.',
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria:
      'Compartir simulación Ahorrar vs. Pagar Deuda por WhatsApp',
    whatsappMessage: ({
      modeLabel,
      capitalFormatted,
      months,
      savingsRate,
      debtRate,
      savingsNetFormatted,
      debtSavedFormatted,
      verdictLine,
    }) =>
      [
        'Simulación Ahorrar vs. Pagar Deuda en Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Modalidad: ${modeLabel} (${capitalFormatted} a ${months} meses)`,
        `• Escenario A (Ahorro ${savingsRate}% E.A. - 4% retención): +${savingsNetFormatted} netos`,
        `• Escenario B (Abonar a deuda ${debtRate}% E.A.): ${debtSavedFormatted} en intereses evitados`,
        `• Veredicto: ${verdictLine}`,
        '',
        'Haz tu cálculo sin letra pequeña aquí: https://comprainteligente.me/ahorrar-vs-deuda',
      ].join('\n'),
  },
  selfBenefits: {
    badge: 'Independientes y OPS · Bolsillos',
    title: 'Planificador de "Autoprestaciones" (OPS / Freelance)',
    subtitle:
      'Si trabajas por contrato OPS o freelance, nadie te paga prima, vacaciones ni enero sin contrato. Calcula exactamente cuánto pasar a bolsillos cada mes para blindar tu año.',
    incomeLabel: 'Tu ingreso mensual neto recibido (ya después de PILA)',
    incomePlaceholder: '0',
    currencySelectAria: 'Cambiar moneda de Autoprestaciones',
    loadExampleButton: 'Cargar ejemplo típico ($ 4.500.000)',
    clearButton: 'Limpiar',
    exampleAmount: '4500000',
    presets: [
      { label: '$ 2,5M', amount: 2_500_000 },
      { label: '$ 4,5M', amount: 4_500_000 },
      { label: '$ 7M', amount: 7_000_000 },
      { label: '$ 10M', amount: 10_000_000 },
    ],
    uncoveredMonthsLabel: 'Meses sin contrato al año ("Bache de Enero")',
    uncoveredMonthsOptions: [
      { months: 1, label: '1 mes', workedHint: '11 meses trabajados' },
      { months: 2, label: '2 meses', workedHint: '10 meses trabajados' },
      { months: 3, label: '3 meses', workedHint: '9 meses trabajados' },
    ],
    vacationDaysLabel: 'Días hábiles de descanso pagados al año',
    vacationDaysPresets: [10, 15, 20, 30],
    daysSuffix: 'días',
    emptyTitle: 'Ingresa tu ingreso neto para calcular tus 3 bolsillos',
    emptySubtitle:
      'Empieza en $ 0 o carga el ejemplo típico para saber cuánto transferir a cajitas/bolsillos apenas te consignen y cuánto puedes gastar sin culpa.',
    summaryBadge: 'Tu Regla Automática Cada Mes',
    summaryReserveTitle: 'Total a apartar a bolsillos / cajitas',
    summaryReserveSub: (pct) =>
      `Transfiere el ${pct}% apenas te paguen para proteger tu Prima, Vacaciones y Bache de Enero.`,
    summarySpendableTitle: 'Tu sueldo real gastable con tranquilidad',
    summarySpendableSub: (pct) =>
      `Es el ${pct}% que sí puedes usar en arriendo, mercado, gustos y deudas sin desfinanciar tu año.`,
    distributionTitle: 'Cómo se reparte cada pago mensual que recibes',
    spendableLegend: 'Sueldo gastable',
    primaCardTitle: 'Bolsillo Prima Propia',
    primaCardBadge: 'Junio y Diciembre',
    primaCardDesc:
      'Aparta 8,33% cada mes para pagarte medio sueldo adicional en junio y medio en diciembre.',
    primaHalfYearLabel: (formattedHalfYear) =>
      `Prima semestral (jun / dic): ${formattedHalfYear}`,
    vacationCardTitle: 'Bolsillo Vacaciones Pagas',
    vacationCardBadge: 'Descanso sin miedo',
    vacationCardDesc: (days) =>
      `Reserva proporcional para tomarte ${days} días de descanso al año sin dejar de recibir sueldo.`,
    vacationAnnualLabel: (formattedAnnual) =>
      `Fondo anual de descanso: ${formattedAnnual}`,
    januaryGapCardTitle: 'Bolsillo "Bache de Enero"',
    januaryGapCardBadge: 'Meses sin contrato',
    januaryGapCardDesc: (uncoveredMonths, workedMonths) =>
      `Divide el costo de sostener ${uncoveredMonths} ${uncoveredMonths === 1 ? 'mes' : 'meses'} sin contrato entre los ${workedMonths} meses trabajados.`,
    januaryGapAnnualLabel: (formattedReserve) =>
      `Colchón objetivo para baches: ${formattedReserve}`,
    ofIncomeSuffix: '% del neto',
    transparencyNote:
      'Consejo práctico: guarda estos 3 bolsillos en una cuenta remunerada o cajita separada (como Nu, Lulo o Fiducuenta) para que además ganen rendimiento mientras llega junio, tus vacaciones o enero.',
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria:
      'Compartir mi plan de Autoprestaciones para independientes por WhatsApp',
    whatsappMessage: ({
      incomeFormatted,
      totalReserveFormatted,
      reservePct,
      spendableFormatted,
      spendablePct,
      primaFormatted,
      vacationFormatted,
      vacationDays,
      januaryGapFormatted,
      uncoveredMonths,
    }) =>
      [
        'Mi plan de Autoprestaciones OPS en Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Ingreso neto mensual: ${incomeFormatted}`,
        `• Total a apartar a bolsillos: ${totalReserveFormatted}/mes (${reservePct}%)`,
        `  - Prima propia (8,33%): ${primaFormatted}/mes`,
        `  - Vacaciones (${vacationDays} días): ${vacationFormatted}/mes`,
        `  - Bache de Enero (${uncoveredMonths} ${uncoveredMonths === 1 ? 'mes' : 'meses'} sin contrato): ${januaryGapFormatted}/mes`,
        `• Sueldo real gastable: ${spendableFormatted}/mes (${spendablePct}%)`,
        '',
        'Calcula tus bolsillos gratis aquí: https://comprainteligente.me/autoprestaciones',
      ].join('\n'),
  },
  amazonVsLocal: {
    badge: 'Compra Inteligente Colombia · USD vs. COP',
    title: 'Amazon USA vs. Tienda Local en Colombia',
    subtitle:
      'Calcula el costo real puesto en Colombia según la regla de envíos urgentes (envío gratis desde $35 USD, exento hasta $200 USD o arancel + IVA sobre $200 USD) frente a comprarlo localmente de contado o a cuotas.',
    amazonPriceLabel: 'Precio del producto en Amazon USA (USD)',
    amazonPricePlaceholder: '0',
    trmLabel: 'TRM del día editable (COP por 1 USD)',
    trmPlaceholder: '4350',
    trmHint: 'Ajusta el dólar según tu tarjeta o el cambio oficial del día.',
    shippingLabel: 'Envío internacional estimado (USD)',
    shippingAutoFreeHint:
      'Desde $35 USD aplica Envío Gratis elegible a Colombia en Amazon ($0 USD). Puedes ajustarlo si el vendedor cobra flete.',
    shippingUnder35Hint:
      'Al ser menor a $35 USD, Amazon suele cobrar envío internacional (ej. $15 USD referencial). Sigue exento de IVA y arancel.',
    shippingOver200Hint:
      'Al superar $200 USD, el envío elegible sigue en $0 USD (o edita si aplica flete) y la DIAN liquida arancel e IVA sobre el valor CIF.',
    localPriceLabel: 'Precio en tienda local de Colombia (COP)',
    localPricePlaceholder: '0',
    localPaymentLabel: '¿Cómo lo pagarías en Colombia?',
    localOptionCash: 'De contado (1 cuota)',
    localOption12: 'A 12 cuotas',
    localOption24: 'A 24 cuotas',
    localEaLabel: 'Tasa de tu tarjeta o crédito local (% E.A.)',
    localEaPresets: [
      { label: '0% sin interés', rate: 0 },
      { label: '18,5% Libre inv.', rate: 18.5 },
      { label: '25% Tarjeta ref.', rate: 25 },
      { label: '28,5% Tope ref.', rate: 28.5 },
    ],
    loadExampleButton: 'Probar ejemplo ($149 USD vs. $ 950.000)',
    clearButton: 'Limpiar',
    exampleAmazonUsd: '149',
    exampleLocalCop: '950000',
    quickPresets: [
      { label: '< $35 USD ($28 vs $ 210k)', usd: '28', localCop: '210000' },
      { label: 'Exento ($149 vs $ 950k)', usd: '149', localCop: '950000' },
      { label: '> $200 USD ($320 vs $ 1,75M)', usd: '320', localCop: '1750000' },
    ],
    tierUnder35Badge: 'Tramo < $35 USD · Con envío + 0% impuestos',
    tierUnder35Desc:
      'No alcanza el mínimo de $35 USD para envío gratis, así que suma envío internacional, pero sigue exento de IVA y arancel al estar debajo de $200 USD.',
    tierExemptBadge: 'Tramo $35 – $200 USD · Envío Gratis + 0% IVA y 0% Arancel',
    tierExemptDesc:
      'Zona dulce de importación en Colombia: envío internacional gratis en productos elegibles y exención total de IVA (0%) y Arancel (0%) por envíos urgentes.',
    tierOver200Badge: 'Tramo > $200 USD · Aplica Arancel (10% ref.) + IVA (19%)',
    tierOver200Desc:
      'Supera el tope de $200 USD FOB: en aduana se liquida arancel referencial del 10% sobre CIF e IVA del 19% sobre (CIF + Arancel) para evitar sorpresas.',
    emptyTitle: 'Ingresa el precio en Amazon USA y en tienda local para comparar',
    emptySubtitle:
      'Escribe el valor en dólares (USD), ajusta la TRM del día y compáralo contra el precio colombiano de contado o financiado a 12 o 24 cuotas.',
    verdictBadge: 'Veredicto Compra Inteligente',
    verdictAmazonTitle: (formattedSavings) =>
      `Te ahorras ${formattedSavings} trayéndolo de Amazon USA`,
    verdictAmazonSubtitle: (formattedAmazonCop, formattedLocalCop, paymentLabel) =>
      `El costo total puesto en Colombia sería ${formattedAmazonCop}, frente a ${formattedLocalCop} en tienda local (${paymentLabel}).`,
    verdictAmazonCloseCallNote:
      'Nota honesta: la diferencia es ajustada; evalúa si prefieres pagar un poco más por garantía directa inmediata en Colombia.',
    verdictLocalTitle: (formattedExtra) =>
      `Te conviene comprarlo localmente (${formattedExtra} más económico por garantía/impuestos)`,
    verdictLocalSubtitleOver200: (formattedAmazonCop, formattedTaxesCop, formattedLocalCop) =>
      `Al superar los $200 USD sumas ${formattedTaxesCop} en impuestos aduaneros estimados y tu importación sube a ${formattedAmazonCop}, superando los ${formattedLocalCop} locales.`,
    verdictLocalSubtitleStandard: (formattedAmazonCop, formattedLocalCop) =>
      `Importarlo te costaría ${formattedAmazonCop}, mientras que localmente pagas ${formattedLocalCop} con garantía directa en Colombia.`,
    verdictTieTitle: 'Empate técnico: te conviene comprarlo localmente por garantía inmediata',
    verdictTieSubtitle:
      'El costo puesto en Colombia iguala prácticamente el valor local, así que la garantía directa y entrega el mismo día inclinan la balanza a favor de Colombia.',
    amazonCardBadge: 'Escenario A · Amazon USA',
    amazonCardTitle: 'Importación simplificada a Colombia',
    amazonProductRow: 'Precio producto (FOB)',
    amazonShippingRow: 'Envío internacional estimado',
    amazonFreeShippingTag: 'Envío Gratis ($0)',
    amazonCifRow: 'Base CIF en aduana (Producto + Envío)',
    amazonTariffRow: 'Arancel referencial (10% sobre CIF)',
    amazonVatRow: 'IVA importación (19% sobre CIF + Arancel)',
    amazonExemptTag: 'Exento 0%',
    amazonTotalUsdRow: 'Total estimado en USD',
    amazonTotalCopLabel: 'Total real en pesos colombianos (COP)',
    localCardBadge: 'Escenario B · Tienda en Colombia',
    localCardTitle: 'Precio local (contado vs. cuotas)',
    localCashRow: 'Precio de contado (1 cuota)',
    local12MonthsRow: 'Financiado a 12 cuotas',
    local24MonthsRow: 'Financiado a 24 cuotas',
    localInstallmentDetail: (formattedMonthly, formattedInterest) =>
      `${formattedMonthly}/mes · ${formattedInterest} en intereses`,
    localSelectedTotalLabel: 'Total comparado según tu forma de pago',
    localSelectedExtraInterestHint: (formattedInterest) =>
      `Incluye ${formattedInterest} adicionales en intereses frente a pagar de contado.`,
    searchBlockBadge: 'Búsqueda Directa en Amazon USA',
    searchBlockTitle: 'Verifica el precio real y elegibilidad de Envío Gratis a Colombia',
    searchBlockSubtitle:
      'Busca el producto exacto en Amazon Estados Unidos antes de decidir. Revisa en la ficha del producto si muestra "Envío GRATIS a Colombia" y depósito estimado de importación.',
    searchInputLabel: '¿Qué producto quieres buscar en Amazon USA?',
    searchInputPlaceholder: 'Ej. Audífonos Sony WH-1000XM5, Kindle, SSD 1TB...',
    searchButtonLabel: 'Buscar en Amazon USA',
    searchGeneralButtonLabel: 'Explorar Amazon USA',
    searchQuickChips: [
      'Kindle Paperwhite',
      'Audífonos Sony Bluetooth',
      'SSD NVMe 1TB',
      'Teclado mecánico',
    ],
    affiliateDisclosureTitle: 'Transparencia y aviso de afiliados:',
    affiliateDisclosureBody:
      'Este bloque está preparado con soporte oficial de afiliado Amazon (ID configurado vía entorno / OneLink). Si decides comprar tras hacer clic, Sin Letra Pequeña podría recibir una comisión sin que el precio suba ni un dólar para ti. Esto jamás altera los cálculos de TRM, arancel, IVA ni el veredicto.',
    transparencyNote:
      'Nota educativa aduanera: la exención de IVA (0%) y arancel (0%) aplica a envíos urgentes bajo modalidad courier con valor FOB igual o inferior a $200 USD (sin fines comerciales, máx. 6 unidades de la misma clase). Sobre $200 USD el arancel varía según subpartida (10% es valor referencial estándar; tecnología específica como laptops o celulares puede tener reglas especiales). Verifica además si tu tarjeta cobra comisión por compra internacional o TRM del día.',
    shareWhatsappButton: 'Compartir por WhatsApp',
    shareWhatsappAria:
      'Compartir comparación Amazon USA vs. Tienda Local por WhatsApp',
    whatsappMessage: ({
      amazonUsd,
      trm,
      amazonTotalCop,
      localTotalCop,
      localModeLabel,
      verdictLine,
    }) =>
      [
        'Comparación Amazon USA vs. Colombia en Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Producto Amazon USA: ${amazonUsd} (TRM ${trm})`,
        `• Total puesto en Colombia: ${amazonTotalCop}`,
        `• Tienda local (${localModeLabel}): ${localTotalCop}`,
        `• Veredicto: ${verdictLine}`,
        '',
        'Calcula antes de comprar aquí: https://comprainteligente.me/amazon-usa-vs-colombia',
      ].join('\n'),
  },
  toolGuides: {
    calculator: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Tus datos',
          title: 'Qué datos debes ingresar',
          body: 'Escribe cuánta plata vas a pedir prestada o financiar, elige en cuántos meses la quieres pagar y pon la tasa de tu banco o escoge una entidad de la lista.',
        },
        {
          badge: 'Paso 2 · El cálculo real',
          title: 'Qué calcula la herramienta por detrás',
          body: 'Convierte la tasa anual (E.A.) a la tasa mensual real que cobra el banco y simula tu cuota fija mes a mes para separar cuánto va a deuda y cuánto a intereses.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'Mira el total de intereses extra que pagarías al final del plazo y prueba sumar un pequeño abono mensual a capital para ver cuántos meses y pesos te ahorras.',
        },
      ],
    },
    opsVsPayroll: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Tu oferta',
          title: 'Qué datos debes ingresar',
          body: 'Elige si la oferta que te hicieron es por Prestación de Servicios (OPS) o por Nómina laboral, escribe el valor mensual bruto y selecciona tu nivel de riesgo ARL.',
        },
        {
          badge: 'Paso 2 · PILA y prestaciones',
          title: 'Qué calcula la herramienta por detrás',
          body: 'En OPS descuenta Salud, Pensión y ARL sobre el 40% (con piso de 1 SMMLV). En Nómina descuenta el 8% de aportes y suma Prima, Cesantías, Intereses y Vacaciones.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'Compara el neto que llega a tu bolsillo en OPS frente al paquete real mensual de Nómina y usa la cifra equivalente para negociar tus honorarios sin perder plata.',
        },
      ],
    },
    expenseRadiography: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Tus cuentas',
          title: 'Qué datos debes ingresar',
          body: 'Pon lo que te llega neto a la cuenta (mensual o quincenal) y anota tus gastos aproximados en tres bloques: Esenciales, Deudas y Antojos o Gastos Hormiga.',
        },
        {
          badge: 'Paso 2 · Tu balance',
          title: 'Qué calcula la herramienta por detrás',
          body: 'Suma tus tres grupos frente a la regla guía 50/30/20, descubre si te sobra plata o estás en déficit cada mes y multiplica por 12 tus fugas en gastos hormiga.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'Si tienes saldo libre positivo, envíalo con un clic a Salir de Deudas como abono extra. Si estás en déficit, recorta primero las fugas anuales que menos valor te aportan.',
        },
      ],
    },
    saveVsDebt: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Plata y tasas',
          title: 'Qué datos debes ingresar',
          body: 'Elige si tienes una prima o monto único o un aporte mensual, escribe el valor, la tasa de tu CDT o cuenta rentable y la tasa anual de tu deuda activa.',
        },
        {
          badge: 'Paso 2 · El duelo matemático',
          title: 'Qué calcula la herramienta por detrás',
          body: 'Proyecta cuánto rinde tu ahorro en ese plazo (ya descontando la retención del 4% sobre ganancias) frente a los intereses compuestos que dejas de pagar si abonas a la deuda.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'Si la deuda es más cara que lo que te paga el ahorro neto, el veredicto te muestra cuánta plata neta pierdes si no abonas primero a la deuda (cuidando siempre tu fondo básico).',
        },
      ],
    },
    selfBenefits: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Tu ingreso neto',
          title: 'Qué datos debes ingresar',
          body: 'Escribe cuánto te queda libre al mes en tu contrato OPS o freelance (ya después de pagar PILA), cuántos meses pasas sin contrato al año y cuántos días de descanso quieres.',
        },
        {
          badge: 'Paso 2 · Tus 3 bolsillos',
          title: 'Qué calcula la herramienta por detrás',
          body: 'Calcula el porcentaje exacto para armar tu Prima propia (8,33%), tus Vacaciones pagas proporcionales y tu colchón del Bache de Enero repartido entre los meses que sí trabajas.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'Apenas recibas tu pago mensual, mueve el total de bolsillos a una cajita separada y vive tranquilo con el "Sueldo real gastable" sin miedo a quedarte sin plata en enero.',
        },
      ],
    },
    amazonVsLocal: {
      title: '¿Cómo se usa esta herramienta? (en 3 pasos claros)',
      showLabel: 'Ver guía',
      hideLabel: 'Ocultar guía',
      steps: [
        {
          badge: 'Paso 1 · Precios y TRM',
          title: 'Qué datos debes ingresar',
          body: 'Escribe el precio del producto en Amazon USA (USD), ajusta la TRM del día, ingresa el precio en tienda colombiana (COP) y elige si aquí pagarías de contado o a 12/24 cuotas.',
        },
        {
          badge: 'Paso 2 · Regla aduanera',
          title: 'Qué calcula la herramienta por detrás',
          body: 'Si vale entre $35 y $200 USD aplica envío gratis elegible y 0% IVA/Arancel; si baja de $35 suma envío; si pasa de $200 estima 10% Arancel + 19% IVA y compara con las cuotas locales.',
        },
        {
          badge: 'Paso 3 · Tu decisión',
          title: 'Cómo interpretar el resultado',
          body: 'El veredicto te dice cuántos pesos te ahorras trayéndolo de EE. UU. o si te conviene comprarlo en Colombia por menor costo final tras impuestos y garantía directa inmediata.',
        },
      ],
    },
  },
}
