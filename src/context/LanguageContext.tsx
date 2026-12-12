import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DICTIONARIES, type CurrencyCode, type Language } from '../i18n'
import {
  LanguageContext,
  useLanguage,
  type LanguageContextValue,
} from './languageContextStore'

const STORAGE_KEY = 'slp-language'

const CURRENCY_TO_LANGUAGE: Record<CurrencyCode, Language> = {
  COP: 'es',
  USD: 'en',
  BRL: 'pt',
}

function isValidLanguage(value: string | null): value is Language {
  return value === 'es' || value === 'en' || value === 'pt'
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isValidLanguage(saved)) {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'es'
}

const NUMBER_FORMATTERS: Record<Language, Intl.NumberFormat> = {
  es: new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }),
  pt: new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }),
}

const LANGUAGE_BY_CURRENCY: Record<CurrencyCode, Language> = {
  COP: 'es',
  USD: 'en',
  BRL: 'pt',
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const setCurrency = useCallback(
    (nextCurrency: CurrencyCode) => {
      const targetLang = CURRENCY_TO_LANGUAGE[nextCurrency]
      setLanguage(targetLang)
    },
    [setLanguage],
  )

  const t = DICTIONARIES[language]
  const currency = t.meta.currencyCode

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const formatNumber = useCallback(
    (value: number): string => {
      if (!Number.isFinite(value)) return '0'
      return NUMBER_FORMATTERS[language].format(Math.round(value))
    },
    [language],
  )

  const formatCurrency = useCallback(
    (amount: number, currencyOverride?: CurrencyCode): string => {
      const targetLang = currencyOverride
        ? LANGUAGE_BY_CURRENCY[currencyOverride]
        : language
      const symbol = DICTIONARIES[targetLang].meta.currencySymbol
      const spacing = targetLang === 'en' ? '' : ' '

      if (!Number.isFinite(amount)) {
        return `${symbol}${spacing}0`
      }

      const rounded = Math.round(amount)
      const isNegative = rounded < 0
      const formatted = NUMBER_FORMATTERS[targetLang].format(Math.abs(rounded))

      return isNegative
        ? `-${symbol}${spacing}${formatted}`
        : `${symbol}${spacing}${formatted}`
    },
    [language],
  )

  const formatPercent = useCallback(
    (decimalRate: number): string => {
      const fixed = Number.isFinite(decimalRate)
        ? (decimalRate * 100).toFixed(2)
        : '0.00'
      return DICTIONARIES[language].meta.decimalSeparator === ','
        ? fixed.replace('.', ',')
        : fixed
    },
    [language],
  )

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      currency,
      setLanguage,
      setCurrency,
      t,
      formatCurrency,
      formatNumber,
      formatPercent,
    }),
    [
      language,
      currency,
      setLanguage,
      setCurrency,
      t,
      formatCurrency,
      formatNumber,
      formatPercent,
    ],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export { useLanguage }
