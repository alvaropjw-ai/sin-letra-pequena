import {
  getLocalBankRates,
  type BankRateEntity,
  type RatePeriod,
} from '../data/bankRates'
import type { CurrencyCode, Language } from '../i18n'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

interface SupabaseBankRateRow {
  id: string
  language?: string
  currency?: string
  name: string
  product_type?: string
  rate: number | string
  rate_period?: string
  rate_unit_label?: string
}

const CURRENCY_BY_LANGUAGE: Record<Language, CurrencyCode> = {
  es: 'COP',
  en: 'USD',
  pt: 'BRL',
}

const DEFAULT_PERIOD_BY_LANGUAGE: Record<Language, RatePeriod> = {
  es: 'annual',
  en: 'annual',
  pt: 'monthly',
}

const DEFAULT_UNIT_BY_LANGUAGE: Record<Language, string> = {
  es: '% E.A.',
  en: '% APR',
  pt: '% a.m.',
}

function normalizeRateRow(
  row: SupabaseBankRateRow,
  language: Language,
): BankRateEntity | null {
  const numericRate = Number(row.rate)
  if (!row.id || !row.name || !Number.isFinite(numericRate)) {
    return null
  }

  const period: RatePeriod =
    row.rate_period === 'monthly' || row.rate_period === 'annual'
      ? row.rate_period
      : DEFAULT_PERIOD_BY_LANGUAGE[language]

  const currency: CurrencyCode =
    row.currency === 'COP' || row.currency === 'USD' || row.currency === 'BRL'
      ? row.currency
      : CURRENCY_BY_LANGUAGE[language]

  return {
    id: String(row.id),
    language,
    currency,
    name: String(row.name),
    productType: row.product_type ? String(row.product_type) : '',
    rate: numericRate,
    ratePeriod: period,
    rateUnitLabel: row.rate_unit_label
      ? String(row.rate_unit_label)
      : DEFAULT_UNIT_BY_LANGUAGE[language],
  }
}

/**
 * Obtiene las tasas referenciales para un idioma/país desde Supabase (`bank_rates`)
 * si está configurado; de lo contrario retorna inmediatamente el catálogo local.
 */
export async function fetchBankRates(
  language: Language,
): Promise<{ rates: BankRateEntity[]; source: 'supabase' | 'local' }> {
  const fallback = getLocalBankRates(language)

  if (!isSupabaseConfigured || !supabase) {
    return { rates: fallback, source: 'local' }
  }

  try {
    const { data, error } = await supabase
      .from('bank_rates')
      .select(
        'id, language, currency, name, product_type, rate, rate_period, rate_unit_label',
      )
      .eq('language', language)
      .order('rate', { ascending: false })

    if (error || !Array.isArray(data) || data.length === 0) {
      return { rates: fallback, source: 'local' }
    }

    const mapped = (data as SupabaseBankRateRow[])
      .map((row) => normalizeRateRow(row, language))
      .filter((item): item is BankRateEntity => item !== null)

    if (mapped.length === 0) {
      return { rates: fallback, source: 'local' }
    }

    return { rates: mapped, source: 'supabase' }
  } catch {
    return { rates: fallback, source: 'local' }
  }
}
