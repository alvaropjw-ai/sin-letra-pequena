import { calculateLoan, type LoanCalculation } from './finance'

export type ImportTaxTier = 'under-35' | 'exempt-35-to-200' | 'over-200'

export type LocalPaymentOption = 'cash' | '12' | '24'

/** TRM referencial editable para Colombia (COP por 1 USD) */
export const DEFAULT_TRM_COP = 4350

/** Umbral mínimo en USD para envío internacional gratis elegible a Colombia en Amazon USA */
export const AMAZON_FREE_SHIPPING_MIN_USD = 35

/** Tope máximo en USD (FOB) de envíos urgentes sin IVA ni Arancel en Colombia */
export const COLOMBIA_TAX_FREE_MAX_USD = 200

/** Envío internacional estimado referencial en USD cuando el carrito es menor a $35 USD */
export const DEFAULT_UNDER_35_SHIPPING_USD = 15

/** Arancel referencial estimado sobre valor CIF cuando supera $200 USD (10%) */
export const COLOMBIA_IMPORT_TARIFF_RATE = 0.1

/** IVA general en Colombia sobre base gravable aduanera CIF + Arancel (19%) */
export const COLOMBIA_IMPORT_VAT_RATE = 0.19

/** Tasa E.A. referencial por defecto para compras a cuotas en Colombia */
export const DEFAULT_LOCAL_CREDIT_EA = 25

export interface AmazonVsLocalInput {
  amazonPriceUsd: number
  trmCop: number
  shippingUsd?: number
  localPriceCop: number
  localPaymentOption: LocalPaymentOption
  localEaPercent: number
}

export interface AmazonVsLocalComparison {
  amazonPriceUsd: number
  trmCop: number
  tier: ImportTaxTier
  appliedShippingUsd: number
  freeShippingEligible: boolean
  taxExempt: boolean
  cifUsd: number
  tariffUsd: number
  vatUsd: number
  totalTaxesUsd: number
  totalAmazonUsd: number
  productCop: number
  shippingCop: number
  tariffCop: number
  vatCop: number
  totalTaxesCop: number
  totalAmazonCop: number
  localCashCop: number
  local12Months: LoanCalculation
  local24Months: LoanCalculation
  selectedLocalOption: LocalPaymentOption
  selectedLocalTotalCop: number
  selectedLocalMonthlyCop: number
  selectedLocalInterestCop: number
  differenceCop: number
  differenceVsCashCop: number
  savingsWithAmazonCop: number
  extraCostWithAmazonCop: number
  savingsPercent: number
  winner: 'amazon' | 'local' | 'tie'
  isCloseCall: boolean
}

function sanitizePositive(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return value
}

/**
 * Clasifica el régimen simplificado de importación por envíos urgentes desde EE. UU. a Colombia:
 * - Menor a $35 USD: suma envío internacional estimado (exento de IVA/arancel por estar bajo $200 USD).
 * - Entre $35 USD y $200 USD: Envío Gratis elegible + 0% IVA y 0% Arancel.
 * - Mayor a $200 USD: calcula impacto referencial de Arancel (10% sobre CIF) e IVA (19% sobre CIF + Arancel).
 */
export function resolveImportTaxTier(amazonPriceUsd: number): ImportTaxTier {
  if (amazonPriceUsd < AMAZON_FREE_SHIPPING_MIN_USD) {
    return 'under-35'
  }
  if (amazonPriceUsd <= COLOMBIA_TAX_FREE_MAX_USD) {
    return 'exempt-35-to-200'
  }
  return 'over-200'
}

/**
 * Calcula el costo real en COP de importar desde Amazon USA frente al precio en tienda local
 * en Colombia (de contado, a 12 cuotas o a 24 cuotas con tasa E.A. editable).
 */
export function calculateAmazonVsLocal(
  input: AmazonVsLocalInput,
): AmazonVsLocalComparison {
  const amazonPriceUsd = sanitizePositive(input.amazonPriceUsd)
  const trmCop = sanitizePositive(input.trmCop)
  const localPriceCop = sanitizePositive(input.localPriceCop)
  const localEaPercent = sanitizePositive(input.localEaPercent)
  const selectedLocalOption = input.localPaymentOption

  const local12Months = calculateLoan(localPriceCop, 12, localEaPercent)
  const local24Months = calculateLoan(localPriceCop, 24, localEaPercent)

  const selectedLocalTotalCop =
    selectedLocalOption === '12'
      ? local12Months.totalPaid
      : selectedLocalOption === '24'
        ? local24Months.totalPaid
        : localPriceCop

  const selectedLocalMonthlyCop =
    selectedLocalOption === '12'
      ? local12Months.monthlyPayment
      : selectedLocalOption === '24'
        ? local24Months.monthlyPayment
        : localPriceCop

  const selectedLocalInterestCop =
    selectedLocalOption === '12'
      ? local12Months.totalInterest
      : selectedLocalOption === '24'
        ? local24Months.totalInterest
        : 0

  if (amazonPriceUsd === 0 || trmCop === 0) {
    return {
      amazonPriceUsd,
      trmCop,
      tier: 'exempt-35-to-200',
      appliedShippingUsd: 0,
      freeShippingEligible: false,
      taxExempt: true,
      cifUsd: 0,
      tariffUsd: 0,
      vatUsd: 0,
      totalTaxesUsd: 0,
      totalAmazonUsd: 0,
      productCop: 0,
      shippingCop: 0,
      tariffCop: 0,
      vatCop: 0,
      totalTaxesCop: 0,
      totalAmazonCop: 0,
      localCashCop: localPriceCop,
      local12Months,
      local24Months,
      selectedLocalOption,
      selectedLocalTotalCop,
      selectedLocalMonthlyCop,
      selectedLocalInterestCop,
      differenceCop: 0,
      differenceVsCashCop: 0,
      savingsWithAmazonCop: 0,
      extraCostWithAmazonCop: 0,
      savingsPercent: 0,
      winner: 'tie',
      isCloseCall: false,
    }
  }

  const tier = resolveImportTaxTier(amazonPriceUsd)
  const customShipping =
    input.shippingUsd !== undefined && Number.isFinite(input.shippingUsd)
      ? Math.max(0, input.shippingUsd)
      : undefined

  let appliedShippingUsd = 0
  if (tier === 'under-35') {
    appliedShippingUsd = customShipping ?? DEFAULT_UNDER_35_SHIPPING_USD
  } else {
    appliedShippingUsd = customShipping ?? 0
  }

  const freeShippingEligible =
    tier !== 'under-35' && appliedShippingUsd === 0
  const taxExempt = tier !== 'over-200'

  const cifUsd = amazonPriceUsd + appliedShippingUsd
  const tariffUsd = taxExempt ? 0 : cifUsd * COLOMBIA_IMPORT_TARIFF_RATE
  const vatUsd = taxExempt
    ? 0
    : (cifUsd + tariffUsd) * COLOMBIA_IMPORT_VAT_RATE
  const totalTaxesUsd = tariffUsd + vatUsd
  const totalAmazonUsd = cifUsd + totalTaxesUsd

  const productCop = amazonPriceUsd * trmCop
  const shippingCop = appliedShippingUsd * trmCop
  const tariffCop = tariffUsd * trmCop
  const vatCop = vatUsd * trmCop
  const totalTaxesCop = totalTaxesUsd * trmCop
  const totalAmazonCop = totalAmazonUsd * trmCop

  const differenceCop =
    selectedLocalTotalCop > 0 ? selectedLocalTotalCop - totalAmazonCop : 0
  const differenceVsCashCop =
    localPriceCop > 0 ? localPriceCop - totalAmazonCop : 0

  const roundedDiff = Math.round(differenceCop)
  let winner: AmazonVsLocalComparison['winner'] = 'tie'
  if (selectedLocalTotalCop > 0) {
    if (roundedDiff > 0) {
      winner = 'amazon'
    } else if (roundedDiff < 0) {
      winner = 'local'
    }
  }

  const savingsWithAmazonCop = Math.max(0, differenceCop)
  const extraCostWithAmazonCop = Math.max(0, -differenceCop)
  const savingsPercent =
    selectedLocalTotalCop > 0
      ? (Math.abs(differenceCop) / selectedLocalTotalCop) * 100
      : 0

  const isCloseCall =
    winner === 'amazon' &&
    (savingsWithAmazonCop < 50_000 || savingsPercent < 5)

  return {
    amazonPriceUsd,
    trmCop,
    tier,
    appliedShippingUsd,
    freeShippingEligible,
    taxExempt,
    cifUsd,
    tariffUsd,
    vatUsd,
    totalTaxesUsd,
    totalAmazonUsd,
    productCop,
    shippingCop,
    tariffCop,
    vatCop,
    totalTaxesCop,
    totalAmazonCop,
    localCashCop: localPriceCop,
    local12Months,
    local24Months,
    selectedLocalOption,
    selectedLocalTotalCop,
    selectedLocalMonthlyCop,
    selectedLocalInterestCop,
    differenceCop,
    differenceVsCashCop,
    savingsWithAmazonCop,
    extraCostWithAmazonCop,
    savingsPercent,
    winner,
    isCloseCall,
  }
}

/**
 * Construye el enlace de búsqueda directa en Amazon USA con soporte opcional
 * para `VITE_AMAZON_US_TAG` (Amazon Associates / OneLink).
 */
export function buildAmazonUsSearchUrl(
  query: string,
  affiliateTag?: string,
): string {
  const trimmedQuery = query.trim()
  const cleanTag = affiliateTag?.trim() ?? ''

  const url = new URL(
    trimmedQuery ? 'https://www.amazon.com/s' : 'https://www.amazon.com/',
  )

  if (trimmedQuery) {
    url.searchParams.set('k', trimmedQuery)
  }
  if (cleanTag) {
    url.searchParams.set('tag', cleanTag)
  }

  return url.toString()
}
