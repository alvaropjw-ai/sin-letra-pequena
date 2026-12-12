import { eaToMonthlyRate } from './finance'

export type SaveVsDebtMode = 'lump-sum' | 'monthly'

/** Retención en la fuente referencial sobre rendimientos financieros en Colombia (4%) */
export const COLOMBIA_YIELD_WITHHOLDING_TAX_RATE = 0.04

export interface SaveVsDebtComparison {
  capitalCOP: number
  mode: SaveVsDebtMode
  months: number
  savingsEaPercent: number
  debtEaPercent: number
  totalContributed: number
  savingsGrossInterest: number
  savingsWithholdingTax: number
  savingsNetInterest: number
  savingsFinalBalance: number
  debtInterestAvoided: number
  netDifference: number
  netLossIfSaving: number
  netGainIfSaving: number
  winner: 'pay-debt' | 'save' | 'tie'
}

function sanitizePositive(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return value
}

function calculateMonthlyContributionsFutureValue(
  monthlyAmount: number,
  monthlyRate: number,
  months: number,
): number {
  if (monthlyAmount <= 0 || months <= 0) return 0
  if (monthlyRate <= 0) return monthlyAmount * months

  let balance = 0
  for (let m = 0; m < months; m += 1) {
    balance = (balance + monthlyAmount) * (1 + monthlyRate)
  }
  return balance
}

/**
 * Compara dos escenarios con el mismo dinero disponible:
 * - Escenario A: ahorrarlo en cuenta de alto rendimiento / CDT (descontando 4% de retención en la fuente sobre rendimientos).
 * - Escenario B: abonar ese mismo dinero a capital de una deuda activa con tasa `debtEaPercent`.
 */
export function compareSaveVsDebt(
  capitalCOP: number,
  savingsEaPercent: number,
  debtEaPercent: number,
  months: number,
  mode: SaveVsDebtMode = 'lump-sum',
): SaveVsDebtComparison {
  const cleanCapital = sanitizePositive(capitalCOP)
  const cleanSavingsEa = sanitizePositive(savingsEaPercent)
  const cleanDebtEa = sanitizePositive(debtEaPercent)
  const cleanMonths = Number.isFinite(months)
    ? Math.min(60, Math.max(1, Math.round(months)))
    : 12

  if (cleanCapital === 0) {
    return {
      capitalCOP: 0,
      mode,
      months: cleanMonths,
      savingsEaPercent: cleanSavingsEa,
      debtEaPercent: cleanDebtEa,
      totalContributed: 0,
      savingsGrossInterest: 0,
      savingsWithholdingTax: 0,
      savingsNetInterest: 0,
      savingsFinalBalance: 0,
      debtInterestAvoided: 0,
      netDifference: 0,
      netLossIfSaving: 0,
      netGainIfSaving: 0,
      winner: 'tie',
    }
  }

  const savingsMonthlyRate = eaToMonthlyRate(cleanSavingsEa)
  const debtMonthlyRate = eaToMonthlyRate(cleanDebtEa)

  let totalContributed: number
  let savingsGrossFinal: number
  let debtEquivalentFinal: number

  if (mode === 'monthly') {
    totalContributed = cleanCapital * cleanMonths
    savingsGrossFinal = calculateMonthlyContributionsFutureValue(
      cleanCapital,
      savingsMonthlyRate,
      cleanMonths,
    )
    debtEquivalentFinal = calculateMonthlyContributionsFutureValue(
      cleanCapital,
      debtMonthlyRate,
      cleanMonths,
    )
  } else {
    totalContributed = cleanCapital
    savingsGrossFinal = cleanCapital * Math.pow(1 + savingsMonthlyRate, cleanMonths)
    debtEquivalentFinal = cleanCapital * Math.pow(1 + debtMonthlyRate, cleanMonths)
  }

  const savingsGrossInterest = Math.max(0, savingsGrossFinal - totalContributed)
  const savingsWithholdingTax =
    savingsGrossInterest * COLOMBIA_YIELD_WITHHOLDING_TAX_RATE
  const savingsNetInterest = Math.max(
    0,
    savingsGrossInterest - savingsWithholdingTax,
  )
  const savingsFinalBalance = totalContributed + savingsNetInterest

  const debtInterestAvoided = Math.max(0, debtEquivalentFinal - totalContributed)

  const netDifference = savingsNetInterest - debtInterestAvoided
  const tolerance = 1

  let winner: SaveVsDebtComparison['winner'] = 'tie'
  if (netDifference < -tolerance) {
    winner = 'pay-debt'
  } else if (netDifference > tolerance) {
    winner = 'save'
  }

  return {
    capitalCOP: cleanCapital,
    mode,
    months: cleanMonths,
    savingsEaPercent: cleanSavingsEa,
    debtEaPercent: cleanDebtEa,
    totalContributed,
    savingsGrossInterest,
    savingsWithholdingTax,
    savingsNetInterest,
    savingsFinalBalance,
    debtInterestAvoided,
    netDifference,
    netLossIfSaving: Math.max(0, debtInterestAvoided - savingsNetInterest),
    netGainIfSaving: Math.max(0, savingsNetInterest - debtInterestAvoided),
    winner,
  }
}
