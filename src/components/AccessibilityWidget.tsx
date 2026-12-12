import { useEffect, useRef, useState } from 'react'
import {
  Accessibility,
  Check,
  Contrast,
  Eye,
  Hand,
  RotateCcw,
  Sun,
  Type,
  Underline,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export type ContrastMode = 'standard' | 'high-contrast' | 'sepia'
export type FontScale = '100' | '115' | '130'

interface AccessibilityPreferences {
  contrast: ContrastMode
  fontScale: FontScale
  highlightLinks: boolean
}

const STORAGE_KEY = 'slp-accessibility-prefs'

const DEFAULT_PREFERENCES: AccessibilityPreferences = {
  contrast: 'standard',
  fontScale: '100',
  highlightLinks: false,
}

function isContrastMode(value: unknown): value is ContrastMode {
  return value === 'standard' || value === 'high-contrast' || value === 'sepia'
}

function isFontScale(value: unknown): value is FontScale {
  return value === '100' || value === '115' || value === '130'
}

function loadPreferences(): AccessibilityPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) {
      return DEFAULT_PREFERENCES
    }
    const candidate = parsed as Partial<AccessibilityPreferences>
    return {
      contrast: isContrastMode(candidate.contrast)
        ? candidate.contrast
        : DEFAULT_PREFERENCES.contrast,
      fontScale: isFontScale(candidate.fontScale)
        ? candidate.fontScale
        : DEFAULT_PREFERENCES.fontScale,
      highlightLinks:
        typeof candidate.highlightLinks === 'boolean'
          ? candidate.highlightLinks
          : DEFAULT_PREFERENCES.highlightLinks,
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

function savePreferences(prefs: AccessibilityPreferences): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

interface AccessibilityWidgetProps {
  isLscActive: boolean
  onToggleLsc: () => void
}

export function AccessibilityWidget({
  isLscActive,
  onToggleLsc,
}: AccessibilityWidgetProps) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(loadPreferences)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.contrast = prefs.contrast
    root.dataset.fontScale = prefs.fontScale
    root.dataset.highlightLinks = String(prefs.highlightLinks)
    savePreferences(prefs)
  }, [prefs])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const contrastOptions: {
    id: ContrastMode
    label: string
    icon: typeof Sun
  }[] = [
    {
      id: 'standard',
      label: t.accessibility.contrastOptions.standard,
      icon: Sun,
    },
    {
      id: 'high-contrast',
      label: t.accessibility.contrastOptions.highContrast,
      icon: Contrast,
    },
    {
      id: 'sepia',
      label: t.accessibility.contrastOptions.sepia,
      icon: Eye,
    },
  ]

  const fontSizes: FontScale[] = ['100', '115', '130']

  function handleReset() {
    setPrefs(DEFAULT_PREFERENCES)
  }

  return (
    <aside
      aria-label={t.accessibility.regionAriaLabel}
      className="slp-no-print fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 print:hidden"
    >
      {isOpen && (
        <div
          id="accessibility-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="accessibility-panel-title"
          className="slp-card slp-a11y-panel w-[calc(100vw-2.5rem)] max-w-sm max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border border-ui-card-border bg-ui-card p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 border-b border-ui-card-border pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ui-badge-border bg-ui-badge-bg text-ui-badge-text">
                <Accessibility className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="accessibility-panel-title"
                  className="text-base font-bold text-ui-ink"
                >
                  {t.accessibility.panelTitle}
                </h2>
                <p className="text-xs text-ui-ink-muted">
                  {t.accessibility.panelSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                triggerRef.current?.focus()
              }}
              aria-label={t.accessibility.closeAriaLabel}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ui-box-border bg-ui-box text-ui-cta transition-colors hover:bg-ui-box-alt hover:text-ui-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-5">
            {/* Modo de contraste */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-ui-ink">
                {t.accessibility.contrastLabel}
              </span>
              <div
                role="group"
                aria-label={t.accessibility.contrastLabel}
                className="mt-2 grid gap-2"
              >
                {contrastOptions.map((option) => {
                  const Icon = option.icon
                  const isActive = prefs.contrast === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setPrefs((prev) => ({ ...prev, contrast: option.id }))
                      }
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                        isActive
                          ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                          : 'border-ui-box-border bg-ui-box text-ui-ink hover:border-ui-cta/50 hover:bg-ui-box-alt'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{option.label}</span>
                      </span>
                      {isActive && (
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Tamaño de letra */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ui-ink">
                <Type className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                {t.accessibility.fontSizeLabel}
              </span>
              <div
                role="group"
                aria-label={t.accessibility.fontSizeLabel}
                className="mt-2 grid grid-cols-3 gap-2"
              >
                {fontSizes.map((scale) => {
                  const isActive = prefs.fontScale === scale
                  return (
                    <button
                      key={scale}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setPrefs((prev) => ({ ...prev, fontScale: scale }))
                      }
                      className={`rounded-xl border px-2 py-2.5 text-center text-xs font-bold tabular-nums transition-all ${
                        isActive
                          ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                          : 'border-ui-box-border bg-ui-box text-ui-ink hover:border-ui-cta/50 hover:bg-ui-box-alt'
                      }`}
                    >
                      {t.accessibility.fontSizeOptions[scale]}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Resaltar enlaces y botones */}
            <div>
              <button
                type="button"
                aria-pressed={prefs.highlightLinks}
                onClick={() =>
                  setPrefs((prev) => ({
                    ...prev,
                    highlightLinks: !prev.highlightLinks,
                  }))
                }
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  prefs.highlightLinks
                    ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                    : 'border-ui-box-border bg-ui-box text-ui-ink hover:border-ui-cta/50 hover:bg-ui-box-alt'
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <Underline
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs font-bold">
                      {t.accessibility.highlightLinksLabel}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        prefs.highlightLinks ? 'text-ui-box' : 'text-ui-ink-muted'
                      }`}
                    >
                      {t.accessibility.highlightLinksDesc}
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold ${
                    prefs.highlightLinks
                      ? 'border-white bg-white text-ui-cta'
                      : 'border-ui-card-border bg-ui-card text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            {/* Intérprete LSC (Lengua de Señas Colombiana) */}
            <div>
              <button
                type="button"
                aria-pressed={isLscActive}
                onClick={onToggleLsc}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  isLscActive
                    ? 'border-ui-cta bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                    : 'border-ui-box-border bg-ui-box text-ui-ink hover:border-ui-cta/50 hover:bg-ui-box-alt'
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <Hand
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-xs font-bold">
                      {t.accessibility.lscToggleLabel}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        isLscActive ? 'text-ui-box' : 'text-ui-ink-muted'
                      }`}
                    >
                      {t.accessibility.lscToggleDesc}
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold ${
                    isLscActive
                      ? 'border-white bg-white text-ui-cta'
                      : 'border-ui-card-border bg-ui-card text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            {/* Botón Restablecer ajustes */}
            <div className="border-t border-ui-card-border pt-3.5">
              <button
                type="button"
                onClick={handleReset}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-ui-box-border bg-ui-box px-4 py-2.5 text-xs font-bold text-ui-cta transition-colors hover:border-ui-cta hover:bg-ui-box-alt"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.accessibility.resetButton}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={t.accessibility.buttonAriaLabel}
        aria-expanded={isOpen}
        aria-controls="accessibility-panel"
        title={t.accessibility.buttonTooltip}
        className="slp-hc-primary flex h-13 w-13 items-center justify-center rounded-full border-2 border-white bg-ui-cta text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-ui-cta-hover"
      >
        <Accessibility className="h-6 w-6" aria-hidden="true" />
      </button>
    </aside>
  )
}
