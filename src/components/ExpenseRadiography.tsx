import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  CreditCard,
  Flame,
  Home,
  MessageCircle,
  PieChart,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  TrendingDown,
  Wallet,
} from 'lucide-react'
import {
  useAuth,
  type ExpenseRadiographyPlanPayload,
  type ExpenseRadiographyPlanRow,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import type { CurrencyCode, TranslationDictionary } from '../i18n'
import { trackEvent } from '../utils/analytics'
import {
  analyzeBudget,
  type BudgetExpenseItem,
  type ExpenseGroupId,
  type IncomeFrequency,
} from '../utils/budgetAnalyzer'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedExpenseRadiographyPlan
  extends ExpenseRadiographyPlanPayload {
  currency: CurrencyCode
}

interface ExpenseRadiographyProps {
  initialPlan?: LoadedExpenseRadiographyPlan | null
  onGoToMyPlan?: () => void
  onTransferSurplusToDebtPayoff?: (
    surplusAmount: number,
    currency: CurrencyCode,
  ) => void
}

const CURRENCY_OPTIONS: CurrencyCode[] = ['COP', 'USD', 'BRL']

const GROUP_ORDER: readonly ExpenseGroupId[] = [
  'essentials',
  'debts',
  'lifestyle',
]

function buildEmptyRows(
  defaultItems: TranslationDictionary['expenseRadiography']['defaultItems'],
): ExpenseRadiographyPlanRow[] {
  return defaultItems.map((item) => ({
    id: item.id,
    group: item.group,
    label: item.label,
    amountInput: '',
    isAntExpense: item.isAntExpense,
    isCustom: false,
  }))
}

function buildExampleRows(
  defaultItems: TranslationDictionary['expenseRadiography']['defaultItems'],
): ExpenseRadiographyPlanRow[] {
  return defaultItems.map((item) => ({
    id: item.id,
    group: item.group,
    label: item.label,
    amountInput: item.exampleAmount > 0 ? String(item.exampleAmount) : '',
    isAntExpense: item.isAntExpense,
    isCustom: false,
  }))
}

function parseDigits(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

export function ExpenseRadiography({
  initialPlan,
  onGoToMyPlan,
  onTransferSurplusToDebtPayoff,
}: ExpenseRadiographyProps) {
  const { language, currency, setCurrency, t, formatCurrency, formatNumber } =
    useLanguage()
  const { savePlan } = useAuth()

  const [prevLanguage, setPrevLanguage] = useState(language)
  const [incomeInput, setIncomeInput] = useState<string>(() => {
    const initial = initialPlan?.incomeInput ?? ''
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [incomeFrequency, setIncomeFrequency] = useState<IncomeFrequency>(
    () => initialPlan?.incomeFrequency ?? 'monthly',
  )
  const [rows, setRows] = useState<ExpenseRadiographyPlanRow[]>(() =>
    initialPlan?.rows
      ? initialPlan.rows
      : buildEmptyRows(t.expenseRadiography.defaultItems),
  )

  const [addingGroup, setAddingGroup] = useState<ExpenseGroupId | null>(null)
  const [customItemLabel, setCustomItemLabel] = useState('')

  const [isSaveOpen, setIsSaveOpen] = useState(false)
  const [planNameInput, setPlanNameInput] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const hasMountedRef = useRef(false)

  if (language !== prevLanguage) {
    setPrevLanguage(language)
    const localizedById = new Map(
      t.expenseRadiography.defaultItems.map((item) => [item.id, item.label]),
    )
    setRows((prev) =>
      prev.map((row) =>
        !row.isCustom && localizedById.has(row.id)
          ? { ...row, label: localizedById.get(row.id) ?? row.label }
          : row,
      ),
    )
    setSavedNotice(false)
  }

  const budgetItems: BudgetExpenseItem[] = useMemo(
    () =>
      rows.map((row) => ({
        id: row.id,
        group: row.group,
        label: row.label,
        monthlyAmount: parseDigits(row.amountInput),
        isAntExpense: row.isAntExpense,
        isCustom: row.isCustom,
      })),
    [rows],
  )

  const rawIncomeValue = parseDigits(incomeInput)
  const analysis = useMemo(
    () => analyzeBudget(rawIncomeValue, incomeFrequency, budgetItems),
    [rawIncomeValue, incomeFrequency, budgetItems],
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (analysis.monthlyNetIncome <= 0 && analysis.totalExpenses <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('analyze_budget', {
        currency,
        frequency: incomeFrequency,
        status: analysis.healthStatus,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [
    analysis.monthlyNetIncome,
    analysis.totalExpenses,
    analysis.healthStatus,
    currency,
    incomeFrequency,
  ])

  function formatDigitsDisplay(digitsOnly: string): string {
    if (digitsOnly === '') return ''
    const parsed = Number(digitsOnly)
    return Number.isFinite(parsed) ? formatNumber(parsed) : ''
  }

  function handleIncomeChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setIncomeInput(digitsOnly)
    setSavedNotice(false)
  }

  function handleRowAmountChange(rowId: string, rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, amountInput: digitsOnly } : row,
      ),
    )
    setSavedNotice(false)
  }

  function handleLoadExample() {
    setIncomeFrequency('monthly')
    setIncomeInput(t.expenseRadiography.exampleIncome)
    setRows(buildExampleRows(t.expenseRadiography.defaultItems))
    setSavedNotice(false)
  }

  function handleClearAll() {
    setIncomeInput('')
    setIncomeFrequency('monthly')
    setRows(buildEmptyRows(t.expenseRadiography.defaultItems))
    setAddingGroup(null)
    setCustomItemLabel('')
    setSavedNotice(false)
  }

  function handleAddCustomItem(event: FormEvent, group: ExpenseGroupId) {
    event.preventDefault()
    const cleanLabel = customItemLabel.trim()
    if (!cleanLabel) return

    const newId = `custom-${group}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setRows((prev) => [
      ...prev,
      {
        id: newId,
        group,
        label: cleanLabel,
        amountInput: '',
        isAntExpense: group === 'lifestyle',
        isCustom: true,
      },
    ])
    setCustomItemLabel('')
    setAddingGroup(null)
    setSavedNotice(false)
  }

  function handleRemoveCustomItem(rowId: string) {
    setRows((prev) => prev.filter((row) => row.id !== rowId))
    setSavedNotice(false)
  }

  function handleOpenSave() {
    const defaultName = `${t.myPlan.typeExpenseRadiography} · ${formatCurrency(analysis.monthlyNetIncome)}`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    const cleanName =
      planNameInput.trim() ||
      `${t.myPlan.typeExpenseRadiography} · ${currency}`

    await savePlan({
      type: 'expense-radiography',
      name: cleanName,
      entityName: `${Math.round(analysis.totalExpensesPercentOfIncome)}%`,
      rateSummary:
        analysis.freeSurplus >= 0
          ? `${t.expenseRadiography.cardFreeCashLabel}: ${formatCurrency(analysis.freeSurplus)}`
          : `${t.expenseRadiography.cardDeficitCashLabel}: ${formatCurrency(analysis.deficitAmount)}`,
      currency,
      language,
      expenseRadiographyData: {
        incomeInput,
        incomeFrequency,
        rows,
        monthlyNetIncome: analysis.monthlyNetIncome,
        totalExpenses: analysis.totalExpenses,
        freeSurplus: analysis.freeSurplus,
        annualLifestyleLeak: analysis.annualLifestyleLeak,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  const hasAnyData =
    analysis.monthlyNetIncome > 0 || analysis.totalExpenses > 0

  const barBaseTotal = Math.max(
    analysis.monthlyNetIncome,
    analysis.totalExpenses,
  )
  const barPct = (amount: number) =>
    barBaseTotal > 0 ? Math.min(100, (amount / barBaseTotal) * 100) : 0

  const essentialsBarPct = barPct(analysis.essentialsTotal)
  const debtsBarPct = barPct(analysis.debtsTotal)
  const lifestyleBarPct = barPct(analysis.lifestyleTotal)
  const surplusBarPct =
    analysis.freeSurplus > 0 ? barPct(analysis.freeSurplus) : 0

  const freeOrDeficitLine =
    analysis.freeSurplus >= 0
      ? `${t.expenseRadiography.cardFreeCashLabel}: ${formatCurrency(analysis.freeSurplus)}`
      : `${t.expenseRadiography.cardDeficitCashLabel}: -${formatCurrency(analysis.deficitAmount)}`

  const whatsappShareText = t.expenseRadiography.whatsappMessage({
    monthlyIncome: formatCurrency(analysis.monthlyNetIncome),
    totalSpent: formatCurrency(analysis.totalExpenses),
    freeOrDeficitLine,
    essentialsTotal: formatCurrency(analysis.essentialsTotal),
    debtsTotal: formatCurrency(analysis.debtsTotal),
    lifestyleTotal: formatCurrency(analysis.lifestyleTotal),
    annualLeak: formatCurrency(analysis.annualLifestyleLeak),
  })
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const groupIcons: Record<ExpenseGroupId, typeof Home> = {
    essentials: Home,
    debts: CreditCard,
    lifestyle: Flame,
  }

  const groupTopBorders: Record<ExpenseGroupId, string> = {
    essentials: 'border-t-[#6B4F3A]',
    debts: 'border-t-[#D95D39]',
    lifestyle: 'border-t-[#8C7A5B]',
  }

  return (
    <section aria-labelledby="expense-radiography-title" className="space-y-6">
      <ToolHowToGuide
        toolId="expense-radiography"
        guide={t.toolGuides.expenseRadiography}
      />

      {/* Cabecera */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.expenseRadiography.badge}</span>
          </div>
          <h2
            id="expense-radiography-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.expenseRadiography.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.expenseRadiography.subtitle}
        </p>
      </div>

      {/* Panel de ingreso mensual/quincenal y acciones rápidas */}
      <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="radiography-income-input"
                className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A] sm:text-sm"
              >
                {t.expenseRadiography.incomeLabel}
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadExample}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C6B3] bg-[#FCEEE8] px-3 py-1 text-xs font-bold text-[#9C3A1E] transition hover:border-[#D95D39] hover:bg-[#F8DFD4]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.expenseRadiography.loadExampleButton}</span>
                </button>

                {hasAnyData && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-1 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-xs font-bold text-ui-ink-muted transition hover:border-ui-cta hover:text-ui-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.expenseRadiography.clearAllButton}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-12">
              <div className="relative sm:col-span-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
                >
                  {t.meta.currencySymbol}
                </span>
                <input
                  id="radiography-income-input"
                  type="text"
                  inputMode="numeric"
                  value={formatDigitsDisplay(incomeInput)}
                  onChange={(e) => handleIncomeChange(e.target.value)}
                  placeholder={t.expenseRadiography.incomePlaceholder}
                  className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-10 pr-20 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
                />
                <select
                  aria-label={t.expenseRadiography.currencySelectAria}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg border border-ui-box-border bg-ui-box-alt px-2 py-1 text-xs font-bold text-[#6B4F3A] outline-none"
                >
                  {CURRENCY_OPTIONS.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>

              <div
                role="group"
                aria-label={t.expenseRadiography.frequencyLabel}
                className="grid grid-cols-2 gap-2 sm:col-span-6"
              >
                <button
                  type="button"
                  aria-pressed={incomeFrequency === 'monthly'}
                  onClick={() => setIncomeFrequency('monthly')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                    incomeFrequency === 'monthly'
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  {t.expenseRadiography.frequencyMonthly}
                </button>
                <button
                  type="button"
                  aria-pressed={incomeFrequency === 'biweekly'}
                  onClick={() => setIncomeFrequency('biweekly')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                    incomeFrequency === 'biweekly'
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  {t.expenseRadiography.frequencyBiweekly}
                </button>
              </div>
            </div>

            {incomeFrequency === 'biweekly' && rawIncomeValue > 0 && (
              <p className="text-xs font-semibold text-[#6B4F3A]">
                {t.expenseRadiography.biweeklyCalculatedHint(
                  formatCurrency(analysis.monthlyNetIncome),
                )}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Diagnóstico y barra visual */}
      {!hasAnyData ? (
        <div className="slp-card rounded-2xl border border-ui-card-border bg-ui-card p-7 text-center shadow-sm sm:p-9">
          <div
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-ui-badge-border bg-ui-badge-bg text-[#D95D39]"
          >
            <Wallet className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-ui-ink">
            {t.expenseRadiography.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ui-ink-muted">
            {t.expenseRadiography.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={handleLoadExample}
            className="slp-hc-primary mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#B84929]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.expenseRadiography.loadExampleButton}</span>
          </button>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-5">
          {/* Tarjeta de diagnóstico principal + barra de distribución */}
          <div
            className={`slp-card rounded-2xl border bg-ui-card p-5 shadow-sm sm:p-6 ${
              analysis.freeSurplus < 0
                ? 'border-rose-300 border-l-4 border-l-rose-600'
                : analysis.freeSurplus > 0
                  ? 'border-ui-success-border border-l-4 border-l-[#1F8A5B]'
                  : 'border-[#CFC7B6] border-l-4 border-l-[#D95D39]'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  {analysis.freeSurplus < 0 ? (
                    <AlertTriangle
                      className="h-5 w-5 shrink-0 text-rose-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${
                        analysis.freeSurplus > 0
                          ? 'text-ui-success'
                          : 'text-[#D95D39]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <h3
                    className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                      analysis.freeSurplus < 0 ? 'text-rose-700' : 'text-ui-ink'
                    }`}
                  >
                    {analysis.freeSurplus < 0
                      ? t.expenseRadiography.diagnosticDeficitTitle(
                          formatCurrency(analysis.deficitAmount),
                        )
                      : analysis.freeSurplus > 0
                        ? t.expenseRadiography.diagnosticFreeTitle(
                            formatCurrency(analysis.freeSurplus),
                          )
                        : t.expenseRadiography.diagnosticZeroTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ui-ink-muted">
                  {analysis.freeSurplus < 0
                    ? t.expenseRadiography.diagnosticDeficitSubtitle
                    : analysis.freeSurplus > 0
                      ? t.expenseRadiography.diagnosticFreeSubtitle(
                          analysis.surplusPercentOfIncome.toFixed(1),
                        )
                      : t.expenseRadiography.diagnosticZeroSubtitle}
                </p>
              </div>
            </div>

            {/* Barra visual de distribución */}
            <div className="mt-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-ui-ink">
                  {t.expenseRadiography.distributionTitle}
                </span>
                <span className="text-ui-ink-muted">
                  {t.expenseRadiography.distributionRuleHint}
                </span>
              </div>

              <div className="flex h-4 w-full overflow-hidden rounded-full border border-ui-box-border bg-ui-box">
                {essentialsBarPct > 0 && (
                  <div
                    style={{ width: `${essentialsBarPct}%` }}
                    className="h-full bg-[#6B4F3A] transition-all duration-300"
                    title={`${t.expenseRadiography.groupMeta.essentials.title}: ${analysis.groups.essentials.percentOfIncome.toFixed(1)}%`}
                  />
                )}
                {debtsBarPct > 0 && (
                  <div
                    style={{ width: `${debtsBarPct}%` }}
                    className="h-full bg-[#D95D39] transition-all duration-300"
                    title={`${t.expenseRadiography.groupMeta.debts.title}: ${analysis.groups.debts.percentOfIncome.toFixed(1)}%`}
                  />
                )}
                {lifestyleBarPct > 0 && (
                  <div
                    style={{ width: `${lifestyleBarPct}%` }}
                    className="h-full bg-[#8C7A5B] transition-all duration-300"
                    title={`${t.expenseRadiography.groupMeta.lifestyle.title}: ${analysis.groups.lifestyle.percentOfIncome.toFixed(1)}%`}
                  />
                )}
                {surplusBarPct > 0 && (
                  <div
                    style={{ width: `${surplusBarPct}%` }}
                    className="h-full bg-[#1F8A5B] transition-all duration-300"
                    title={`${t.expenseRadiography.freeSurplusLegend}: ${analysis.surplusPercentOfIncome.toFixed(1)}%`}
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ui-ink-muted">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6B4F3A]" />
                  {t.expenseRadiography.groupMeta.essentials.title}:{' '}
                  <strong className="text-ui-ink">
                    {analysis.groups.essentials.percentOfIncome.toFixed(1)}%
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D95D39]" />
                  {t.expenseRadiography.groupMeta.debts.title}:{' '}
                  <strong className="text-ui-ink">
                    {analysis.groups.debts.percentOfIncome.toFixed(1)}%
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8C7A5B]" />
                  {t.expenseRadiography.groupMeta.lifestyle.title}:{' '}
                  <strong className="text-ui-ink">
                    {analysis.groups.lifestyle.percentOfIncome.toFixed(1)}%
                  </strong>
                </span>
                {analysis.freeSurplus >= 0 ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ui-success">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1F8A5B]" />
                    {t.expenseRadiography.freeSurplusLegend}:{' '}
                    <strong>
                      {analysis.surplusPercentOfIncome.toFixed(1)}%
                    </strong>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-bold text-rose-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
                    {t.expenseRadiography.deficitLegend}:{' '}
                    <strong>-{formatCurrency(analysis.deficitAmount)}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 3 tarjetas métricas clave */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="slp-card rounded-2xl border border-ui-card-border bg-ui-card p-5 shadow-sm">
              <span className="block text-xs font-bold uppercase tracking-wider text-ui-ink-muted">
                {t.expenseRadiography.cardTotalSpentLabel}
              </span>
              <p className="mt-1.5 text-2xl font-extrabold text-ui-ink tabular-nums">
                {formatCurrency(analysis.totalExpenses)}
              </p>
              <p className="mt-1 text-xs text-ui-ink-muted">
                {t.expenseRadiography.cardTotalSpentSub(
                  analysis.totalExpensesPercentOfIncome.toFixed(1),
                )}
              </p>
            </div>

            <div
              className={`slp-card rounded-2xl border p-5 shadow-sm ${
                analysis.freeSurplus < 0
                  ? 'border-rose-300 bg-rose-50'
                  : 'border-ui-success-border bg-ui-success-bg'
              }`}
            >
              <span
                className={`block text-xs font-bold uppercase tracking-wider ${
                  analysis.freeSurplus < 0
                    ? 'text-rose-700'
                    : 'text-ui-success'
                }`}
              >
                {analysis.freeSurplus < 0
                  ? t.expenseRadiography.cardDeficitCashLabel
                  : t.expenseRadiography.cardFreeCashLabel}
              </span>
              <p
                className={`mt-1.5 text-2xl font-extrabold tabular-nums ${
                  analysis.freeSurplus < 0 ? 'text-rose-700' : 'text-ui-success'
                }`}
              >
                {analysis.freeSurplus < 0
                  ? `-${formatCurrency(analysis.deficitAmount)}`
                  : formatCurrency(analysis.freeSurplus)}
              </p>
              <p className="mt-1 text-xs text-ui-ink-muted">
                {formatCurrency(analysis.monthlyNetIncome)} −{' '}
                {formatCurrency(analysis.totalExpenses)}
              </p>
            </div>

            <div className="slp-card rounded-2xl border border-[#F5C6B3] bg-[#FCEEE8] p-5 shadow-sm">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9C3A1E]">
                <TrendingDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.expenseRadiography.cardAnnualLeakLabel}</span>
              </span>
              <p className="mt-1.5 text-2xl font-extrabold text-[#9C3A1E] tabular-nums">
                {formatCurrency(analysis.annualLifestyleLeak)}
              </p>
              <p className="mt-1 text-xs text-[#6B4F3A]">
                {t.expenseRadiography.cardAnnualLeakSub(
                  formatCurrency(analysis.lifestyleTotal),
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Los 3 bloques de gastos editables */}
      <div className="grid gap-5 lg:grid-cols-3">
        {GROUP_ORDER.map((groupId) => {
          const GroupIcon = groupIcons[groupId]
          const meta = t.expenseRadiography.groupMeta[groupId]
          const summary = analysis.groups[groupId]
          const groupRows = rows.filter((row) => row.group === groupId)
          const isAddingHere = addingGroup === groupId

          return (
            <article
              key={groupId}
              className={`slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 ${groupTopBorders[groupId]} bg-ui-card p-5 shadow-sm`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-ui-box-border bg-ui-box text-[#6B4F3A]"
                    >
                      <GroupIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-ui-ink sm:text-base">
                        {meta.title}
                      </h3>
                      <p className="text-[11px] text-ui-ink-muted">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-ui-box-border bg-ui-box-alt px-3 py-2 text-xs">
                  <span className="font-bold text-ui-ink tabular-nums">
                    {formatCurrency(summary.total)}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#6B4F3A] tabular-nums">
                      {summary.percentOfIncome.toFixed(1)}
                      {t.expenseRadiography.ofIncomeSuffix}
                    </span>
                    <span className="rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[10px] font-bold text-ui-badge-text">
                      {meta.benchmarkLabel}
                    </span>
                  </div>
                </div>

                {/* Lista de rubros */}
                <div className="mt-4 space-y-2.5">
                  {groupRows.map((row) => (
                    <div key={row.id} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`expense-${row.id}`}
                          className="text-xs font-semibold text-ui-ink"
                        >
                          {row.label}
                        </label>
                        {row.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomItem(row.id)}
                            aria-label={t.expenseRadiography.removeCustomItemAria(
                              row.label,
                            )}
                            className="rounded p-0.5 text-ui-ink-muted transition hover:bg-rose-50 hover:text-rose-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <div className="relative">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#6B4F3A]"
                        >
                          {t.meta.currencySymbol}
                        </span>
                        <input
                          id={`expense-${row.id}`}
                          type="text"
                          inputMode="numeric"
                          aria-label={t.expenseRadiography.amountInputAria(
                            row.label,
                          )}
                          value={formatDigitsDisplay(row.amountInput)}
                          onChange={(e) =>
                            handleRowAmountChange(row.id, e.target.value)
                          }
                          placeholder="0"
                          className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2 pl-8 pr-3 text-right text-sm font-bold text-ui-ink tabular-nums outline-none transition focus:border-[#6B4F3A] focus:bg-ui-card focus:ring-2 focus:ring-[#6B4F3A]/15"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agregar rubro personalizado */}
              <div className="mt-4 border-t border-ui-card-border pt-3">
                {isAddingHere ? (
                  <form
                    onSubmit={(e) => handleAddCustomItem(e, groupId)}
                    className="space-y-2"
                  >
                    <input
                      type="text"
                      value={customItemLabel}
                      onChange={(e) => setCustomItemLabel(e.target.value)}
                      placeholder={t.expenseRadiography.addItemPlaceholder}
                      className="w-full rounded-xl border border-ui-card-border bg-ui-footer px-3 py-2 text-xs text-ui-ink outline-none focus:border-[#6B4F3A]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="slp-hc-primary rounded-lg bg-[#6B4F3A] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#543D2C]"
                      >
                        {t.expenseRadiography.addItemConfirm}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAddingGroup(null)
                          setCustomItemLabel('')
                        }}
                        className="rounded-lg border border-ui-card-border bg-ui-card px-3 py-1.5 text-xs font-semibold text-ui-ink-muted hover:bg-ui-box"
                      >
                        {t.expenseRadiography.addItemCancel}
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAddingGroup(groupId)
                      setCustomItemLabel('')
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B4F3A] transition hover:text-[#D95D39]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.expenseRadiography.addItemButton}</span>
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {/* Acciones directas: Llevar a Salir de Deudas, Guardar y WhatsApp */}
      <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-4 shadow-sm sm:p-5">
        {!isSaveOpen ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {onTransferSurplusToDebtPayoff && (
                  <button
                    type="button"
                    disabled={analysis.freeSurplus <= 0}
                    onClick={() =>
                      onTransferSurplusToDebtPayoff(
                        Math.round(analysis.freeSurplus),
                        currency,
                      )
                    }
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#B84929] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.expenseRadiography.transferSurplusButton}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  disabled={!hasAnyData}
                  onClick={handleOpenSave}
                  className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                >
                  <BookmarkPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.myPlan.saveButton}</span>
                </button>

                {hasAnyData && (
                  <a
                    href={whatsappShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.expenseRadiography.shareWhatsappAria}
                    onClick={() =>
                      trackEvent('share_whatsapp', {
                        tool: 'expense-radiography',
                        currency,
                      })
                    }
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#166534] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.expenseRadiography.shareWhatsappButton}</span>
                  </a>
                )}
              </div>

              {savedNotice && (
                <div
                  role="status"
                  className="flex flex-wrap items-center gap-2 text-xs font-bold text-ui-success"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-ui-success"
                    aria-hidden="true"
                  />
                  <span>{t.myPlan.savedFeedback}</span>
                  {onGoToMyPlan && (
                    <button
                      type="button"
                      onClick={onGoToMyPlan}
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-ui-cta-hover"
                    >
                      <span>{t.myPlan.viewInMyPlan}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {analysis.freeSurplus <= 0 && (
              <p className="text-xs text-ui-ink-muted">
                {t.expenseRadiography.transferSurplusDisabledHint}
              </p>
            )}
          </div>
        ) : (
          <form
            onSubmit={(event) => void handleConfirmSave(event)}
            className="space-y-3"
          >
            <p className="text-xs font-bold text-ui-ink sm:text-sm">
              {t.myPlan.saveDialogTitle}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={planNameInput}
                onChange={(event) => setPlanNameInput(event.target.value)}
                placeholder={t.myPlan.planNamePlaceholderRadiography}
                aria-label={t.myPlan.planNameLabel}
                className="flex-1 rounded-xl border border-ui-card-border bg-ui-card px-3.5 py-2 text-sm text-ui-ink outline-none focus:border-[#6B4F3A]"
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="slp-hc-primary rounded-xl bg-ui-cta px-4 py-2 text-xs font-bold text-white transition hover:bg-ui-cta-hover sm:text-sm"
                >
                  {t.myPlan.confirmSave}
                </button>
                <button
                  type="button"
                  onClick={() => setIsSaveOpen(false)}
                  className="rounded-xl border border-ui-card-border bg-ui-card px-3.5 py-2 text-xs font-semibold text-ui-ink-muted transition hover:bg-ui-box"
                >
                  {t.myPlan.cancelSave}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Nota educativa transparente */}
      <p className="text-xs leading-relaxed text-ui-ink-muted">
        {t.expenseRadiography.transparencyNote}
      </p>
    </section>
  )
}
