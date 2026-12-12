export type ExpenseGroupId = 'essentials' | 'debts' | 'lifestyle'

export type IncomeFrequency = 'monthly' | 'biweekly'

export interface BudgetExpenseItem {
  id: string
  group: ExpenseGroupId
  label: string
  monthlyAmount: number
  isAntExpense?: boolean
  isCustom?: boolean
}

export interface GroupSummary {
  group: ExpenseGroupId
  total: number
  percentOfIncome: number
  percentOfExpenses: number
  benchmarkPercent: number
}

export type BudgetHealthStatus = 'empty' | 'healthy' | 'tight' | 'deficit'

export interface BudgetAnalysisResult {
  rawIncome: number
  incomeFrequency: IncomeFrequency
  monthlyNetIncome: number
  essentialsTotal: number
  debtsTotal: number
  lifestyleTotal: number
  antExpensesMonthly: number
  totalExpenses: number
  freeSurplus: number
  isDeficit: boolean
  deficitAmount: number
  totalExpensesPercentOfIncome: number
  surplusPercentOfIncome: number
  annualLifestyleLeak: number
  annualAntExpensesLeak: number
  groups: Record<ExpenseGroupId, GroupSummary>
  healthStatus: BudgetHealthStatus
}

export const BUDGET_GROUP_BENCHMARKS: Record<ExpenseGroupId, number> = {
  essentials: 50,
  lifestyle: 30,
  debts: 20,
}

function sanitizePositive(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return value
}

/**
 * Convierte el ingreso neto ingresado (mensual o quincenal) a su equivalente mensual.
 */
export function normalizeMonthlyIncome(
  rawIncome: number,
  frequency: IncomeFrequency,
): number {
  const clean = sanitizePositive(rawIncome)
  return frequency === 'biweekly' ? clean * 2 : clean
}

/**
 * Analiza el presupuesto mensual clasificado en Esenciales, Deudas y Estilo de Vida/Hormiga,
 * calculando el dinero libre real, porcentajes sobre ingreso y proyección anual de fugas.
 */
export function analyzeBudget(
  rawIncome: number,
  incomeFrequency: IncomeFrequency,
  items: readonly BudgetExpenseItem[],
): BudgetAnalysisResult {
  const cleanRawIncome = sanitizePositive(rawIncome)
  const monthlyNetIncome = normalizeMonthlyIncome(
    cleanRawIncome,
    incomeFrequency,
  )

  let essentialsTotal = 0
  let debtsTotal = 0
  let lifestyleTotal = 0
  let antExpensesMonthly = 0

  for (const item of items) {
    const amount = sanitizePositive(item.monthlyAmount)
    if (item.group === 'essentials') {
      essentialsTotal += amount
    } else if (item.group === 'debts') {
      debtsTotal += amount
    } else {
      lifestyleTotal += amount
      if (item.isAntExpense ?? true) {
        antExpensesMonthly += amount
      }
    }
  }

  const totalExpenses = essentialsTotal + debtsTotal + lifestyleTotal
  const freeSurplus = monthlyNetIncome - totalExpenses
  const isDeficit = monthlyNetIncome > 0 && freeSurplus < 0
  const deficitAmount = freeSurplus < 0 ? Math.abs(freeSurplus) : 0

  const pctOfIncome = (value: number): number =>
    monthlyNetIncome > 0 ? (value / monthlyNetIncome) * 100 : 0
  const pctOfExpenses = (value: number): number =>
    totalExpenses > 0 ? (value / totalExpenses) * 100 : 0

  const groups: Record<ExpenseGroupId, GroupSummary> = {
    essentials: {
      group: 'essentials',
      total: essentialsTotal,
      percentOfIncome: pctOfIncome(essentialsTotal),
      percentOfExpenses: pctOfExpenses(essentialsTotal),
      benchmarkPercent: BUDGET_GROUP_BENCHMARKS.essentials,
    },
    debts: {
      group: 'debts',
      total: debtsTotal,
      percentOfIncome: pctOfIncome(debtsTotal),
      percentOfExpenses: pctOfExpenses(debtsTotal),
      benchmarkPercent: BUDGET_GROUP_BENCHMARKS.debts,
    },
    lifestyle: {
      group: 'lifestyle',
      total: lifestyleTotal,
      percentOfIncome: pctOfIncome(lifestyleTotal),
      percentOfExpenses: pctOfExpenses(lifestyleTotal),
      benchmarkPercent: BUDGET_GROUP_BENCHMARKS.lifestyle,
    },
  }

  const totalExpensesPercentOfIncome = pctOfIncome(totalExpenses)
  const surplusPercentOfIncome =
    freeSurplus > 0 ? pctOfIncome(freeSurplus) : 0

  let healthStatus: BudgetHealthStatus = 'empty'
  if (monthlyNetIncome > 0 || totalExpenses > 0) {
    if (freeSurplus < 0) {
      healthStatus = 'deficit'
    } else if (
      surplusPercentOfIncome >= 10 &&
      groups.essentials.percentOfIncome <= 55 &&
      groups.debts.percentOfIncome <= 25
    ) {
      healthStatus = 'healthy'
    } else {
      healthStatus = 'tight'
    }
  }

  return {
    rawIncome: cleanRawIncome,
    incomeFrequency,
    monthlyNetIncome,
    essentialsTotal,
    debtsTotal,
    lifestyleTotal,
    antExpensesMonthly,
    totalExpenses,
    freeSurplus,
    isDeficit,
    deficitAmount,
    totalExpensesPercentOfIncome,
    surplusPercentOfIncome,
    annualLifestyleLeak: lifestyleTotal * 12,
    annualAntExpensesLeak: antExpensesMonthly * 12,
    groups,
    healthStatus,
  }
}
