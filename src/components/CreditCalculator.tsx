import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookmarkPlus,
  Building2,
  Calculator,
  CheckCircle2,
  MessageCircle,
  Minus,
  Percent,
  Plus,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import {
  useAuth,
  type CalculatorPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import {
  getLocalBankRates,
  REFERENCE_RATE_NOTES,
  type BankRateEntity,
  type RatePeriod,
} from '../data/bankRates'
import { COLOMBIA_REGULATORY_RATES } from '../data/regulatoryRates'
import type { CurrencyCode } from '../i18n'
import { fetchBankRates } from '../services/ratesService'
import { trackEvent } from '../utils/analytics'
import {
  calculateLoan,
  monthlyToEaRate,
} from '../utils/finance'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedCalculatorPlan extends CalculatorPlanPayload {
  currency: CurrencyCode
}

interface CreditCalculatorProps {
  initialPlan?: LoadedCalculatorPlan | null
  onGoToMyPlan?: () => void
}

const CURRENCY_OPTIONS: CurrencyCode[] = ['COP', 'USD', 'BRL']

function formatStepRate(value: number): string {
  const clamped = Math.max(0, Math.round(value * 100) / 100)
  return Number.isInteger(clamped)
    ? String(clamped)
    : String(Number(clamped.toFixed(2)))
}

export function CreditCalculator({
  initialPlan,
  onGoToMyPlan,
}: CreditCalculatorProps) {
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
  const [amountInput, setAmountInput] = useState<string>(() => {
    const initial = initialPlan?.amountInput ?? t.calculator.defaultAmount
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [months, setMonths] = useState<number>(() => initialPlan?.months ?? 12)
  const [rateInput, setRateInput] = useState<string>(
    () => initialPlan?.rateInput ?? t.calculator.defaultEa,
  )
  const [ratePeriod, setRatePeriod] = useState<RatePeriod>(
    () => initialPlan?.ratePeriod ?? 'annual',
  )
  const [selectedEntityId, setSelectedEntityId] = useState<string>(
    () => initialPlan?.selectedEntityId ?? '',
  )

  const [bankRates, setBankRates] = useState<BankRateEntity[]>(() =>
    getLocalBankRates(language),
  )

  const [isSaveOpen, setIsSaveOpen] = useState<boolean>(false)
  const [planNameInput, setPlanNameInput] = useState<string>('')
  const [savedNotice, setSavedNotice] = useState<boolean>(false)
  const hasMountedRef = useRef(false)

  if (language !== prevLanguage) {
    setPrevLanguage(language)
    setBankRates(getLocalBankRates(language))
    setAmountInput(t.calculator.defaultAmount)
    setRateInput(t.calculator.defaultEa)
    setRatePeriod('annual')
    setSelectedEntityId('')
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

  const selectedEntity = bankRates.find((item) => item.id === selectedEntityId)

  const amountValue = amountInput === '' ? 0 : Number(amountInput)
  const parsedRate =
    rateInput === '' ? 0 : Number(rateInput.replace(',', '.'))
  const safeRatePercent = Number.isFinite(parsedRate)
    ? Math.max(0, parsedRate)
    : 0

  const effectiveAnnualPercent =
    ratePeriod === 'monthly'
      ? monthlyToEaRate(safeRatePercent)
      : safeRatePercent

  const { monthlyPayment, totalPaid, totalInterest, monthlyRate } = calculateLoan(
    amountValue,
    months,
    effectiveAnnualPercent,
  )

  const extraPercent =
    amountValue > 0 ? Math.round((totalInterest / amountValue) * 100) : 0
  const capitalShare = totalPaid > 0 ? (amountValue / totalPaid) * 100 : 100
  const interestShare = totalPaid > 0 ? (totalInterest / totalPaid) * 100 : 0
  const monthlyRateLabel = formatPercent(monthlyRate)
  const annualRateLabel = formatPercent(effectiveAnnualPercent / 100)

  const formattedAmountDisplay =
    amountInput === '' ? '' : formatNumber(Number(amountInput))

  const activeUnitLabel =
    ratePeriod === 'monthly' ? t.meta.monthlyRateShort : t.meta.annualRateShort

  const showHighRateAlert =
    amountValue > 0 &&
    ((language === 'es' && effectiveAnnualPercent >= 23) ||
      (language === 'en' && effectiveAnnualPercent >= 21) ||
      (language === 'pt' && monthlyRate * 100 >= 4))

  const formattedAlertRate =
    ratePeriod === 'monthly'
      ? `${monthlyRateLabel}% ${t.meta.monthlyRateShort}`
      : `${formatPercent(effectiveAnnualPercent / 100)}% ${t.meta.annualRateShort}`

  const showUsuraReference = currency === 'COP' || language === 'es'
  const exceedsUsura =
    effectiveAnnualPercent > COLOMBIA_REGULATORY_RATES.usuraConsumoEA
  const formattedUsuraLimit = formatPercent(
    COLOMBIA_REGULATORY_RATES.usuraConsumoEA / 100,
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (amountValue <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_credit', {
        currency,
        months,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [amountValue, months, effectiveAnnualPercent, currency])

  const whatsappShareText = [
    'Simulación en Sin Letra Pequeña (comprainteligente.me)',
    '',
    `• Monto: ${formatCurrency(amountValue)} ${currency}`,
    `• Plazo: ${months} ${months === 1 ? t.calculator.monthSingular : t.calculator.monthPlural}`,
    `• Tasa: ${annualRateLabel}% ${t.meta.annualRateShort} (${monthlyRateLabel}% ${t.meta.monthlyRateShort} real)`,
    `• Cuota mensual estimada: ${formatCurrency(monthlyPayment)} ${currency}`,
    `• Total intereses: ${formatCurrency(totalInterest)} ${currency}`,
    '',
    'Calcula el tuyo sin letra pequeña aquí: https://comprainteligente.me',
  ].join('\n')

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const stepLabel = t.meta.decimalSeparator === ',' ? '0,5%' : '0.5%'

  function handleAmountChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setAmountInput(digitsOnly)
  }

  function handleMonthsInput(rawValue: string) {
    if (rawValue === '') {
      setMonths(1)
      return
    }
    const parsed = Number.parseInt(rawValue, 10)
    if (Number.isNaN(parsed)) return
    setMonths(Math.min(240, Math.max(1, parsed)))
  }

  function handleRateChange(rawValue: string) {
    const normalized = rawValue.replace(',', '.')
    if (normalized === '' || /^\d{0,3}(\.\d{0,2})?$/.test(normalized)) {
      const numeric = Number(normalized)
      const maxAllowed = ratePeriod === 'monthly' ? 100 : 999.99
      if (normalized !== '' && numeric > maxAllowed) return
      setRateInput(rawValue)
      setSelectedEntityId('')
    }
  }

  function handleStepRate(delta: number) {
    const maxAllowed = ratePeriod === 'monthly' ? 100 : 999.99
    const nextValue = Math.min(maxAllowed, Math.max(0, safeRatePercent + delta))
    setRateInput(formatStepRate(nextValue))
    setSelectedEntityId('')
  }

  function handleSelectEntity(entityId: string) {
    setSelectedEntityId(entityId)
    if (!entityId) return
    const entity = bankRates.find((item) => item.id === entityId)
    if (!entity) return
    setRatePeriod(entity.ratePeriod)
    setRateInput(String(entity.rate))
  }

  function handleToggleRatePeriod() {
    if (ratePeriod === 'annual') {
      const monthlyPct = monthlyRate * 100
      setRatePeriod('monthly')
      setRateInput(formatStepRate(monthlyPct))
    } else {
      const annualPct = monthlyToEaRate(safeRatePercent)
      setRatePeriod('annual')
      setRateInput(formatStepRate(annualPct))
    }
    setSelectedEntityId('')
  }

  function handleOpenSave() {
    const defaultName = selectedEntity
      ? `${selectedEntity.name} (${rateInput || '0'}% ${activeUnitLabel})`
      : `${t.myPlan.typeCalculator} · ${currency} (${months} ${t.calculator.monthPlural})`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    const cleanName =
      planNameInput.trim() ||
      `${t.myPlan.typeCalculator} · ${formatCurrency(amountValue)}`

    await savePlan({
      type: 'calculator',
      name: cleanName,
      entityName: selectedEntity?.name,
      rateSummary: `${rateInput || '0'}% ${activeUnitLabel}`,
      currency,
      language,
      calculatorData: {
        amountInput,
        months,
        rateInput,
        ratePeriod,
        extraMonthlyInput: '',
        selectedEntityId,
        monthlyPayment,
        totalInterest,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  return (
    <section aria-labelledby="calculator-title" className="space-y-6">
      <ToolHowToGuide toolId="calculator" guide={t.toolGuides.calculator} />

      <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-8">
        <div className="flex flex-col gap-2 border-b border-ui-box-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
              <Calculator
                className="h-3.5 w-3.5 text-ui-badge-text"
                aria-hidden="true"
              />
              <span>{t.calculator.badge}</span>
            </div>
            <h2
              id="calculator-title"
              className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
            >
              {t.calculator.title}
            </h2>
          </div>
          <p className="text-sm text-ui-ink-muted sm:max-w-xs sm:text-right">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="mt-6 grid gap-7 lg:grid-cols-12">
          {/* Controles de entrada */}
          <div className="space-y-6 lg:col-span-6">
            {/* Monto con selector desplegable de moneda */}
            <div>
              <label
                htmlFor="loan-amount"
                className="block text-sm font-semibold text-ui-ink"
              >
                {t.calculator.amountLabel}
              </label>
              <div className="relative mt-2 flex items-center">
                <span className="pointer-events-none absolute left-4 text-base font-bold text-ui-cta">
                  {t.meta.currencySymbol}
                </span>
                <input
                  id="loan-amount"
                  type="text"
                  inputMode="numeric"
                  value={formattedAmountDisplay}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder={t.calculator.amountPlaceholder}
                  className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3.5 pl-11 pr-24 text-lg font-bold tabular-nums text-ui-ink outline-none transition-all duration-200 focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                />
                <select
                  aria-label={t.calculator.currencySelectAria}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="absolute right-2.5 cursor-pointer rounded-lg border border-ui-badge-border bg-ui-badge-bg px-2 py-1 text-xs font-bold text-ui-badge-text outline-none transition hover:opacity-90 focus:border-ui-cta"
                >
                  {CURRENCY_OPTIONS.map((code) => (
                    <option key={code} value={code}>
                      {code} ▾
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Número de cuotas */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="loan-months-range"
                  className="text-sm font-semibold text-ui-ink"
                >
                  {t.calculator.monthsLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="loan-months-number"
                    type="number"
                    min={1}
                    max={240}
                    value={months}
                    onChange={(e) => handleMonthsInput(e.target.value)}
                    aria-label={t.calculator.monthsAriaLabel}
                    className="w-20 rounded-lg border border-ui-card-border bg-ui-card px-2 py-1 text-center text-sm font-bold tabular-nums text-ui-cta outline-none transition-all duration-200 focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                  />
                  <span className="text-sm font-medium text-ui-ink-muted">
                    {months === 1
                      ? t.calculator.monthSingular
                      : t.calculator.monthPlural}
                  </span>
                </div>
              </div>

              <input
                id="loan-months-range"
                type="range"
                min={1}
                max={240}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-ui-box-border accent-ui-cta transition-all"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                {t.calculator.monthPresets.map((presetMonths) => {
                  const isActive = months === presetMonths
                  const yearsLabel =
                    presetMonths >= 120 && presetMonths % 12 === 0
                      ? ` (${presetMonths / 12} ${t.debtPayoff.yearPlural})`
                      : ''
                  return (
                    <button
                      key={presetMonths}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setMonths(presetMonths)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-all duration-200 ${
                        isActive
                          ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                          : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-ui-box-border hover:bg-ui-box-alt'
                      }`}
                    >
                      {presetMonths} {t.calculator.installmentPlural}
                      {yearsLabel}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Selector de entidad financiera de referencia */}
            <div className="rounded-xl border border-ui-card-border bg-ui-card p-3.5 shadow-2xs">
              <label
                htmlFor="loan-entity-select"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ui-accent-warm"
              >
                <Building2 className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                <span>{t.calculator.entitySelectLabel}</span>
              </label>
              <select
                id="loan-entity-select"
                value={selectedEntityId}
                onChange={(e) => handleSelectEntity(e.target.value)}
                className="mt-2 w-full cursor-pointer rounded-xl border border-ui-card-border bg-ui-footer px-3 py-2.5 text-sm font-semibold text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
              >
                <option value="">{t.calculator.entitySelectPlaceholder}</option>
                {bankRates.map((entity) => (
                  <option key={entity.id} value={entity.id}>
                    {entity.name} —{' '}
                    {String(entity.rate).replace('.', t.meta.decimalSeparator)}
                    {entity.rateUnitLabel}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-[11px] leading-relaxed text-ui-ink-muted">
                {selectedEntity ? (
                  <>
                    <strong className="text-ui-ink">
                      {selectedEntity.productType}:
                    </strong>{' '}
                  </>
                ) : null}
                {REFERENCE_RATE_NOTES[language]}
              </p>
            </div>

            {/* Tasa de interés libremente editable + botones -0.5% / +0.5% */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="loan-ea"
                    className="text-sm font-semibold text-ui-ink"
                  >
                    {ratePeriod === 'monthly'
                      ? t.calculator.monthlyRateLabel
                      : t.calculator.eaLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleToggleRatePeriod}
                    aria-label={t.calculator.rateModeToggleAria}
                    className="rounded-md border border-ui-card-border bg-ui-card px-2 py-0.5 text-[11px] font-bold text-ui-cta transition hover:border-ui-cta hover:bg-ui-box-alt"
                  >
                    {ratePeriod === 'monthly'
                      ? t.calculator.rateModeMonthly
                      : t.calculator.rateModeAnnual}
                  </button>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-xs font-bold tabular-nums text-ui-badge-text">
                  <Percent
                    className="h-3.5 w-3.5 text-ui-badge-text"
                    aria-hidden="true"
                  />
                  {ratePeriod === 'monthly' ? (
                    <>
                      {t.calculator.equivAnnualPrefix} {annualRateLabel}%{' '}
                      {t.meta.annualRateShort}
                    </>
                  ) : (
                    <>
                      {t.calculator.equivMonthlyPrefix} {monthlyRateLabel}
                      {t.calculator.equivMonthlySuffix}
                    </>
                  )}
                </span>
              </div>

              <div className="mt-2 flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => handleStepRate(-0.5)}
                  aria-label={t.calculator.rateStepDownAria}
                  className="flex shrink-0 items-center gap-1 rounded-xl border border-ui-card-border bg-ui-card px-3 text-xs font-bold tabular-nums text-ui-ink transition hover:border-ui-cta hover:bg-ui-box-alt"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{stepLabel}</span>
                </button>

                <div className="relative flex flex-1 items-center">
                  <input
                    id="loan-ea"
                    type="text"
                    inputMode="decimal"
                    value={rateInput}
                    onChange={(e) => handleRateChange(e.target.value)}
                    placeholder={t.calculator.eaPlaceholder}
                    className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3.5 pl-4 pr-20 text-lg font-bold tabular-nums text-ui-ink outline-none transition-all duration-200 focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                  />
                  <span className="pointer-events-none absolute right-3.5 text-xs font-bold text-ui-cta sm:text-sm">
                    % {activeUnitLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleStepRate(0.5)}
                  aria-label={t.calculator.rateStepUpAria}
                  className="flex shrink-0 items-center gap-1 rounded-xl border border-ui-card-border bg-ui-card px-3 text-xs font-bold tabular-nums text-ui-ink transition hover:border-ui-cta hover:bg-ui-box-alt"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{stepLabel}</span>
                </button>
              </div>

              {showUsuraReference && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`slp-card mt-2.5 flex items-start gap-2 rounded-xl border px-3 py-2 text-[11px] leading-snug ${
                    exceedsUsura
                      ? 'border-rose-300 bg-rose-50 text-rose-800'
                      : 'border-ui-card-border bg-ui-card text-ui-ink'
                  }`}
                >
                  {exceedsUsura ? (
                    <AlertTriangle
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600"
                    />
                  ) : (
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ui-cta"
                    />
                  )}
                  <div>
                    <p className="font-bold">
                      {exceedsUsura
                        ? t.calculator.usuraExceeded(formattedUsuraLimit)
                        : t.calculator.usuraWithinLimit(formattedUsuraLimit)}
                    </p>
                    <p className="mt-0.5 text-[10px] opacity-85">
                      {t.calculator.usuraMeta(
                        COLOMBIA_REGULATORY_RATES.lastUpdated,
                        COLOMBIA_REGULATORY_RATES.sourceName,
                      )}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {t.calculator.ratePresets.map((preset) => {
                  const presetPeriod = preset.ratePeriod ?? 'annual'
                  const isActive =
                    ratePeriod === presetPeriod &&
                    Math.abs(safeRatePercent - preset.rate) < 0.001
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setRatePeriod(presetPeriod)
                        setRateInput(String(preset.rate))
                        setSelectedEntityId('')
                      }}
                      className={`w-full rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                          : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-ui-box-border hover:bg-ui-box-alt'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {showHighRateAlert && (
              <div
                role="note"
                className="slp-card flex items-start gap-2.5 rounded-xl border border-ui-badge-border bg-ui-badge-bg px-4 py-3 text-xs leading-relaxed text-ui-ink"
              >
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-ui-affiliate"
                />
                <p>
                  <strong className="font-bold text-ui-badge-text">
                    {t.calculator.highRateAlertTitle}
                  </strong>{' '}
                  {t.calculator.highRateAlertBody(formattedAlertRate)}
                </p>
              </div>
            )}
          </div>

          {/* Tarjetas de resultados de alto impacto */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between gap-4 lg:col-span-6"
          >
            {/* Cuota mensual estimada */}
            <div className="slp-dark-card rounded-2xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card p-6 text-ui-ink shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
                  {t.calculator.monthlyPaymentTitle}
                </span>
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-box-border bg-ui-box text-ui-cta"
                >
                  <Wallet className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2.5 text-3xl font-extrabold tracking-tight tabular-nums text-ui-ink sm:text-4xl">
                {formatCurrency(monthlyPayment)}
              </p>
              <p className="mt-2 text-sm text-ui-ink-muted">
                {t.calculator.monthlyPaymentNotePrefix}{' '}
                <span className="font-semibold text-ui-cta">
                  {months}{' '}
                  {months === 1
                    ? t.calculator.monthSingular
                    : t.calculator.monthPlural}
                </span>{' '}
                {t.calculator.monthlyPaymentNoteSuffix}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {/* Total pagado */}
              <div className="slp-card min-w-0 rounded-xl border border-ui-card-border border-t-4 border-t-ui-cta bg-ui-card p-5 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-ui-cta">
                  {t.calculator.totalPaidTitle}
                </span>
                <p className="mt-2 break-words text-xl font-extrabold tracking-tight tabular-nums text-ui-ink sm:text-2xl">
                  {formatCurrency(totalPaid)}
                </p>
                <p className="mt-1.5 text-xs font-medium text-ui-ink-muted tabular-nums">
                  {t.calculator.originalPrincipalLabel}{' '}
                  <span className="font-semibold text-ui-cta">
                    {formatCurrency(amountValue)}
                  </span>
                </p>
              </div>

              {/* Dinero extra que se lleva el banco (Intereses) */}
              <div
                className={`slp-card min-w-0 rounded-xl border p-5 shadow-sm ${
                  totalInterest > 0
                    ? 'border-ui-badge-border border-t-4 border-t-ui-affiliate bg-ui-card'
                    : 'border-ui-card-border border-t-4 border-t-ui-cta bg-ui-card'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      totalInterest > 0 ? 'text-ui-badge-text' : 'text-ui-cta'
                    }`}
                  >
                    {t.calculator.interestTitle}
                  </span>
                  <AlertTriangle
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${
                      totalInterest > 0 ? 'text-ui-affiliate' : 'text-ui-cta'
                    }`}
                  />
                </div>
                <p
                  className={`mt-2 break-words text-xl font-extrabold tracking-tight tabular-nums sm:text-2xl ${
                    totalInterest > 0 ? 'text-ui-badge-text' : 'text-ui-ink'
                  }`}
                >
                  {formatCurrency(totalInterest)}
                </p>
                <p className="mt-1.5 text-xs font-medium text-ui-ink-muted tabular-nums">
                  {totalInterest > 0
                    ? `+${extraPercent}% ${t.calculator.interestExtraSuffix}`
                    : t.calculator.noInterestLabel}
                </p>
              </div>
            </div>

            {/* Barra visual de proporción */}
            <div className="slp-card rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-semibold text-ui-ink-muted">
                <span>{t.calculator.proportionTitle}</span>
                <span className="tabular-nums">
                  <span className="text-ui-cta">
                    {Math.round(capitalShare)}% {t.calculator.capitalWord}
                  </span>{' '}
                  ·{' '}
                  <span className="text-ui-badge-text">
                    {Math.round(interestShare)}% {t.calculator.interestWord}
                  </span>
                </span>
              </div>
              <div
                className="mt-2.5 flex h-3.5 w-full overflow-hidden rounded-full bg-ui-bg p-0.5"
                role="img"
                aria-label={t.calculator.proportionAriaLabel(
                  Math.round(capitalShare),
                  Math.round(interestShare),
                )}
              >
                <div
                  className="slp-hc-bar-capital rounded-full bg-ui-cta transition-all duration-300"
                  style={{ width: `${capitalShare}%` }}
                />
                {interestShare > 0 && (
                  <div
                    className="slp-hc-bar-interest ml-0.5 rounded-full bg-ui-affiliate transition-all duration-300"
                    style={{ width: `${interestShare}%` }}
                  />
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium text-ui-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="slp-hc-bar-capital h-2.5 w-2.5 rounded-full bg-ui-cta"
                  />
                  {t.calculator.borrowedLegendPrefix} (
                  {formatCurrency(amountValue)})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="slp-hc-bar-interest h-2.5 w-2.5 rounded-full bg-ui-affiliate"
                  />
                  {t.calculator.interestLegendPrefix} (
                  {formatCurrency(totalInterest)})
                </span>
              </div>
            </div>

            {/* Guardar escenario en Mi Plan */}
            <div className="slp-card rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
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

                    <a
                      href={whatsappShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.calculator.shareWhatsappAria}
                      onClick={() =>
                        trackEvent('share_whatsapp', {
                          tool: 'calculator',
                          currency,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-ui-affiliate px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-ui-affiliate-hover sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.calculator.shareWhatsappButton}</span>
                    </a>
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
                    htmlFor="save-calc-plan-name"
                    className="block text-xs font-bold text-ui-ink"
                  >
                    {t.myPlan.saveDialogTitle}
                  </label>
                  <input
                    id="save-calc-plan-name"
                    type="text"
                    value={planNameInput}
                    onChange={(e) => setPlanNameInput(e.target.value)}
                    placeholder={t.myPlan.planNamePlaceholderCalculator}
                    className="w-full rounded-lg border border-ui-card-border bg-ui-footer px-3 py-2 text-sm font-medium text-ui-ink outline-none focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      className="slp-hc-primary rounded-lg bg-ui-cta px-3.5 py-2 text-xs font-bold text-white transition hover:bg-ui-cta-hover"
                    >
                      {t.myPlan.confirmSave}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSaveOpen(false)}
                      className="rounded-lg border border-ui-card-border bg-ui-footer px-3.5 py-2 text-xs font-semibold text-ui-ink transition hover:bg-ui-bg"
                    >
                      {t.myPlan.cancelSave}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
