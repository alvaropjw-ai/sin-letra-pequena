import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpenText,
  Briefcase,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Hand,
  MessageCircle,
  Pause,
  PictureInPicture2,
  PieChart,
  PiggyBank,
  Play,
  Scale,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  Square,
  Video,
  Volume2,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import {
  getLocalizedBlogPosts,
  type LocalizedBlogPost,
  type RelatedTool,
} from '../data/blogPosts'
import { getLscVideoEntry, getYouTubeEmbedUrl } from '../data/lscVideos'
import { useSpeechReader } from '../hooks/useSpeechReader'
import type { BlogCategory } from '../i18n'
import { trackEvent } from '../utils/analytics'
import { CANONICAL_ORIGIN } from '../utils/routing'

interface BlogSectionProps {
  selectedPostSlug: string | null
  onSelectPostSlug: (slug: string | null) => void
  onSelectTool: (tool: RelatedTool) => void
  isLscOpen?: boolean
  isLscInlineActive?: boolean
  onToggleLsc?: () => void
  onDetachLscFloating?: () => void
}

type CategoryFilter = 'all' | BlogCategory

interface CategoryStyle {
  badge: string
  filterIdle: string
  filterActive: string
  cardTopBorder: string
}

const ACTIVE_FILTER_STYLE =
  'border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] shadow-sm hover:border-[#543D2C] hover:bg-[#543D2C]'
const OAT_IDLE_STYLE =
  'border-[#CFC7B6] bg-[#EFECE6] text-[#4A3B32] hover:bg-[#E2DBD0]'
const TERRACOTTA_IDLE_STYLE =
  'border-[#F5C6B3] bg-[#FCEEE8] text-[#9C3A1E] hover:bg-[#F8DFD4]'

const ALL_FILTER_STYLE = {
  idle: OAT_IDLE_STYLE,
  active: ACTIVE_FILTER_STYLE,
}

const CATEGORY_STYLES: Record<BlogCategory, CategoryStyle> = {
  cards: {
    badge: 'border-[#F5C6B3] bg-[#FCEEE8] text-[#9C3A1E]',
    filterIdle: TERRACOTTA_IDLE_STYLE,
    filterActive: ACTIVE_FILTER_STYLE,
    cardTopBorder: 'border-t-ui-accent-warm',
  },
  rates: {
    badge: 'border-[#CFC7B6] bg-[#EFECE6] text-[#4A3B32]',
    filterIdle: OAT_IDLE_STYLE,
    filterActive: ACTIVE_FILTER_STYLE,
    cardTopBorder: 'border-t-ui-affiliate',
  },
  debt: {
    badge: 'border-[#F5C6B3] bg-[#FCEEE8] text-[#9C3A1E]',
    filterIdle: TERRACOTTA_IDLE_STYLE,
    filterActive: ACTIVE_FILTER_STYLE,
    cardTopBorder: 'border-t-ui-accent-warm',
  },
  shopping: {
    badge: 'border-[#CFC7B6] bg-[#EFECE6] text-[#4A3B32]',
    filterIdle: OAT_IDLE_STYLE,
    filterActive: ACTIVE_FILTER_STYLE,
    cardTopBorder: 'border-t-ui-affiliate',
  },
  psychology: {
    badge: 'border-[#F5C6B3] bg-[#FCEEE8] text-[#9C3A1E]',
    filterIdle: TERRACOTTA_IDLE_STYLE,
    filterActive: ACTIVE_FILTER_STYLE,
    cardTopBorder: 'border-t-ui-accent-warm',
  },
}

const TOOL_ICONS: Record<RelatedTool, typeof Calculator> = {
  calculator: Calculator,
  'debt-payoff': Sparkles,
  'ops-vs-payroll': Briefcase,
  'expense-radiography': PieChart,
  'save-vs-debt': Scale,
  'self-benefits': PiggyBank,
  'amazon-vs-local': ShoppingBag,
}

const CATEGORIES: BlogCategory[] = [
  'cards',
  'rates',
  'debt',
  'shopping',
  'psychology',
]

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function formatPublishedDate(isoDate: string, numberLocale: string): string {
  const parsed = new Date(`${isoDate}T12:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat(numberLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed)
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback to execCommand below
    }
  }

  if (typeof document === 'undefined') return false
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

interface BlogShareBarProps {
  whatsappUrl: string
  isCopied: boolean
  onShareWhatsapp: () => void
  onCopyLink: () => void
  labels: {
    regionAriaLabel: string
    label: string
    whatsappButton: string
    whatsappAria: string
    copyLinkButton: string
    copyLinkCopied: string
    copyLinkAria: string
  }
  className?: string
}

/**
 * Editorial share bar with WhatsApp direct share and clipboard copy feedback.
 */
function BlogShareBar({
  whatsappUrl,
  isCopied,
  onShareWhatsapp,
  onCopyLink,
  labels,
  className = '',
}: BlogShareBarProps) {
  return (
    <div
      role="region"
      aria-label={labels.regionAriaLabel}
      className={`slp-card flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box-alt px-4 py-3 shadow-2xs ${className}`}
    >
      <div className="flex items-center gap-2 text-xs font-bold text-ui-ink sm:text-sm">
        <Share2 className="h-4 w-4 shrink-0 text-ui-affiliate" aria-hidden="true" />
        <span>{labels.label}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels.whatsappAria}
          onClick={onShareWhatsapp}
          className="slp-hc-primary inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#166534] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{labels.whatsappButton}</span>
        </a>

        <button
          type="button"
          onClick={onCopyLink}
          aria-label={labels.copyLinkAria}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-2xs transition-colors sm:text-sm ${
            isCopied
              ? 'border-ui-success-border bg-ui-success-bg text-ui-success'
              : 'border-ui-card-border bg-ui-card text-ui-ink hover:border-[#6B4F3A] hover:bg-ui-box'
          }`}
        >
          {isCopied ? (
            <Check className="h-4 w-4 shrink-0 text-ui-success" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 shrink-0 text-ui-cta" aria-hidden="true" />
          )}
          <span aria-live="polite">
            {isCopied ? labels.copyLinkCopied : labels.copyLinkButton}
          </span>
        </button>
      </div>
    </div>
  )
}

export function BlogSection({
  selectedPostSlug,
  onSelectPostSlug,
  onSelectTool,
  isLscOpen = false,
  isLscInlineActive = false,
  onToggleLsc,
  onDetachLscFloating,
}: BlogSectionProps) {
  const { language, t } = useLanguage()
  const { isSupported, status, speakSections, pause, resume, stop } =
    useSpeechReader(language)
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)
  const copyTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const posts = useMemo(() => getLocalizedBlogPosts(language), [language])

  const filteredPosts = useMemo(() => {
    const normalizedQuery = normalizeSearchText(searchQuery)

    return posts.filter((post) => {
      if (selectedCategory !== 'all' && post.category !== selectedCategory) {
        return false
      }

      if (!normalizedQuery) return true

      const searchableText = normalizeSearchText(
        [
          post.title,
          post.summary,
          t.blog.categories[post.category],
          ...post.keyTakeaways,
          ...post.sections.flatMap((section) => [
            section.heading,
            ...section.paragraphs,
          ]),
        ].join(' '),
      )

      return searchableText.includes(normalizedQuery)
    })
  }, [posts, selectedCategory, searchQuery, t.blog.categories])

  const activePost: LocalizedBlogPost | undefined = useMemo(
    () =>
      selectedPostSlug
        ? posts.find((post) => post.slug === selectedPostSlug)
        : undefined,
    [posts, selectedPostSlug],
  )

  useEffect(() => {
    if (!activePost) return
    trackEvent('read_blog_post', {
      slug: activePost.slug,
      category: activePost.category,
    })
  }, [activePost])

  function handleOpenPost(postSlug: string) {
    stop()
    onSelectPostSlug(postSlug)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleBackToGrid() {
    stop()
    onSelectPostSlug(null)
  }

  function handleSelectRelatedTool(tool: RelatedTool) {
    stop()
    onSelectTool(tool)
  }

  function handleListenGuide(post: LocalizedBlogPost) {
    const chunks = [
      post.title,
      post.summary,
      t.blog.speechReader.summaryPrefix,
      ...post.keyTakeaways,
      ...post.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
      ]),
    ]
    speakSections(chunks)
  }

  if (activePost) {
    const primaryTool = activePost.relatedTool
    const PrimaryToolIcon = TOOL_ICONS[primaryTool]
    const primaryToolCta = t.blog.toolCtas[primaryTool]
    const isCalculatorTool = primaryTool === 'calculator'
    const isDebtPayoffTool = primaryTool === 'debt-payoff'
    const isSpecializedTool = !isCalculatorTool && !isDebtPayoffTool
    const categoryBadgeClass = CATEGORY_STYLES[activePost.category].badge
    const articleBooks = activePost.recommendedBookIds.map(
      (bookId) => t.blog.recommendedResources.catalog[bookId],
    )
    const featuredBook = articleBooks[0]
    const midSectionIndex = Math.max(
      0,
      Math.ceil(activePost.sections.length / 2) - 1,
    )
    const lscEntry = getLscVideoEntry('blog', null, activePost.slug)
    const cleanLscVideoUrl = lscEntry.videoUrl?.trim() ?? ''
    const lscYoutubeEmbed = cleanLscVideoUrl
      ? getYouTubeEmbedUrl(cleanLscVideoUrl)
      : null
    const articleUrl = `${CANONICAL_ORIGIN}/blog/${activePost.slug}`
    const whatsappShareText = t.blog.share.whatsappMessage(
      activePost.title,
      activePost.summary,
      articleUrl,
    )
    const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`
    const isLinkCopied = copiedSlug === activePost.slug

    const handleShareWhatsapp = () => {
      trackEvent('share_whatsapp', {
        tool: 'blog',
        slug: activePost.slug,
        category: activePost.category,
      })
    }

    const handleCopyArticleLink = async () => {
      const copied = await copyTextToClipboard(articleUrl)
      if (!copied) return

      setCopiedSlug(activePost.slug)
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === activePost.slug ? null : prev))
        copyTimeoutRef.current = null
      }, 2500)
    }

    return (
      <section aria-labelledby="blog-article-title" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBackToGrid}
            className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-sm font-bold text-ui-cta shadow-sm transition-all hover:border-ui-cta hover:bg-ui-cta hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.blog.backToGuides}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectRelatedTool(primaryTool)}
            className="slp-hc-primary inline-flex items-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-ui-cta-hover sm:text-sm"
          >
            <PrimaryToolIcon className="h-4 w-4" aria-hidden="true" />
            <span>{primaryToolCta.button}</span>
          </button>
        </div>

        <article className="slp-card rounded-2xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card p-6 shadow-sm sm:p-10">
          <div className="mx-auto max-w-3xl">
            {/* Meta editorial */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 ${categoryBadgeClass}`}
              >
                {t.blog.categories[activePost.category]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-ui-ink-muted">
                <Clock className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                {activePost.readTimeMinutes} {t.blog.minReadSuffix}
              </span>
              <span className="inline-flex items-center gap-1.5 text-ui-ink-muted">
                <Calendar className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                {formatPublishedDate(
                  activePost.publishedDate,
                  t.meta.numberLocale,
                )}
              </span>
            </div>

            {/* Barra de compartir superior */}
            <BlogShareBar
              whatsappUrl={whatsappShareUrl}
              isCopied={isLinkCopied}
              onShareWhatsapp={handleShareWhatsapp}
              onCopyLink={() => {
                void handleCopyArticleLink()
              }}
              labels={t.blog.share}
              className="mt-4"
            />

            <h2
              id="blog-article-title"
              className="mt-5 text-2xl font-extrabold tracking-tight text-ui-ink sm:text-3xl"
            >
              {activePost.title}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-ui-ink-muted sm:text-lg">
              {activePost.summary}
            </p>

            {/* Portada editorial del artículo */}
            <figure className="mt-6 overflow-hidden rounded-xl border border-ui-card-border bg-ui-bg shadow-xs">
              <img
                src={activePost.coverImage.url}
                alt={activePost.coverImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
            </figure>

            {/* Controles del lector de voz integrado + Acceso LSC */}
            <div
              role="region"
              aria-label={t.blog.speechReader.regionAriaLabel}
              className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ui-box-border bg-ui-box px-4 py-3 shadow-2xs"
            >
              {isSupported ? (
                <div className="flex flex-wrap items-center gap-2">
                  {status === 'idle' ? (
                    <button
                      type="button"
                      onClick={() => handleListenGuide(activePost)}
                      className="slp-hc-primary inline-flex items-center gap-2 rounded-lg bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-cta-hover sm:text-sm"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      <span>{t.blog.speechReader.listenButton}</span>
                    </button>
                  ) : (
                    <>
                      {status === 'speaking' ? (
                        <button
                          type="button"
                          onClick={pause}
                          className="slp-hc-primary inline-flex items-center gap-1.5 rounded-lg bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-cta-hover sm:text-sm"
                        >
                          <Pause className="h-4 w-4" aria-hidden="true" />
                          <span>{t.blog.speechReader.pauseButton}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={resume}
                          className="slp-hc-primary inline-flex items-center gap-1.5 rounded-lg bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-cta-hover sm:text-sm"
                        >
                          <Play className="h-4 w-4" aria-hidden="true" />
                          <span>{t.blog.speechReader.resumeButton}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={stop}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ui-card-border bg-ui-card px-3.5 py-2 text-xs font-bold text-ui-ink transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 sm:text-sm"
                      >
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.blog.speechReader.stopButton}</span>
                      </button>
                    </>
                  )}

                  {status !== 'idle' && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ui-cta"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                      <span>
                        {status === 'speaking'
                          ? t.blog.speechReader.speakingStatus
                          : t.blog.speechReader.pausedStatus}
                      </span>
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs font-medium text-ui-ink-muted">
                  {t.blog.speechReader.unsupportedMessage}
                </p>
              )}

              {onToggleLsc && (
                <button
                  type="button"
                  onClick={onToggleLsc}
                  aria-pressed={isLscOpen}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold shadow-xs transition-colors sm:text-sm ${
                    isLscOpen
                      ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] hover:bg-[#543D2C]'
                      : 'border-[#F5C6B3] bg-[#FCEEE8] text-[#6B4F3A] hover:border-[#6B4F3A] hover:bg-[#F8DFD4]'
                  }`}
                >
                  <Hand className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isLscOpen ? t.lsc.activeButton : t.lsc.openButton}
                  </span>
                </button>
              )}
            </div>

            {/* Recuadro integrado del Intérprete LSC para este artículo (no tapa el texto) */}
            {isLscInlineActive && (
              <aside
                aria-label={t.lsc.inlineRegionAriaLabel}
                className="slp-card mt-4 overflow-hidden rounded-2xl border border-[#F5C6B3] bg-ui-card shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5C6B3] bg-[#FCEEE8] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#6B4F3A] text-[#FAF8F5] shadow-xs"
                    >
                      <Hand className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold tracking-tight text-ui-ink">
                        {t.lsc.windowTitle} · {t.lsc.blogBadge}
                      </p>
                      <p className="truncate text-[11px] font-semibold text-[#6B4F3A]">
                        {lscEntry.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C6B3] bg-ui-card px-2.5 py-1 text-[11px] font-semibold text-[#9C3A1E] tabular-nums">
                      <Clock className="h-3 w-3 text-[#D95D39]" aria-hidden="true" />
                      <span>{lscEntry.duration}</span>
                    </span>

                    {onDetachLscFloating && (
                      <button
                        type="button"
                        onClick={onDetachLscFloating}
                        title={t.lsc.dockFloatingButton}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#F5C6B3] bg-ui-card px-2.5 py-1 text-[11px] font-bold text-[#6B4F3A] transition hover:border-[#6B4F3A] hover:bg-[#6B4F3A] hover:text-[#FAF8F5]"
                      >
                        <PictureInPicture2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">
                          {t.lsc.dockFloatingButton}
                        </span>
                      </button>
                    )}

                    {onToggleLsc && (
                      <button
                        type="button"
                        onClick={onToggleLsc}
                        aria-label={t.lsc.closeInlineAria}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#F5C6B3] bg-ui-card text-[#6B4F3A] transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
                  <div className="sm:col-span-7">
                    {cleanLscVideoUrl ? (
                      lscYoutubeEmbed ? (
                        <div className="overflow-hidden rounded-xl border border-ui-card-border bg-ui-header">
                          <iframe
                            src={lscYoutubeEmbed}
                            title={lscEntry.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="aspect-video w-full border-0"
                          />
                        </div>
                      ) : (
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          src={cleanLscVideoUrl}
                          aria-label={lscEntry.title}
                          className="aspect-video w-full rounded-xl border border-ui-card-border bg-ui-header"
                        />
                      )
                    ) : (
                      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#F5C6B3] bg-[#FCEEE8] p-4 text-center">
                        <div
                          aria-hidden="true"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5C6B3] bg-ui-card text-[#6B4F3A]"
                        >
                          <Video className="h-5 w-5" />
                        </div>
                        <p className="max-w-xs text-xs font-semibold leading-relaxed text-ui-ink">
                          {t.lsc.blogProductionMessage}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 sm:col-span-5">
                    <h3 className="text-sm font-bold leading-snug text-ui-ink">
                      {lscEntry.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ui-ink-muted">
                      {lscEntry.description}
                    </p>
                  </div>
                </div>
              </aside>
            )}

            {/* Caja destacada: En 30 segundos (Sin letra pequeña) */}
            <div className="mt-6 rounded-2xl border border-ui-box-border bg-ui-box p-5 shadow-sm sm:p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ui-badge-text">
                <Sparkles className="h-4 w-4 shrink-0 text-ui-badge-text" aria-hidden="true" />
                <span>{t.blog.summaryBoxTitle}</span>
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {activePost.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-ui-ink sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ui-cta" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recuadro destacado intermedio hacia simuladores */}
            <aside
              aria-label={t.blog.ctaBlockTitle}
              className="mt-5 rounded-xl border border-ui-box-border bg-ui-box-alt p-4 shadow-2xs sm:p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-ui-accent-warm">
                {t.blog.ctaBlockTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                {t.blog.ctaMidPrompt}
              </p>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                {isSpecializedTool && (
                  <button
                    type="button"
                    onClick={() => handleSelectRelatedTool(primaryTool)}
                    className="slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B84929] sm:w-auto sm:text-sm"
                  >
                    <PrimaryToolIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{primaryToolCta.button}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleSelectRelatedTool('calculator')}
                  className={
                    isCalculatorTool
                      ? 'slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-cta-hover sm:w-auto sm:text-sm'
                      : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-cta transition-colors hover:border-ui-cta hover:bg-ui-box sm:w-auto sm:text-sm'
                  }
                >
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.blog.ctaSimCalculatorButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectRelatedTool('debt-payoff')}
                  className={
                    isDebtPayoffTool
                      ? 'slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-cta px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-cta-hover sm:w-auto sm:text-sm'
                      : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2.5 text-xs font-bold text-ui-cta transition-colors hover:border-ui-cta hover:bg-ui-box sm:w-auto sm:text-sm'
                  }
                >
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.blog.ctaSimDebtButton}</span>
                </button>
              </div>
            </aside>

            {/* Secciones del artículo */}
            <div className="mt-8 space-y-7">
              {activePost.sections.map((section, sectionIndex) => (
                <div key={section.heading} className="space-y-7">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold tracking-tight text-ui-ink sm:text-xl">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-relaxed text-ui-ink sm:text-base sm:leading-7"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {sectionIndex === midSectionIndex && featuredBook && (
                    <aside
                      aria-label={t.blog.recommendedResources.midArticleBadge}
                      className="slp-card overflow-hidden rounded-2xl border border-ui-card-border border-t-4 border-t-ui-affiliate bg-ui-card shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ui-box-border bg-ui-box px-5 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                          <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.blog.recommendedResources.midArticleBadge}</span>
                        </span>
                        <span className="text-xs font-bold text-ui-ink-muted">
                          {featuredBook.author}
                        </span>
                      </div>

                      <div className="p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
                        <div className="space-y-2">
                          <h4 className="text-base font-extrabold text-ui-ink sm:text-lg">
                            {featuredBook.title}
                          </h4>
                          <p className="text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                            {featuredBook.description}
                          </p>
                          <p className="text-xs leading-relaxed text-ui-ink">
                            <strong className="font-bold text-ui-badge-text">
                              {t.blog.recommendedResources.midArticleBestForLabel}
                            </strong>{' '}
                            {featuredBook.bestFor}
                          </p>
                        </div>

                        <div className="mt-4 shrink-0 sm:mt-0">
                          <a
                            href={featuredBook.url}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-affiliate px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-affiliate-hover sm:w-auto sm:text-sm"
                          >
                            <span>{t.blog.recommendedResources.midArticleCtaLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </aside>
                  )}
                </div>
              ))}
            </div>

            {/* CTA contextual hacia los simuladores */}
            <div className="slp-dark-card mt-10 rounded-2xl border border-ui-box-border bg-ui-box p-6 text-ui-ink shadow-sm sm:p-8">
              <div className="space-y-2">
                <p className="inline-flex rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-ui-badge-text">
                  {t.blog.ctaBlockTitle}
                </p>
                <h3 className="text-lg font-bold text-ui-ink sm:text-xl">
                  {primaryToolCta.title}
                </h3>
                <p className="text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                  {primaryToolCta.subtitle}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {isSpecializedTool && (
                  <button
                    type="button"
                    onClick={() => handleSelectRelatedTool(primaryTool)}
                    className="slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-5 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-[#B84929] sm:w-auto"
                  >
                    <PrimaryToolIcon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    <span>{primaryToolCta.button}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleSelectRelatedTool('calculator')}
                  className={
                    isCalculatorTool
                      ? 'slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-cta px-5 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-ui-cta-hover sm:w-auto'
                      : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-5 py-3.5 text-sm font-bold text-ui-cta transition-all hover:border-ui-cta hover:bg-ui-box-alt sm:w-auto'
                  }
                >
                  <Calculator className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>{t.blog.ctaSimCalculatorButton}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectRelatedTool('debt-payoff')}
                  className={
                    isDebtPayoffTool
                      ? 'slp-hc-primary inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ui-cta px-5 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-ui-cta-hover sm:w-auto'
                      : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-5 py-3.5 text-sm font-bold text-ui-cta transition-all hover:border-ui-cta hover:bg-ui-box-alt sm:w-auto'
                  }
                >
                  <Sparkles className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>{t.blog.ctaSimDebtButton}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Módulo editorial de recursos recomendados (preparado para afiliados) */}
            <aside
              aria-labelledby="blog-recommended-resources-title"
              className="mt-8 rounded-2xl border border-ui-box-border bg-ui-box-alt p-5 shadow-sm sm:p-6"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                  <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.blog.recommendedResources.badge}</span>
                </div>
                <h3
                  id="blog-recommended-resources-title"
                  className="text-base font-bold text-ui-ink sm:text-lg"
                >
                  {t.blog.recommendedResources.title}
                </h3>
                <p className="text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                  {t.blog.recommendedResources.subtitle}
                </p>
              </div>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {articleBooks.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card shadow-sm transition-colors hover:border-ui-box-border"
                  >
                    <div className="border-b border-ui-card-border bg-ui-footer px-4 py-3">
                      <p className="text-sm font-bold text-ui-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-ui-cta">
                        {item.author}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div className="space-y-2">
                        <p className="text-xs leading-relaxed text-ui-ink-muted">
                          {item.description}
                        </p>
                        <p className="text-[11px] leading-relaxed text-ui-ink">
                          <strong className="font-semibold text-ui-badge-text">
                            {t.blog.recommendedResources.midArticleBestForLabel}
                          </strong>{' '}
                          {item.bestFor}
                        </p>
                      </div>

                      <div className="mt-3 border-t border-ui-card-border pt-3">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="slp-hc-primary inline-flex items-center gap-1.5 rounded-lg bg-ui-affiliate px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-ui-affiliate-hover"
                        >
                          <span>{t.blog.recommendedResources.viewLinkLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 border-t border-ui-box-border pt-3 text-[11px] leading-relaxed text-ui-ink-muted">
                {t.blog.recommendedResources.transparencyNote}
              </p>
            </aside>

            {/* Barra de compartir al final del artículo */}
            <BlogShareBar
              whatsappUrl={whatsappShareUrl}
              isCopied={isLinkCopied}
              onShareWhatsapp={handleShareWhatsapp}
              onCopyLink={() => {
                void handleCopyArticleLink()
              }}
              labels={t.blog.share}
              className="mt-8"
            />

            <div className="mt-5 flex justify-start">
              <button
                type="button"
                onClick={handleBackToGrid}
                className="inline-flex items-center gap-2 rounded-xl border border-ui-card-border bg-ui-card px-4 py-2 text-xs font-bold text-ui-cta shadow-2xs transition-colors hover:border-ui-cta hover:bg-ui-cta hover:text-white sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t.blog.backToGuides}</span>
              </button>
            </div>
          </div>
        </article>
      </section>
    )
  }

  return (
    <section aria-labelledby="blog-section-title" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ui-badge-border bg-ui-badge-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-ui-badge-text">
            <BookOpenText className="h-3.5 w-3.5 text-ui-badge-text" aria-hidden="true" />
            <span>{t.blog.badge}</span>
          </div>
          <h2
            id="blog-section-title"
            className="mt-2 text-xl font-bold tracking-tight text-ui-ink sm:text-2xl"
          >
            {t.blog.title}
          </h2>
        </div>
        <p className="text-sm text-ui-ink-muted sm:max-w-md sm:text-right">
          {t.blog.subtitle}
        </p>
      </div>

      {/* Recuadro de acceso directo al Intérprete LSC en cabecera del Blog */}
      {onToggleLsc && (
        <div className="slp-card flex flex-col gap-3 rounded-2xl border border-[#F5C6B3] bg-[#FCEEE8] px-4 py-3.5 shadow-2xs sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-3 sm:items-center">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6B4F3A] text-[#FAF8F5] shadow-xs"
            >
              <Hand className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#6B4F3A] sm:text-sm">
                {t.lsc.blogHeaderBoxTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#9C3A1E]">
                {t.lsc.blogHeaderBoxSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleLsc}
            aria-pressed={isLscOpen}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold shadow-xs transition-colors sm:text-sm ${
              isLscOpen
                ? 'slp-hc-primary border-[#6B4F3A] bg-[#6B4F3A] text-[#FAF8F5] hover:bg-[#543D2C]'
                : 'border-[#6B4F3A] bg-ui-card text-[#6B4F3A] hover:bg-[#6B4F3A] hover:text-[#FAF8F5]'
            }`}
          >
            <Hand className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isLscOpen ? t.lsc.activeButton : t.lsc.openButton}
            </span>
          </button>
        </div>
      )}

      {/* Barra de búsqueda instantánea + filtros por categoría */}
      <div className="slp-card flex flex-col gap-3 rounded-2xl border border-ui-box-border bg-ui-box p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Filtros por categoría */}
        <div
          role="group"
          aria-label={t.blog.badge}
          className="flex flex-1 flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
              selectedCategory === 'all'
                ? ALL_FILTER_STYLE.active
                : ALL_FILTER_STYLE.idle
            }`}
          >
            {t.blog.allCategoriesLabel}
          </button>

          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            const styles = CATEGORY_STYLES[category]
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                  isActive ? styles.filterActive : styles.filterIdle
                }`}
              >
                {t.blog.categories[category]}
              </button>
            )
          })}
        </div>

        {/* Buscador instantáneo */}
        <div className="relative w-full shrink-0 lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ui-cta"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.blog.searchPlaceholder}
            aria-label={t.blog.searchPlaceholder}
            className="w-full rounded-xl border border-ui-card-border bg-ui-card py-2 pl-10 pr-9 text-sm text-ui-ink placeholder:text-ui-ink-muted/70 outline-none transition-all duration-200 focus:border-ui-cta focus:ring-2 focus:ring-ui-cta/15"
          />
          {searchQuery !== '' && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t.blog.clearSearchAria}
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ui-cta transition-colors hover:bg-ui-box-alt hover:text-ui-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Cuadrícula de tarjetas editoriales */}
      {filteredPosts.length === 0 ? (
        <div className="slp-card rounded-2xl border border-ui-box-border bg-ui-box p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-ui-ink-muted">
            {t.blog.emptyCategory}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setSearchQuery('')
            }}
            className="slp-hc-primary mt-4 inline-flex items-center gap-1.5 rounded-xl bg-ui-cta px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors duration-200 hover:bg-ui-cta-hover"
          >
            {t.blog.resetFiltersButton}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredPosts.map((post) => {
            const categoryStyle = CATEGORY_STYLES[post.category]

            return (
              <article
                key={post.id}
                className={`slp-card flex flex-col justify-between rounded-2xl border border-ui-card-border border-t-4 ${categoryStyle.cardTopBorder} bg-ui-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-box-border hover:shadow-md`}
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-xl border border-ui-card-border bg-ui-footer">
                    <img
                      src={post.coverImage.url}
                      alt={post.coverImage.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full rounded-xl object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyle.badge}`}
                    >
                      {t.blog.categories[post.category]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ui-ink-muted">
                      <Clock className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                      {post.readTimeMinutes} {t.blog.minReadSuffix}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-ui-ink sm:text-xl">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ui-ink-muted">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ui-card-border pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ui-ink-muted">
                    <Calendar className="h-3.5 w-3.5 text-ui-cta" aria-hidden="true" />
                    {formatPublishedDate(
                      post.publishedDate,
                      t.meta.numberLocale,
                    )}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleOpenPost(post.slug)}
                    className="slp-hc-primary inline-flex items-center gap-1.5 rounded-xl bg-ui-cta px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors duration-200 hover:bg-ui-cta-hover"
                  >
                    <span>{t.blog.readGuideButton}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
