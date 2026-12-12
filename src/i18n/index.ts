import { en } from './en'
import { es } from './es'
import { pt } from './pt'
import type { Language, TranslationDictionary } from './types'

export const DICTIONARIES: Record<Language, TranslationDictionary> = {
  es,
  en,
  pt,
}

export const SUPPORTED_LANGUAGES: { code: Language; label: string }[] = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
]

export type {
  ActiveView,
  BlogCategory,
  BlogRelatedTool,
  CurrencyCode,
  DefaultDebtExample,
  GlossaryCategoryId,
  Language,
  LegalDocId,
  LocalizedGlossaryTerm,
  RatePreset,
  RecommendedBookId,
  RecommendedBookItem,
  TranslationDictionary,
} from './types'
