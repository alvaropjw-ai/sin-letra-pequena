import { es } from '../i18n/es'

export interface GlossaryTerm {
  id: string
  term: string
  plainTranslation: string
  example: string
}

export const GLOSSARY_TERMS: GlossaryTerm[] = es.glossary.terms.map(
  ({ id, term, plainTranslation, example }) => ({
    id,
    term,
    plainTranslation,
    example,
  }),
)
