import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  PiggyBank,
  RotateCcw,
  Scale,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import {
  useAuth,
  type SaveVsDebtPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import type { CurrencyCode } from '../i18n'
import { trackEvent } from '../utils/analytics'
import { compareSaveVsDebt, type SaveVsDebtMode } from '../utils/saveVsDebt'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedSaveVsDebtPlan extends SaveVsDebtPlanPayload {
  currency: CurrencyCode
}

interface SaveVsDebtSimulatorProps {
  initialPlan?: LoadedSaveVsDebtPlan | null
  onGoToMyPlan?: () => void
}

const CURRENCY_OPTIONS: CurrencyCode[] = ['COP', 'USD', 'BRL']

function parseRate(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw.replace(',', '.'))
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

export function SaveVsDebtSimulator({
  initialPlan,
  onGoToMyPlan,
}: SaveVsDebtSimulatorProps) {
  const { language, currency, setCurrency, t, formatCurrency, formatNumber } =
    useLanguage()
  const { savePlan } = useAuth()

  const [mode, setMode] = useState<SaveVsDebtMode>(
    () => initialPlan?.mode ?? 'lump-sum',
  )
  const [capitalInput, setCapitalInput] = useState<string>(() => {
    const initial = initialPlan?.capitalInput ?? ''
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [savingsEaInput, setSavingsEaInput] = useState<string>(
    () => initialPlan?.savingsEaInput ?? '11',
  )
  const [debtEaInput, setDebtEaInput] = useState<string>(
    () => initialPlan?.debtEaInput ?? '25',
  )
  const [months, setMonths] = useState<number>(() => initialPlan?.months ?? 12)

  const [isSaveOpen, setIsSaveOpen] = useState(false)
  const [planNameInput, setPlanNameInput] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const hasMountedRef = useRef(false)

  const capitalValue = capitalInput === '' ? 0 : Number(capitalInput)
  const savingsEa = parseRate(savingsEaInput)
  const debtEa = parseRate(debtEaInput)

  const comparison = useMemo(
    () => compareSaveVsDebt(capitalValue, savingsEa, debtEa, months, mode),
    [capitalValue, savingsEa, debtEa, months, mode],
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (capitalValue <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_save_vs_debt', {
        currency,
        mode,
        months,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [capitalValue, savingsEa, debtEa, months, mode, currency])

  const formattedCapitalDisplay =
    capitalInput === '' ? '' : formatNumber(Number(capitalInput))

  function handleCapitalChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setCapitalInput(digitsOnly)
    setSavedNotice(false)
  }

  function handleRateInput(
    rawValue: string,
    setter: (value: string) => void,
  ) {
    const normalized = rawValue.replace(',', '.')
    if (normalized === '' || /^\d{0,3}(\.\d{0,2})?$/.test(normalized)) {
      const numeric = Number(normalized)
      if (normalized !== '' && numeric > 300) return
      setter(rawValue)
      setSavedNotice(false)
    }
  }

  function handleLoadExample() {
    setMode('lump-sum')
    setCapitalInput(t.saveVsDebt.exampleAmount)
    setSavingsEaInput(String(t.saveVsDebt.savingsPresets[0]?.rate ?? 11))
    setDebtEaInput(String(t.saveVsDebt.debtPresets[0]?.rate ?? 25))
    setMonths(12)
    setSavedNotice(false)
  }

  function handleClear() {
    setCapitalInput('')
    setSavedNotice(false)
  }

  function handleOpenSave() {
    const defaultName = `${t.myPlan.typeSaveVsDebt} · ${formatCurrency(capitalValue)} (${savingsEaInput}% vs ${debtEaInput}%)`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    if (capitalValue <= 0) return

    const cleanName =
      planNameInput.trim() || `${t.myPlan.typeSaveVsDebt} · ${currency}`

    await savePlan({
      type: 'save-vs-debt',
      name: cleanName,
      entityName: `${months} ${t.saveVsDebt.monthPlural}`,
      rateSummary: `${savingsEaInput}% ${t.meta.annualRateShort} vs ${debtEaInput}% ${t.meta.annualRateShort}`,
      currency,
      language,
      saveVsDebtData: {
        mode,
        capitalInput,
        savingsEaInput,
        debtEaInput,
        months,
        savingsNetInterest: comparison.savingsNetInterest,
        debtInterestAvoided: comparison.debtInterestAvoided,
        netDifference: comparison.netDifference,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  const verdictLine =
    comparison.winner === 'pay-debt'
      ? t.saveVsDebt.verdictPayDebtTitle(
          formatCurrency(comparison.netLossIfSaving),
          savingsEaInput || '0',
          debtEaInput || '0',
        )
      : comparison.winner === 'save'
        ? t.saveVsDebt.verdictSaveTitle(
            formatCurrency(comparison.netGainIfSaving),
            debtEaInput || '0',
          )
        : t.saveVsDebt.verdictTieTitle

  const whatsappShareText = t.saveVsDebt.whatsappMessage({
    modeLabel:
      mode === 'lump-sum'
        ? t.saveVsDebt.modeLumpSum
        : t.saveVsDebt.modeMonthly,
    capitalFormatted: formatCurrency(capitalValue),
    months,
    savingsRate: savingsEaInput || '0',
    debtRate: debtEaInput || '0',
    savingsNetFormatted: formatCurrency(comparison.savingsNetInterest),
    debtSavedFormatted: formatCurrency(comparison.debtInterestAvoided),
    verdictLine,
  })
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const hasResult = capitalValue > 0

  return (
    <section aria-labelledby="save-vs-debt-title" className="space-y-6">
      <ToolHowToGuide toolId="save-vs-debt" guide={t.toolGuides.saveVsDebt} />

      {/* Cabecera */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.saveVsDebt.badge}</span>
          </div>
          <h2
            id="save-vs-debt-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.saveVsDebt.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.saveVsDebt.subtitle}
        </p>
      </div>

      {/* Panel de configuración */}
      <div className="slp-card space-y-6 rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        {/* Modalidad + Monto */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
              {t.saveVsDebt.modeLabel}
            </p>
            <div
              role="group"
              aria-label={t.saveVsDebt.modeLabel}
              className="grid gap-2.5 sm:grid-cols-2"
            >
              <button
                type="button"
                aria-pressed={mode === 'lump-sum'}
                onClick={() => {
                  setMode('lump-sum')
                  setSavedNotice(false)
                }}
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition sm:text-sm ${
                  mode === 'lump-sum'
                    ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                    : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                }`}
              >
                {t.saveVsDebt.modeLumpSum}
              </button>
              <button
                type="button"
                aria-pressed={mode === 'monthly'}
                onClick={() => {
                  setMode('monthly')
                  setSavedNotice(false)
                }}
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition sm:text-sm ${
                  mode === 'monthly'
                    ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                    : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                }`}
              >
                {t.saveVsDebt.modeMonthly}
              </button>
            </div>
          </div>

          <div className="space-y-2 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="save-vs-debt-capital"
                className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
              >
                {mode === 'lump-sum'
                  ? t.saveVsDebt.amountLabelLumpSum
                  : t.saveVsDebt.amountLabelMonthly}
              </label>

              {capitalInput !== '' ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-[11px] font-bold text-ui-ink-muted transition hover:border-ui-cta hover:text-ui-ink"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.saveVsDebt.clearButton}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLoadExample}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C6B3] bg-[#FCEEE8] px-2.5 py-1 text-[11px] font-bold text-[#9C3A1E] transition hover:border-[#D95D39] hover:bg-[#F8DFD4]"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{t.saveVsDebt.loadExampleButton}</span>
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
                id="save-vs-debt-capital"
                type="text"
                inputMode="numeric"
                value={formattedCapitalDisplay}
                onChange={(e) => handleCapitalChange(e.target.value)}
                placeholder={t.saveVsDebt.amountPlaceholder}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-10 pr-20 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
              />
              <select
                aria-label={t.saveVsDebt.currencySelectAria}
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
          </div>
        </div>

        {/* Tasas de Ahorro y Deuda */}
        <div className="grid gap-5 border-t border-ui-box-border pt-5 lg:grid-cols-2">
          {/* Tasa Ahorro / CDT */}
          <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
            <label
              htmlFor="save-vs-debt-savings-rate"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ui-success"
            >
              <PiggyBank className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.saveVsDebt.savingsRateLabel}</span>
            </label>
            <div className="relative mt-2">
              <input
                id="save-vs-debt-savings-rate"
                type="text"
                inputMode="decimal"
                value={savingsEaInput}
                onChange={(e) =>
                  handleRateInput(e.target.value, setSavingsEaInput)
                }
                className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-3.5 pr-16 text-lg font-extrabold text-ui-ink tabular-nums outline-none focus:border-[#6B4F3A]"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-ink-muted">
                % {t.meta.annualRateShort}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {t.saveVsDebt.savingsPresets.map((preset) => {
                const isSelected = Number(savingsEaInput) === preset.rate
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSavingsEaInput(String(preset.rate))
                      setSavedNotice(false)
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      isSelected
                        ? 'border-[#1F8A5B] bg-[#1F8A5B] text-white'
                        : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#1F8A5B]'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tasa Deuda */}
          <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
            <label
              htmlFor="save-vs-debt-debt-rate"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9C3A1E]"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.saveVsDebt.debtRateLabel}</span>
            </label>
            <div className="relative mt-2">
              <input
                id="save-vs-debt-debt-rate"
                type="text"
                inputMode="decimal"
                value={debtEaInput}
                onChange={(e) =>
                  handleRateInput(e.target.value, setDebtEaInput)
                }
                className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-3.5 pr-16 text-lg font-extrabold text-ui-ink tabular-nums outline-none focus:border-[#6B4F3A]"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-ink-muted">
                % {t.meta.annualRateShort}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {t.saveVsDebt.debtPresets.map((preset) => {
                const isSelected = Number(debtEaInput) === preset.rate
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setDebtEaInput(String(preset.rate))
                      setSavedNotice(false)
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      isSelected
                        ? 'border-[#D95D39] bg-[#D95D39] text-white'
                        : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#D95D39]'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Horizonte (6 a 60 meses) */}
        <div className="rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="save-vs-debt-months"
              className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              {t.saveVsDebt.monthsLabel}
            </label>
            <span className="rounded-full border border-ui-box-border bg-ui-box-alt px-3 py-0.5 text-xs font-extrabold text-ui-ink tabular-nums">
              {months} {t.saveVsDebt.monthPlural}
            </span>
          </div>

          <input
            id="save-vs-debt-months"
            type="range"
            min={6}
            max={60}
            step={6}
            value={months}
            onChange={(e) => {
              setMonths(Number(e.target.value))
              setSavedNotice(false)
            }}
            className="mt-3 w-full accent-[#6B4F3A]"
          />

          <div className="mt-2 flex flex-wrap gap-2">
            {t.saveVsDebt.monthsPresets.map((presetMonths) => {
              const isSelected = months === presetMonths
              return (
                <button
                  key={presetMonths}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setMonths(presetMonths)
                    setSavedNotice(false)
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isSelected
                      ? 'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                      : 'border-ui-card-border bg-ui-footer text-ui-ink hover:border-[#6B4F3A]'
                  }`}
                >
                  {presetMonths} {t.saveVsDebt.monthPlural}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Estado vacío o resultados */}
      {!hasResult ? (
        <div className="slp-card rounded-2xl border border-ui-card-border bg-ui-card p-8 text-center shadow-sm sm:p-10">
          <div
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-ui-badge-border bg-ui-badge-bg text-[#D95D39]"
          >
            <Scale className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-ui-ink">
            {t.saveVsDebt.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ui-ink-muted">
            {t.saveVsDebt.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={handleLoadExample}
            className="slp-hc-primary mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#B84929]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.saveVsDebt.loadExampleButton}</span>
          </button>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-6">
          {/* Veredicto principal */}
          <div
            className={`slp-card rounded-2xl border bg-ui-card p-5 shadow-sm sm:p-6 ${
              comparison.winner === 'pay-debt'
                ? 'border-[#F5C6B3] border-l-4 border-l-[#D95D39]'
                : comparison.winner === 'save'
                  ? 'border-ui-success-border border-l-4 border-l-[#1F8A5B]'
                  : 'border-ui-box-border border-l-4 border-l-[#6B4F3A]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ui-badge-text">
              {comparison.winner === 'pay-debt' ? (
                <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{t.saveVsDebt.verdictBadge}</span>
            </span>

            <h3 className="mt-3 text-lg font-extrabold tracking-tight text-ui-ink sm:text-xl">
              {verdictLine}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ui-ink-muted">
              {comparison.winner === 'pay-debt'
                ? t.saveVsDebt.verdictPayDebtSubtitle(
                    formatCurrency(comparison.savingsNetInterest),
                    formatCurrency(comparison.debtInterestAvoided),
                  )
                : comparison.winner === 'save'
                  ? t.saveVsDebt.verdictSaveSubtitle(
                      formatCurrency(comparison.savingsNetInterest),
                      formatCurrency(comparison.debtInterestAvoided),
                    )
                  : t.saveVsDebt.verdictTieSubtitle}
            </p>
          </div>

          {/* Tarjetas comparativas lado a lado */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Escenario A: Ahorrar */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#6B4F3A] bg-ui-card p-5 shadow-sm sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-ui-box-border bg-ui-box px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4F3A]">
                    {t.saveVsDebt.scenarioABadge}
                  </span>
                  <span className="text-xs font-bold text-ui-ink-muted">
                    {savingsEaInput || '0'}% {t.meta.annualRateShort}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.saveVsDebt.scenarioATitle}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2.5">
                    <span className="font-semibold text-ui-ink">
                      {t.saveVsDebt.scenarioAContributedLabel}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatCurrency(comparison.totalContributed)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.saveVsDebt.scenarioAGrossYieldLabel}</span>
                    <span className="font-semibold text-ui-success tabular-nums">
                      + {formatCurrency(comparison.savingsGrossInterest)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.saveVsDebt.scenarioAWithholdingLabel}</span>
                    <span className="font-semibold text-[#9C3A1E] tabular-nums">
                      − {formatCurrency(comparison.savingsWithholdingTax)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-ui-box-border bg-ui-box p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
                    {t.saveVsDebt.scenarioANetYieldLabel}
                  </span>
                  <span className="text-lg font-extrabold text-ui-success tabular-nums">
                    + {formatCurrency(comparison.savingsNetInterest)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-ui-box-border pt-2 text-xs text-ui-ink-muted">
                  <span>{t.saveVsDebt.scenarioAFinalBalanceLabel}</span>
                  <strong className="font-extrabold text-ui-ink tabular-nums">
                    {formatCurrency(comparison.savingsFinalBalance)}
                  </strong>
                </div>
              </div>
            </article>

            {/* Escenario B: Abonar a Deuda */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#D95D39] bg-ui-card p-5 shadow-sm sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                    {t.saveVsDebt.scenarioBBadge}
                  </span>
                  <span className="text-xs font-bold text-[#9C3A1E]">
                    {debtEaInput || '0'}% {t.meta.annualRateShort}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.saveVsDebt.scenarioBTitle}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2.5">
                    <span className="font-semibold text-ui-ink">
                      {t.saveVsDebt.scenarioBAppliedLabel}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatCurrency(comparison.totalContributed)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.saveVsDebt.scenarioBDebtRateLabel}</span>
                    <span className="font-bold text-[#9C3A1E] tabular-nums">
                      {debtEaInput || '0'}% {t.meta.annualRateShort}
                    </span>
                  </div>

                  <p className="rounded-xl border border-ui-card-border bg-ui-footer p-3 text-xs leading-relaxed text-ui-ink-muted">
                    {t.saveVsDebt.scenarioBHint}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-ui-success-border bg-ui-success-bg p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-ui-success">
                    {t.saveVsDebt.scenarioBInterestSavedLabel}
                  </span>
                  <span className="text-lg font-extrabold text-ui-success tabular-nums">
                    + {formatCurrency(comparison.debtInterestAvoided)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-ui-success-border pt-2 text-xs text-ui-ink-muted">
                  <span>{t.saveVsDebt.scenarioBTotalBenefitLabel}</span>
                  <strong className="font-extrabold text-ui-ink tabular-nums">
                    {formatCurrency(
                      comparison.totalContributed +
                        comparison.debtInterestAvoided,
                    )}
                  </strong>
                </div>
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
                    aria-label={t.saveVsDebt.shareWhatsappAria}
                    onClick={() =>
                      trackEvent('share_whatsapp', {
                        tool: 'save-vs-debt',
                        currency,
                        mode,
                        months,
                      })
                    }
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#166534] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.saveVsDebt.shareWhatsappButton}</span>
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
                    placeholder={t.myPlan.planNamePlaceholderSaveVsDebt}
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
            {t.saveVsDebt.transparencyNote}
          </p>
        </div>
      )}
    </section>
  )
}
