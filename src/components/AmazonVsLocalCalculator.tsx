import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MessageCircle,
  PackageCheck,
  Plane,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
} from 'lucide-react'
import {
  useAuth,
  type AmazonVsLocalPlanPayload,
} from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import type { CurrencyCode } from '../i18n'
import { trackEvent } from '../utils/analytics'
import {
  buildAmazonUsSearchUrl,
  calculateAmazonVsLocal,
  DEFAULT_LOCAL_CREDIT_EA,
  DEFAULT_TRM_COP,
  DEFAULT_UNDER_35_SHIPPING_USD,
  type LocalPaymentOption,
} from '../utils/amazonImportCalc'
import { ToolHowToGuide } from './ToolHowToGuide'

export interface LoadedAmazonVsLocalPlan extends AmazonVsLocalPlanPayload {
  currency: CurrencyCode
}

interface AmazonVsLocalCalculatorProps {
  initialPlan?: LoadedAmazonVsLocalPlan | null
  onGoToMyPlan?: () => void
}

const AMAZON_US_AFFILIATE_TAG =
  typeof import.meta.env.VITE_AMAZON_US_TAG === 'string'
    ? import.meta.env.VITE_AMAZON_US_TAG.trim()
    : ''

function parseDecimal(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw.replace(',', '.'))
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function parseDigits(raw: string): number {
  if (!raw) return 0
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0
}

function formatUsdValue(value: number, numberLocale: string): string {
  const safe = Number.isFinite(value) ? value : 0
  return `$${new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: Number.isInteger(safe) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(safe)} USD`
}

export function AmazonVsLocalCalculator({
  initialPlan,
  onGoToMyPlan,
}: AmazonVsLocalCalculatorProps) {
  const { language, t, formatCurrency, formatNumber } = useLanguage()
  const { savePlan } = useAuth()

  const [amazonUsdInput, setAmazonUsdInput] = useState<string>(() => {
    const initial = initialPlan?.amazonUsdInput ?? ''
    return initial === '0' ? '' : initial
  })
  const [trmInput, setTrmInput] = useState<string>(
    () => initialPlan?.trmInput || String(DEFAULT_TRM_COP),
  )
  const [shippingUsdInput, setShippingUsdInput] = useState<string>(
    () => initialPlan?.shippingUsdInput ?? '',
  )
  const [localCopInput, setLocalCopInput] = useState<string>(() => {
    const initial = initialPlan?.localCopInput ?? ''
    return initial === '0' ? '' : initial.replace(/^0+/, '')
  })
  const [localPaymentOption, setLocalPaymentOption] =
    useState<LocalPaymentOption>(() => initialPlan?.localPaymentOption ?? 'cash')
  const [localEaInput, setLocalEaInput] = useState<string>(
    () => initialPlan?.localEaInput || String(DEFAULT_LOCAL_CREDIT_EA),
  )
  const [searchQuery, setSearchQuery] = useState<string>('')

  const [isSaveOpen, setIsSaveOpen] = useState(false)
  const [planNameInput, setPlanNameInput] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const hasMountedRef = useRef(false)

  const amazonPriceUsd = parseDecimal(amazonUsdInput)
  const trmCop = parseDigits(trmInput)
  const localPriceCop = parseDigits(localCopInput)
  const localEaPercent = parseDecimal(localEaInput)
  const customShippingUsd =
    shippingUsdInput.trim() !== '' ? parseDecimal(shippingUsdInput) : undefined

  const comparison = useMemo(
    () =>
      calculateAmazonVsLocal({
        amazonPriceUsd,
        trmCop,
        shippingUsd: customShippingUsd,
        localPriceCop,
        localPaymentOption,
        localEaPercent,
      }),
    [
      amazonPriceUsd,
      trmCop,
      customShippingUsd,
      localPriceCop,
      localPaymentOption,
      localEaPercent,
    ],
  )

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (amazonPriceUsd <= 0 || localPriceCop <= 0 || trmCop <= 0) return

    const timerId = window.setTimeout(() => {
      trackEvent('calculate_amazon_vs_local', {
        tier: comparison.tier,
        localPaymentOption,
        winner: comparison.winner,
      })
    }, 1200)

    return () => window.clearTimeout(timerId)
  }, [
    amazonPriceUsd,
    localPriceCop,
    trmCop,
    comparison.tier,
    comparison.winner,
    localPaymentOption,
  ])

  const formattedTrmDisplay = trmInput === '' ? '' : formatNumber(Number(trmInput))
  const formattedLocalCopDisplay =
    localCopInput === '' ? '' : formatNumber(Number(localCopInput))

  function handleDecimalUsdChange(
    rawValue: string,
    setter: (value: string) => void,
    maxLimit: number,
  ) {
    const normalized = rawValue.replace(',', '.')
    if (normalized === '' || /^\d{0,6}(\.\d{0,2})?$/.test(normalized)) {
      const numeric = Number(normalized)
      if (normalized !== '' && numeric > maxLimit) return
      setter(normalized)
      setSavedNotice(false)
    }
  }

  function handleDigitsChange(
    rawValue: string,
    setter: (value: string) => void,
    maxLength: number,
  ) {
    const digitsOnly = rawValue.replace(/\D/g, '').replace(/^0+/, '')
    if (digitsOnly.length > maxLength) return
    setter(digitsOnly)
    setSavedNotice(false)
  }

  function handleRateInput(rawValue: string) {
    const normalized = rawValue.replace(',', '.')
    if (normalized === '' || /^\d{0,3}(\.\d{0,2})?$/.test(normalized)) {
      const numeric = Number(normalized)
      if (normalized !== '' && numeric > 300) return
      setLocalEaInput(rawValue)
      setSavedNotice(false)
    }
  }

  function handleLoadExample(usd?: string, localCop?: string) {
    setAmazonUsdInput(usd ?? t.amazonVsLocal.exampleAmazonUsd)
    setLocalCopInput(localCop ?? t.amazonVsLocal.exampleLocalCop)
    if (!trmInput) {
      setTrmInput(String(DEFAULT_TRM_COP))
    }
    setShippingUsdInput('')
    setSavedNotice(false)
  }

  function handleClear() {
    setAmazonUsdInput('')
    setLocalCopInput('')
    setShippingUsdInput('')
    setSavedNotice(false)
  }

  function handleOpenSave() {
    const usdLabel = formatUsdValue(amazonPriceUsd, t.meta.numberLocale)
    const defaultName = `${t.myPlan.typeAmazonVsLocal} · ${usdLabel} vs ${formatCurrency(localPriceCop, 'COP')}`
    setPlanNameInput(defaultName)
    setIsSaveOpen(true)
    setSavedNotice(false)
  }

  async function handleConfirmSave(event: FormEvent) {
    event.preventDefault()
    if (amazonPriceUsd <= 0 || localPriceCop <= 0 || trmCop <= 0) return

    const cleanName =
      planNameInput.trim() ||
      `${t.myPlan.typeAmazonVsLocal} · ${formatUsdValue(amazonPriceUsd, t.meta.numberLocale)}`

    const modeTag =
      localPaymentOption === 'cash'
        ? t.amazonVsLocal.localOptionCash
        : localPaymentOption === '12'
          ? t.amazonVsLocal.localOption12
          : t.amazonVsLocal.localOption24

    await savePlan({
      type: 'amazon-vs-local',
      name: cleanName,
      entityName: `${formatUsdValue(amazonPriceUsd, t.meta.numberLocale)} · TRM ${formatCurrency(trmCop, 'COP')}`,
      rateSummary:
        localPaymentOption === 'cash'
          ? modeTag
          : `${modeTag} (${localEaInput || '0'}% E.A.)`,
      currency: 'COP',
      language,
      amazonVsLocalData: {
        amazonUsdInput,
        trmInput,
        shippingUsdInput,
        localCopInput,
        localPaymentOption,
        localEaInput,
        amazonTotalCop: comparison.totalAmazonCop,
        selectedLocalTotalCop: comparison.selectedLocalTotalCop,
        differenceCop: comparison.differenceCop,
      },
    })

    setIsSaveOpen(false)
    setSavedNotice(true)
  }

  const localPaymentModeLabel =
    localPaymentOption === 'cash'
      ? t.amazonVsLocal.localOptionCash
      : localPaymentOption === '12'
        ? `${t.amazonVsLocal.localOption12} (${localEaInput || '0'}% E.A.)`
        : `${t.amazonVsLocal.localOption24} (${localEaInput || '0'}% E.A.)`

  const verdictLine =
    comparison.winner === 'amazon'
      ? t.amazonVsLocal.verdictAmazonTitle(
          formatCurrency(comparison.savingsWithAmazonCop, 'COP'),
        )
      : comparison.winner === 'local'
        ? t.amazonVsLocal.verdictLocalTitle(
            formatCurrency(comparison.extraCostWithAmazonCop, 'COP'),
          )
        : t.amazonVsLocal.verdictTieTitle

  const whatsappShareText = t.amazonVsLocal.whatsappMessage({
    amazonUsd: formatUsdValue(amazonPriceUsd, t.meta.numberLocale),
    trm: formatCurrency(trmCop, 'COP'),
    amazonTotalCop: formatCurrency(comparison.totalAmazonCop, 'COP'),
    localTotalCop: formatCurrency(comparison.selectedLocalTotalCop, 'COP'),
    localModeLabel: localPaymentModeLabel,
    verdictLine,
  })
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`

  const amazonSearchHref = useMemo(
    () => buildAmazonUsSearchUrl(searchQuery, AMAZON_US_AFFILIATE_TAG),
    [searchQuery],
  )

  const hasResult =
    amazonPriceUsd > 0 && trmCop > 0 && localPriceCop > 0

  const shippingPlaceholder =
    amazonPriceUsd > 0 && amazonPriceUsd < 35
      ? String(DEFAULT_UNDER_35_SHIPPING_USD)
      : '0'

  const tierMeta =
    comparison.tier === 'under-35'
      ? {
          badge: t.amazonVsLocal.tierUnder35Badge,
          desc: t.amazonVsLocal.tierUnder35Desc,
          pillClass:
            'border-[#8C7A5B] bg-ui-box-alt text-[#6B4F3A]',
        }
      : comparison.tier === 'exempt-35-to-200'
        ? {
            badge: t.amazonVsLocal.tierExemptBadge,
            desc: t.amazonVsLocal.tierExemptDesc,
            pillClass:
              'border-ui-success-border bg-ui-success-bg text-ui-success',
          }
        : {
            badge: t.amazonVsLocal.tierOver200Badge,
            desc: t.amazonVsLocal.tierOver200Desc,
            pillClass:
              'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text',
          }

  return (
    <section aria-labelledby="amazon-vs-local-title" className="space-y-6">
      <ToolHowToGuide
        toolId="amazon-vs-local"
        guide={t.toolGuides.amazonVsLocal}
      />

      {/* Cabecera */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.amazonVsLocal.badge}</span>
          </div>
          <h2
            id="amazon-vs-local-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.amazonVsLocal.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.amazonVsLocal.subtitle}
        </p>
      </div>

      {/* Panel principal de configuración */}
      <div className="slp-card space-y-6 rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        {/* Atajos rápidos de escenario */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {t.amazonVsLocal.quickPresets.map((preset) => {
              const isSelected =
                amazonUsdInput === preset.usd && localCopInput === preset.localCop
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleLoadExample(preset.usd, preset.localCop)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isSelected
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5]'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>

          {amazonUsdInput !== '' || localCopInput !== '' ? (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 rounded-lg border border-ui-card-border bg-ui-card px-2.5 py-1 text-[11px] font-bold text-ui-ink-muted transition hover:border-ui-cta hover:text-ui-ink"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{t.amazonVsLocal.clearButton}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleLoadExample()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C6B3] bg-[#FCEEE8] px-2.5 py-1 text-[11px] font-bold text-[#9C3A1E] transition hover:border-[#D95D39] hover:bg-[#F8DFD4]"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{t.amazonVsLocal.loadExampleButton}</span>
            </button>
          )}
        </div>

        {/* Inputs Amazon USA + TRM + Envío */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Precio en Amazon USA (USD) */}
          <div className="space-y-2 lg:col-span-5">
            <label
              htmlFor="amazon-usd-price"
              className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              {t.amazonVsLocal.amazonPriceLabel}
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
              >
                $
              </span>
              <input
                id="amazon-usd-price"
                type="text"
                inputMode="decimal"
                value={amazonUsdInput}
                onChange={(e) =>
                  handleDecimalUsdChange(e.target.value, setAmazonUsdInput, 50000)
                }
                placeholder={t.amazonVsLocal.amazonPricePlaceholder}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-9 pr-16 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md border border-ui-box-border bg-ui-box-alt px-2 py-0.5 text-xs font-bold text-[#6B4F3A]">
                USD
              </span>
            </div>
          </div>

          {/* TRM editable */}
          <div className="space-y-2 lg:col-span-4">
            <label
              htmlFor="amazon-trm-cop"
              className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              {t.amazonVsLocal.trmLabel}
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
              >
                $
              </span>
              <input
                id="amazon-trm-cop"
                type="text"
                inputMode="numeric"
                value={formattedTrmDisplay}
                onChange={(e) => handleDigitsChange(e.target.value, setTrmInput, 6)}
                placeholder={t.amazonVsLocal.trmPlaceholder}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-9 pr-16 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md border border-ui-box-border bg-ui-box-alt px-2 py-0.5 text-xs font-bold text-[#6B4F3A]">
                COP
              </span>
            </div>
            <p className="text-[11px] leading-snug text-ui-ink-muted">
              {t.amazonVsLocal.trmHint}
            </p>
          </div>

          {/* Envío internacional (USD) */}
          <div className="space-y-2 lg:col-span-3">
            <label
              htmlFor="amazon-shipping-usd"
              className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              {t.amazonVsLocal.shippingLabel}
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-extrabold text-[#6B4F3A]"
              >
                $
              </span>
              <input
                id="amazon-shipping-usd"
                type="text"
                inputMode="decimal"
                value={shippingUsdInput}
                onChange={(e) =>
                  handleDecimalUsdChange(
                    e.target.value,
                    setShippingUsdInput,
                    2000,
                  )
                }
                placeholder={shippingPlaceholder}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-9 pr-14 text-lg font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-ink-muted">
                USD
              </span>
            </div>
            <p className="text-[11px] leading-snug text-ui-ink-muted">
              {amazonPriceUsd > 0 && amazonPriceUsd < 35
                ? t.amazonVsLocal.shippingUnder35Hint
                : amazonPriceUsd > 200
                  ? t.amazonVsLocal.shippingOver200Hint
                  : t.amazonVsLocal.shippingAutoFreeHint}
            </p>
          </div>
        </div>

        {/* Indicador en vivo de regla aduanera */}
        {amazonPriceUsd > 0 && (
          <div className="slp-card rounded-xl border border-ui-card-border bg-ui-card p-3.5 shadow-2xs">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${tierMeta.pillClass}`}
              >
                <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{tierMeta.badge}</span>
              </span>
              <span className="text-xs font-semibold text-ui-ink tabular-nums">
                CIF: {formatUsdValue(comparison.cifUsd, t.meta.numberLocale)} ·{' '}
                {formatCurrency(comparison.totalAmazonCop, 'COP')}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ui-ink-muted">
              {tierMeta.desc}
            </p>
          </div>
        )}

        {/* Bloque Tienda Local Colombia */}
        <div className="grid gap-5 border-t border-ui-box-border pt-5 lg:grid-cols-12">
          {/* Precio en tienda local COP */}
          <div className="space-y-2 lg:col-span-5">
            <label
              htmlFor="local-store-cop"
              className="block text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              {t.amazonVsLocal.localPriceLabel}
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold text-[#6B4F3A]"
              >
                $
              </span>
              <input
                id="local-store-cop"
                type="text"
                inputMode="numeric"
                value={formattedLocalCopDisplay}
                onChange={(e) =>
                  handleDigitsChange(e.target.value, setLocalCopInput, 11)
                }
                placeholder={t.amazonVsLocal.localPricePlaceholder}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-3 pl-9 pr-16 text-xl font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md border border-ui-box-border bg-ui-box-alt px-2 py-0.5 text-xs font-bold text-[#6B4F3A]">
                COP
              </span>
            </div>
          </div>

          {/* Forma de pago local: Contado vs 12 vs 24 cuotas */}
          <div className="space-y-2 lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
              {t.amazonVsLocal.localPaymentLabel}
            </p>
            <div
              role="group"
              aria-label={t.amazonVsLocal.localPaymentLabel}
              className="grid grid-cols-3 gap-2"
            >
              {(
                [
                  { id: 'cash', label: t.amazonVsLocal.localOptionCash },
                  { id: '12', label: t.amazonVsLocal.localOption12 },
                  { id: '24', label: t.amazonVsLocal.localOption24 },
                ] as const
              ).map((opt) => {
                const isActive = localPaymentOption === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setLocalPaymentOption(opt.id)
                      setSavedNotice(false)
                    }}
                    className={`rounded-xl border px-2.5 py-2.5 text-center text-xs font-bold transition ${
                      isActive
                        ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-xs'
                        : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box-alt'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tasa E.A. editable para cuotas */}
          <div className="space-y-2 lg:col-span-3">
            <label
              htmlFor="local-credit-ea"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B4F3A]"
            >
              <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.amazonVsLocal.localEaLabel}</span>
            </label>
            <div className="relative">
              <input
                id="local-credit-ea"
                type="text"
                inputMode="decimal"
                value={localEaInput}
                onChange={(e) => handleRateInput(e.target.value)}
                className="w-full rounded-xl border border-ui-card-border bg-ui-card py-2.5 pl-3.5 pr-16 text-lg font-extrabold text-ui-ink tabular-nums shadow-2xs outline-none focus:border-[#6B4F3A]"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-ink-muted">
                % E.A.
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {t.amazonVsLocal.localEaPresets.map((preset) => {
                const isSelected = Number(localEaInput) === preset.rate
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setLocalEaInput(String(preset.rate))
                      setSavedNotice(false)
                    }}
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold transition ${
                      isSelected
                        ? 'slp-hc-primary border-[#D95D39] bg-[#D95D39] text-white'
                        : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#D95D39]'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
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
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-ui-ink">
            {t.amazonVsLocal.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ui-ink-muted">
            {t.amazonVsLocal.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={() => handleLoadExample()}
            className="slp-hc-primary mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#B84929]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.amazonVsLocal.loadExampleButton}</span>
          </button>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-6">
          {/* Veredicto principal */}
          <div
            className={`slp-card rounded-2xl border bg-ui-card p-5 shadow-sm sm:p-6 ${
              comparison.winner === 'amazon'
                ? 'border-ui-success-border border-l-4 border-l-[#1F8A5B]'
                : comparison.winner === 'local'
                  ? 'border-[#F5C6B3] border-l-4 border-l-[#D95D39]'
                  : 'border-ui-box-border border-l-4 border-l-[#6B4F3A]'
            }`}
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                comparison.winner === 'amazon'
                  ? 'border-ui-success-border bg-ui-success-bg text-ui-success'
                  : 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text'
              }`}
            >
              <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.amazonVsLocal.verdictBadge}</span>
            </span>

            <h3 className="mt-3 text-lg font-extrabold tracking-tight text-ui-ink sm:text-xl">
              {verdictLine}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ui-ink-muted">
              {comparison.winner === 'amazon'
                ? t.amazonVsLocal.verdictAmazonSubtitle(
                    formatCurrency(comparison.totalAmazonCop, 'COP'),
                    formatCurrency(comparison.selectedLocalTotalCop, 'COP'),
                    localPaymentModeLabel,
                  )
                : comparison.winner === 'local'
                  ? comparison.tier === 'over-200'
                    ? t.amazonVsLocal.verdictLocalSubtitleOver200(
                        formatCurrency(comparison.totalAmazonCop, 'COP'),
                        formatCurrency(comparison.totalTaxesCop, 'COP'),
                        formatCurrency(comparison.selectedLocalTotalCop, 'COP'),
                      )
                    : t.amazonVsLocal.verdictLocalSubtitleStandard(
                        formatCurrency(comparison.totalAmazonCop, 'COP'),
                        formatCurrency(comparison.selectedLocalTotalCop, 'COP'),
                      )
                  : t.amazonVsLocal.verdictTieSubtitle}
            </p>

            {comparison.isCloseCall && (
              <p className="mt-2.5 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2 text-xs font-medium text-ui-ink">
                {t.amazonVsLocal.verdictAmazonCloseCallNote}
              </p>
            )}
          </div>

          {/* Tarjetas comparativas lado a lado */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Escenario A: Amazon USA */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#6B4F3A] bg-ui-card p-5 shadow-sm sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-box-border bg-ui-box px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4F3A]">
                    <Plane className="h-3 w-3" aria-hidden="true" />
                    <span>{t.amazonVsLocal.amazonCardBadge}</span>
                  </span>
                  <span className="text-xs font-bold text-ui-ink-muted tabular-nums">
                    TRM {formatCurrency(comparison.trmCop, 'COP')}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.amazonVsLocal.amazonCardTitle}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.amazonVsLocal.amazonProductRow}</span>
                    <span className="font-bold text-ui-ink tabular-nums">
                      {formatUsdValue(
                        comparison.amazonPriceUsd,
                        t.meta.numberLocale,
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.amazonVsLocal.amazonShippingRow}</span>
                    {comparison.freeShippingEligible ? (
                      <span className="rounded-full border border-ui-success-border bg-ui-success-bg px-2 py-0.5 text-[11px] font-bold text-ui-success">
                        {t.amazonVsLocal.amazonFreeShippingTag}
                      </span>
                    ) : (
                      <span className="font-semibold text-ui-ink tabular-nums">
                        +{' '}
                        {formatUsdValue(
                          comparison.appliedShippingUsd,
                          t.meta.numberLocale,
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-3.5 py-2 text-xs sm:text-sm">
                    <span className="font-semibold text-ui-ink">
                      {t.amazonVsLocal.amazonCifRow}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatUsdValue(comparison.cifUsd, t.meta.numberLocale)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.amazonVsLocal.amazonTariffRow}</span>
                    {comparison.taxExempt ? (
                      <span className="font-bold text-ui-success">
                        {t.amazonVsLocal.amazonExemptTag}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        +{' '}
                        {formatUsdValue(
                          comparison.tariffUsd,
                          t.meta.numberLocale,
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 px-1 text-xs text-ui-ink-muted sm:text-sm">
                    <span>{t.amazonVsLocal.amazonVatRow}</span>
                    {comparison.taxExempt ? (
                      <span className="font-bold text-ui-success">
                        {t.amazonVsLocal.amazonExemptTag}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#9C3A1E] tabular-nums">
                        +{' '}
                        {formatUsdValue(comparison.vatUsd, t.meta.numberLocale)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-ui-box-border bg-ui-box p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-ui-ink-muted">
                  <span>{t.amazonVsLocal.amazonTotalUsdRow}</span>
                  <strong className="font-extrabold text-ui-ink tabular-nums">
                    {formatUsdValue(
                      comparison.totalAmazonUsd,
                      t.meta.numberLocale,
                    )}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-ui-box-border pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B4F3A]">
                    {t.amazonVsLocal.amazonTotalCopLabel}
                  </span>
                  <span className="text-xl font-extrabold text-ui-ink tabular-nums">
                    {formatCurrency(comparison.totalAmazonCop, 'COP')}
                  </span>
                </div>
              </div>
            </article>

            {/* Escenario B: Tienda Local Colombia */}
            <article className="slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 border-t-[#D95D39] bg-ui-card p-5 shadow-sm sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                    <Store className="h-3 w-3" aria-hidden="true" />
                    <span>{t.amazonVsLocal.localCardBadge}</span>
                  </span>
                  <span className="text-xs font-bold text-[#9C3A1E]">
                    {localEaInput || '0'}% E.A.
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-ui-ink">
                  {t.amazonVsLocal.localCardTitle}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm">
                  {/* Contado */}
                  <div
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                      localPaymentOption === 'cash'
                        ? 'border-[#6B4F3A] bg-ui-box-alt'
                        : 'border-ui-card-border bg-ui-footer'
                    }`}
                  >
                    <span className="text-xs font-bold text-ui-ink sm:text-sm">
                      {t.amazonVsLocal.localCashRow}
                    </span>
                    <span className="font-extrabold text-ui-ink tabular-nums">
                      {formatCurrency(comparison.localCashCop, 'COP')}
                    </span>
                  </div>

                  {/* 12 cuotas */}
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 ${
                      localPaymentOption === '12'
                        ? 'border-[#6B4F3A] bg-ui-box-alt'
                        : 'border-ui-card-border bg-ui-footer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-ui-ink sm:text-sm">
                        {t.amazonVsLocal.local12MonthsRow}
                      </span>
                      <span className="font-extrabold text-ui-ink tabular-nums">
                        {formatCurrency(
                          comparison.local12Months.totalPaid,
                          'COP',
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-ui-ink-muted tabular-nums">
                      {t.amazonVsLocal.localInstallmentDetail(
                        formatCurrency(
                          comparison.local12Months.monthlyPayment,
                          'COP',
                        ),
                        formatCurrency(
                          comparison.local12Months.totalInterest,
                          'COP',
                        ),
                      )}
                    </p>
                  </div>

                  {/* 24 cuotas */}
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 ${
                      localPaymentOption === '24'
                        ? 'border-[#6B4F3A] bg-ui-box-alt'
                        : 'border-ui-card-border bg-ui-footer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-ui-ink sm:text-sm">
                        {t.amazonVsLocal.local24MonthsRow}
                      </span>
                      <span className="font-extrabold text-ui-ink tabular-nums">
                        {formatCurrency(
                          comparison.local24Months.totalPaid,
                          'COP',
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-ui-ink-muted tabular-nums">
                      {t.amazonVsLocal.localInstallmentDetail(
                        formatCurrency(
                          comparison.local24Months.monthlyPayment,
                          'COP',
                        ),
                        formatCurrency(
                          comparison.local24Months.totalInterest,
                          'COP',
                        ),
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-ui-badge-border bg-ui-badge-bg p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-ui-badge-text">
                    {t.amazonVsLocal.localSelectedTotalLabel}
                  </span>
                  <span className="text-xl font-extrabold text-ui-ink tabular-nums">
                    {formatCurrency(comparison.selectedLocalTotalCop, 'COP')}
                  </span>
                </div>
                {comparison.selectedLocalInterestCop > 0 && (
                  <p className="border-t border-ui-badge-border pt-2 text-xs text-ui-badge-text tabular-nums">
                    {t.amazonVsLocal.localSelectedExtraInterestHint(
                      formatCurrency(
                        comparison.selectedLocalInterestCop,
                        'COP',
                      ),
                    )}
                  </p>
                )}
              </div>
            </article>
          </div>
        </div>
      )}

      {/* Bloque transparente de Búsqueda Directa en Amazon USA (afiliado preparado) */}
      <div className="slp-card rounded-2xl border border-ui-box-border border-t-4 border-t-[#D95D39] bg-ui-box p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.amazonVsLocal.searchBlockBadge}</span>
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-ui-ink">
          {t.amazonVsLocal.searchBlockTitle}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
          {t.amazonVsLocal.searchBlockSubtitle}
        </p>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="amazon-direct-search" className="sr-only">
              {t.amazonVsLocal.searchInputLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B4F3A]"
              aria-hidden="true"
            />
            <input
              id="amazon-direct-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.amazonVsLocal.searchInputPlaceholder}
              className="w-full rounded-xl border border-ui-card-border bg-ui-card py-2.5 pl-10 pr-4 text-sm text-ui-ink shadow-2xs outline-none transition focus:border-[#6B4F3A] focus:ring-2 focus:ring-[#6B4F3A]/20"
            />
          </div>

          <a
            href={amazonSearchHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() =>
              trackEvent('click_amazon_affiliate_search', {
                has_query: searchQuery.trim().length > 0,
                has_tag: AMAZON_US_AFFILIATE_TAG.length > 0,
              })
            }
            className="slp-hc-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#B84929] sm:text-sm"
          >
            <span>
              {searchQuery.trim()
                ? t.amazonVsLocal.searchButtonLabel
                : t.amazonVsLocal.searchGeneralButtonLabel}
            </span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Chips sugeridos */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {t.amazonVsLocal.searchQuickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setSearchQuery(chip)}
              className="rounded-full border border-ui-card-border bg-ui-card px-2.5 py-1 text-[11px] font-semibold text-ui-ink transition hover:border-[#6B4F3A] hover:bg-ui-box-alt"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Aviso legal claro de transparencia de afiliados */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-ui-card-border bg-ui-card p-3.5 text-xs leading-relaxed text-ui-ink-muted">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4F3A]"
            aria-hidden="true"
          />
          <p>
            <strong className="font-bold text-ui-ink">
              {t.amazonVsLocal.affiliateDisclosureTitle}
            </strong>{' '}
            {t.amazonVsLocal.affiliateDisclosureBody}
          </p>
        </div>
      </div>

      {/* Barra Guardar en Mi Plan y Compartir por WhatsApp */}
      {hasResult && (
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
                  aria-label={t.amazonVsLocal.shareWhatsappAria}
                  onClick={() =>
                    trackEvent('share_whatsapp', {
                      tool: 'amazon-vs-local',
                      tier: comparison.tier,
                      winner: comparison.winner,
                    })
                  }
                  className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#166534] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.amazonVsLocal.shareWhatsappButton}</span>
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
                  placeholder={t.myPlan.planNamePlaceholderAmazonVsLocal}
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
      )}

      <p className="text-xs leading-relaxed text-ui-ink-muted">
        {t.amazonVsLocal.transparencyNote}
      </p>
    </section>
  )
}
