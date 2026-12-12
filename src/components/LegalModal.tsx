import { useEffect, useState, type FormEvent } from 'react'
import {
  Check,
  ExternalLink,
  FileText,
  Mail,
  Scale,
  Send,
  Shield,
  Users,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import type { LegalDocId } from '../i18n'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import {
  type CookiePreference,
  loadCookiePreference,
  saveCookiePreference,
} from '../utils/analytics'

interface LegalModalProps {
  activeDoc: LegalDocId | null
  onSelectDoc: (doc: LegalDocId) => void
  onClose: () => void
}

const DOC_ORDER: LegalDocId[] = ['privacy', 'terms', 'affiliates', 'about']

const DOC_ICONS: Record<LegalDocId, typeof Shield> = {
  privacy: Shield,
  terms: FileText,
  affiliates: Scale,
  about: Users,
}

export function LegalModal({
  activeDoc,
  onSelectDoc,
  onClose,
}: LegalModalProps) {
  const { t } = useLanguage()
  const [cookiePref, setCookiePref] = useState<CookiePreference>(
    loadCookiePreference,
  )
  const [prefSavedNotice, setPrefSavedNotice] = useState(false)

  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [contactSubmitting, setContactSubmitting] = useState(false)
  const [contactStatus, setContactStatus] = useState<'idle' | 'sent' | 'error'>(
    'idle',
  )

  useEffect(() => {
    if (!activeDoc) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeDoc, onClose])

  if (!activeDoc) return null

  const activeContent = t.legal[activeDoc]
  const ActiveIcon = DOC_ICONS[activeDoc]

  function handleSelectCookiePref(nextPref: CookiePreference) {
    setCookiePref(nextPref)
    setPrefSavedNotice(true)
    saveCookiePreference(nextPref)
  }

  async function handleContactSubmit(event: FormEvent) {
    event.preventDefault()
    const cleanName = contactName.trim()
    const cleanEmail = contactEmail.trim()
    const cleanMessage = contactMessage.trim()
    if (!cleanName || !cleanEmail || !cleanMessage) return

    setContactSubmitting(true)
    setContactStatus('idle')

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('suggestions').insert({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
        })
        if (error) {
          setContactStatus('error')
          return
        }
      } else if (typeof window !== 'undefined') {
        try {
          const raw = window.localStorage.getItem('slp-local-suggestions')
          const list = raw ? (JSON.parse(raw) as unknown[]) : []
          window.localStorage.setItem(
            'slp-local-suggestions',
            JSON.stringify([
              {
                name: cleanName,
                email: cleanEmail,
                message: cleanMessage,
                createdAt: new Date().toISOString(),
              },
              ...(Array.isArray(list) ? list : []),
            ]),
          )
        } catch {
          // Ignore storage access errors
        }
      }

      setContactStatus('sent')
      setContactName('')
      setContactEmail('')
      setContactMessage('')
    } catch {
      setContactStatus('error')
    } finally {
      setContactSubmitting(false)
    }
  }

  const fallbackMailtoHref = `mailto:${t.legal.about.contactEmail}?subject=${encodeURIComponent(
    `Contacto Sin Letra Pequeña - ${contactName.trim() || 'Sugerencia'}`,
  )}&body=${encodeURIComponent(
    `Nombre: ${contactName.trim()}\nCorreo: ${contactEmail.trim()}\n\nMensaje:\n${contactMessage.trim()}`,
  )}`

  return (
    <div
      className="slp-no-print fixed inset-0 z-50 flex items-center justify-center bg-ui-header/50 p-4 backdrop-blur-sm print:hidden"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="slp-card flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-ui-card-border bg-ui-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Cabecera fija con pestañas legales */}
        <div className="border-b border-ui-box-border bg-ui-box px-5 pt-4 pb-3 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ui-badge-border bg-ui-badge-bg text-ui-badge-text"
              >
                <ActiveIcon className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2
                  id="legal-modal-title"
                  className="text-lg font-extrabold tracking-tight text-ui-ink sm:text-xl"
                >
                  {activeContent.title}
                </h2>
                <p className="text-[11px] font-medium text-ui-ink-muted">
                  {t.legal.lastUpdatedLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.legal.closeAria}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ui-card-border bg-ui-card text-ui-cta transition hover:bg-ui-box-alt hover:text-ui-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label={t.legal.navAria}
            className="mt-3 flex flex-wrap gap-1.5"
          >
            {DOC_ORDER.map((docId) => {
              const isSelected = activeDoc === docId
              return (
                <button
                  key={docId}
                  type="button"
                  aria-current={isSelected ? 'page' : undefined}
                  onClick={() => {
                    onSelectDoc(docId)
                    setPrefSavedNotice(false)
                    setContactStatus('idle')
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                    isSelected
                      ? 'slp-hc-primary border-ui-cta bg-ui-cta text-white hover:bg-ui-cta-hover'
                      : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-ui-cta/50 hover:bg-ui-box-alt'
                  }`}
                >
                  {t.legal.tabs[docId]}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Contenido desplazable */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <p className="text-sm leading-relaxed text-ui-ink-muted">
            {activeContent.subtitle}
          </p>

          <div className="mt-5 space-y-5">
            {activeContent.sections.map((section) => (
              <div key={section.heading} className="space-y-1.5">
                <h3 className="text-sm font-bold text-ui-ink sm:text-base">
                  {section.heading}
                </h3>
                <p className="text-xs leading-relaxed text-ui-ink sm:text-sm">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          {/* Gestión de preferencias de cookies / AdSense */}
          {activeDoc === 'privacy' && (
            <div className="mt-6 rounded-xl border border-ui-badge-border bg-ui-badge-bg p-4 sm:p-5">
              <h3 className="text-sm font-bold text-ui-ink">
                {t.legal.privacy.preferencesTitle}
              </h3>
              <p className="mt-1 text-xs text-ui-ink-muted">
                {t.legal.privacy.preferencesSubtitle}
              </p>

              <div className="mt-3 space-y-2">
                <button
                  type="button"
                  aria-pressed={cookiePref === 'essential'}
                  onClick={() => handleSelectCookiePref('essential')}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    cookiePref === 'essential'
                      ? 'slp-hc-primary border-ui-cta bg-ui-cta text-white hover:bg-ui-cta-hover'
                      : 'border-ui-badge-border bg-ui-card text-ui-ink hover:border-ui-cta'
                  }`}
                >
                  <span>{t.legal.privacy.preferenceEssentialLabel}</span>
                  {cookiePref === 'essential' && (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  aria-pressed={cookiePref === 'all'}
                  onClick={() => handleSelectCookiePref('all')}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    cookiePref === 'all'
                      ? 'slp-hc-primary border-ui-cta bg-ui-cta text-white hover:bg-ui-cta-hover'
                      : 'border-ui-badge-border bg-ui-card text-ui-ink hover:border-ui-cta'
                  }`}
                >
                  <span>{t.legal.privacy.preferenceAllLabel}</span>
                  {cookiePref === 'all' && (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {prefSavedNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 text-xs font-bold text-ui-badge-text"
                >
                  {t.legal.privacy.preferenceSavedText}
                </p>
              )}

              <div className="mt-3 border-t border-ui-badge-border pt-3">
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-ui-cta underline underline-offset-2 hover:text-ui-cta-hover"
                >
                  <span>{t.legal.privacy.adSettingsLinkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* Canal directo y formulario en Sobre Nosotros y Contacto */}
          {activeDoc === 'about' && (
            <div className="mt-6 rounded-xl border border-ui-box-border bg-ui-box p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ui-box-border pb-3">
                <h3 className="text-sm font-bold text-ui-ink">
                  {t.legal.about.contactTitle}
                </h3>
                <a
                  href={`mailto:${t.legal.about.contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-ui-cta underline underline-offset-2 hover:text-ui-cta-hover"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.legal.about.contactEmail}</span>
                </a>
              </div>

              <form
                onSubmit={(event) => void handleContactSubmit(event)}
                className="mt-4 space-y-3"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="legal-contact-name"
                      className="block text-xs font-semibold text-ui-ink"
                    >
                      {t.legal.about.formNameLabel}
                    </label>
                    <input
                      id="legal-contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.legal.about.formNamePlaceholder}
                      className="mt-1 w-full rounded-xl border border-ui-card-border bg-ui-card px-3 py-2 text-xs text-ui-ink outline-none focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="legal-contact-email"
                      className="block text-xs font-semibold text-ui-ink"
                    >
                      {t.legal.about.formEmailLabel}
                    </label>
                    <input
                      id="legal-contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={t.legal.about.formEmailPlaceholder}
                      className="mt-1 w-full rounded-xl border border-ui-card-border bg-ui-card px-3 py-2 text-xs text-ui-ink outline-none focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="legal-contact-message"
                    className="block text-xs font-semibold text-ui-ink"
                  >
                    {t.legal.about.formMessageLabel}
                  </label>
                  <textarea
                    id="legal-contact-message"
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={t.legal.about.formMessagePlaceholder}
                    className="mt-1 w-full rounded-xl border border-ui-card-border bg-ui-card px-3 py-2 text-xs text-ui-ink outline-none focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-ui-cta-hover disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {contactSubmitting
                      ? t.legal.about.formSubmittingButton
                      : t.legal.about.formSubmitButton}
                  </span>
                </button>

                {contactStatus === 'sent' && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-ui-success-border bg-ui-success-bg px-3 py-2 text-xs font-semibold text-ui-success"
                  >
                    {t.legal.about.formSentSupabaseNotice}
                  </p>
                )}

                {contactStatus === 'error' && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700"
                  >
                    {t.legal.about.formErrorNotice}
                  </p>
                )}

                <p className="text-[11px] text-ui-ink-muted">
                  {t.legal.about.formFallbackEmailPrompt}{' '}
                  <a
                    href={fallbackMailtoHref}
                    className="font-bold text-[#6B4F3A] underline underline-offset-2 hover:text-[#D95D39]"
                  >
                    {t.legal.about.contactEmail}
                  </a>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
