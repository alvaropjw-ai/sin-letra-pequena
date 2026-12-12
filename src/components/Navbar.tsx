import { useEffect, useRef, useState } from 'react'
import {
  BadgeDollarSign,
  Briefcase,
  Calculator,
  ChevronDown,
  Globe,
  LogIn,
  LogOut,
  PieChart,
  PiggyBank,
  Scale,
  ShoppingBag,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react'
import { useAuth } from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'
import { SUPPORTED_LANGUAGES, type ActiveView } from '../i18n'

export type { ActiveView }

interface NavbarProps {
  activeView: ActiveView
  onChangeView: (view: ActiveView) => void
}

const TOOL_VIEW_IDS: readonly ActiveView[] = [
  'calculator',
  'debt-payoff',
  'ops-vs-payroll',
  'expense-radiography',
  'save-vs-debt',
  'self-benefits',
  'amazon-vs-local',
]

export function Navbar({ activeView, onChangeView }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage()
  const { user, openAuthModal, signOut, savedPlans } = useAuth()
  const [isToolsOpen, setIsToolsOpen] = useState(false)
  const toolsMenuRef = useRef<HTMLDivElement | null>(null)

  const isToolViewActive = TOOL_VIEW_IDS.includes(activeView)

  useEffect(() => {
    if (!isToolsOpen) return

    function handleClickOutside(event: MouseEvent) {
      if (
        toolsMenuRef.current &&
        !toolsMenuRef.current.contains(event.target as Node)
      ) {
        setIsToolsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsToolsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isToolsOpen])

  const toolItems: {
    id: ActiveView
    label: string
    description: string
    badge?: string
    icon: typeof Calculator
  }[] = [
    {
      id: 'calculator',
      label: t.navbar.tabs.calculator,
      description: t.navbar.toolsDescriptions.calculator,
      icon: Calculator,
    },
    {
      id: 'debt-payoff',
      label: t.navbar.tabs.debtPayoff,
      description: t.navbar.toolsDescriptions.debtPayoff,
      icon: Sparkles,
    },
    {
      id: 'ops-vs-payroll',
      label: t.navbar.tabs.opsVsPayroll,
      description: t.navbar.toolsDescriptions.opsVsPayroll,
      badge: t.navbar.newBadge,
      icon: Briefcase,
    },
    {
      id: 'expense-radiography',
      label: t.navbar.tabs.expenseRadiography,
      description: t.navbar.toolsDescriptions.expenseRadiography,
      badge: t.navbar.newBadge,
      icon: PieChart,
    },
    {
      id: 'save-vs-debt',
      label: t.navbar.tabs.saveVsDebt,
      description: t.navbar.toolsDescriptions.saveVsDebt,
      badge: t.navbar.newBadge,
      icon: Scale,
    },
    {
      id: 'self-benefits',
      label: t.navbar.tabs.selfBenefits,
      description: t.navbar.toolsDescriptions.selfBenefits,
      badge: t.navbar.newBadge,
      icon: PiggyBank,
    },
    {
      id: 'amazon-vs-local',
      label: t.navbar.tabs.amazonVsLocal,
      description: t.navbar.toolsDescriptions.amazonVsLocal,
      badge: t.navbar.newBadge,
      icon: ShoppingBag,
    },
  ]

  const secondaryTabs: {
    id: ActiveView
    label: string
    badge?: string
  }[] = [
    { id: 'glossary', label: t.navbar.tabs.glossary },
    { id: 'blog', label: t.navbar.tabs.blog },
    {
      id: 'my-plan',
      label: t.navbar.tabs.myPlan,
      badge: savedPlans.length > 0 ? String(savedPlans.length) : undefined,
    },
  ]

  function handleSelectToolView(view: ActiveView) {
    setIsToolsOpen(false)
    onChangeView(view)
  }

  return (
    <nav
      aria-label={t.navbar.ariaMainNav}
      className="slp-navbar sticky top-0 z-30 border-b border-ui-header-border bg-ui-header text-ui-cream shadow-sm"
    >
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Marca compacta */}
          <button
            type="button"
            onClick={() => handleSelectToolView('calculator')}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
          >
            <div
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-ui-header-border bg-ui-affiliate text-white shadow-xs"
            >
              <BadgeDollarSign className="h-4.5 w-4.5" />
            </div>
            <span className="text-sm font-bold tracking-tight text-ui-cream">
              {t.navbar.brand}
            </span>
          </button>

          {/* Controles derechos: selector trilingüe activo + botón Entrar / usuario */}
          <div className="flex items-center gap-2 sm:order-3">
            {/* Selector de idioma ES | EN | PT */}
            <div
              role="group"
              aria-label={t.navbar.ariaLanguageSelector}
              className="flex items-center rounded-lg border border-ui-header-border bg-ui-header-surface p-0.5"
            >
              <Globe
                className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-ui-header-muted sm:block"
                aria-hidden="true"
              />
              {SUPPORTED_LANGUAGES.map((item, index) => {
                const isActive = language === item.code
                return (
                  <div key={item.code} className="flex items-center">
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="mx-0.5 text-[10px] text-ui-header-muted/40"
                      >
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setLanguage(item.code)}
                      className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide transition-colors ${
                        isActive
                          ? 'bg-ui-box-alt text-ui-ink shadow-xs hover:bg-ui-cream'
                          : 'text-ui-header-muted hover:bg-white/10 hover:text-ui-cream'
                      }`}
                    >
                      {item.label}
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Autenticación activa: Entrar o usuario conectado */}
            {user ? (
              <div
                aria-label={t.navbar.userMenuAria}
                className="flex items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => handleSelectToolView('my-plan')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ui-badge-border bg-ui-badge-bg px-2.5 py-1.5 text-xs font-semibold text-ui-badge-text transition-colors hover:opacity-90"
                >
                  <User className="h-3.5 w-3.5 text-ui-badge-text" aria-hidden="true" />
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  aria-label={t.navbar.signOutButton}
                  title={t.navbar.signOutButton}
                  className="inline-flex items-center gap-1 rounded-lg border border-ui-header-border bg-ui-header-surface px-2 py-1.5 text-xs font-semibold text-ui-header-muted transition-colors hover:bg-white/10 hover:text-ui-cream"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {t.navbar.signOutButton}
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                title={t.navbar.loginTooltip}
                className="slp-hc-primary inline-flex items-center gap-1.5 rounded-lg bg-ui-affiliate px-3 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-ui-affiliate-hover"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.navbar.loginButton}</span>
              </button>
            )}
          </div>

          {/* Navegación principal: menú agrupado Herramientas + pestañas */}
          <div
            aria-label={t.navbar.ariaToolsNav}
            className="order-3 flex w-full flex-wrap items-center gap-1.5 pb-0.5 sm:order-2 sm:w-auto sm:pb-0"
          >
            {/* Menú desplegable agrupado: Herramientas */}
            <div ref={toolsMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isToolsOpen}
                aria-label={t.navbar.toolsMenuAria}
                aria-pressed={isToolViewActive}
                onClick={() => setIsToolsOpen((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isToolViewActive
                    ? 'bg-ui-box-alt text-ui-ink shadow-xs hover:bg-ui-cream'
                    : 'text-ui-header-muted hover:bg-white/10 hover:text-ui-cream'
                }`}
              >
                <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.navbar.toolsMenuLabel}</span>
                <span className="rounded-full bg-ui-affiliate px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                  {t.navbar.newBadge}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    isToolsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isToolsOpen && (
                <div
                  role="menu"
                  aria-label={t.navbar.toolsMenuLabel}
                  className="slp-card absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-ui-box-border bg-ui-card p-2 text-ui-ink shadow-xl sm:w-80"
                >
                  <div className="space-y-1">
                    {toolItems.map((item) => {
                      const Icon = item.icon
                      const isActive = activeView === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          aria-pressed={isActive}
                          onClick={() => handleSelectToolView(item.id)}
                          className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-ui-box-alt text-ui-ink shadow-2xs'
                              : 'text-ui-ink hover:bg-ui-box/60'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              isActive
                                ? 'bg-[#6B4F3A] text-[#FAF8F5]'
                                : 'border border-ui-box-border bg-ui-box text-[#6B4F3A]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 text-xs font-bold sm:text-sm">
                              <span className="truncate">{item.label}</span>
                              {item.badge && (
                                <span className="rounded-full bg-ui-affiliate px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-ui-ink-muted">
                              {item.description}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {secondaryTabs.map((tab) => {
              const isActive = activeView === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectToolView(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'bg-ui-box-alt text-ui-ink shadow-xs hover:bg-ui-cream'
                      : 'text-ui-header-muted hover:bg-white/10 hover:text-ui-cream'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="rounded-full border border-ui-badge-border bg-ui-badge-bg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ui-badge-text">
                      {tab.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
