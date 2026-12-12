import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  BookmarkPlus,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Flame,
  HelpCircle,
  ListOrdered,
  MessageCircle,
  Minus,
  PiggyBank,
  Plus,
  Snowflake,
  Sparkles,
  Table2,
  Trash2,
} from 'lucide-react'
import {
  useAuth,
  type DebtPayoffPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import {
  getLocalBankRates,
  REFERENCE_RATE_NOTES,
  type BankRateEntity,
  type RatePeriod,
} from '../data/bankRates'
import type {
  CurrencyCode,
  TranslationDictionary,
} from '../i18n'
import { fetchBankRates } from '../services/ratesService'
import { trackEvent } from '../utils/analytics'
import {
  simulateDebtPayoff,
  type DebtItem,
  type PayoffStrategy,
} from '../utils/debtPayoff'
import { calculateLoan, monthlyToEaRate } from '../utils/finance'

export interface LoadedDebtPayoffPlan extends DebtPayoffPlanPayload {
  currency: CurrencyCode
}

interface DebtPayoffSimulatorProps {
  initialPlan?: LoadedDebtPayoffPlan | null
  onGoToMyPlan?: () => void
}

interface EditableDebtRow {
  id: string
  name: string
  balanceInput: string
  eaInput: string
  ratePeriod: RatePeriod
  minPaymentInput: string
  termMonthsInput: string
  isMinPaymentManual?: boolean
  selectedEntityId: string
}

const CURRENCY_OPTIONS: CurrencyCode[] = ['COP', 'USD', 'BRL']

function mapLoadedRows(
  rows: DebtPayoffPlanPayload['rows'],
): EditableDebtRow[] {
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    balanceInput: row.balanceInput,
    eaInput: row.eaInput,
    ratePeriod: row.ratePeriod ?? 'annual',
    minPaymentInput: row.minPaymentInput,
    termMonthsInput: row.termMonthsInput ?? '',
    selectedEntityId: row.selectedEntityId ?? '',
  }))
}

function parseDigitsInput(digitsOnly: string): number {
  if (digitsOnly === '') return 0
  const parsed = Number(digitsOnly)
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function parseRateInput(rawValue: string): number {
  if (rawValue === '') return 0
  const parsed = Number(rawValue.replace(',', '.'))
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function formatStepRate(value: number): string {
  const clamped = Math.max(0, Math.round(value * 100) / 100)
  return Number.isInteger(clamped)
    ? String(clamped)
    : String(Number(clamped.toFixed(2)))
}

function recalculateMinPaymentForTerm(row: EditableDebtRow): EditableDebtRow {
  if (row.isMinPaymentManual || row.termMonthsInput === '') return row
  const termMonths = Number.parseInt(row.termMonthsInput, 10)
  if (!Number.isFinite(termMonths) || termMonths <= 0) return row

  const balance = parseDigitsInput(row.balanceInput)
  if (balance <= 0) return row

  const rawRate = parseRateInput(row.eaInput)
  const eaPercent =
    row.ratePeriod === 'monthly' ? monthlyToEaRate(rawRate) : rawRate
  const { monthlyPayment } = calculateLoan(balance, termMonths, eaPercent)
  if (!Number.isFinite(monthlyPayment) || monthlyPayment <= 0) return row

  return {
    ...row,
    minPaymentInput: String(Math.round(monthlyPayment)),
  }
}

function formatDurationLabel(
  months: number,
  labels: TranslationDictionary['debtPayoff'],
): string {
  if (months <= 0) return `0 ${labels.monthPlural}`
  if (months < 12) {
    return `${months} ${months === 1 ? labels.monthSingular : labels.monthPlural}`
  }
  const years = Math.floor(months / 12)
  const remainingMonths = months % 12
  const yearLabel = `${years} ${years === 1 ? labels.yearSingular : labels.yearPlural}`
  if (remainingMonths === 0) return yearLabel
  return `${yearLabel} ${labels.andConnector} ${remainingMonths} ${remainingMonths === 1 ? labels.monthSingular : labels.monthPlural}`
}

export function DebtPayoffSimulator({
  initialPlan,
  onGoToMyPlan,
}: DebtPayoffSimulatorProps) {
  const {
    language,
    currency,
    setCurrency,
    t,
    formatCurrency,
    formatNumber,
    formatPercent,
  } = useLanguage()
  const { savePlan } = useAuth()

  const [prevLanguage, setPrevLanguage] = useState(language)
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(true)
  const [rows, setRows] = useState<EditableDebtRow[]>(() =>
    initialPlan ? mapLoadedRows(initialPlan.rows) : [],
  )
  const [strategy, setStrategy] = useState<PayoffStrategy>(
    () => initialPlan?.strategy ?? 'avalanche',
  )
  const [extraMonthlyInput, setExtraMonthlyInput] = useState<string>(
    () => initialPlan?.extraMonthlyInput ?? '',
  )
  const [oneTimeExtraInput, setOneTimeExtraInput] = useState<string>(
    () => initialPlan?.oneTimeExtraInput ?? '',
  )
  const [bankRates, setBankRates] = useState<BankRateEntity[]>(() =>
    getLocalBankRates(language),
  )

  const [isSaveOpen, setIsSaveOpen] = useState<boolean>(false)
  const [planNameInput, setPlanNameInput] = useState<string>('')
  const [savedNotice, setSavedNotice] = useState<boolean>(false)
  const [planViewTab, setPlanViewTab] = useState<'attack-plan' | 'schedule'>(
    'attack-plan',
  )
  const hasMountedRef = useRef(false)

  if (language !== prevLanguage) {
    setPrevLanguage(language)
    setBankRates(getLocalBankRates(language))
    setSavedNotice(false)
  }

  useEffect(() => {
    let active = true
    void fetchBankRates(language).then(({ rates }) => {
      if (active) {
        setBankRates(rates)
      }
    })
    return () => {
      active = false
    }
  }, [language])

  function formatDigitsDisplay(digitsOnly: string): string {
    if (digitsOnly === '') return ''
    const num = Number(digitsOnly)
    if (!Number.isFinite(num)) return ''
    return formatNumber(num)
  }

  const extraMonthlyValue = parseDigitsInput(extraMonthlyInput)
  const oneTimeExtraValue = parseDigitsInput(oneTimeExtraInput)

  const parsedDebts: DebtItem[] = useMemo(
    () =>
      rows.map((row) => {
        const rawRate = parseRateInput(row.eaInput)
        const eaPercent =
          row.ratePeriod === 'monthly' ? monthlyToEaRate(rawRate) : rawRate
        const parsedTerm = row.termMonthsInput
          ? Number.parseInt(row.termMonthsInput, 10)
          : undefined
        return {
          id: row.id,
          name: row.name,
          balanceCOP: parseDigitsInput(row.balanceInput),
          eaPercent,
          minPaymentCOP: parseDigitsInput(row.minPaymentInput),
          termMonths:
            parsedTerm && Number.isFinite(parsedTerm) && parsedTerm > 0
              ? parsedTerm
              : undefined,
        }
      }),
    [rows],
  )

  const simulation = useMemo(
    () =>
      simulateDebtPayoff(
        parsedDebts,
        extraMonthlyValue,
        strategy,
        oneTimeExtraValue,
        t.meta.numberLocale,
      ),
    [
      parsedDebts,
      extraMonthlyValue,
      strategy,
      oneTimeExtraValue,
      t.meta.numberLocale,
    ],
  )

  const alternateStrategy: PayoffStrategy =
    strategy === 'avalanche' ? 'snowball' : 'avalanche'

  const alternateSimulation = useMemo(
    () =>
      simulateDebtPayoff(
        parsedDebts,
        extraMonthlyValue,
        alternateStrategy,
        oneTimeExtraValue,
        t.meta.numberLocale,
      ),
    [
      parsedDebts,
      extraMonthlyValue,
      alternateStrategy,
      oneTimeExtraValue,
      t.meta.numberLocale,
    ],
  )

  const totalDebtValue = useMemo(
    () => parsedDebts.reduce((sum, debt) => sum + debt.balanceCOP, 0),
    [parsedDebts],
  )

  const activeDebtsCount = useMemo(
    () => parsedDebts.filter((debt) => debt.balanceCOP > 0).length,
    [parsedDebts],
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (activeDebtsCount === 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_debt', {
        strategy,
        debts_count: activeDebtsCount,
        currency,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [activeDebtsCount, strategy, currency, simulation.totalMonths, simulation.totalInterestPaid])

  const interestDifferenceVsAlt = Math.round(
    alternateSimulation.totalInterestPaid - simulation.totalInterestPaid,
  )

  const highestRateActiveDebt = useMemo(() => {
    const active = parsedDebts.filter((debt) => debt.balanceCOP > 0)
    if (active.length === 0) return null
    return active.reduce((max, curr) =>
      curr.eaPercent > max.eaPercent ? curr : max,
    )
  }, [parsedDebts])

  const highRateDebtAlert = useMemo(() => {
    if (!highestRateActiveDebt) return null
    const ea = highestRateActiveDebt.eaPercent
    const monthlyPct = (Math.pow(1 + ea / 100, 1 / 12) - 1) * 100

    const isHigh =
      (language === 'es' && ea >= 23) ||
      (language === 'en' && ea >= 21) ||
      (language === 'pt' && monthlyPct >= 4)

    if (!isHigh) return null

    const formattedRate =
      language === 'pt'
        ? `${formatPercent(monthlyPct / 100)}% ${t.meta.monthlyRateShort}`
        : `${formatPercent(ea / 100)}% ${t.meta.annualRateShort}`

    return {
      debtName: highestRateActiveDebt.name,
      formattedRate,
    }
  }, [
    formatPercent,
    highestRateActiveDebt,
    language,
    t.meta.annualRateShort,
    t.meta.monthlyRateShort,
  ])

  function handleUpdateText(id: string, name: string) {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, name } : row)),
    )
  }

  function handleUpdateAmountField(
    id: string,
    field: 'balanceInput' | 'minPaymentInput',
    rawValue: string,
  ) {
    const digitsOnly = rawValue.replace(/\D/g, '')
    if (digitsOnly.length > 10) return
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        if (field === 'minPaymentInput') {
          return {
            ...row,
            minPaymentInput: digitsOnly,
            isMinPaymentManual: true,
          }
        }
        return recalculateMinPaymentForTerm({
          ...row,
          balanceInput: digitsOnly,
        })
      }),
    )
  }

  function handleUpdateTermMonths(id: string, rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 3) return
    const parsed = digitsOnly === '' ? 0 : Number.parseInt(digitsOnly, 10)
    if (parsed > 360) return

    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        return recalculateMinPaymentForTerm({
          ...row,
          termMonthsInput: digitsOnly,
          isMinPaymentManual: false,
        })
      }),
    )
  }

  function handleUpdateRate(id: string, rawValue: string) {
    const normalized = rawValue.replace(',', '.')
    if (normalized === '' || /^\d{0,3}(\.\d{0,2})?$/.test(normalized)) {
      const numeric = Number(normalized)
      setRows((prev) =>
        prev.map((row) => {
          if (row.id !== id) return row
          const maxAllowed = row.ratePeriod === 'monthly' ? 100 : 999.99
          if (normalized !== '' && numeric > maxAllowed) return row
          return recalculateMinPaymentForTerm({
            ...row,
            eaInput: rawValue,
            selectedEntityId: '',
          })
        }),
      )
    }
  }

  function handleStepRowRate(id: string, delta: number) {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        const current = parseRateInput(row.eaInput)
        const maxAllowed = row.ratePeriod === 'monthly' ? 100 : 999.99
        const nextVal = Math.min(maxAllowed, Math.max(0, current + delta))
        return recalculateMinPaymentForTerm({
          ...row,
          eaInput: formatStepRate(nextVal),
          selectedEntityId: '',
        })
      }),
    )
  }

  function handleToggleRowPeriod(id: string) {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        const current = parseRateInput(row.eaInput)
        if (row.ratePeriod === 'annual') {
          const monthlyPct = (Math.pow(1 + current / 100, 1 / 12) - 1) * 100
          return recalculateMinPaymentForTerm({
            ...row,
            ratePeriod: 'monthly',
            eaInput: formatStepRate(monthlyPct),
            selectedEntityId: '',
          })
        }
        const annualPct = monthlyToEaRate(current)
        return recalculateMinPaymentForTerm({
          ...row,
          ratePeriod: 'annual',
          eaInput: formatStepRate(annualPct),
          selectedEntityId: '',
        })
      }),
    )
  }

  function handleSelectRowEntity(id: string, entityId: string) {
    const entity = bankRates.find((item) => item.id === entityId)
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        if (!entity) {
          return { ...row, selectedEntityId: '' }
        }
        const previousEntity = bankRates.find(
          (item) => item.id === row.selectedEntityId,
        )
        const isDefaultName =
          row.name.trim() === '' ||
          t.debtPayoff.defaultDebts.some((d) => d.name === row.name) ||
          (previousEntity && row.name === previousEntity.name) ||
          /^(Deuda|Debt|Dívida)\s+#?\d+/i.test(row.name.trim())

        return recalculateMinPaymentForTerm({
          ...row,
          selectedEntityId: entity.id,
          eaInput: String(entity.rate),
          ratePeriod: entity.ratePeriod,
          name: isDefaultName ? entity.name : row.name,
        })
      }),
    )
  }

  function handleAddDebt() {
    const newId = `debt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setRows((prev) => [
      ...prev,
      {
        id: newId,
        name: t.debtPayoff.newDebtDefaultName(prev.length + 1),
        balanceInput: '',
        eaInput: t.debtPayoff.newDebtDefaultEa,
        ratePeriod: 'annual',
        minPaymentInput: '',
        termMonthsInput: '',
        selectedEntityId: '',
      },
    ])
  }

  function handleRemoveDebt(id: string) {
    setRows((prev) => prev.filter((row) => row.id !== id))
  }

  function handleExtraChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '')
    if (digitsOnly.length > 10) return
    setExtraMonthlyInput(digitsOnly)
  }

  function handleOneTimeExtraChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setOneTimeExtraInput(digitsOnly)
  }

  const activeStrategyName =
    strategy === 'avalanche'
      ? t.debtPayoff.avalancheName
      : t.debtPayoff.snowballName
  const alternateStrategyName =
    alternateStrategy === 'avalanche'
      ? t.debtPayoff.avalancheName
      : t.debtPayoff.snowballName

  function handleOpenSave() {
    const firstRow = rows[0]
    const firstEntity = firstRow
      ? bankRates.find((b) => b.id === firstRow.selectedEntityId)
      : undefined
    const defaultName = firstEntity
      ? `${activeStrategyName} · ${firstEntity.name}`
      : `${activeStrategyName} (${rows.length} ${t.myPlan.typeDebtPayoff})`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    const cleanName =
      planNameInput.trim() || `${activeStrategyName} · ${currency}`

    const selectedEntities = rows
      .map((r) => bankRates.find((b) => b.id === r.selectedEntityId)?.name)
      .filter((n): n is string => Boolean(n))

    const rateSummary = rows
      .slice(0, 2)
      .map(
        (r) =>
          `${r.eaInput || '0'}% ${r.ratePeriod === 'monthly' ? t.meta.monthlyRateShort : t.meta.annualRateShort}`,
      )
      .join(' · ')

    await savePlan({
      type: 'debt-payoff',
      name: cleanName,
      entityName:
        selectedEntities.length > 0 ? selectedEntities.join(', ') : undefined,
      rateSummary: rateSummary || `${activeStrategyName}`,
      currency,
      language,
      debtPayoffData: {
        strategy,
        extraMonthlyInput,
        oneTimeExtraInput: oneTimeExtraInput || undefined,
        rows: rows.map((r) => ({
          id: r.id,
          name: r.name,
          balanceInput: r.balanceInput,
          eaInput: r.eaInput,
          ratePeriod: r.ratePeriod,
          minPaymentInput: r.minPaymentInput,
          termMonthsInput: r.termMonthsInput || undefined,
          selectedEntityId: r.selectedEntityId || undefined,
        })),
        totalMonths: simulation.totalMonths,
        interestSaved: simulation.interestSaved,
        totalDebt: totalDebtValue,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  return (
    <section aria-labelledby="debt-simulator-title" className="space-y-6">
      {/* Caja educativa plegable: Guía rápida en 3 pasos */}
      <div className="slp-card overflow-hidden rounded-2xl border border-ui-box-border bg-ui-box shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ui-badge-border bg-ui-badge-bg text-ui-badge-text"
            >
              <HelpCircle className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-ui-ink sm:text-base">
              {t.debtPayoff.quickGuide.title}
            </h2>
          </div>

          <button
            type="button"
            aria-expanded={isGuideOpen}
            aria-controls="debt-quick-guide-panel"
            onClick={() => setIsGuideOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ui-card-border bg-ui-card px-3 py-1.5 text-xs font-semibold text-ui-cta transition-colors hover:border-ui-cta hover:bg-ui-box-alt"
          >
            <span>
              {isGuideOpen
                ? t.debtPayoff.quickGuide.hideLabel
                : t.debtPayoff.quickGuide.showLabel}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                isGuideOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        <div
          id="debt-quick-guide-panel"
          className={`grid transition-all duration-300 ease-out ${
            isGuideOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid gap-3 border-t border-ui-box-border px-5 py-4 sm:px-6 md:grid-cols-3">
              {/* Paso 1 */}
              <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
                <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                  {t.debtPayoff.quickGuide.step1Title}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                  {t.debtPayoff.quickGuide.step1Body}
                </p>
              </div>

              {/* Paso 2 */}
              <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
                <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                  {t.debtPayoff.quickGuide.step2Title}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                  {t.debtPayoff.quickGuide.step2Body}
                </p>
              </div>

              {/* Paso 3 */}
              <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                    {t.debtPayoff.quickGuide.step3Title}
                  </span>
                  <span className="text-xs font-semibold text-ui-ink">
                    {t.debtPayoff.quickGuide.step3Intro}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ui-ink-muted">
                  <li>
                    <strong className="font-bold text-ui-cta">
                      {t.debtPayoff.quickGuide.avalancheLabel}
                    </strong>{' '}
                    {t.debtPayoff.quickGuide.avalancheDesc}
                  </li>
                  <li>
                    <strong className="font-bold text-ui-badge-text">
                      {t.debtPayoff.quickGuide.snowballLabel}
                    </strong>{' '}
                    {t.debtPayoff.quickGuide.snowballDesc}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjeta principal de configuración de deudas y estrategia */}
      <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-8">
        <div className="flex flex-col gap-3 border-b border-ui-box-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
              <Sparkles
                className="h-3.5 w-3.5 text-ui-badge-text"
                aria-hidden="true"
              />
              <span>{t.debtPayoff.badge}</span>
            </div>
            <h2
              id="debt-simulator-title"
              className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
            >
              {t.debtPayoff.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <p className="text-sm text-ui-ink-muted sm:max-w-xs sm:text-right">
              {t.debtPayoff.subtitle}
            </p>
            <select
              aria-label={t.calculator.currencySelectAria}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="cursor-pointer rounded-lg border border-ui-badge-border bg-ui-badge-bg px-2.5 py-1.5 text-xs font-bold text-ui-badge-text outline-none transition hover:opacity-90 focus:border-ui-cta"
            >
              {CURRENCY_OPTIONS.map((code) => (
                <option key={code} value={code}>
                  {code} ▾
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bloque protagonista siempre visible: Abono extra a capital */}
        <div className="mt-6 rounded-2xl border border-[#F5C6B3] border-l-4 border-l-[#D95D39] bg-ui-card p-4 shadow-xs sm:p-5">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ui-badge-text">
                    {t.debtPayoff.extraPrincipalBadge}
                  </span>
                  <label
                    htmlFor="debt-extra-monthly"
                    className="text-sm font-extrabold text-ui-ink"
                  >
                    {t.debtPayoff.extraMonthlyHeading}
                  </label>
                </div>
                {extraMonthlyValue > 0 && (
                  <button
                    type="button"
                    onClick={() => setExtraMonthlyInput('')}
                    className="text-xs font-semibold text-ui-badge-text underline underline-offset-2 hover:text-ui-affiliate"
                  >
                    {t.debtPayoff.clearExtraLabel}
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3.5 text-base font-bold text-ui-cta">
                  {t.meta.currencySymbol}
                </span>
                <input
                  id="debt-extra-monthly"
                  type="text"
                  inputMode="numeric"
                  value={formatDigitsDisplay(extraMonthlyInput)}
                  onChange={(e) => handleExtraChange(e.target.value)}
                  placeholder={t.debtPayoff.extraMonthlyPlaceholder}
                  className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-3 pl-10 pr-32 text-base font-extrabold tabular-nums text-ui-ink outline-none transition-all focus:border-[#6B4F3A] focus:bg-white focus:ring-2 focus:ring-[#6B4F3A]/15"
                />
                <div className="absolute right-2.5 flex items-center gap-1 rounded-lg border border-ui-badge-border bg-ui-badge-bg px-1.5 py-0.5 text-xs font-bold text-ui-badge-text">
                  <select
                    aria-label={t.calculator.currencySelectAria}
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                    className="cursor-pointer bg-transparent font-bold text-ui-badge-text outline-none"
                  >
                    {CURRENCY_OPTIONS.map((code) => (
                      <option key={code} value={code}>
                        {code} ▾
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] font-semibold">
                    / {t.debtPayoff.monthSingular}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {t.debtPayoff.extraPresets.map((preset) => {
                  const isActive = extraMonthlyValue === preset
                  return (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setExtraMonthlyInput(isActive ? '' : String(preset))
                      }
                      className={`rounded-lg border px-2.5 py-2 text-center text-xs font-bold tabular-nums transition-all ${
                        isActive
                          ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-white shadow-xs hover:bg-[#543D2C]'
                          : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#6B4F3A] hover:bg-[#6B4F3A] hover:text-white'
                      }`}
                    >
                      +{formatCurrency(preset)}
                    </button>
                  )
                })}
              </div>

              {/* Abono único / puntual a capital en el mes 1 */}
              <div className="mt-4 border-t border-dashed border-ui-box-border pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="debt-one-time-extra"
                    className="text-xs font-bold text-ui-ink sm:text-sm"
                  >
                    {t.debtPayoff.oneTimeExtraHeading}
                  </label>
                  {oneTimeExtraValue > 0 && (
                    <button
                      type="button"
                      onClick={() => setOneTimeExtraInput('')}
                      className="text-xs font-semibold text-ui-badge-text underline underline-offset-2 hover:text-ui-affiliate"
                    >
                      {t.debtPayoff.clearExtraLabel}
                    </button>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-ui-ink-muted">
                  {t.debtPayoff.oneTimeExtraHint}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-12 sm:items-center">
                  <div className="relative flex items-center sm:col-span-5">
                    <span className="pointer-events-none absolute left-3 text-sm font-bold text-[#6B4F3A]">
                      {t.meta.currencySymbol}
                    </span>
                    <input
                      id="debt-one-time-extra"
                      type="text"
                      inputMode="numeric"
                      value={formatDigitsDisplay(oneTimeExtraInput)}
                      onChange={(e) => handleOneTimeExtraChange(e.target.value)}
                      placeholder={t.debtPayoff.oneTimeExtraPlaceholder}
                      className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2 pl-8 pr-3 text-sm font-extrabold tabular-nums text-ui-ink outline-none transition-all focus:border-[#6B4F3A] focus:bg-white focus:ring-2 focus:ring-[#6B4F3A]/15"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:col-span-7">
                    {t.debtPayoff.oneTimePresets.map((preset) => {
                      const isActive = oneTimeExtraValue === preset
                      return (
                        <button
                          key={preset}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() =>
                            setOneTimeExtraInput(isActive ? '' : String(preset))
                          }
                          className={`rounded-lg border px-2 py-2 text-center text-[11px] font-bold tabular-nums transition-all ${
                            isActive
                              ? 'slp-hc-primary border-[#D95D39] bg-[#D95D39] text-white shadow-xs hover:bg-[#B84929]'
                              : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#D95D39] hover:bg-[#FCEEE8] hover:text-[#9C3A1E]'
                          }`}
                        >
                          +{formatCurrency(preset)}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-ui-box-border bg-ui-box-alt p-3.5 text-xs leading-relaxed text-ui-ink lg:col-span-5">
              <p className="font-medium text-ui-ink">
                {t.debtPayoff.extraPrincipalNote}
              </p>
              {activeDebtsCount > 0 &&
                !simulation.reachedMaxMonths &&
                !simulation.baselineReachedMaxMonths &&
                (simulation.monthsSaved > 0 || simulation.interestSaved > 0) && (
                  <p className="mt-2.5 rounded-lg border border-ui-success-border bg-ui-success-bg px-3 py-2 font-bold text-ui-success">
                    {t.debtPayoff.directComparisonBanner(
                      simulation.baselineMonths,
                      simulation.totalMonths,
                      simulation.monthsSaved,
                      formatCurrency(simulation.interestSaved),
                    )}
                  </p>
                )}
            </div>
          </div>
        </div>

        {/* Lista editable de deudas */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-ui-ink">
                {t.debtPayoff.debtsHeading(rows.length)}
              </h3>
              <p className="text-xs text-ui-ink-muted">
                {t.debtPayoff.debtsSubheading}
              </p>
            </div>
            {rows.length > 0 && (
              <button
                type="button"
                onClick={handleAddDebt}
                className="slp-hc-primary inline-flex items-center gap-1.5 rounded-xl bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-ui-cta-hover"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.debtPayoff.addDebt}</span>
              </button>
            )}
          </div>

          {rows.length === 0 ? (
            <div className="rounded-2xl border border-ui-card-border bg-ui-card px-6 py-10 text-center shadow-2xs">
              <div
                aria-hidden="true"
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-ui-badge-border bg-ui-badge-bg text-ui-badge-text"
              >
                <PiggyBank className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-bold text-ui-ink">
                {t.debtPayoff.emptyTitle}
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                {t.debtPayoff.emptySubtitle}
              </p>
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={handleAddDebt}
                  className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-5 py-2.5 text-sm font-bold text-ui-cta-text shadow-xs transition-colors hover:bg-ui-cta-hover"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.debtPayoff.emptyAddDebt}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {rows.map((row, index) => {
                const balanceValue = parseDigitsInput(row.balanceInput)
                const rawRate = parseRateInput(row.eaInput)
                const monthlyRate =
                  row.ratePeriod === 'monthly'
                    ? rawRate / 100
                    : Math.pow(1 + rawRate / 100, 1 / 12) - 1
                const minPaymentValue = parseDigitsInput(row.minPaymentInput)
                const approxMonthlyInterest = balanceValue * monthlyRate
                const minBelowInterest =
                  balanceValue > 0 && minPaymentValue <= approxMonthlyInterest

                const unitLabel =
                  row.ratePeriod === 'monthly'
                    ? t.meta.monthlyRateShort
                    : t.meta.annualRateShort

                return (
                  <div
                    key={row.id}
                    className="rounded-xl border border-ui-card-border border-l-4 border-l-ui-accent-warm bg-ui-card p-4 shadow-2xs transition-colors hover:border-ui-box-border"
                  >
                    {/* Selector rápido de entidad financiera para esta deuda */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`debt-entity-${row.id}`}
                        className="text-[11px] font-bold uppercase tracking-wider text-ui-accent-warm"
                      >
                        {t.debtPayoff.entityLabel}
                      </label>
                      <select
                        id={`debt-entity-${row.id}`}
                        value={row.selectedEntityId}
                        onChange={(e) =>
                          handleSelectRowEntity(row.id, e.target.value)
                        }
                        className="w-full cursor-pointer rounded-lg border border-ui-card-border bg-ui-footer px-2.5 py-1.5 text-xs font-semibold text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white sm:w-auto sm:min-w-64"
                      >
                        <option value="">
                          {t.debtPayoff.entitySelectPlaceholder}
                        </option>
                        {bankRates.map((entity) => (
                          <option key={entity.id} value={entity.id}>
                            {entity.name} —{' '}
                            {String(entity.rate).replace(
                              '.',
                              t.meta.decimalSeparator,
                            )}
                            {entity.rateUnitLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                      {/* Nombre */}
                      <div className="sm:col-span-3">
                        <label
                          htmlFor={`debt-name-${row.id}`}
                          className="block text-xs font-semibold text-ui-ink"
                        >
                          {t.debtPayoff.debtNameLabel(index)}
                        </label>
                        <input
                          id={`debt-name-${row.id}`}
                          type="text"
                          value={row.name}
                          onChange={(e) =>
                            handleUpdateText(row.id, e.target.value)
                          }
                          placeholder={t.debtPayoff.debtNamePlaceholder}
                          className="mt-1 w-full rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2 text-sm font-semibold text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                        />
                      </div>

                      {/* Saldo actual */}
                      <div className="sm:col-span-3">
                        <label
                          htmlFor={`debt-balance-${row.id}`}
                          className="block text-xs font-semibold text-ui-ink"
                        >
                          {t.debtPayoff.balanceLabel}
                        </label>
                        <div className="relative mt-1 flex items-center">
                          <span className="pointer-events-none absolute left-3 text-xs font-bold text-ui-cta">
                            {t.meta.currencySymbol}
                          </span>
                          <input
                            id={`debt-balance-${row.id}`}
                            type="text"
                            inputMode="numeric"
                            value={formatDigitsDisplay(row.balanceInput)}
                            onChange={(e) =>
                              handleUpdateAmountField(
                                row.id,
                                'balanceInput',
                                e.target.value,
                              )
                            }
                            placeholder={t.debtPayoff.balancePlaceholder}
                            className="w-full rounded-lg border border-ui-card-border bg-ui-footer py-2 pl-9 pr-3 text-sm font-bold tabular-nums text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                          />
                        </div>
                      </div>

                      {/* Tasa editable con botones -0.5% / +0.5% */}
                      <div className="sm:col-span-3">
                        <div className="flex items-center justify-between gap-1">
                          <label
                            htmlFor={`debt-ea-${row.id}`}
                            className="block text-xs font-semibold text-ui-ink"
                          >
                            {t.debtPayoff.rateLabel}
                          </label>
                          <button
                            type="button"
                            onClick={() => handleToggleRowPeriod(row.id)}
                            aria-label={t.calculator.rateModeToggleAria}
                            className="rounded border border-ui-badge-border bg-ui-badge-bg px-1.5 py-0.5 text-[10px] font-bold text-ui-badge-text hover:opacity-90"
                          >
                            {unitLabel}
                          </button>
                        </div>
                        <div className="mt-1 flex items-stretch gap-1">
                          <button
                            type="button"
                            onClick={() => handleStepRowRate(row.id, -0.5)}
                            aria-label={t.debtPayoff.rateStepDownAria}
                            className="flex shrink-0 items-center justify-center rounded-lg border border-ui-card-border bg-ui-footer px-2 text-xs font-bold text-ui-cta transition hover:border-ui-cta hover:bg-ui-box-alt"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <div className="relative flex flex-1 items-center">
                            <input
                              id={`debt-ea-${row.id}`}
                              type="text"
                              inputMode="decimal"
                              value={row.eaInput}
                              onChange={(e) =>
                                handleUpdateRate(row.id, e.target.value)
                              }
                              placeholder={t.debtPayoff.ratePlaceholder}
                              className="w-full rounded-lg border border-ui-card-border bg-ui-footer py-2 pl-2.5 pr-11 text-sm font-bold tabular-nums text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                            />
                            <span className="pointer-events-none absolute right-2 text-[10px] font-bold text-ui-cta">
                              % {unitLabel}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleStepRowRate(row.id, 0.5)}
                            aria-label={t.debtPayoff.rateStepUpAria}
                            className="flex shrink-0 items-center justify-center rounded-lg border border-ui-card-border bg-ui-footer px-2 text-xs font-bold text-ui-cta transition hover:border-ui-cta hover:bg-ui-box-alt"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Cuota mínima + botón eliminar */}
                      <div className="flex items-end gap-2 sm:col-span-3">
                        <div className="flex-1">
                          <label
                            htmlFor={`debt-min-${row.id}`}
                            className="block text-xs font-semibold text-ui-ink"
                          >
                            {t.debtPayoff.minPaymentLabel}
                          </label>
                          <div className="relative mt-1 flex items-center">
                            <span className="pointer-events-none absolute left-3 text-xs font-bold text-ui-cta">
                              {t.meta.currencySymbol}
                            </span>
                            <input
                              id={`debt-min-${row.id}`}
                              type="text"
                              inputMode="numeric"
                              value={formatDigitsDisplay(row.minPaymentInput)}
                              onChange={(e) =>
                                handleUpdateAmountField(
                                  row.id,
                                  'minPaymentInput',
                                  e.target.value,
                                )
                              }
                              placeholder={t.debtPayoff.minPaymentPlaceholder}
                              className="w-full rounded-lg border border-ui-card-border bg-ui-footer py-2 pl-9 pr-3 text-sm font-bold tabular-nums text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveDebt(row.id)}
                          aria-label={t.debtPayoff.removeDebtAria(
                            row.name || String(index + 1),
                          )}
                          title={t.debtPayoff.removeDebtTitle}
                          className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-lg border border-ui-card-border bg-ui-footer text-ui-ink-muted transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Plazo pactado opcional por deuda (auto-calcula cuota fija) */}
                    <div className="mt-3 flex flex-col gap-2 rounded-xl border border-ui-box-border bg-ui-box-alt/70 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor={`debt-term-${row.id}`}
                          className="text-xs font-bold text-[#6B4F3A]"
                        >
                          {t.debtPayoff.termMonthsLabel}:
                        </label>
                        <input
                          id={`debt-term-${row.id}`}
                          type="text"
                          inputMode="numeric"
                          value={row.termMonthsInput}
                          onChange={(e) =>
                            handleUpdateTermMonths(row.id, e.target.value)
                          }
                          placeholder={t.debtPayoff.termMonthsPlaceholder}
                          className="w-24 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-xs font-bold tabular-nums text-ui-ink outline-none focus:border-[#6B4F3A]"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {t.debtPayoff.termMonthsPresets.map((termPreset) => {
                            const isTermSelected =
                              row.termMonthsInput === String(termPreset)
                            return (
                              <button
                                key={termPreset}
                                type="button"
                                aria-pressed={isTermSelected}
                                onClick={() =>
                                  handleUpdateTermMonths(
                                    row.id,
                                    isTermSelected ? '' : String(termPreset),
                                  )
                                }
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold tabular-nums transition ${
                                  isTermSelected
                                    ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-white'
                                    : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A]'
                                }`}
                              >
                                {termPreset} {t.debtPayoff.monthPlural}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                      <span className="text-[11px] text-ui-ink-muted">
                        {t.debtPayoff.termAutoCalcHint}
                      </span>
                    </div>

                    {minBelowInterest && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-ui-badge-text">
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0 text-ui-affiliate"
                          aria-hidden="true"
                        />
                        <span>
                          {t.debtPayoff.minBelowInterestWarning(
                            formatCurrency(approxMonthlyInterest),
                          )}
                        </span>
                      </p>
                    )}
                  </div>
                )
              })}

              <p className="text-[11px] leading-relaxed text-ui-ink-muted">
                {REFERENCE_RATE_NOTES[language]}
              </p>
            </div>
          )}
        </div>

        {/* Selector visual de estrategia */}
        {rows.length > 0 && (
          <div className="mt-7 border-t border-ui-box-border pt-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ui-ink">
                {t.debtPayoff.strategyHeading}
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ui-ink-muted">
                <ArrowDownUp className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                {t.debtPayoff.strategyInstantHint}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* Método Avalancha */}
              <button
                type="button"
                aria-pressed={strategy === 'avalanche'}
                onClick={() => setStrategy('avalanche')}
                className={`flex flex-col justify-between rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                  strategy === 'avalanche'
                    ? 'border-ui-cta bg-ui-card shadow-sm'
                    : 'border-ui-card-border bg-ui-footer hover:border-ui-box-border hover:bg-ui-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ui-ink">
                      <Flame
                        aria-hidden="true"
                        className={`h-4 w-4 ${
                          strategy === 'avalanche'
                            ? 'text-ui-cta'
                            : 'text-ui-affiliate'
                        }`}
                      />
                      {t.debtPayoff.avalancheTitle}
                    </span>
                    <span className="rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ui-badge-text">
                      {t.debtPayoff.avalancheBadge}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted">
                    {t.debtPayoff.avalancheDescPrefix}
                    <strong className="text-ui-ink">
                      {t.debtPayoff.avalancheDescHighlight}
                    </strong>
                    {t.debtPayoff.avalancheDescSuffix}
                  </p>
                </div>
              </button>

              {/* Método Bola de Nieve */}
              <button
                type="button"
                aria-pressed={strategy === 'snowball'}
                onClick={() => setStrategy('snowball')}
                className={`flex flex-col justify-between rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                  strategy === 'snowball'
                    ? 'border-ui-cta bg-ui-card shadow-sm'
                    : 'border-ui-card-border bg-ui-footer hover:border-ui-box-border hover:bg-ui-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ui-ink">
                      <Snowflake
                        aria-hidden="true"
                        className={`h-4 w-4 ${
                          strategy === 'snowball'
                            ? 'text-ui-cta'
                            : 'text-ui-ink-muted'
                        }`}
                      />
                      {t.debtPayoff.snowballTitle}
                    </span>
                    <span className="rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ui-badge-text">
                      {t.debtPayoff.snowballBadge}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted">
                    {t.debtPayoff.snowballDescPrefix}
                    <strong className="text-ui-ink">
                      {t.debtPayoff.snowballDescHighlight}
                    </strong>
                    {t.debtPayoff.snowballDescSuffix}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Tarjetas de impacto visual */}
      {activeDebtsCount > 0 && (
        <>
          {(simulation.reachedMaxMonths ||
            simulation.baselineReachedMaxMonths) && (
            <div
              role="alert"
              className="slp-card flex items-start gap-3 rounded-2xl border border-ui-badge-border bg-ui-badge-bg p-4 text-sm text-ui-ink shadow-sm"
            >
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-ui-affiliate"
                aria-hidden="true"
              />
              <div>
                {simulation.reachedMaxMonths ? (
                  <p>
                    <strong className="font-bold text-ui-badge-text">
                      {t.debtPayoff.maxMonthsReachedTitle}
                    </strong>{' '}
                    {t.debtPayoff.maxMonthsReachedBody}
                  </p>
                ) : (
                  <p>
                    <strong className="font-bold text-ui-success">
                      {t.debtPayoff.rescuedTitle}
                    </strong>{' '}
                    {t.debtPayoff.rescuedBodyPrefix}{' '}
                    <strong className="tabular-nums">
                      {simulation.totalMonths}{' '}
                      {simulation.totalMonths === 1
                        ? t.debtPayoff.monthSingular
                        : t.debtPayoff.monthPlural}
                    </strong>
                    {t.debtPayoff.rescuedBodySuffix}.
                  </p>
                )}
              </div>
            </div>
          )}

          {highRateDebtAlert && (
            <div
              role="note"
              aria-live="polite"
              className="slp-card flex items-start gap-3 rounded-2xl border border-ui-badge-border bg-ui-badge-bg p-4 text-xs leading-relaxed text-ui-ink shadow-sm sm:text-sm"
            >
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-ui-affiliate"
                aria-hidden="true"
              />
              <p>
                <strong className="font-bold text-ui-badge-text">
                  {t.debtPayoff.highRateAlertTitle}
                </strong>{' '}
                {t.debtPayoff.highRateAlertBody(
                  highRateDebtAlert.debtName,
                  highRateDebtAlert.formattedRate,
                )}
              </p>
            </div>
          )}

          <div aria-live="polite" className="grid gap-4 md:grid-cols-3">
            {/* Meses exactos para quedar libre de deudas */}
            <div className="slp-dark-card rounded-2xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card p-6 text-ui-ink shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
                  {t.debtPayoff.debtFreeInTitle}
                </span>
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-box-border bg-ui-box text-ui-cta"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2.5 text-3xl font-extrabold tracking-tight tabular-nums text-ui-ink sm:text-4xl">
                {simulation.reachedMaxMonths
                  ? t.debtPayoff.monthsCapLabel
                  : `${simulation.totalMonths} ${simulation.totalMonths === 1 ? t.debtPayoff.monthSingular : t.debtPayoff.monthPlural}`}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted">
                {simulation.reachedMaxMonths ? (
                  t.debtPayoff.monthsCapHint
                ) : (
                  <>
                    {t.debtPayoff.equivalentToPrefix}{' '}
                    <span className="font-semibold text-ui-ink">
                      {formatDurationLabel(simulation.totalMonths, t.debtPayoff)}
                    </span>
                    {simulation.monthsSaved > 0 && (
                      <>
                        {' '}
                        ·{' '}
                        <span className="font-bold text-ui-success">
                          {t.debtPayoff.fromBaselinePrefix}{' '}
                          {simulation.baselineMonths}{' '}
                          {t.debtPayoff.toNewMonthsConnector}{' '}
                          {simulation.totalMonths}{' '}
                          {simulation.totalMonths === 1
                            ? t.debtPayoff.monthSingular
                            : t.debtPayoff.monthPlural}{' '}
                          ({simulation.monthsSaved}{' '}
                          {simulation.monthsSaved === 1
                            ? t.debtPayoff.monthSingular
                            : t.debtPayoff.monthPlural}{' '}
                          {t.debtPayoff.lessThanMinOnly})
                        </span>
                      </>
                    )}
                  </>
                )}
              </p>
            </div>

            {/* Dinero ahorrado en intereses */}
            <div className="slp-card rounded-2xl border border-ui-card-border border-t-4 border-t-ui-success bg-ui-card p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-ui-success">
                  {t.debtPayoff.interestSavedTitle}
                </span>
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-success-border bg-ui-success-bg text-ui-success"
                >
                  <PiggyBank className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2.5 text-3xl font-extrabold tracking-tight tabular-nums text-ui-success sm:text-4xl">
                {formatCurrency(simulation.interestSaved)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted tabular-nums">
                {t.debtPayoff.vsMinOnlyPrefix}
                <span className="font-semibold text-ui-ink">
                  {formatCurrency(simulation.baselineInterestPaid)}
                </span>{' '}
                {t.debtPayoff.vsMinOnlySuffix}
              </p>
            </div>

            {/* Intereses totales del plan + compromiso mensual */}
            <div className="slp-card rounded-2xl border border-ui-card-border border-t-4 border-t-ui-affiliate bg-ui-card p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-ui-badge-text">
                  {t.debtPayoff.totalPlanInterestTitle}
                </span>
                <AlertTriangle
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-ui-affiliate"
                />
              </div>
              <p className="mt-2.5 text-2xl font-extrabold tracking-tight tabular-nums text-ui-badge-text sm:text-3xl">
                {formatCurrency(simulation.totalInterestPaid)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted tabular-nums">
                {t.debtPayoff.totalDebtLabel}{' '}
                <strong className="text-ui-ink">
                  {formatCurrency(totalDebtValue)}
                </strong>{' '}
                · {t.debtPayoff.monthlyPlanLabel}{' '}
                <strong className="text-ui-cta">
                  {formatCurrency(simulation.totalMonthlyCommitmentCOP)}
                </strong>
              </p>
            </div>
          </div>

          {/* Botón Guardar en Mi Plan y Compartir por WhatsApp */}
          <div className="slp-card rounded-xl border border-ui-box-border bg-ui-box p-4 shadow-sm">
            {!isSaveOpen ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleOpenSave}
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-ui-cta-hover sm:text-sm"
                  >
                    <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{t.myPlan.saveButton}</span>
                  </button>

                  {activeDebtsCount > 0 && (
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        [
                          'Mi plan para salir de deudas en Sin Letra Pequeña (comprainteligente.me)',
                          '',
                          `• Estrategia: ${strategy === 'avalanche' ? t.debtPayoff.avalancheName : t.debtPayoff.snowballName}`,
                          `• Deuda total: ${formatCurrency(totalDebtValue)} ${currency}`,
                          `• Compromiso mensual: ${formatCurrency(simulation.totalMonthlyCommitmentCOP)} ${currency}`,
                          `• Libre de deudas en: ${simulation.totalMonths} ${simulation.totalMonths === 1 ? t.debtPayoff.monthSingular : t.debtPayoff.monthPlural}`,
                          `• Ahorro proyectado en intereses: ${formatCurrency(simulation.interestSaved)} ${currency}`,
                          '',
                          'Arma tu propio plan aquí: https://comprainteligente.me/salir-de-deudas',
                        ].join('\n'),
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.debtPayoff.shareWhatsappAria}
                      onClick={() =>
                        trackEvent('share_whatsapp', {
                          tool: 'debt-payoff',
                          currency,
                          strategy,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-ui-affiliate px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-ui-affiliate-hover sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.debtPayoff.shareWhatsappButton}</span>
                    </a>
                  )}
                </div>

                {savedNotice && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center gap-2 text-xs font-bold text-ui-success"
                  >
                    <CheckCircle2 className="h-4 w-4 text-ui-success" aria-hidden="true" />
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
            ) : (
              <form onSubmit={handleConfirmSave} className="space-y-3">
                <label
                  htmlFor="save-debt-plan-name"
                  className="block text-xs font-bold text-ui-ink"
                >
                  {t.myPlan.saveDialogTitle}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="save-debt-plan-name"
                    type="text"
                    value={planNameInput}
                    onChange={(e) => setPlanNameInput(e.target.value)}
                    placeholder={t.myPlan.planNamePlaceholderDebt}
                    className="flex-1 rounded-lg border border-ui-card-border bg-ui-card px-3 py-2 text-sm font-medium text-ui-ink outline-none focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="slp-hc-primary rounded-lg bg-ui-cta px-3.5 py-2 text-xs font-bold text-white transition hover:bg-ui-cta-hover"
                    >
                      {t.myPlan.confirmSave}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSaveOpen(false)}
                      className="rounded-lg border border-ui-card-border bg-ui-card px-3.5 py-2 text-xs font-semibold text-ui-ink transition hover:bg-ui-bg"
                    >
                      {t.myPlan.cancelSave}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Nota comparativa entre Avalancha y Bola de Nieve */}
          {Math.abs(interestDifferenceVsAlt) >= 10 && (
            <div
              aria-live="polite"
              className="slp-card rounded-xl border border-ui-box-border bg-ui-box-alt px-4 py-3 text-xs text-ui-ink shadow-2xs sm:text-sm"
            >
              {interestDifferenceVsAlt > 0 ? (
                <p>
                  <strong className="font-bold text-ui-success">
                    {t.debtPayoff.mathAdvantageTitle}
                  </strong>{' '}
                  {t.debtPayoff.advantageText(
                    activeStrategyName,
                    formatCurrency(interestDifferenceVsAlt),
                    alternateStrategyName,
                  )}
                </p>
              ) : (
                <p>
                  <strong className="font-bold text-ui-accent-warm">
                    {t.debtPayoff.transparentFactTitle}
                  </strong>{' '}
                  {t.debtPayoff.tradeoffText(
                    alternateStrategyName,
                    formatCurrency(Math.abs(interestDifferenceVsAlt)),
                  )}
                </p>
              )}
            </div>
          )}

          {/* Selector de vista: Plan de ataque paso a paso vs Tabla mes a mes */}
          <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-8">
            <div
              role="tablist"
              aria-label={t.debtPayoff.planTitle}
              className="mb-5 flex flex-wrap gap-2 rounded-xl border border-ui-box-border bg-ui-box-alt p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={planViewTab === 'attack-plan'}
                onClick={() => setPlanViewTab('attack-plan')}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  planViewTab === 'attack-plan'
                    ? 'slp-hc-primary bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                    : 'text-ui-ink-muted hover:bg-ui-card/70 hover:text-ui-ink'
                }`}
              >
                <ListOrdered className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.debtPayoff.planTabAttack}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={planViewTab === 'schedule'}
                onClick={() => setPlanViewTab('schedule')}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  planViewTab === 'schedule'
                    ? 'slp-hc-primary bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                    : 'text-ui-ink-muted hover:bg-ui-card/70 hover:text-ui-ink'
                }`}
              >
                <Table2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.debtPayoff.planTabSchedule}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                    planViewTab === 'schedule'
                      ? 'bg-[#D95D39] text-white'
                      : 'border border-ui-badge-border bg-ui-badge-bg text-ui-badge-text'
                  }`}
                >
                  {simulation.schedule.length}
                </span>
              </button>
            </div>

            {planViewTab === 'attack-plan' ? (
              <>
                <div className="flex flex-col gap-2 border-b border-ui-box-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-ui-ink sm:text-xl">
                      {t.debtPayoff.planTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-ui-ink-muted sm:text-sm">
                      {t.debtPayoff.planSubtitle}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-semibold text-ui-badge-text">
                    {strategy === 'avalanche' ? (
                      <>
                        <Flame
                          className="h-3.5 w-3.5 text-ui-affiliate"
                          aria-hidden="true"
                        />
                        {t.debtPayoff.avalancheOrderPill}
                      </>
                    ) : (
                      <>
                        <Snowflake
                          className="h-3.5 w-3.5 text-ui-cta"
                          aria-hidden="true"
                        />
                        {t.debtPayoff.snowballOrderPill}
                      </>
                    )}
                  </span>
                </div>

            <ol className="mt-5 space-y-3.5">
              {simulation.attackPlan.map((item, idx) => {
                const isFirstTarget = idx === 0
                const thisMonthPayment = isFirstTarget
                  ? item.minPaymentCOP + extraMonthlyValue
                  : item.minPaymentCOP
                const monthlyRateLabel = formatPercent(item.monthlyRate)

                return (
                  <li
                    key={item.id}
                    className={`rounded-xl border p-4 shadow-2xs transition-all ${
                      isFirstTarget
                        ? 'border-ui-badge-border border-l-4 border-l-ui-affiliate bg-ui-card'
                        : 'border-ui-card-border bg-ui-card'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                            isFirstTarget
                              ? 'bg-ui-affiliate text-white shadow-xs'
                              : 'border border-ui-box-border bg-ui-box text-ui-cta'
                          }`}
                        >
                          {idx + 1}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-bold text-ui-ink">
                              {item.name}
                            </span>
                            {isFirstTarget ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ui-badge-text">
                                <CheckCircle2
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                {t.debtPayoff.attackFirstBadge}
                              </span>
                            ) : (
                              <span className="rounded-full bg-ui-bg px-2.5 py-0.5 text-[11px] font-semibold text-ui-ink-muted">
                                {t.debtPayoff.nextTargetBadge(idx + 1)}
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs text-ui-ink-muted tabular-nums sm:text-sm">
                            {t.debtPayoff.balanceInlineLabel}{' '}
                            <strong className="text-ui-ink">
                              {formatCurrency(item.initialBalanceCOP)}
                            </strong>{' '}
                            · {t.debtPayoff.rateInlineLabel}{' '}
                            <strong className="text-ui-cta">
                              {formatPercent(item.eaPercent / 100)}%{' '}
                              {t.meta.annualRateShort}
                            </strong>{' '}
                            <span className="text-ui-ink-muted">
                              ({monthlyRateLabel}% {t.meta.monthlyRateShort})
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-ui-card-border pt-3 sm:border-t-0 sm:pt-0 sm:text-right">
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ui-ink-muted">
                            {isFirstTarget
                              ? t.debtPayoff.recommendedThisMonth
                              : t.debtPayoff.minMeanwhile}
                          </span>
                          <span
                            className={`text-base font-extrabold tabular-nums ${
                              isFirstTarget
                                ? 'text-ui-badge-text'
                                : 'text-ui-ink'
                            }`}
                          >
                            {formatCurrency(thisMonthPayment)}
                          </span>
                        </div>

                        <div className="rounded-lg border border-ui-card-border bg-ui-footer px-3 py-1.5 text-left sm:text-right">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-ui-ink-muted">
                            {t.debtPayoff.reachesZeroLabel}
                          </span>
                          <span className="text-sm font-bold tabular-nums text-ui-cta">
                            {item.monthPaidOff !== null
                              ? `${t.debtPayoff.monthPrefix} ${item.monthPaidOff}`
                              : t.debtPayoff.moreThanMaxMonths}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Orden exacto cronológico de liquidación */}
            {simulation.payoffOrder.length > 0 && (
              <div className="mt-5 rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-ui-cta">
                  {t.debtPayoff.chronologicalOrderTitle}
                </span>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {simulation.payoffOrder.map((debt, index) => (
                    <div
                      key={debt.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-ui-box-border bg-ui-box px-3 py-1.5 text-xs font-semibold text-ui-ink shadow-2xs"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-ui-badge-border bg-ui-badge-bg text-[10px] font-bold text-ui-badge-text">
                        {index + 1}
                      </span>
                      <span>{debt.name}</span>
                      <span className="text-ui-box-border">·</span>
                      <span className="font-bold text-ui-cta tabular-nums">
                        {debt.monthPaidOff !== null
                          ? `${t.debtPayoff.monthPrefix} ${debt.monthPaidOff}`
                          : t.debtPayoff.overMaxShort}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
              </>
            ) : (
              <div>
                <div className="flex flex-col gap-2 border-b border-ui-box-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-ui-ink sm:text-xl">
                      {t.debtPayoff.scheduleTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-ui-ink-muted sm:text-sm">
                      {t.debtPayoff.scheduleSubtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold text-ui-badge-text tabular-nums">
                      {t.debtPayoff.scheduleInstallmentsPill(
                        simulation.schedule.length,
                      )}
                    </span>
                    {!simulation.reachedMaxMonths &&
                      simulation.monthsSaved > 0 && (
                        <span className="inline-flex items-center rounded-full border border-ui-success-border bg-ui-success-bg px-3 py-1 text-xs font-bold text-ui-success">
                          {t.debtPayoff.scheduleSavedInstallmentsNote(
                            simulation.monthsSaved,
                          )}
                        </span>
                      )}
                  </div>
                </div>

                <div className="mt-4 max-h-[30rem] overflow-auto rounded-xl border border-ui-card-border bg-ui-card shadow-2xs">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="sticky top-0 z-10 border-b border-ui-box-border bg-ui-box-alt text-[11px] font-extrabold uppercase tracking-wider text-[#6B4F3A]">
                      <tr>
                        <th className="px-3.5 py-3">
                          {t.debtPayoff.scheduleColMonth}
                        </th>
                        <th className="px-3.5 py-3">
                          {t.debtPayoff.scheduleColDate}
                        </th>
                        <th className="px-3.5 py-3 text-right">
                          {t.debtPayoff.scheduleColPaid}
                        </th>
                        <th className="px-3.5 py-3 text-right">
                          {t.debtPayoff.scheduleColInterest}
                        </th>
                        <th className="px-3.5 py-3 text-right">
                          {t.debtPayoff.scheduleColPrincipal}
                        </th>
                        <th className="px-3.5 py-3 text-right">
                          {t.debtPayoff.scheduleColBalance}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ui-card-border">
                      {simulation.schedule.map((row, rowIndex) => {
                        const isFinalZeroRow =
                          rowIndex === simulation.schedule.length - 1 &&
                          row.remainingBalance === 0 &&
                          !simulation.reachedMaxMonths

                        return (
                          <tr
                            key={row.monthNumber}
                            className={
                              isFinalZeroRow
                                ? 'bg-ui-success-bg'
                                : rowIndex % 2 === 1
                                  ? 'bg-ui-footer/70'
                                  : 'bg-ui-card'
                            }
                          >
                            <td className="px-3.5 py-2.5 font-extrabold text-ui-ink tabular-nums">
                              #{row.monthNumber}
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold text-ui-ink-muted">
                              {row.monthLabel}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-bold text-ui-ink tabular-nums">
                              {formatCurrency(row.totalPaid)}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-semibold text-[#9C3A1E] tabular-nums">
                              {formatCurrency(row.interestPaid)}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-bold text-ui-success tabular-nums">
                              {formatCurrency(row.principalPaid)}
                            </td>
                            <td className="px-3.5 py-2.5 text-right tabular-nums">
                              <div className="flex flex-col items-end gap-1">
                                <span
                                  className={`font-extrabold ${
                                    isFinalZeroRow
                                      ? 'text-ui-success'
                                      : 'text-ui-ink'
                                  }`}
                                >
                                  {formatCurrency(row.remainingBalance)}
                                </span>

                                {row.paidOffDebts.length > 0 &&
                                  !isFinalZeroRow && (
                                    <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[10px] font-bold text-ui-badge-text">
                                      {t.debtPayoff.schedulePaidOffPrefix}{' '}
                                      {row.paidOffDebts.join(', ')}
                                    </span>
                                  )}

                                {isFinalZeroRow && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-ui-success-border bg-ui-card px-2.5 py-0.5 text-[11px] font-extrabold text-ui-success shadow-2xs">
                                    <CheckCircle2
                                      className="h-3 w-3 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{t.debtPayoff.scheduleZeroBadge}</span>
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}
