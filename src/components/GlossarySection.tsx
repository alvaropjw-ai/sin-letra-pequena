import { useState } from 'react'
import { BookOpen, ChevronDown, Hand } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import type { GlossaryCategoryId } from '../i18n'

interface GlossarySectionProps {
  onSelectLscTerm?: (termId: string) => void
}

const CATEGORY_BADGE_CLASSES: Record<GlossaryCategoryId, string> = {
  'annual-rate': 'border-ui-box-border bg-ui-box text-ui-cta',
  'monthly-rate': 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text',
  'compound-interest': 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text',
  'rate-cap': 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text',
  'principal-prepayment': 'border-ui-success-border bg-ui-success-bg text-ui-success',
  'fixed-amortization': 'border-ui-box-border bg-ui-box text-ui-cta',
  'card-fees': 'border-ui-badge-border bg-ui-badge-bg text-ui-badge-text',
  'credit-insurance': 'border-ui-box-border bg-ui-box text-ui-cta',
  'grace-period': 'border-ui-success-border bg-ui-success-bg text-ui-success',
  'debt-consolidation': 'border-ui-success-border bg-ui-success-bg text-ui-success',
  'credit-score': 'border-ui-box-border bg-ui-box text-ui-cta',
}

const GLOSSARY_HEADER_IMAGE_URL =
  'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&h=640&q=80'

export function GlossarySection({ onSelectLscTerm }: GlossarySectionProps) {
  const { t } = useLanguage()
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const firstTerm = t.glossary.terms[0]
    return firstTerm ? { [firstTerm.id]: true } : {}
  })

  function toggleTerm(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <section aria-labelledby="glossary-title" className="space-y-6">
      <div className="slp-card overflow-hidden rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-7">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="space-y-3 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
              <BookOpen className="h-3.5 w-3.5 text-ui-badge-text" aria-hidden="true" />
              <span>{t.glossary.badge}</span>
            </div>
            <h2
              id="glossary-title"
              className="text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
            >
              {t.glossary.title}
            </h2>
            <p className="text-sm leading-relaxed text-ui-ink-muted sm:text-base">
              {t.glossary.subtitle}
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ui-card-border bg-ui-card shadow-xs">
              <img
                src={GLOSSARY_HEADER_IMAGE_URL}
                alt={t.glossary.heroImageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        {t.glossary.terms.map((item) => {
          const isOpen = Boolean(openIds[item.id])
          const panelId = `glossary-panel-${item.id}`
          const badgeClass =
            CATEGORY_BADGE_CLASSES[item.category] ??
            'border-ui-box-border bg-ui-box text-ui-cta'

          return (
            <article
              key={item.id}
              className="slp-card overflow-hidden rounded-2xl border border-ui-card-border border-l-4 border-l-ui-accent-warm bg-ui-card shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 sm:flex-nowrap sm:px-6 sm:py-5">
                <h3 className="m-0 min-w-0 flex-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleTerm(item.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg text-left transition-colors duration-200 hover:text-ui-cta"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <span className="text-base font-bold text-ui-ink sm:text-lg">
                        {item.term}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                      >
                        {item.categoryLabel}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-ui-cta transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-ui-ink' : ''
                      }`}
                    />
                  </button>
                </h3>

                {onSelectLscTerm && (
                  <button
                    type="button"
                    onClick={() => onSelectLscTerm(item.id)}
                    aria-label={t.glossary.viewInLscAria(item.term)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-ui-box-border bg-ui-box px-3 py-1.5 text-xs font-bold text-ui-cta transition hover:border-ui-cta hover:bg-ui-cta hover:text-white"
                  >
                    <Hand className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.glossary.viewInLscButton}</span>
                  </button>
                )}
              </div>

              <div
                id={panelId}
                className={`grid transition-all duration-300 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-ui-card-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-ui-ink sm:text-base">
                      {item.plainTranslation}
                    </p>

                    <div className="mt-4 rounded-xl border border-ui-box-border bg-ui-box p-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-ui-accent-warm">
                        {t.glossary.exampleLabel}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-ui-ink-muted">
                        {item.example}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
