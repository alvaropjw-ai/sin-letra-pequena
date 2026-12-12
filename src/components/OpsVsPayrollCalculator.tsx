import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowRight,
  BookmarkPlus,
  Briefcase,
  Building2,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import {
  useAuth,
  type OpsVsPayrollPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import { trackEvent } from '../utils/analytics'
import {
  ARL_RISK_OPTIONS,
  COLOMBIA_SMMLV_2026,
  compareOpsVsPayroll,
  type ArlRiskLevel,
  type OpsComparisonMode,
} from '../utils/colombiaPayroll'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedOpsVsPayrollPlan extends OpsVsPayrollPlanPayload {
  id?: string
}

interface OpsVsPayrollCalculatorProps {
  initialPlan?: LoadedOpsVsPayrollPlan | null
  onGoToMyPlan?: () => void
}

const EXAMPLE_AMOUNT_COP = '5000000'

export function OpsVsPayrollCalculator({
  initialPlan,
  onGoToMyPlan,
}: OpsVsPayrollCalculatorProps) {
  const { language, t, formatCurrency, formatNumber } = useLanguage()
  const { savePlan } = useAuth()

  const [mode, setMode] = useState<OpsComparisonMode>(
    () => initialPlan?.mode ?? 'ops',
  )
  const [amountInput, setAmountInput] = useState<string>(() => {
    const initial = initialPlan?.amountInput ?? ''
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [arlLevel, setArlLevel] = useState<ArlRiskLevel>(
    () => initialPlan?.arlLevel ?? 'I',
  )

  const [isSaveOpen, setIsSaveOpen] = useState(false)
  const [planNameInput, setPlanNameInput] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const hasMountedRef = useRef(false)

  const amountValue = amountInput === '' ? 0 : Number(amountInput)
  const comparison = compareOpsVsPayroll(
    mode,
    amountValue,
    arlLevel,
    COLOMBIA_SMMLV_2026,
  )

  const formattedAmountDisplay =
    amountInput === '' ? '' : formatNumber(Number(amountInput))
  const formattedSmmlv = formatCurrency(COLOMBIA_SMMLV_2026, 'COP')

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (amountValue <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_ops_payroll', {
        mode,
        arlLevel,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [amountValue, mode, arlLevel])

  function handleAmountChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > 10) return
    setAmountInput(digitsOnly)
    setSavedNotice(false)
  }

  function handleLoadExample() {
    setAmountInput(EXAMPLE_AMOUNT_COP)
    setSavedNotice(false)
  }

  function handleClear() {
    setAmountInput('')
    setSavedNotice(false)
  }

  function handleOpenSave() {
    const defaultLabel =
      mode === 'ops'
        ? `OPS ${formatCurrency(comparison.activeOps.grossIncome, 'COP')}`
        : `Nómina ${formatCurrency(comparison.activePayroll.grossSalary, 'COP')}`
    setPlanNameInput(defaultLabel)
    setSavedNotice(false)
    setIsSaveOpen(true)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    if (amountValue <= 0) return

    const fallbackTitle =
      mode === 'ops'
        ? `OPS ${formatCurrency(comparison.activeOps.grossIncome, 'COP')}`
        : `Nómina ${formatCurrency(comparison.activePayroll.grossSalary, 'COP')}`

    await savePlan({
      type: 'ops-vs-payroll',
      name: planNameInput.trim() || fallbackTitle,
      entityName: `ARL ${arlLevel}`,
      rateSummary:
        mode === 'ops'
          ? `${t.opsVsPayroll.modeOpsButton}`
          : `${t.opsVsPayroll.modePayrollButton}`,
      currency: 'COP',
      language,
      opsVsPayrollData: {
        mode,
        amountInput,
        arlLevel,
        opsGross: comparison.activeOps.grossIncome,
        opsNet: comparison.activeOps.netIncome,
        payrollGross: comparison.activePayroll.grossSalary,
        payrollRealValue: comparison.activePayroll.totalRealMonthlyValue,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  const activeArlOption =
    ARL_RISK_OPTIONS.find((item) => item.level === arlLevel) ??
    ARL_RISK_OPTIONS[0]

  const whatsappShareText = t.opsVsPayroll.whatsappMessage({
    modeLabel:
      mode === 'ops'
        ? t.opsVsPayroll.modeOpsButton
        : t.opsVsPayroll.modePayrollButton,
    arlLevel,
    opsGross: formatCurrency(comparison.activeOps.grossIncome, 'COP'),
    opsNet: formatCurrency(comparison.activeOps.netIncome, 'COP'),
    payrollGross: formatCurrency(comparison.activePayroll.grossSalary, 'COP'),
    payrollNet: formatCurrency(
      comparison.activePayroll.netMonthlySalary,
      'COP',
    ),
    payrollReal: formatCurrency(
      comparison.activePayroll.totalRealMonthlyValue,
      'COP',
    ),
  })
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const hasResult = amountValue > 0
  const isOpsOffer = mode === 'ops'

  return (
    <section aria-labelledby="ops-vs-payroll-title" className="space-y-6">
      <ToolHowToGuide
        toolId="ops-vs-payroll"
        guide={t.toolGuides.opsVsPayroll}
      />

      {/* Cabecera de sección */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.opsVsPayroll.badge}</span>
          </div>
          <h2
            id="ops-vs-payroll-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.opsVsPayroll.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.opsVsPayroll.subtitle}
        </p>
      </div>

      {/* Panel de configuración e ingreso */}
      <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Selector de modalidad + valor mensual */}
          <div className="space-y-4 lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
                {t.opsVsPayroll.modeLabel}
              </p>
              <div
                role="group"
                aria-label={t.opsVsPayroll.modeLabel}
                className="mt-2 grid gap-2.5 sm:grid-cols-2"
              >
                <button
                  type="button"
                  aria-pressed={isOpsOffer}
                  onClick={() => {
                    setMode('ops')
                    setSavedNotice(false)
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition-all sm:text-sm ${
                    isOpsOffer
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-sm'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.opsVsPayroll.modeOpsButton}</span>
                </button>

                <button
                  type="button"
                  aria-pressed={!isOpsOffer}
                  onClick={() => {
                    setMode('payroll')
                    setSavedNotice(false)
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition-all sm:text-sm ${
                    !isOpsOffer
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-sm'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.opsVsPayroll.modePayrollButton}</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="ops-payroll-amount-input"
                  className="text-xs font-bold text-ui-ink sm:text-sm"
                >
                  {isOpsOffer
                    ? t.opsVsPayroll.amountLabelOps
                    : t.opsVsPayroll.amountLabelPayroll}
                </label>

                <div className="flex items-center gap-2">
                  {amountInput !== '' ? (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex items-center gap-1 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-[11px] font-bold text-ui-ink-muted transition hover:border-ui-cta hover:text-ui-ink"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>{t.opsVsPayroll.clearButton}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleLoadExample}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C6B3] bg-[#FCEEE8] px-2.5 py-1 text-[11px] font-bold text-[#9C3A1E] transition hover:border-[#D95D39] hover:bg-[#F8DFD4]"
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{t.opsVsPayroll.quickExampleButton}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="relative mt-2">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
                >
                  $
                </span>
                <input
                  id="ops-payroll-amount-input"
                  type="text"
                  inputMode="numeric"
                  value={formattedAmountDisplay}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder={t.opsVsPayroll.amountPlaceholder}
                  className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3.5 pl-9 pr-16 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-md border border-ui-box-border bg-ui-box-alt px-2 py-0.5 text-[11px] font-bold text-[#6B4F3A]">
                  COP
                </span>
              </div>

              {/* Atajos rápidos de salario */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {t.opsVsPayroll.presets.map((preset) => {
                  const isSelected = amountValue === preset.amount
                  return (
                    <button
                      key={preset.amount}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setAmountInput(String(preset.amount))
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
          </div>

          {/* Selector de nivel ARL y referencia SMMLV */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-ui-card-border bg-ui-card p-4 shadow-2xs lg:col-span-5">
            <div>
              <label
                htmlFor="ops-arl-select"
                className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
              >
                {t.opsVsPayroll.arlLabel}
              </label>
              <select
                id="ops-arl-select"
                aria-label={t.opsVsPayroll.arlAria}
                value={arlLevel}
                onChange={(e) => {
                  setArlLevel(e.target.value as ArlRiskLevel)
                  setSavedNotice(false)
                }}
                className="mt-2 w-full rounded-xl border border-ui-card-border bg-ui-footer px-3.5 py-2.5 text-xs font-bold text-ui-ink outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20 sm:text-sm"
              >
                {ARL_RISK_OPTIONS.map((option) => (
                  <option key={option.level} value={option.level}>
                    {t.opsVsPayroll.arlLevels[option.level]}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-xl border border-ui-box-border bg-ui-box-alt p-3 text-xs leading-relaxed text-ui-ink-muted">
              <div className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4F3A]"
                  aria-hidden="true"
                />
                <p>{t.opsVsPayroll.smmlvNote(formattedSmmlv)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estado vacío inicial o resultados comparativos */}
      {!hasResult ? (
        <div className="slp-card rounded-2xl border border-ui-card-border bg-ui-card p-8 text-center shadow-sm sm:p-10">
          <div
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-ui-badge-border bg-ui-badge-bg text-[#D95D39]"
          >
            <Briefcase className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-ui-ink">
            {t.opsVsPayroll.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ui-ink-muted">
            {t.opsVsPayroll.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={handleLoadExample}
            className="slp-hc-primary mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#B84929]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.opsVsPayroll.quickExampleButton}</span>
          </button>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-6">
          {/* Veredicto principal */}
          <div className="slp-card rounded-2xl border border-[#CFC7B6] border-l-4 border-l-[#D95D39] bg-ui-card p-5 shadow-sm sm:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ui-badge-text">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.opsVsPayroll.verdictBadge}</span>
            </span>

            <h3 className="mt-3 text-lg font-extrabold tracking-tight text-ui-ink sm:text-xl">
              {isOpsOffer
                ? t.opsVsPayroll.verdictOpsTitle(
                    formatCurrency(comparison.activeOps.grossIncome, 'COP'),
                    formatCurrency(comparison.activePayroll.grossSalary, 'COP'),
                  )
                : t.opsVsPayroll.verdictPayrollTitle(
                    formatCurrency(comparison.activePayroll.grossSalary, 'COP'),
                    formatCurrency(comparison.activeOps.grossIncome, 'COP'),
                  )}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ui-ink-muted">
              {isOpsOffer
                ? t.opsVsPayroll.verdictOpsSubtitle(
                    formatCurrency(comparison.activeOps.netIncome, 'COP'),
                    formatCurrency(comparison.sameNominalDifference, 'COP'),
                  )
                : t.opsVsPayroll.verdictPayrollSubtitle(
                    formatCurrency(
                      comparison.activePayroll.totalRealMonthlyValue,
                      'COP',
                    ),
                    comparison.opsPremiumOverPayrollPercent.toFixed(1),
                    formatCurrency(comparison.sameNominalDifference, 'COP'),
                  )}
            </p>

            {/* Comparativa directa al mismo monto nominal */}
            <div className="mt-4 rounded-xl border border-ui-box-border bg-ui-box-alt p-3.5 text-xs leading-relaxed text-ui-ink sm:text-sm">
              <p className="font-bold text-[#6B4F3A]">
                {t.opsVsPayroll.sameNominalBannerTitle}
              </p>
              <p className="mt-1 text-ui-ink-muted">
                {t.opsVsPayroll.sameNominalBannerBody(
                  formatCurrency(amountValue, 'COP'),
                  formatCurrency(comparison.sameNominalOps.netIncome, 'COP'),
                  formatCurrency(
                    comparison.sameNominalPayroll.totalRealMonthlyValue,
                    'COP',
                  ),
                  formatCurrency(comparison.sameNominalDifference, 'COP'),
                  formatCurrency(comparison.sameNominalDifference * 12, 'COP'),
                )}
              </p>
            </div>
          </div>

          {/* Tarjetas comparativas lado a lado */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Tarjeta OPS */}
            <article
              className={`slp-card flex flex-col justify-between rounded-2xl border bg-ui-card p-5 shadow-sm sm:p-6 ${
                isOpsOffer
                  ? 'border-[#6B4F3A] border-t-4 border-t-[#6B4F3A]'
                  : 'border-ui-card-border border-t-4 border-t-[#D95D39]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      isOpsOffer
                        ? 'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                        : 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text'
                    }`}
                  >
                    {isOpsOffer
                      ? t.opsVsPayroll.opsCardBadgeOffer
                      : t.opsVsPayroll.opsCardBadgeEquivalent}
                  </span>
                  <span className="text-xs font-bold text-[#6B4F3A]">
                    ARL {arlLevel}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.opsVsPayroll.opsCardTitle}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2.5">
                    <span className="font-semibold text-ui-ink">
                      {t.opsVsPayroll.opsGrossLabel}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatCurrency(comparison.activeOps.grossIncome, 'COP')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 py-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.opsVsPayroll.opsIbcLabel}</span>
                    <span className="font-bold text-ui-ink tabular-nums">
                      {formatCurrency(comparison.activeOps.ibc, 'COP')}
                    </span>
                  </div>

                  {comparison.activeOps.ibcFloorApplied && (
                    <div className="flex items-start gap-2 rounded-xl border border-ui-badge-border bg-ui-badge-bg p-3 text-xs font-medium text-ui-badge-text">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {t.opsVsPayroll.opsIbcFloorWarning(formattedSmmlv)}
                      </span>
                    </div>
                  )}

                  <div className="space-y-2 border-t border-ui-card-border pt-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.opsHealthLabel}</span>
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        − {formatCurrency(comparison.activeOps.health, 'COP')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.opsPensionLabel}</span>
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        − {formatCurrency(comparison.activeOps.pension, 'COP')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>
                        {t.opsVsPayroll.opsArlLabel(
                          arlLevel,
                          activeArlOption.percentLabel,
                        )}
                      </span>
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        − {formatCurrency(comparison.activeOps.arl, 'COP')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-dashed border-ui-card-border pt-2 font-bold text-ui-ink">
                      <span>{t.opsVsPayroll.opsTotalPilaLabel}</span>
                      <span className="text-[#9C3A1E] tabular-nums">
                        − {formatCurrency(comparison.activeOps.totalPila, 'COP')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-ui-box-border bg-ui-box p-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
                  {t.opsVsPayroll.opsNetPocketLabel}
                </span>
                <p className="mt-1 text-2xl font-extrabold text-ui-ink tabular-nums">
                  {formatCurrency(comparison.activeOps.netIncome, 'COP')}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted">
                  {t.opsVsPayroll.opsNetPocketHint(
                    comparison.activeOps.effectiveRetentionPercent.toFixed(1),
                  )}
                </p>
              </div>
            </article>

            {/* Tarjeta Nómina */}
            <article
              className={`slp-card flex flex-col justify-between rounded-2xl border bg-ui-card p-5 shadow-sm sm:p-6 ${
                !isOpsOffer
                  ? 'border-[#6B4F3A] border-t-4 border-t-[#6B4F3A]'
                  : 'border-ui-card-border border-t-4 border-t-[#1F8A5B]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      !isOpsOffer
                        ? 'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                        : 'border-ui-success-border bg-ui-success-bg text-ui-success'
                    }`}
                  >
                    {!isOpsOffer
                      ? t.opsVsPayroll.payrollCardBadgeOffer
                      : t.opsVsPayroll.payrollCardBadgeEquivalent}
                  </span>
                  <span className="text-xs font-bold text-ui-success">
                    +21,83%
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.opsVsPayroll.payrollCardTitle}
                </h3>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2.5">
                    <span className="font-semibold text-ui-ink">
                      {t.opsVsPayroll.payrollGrossLabel}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatCurrency(
                        comparison.activePayroll.grossSalary,
                        'COP',
                      )}
                    </span>
                  </div>

                  {/* Descuentos empleado */}
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ui-ink-muted">
                      {t.opsVsPayroll.payrollEmployeeDeductionsTitle}
                    </p>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollHealthLabel}</span>
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        −{' '}
                        {formatCurrency(
                          comparison.activePayroll.employeeHealth,
                          'COP',
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollPensionLabel}</span>
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        −{' '}
                        {formatCurrency(
                          comparison.activePayroll.employeePension,
                          'COP',
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-dashed border-ui-card-border pt-1.5 font-bold text-ui-ink">
                      <span>{t.opsVsPayroll.payrollNetMonthlyLabel}</span>
                      <span className="tabular-nums">
                        {formatCurrency(
                          comparison.activePayroll.netMonthlySalary,
                          'COP',
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Prestaciones sociales */}
                  <div className="space-y-1.5 border-t border-ui-card-border pt-3 text-xs sm:text-sm">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ui-success">
                      {t.opsVsPayroll.payrollBenefitsTitle}
                    </p>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollPrimaLabel}</span>
                      <span className="font-semibold text-ui-success tabular-nums">
                        +{' '}
                        {formatCurrency(comparison.activePayroll.prima, 'COP')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollCesantiasLabel}</span>
                      <span className="font-semibold text-ui-success tabular-nums">
                        +{' '}
                        {formatCurrency(
                          comparison.activePayroll.cesantias,
                          'COP',
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollInteresesLabel}</span>
                      <span className="font-semibold text-ui-success tabular-nums">
                        +{' '}
                        {formatCurrency(
                          comparison.activePayroll.interesesCesantias,
                          'COP',
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-ui-ink-muted">
                      <span>{t.opsVsPayroll.payrollVacacionesLabel}</span>
                      <span className="font-semibold text-ui-success tabular-nums">
                        +{' '}
                        {formatCurrency(
                          comparison.activePayroll.vacaciones,
                          'COP',
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-dashed border-ui-card-border pt-1.5 font-bold text-ui-success">
                      <span>{t.opsVsPayroll.payrollTotalBenefitsLabel}</span>
                      <span className="tabular-nums">
                        +{' '}
                        {formatCurrency(
                          comparison.activePayroll.totalSocialBenefits,
                          'COP',
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-ui-success-border bg-ui-success-bg p-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-ui-success">
                  {t.opsVsPayroll.payrollRealValueLabel}
                </span>
                <p className="mt-1 text-2xl font-extrabold text-ui-ink tabular-nums">
                  {formatCurrency(
                    comparison.activePayroll.totalRealMonthlyValue,
                    'COP',
                  )}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted">
                  {t.opsVsPayroll.payrollRealValueHint}
                </p>
              </div>
            </article>
          </div>

          {/* Barra de Guardar en Mi Plan y Compartir por WhatsApp */}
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
                    aria-label={t.opsVsPayroll.shareWhatsappAria}
                    onClick={() =>
                      trackEvent('share_whatsapp', {
                        tool: 'ops-vs-payroll',
                        mode,
                        arlLevel,
                      })
                    }
                    className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#166534] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.opsVsPayroll.shareWhatsappButton}</span>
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
                    placeholder={t.myPlan.planNamePlaceholderOps}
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

          {/* Nota educativa transparente */}
          <p className="text-xs leading-relaxed text-ui-ink-muted">
            {t.opsVsPayroll.transparencyNote}
          </p>
        </div>
      )}
    </section>
  )
}
