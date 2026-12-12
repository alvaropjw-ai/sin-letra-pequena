import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Hand,
  Maximize2,
  Minimize2,
  PanelTop,
  RotateCcw,
  Video,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getLscVideoEntry, getYouTubeEmbedUrl } from '../data/lscVideos'
import type { ActiveView } from '../i18n'

interface LscInterpreterWindowProps {
  isOpen: boolean
  isMinimized: boolean
  activeView: ActiveView
  selectedGlossaryTermId: string | null
  selectedBlogSlug: string | null
  isInlineVisible?: boolean
  onToggleMinimize: () => void
  onClose: () => void
  onClearGlossaryTerm: () => void
  onDockInline?: () => void
}

export function LscInterpreterWindow({
  isOpen,
  isMinimized,
  activeView,
  selectedGlossaryTermId,
  selectedBlogSlug,
  isInlineVisible = false,
  onToggleMinimize,
  onClose,
  onClearGlossaryTerm,
  onDockInline,
}: LscInterpreterWindowProps) {
  const { t } = useLanguage()
  const [isTheaterMode, setIsTheaterMode] = useState(false)

  if (!isOpen || isInlineVisible) return null

  const entry = getLscVideoEntry(
    activeView,
    selectedGlossaryTermId,
    selectedBlogSlug,
  )
  const cleanVideoUrl = entry.videoUrl?.trim() ?? ''
  const youtubeEmbed = cleanVideoUrl
    ? getYouTubeEmbedUrl(cleanVideoUrl)
    : null
  const isGlossaryMode =
    selectedGlossaryTermId !== null && entry.category === 'glossary'
  const isBlogArticleMode =
    selectedBlogSlug !== null && entry.category === 'blog'

  const contextBadge = isGlossaryMode
    ? t.lsc.glossaryBadge
    : isBlogArticleMode
      ? t.lsc.blogBadge
      : t.lsc.sectionBadge

  const emptyVideoNotice = isBlogArticleMode
    ? t.lsc.blogProductionMessage
    : t.lsc.productionMessage

  if (isMinimized) {
    return (
      <aside
        aria-label={t.lsc.regionAriaLabel}
        className="slp-no-print fixed bottom-5 left-4 z-40 max-w-[calc(100vw-6rem)] sm:left-5 print:hidden"
      >
        <div className="slp-card flex items-center gap-2 rounded-2xl border border-ui-card-border bg-ui-card px-3.5 py-2.5 shadow-xl">
          <button
            type="button"
            onClick={onToggleMinimize}
            aria-label={t.lsc.expandAria}
            className="flex min-w-0 items-center gap-2 text-left"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ui-cta text-white"
            >
              <Hand className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-extrabold text-ui-ink">
                {t.lsc.windowTitle}: {entry.title}
              </span>
              <span className="block truncate text-[11px] text-ui-ink-muted">
                {t.lsc.minimizedHint}
              </span>
            </span>
            <ChevronUp
              className="h-4 w-4 shrink-0 text-ui-cta"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.lsc.closeAria}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ui-box-border bg-ui-box text-ui-cta transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </aside>
    )
  }

  return (
    <aside
      aria-label={t.lsc.regionAriaLabel}
      className={`slp-no-print fixed bottom-20 left-1/2 z-40 -translate-x-1/2 sm:bottom-5 sm:left-5 sm:translate-x-0 print:hidden ${
        isTheaterMode
          ? 'w-[94vw] sm:w-[480px] md:w-[520px] sm:max-w-[calc(100vw-2.5rem)]'
          : 'w-[92vw] sm:w-[380px] md:w-[420px]'
      }`}
    >
      <div className="slp-card overflow-hidden rounded-2xl border border-ui-card-border bg-ui-card shadow-2xl">
        {/* Cabecera del intérprete LSC */}
        <div className="flex items-center justify-between gap-2 border-b border-ui-box-border bg-ui-box px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ui-cta text-white shadow-xs"
            >
              <Hand className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold tracking-tight text-ui-ink">
                {t.lsc.windowTitle}
              </p>
              <p className="truncate text-[11px] font-semibold text-ui-cta">
                {contextBadge}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-pressed={isTheaterMode}
              onClick={() => setIsTheaterMode((prev) => !prev)}
              aria-label={
                isTheaterMode
                  ? t.lsc.theaterDisableAria
                  : t.lsc.theaterEnableAria
              }
              title={
                isTheaterMode
                  ? t.lsc.theaterDisableAria
                  : t.lsc.theaterEnableAria
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-card-border bg-ui-card text-ui-cta transition hover:bg-ui-box-alt hover:text-ui-ink"
            >
              {isTheaterMode ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleMinimize}
              aria-label={t.lsc.minimizeAria}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-card-border bg-ui-card text-ui-cta transition hover:bg-ui-box-alt hover:text-ui-ink"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.lsc.closeAria}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-card-border bg-ui-card text-ui-cta transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Contenido activo */}
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold leading-snug text-ui-ink">
              {entry.title}
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[11px] font-semibold text-ui-badge-text tabular-nums">
              <Clock className="h-3 w-3 text-ui-affiliate" aria-hidden="true" />
              <span>{entry.duration}</span>
            </span>
          </div>

          <p className="text-xs leading-relaxed text-ui-ink-muted">
            {entry.description}
          </p>

          {/* Reproductor o estado en producción */}
          {cleanVideoUrl ? (
            youtubeEmbed ? (
              <div className="overflow-hidden rounded-xl border border-ui-card-border bg-ui-header">
                <iframe
                  src={youtubeEmbed}
                  title={entry.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-[16/10] w-full border-0"
                />
              </div>
            ) : (
              <video
                controls
                playsInline
                preload="metadata"
                src={cleanVideoUrl}
                aria-label={entry.title}
                className="aspect-[16/10] w-full rounded-xl border border-ui-card-border bg-ui-header"
              />
            )
          ) : (
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-ui-badge-border bg-ui-badge-bg p-5 text-center">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ui-badge-border bg-ui-card text-ui-badge-text"
              >
                <Video className="h-5 w-5" />
              </div>
              <p className="max-w-xs text-xs font-semibold leading-relaxed text-ui-ink">
                {emptyVideoNotice}
              </p>
            </div>
          )}

          {isGlossaryMode && (
            <button
              type="button"
              onClick={onClearGlossaryTerm}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ui-box-border bg-ui-box px-3 py-2 text-xs font-bold text-ui-cta transition hover:border-ui-cta hover:bg-ui-cta hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lsc.backToSectionButton}</span>
            </button>
          )}

          {isBlogArticleMode && onDockInline && (
            <button
              type="button"
              onClick={onDockInline}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#F5C6B3] bg-[#FCEEE8] px-3 py-2 text-xs font-bold text-[#6B4F3A] transition hover:border-[#6B4F3A] hover:bg-[#6B4F3A] hover:text-[#FAF8F5]"
            >
              <PanelTop className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.lsc.closeInlineAria}</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
