import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BookmarkPlus,
  CalendarOff,
  CheckCircle2,
  Gift,
  MessageCircle,
  Palmtree,
  PiggyBank,
  RotateCcw,
  Sparkles,
  Wallet,
} from 'lucide-react'
import {
  useAuth,
  type SelfBenefitsPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import type { CurrencyCode } from '../i18n'
import { trackEvent } from '../utils/analytics'
import {
  calculateSelfBenefits,
  STANDARD_VACATION_DAYS_YEAR,
} from '../utils/selfBenefits'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedSelfBenefitsPlan extends SelfBenefitsPlanPayload {
  currency: CurrencyCode
}

interface SelfBenefitsPlannerProps {
  initialPlan?: LoadedSelfBenefitsPlan | null
  onGoToMyPlan?: () => void
}

const CURRENCY_OPTIONS: CurrencyCode[] = ['COP', 'USD', 'BRL']

export function SelfBenefitsPlanner({
  initialPlan,
  onGoToMyPlan,
}: SelfBenefitsPlannerProps) {
  const { language, currency, setCurrency, t, formatCurrency, formatNumber } =
    useLanguage()
  const { savePlan } = useAuth()

  const [incomeInput, setIncomeInput] = useState<string>(() => {
    const initial = initialPlan?.incomeInput ?? ''
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [uncoveredMonths, setUncoveredMonths] = useState<number>(
    () => initialPlan?.uncoveredMonths ?? 1,
  )
  const [vacationDays, setVacationDays] = useState<number>(
    () => initialPlan?.vacationDays ?? STANDARD_VACATION_DAYS_YEAR,
  )

  const [isSaveOpen, setIsSaveOpen] = useState(false)
  const [planNameInput, setPlanNameInput] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const hasMountedRef = useRef(false)

  const incomeValue = incomeInput === '' ? 0 : Number(incomeInput)
  const breakdown = useMemo(
    () => calculateSelfBenefits(incomeValue, uncoveredMonths, vacationDays),
    [incomeValue, uncoveredMonths, vacationDays],
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (incomeValue <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_self_benefits', {
        currency,
        uncoveredMonths,
        vacationDays,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [incomeValue, uncoveredMonths, vacationDays, currency])

  const formattedIncomeDisplay =
    incomeInput === '' ? '' : formatNumber(Number(incomeInput))

  function handleIncomeChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setIncomeInput(digitsOnly)
    setSavedNotice(false)
  }

  function handleLoadExample() {
    setIncomeInput(t.selfBenefits.exampleAmount)
    setUncoveredMonths(1)
    setVacationDays(STANDARD_VACATION_DAYS_YEAR)
    setSavedNotice(false)
  }

  function handleClear() {
    setIncomeInput('')
    setSavedNotice(false)
  }

  function handleOpenSave() {
    const defaultName = `${t.myPlan.typeSelfBenefits} · ${formatCurrency(incomeValue)} (${uncoveredMonths}m)`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    if (incomeValue <= 0) return

    const cleanName =
      planNameInput.trim() || `${t.myPlan.typeSelfBenefits} · ${currency}`

    await savePlan({
      type: 'self-benefits',
      name: cleanName,
      entityName: `${uncoveredMonths}m / ${vacationDays}${t.selfBenefits.daysSuffix}`,
      rateSummary: `${breakdown.totalReservePercent.toFixed(1)}% ${t.selfBenefits.ofIncomeSuffix}`,
      currency,
      language,
      selfBenefitsData: {
        incomeInput,
        uncoveredMonths,
        vacationDays,
        totalReserveMonthly: breakdown.totalReserveMonthly,
        spendableMonthlySalary: breakdown.spendableMonthlySalary,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  const whatsappShareText = t.selfBenefits.whatsappMessage({
    incomeFormatted: formatCurrency(breakdown.monthlyNetIncome),
    totalReserveFormatted: formatCurrency(breakdown.totalReserveMonthly),
    reservePct: breakdown.totalReservePercent.toFixed(1),
    spendableFormatted: formatCurrency(breakdown.spendableMonthlySalary),
    spendablePct: breakdown.spendablePercent.toFixed(1),
    primaFormatted: formatCurrency(breakdown.primaMonthly),
    vacationFormatted: formatCurrency(breakdown.vacationMonthly),
    vacationDays: breakdown.vacationDaysPerYear,
    januaryGapFormatted: formatCurrency(breakdown.januaryGapMonthly),
    uncoveredMonths: breakdown.uncoveredMonthsPerYear,
  })
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const hasResult = incomeValue > 0

  return (
    <section aria-labelledby="self-benefits-title" className="space-y-6">
      <ToolHowToGuide
        toolId="self-benefits"
        guide={t.toolGuides.selfBenefits}
      />

      {/* Cabecera */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <PiggyBank className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.selfBenefits.badge}</span>
          </div>
          <h2
            id="self-benefits-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.selfBenefits.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.selfBenefits.subtitle}
        </p>
      </div>

      {/* Panel de configuración */}
      <div className="slp-card space-y-6 rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        {/* Ingreso neto mensual */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="self-benefits-income"
              className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A] sm:text-sm"
            >
              {t.selfBenefits.incomeLabel}
            </label>

            {incomeInput !== '' ? (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-[11px] font-bold text-ui-ink-muted transition hover:border-ui-cta hover:text-ui-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{t.selfBenefits.clearButton}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLoadExample}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C6B3] bg-[#FCEEE8] px-2.5 py-1 text-[11px] font-bold text-[#9C3A1E] transition hover:border-[#D95D39] hover:bg-[#F8DFD4]"
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{t.selfBenefits.loadExampleButton}</span>
              </button>
            )}
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
            >
              {t.meta.currencySymbol}
            </span>
            <input
              id="self-benefits-income"
              type="text"
              inputMode="numeric"
              value={formattedIncomeDisplay}
              onChange={(e) => handleIncomeChange(e.target.value)}
              placeholder={t.selfBenefits.incomePlaceholder}
              className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3.5 pl-10 pr-20 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
            />
            <select
              aria-label={t.selfBenefits.currencySelectAria}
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

          <div className="flex flex-wrap gap-2">
            {t.selfBenefits.presets.map((preset) => {
              const isSelected = incomeValue === preset.amount
              return (
                <button
                  key={preset.amount}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setIncomeInput(String(preset.amount))
                    setSavedNotice(false)
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isSelected
                      ? 'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Meses sin contrato + Días de descanso */}
        <div className="grid gap-5 border-t border-ui-box-border pt-5 lg:grid-cols-2">
          {/* Meses sin contrato */}
          <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
              <CalendarOff className="h-4 w-4 shrink-0 text-[#D95D39]" aria-hidden="true" />
              <span>{t.selfBenefits.uncoveredMonthsLabel}</span>
            </p>
            <div
              role="group"
              aria-label={t.selfBenefits.uncoveredMonthsLabel}
              className="mt-3 grid grid-cols-3 gap-2"
            >
              {t.selfBenefits.uncoveredMonthsOptions.map((option) => {
                const isSelected = uncoveredMonths === option.months
                return (
                  <button
                    key={option.months}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setUncoveredMonths(option.months)
                      setSavedNotice(false)
                    }}
                    className={`rounded-xl border px-2.5 py-2 text-center transition ${
                      isSelected
                        ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                        : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#6B4F3A]'
                    }`}
                  >
                    <span className="block text-xs font-extrabold sm:text-sm">
                      {option.label}
                    </span>
                    <span
                      className={`mt-0.5 block text-[10px] ${
                        isSelected ? 'text-[#EAE4D7]' : 'text-ui-ink-muted'
                      }`}
                    >
                      {option.workedHint}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Días de vacaciones */}
          <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="self-benefits-vacation-days"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
              >
                <Palmtree className="h-4 w-4 shrink-0 text-[#1F8A5B]" aria-hidden="true" />
                <span>{t.selfBenefits.vacationDaysLabel}</span>
              </label>
              <span className="rounded-full border border-ui-box-border bg-ui-box-alt px-2.5 py-0.5 text-xs font-extrabold text-ui-ink tabular-nums">
                {vacationDays} {t.selfBenefits.daysSuffix}
              </span>
            </div>

            <input
              id="self-benefits-vacation-days"
              type="range"
              min={0}
              max={30}
              step={1}
              value={vacationDays}
              onChange={(e) => {
                setVacationDays(Number(e.target.value))
                setSavedNotice(false)
              }}
              className="mt-3 w-full accent-[#6B4F3A]"
            />

            <div className="mt-2 flex flex-wrap gap-2">
              {t.selfBenefits.vacationDaysPresets.map((presetDays) => {
                const isSelected = vacationDays === presetDays
                return (
                  <button
                    key={presetDays}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setVacationDays(presetDays)
                      setSavedNotice(false)
                    }}
                    className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                      isSelected
                        ? 'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                        : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#6B4F3A]'
                    }`}
                  >
                    {presetDays} {t.selfBenefits.daysSuffix}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Estado vacío o resumen + 3 bolsillos */}
      {!hasResult ? (
        <div className="slp-card rounded-2xl border border-ui-card-border bg-ui-card p-8 text-center shadow-sm sm:p-10">
          <div
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-ui-badge-border bg-ui-badge-bg text-[#D95D39]"
          >
            <PiggyBank className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-ui-ink">
            {t.selfBenefits.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ui-ink-muted">
            {t.selfBenefits.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={handleLoadExample}
            className="slp-hc-primary mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#B84929]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.selfBenefits.loadExampleButton}</span>
          </button>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-6">
          {/* Resumen principal: Total a apartar vs Sueldo gastable */}
          <div className="slp-card rounded-2xl border border-[#CFC7B6] bg-ui-card p-5 shadow-sm sm:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ui-badge-text">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.selfBenefits.summaryBadge}</span>
            </span>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#F5C6B3] bg-[#FCEEE8] p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9C3A1E]">
                  <PiggyBank className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.selfBenefits.summaryReserveTitle}</span>
                </div>
                <p className="mt-2 text-2xl font-extrabold text-[#9C3A1E] tabular-nums sm:text-3xl">
                  {formatCurrency(breakdown.totalReserveMonthly)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B4F3A]">
                  {t.selfBenefits.summaryReserveSub(
                    breakdown.totalReservePercent.toFixed(1),
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-ui-success-border bg-ui-success-bg p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ui-success">
                  <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.selfBenefits.summarySpendableTitle}</span>
                </div>
                <p className="mt-2 text-2xl font-extrabold text-ui-success tabular-nums sm:text-3xl">
                  {formatCurrency(breakdown.spendableMonthlySalary)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ui-ink-muted">
                  {t.selfBenefits.summarySpendableSub(
                    breakdown.spendablePercent.toFixed(1),
                  )}
                </p>
              </div>
            </div>

            {/* Barra visual de distribución del pago */}
            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold text-ui-ink">
                {t.selfBenefits.distributionTitle}
              </p>
              <div className="flex h-4 w-full overflow-hidden rounded-full border border-ui-box-border bg-ui-box">
                <div
                  style={{ width: `${breakdown.spendablePercent}%` }}
                  className="h-full bg-[#1F8A5B] transition-all duration-300"
                />
                <div
                  style={{ width: `${breakdown.primaPercent}%` }}
                  className="h-full bg-[#6B4F3A] transition-all duration-300"
                />
                {breakdown.vacationPercent > 0 && (
                  <div
                    style={{ width: `${breakdown.vacationPercent}%` }}
                    className="h-full bg-[#8C7A5B] transition-all duration-300"
                  />
                )}
                <div
                  style={{ width: `${breakdown.januaryGapPercent}%` }}
                  className="h-full bg-[#D95D39] transition-all duration-300"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ui-ink-muted">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ui-success">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1F8A5B]" />
                  {t.selfBenefits.spendableLegend}:{' '}
                  <strong>{breakdown.spendablePercent.toFixed(1)}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6B4F3A]" />
                  {t.selfBenefits.primaCardTitle}:{' '}
                  <strong className="text-ui-ink">
                    {breakdown.primaPercent.toFixed(2)}%
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8C7A5B]" />
                  {t.selfBenefits.vacationCardTitle}:{' '}
                  <strong className="text-ui-ink">
                    {breakdown.vacationPercent.toFixed(2)}%
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D95D39]" />
                  {t.selfBenefits.januaryGapCardTitle}:{' '}
                  <strong className="text-ui-ink">
                    {breakdown.januaryGapPercent.toFixed(1)}%
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Tarjetas por bolsillo */}
          <div className="grid gap-5 lg:grid-cols-3">
            {/* Bolsillo 1: Prima Propia */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#6B4F3A] bg-ui-card p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-box-border bg-ui-box px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4F3A]">
                    <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.selfBenefits.primaCardBadge}</span>
                  </span>
                  <span className="text-xs font-extrabold text-[#6B4F3A] tabular-nums">
                    {breakdown.primaPercent.toFixed(2)}%
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-ui-ink">
                  {t.selfBenefits.primaCardTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ui-ink-muted">
                  {t.selfBenefits.primaCardDesc}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-ui-box-border bg-ui-box-alt p-3.5">
                <p className="text-xl font-extrabold text-ui-ink tabular-nums">
                  {formatCurrency(breakdown.primaMonthly)}
                  <span className="text-xs font-semibold text-ui-ink-muted">
                    {' '}
                    / mes
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#6B4F3A] tabular-nums">
                  {t.selfBenefits.primaHalfYearLabel(
                    formatCurrency(breakdown.primaHalfYearPayout),
                  )}
                </p>
              </div>
            </article>

            {/* Bolsillo 2: Vacaciones Pagas */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#8C7A5B] bg-ui-card p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-box-border bg-ui-box px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4F3A]">
                    <Palmtree className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.selfBenefits.vacationCardBadge}</span>
                  </span>
                  <span className="text-xs font-extrabold text-[#6B4F3A] tabular-nums">
                    {breakdown.vacationPercent.toFixed(2)}%
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-ui-ink">
                  {t.selfBenefits.vacationCardTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ui-ink-muted">
                  {t.selfBenefits.vacationCardDesc(
                    breakdown.vacationDaysPerYear,
                  )}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-ui-box-border bg-ui-box-alt p-3.5">
                <p className="text-xl font-extrabold text-ui-ink tabular-nums">
                  {formatCurrency(breakdown.vacationMonthly)}
                  <span className="text-xs font-semibold text-ui-ink-muted">
                    {' '}
                    / mes
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#6B4F3A] tabular-nums">
                  {t.selfBenefits.vacationAnnualLabel(
                    formatCurrency(breakdown.vacationAnnualReserve),
                  )}
                </p>
              </div>
            </article>

            {/* Bolsillo 3: Bache de Enero */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#D95D39] bg-ui-card p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                    <CalendarOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.selfBenefits.januaryGapCardBadge}</span>
                  </span>
                  <span className="text-xs font-extrabold text-[#9C3A1E] tabular-nums">
                    {breakdown.januaryGapPercent.toFixed(1)}%
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-ui-ink">
                  {t.selfBenefits.januaryGapCardTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ui-ink-muted">
                  {t.selfBenefits.januaryGapCardDesc(
                    breakdown.uncoveredMonthsPerYear,
                    breakdown.workedMonthsPerYear,
                  )}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-[#F5C6B3] bg-[#FCEEE8] p-3.5">
                <p className="text-xl font-extrabold text-[#9C3A1E] tabular-nums">
                  {formatCurrency(breakdown.januaryGapMonthly)}
                  <span className="text-xs font-semibold text-[#6B4F3A]">
                    {' '}
                    / mes
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#6B4F3A] tabular-nums">
                  {t.selfBenefits.januaryGapAnnualLabel(
                    formatCurrency(breakdown.januaryGapTargetReserve),
                  )}
                </p>
              </div>
            </article>
          </div>

          {/* Barra Guardar en Mi Plan y Compartir por WhatsApp */}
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
                    aria-label={t.selfBenefits.shareWhatsappAria}
                    onClick={() =>
                      trackEvent('share_whatsapp', {
                        tool: 'self-benefits',
                        currency,
                        uncoveredMonths,
                        vacationDays,
                      })
                    }
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#166534] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.selfBenefits.shareWhatsappButton}</span>
                  </a>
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
                    placeholder={t.myPlan.planNamePlaceholderSelfBenefits}
                    aria-label={t.myPlan.planNameLabel}
                    className="flex-1 rounded-xl border border-ui-card-border bg-ui-footer px-3.5 py-2 text-sm text-ui-ink outline-none focus:border-[#6B4F3A]"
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

          <p className="text-xs leading-relaxed text-ui-ink-muted">
            {t.selfBenefits.transparencyNote}
          </p>
        </div>
      )}
    </section>
  )
}
