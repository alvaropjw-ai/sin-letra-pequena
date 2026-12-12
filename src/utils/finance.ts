export interface LoanCalculation {
  monthlyPayment: number
  totalPaid: number
  totalInterest: number
  monthlyRate: number
}

/**
 * Convierte una Tasa Efectiva Anual (E.A.) porcentual (ej. 28 para 28%)
 * en su tasa mensual vencida equivalente real: (1 + ea)^(1/12) - 1.
 */
export function eaToMonthlyRate(eaPercent: number): number {
  if (!Number.isFinite(eaPercent) || eaPercent <= 0) {
    return 0
  }

  const eaDecimal = eaPercent / 100
  return Math.pow(1 + eaDecimal, 1 / 12) - 1
}

/**
 * Convierte una tasa mensual vencida porcentual (ej. 14.8 para 14.8% a.m.)
 * a su tasa Efectiva Anual equivalente porcentual: ((1 + mv)^12 - 1) * 100.
 */
export function monthlyToEaRate(monthlyPercent: number): number {
  if (!Number.isFinite(monthlyPercent) || monthlyPercent <= 0) {
    return 0
  }

  const monthlyDecimal = monthlyPercent / 100
  return (Math.pow(1 + monthlyDecimal, 12) - 1) * 100
}

/**
 * Calcula la cuota mensual fija (sistema francés), el total pagado
 * y los intereses extra pagados al banco para un préstamo en COP.
 */
export function calculateLoan(
  amountCOP: number,
  months: number,
  eaPercent: number,
): LoanCalculation {
  if (
    !Number.isFinite(amountCOP) ||
    !Number.isFinite(months) ||
    amountCOP <= 0 ||
    months <= 0
  ) {
    return {
      monthlyPayment: 0,
      totalPaid: 0,
      totalInterest: 0,
      monthlyRate: 0,
    }
  }

  const normalizedMonths = Math.max(1, Math.round(months))
  const monthlyRate = eaToMonthlyRate(eaPercent)

  if (monthlyRate === 0) {
    return {
      monthlyPayment: amountCOP / normalizedMonths,
      totalPaid: amountCOP,
      totalInterest: 0,
      monthlyRate: 0,
    }
  }

  const monthlyPayment =
    (amountCOP * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -normalizedMonths))
  const totalPaid = monthlyPayment * normalizedMonths
  const totalInterest = Math.max(0, totalPaid - amountCOP)

  return {
    monthlyPayment,
    totalPaid,
    totalInterest,
    monthlyRate,
  }
}

export interface ExtraPaymentSimulation {
  newMonths: number
  monthsSaved: number
  interestSaved: number
}

/**
 * Simula mes a mes el impacto de hacer un abono extra fijo a capital cada mes
 * sobre la cuota mensual fija original.
 */
export function calculateExtraPayment(
  amountCOP: number,
  months: number,
  eaPercent: number,
  extraMonthlyCOP: number,
): ExtraPaymentSimulation {
  if (
    !Number.isFinite(amountCOP) ||
    !Number.isFinite(months) ||
    amountCOP <= 0 ||
    months <= 0
  ) {
    return {
      newMonths: 0,
      monthsSaved: 0,
      interestSaved: 0,
    }
  }

  const normalizedMonths = Math.max(1, Math.round(months))

  if (!Number.isFinite(extraMonthlyCOP) || extraMonthlyCOP <= 0) {
    return {
      newMonths: normalizedMonths,
      monthsSaved: 0,
      interestSaved: 0,
    }
  }

  const baseLoan = calculateLoan(amountCOP, normalizedMonths, eaPercent)
  const monthlyRate = baseLoan.monthlyRate
  const basePayment = baseLoan.monthlyPayment

  let balance = amountCOP
  let newMonths = 0
  let totalInterestWithExtra = 0

  while (balance > 0.01 && newMonths < normalizedMonths) {
    newMonths += 1
    const monthlyInterest = balance * monthlyRate
    totalInterestWithExtra += monthlyInterest

    const balanceWithInterest = balance + monthlyInterest
    const totalPaymentThisMonth = Math.min(
      balanceWithInterest,
      basePayment + extraMonthlyCOP,
    )
    balance = Math.max(0, balanceWithInterest - totalPaymentThisMonth)
  }

  const monthsSaved = Math.max(0, normalizedMonths - newMonths)
  const interestSaved = Math.max(
    0,
    baseLoan.totalInterest - totalInterestWithExtra,
  )

  return {
    newMonths,
    monthsSaved,
    interestSaved,
  }
}

const copNumberFormatter = new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
})

/**
 * Formatea un valor numérico a pesos colombianos sin decimales (ej. "$ 2.500.000").
 */
export function formatCOP(value: number): string {
  if (!Number.isFinite(value)) {
    return '$ 0'
  }

  const rounded = Math.round(value)
  const isNegative = rounded < 0
  const formatted = copNumberFormatter.format(Math.abs(rounded))

  return isNegative ? `-$ ${formatted}` : `$ ${formatted}`
}
