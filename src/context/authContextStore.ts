import { createContext, useContext } from 'react'
import type { RatePeriod } from '../data/bankRates'
import type { CurrencyCode, Language } from '../i18n'
import type { ExpenseGroupId, IncomeFrequency } from '../utils/budgetAnalyzer'
import type { ArlRiskLevel, OpsComparisonMode } from '../utils/colombiaPayroll'
import type { PayoffStrategy } from '../utils/debtPayoff'
import type { SaveVsDebtMode } from '../utils/saveVsDebt'
import type { LocalPaymentOption } from '../utils/amazonImportCalc'

export type PlanType =
  | 'calculator'
  | 'debt-payoff'
  | 'ops-vs-payroll'
  | 'expense-radiography'
  | 'save-vs-debt'
  | 'self-benefits'
  | 'amazon-vs-local'

export interface CalculatorPlanPayload {
  amountInput: string
  months: number
  rateInput: string
  ratePeriod: RatePeriod
  extraMonthlyInput: string
  selectedEntityId: string
  monthlyPayment: number
  totalInterest: number
}

export interface DebtPayoffPlanRow {
  id: string
  name: string
  balanceInput: string
  eaInput: string
  ratePeriod: RatePeriod
  minPaymentInput: string
  termMonthsInput?: string
  selectedEntityId?: string
}

export interface DebtPayoffPlanPayload {
  strategy: PayoffStrategy
  extraMonthlyInput: string
  oneTimeExtraInput?: string
  rows: DebtPayoffPlanRow[]
  totalMonths: number
  interestSaved: number
  totalDebt: number
}

export interface OpsVsPayrollPlanPayload {
  mode: OpsComparisonMode
  amountInput: string
  arlLevel: ArlRiskLevel
  opsGross: number
  opsNet: number
  payrollGross: number
  payrollRealValue: number
}

export interface ExpenseRadiographyPlanRow {
  id: string
  group: ExpenseGroupId
  label: string
  amountInput: string
  isAntExpense?: boolean
  isCustom?: boolean
}

export interface ExpenseRadiographyPlanPayload {
  incomeInput: string
  incomeFrequency: IncomeFrequency
  rows: ExpenseRadiographyPlanRow[]
  monthlyNetIncome: number
  totalExpenses: number
  freeSurplus: number
  annualLifestyleLeak: number
}

export interface SaveVsDebtPlanPayload {
  mode: SaveVsDebtMode
  capitalInput: string
  savingsEaInput: string
  debtEaInput: string
  months: number
  savingsNetInterest: number
  debtInterestAvoided: number
  netDifference: number
}

export interface SelfBenefitsPlanPayload {
  incomeInput: string
  uncoveredMonths: number
  vacationDays: number
  totalReserveMonthly: number
  spendableMonthlySalary: number
}

export interface AmazonVsLocalPlanPayload {
  amazonUsdInput: string
  trmInput: string
  shippingUsdInput: string
  localCopInput: string
  localPaymentOption: LocalPaymentOption
  localEaInput: string
  amazonTotalCop: number
  selectedLocalTotalCop: number
  differenceCop: number
}

export interface SavedPlan {
  id: string
  userId: string
  type: PlanType
  name: string
  entityName?: string
  rateSummary: string
  currency: CurrencyCode
  language: Language
  createdAt: string
  calculatorData?: CalculatorPlanPayload
  debtPayoffData?: DebtPayoffPlanPayload
  opsVsPayrollData?: OpsVsPayrollPlanPayload
  expenseRadiographyData?: ExpenseRadiographyPlanPayload
  saveVsDebtData?: SaveVsDebtPlanPayload
  selfBenefitsData?: SelfBenefitsPlanPayload
  amazonVsLocalData?: AmazonVsLocalPlanPayload
}

export interface NewSavedPlanInput {
  type: PlanType
  name: string
  entityName?: string
  rateSummary: string
  currency: CurrencyCode
  language: Language
  calculatorData?: CalculatorPlanPayload
  debtPayoffData?: DebtPayoffPlanPayload
  opsVsPayrollData?: OpsVsPayrollPlanPayload
  expenseRadiographyData?: ExpenseRadiographyPlanPayload
  saveVsDebtData?: SaveVsDebtPlanPayload
  selfBenefitsData?: SelfBenefitsPlanPayload
  amazonVsLocalData?: AmazonVsLocalPlanPayload
}

export interface AuthUser {
  id: string
  email: string
  name: string
  mode: 'supabase' | 'local'
}

export interface AuthActionResult {
  errorCode?:
    | 'invalid-email'
    | 'password-length'
    | 'wrong-credentials'
    | 'email-exists'
    | 'unknown'
  errorMessage?: string
  needsConfirmation?: boolean
  isLocalFallback?: boolean
}

export interface AuthContextValue {
  user: AuthUser | null
  isLoading: boolean
  isSyncingPlans: boolean
  isSupabaseEnabled: boolean
  isAuthModalOpen: boolean
  isPasswordRecovery: boolean
  openAuthModal: () => void
  closeAuthModal: () => void
  signIn: (email: string, password: string) => Promise<AuthActionResult>
  signUp: (
    email: string,
    password: string,
    name?: string,
  ) => Promise<AuthActionResult>
  requestPasswordReset: (email: string) => Promise<AuthActionResult>
  updateRecoveredPassword: (newPassword: string) => Promise<AuthActionResult>
  clearPasswordRecovery: () => void
  signOut: () => Promise<void>
  savedPlans: SavedPlan[]
  savePlan: (plan: NewSavedPlanInput) => Promise<SavedPlan>
  deletePlan: (planId: string) => Promise<void>
  refreshPlans: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
