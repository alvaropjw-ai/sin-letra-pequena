export type ArlRiskLevel = 'I' | 'II' | 'III' | 'IV' | 'V'

export type OpsComparisonMode = 'ops' | 'payroll'

export interface ArlRiskOption {
  level: ArlRiskLevel
  rate: number
  percentLabel: string
}

/** Valor referencial vigente del SMMLV en Colombia (2026) */
export const COLOMBIA_SMMLV_2026 = 1_750_905

export const COLOMBIA_PAYROLL_CONSTANTS = {
  smmlvYear: 2026,
  smmlvCOP: COLOMBIA_SMMLV_2026,
  opsIbcRatio: 0.4,
  opsHealthRate: 0.125,
  opsPensionRate: 0.16,
  payrollEmployeeHealthRate: 0.04,
  payrollEmployeePensionRate: 0.04,
  payrollPrimaRate: 0.0833,
  payrollCesantiasRate: 0.0833,
  payrollInteresesCesantiasRate: 0.01,
  payrollVacacionesRate: 0.0417,
} as const

export const ARL_RISK_OPTIONS: readonly ArlRiskOption[] = [
  { level: 'I', rate: 0.00522, percentLabel: '0,522%' },
  { level: 'II', rate: 0.01044, percentLabel: '1,044%' },
  { level: 'III', rate: 0.02436, percentLabel: '2,436%' },
  { level: 'IV', rate: 0.0435, percentLabel: '4,350%' },
  { level: 'V', rate: 0.0696, percentLabel: '6,960%' },
]

export interface OpsBreakdown {
  grossIncome: number
  rawIbc: number
  ibc: number
  ibcFloorApplied: boolean
  health: number
  pension: number
  arl: number
  arlRate: number
  totalPila: number
  netIncome: number
  effectiveRetentionPercent: number
}

export interface PayrollBreakdown {
  grossSalary: number
  employeeHealth: number
  employeePension: number
  totalEmployeeDeductions: number
  netMonthlySalary: number
  prima: number
  cesantias: number
  interesesCesantias: number
  vacaciones: number
  totalSocialBenefits: number
  totalRealMonthlyValue: number
  realMultiplier: number
}

export interface OpsVsPayrollComparison {
  mode: OpsComparisonMode
  arlLevel: ArlRiskLevel
  smmlvCOP: number
  /** Escenario evaluado como oferta principal según el modo activo */
  activeOps: OpsBreakdown
  activePayroll: PayrollBreakdown
  /** Comparación directa asumiendo el mismo monto nominal en la otra modalidad */
  sameNominalOps: OpsBreakdown
  sameNominalPayroll: PayrollBreakdown
  /** Diferencia mensual en valor real a favor de Nómina a igual monto nominal */
  sameNominalDifference: number
  /** Diferencia porcentual que exige OPS sobre Nómina para igualar el paquete real */
  opsPremiumOverPayrollPercent: number
}

export function getArlRate(level: ArlRiskLevel): number {
  const match = ARL_RISK_OPTIONS.find((item) => item.level === level)
  return match ? match.rate : ARL_RISK_OPTIONS[0].rate
}

function sanitizeAmount(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return value
}

/**
 * Calcula el desglose mensual real de un contrato por Prestación de Servicios (OPS)
 * en Colombia: IBC del 40% con piso mínimo de 1 SMMLV, Salud 12.5%, Pensión 16% y ARL.
 */
export function calculateOpsBreakdown(
  grossIncomeCOP: number,
  arlLevel: ArlRiskLevel = 'I',
  smmlvCOP: number = COLOMBIA_SMMLV_2026,
): OpsBreakdown {
  const grossIncome = sanitizeAmount(grossIncomeCOP)
  const arlRate = getArlRate(arlLevel)

  if (grossIncome === 0) {
    return {
      grossIncome: 0,
      rawIbc: 0,
      ibc: 0,
      ibcFloorApplied: false,
      health: 0,
      pension: 0,
      arl: 0,
      arlRate,
      totalPila: 0,
      netIncome: 0,
      effectiveRetentionPercent: 0,
    }
  }

  const rawIbc = grossIncome * COLOMBIA_PAYROLL_CONSTANTS.opsIbcRatio
  const ibcFloorApplied = rawIbc < smmlvCOP
  const ibc = Math.max(rawIbc, smmlvCOP)

  const health = ibc * COLOMBIA_PAYROLL_CONSTANTS.opsHealthRate
  const pension = ibc * COLOMBIA_PAYROLL_CONSTANTS.opsPensionRate
  const arl = ibc * arlRate
  const totalPila = health + pension + arl
  const netIncome = grossIncome - totalPila
  const effectiveRetentionPercent = (totalPila / grossIncome) * 100

  return {
    grossIncome,
    rawIbc,
    ibc,
    ibcFloorApplied,
    health,
    pension,
    arl,
    arlRate,
    totalPila,
    netIncome,
    effectiveRetentionPercent,
  }
}

/**
 * Calcula el salario neto en cuenta (descuentos 4% salud + 4% pensión) y el valor real
 * mensual equivalente sumando prestaciones sociales de ley en Colombia (21.83%).
 */
export function calculatePayrollBreakdown(
  grossSalaryCOP: number,
): PayrollBreakdown {
  const grossSalary = sanitizeAmount(grossSalaryCOP)
  const benefitsRate =
    COLOMBIA_PAYROLL_CONSTANTS.payrollPrimaRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollCesantiasRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollInteresesCesantiasRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollVacacionesRate
  const employeeDeductionRate =
    COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeeHealthRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeePensionRate
  const realMultiplier = 1 - employeeDeductionRate + benefitsRate

  if (grossSalary === 0) {
    return {
      grossSalary: 0,
      employeeHealth: 0,
      employeePension: 0,
      totalEmployeeDeductions: 0,
      netMonthlySalary: 0,
      prima: 0,
      cesantias: 0,
      interesesCesantias: 0,
      vacaciones: 0,
      totalSocialBenefits: 0,
      totalRealMonthlyValue: 0,
      realMultiplier,
    }
  }

  const employeeHealth =
    grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeeHealthRate
  const employeePension =
    grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeePensionRate
  const totalEmployeeDeductions = employeeHealth + employeePension
  const netMonthlySalary = grossSalary - totalEmployeeDeductions

  const prima = grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollPrimaRate
  const cesantias =
    grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollCesantiasRate
  const interesesCesantias =
    grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollInteresesCesantiasRate
  const vacaciones =
    grossSalary * COLOMBIA_PAYROLL_CONSTANTS.payrollVacacionesRate
  const totalSocialBenefits =
    prima + cesantias + interesesCesantias + vacaciones
  const totalRealMonthlyValue = netMonthlySalary + totalSocialBenefits

  return {
    grossSalary,
    employeeHealth,
    employeePension,
    totalEmployeeDeductions,
    netMonthlySalary,
    prima,
    cesantias,
    interesesCesantias,
    vacaciones,
    totalSocialBenefits,
    totalRealMonthlyValue,
    realMultiplier,
  }
}

/**
 * Calcula cuánto debe facturarse en OPS bruto para que el ingreso neto real al bolsillo
 * iguale exactamente `targetRealMonthlyCOP`, respetando el piso mínimo de 1 SMMLV en el IBC.
 */
export function findEquivalentOpsGross(
  targetRealMonthlyCOP: number,
  arlLevel: ArlRiskLevel = 'I',
  smmlvCOP: number = COLOMBIA_SMMLV_2026,
): number {
  const target = sanitizeAmount(targetRealMonthlyCOP)
  if (target === 0) return 0

  const pilaRate =
    COLOMBIA_PAYROLL_CONSTANTS.opsHealthRate +
    COLOMBIA_PAYROLL_CONSTANTS.opsPensionRate +
    getArlRate(arlLevel)
  const netFactorAboveFloor = 1 - COLOMBIA_PAYROLL_CONSTANTS.opsIbcRatio * pilaRate

  const thresholdGross = smmlvCOP / COLOMBIA_PAYROLL_CONSTANTS.opsIbcRatio
  const netAtThreshold = thresholdGross * netFactorAboveFloor

  if (target >= netAtThreshold) {
    return target / netFactorAboveFloor
  }

  return target + smmlvCOP * pilaRate
}

/**
 * Calcula qué salario bruto mensual en Nómina produce un paquete real mensual
 * (neto en cuenta + prestaciones sociales) igual a `targetRealMonthlyCOP`.
 */
export function findEquivalentPayrollGross(targetRealMonthlyCOP: number): number {
  const target = sanitizeAmount(targetRealMonthlyCOP)
  if (target === 0) return 0

  const employeeDeductionRate =
    COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeeHealthRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollEmployeePensionRate
  const benefitsRate =
    COLOMBIA_PAYROLL_CONSTANTS.payrollPrimaRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollCesantiasRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollInteresesCesantiasRate +
    COLOMBIA_PAYROLL_CONSTANTS.payrollVacacionesRate
  const realMultiplier = 1 - employeeDeductionRate + benefitsRate

  return target / realMultiplier
}

/**
 * Compara una oferta mensual en OPS o en Nómina entregando:
 * 1) El par equivalente exacto (mismo valor real mensual).
 * 2) La comparación directa si el mismo monto nominal fuera pagado en la otra modalidad.
 */
export function compareOpsVsPayroll(
  mode: OpsComparisonMode,
  inputGrossCOP: number,
  arlLevel: ArlRiskLevel = 'I',
  smmlvCOP: number = COLOMBIA_SMMLV_2026,
): OpsVsPayrollComparison {
  const cleanGross = sanitizeAmount(inputGrossCOP)

  const sameNominalOps = calculateOpsBreakdown(cleanGross, arlLevel, smmlvCOP)
  const sameNominalPayroll = calculatePayrollBreakdown(cleanGross)
  const sameNominalDifference =
    sameNominalPayroll.totalRealMonthlyValue - sameNominalOps.netIncome

  let activeOps: OpsBreakdown
  let activePayroll: PayrollBreakdown

  if (mode === 'ops') {
    activeOps = sameNominalOps
    const eqPayrollGross =
      activeOps.netIncome > 0
        ? findEquivalentPayrollGross(activeOps.netIncome)
        : 0
    activePayroll = calculatePayrollBreakdown(eqPayrollGross)
  } else {
    activePayroll = sameNominalPayroll
    const eqOpsGross =
      activePayroll.totalRealMonthlyValue > 0
        ? findEquivalentOpsGross(
            activePayroll.totalRealMonthlyValue,
            arlLevel,
            smmlvCOP,
          )
        : 0
    activeOps = calculateOpsBreakdown(eqOpsGross, arlLevel, smmlvCOP)
  }

  const opsPremiumOverPayrollPercent =
    activePayroll.grossSalary > 0
      ? ((activeOps.grossIncome - activePayroll.grossSalary) /
          activePayroll.grossSalary) *
        100
      : 0

  return {
    mode,
    arlLevel,
    smmlvCOP,
    activeOps,
    activePayroll,
    sameNominalOps,
    sameNominalPayroll,
    sameNominalDifference,
    opsPremiumOverPayrollPercent,
  }
}
