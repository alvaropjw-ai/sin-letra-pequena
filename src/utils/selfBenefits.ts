export const PRIMA_MONTHLY_RATE = 0.0833
export const STANDARD_VACATION_DAYS_YEAR = 15
export const COLOMBIA_COMMERCIAL_YEAR_DAYS = 360

export interface SelfBenefitsBreakdown {
  monthlyNetIncome: number
  uncoveredMonthsPerYear: number
  workedMonthsPerYear: number
  vacationDaysPerYear: number
  primaMonthly: number
  primaPercent: number
  primaHalfYearPayout: number
  vacationMonthly: number
  vacationPercent: number
  vacationAnnualReserve: number
  januaryGapMonthly: number
  januaryGapPercent: number
  januaryGapTargetReserve: number
  totalReserveMonthly: number
  totalReservePercent: number
  spendableMonthlySalary: number
  spendablePercent: number
}

function sanitizePositive(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return value
}

/**
 * Calcula cuánto debe apartar mensualmente un trabajador independiente o por OPS
 * en tres bolsillos (Prima propia 8.33%, Vacaciones pagas proporcionales y Bache de Enero)
 * frente a su sueldo real gastable cada mes.
 */
export function calculateSelfBenefits(
  monthlyNetIncomeCOP: number,
  uncoveredMonthsPerYear: number,
  vacationDaysPerYear: number,
): SelfBenefitsBreakdown {
  const cleanIncome = sanitizePositive(monthlyNetIncomeCOP)
  const uncoveredMonths = Number.isFinite(uncoveredMonthsPerYear)
    ? Math.min(3, Math.max(1, Math.round(uncoveredMonthsPerYear)))
    : 1
  const workedMonths = 12 - uncoveredMonths
  const cleanVacationDays = Number.isFinite(vacationDaysPerYear)
    ? Math.min(45, Math.max(0, Math.round(vacationDaysPerYear)))
    : STANDARD_VACATION_DAYS_YEAR

  const primaRate = PRIMA_MONTHLY_RATE
  const vacationRate = cleanVacationDays / COLOMBIA_COMMERCIAL_YEAR_DAYS
  const januaryGapRate = uncoveredMonths / workedMonths

  if (cleanIncome === 0) {
    return {
      monthlyNetIncome: 0,
      uncoveredMonthsPerYear: uncoveredMonths,
      workedMonthsPerYear: workedMonths,
      vacationDaysPerYear: cleanVacationDays,
      primaMonthly: 0,
      primaPercent: primaRate * 100,
      primaHalfYearPayout: 0,
      vacationMonthly: 0,
      vacationPercent: vacationRate * 100,
      vacationAnnualReserve: 0,
      januaryGapMonthly: 0,
      januaryGapPercent: januaryGapRate * 100,
      januaryGapTargetReserve: 0,
      totalReserveMonthly: 0,
      totalReservePercent: (primaRate + vacationRate + januaryGapRate) * 100,
      spendableMonthlySalary: 0,
      spendablePercent: Math.max(
        0,
        100 - (primaRate + vacationRate + januaryGapRate) * 100,
      ),
    }
  }

  const primaMonthly = cleanIncome * primaRate
  const primaHalfYearPayout = primaMonthly * 6

  const vacationMonthly = cleanIncome * vacationRate
  const vacationAnnualReserve = vacationMonthly * 12

  const januaryGapTargetReserve = cleanIncome * uncoveredMonths
  const januaryGapMonthly = januaryGapTargetReserve / workedMonths

  const totalReserveMonthly =
    primaMonthly + vacationMonthly + januaryGapMonthly
  const totalReservePercent = (totalReserveMonthly / cleanIncome) * 100
  const spendableMonthlySalary = Math.max(0, cleanIncome - totalReserveMonthly)
  const spendablePercent = Math.max(0, 100 - totalReservePercent)

  return {
    monthlyNetIncome: cleanIncome,
    uncoveredMonthsPerYear: uncoveredMonths,
    workedMonthsPerYear: workedMonths,
    vacationDaysPerYear: cleanVacationDays,
    primaMonthly,
    primaPercent: primaRate * 100,
    primaHalfYearPayout,
    vacationMonthly,
    vacationPercent: vacationRate * 100,
    vacationAnnualReserve,
    januaryGapMonthly,
    januaryGapPercent: januaryGapRate * 100,
    januaryGapTargetReserve,
    totalReserveMonthly,
    totalReservePercent,
    spendableMonthlySalary,
    spendablePercent,
  }
}
