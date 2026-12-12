import { createContext, useContext } from 'react'
import type { CurrencyCode, Language, TranslationDictionary } from '../i18n'

export interface LanguageContextValue {
  language: Language
  currency: CurrencyCode
  setLanguage: (lang: Language) => void
  setCurrency: (currency: CurrencyCode) => void
  t: TranslationDictionary
  formatCurrency: (amount: number, currencyOverride?: CurrencyCode) => string
  formatNumber: (value: number) => string
  formatPercent: (decimalRate: number) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
