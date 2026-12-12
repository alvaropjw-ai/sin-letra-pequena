import { eaToMonthlyRate } from './finance'

export type PayoffStrategy = 'snowball' | 'avalanche'

export interface DebtItem {
  id: string
  name: string
  balanceCOP: number
  eaPercent: number
  minPaymentCOP: number
  termMonths?: number
}

export interface PayoffOrderItem {
  id: string
  name: string
  initialBalanceCOP: number
  eaPercent: number
  minPaymentCOP: number
  monthlyRate: number
  monthPaidOff: number | null
  interestPaid: number
  priorityRank: number
}

export interface MonthlyPayoffRow {
  monthNumber: number
  monthLabel: string
  totalPaid: number
  interestPaid: number
  principalPaid: number
  remainingBalance: number
  paidOffDebts: string[]
}

export interface DebtPayoffSimulation {
  strategy: PayoffStrategy
  totalMonths: number
  totalInterestPaid: number
  totalPaid: number
  baselineMonths: number
  baselineInterestPaid: number
  monthsSaved: number
  interestSaved: number
  payoffOrder: PayoffOrderItem[]
  attackPlan: PayoffOrderItem[]
  schedule: MonthlyPayoffRow[]
  totalMinimumPaymentCOP: number
  totalMonthlyCommitmentCOP: number
  reachedMaxMonths: boolean
  baselineReachedMaxMonths: boolean
}

function formatScheduleMonthLabel(
  baseDate: Date,
  monthOffset: number,
  locale: string,
): string {
  const target = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth() + monthOffset,
    1,
  )
  const raw = new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
  }).format(target)
  return raw.charAt(0).toUpperCase() + raw.slice(1)
}

export const MAX_SIMULATION_MONTHS = 360

interface MutableDebtState {
  id: string
  name: string
  initialBalanceCOP: number
  balance: number
  eaPercent: number
  minPaymentCOP: number
  monthlyRate: number
  interestPaid: number
  monthPaidOff: number | null
  paidOff: boolean
  priorityRank: number
}

function compareByStrategy(
  a: Pick<MutableDebtState, 'balance' | 'eaPercent'>,
  b: Pick<MutableDebtState, 'balance' | 'eaPercent'>,
  strategy: PayoffStrategy,
): number {
  if (strategy === 'avalanche') {
    if (Math.abs(b.eaPercent - a.eaPercent) > 1e-9) {
      return b.eaPercent - a.eaPercent
    }
    return a.balance - b.balance
  }

  if (Math.abs(a.balance - b.balance) > 0.01) {
    return a.balance - b.balance
  }
  return b.eaPercent - a.eaPercent
}

function simulateMinimumOnlyBaseline(debts: DebtItem[]): {
  months: number
  interestPaid: number
  reachedMaxMonths: boolean
} {
  const states = debts.map((debt) => ({
    balance: debt.balanceCOP,
    minPaymentCOP: debt.minPaymentCOP,
    monthlyRate: eaToMonthlyRate(debt.eaPercent),
  }))

  let months = 0
  let interestPaid = 0

  while (
    months < MAX_SIMULATION_MONTHS &&
    states.some((debt) => debt.balance > 0.01)
  ) {
    months += 1

    for (const debt of states) {
      if (debt.balance <= 0.01) continue

      const interest = debt.balance * debt.monthlyRate
      interestPaid += interest
      const balanceWithInterest = debt.balance + interest
      const payment = Math.min(balanceWithInterest, debt.minPaymentCOP)
      debt.balance = Math.max(0, balanceWithInterest - payment)
      if (debt.balance <= 0.01) {
        debt.balance = 0
      }
    }
  }

  return {
    months,
    interestPaid,
    reachedMaxMonths: states.some((debt) => debt.balance > 0.01),
  }
}

/**
 * Simula mes a mes el pago de múltiples deudas en pesos colombianos (COP),
 * convirtiendo cada tasa E.A. a M.V. real y comparando el método elegido
 * ('snowball' o 'avalanche') con aporte extra mensual y un posible abono único
 * en el mes 1 frente a pagar solo mínimos.
 */
export function simulateDebtPayoff(
  debts: DebtItem[],
  extraMonthlyCOP: number,
  strategy: PayoffStrategy,
  oneTimeExtraMonth1COP = 0,
  locale = 'es-CO',
): DebtPayoffSimulation {
  const validDebts = debts
    .filter(
      (debt) =>
        Number.isFinite(debt.balanceCOP) &&
        debt.balanceCOP > 0 &&
        Number.isFinite(debt.minPaymentCOP) &&
        debt.minPaymentCOP >= 0 &&
        Number.isFinite(debt.eaPercent) &&
        debt.eaPercent >= 0,
    )
    .map((debt) => ({
      ...debt,
      eaPercent: Math.max(0, debt.eaPercent),
      minPaymentCOP: Math.max(0, debt.minPaymentCOP),
    }))

  const safeExtra =
    Number.isFinite(extraMonthlyCOP) && extraMonthlyCOP > 0
      ? extraMonthlyCOP
      : 0
  const safeOneTimeExtra =
    Number.isFinite(oneTimeExtraMonth1COP) && oneTimeExtraMonth1COP > 0
      ? oneTimeExtraMonth1COP
      : 0

  if (validDebts.length === 0) {
    return {
      strategy,
      totalMonths: 0,
      totalInterestPaid: 0,
      totalPaid: 0,
      baselineMonths: 0,
      baselineInterestPaid: 0,
      monthsSaved: 0,
      interestSaved: 0,
      payoffOrder: [],
      attackPlan: [],
      schedule: [],
      totalMinimumPaymentCOP: 0,
      totalMonthlyCommitmentCOP: safeExtra,
      reachedMaxMonths: false,
      baselineReachedMaxMonths: false,
    }
  }

  const baseline = simulateMinimumOnlyBaseline(validDebts)

  const states: MutableDebtState[] = validDebts.map((debt) => ({
    id: debt.id,
    name: debt.name.trim() || 'Deuda sin nombre',
    initialBalanceCOP: debt.balanceCOP,
    balance: debt.balanceCOP,
    eaPercent: debt.eaPercent,
    minPaymentCOP: debt.minPaymentCOP,
    monthlyRate: eaToMonthlyRate(debt.eaPercent),
    interestPaid: 0,
    monthPaidOff: null,
    paidOff: false,
    priorityRank: 0,
  }))

  // Asigna el orden inicial de ataque este mes según la estrategia elegida
  const initialPriority = [...states].sort((a, b) =>
    compareByStrategy(a, b, strategy),
  )
  initialPriority.forEach((debt, index) => {
    debt.priorityRank = index + 1
  })

  const totalMinimumPaymentCOP = states.reduce(
    (sum, debt) => sum + debt.minPaymentCOP,
    0,
  )
  const totalMonthlyCommitmentCOP = totalMinimumPaymentCOP + safeExtra

  const liquidationQueue: MutableDebtState[] = []
  const schedule: MonthlyPayoffRow[] = []
  const scheduleBaseDate = new Date()
  let totalMonths = 0
  let totalInterestPaid = 0
  let totalPaid = 0

  while (
    totalMonths < MAX_SIMULATION_MONTHS &&
    states.some((debt) => !debt.paidOff)
  ) {
    totalMonths += 1
    let monthInterest = 0
    let monthPaid = 0
    const monthPaidOffDebts: string[] = []

    const markPaidOffIfSettled = (debt: MutableDebtState, month: number) => {
      if (debt.balance <= 0.01 && !debt.paidOff) {
        debt.balance = 0
        debt.paidOff = true
        debt.monthPaidOff = month
        liquidationQueue.push(debt)
        monthPaidOffDebts.push(debt.name)
      }
    }

    // 1. Causación mensual de intereses reales (E.A. -> M.V.)
    for (const debt of states) {
      if (debt.paidOff) continue
      const interest = debt.balance * debt.monthlyRate
      debt.interestPaid += interest
      totalInterestPaid += interest
      monthInterest += interest
      debt.balance += interest
    }

    // 2. Pago de cuotas mínimas obligatorias sobre deudas activas
    let remainingBudget = totalMonthlyCommitmentCOP
    for (const debt of states) {
      if (debt.paidOff) continue
      const payment = Math.min(debt.balance, debt.minPaymentCOP, remainingBudget)
      debt.balance = Math.max(0, debt.balance - payment)
      totalPaid += payment
      monthPaid += payment
      remainingBudget -= payment
      markPaidOffIfSettled(debt, totalMonths)
    }

    // 3. Cascada de aporte extra (+ abono único mes 1) + cuotas liberadas hacia la deuda prioritaria
    if (totalMonths === 1 && safeOneTimeExtra > 0) {
      remainingBudget += safeOneTimeExtra
    }

    if (remainingBudget > 0.01) {
      const activeTargets = states
        .filter((debt) => !debt.paidOff)
        .sort((a, b) => compareByStrategy(a, b, strategy))

      for (const target of activeTargets) {
        if (remainingBudget <= 0.01) break
        const extraPayment = Math.min(target.balance, remainingBudget)
        target.balance = Math.max(0, target.balance - extraPayment)
        totalPaid += extraPayment
        monthPaid += extraPayment
        remainingBudget -= extraPayment
        markPaidOffIfSettled(target, totalMonths)
      }
    }

    const remainingBalance = states.reduce((sum, debt) => sum + debt.balance, 0)
    schedule.push({
      monthNumber: totalMonths,
      monthLabel: formatScheduleMonthLabel(
        scheduleBaseDate,
        totalMonths,
        locale,
      ),
      totalPaid: monthPaid,
      interestPaid: monthInterest,
      principalPaid: Math.max(0, monthPaid - monthInterest),
      remainingBalance: remainingBalance <= 0.01 ? 0 : remainingBalance,
      paidOffDebts: monthPaidOffDebts,
    })
  }

  const reachedMaxMonths = states.some((debt) => !debt.paidOff)

  const toOrderItem = (debt: MutableDebtState): PayoffOrderItem => ({
    id: debt.id,
    name: debt.name,
    initialBalanceCOP: debt.initialBalanceCOP,
    eaPercent: debt.eaPercent,
    minPaymentCOP: debt.minPaymentCOP,
    monthlyRate: debt.monthlyRate,
    monthPaidOff: debt.monthPaidOff,
    interestPaid: debt.interestPaid,
    priorityRank: debt.priorityRank,
  })

  const remainingUnpaid = states
    .filter((debt) => !debt.paidOff)
    .sort((a, b) => a.priorityRank - b.priorityRank)

  const payoffOrder = [...liquidationQueue, ...remainingUnpaid].map(toOrderItem)
  const attackPlan = initialPriority.map(toOrderItem)

  const monthsSaved = Math.max(0, baseline.months - totalMonths)
  const interestSaved = Math.max(0, baseline.interestPaid - totalInterestPaid)

  return {
    strategy,
    totalMonths,
    totalInterestPaid,
    totalPaid,
    baselineMonths: baseline.months,
    baselineInterestPaid: baseline.interestPaid,
    monthsSaved,
    interestSaved,
    payoffOrder,
    attackPlan,
    schedule,
    totalMinimumPaymentCOP,
    totalMonthlyCommitmentCOP,
    reachedMaxMonths,
    baselineReachedMaxMonths: baseline.reachedMaxMonths,
  }
}
