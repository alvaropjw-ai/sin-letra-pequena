import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  ArrowRight,
  BadgeDollarSign,
  BookmarkCheck,
  Briefcase,
  Calculator,
  Calendar,
  Cloud,
  HardDrive,
  LogIn,
  PieChart,
  PiggyBank,
  Printer,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react'
import { useAuth, type SavedPlan } from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import type { CurrencyCode } from '../i18n'
import { simulateDebtPayoff, type DebtItem } from '../utils/debtPayoff'
import { trackEvent } from '../utils/analytics'
import { calculateExtraPayment, monthlyToEaRate } from '../utils/finance'
import type { ActiveView } from './Navbar'

interface MyPlanSectionProps {
  onLoadPlan: (plan: SavedPlan) => void
  onNavigateView: (view: ActiveView) => void
}

interface PrintablePlanMetrics {
  termLabel: string
  paymentLabel: string
  interestLabel: string
  savingsLabel: string
  contextDetail: string
}

function parseDigits(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function parseRate(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw.replace(',', '.'))
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function formatSavedDate(isoDate: string, locale: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed)
}

function formatReportDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function MyPlanSection({
  onLoadPlan,
  onNavigateView,
}: MyPlanSectionProps) {
  const { t, formatCurrency } = useLanguage()
  const { user, isSyncingPlans, openAuthModal, savedPlans, deletePlan } =
    useAuth()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [printTargetId, setPrintTargetId] = useState<string | null>(null)
  const [reportGeneratedAt, setReportGeneratedAt] = useState<Date>(
    () => new Date(),
  )

  useEffect(() => {
    function handleAfterPrint() {
      setPrintTargetId(null)
    }

    window.addEventListener('afterprint', handleAfterPrint)
    return () => window.removeEventListener('afterprint', handleAfterPrint)
  }, [])

  const plansToPrint = useMemo(() => {
    if (!printTargetId) return savedPlans
    const match = savedPlans.filter((plan) => plan.id === printTargetId)
    return match.length > 0 ? match : savedPlans
  }, [printTargetId, savedPlans])

  function handlePrint(planId: string | null) {
    trackEvent('export_pdf', {
      scope: planId ? 'single' : 'all',
      plans_count: planId ? 1 : savedPlans.length,
    })
    flushSync(() => {
      setPrintTargetId(planId)
      setReportGeneratedAt(new Date())
    })
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  function buildPrintableMetrics(
    plan: SavedPlan,
    currencyFormatter: (amount: number, override?: CurrencyCode) => string,
  ): PrintablePlanMetrics {
    if (plan.type === 'calculator' && plan.calculatorData) {
      const data = plan.calculatorData
      const amountValue = parseDigits(data.amountInput)
      const rawRate = parseRate(data.rateInput)
      const eaPercent =
        data.ratePeriod === 'monthly' ? monthlyToEaRate(rawRate) : rawRate
      const extraMonthlyValue = parseDigits(data.extraMonthlyInput)

      const extraSim =
        extraMonthlyValue > 0 && amountValue > 0
          ? calculateExtraPayment(
              amountValue,
              data.months,
              eaPercent,
              extraMonthlyValue,
            )
          : null

      return {
        termLabel: `${data.months} ${t.myPlan.monthsSuffix}`,
        paymentLabel: currencyFormatter(data.monthlyPayment, plan.currency),
        interestLabel: currencyFormatter(data.totalInterest, plan.currency),
        savingsLabel:
          extraSim && extraSim.interestSaved > 0
            ? currencyFormatter(extraSim.interestSaved, plan.currency)
            : t.myPlan.printNoSavings,
        contextDetail: `${t.myPlan.printAmountLabel}: ${currencyFormatter(amountValue, plan.currency)}`,
      }
    }

    if (plan.type === 'debt-payoff' && plan.debtPayoffData) {
      const data = plan.debtPayoffData
      const parsedDebts: DebtItem[] = data.rows.map((row) => {
        const rawRate = parseRate(row.eaInput)
        const eaPercent =
          row.ratePeriod === 'monthly' ? monthlyToEaRate(rawRate) : rawRate
        return {
          id: row.id,
          name: row.name,
          balanceCOP: parseDigits(row.balanceInput),
          eaPercent,
          minPaymentCOP: parseDigits(row.minPaymentInput),
        }
      })

      const extraMonthly = parseDigits(data.extraMonthlyInput)
      const oneTimeExtra = parseDigits(data.oneTimeExtraInput ?? '')
      const simulation = simulateDebtPayoff(
        parsedDebts,
        extraMonthly,
        data.strategy,
        oneTimeExtra,
      )
      const strategyLabel =
        data.strategy === 'avalanche'
          ? t.debtPayoff.avalancheName
          : t.debtPayoff.snowballName

      return {
        termLabel: `${data.totalMonths} ${t.myPlan.monthsSuffix}`,
        paymentLabel: currencyFormatter(
          simulation.totalMonthlyCommitmentCOP,
          plan.currency,
        ),
        interestLabel: currencyFormatter(
          simulation.totalInterestPaid,
          plan.currency,
        ),
        savingsLabel:
          data.interestSaved > 0
            ? currencyFormatter(data.interestSaved, plan.currency)
            : t.myPlan.printNoSavings,
        contextDetail: `${t.myPlan.printStrategyLabel}: ${strategyLabel} · ${currencyFormatter(data.totalDebt, plan.currency)}`,
      }
    }

    if (plan.type === 'ops-vs-payroll' && plan.opsVsPayrollData) {
      const data = plan.opsVsPayrollData
      const offerLabel =
        data.mode === 'ops'
          ? t.myPlan.printOpsOfferLabel
          : t.myPlan.printPayrollOfferLabel
      const baseOfferValue =
        data.mode === 'ops' ? data.opsGross : data.payrollGross

      return {
        termLabel: `ARL ${data.arlLevel}`,
        paymentLabel: currencyFormatter(data.opsNet, 'COP'),
        interestLabel: currencyFormatter(data.payrollRealValue, 'COP'),
        savingsLabel: currencyFormatter(
          Math.max(0, data.payrollRealValue - data.opsNet),
          'COP',
        ),
        contextDetail: `${offerLabel}: ${currencyFormatter(baseOfferValue, 'COP')}`,
      }
    }

    if (plan.type === 'expense-radiography' && plan.expenseRadiographyData) {
      const data = plan.expenseRadiographyData
      return {
        termLabel:
          data.incomeFrequency === 'biweekly'
            ? t.expenseRadiography.frequencyBiweekly
            : t.expenseRadiography.frequencyMonthly,
        paymentLabel: currencyFormatter(data.totalExpenses, plan.currency),
        interestLabel: currencyFormatter(data.annualLifestyleLeak, plan.currency),
        savingsLabel: currencyFormatter(data.freeSurplus, plan.currency),
        contextDetail: `${t.myPlan.printRadiographyIncomeLabel}: ${currencyFormatter(data.monthlyNetIncome, plan.currency)}`,
      }
    }

    if (plan.type === 'save-vs-debt' && plan.saveVsDebtData) {
      const data = plan.saveVsDebtData
      const capitalVal = parseDigits(data.capitalInput)
      return {
        termLabel: `${data.months} ${t.myPlan.monthsSuffix}`,
        paymentLabel: currencyFormatter(data.savingsNetInterest, plan.currency),
        interestLabel: currencyFormatter(data.debtInterestAvoided, plan.currency),
        savingsLabel: currencyFormatter(Math.abs(data.netDifference), plan.currency),
        contextDetail: `${t.myPlan.printSaveVsDebtCapitalLabel}: ${currencyFormatter(capitalVal, plan.currency)}`,
      }
    }

    if (plan.type === 'self-benefits' && plan.selfBenefitsData) {
      const data = plan.selfBenefitsData
      const incomeVal = parseDigits(data.incomeInput)
      return {
        termLabel: `${data.uncoveredMonths} / ${data.vacationDays}d`,
        paymentLabel: currencyFormatter(data.totalReserveMonthly, plan.currency),
        interestLabel: currencyFormatter(data.spendableMonthlySalary, plan.currency),
        savingsLabel: currencyFormatter(data.totalReserveMonthly * 12, plan.currency),
        contextDetail: `${t.myPlan.printSelfBenefitsIncomeLabel}: ${currencyFormatter(incomeVal, plan.currency)}`,
      }
    }

    if (plan.type === 'amazon-vs-local' && plan.amazonVsLocalData) {
      const data = plan.amazonVsLocalData
      const modeLabel =
        data.localPaymentOption === 'cash'
          ? t.amazonVsLocal.localOptionCash
          : data.localPaymentOption === '12'
            ? t.amazonVsLocal.localOption12
            : t.amazonVsLocal.localOption24
      return {
        termLabel: modeLabel,
        paymentLabel: currencyFormatter(data.amazonTotalCop, 'COP'),
        interestLabel: currencyFormatter(data.selectedLocalTotalCop, 'COP'),
        savingsLabel: currencyFormatter(Math.abs(data.differenceCop), 'COP'),
        contextDetail: `${t.myPlan.printAmazonVsLocalLabel}: $${data.amazonUsdInput || '0'} USD`,
      }
    }

    return {
      termLabel: '—',
      paymentLabel: '—',
      interestLabel: '—',
      savingsLabel: '—',
      contextDetail: '',
    }
  }

  async function handleDelete(planId: string) {
    setDeletingId(planId)
    try {
      await deletePlan(planId)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section
      aria-labelledby="my-plan-title"
      aria-busy={isSyncingPlans}
      className="space-y-6"
    >
      {/* Interfaz interactiva en pantalla (oculta al imprimir) */}
      <div className="slp-no-print space-y-6 print:hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
              <BookmarkCheck
                className="h-3.5 w-3.5 text-ui-badge-text"
                aria-hidden="true"
              />
              <span>{t.myPlan.badge}</span>
            </div>
            <h2
              id="my-plan-title"
              className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
            >
              {t.myPlan.title}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
              {t.myPlan.subtitle}
            </p>
            {savedPlans.length > 0 && (
              <button
                type="button"
                onClick={() => handlePrint(null)}
                className="slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover sm:w-auto sm:text-sm"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.myPlan.printAllButton}</span>
              </button>
            )}
          </div>
        </div>

        {/* Estado de sesión y sincronización */}
        {user ? (
          <div className="slp-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ui-box-border bg-ui-box px-5 py-4 shadow-sm">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ui-ink">
              <UserCheck
                className="h-4.5 w-4.5 text-ui-cta"
                aria-hidden="true"
              />
              <span>
                {t.myPlan.signedInAs}{' '}
                <strong className="text-ui-cta">{user.name}</strong> (
                {user.email})
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold text-ui-badge-text">
              {user.mode === 'supabase' ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-ui-badge-text" aria-hidden="true" />
                  <span>{t.myPlan.cloudSyncedBadge}</span>
                </>
              ) : (
                <>
                  <HardDrive className="h-3.5 w-3.5 text-ui-badge-text" aria-hidden="true" />
                  <span>{t.myPlan.localBackupBadge}</span>
                </>
              )}
            </span>
          </div>
        ) : (
          <div className="slp-card flex flex-col gap-3 rounded-2xl border border-ui-box-border bg-ui-box px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-ui-ink">
                {t.myPlan.guestNoticeTitle}
              </p>
              <p className="mt-0.5 text-xs text-ui-ink-muted sm:text-sm">
                {t.myPlan.guestNoticeBody}
              </p>
            </div>
            <button
              type="button"
              onClick={openAuthModal}
              className="slp-hc-primary inline-flex shrink-0 items-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover sm:text-sm"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{t.myPlan.openAuthButton}</span>
            </button>
          </div>
        )}

        {isSyncingPlans && (
          <p
            role="status"
            aria-live="polite"
            className="text-xs font-semibold text-ui-cta"
          >
            {t.myPlan.syncingLabel}
          </p>
        )}

        {/* Lista de planes guardados */}
        {savedPlans.length === 0 ? (
          <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-8 text-center shadow-sm">
            <h3 className="text-base font-bold text-ui-ink sm:text-lg">
              {t.myPlan.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-ui-ink-muted">
              {t.myPlan.emptyBody}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateView('calculator')}
                className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover sm:text-sm"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>{t.myPlan.goToCalculator}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('debt-payoff')}
                className="inline-flex items-center gap-2 rounded-xl bg-ui-affiliate px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-affiliate-hover sm:text-sm"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{t.myPlan.goToDebtPayoff}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('ops-vs-payroll')}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-ink shadow-xs transition hover:border-[#6B4F3A] hover:bg-ui-box-alt sm:text-sm"
              >
                <Briefcase className="h-4 w-4 text-[#D95D39]" aria-hidden="true" />
                <span>{t.myPlan.goToOpsVsPayroll}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('expense-radiography')}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-ink shadow-xs transition hover:border-[#6B4F3A] hover:bg-ui-box-alt sm:text-sm"
              >
                <PieChart className="h-4 w-4 text-[#6B4F3A]" aria-hidden="true" />
                <span>{t.myPlan.goToRadiography}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('save-vs-debt')}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-ink shadow-xs transition hover:border-[#6B4F3A] hover:bg-ui-box-alt sm:text-sm"
              >
                <Scale className="h-4 w-4 text-[#D95D39]" aria-hidden="true" />
                <span>{t.myPlan.goToSaveVsDebt}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('self-benefits')}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-ink shadow-xs transition hover:border-[#6B4F3A] hover:bg-ui-box-alt sm:text-sm"
              >
                <PiggyBank className="h-4 w-4 text-[#1F8A5B]" aria-hidden="true" />
                <span>{t.myPlan.goToSelfBenefits}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('amazon-vs-local')}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-ink shadow-xs transition hover:border-[#6B4F3A] hover:bg-ui-box-alt sm:text-sm"
              >
                <ShoppingBag className="h-4 w-4 text-[#D95D39]" aria-hidden="true" />
                <span>{t.myPlan.goToAmazonVsLocal}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {savedPlans.map((plan) => {
              const isCalc = plan.type === 'calculator'
              const isOps = plan.type === 'ops-vs-payroll'
              const isRadiography = plan.type === 'expense-radiography'
              const isSaveVsDebt = plan.type === 'save-vs-debt'
              const isSelfBenefits = plan.type === 'self-benefits'
              const isAmazonVsLocal = plan.type === 'amazon-vs-local'
              const isDeleting = deletingId === plan.id
              return (
                <article
                  key={plan.id}
                  className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card p-5 shadow-sm sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                          isCalc
                            ? 'border-ui-box-border bg-ui-box text-ui-cta'
                            : 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text'
                        }`}
                      >
                        {isCalc ? (
                          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : isOps ? (
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : isRadiography ? (
                          <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : isSaveVsDebt ? (
                          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : isSelfBenefits ? (
                          <PiggyBank className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : isAmazonVsLocal ? (
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {isCalc
                          ? t.myPlan.typeCalculator
                          : isOps
                            ? t.myPlan.typeOpsVsPayroll
                            : isRadiography
                              ? t.myPlan.typeExpenseRadiography
                              : isSaveVsDebt
                                ? t.myPlan.typeSaveVsDebt
                                : isSelfBenefits
                                  ? t.myPlan.typeSelfBenefits
                                  : isAmazonVsLocal
                                    ? t.myPlan.typeAmazonVsLocal
                                    : t.myPlan.typeDebtPayoff}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs font-medium text-ui-ink-muted">
                        <Calendar className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                        {formatSavedDate(plan.createdAt, t.meta.numberLocale)}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-ui-ink">
                      {plan.name}
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-ui-box-border bg-ui-box p-3 text-xs">
                      <div>
                        <span className="block font-semibold text-ui-ink-muted">
                          {t.myPlan.entityRateLabel}
                        </span>
                        <span className="mt-0.5 block font-bold text-ui-ink">
                          {plan.entityName ? `${plan.entityName} · ` : ''}
                          {plan.rateSummary}
                        </span>
                      </div>
                      <div>
                        <span className="block font-semibold text-ui-ink-muted">
                          {t.myPlan.currencyLabel}
                        </span>
                        <span className="mt-0.5 block font-bold text-ui-cta">
                          {plan.currency}
                        </span>
                      </div>
                    </div>

                    {isCalc && plan.calculatorData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricMonthlyPayment}
                          </span>
                          <span className="text-sm font-extrabold text-ui-ink">
                            {formatCurrency(
                              plan.calculatorData.monthlyPayment,
                              plan.currency,
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-badge-border bg-ui-badge-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricTotalInterest}
                          </span>
                          <span className="text-sm font-extrabold text-ui-badge-text">
                            {formatCurrency(
                              plan.calculatorData.totalInterest,
                              plan.currency,
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {plan.type === 'debt-payoff' && plan.debtPayoffData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricDebtFreeIn}
                          </span>
                          <span className="text-sm font-extrabold text-ui-ink">
                            {plan.debtPayoffData.totalMonths}{' '}
                            {t.myPlan.monthsSuffix}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-success-border bg-ui-success-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricInterestSaved}
                          </span>
                          <span className="text-sm font-extrabold text-ui-success">
                            {formatCurrency(
                              plan.debtPayoffData.interestSaved,
                              plan.currency,
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {isOps && plan.opsVsPayrollData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricOpsNet}
                          </span>
                          <span className="text-sm font-extrabold text-ui-ink">
                            {formatCurrency(
                              plan.opsVsPayrollData.opsNet,
                              'COP',
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-success-border bg-ui-success-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricPayrollReal}
                          </span>
                          <span className="text-sm font-extrabold text-ui-success">
                            {formatCurrency(
                              plan.opsVsPayrollData.payrollRealValue,
                              'COP',
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {isRadiography && plan.expenseRadiographyData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div
                          className={`rounded-lg border px-3 py-2 ${
                            plan.expenseRadiographyData.freeSurplus >= 0
                              ? 'border-ui-success-border bg-ui-success-bg'
                              : 'border-ui-badge-border bg-ui-badge-bg'
                          }`}
                        >
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricFreeSurplus}
                          </span>
                          <span
                            className={`text-sm font-extrabold ${
                              plan.expenseRadiographyData.freeSurplus >= 0
                                ? 'text-ui-success'
                                : 'text-ui-badge-text'
                            }`}
                          >
                            {formatCurrency(
                              plan.expenseRadiographyData.freeSurplus,
                              plan.currency,
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricAnnualLeak}
                          </span>
                          <span className="text-sm font-extrabold text-ui-ink">
                            {formatCurrency(
                              plan.expenseRadiographyData.annualLifestyleLeak,
                              plan.currency,
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {isSaveVsDebt && plan.saveVsDebtData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-success-border bg-ui-success-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricSavingsNetGain}
                          </span>
                          <span className="text-sm font-extrabold text-ui-success">
                            {formatCurrency(
                              plan.saveVsDebtData.savingsNetInterest,
                              plan.currency,
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-badge-border bg-ui-badge-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricDebtInterestSaved}
                          </span>
                          <span className="text-sm font-extrabold text-ui-badge-text">
                            {formatCurrency(
                              plan.saveVsDebtData.debtInterestAvoided,
                              plan.currency,
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {isSelfBenefits && plan.selfBenefitsData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-badge-border bg-ui-badge-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricSelfReserveMonthly}
                          </span>
                          <span className="text-sm font-extrabold text-ui-badge-text">
                            {formatCurrency(
                              plan.selfBenefitsData.totalReserveMonthly,
                              plan.currency,
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-success-border bg-ui-success-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricSpendableSalary}
                          </span>
                          <span className="text-sm font-extrabold text-ui-success">
                            {formatCurrency(
                              plan.selfBenefitsData.spendableMonthlySalary,
                              plan.currency,
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {isAmazonVsLocal && plan.amazonVsLocalData && (
                      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricAmazonTotalCop}
                          </span>
                          <span className="text-sm font-extrabold text-ui-ink">
                            {formatCurrency(
                              plan.amazonVsLocalData.amazonTotalCop,
                              'COP',
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-ui-badge-border bg-ui-badge-bg px-3 py-2">
                          <span className="block text-ui-ink-muted">
                            {t.myPlan.metricLocalTotalCop}
                          </span>
                          <span className="text-sm font-extrabold text-ui-badge-text">
                            {formatCurrency(
                              plan.amazonVsLocalData.selectedLocalTotalCop,
                              'COP',
                            )}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ui-card-border pt-3.5">
                    <button
                      type="button"
                      onClick={() => onLoadPlan(plan)}
                      className="slp-hc-primary inline-flex items-center gap-1.5 rounded-xl bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover"
                    >
                      <span>{t.myPlan.loadButton}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePrint(plan.id)}
                        aria-label={t.myPlan.printSingleAria(plan.name)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-ui-card-border bg-ui-footer px-3 py-2 text-xs font-semibold text-ui-cta transition hover:border-ui-cta hover:bg-ui-cta hover:text-white"
                      >
                        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.myPlan.printSingleButton}</span>
                      </button>

                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => void handleDelete(plan.id)}
                        aria-label={t.myPlan.deleteAria(plan.name)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-ui-card-border bg-ui-footer px-3 py-2 text-xs font-semibold text-ui-ink-muted transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.myPlan.deleteButton}</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* Vista de reporte limpia exclusiva para impresión / PDF */}
      {plansToPrint.length > 0 && (
        <div className="slp-print-report hidden print:block">
          <div className="border-b-2 border-slate-900 pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-slate-900">
                  <BadgeDollarSign className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-extrabold tracking-tight text-slate-900">
                    {t.myPlan.printReportBrand}
                  </p>
                  <h2 className="text-sm font-semibold text-slate-700">
                    {t.myPlan.printReportTitle}
                  </h2>
                </div>
              </div>

              <div className="text-right text-xs text-slate-700">
                <p>
                  <strong className="font-semibold text-slate-900">
                    {t.myPlan.printReportGeneratedLabel}:
                  </strong>{' '}
                  {formatReportDate(reportGeneratedAt, t.meta.numberLocale)}
                </p>
                <p className="mt-0.5">
                  <strong className="font-semibold text-slate-900">
                    {t.myPlan.printReportUserLabel}:
                  </strong>{' '}
                  {user
                    ? `${user.name} (${user.email})`
                    : t.myPlan.printReportGuestUser}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-800">
                  <th className="px-3 py-2.5">{t.myPlan.printColScenario}</th>
                  <th className="px-3 py-2.5">{t.myPlan.printColType}</th>
                  <th className="px-3 py-2.5">{t.myPlan.printColEntityRate}</th>
                  <th className="px-3 py-2.5">{t.myPlan.printColTerm}</th>
                  <th className="px-3 py-2.5 text-right">
                    {t.myPlan.printColPayment}
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    {t.myPlan.printColInterest}
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    {t.myPlan.printColSavings}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {plansToPrint.map((plan) => {
                  const isCalc = plan.type === 'calculator'
                  const isOps = plan.type === 'ops-vs-payroll'
                  const isRadiography = plan.type === 'expense-radiography'
                  const isSaveVsDebt = plan.type === 'save-vs-debt'
                  const isSelfBenefits = plan.type === 'self-benefits'
                  const isAmazonVsLocal = plan.type === 'amazon-vs-local'
                  const metrics = buildPrintableMetrics(plan, formatCurrency)

                  return (
                    <tr key={plan.id} className="slp-print-avoid-break align-top">
                      <td className="px-3 py-3">
                        <p className="font-bold text-slate-900">{plan.name}</p>
                        {metrics.contextDetail && (
                          <p className="mt-0.5 text-[11px] text-slate-600">
                            {metrics.contextDetail}
                          </p>
                        )}
                        <p className="mt-0.5 text-[10px] text-slate-500">
                          {t.myPlan.savedOnLabel}:{' '}
                          {formatSavedDate(plan.createdAt, t.meta.numberLocale)}
                        </p>
                      </td>
                      <td className="px-3 py-3 font-medium text-slate-800">
                        {isCalc
                          ? t.myPlan.typeCalculator
                          : isOps
                            ? t.myPlan.typeOpsVsPayroll
                            : isRadiography
                              ? t.myPlan.typeExpenseRadiography
                              : isSaveVsDebt
                                ? t.myPlan.typeSaveVsDebt
                                : isSelfBenefits
                                  ? t.myPlan.typeSelfBenefits
                                  : isAmazonVsLocal
                                    ? t.myPlan.typeAmazonVsLocal
                                    : t.myPlan.typeDebtPayoff}
                      </td>
                      <td className="px-3 py-3 text-slate-800">
                        {plan.entityName ? (
                          <span className="block font-semibold text-slate-900">
                            {plan.entityName}
                          </span>
                        ) : null}
                        <span>{plan.rateSummary}</span>
                      </td>
                      <td className="px-3 py-3 font-semibold text-slate-900 tabular-nums">
                        {metrics.termLabel}
                      </td>
                      <td className="px-3 py-3 text-right font-bold text-slate-900 tabular-nums">
                        {metrics.paymentLabel}
                      </td>
                      <td className="px-3 py-3 text-right font-semibold text-slate-900 tabular-nums">
                        {metrics.interestLabel}
                      </td>
                      <td className="px-3 py-3 text-right font-bold text-ui-success tabular-nums">
                        {metrics.savingsLabel}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="slp-print-avoid-break slp-print-callout mt-6 flex items-start gap-2.5 rounded-xl border border-slate-300 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-800"
              aria-hidden="true"
            />
            <p>
              <strong className="font-bold text-slate-900">
                {t.myPlan.printFooterTitle}
              </strong>{' '}
              {t.myPlan.printFooterBody}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
