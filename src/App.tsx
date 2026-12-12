import { useEffect, useState } from 'react'
import { BadgeDollarSign, ShieldCheck } from 'lucide-react'
import { AccessibilityWidget } from './components/AccessibilityWidget'
import {
  AmazonVsLocalCalculator,
  type LoadedAmazonVsLocalPlan,
} from './components/AmazonVsLocalCalculator'
import { AuthModal } from './components/AuthModal'
import { BlogSection } from './components/BlogSection'
import {
  CreditCalculator,
  type LoadedCalculatorPlan,
} from './components/CreditCalculator'
import { DebtPayoffSimulator, type LoadedDebtPayoffPlan } from './components/DebtPayoffSimulator'
import {
  ExpenseRadiography,
  type LoadedExpenseRadiographyPlan,
} from './components/ExpenseRadiography'
import { GlossarySection } from './components/GlossarySection'
import { LegalModal } from './components/LegalModal'
import { LscInterpreterWindow } from './components/LscInterpreterWindow'
import { MyPlanSection } from './components/MyPlanSection'
import { Navbar, type ActiveView } from './components/Navbar'
import {
  OpsVsPayrollCalculator,
  type LoadedOpsVsPayrollPlan,
} from './components/OpsVsPayrollCalculator'
import {
  SaveVsDebtSimulator,
  type LoadedSaveVsDebtPlan,
} from './components/SaveVsDebtSimulator'
import {
  SelfBenefitsPlanner,
  type LoadedSelfBenefitsPlan,
} from './components/SelfBenefitsPlanner'
import { AuthProvider } from './context/AuthContext'
import type { SavedPlan } from './context/authContextStore'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { getLocalizedBlogPosts } from './data/blogPosts'
import type { LegalDocId } from './i18n'
import { trackEvent } from './utils/analytics'
import {
  buildRoutePath,
  CANONICAL_ORIGIN,
  parseRoute,
} from './utils/routing'

function setMetaContent(selector: string, content: string): void {
  const element = document.querySelector(selector)
  if (element) {
    element.setAttribute('content', content)
  }
}

function AppShell() {
  const [initialRoute] = useState(() =>
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname)
      : { view: 'calculator' as ActiveView, blogSlug: null },
  )
  const [activeView, setActiveView] = useState<ActiveView>(initialRoute.view)
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(
    initialRoute.blogSlug,
  )
  const [loadedCalcPlan, setLoadedCalcPlan] = useState<{
    token: string
    data: LoadedCalculatorPlan
  } | null>(null)
  const [loadedDebtPlan, setLoadedDebtPlan] = useState<{
    token: string
    data: LoadedDebtPayoffPlan
  } | null>(null)
  const [loadedOpsPlan, setLoadedOpsPlan] = useState<{
    token: string
    data: LoadedOpsVsPayrollPlan
  } | null>(null)
  const [loadedRadiographyPlan, setLoadedRadiographyPlan] = useState<{
    token: string
    data: LoadedExpenseRadiographyPlan
  } | null>(null)
  const [loadedSaveVsDebtPlan, setLoadedSaveVsDebtPlan] = useState<{
    token: string
    data: LoadedSaveVsDebtPlan
  } | null>(null)
  const [loadedSelfBenefitsPlan, setLoadedSelfBenefitsPlan] = useState<{
    token: string
    data: LoadedSelfBenefitsPlan
  } | null>(null)
  const [loadedAmazonPlan, setLoadedAmazonPlan] = useState<{
    token: string
    data: LoadedAmazonVsLocalPlan
  } | null>(null)
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(null)
  const [isLscOpen, setIsLscOpen] = useState(false)
  const [isLscMinimized, setIsLscMinimized] = useState(false)
  const [isLscFloatingOnArticle, setIsLscFloatingOnArticle] = useState(false)
  const [selectedLscTermId, setSelectedLscTermId] = useState<string | null>(null)

  const { language, setCurrency, t } = useLanguage()

  useEffect(() => {
    function handlePopState() {
      const parsed = parseRoute(window.location.pathname)
      setActiveView(parsed.view)
      setSelectedBlogSlug(parsed.blogSlug)
      setSelectedLscTermId(null)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const localizedPosts = getLocalizedBlogPosts(language)
    const activePost =
      activeView === 'blog' && selectedBlogSlug
        ? localizedPosts.find((post) => post.slug === selectedBlogSlug)
        : undefined

    const routeSeo = t.meta.routes[activeView]
    const nextTitle = activePost
      ? `${activePost.title} | Sin Letra Pequeña`
      : routeSeo.title
    const nextDescription = activePost
      ? activePost.summary
      : routeSeo.description
    const nextPath = buildRoutePath(
      activeView,
      activePost ? activePost.slug : null,
    )
    const canonicalUrl = `${CANONICAL_ORIGIN}${nextPath}`

    document.title = nextTitle
    setMetaContent('meta[name="description"]', nextDescription)
    setMetaContent('meta[property="og:title"]', nextTitle)
    setMetaContent('meta[property="og:description"]', nextDescription)
    setMetaContent('meta[property="og:url"]', canonicalUrl)
    setMetaContent('meta[name="twitter:title"]', nextTitle)
    setMetaContent('meta[name="twitter:description"]', nextDescription)

    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl)
    }
  }, [activeView, selectedBlogSlug, language, t])

  function navigateTo(
    nextView: ActiveView,
    nextBlogSlug: string | null = null,
    scrollTop = true,
  ) {
    setActiveView(nextView)
    setSelectedBlogSlug(nextBlogSlug)
    setSelectedLscTermId(null)
    setIsLscFloatingOnArticle(false)

    if (typeof window !== 'undefined') {
      const targetPath = buildRoutePath(nextView, nextBlogSlug)
      if (window.location.pathname !== targetPath) {
        window.history.pushState(
          { view: nextView, blogSlug: nextBlogSlug },
          '',
          targetPath,
        )
      }
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  function handleSelectView(view: ActiveView) {
    navigateTo(view, null, true)
  }

  function handleSelectBlogSlug(slug: string | null) {
    navigateTo('blog', slug, true)
  }

  function handleToggleLsc() {
    setIsLscOpen((prev) => {
      const next = !prev
      if (next) {
        setIsLscMinimized(false)
        setIsLscFloatingOnArticle(false)
        trackEvent('open_lsc', {
          source: 'widget',
          context: selectedBlogSlug ?? activeView,
        })
      }
      return next
    })
  }

  function handleToggleBlogLsc() {
    setIsLscOpen((prev) => {
      const next = !prev
      if (next) {
        setIsLscMinimized(false)
        setIsLscFloatingOnArticle(false)
        trackEvent('open_lsc', {
          source: selectedBlogSlug ? 'blog-article' : 'blog',
          context: selectedBlogSlug ?? 'blog',
        })
      }
      return next
    })
  }

  function handleDetachLscFloating() {
    setIsLscOpen(true)
    setIsLscMinimized(false)
    setIsLscFloatingOnArticle(true)
  }

  function handleDockLscInline() {
    setIsLscFloatingOnArticle(false)
  }

  function handleSelectLscTerm(termId: string) {
    setSelectedLscTermId(termId)
    setIsLscOpen(true)
    setIsLscMinimized(false)
    trackEvent('open_lsc', {
      source: 'glossary',
      context: termId,
    })
  }

  function handleLoadPlan(plan: SavedPlan) {
    setCurrency(plan.currency)
    const token = `${plan.id}-${Date.now()}`

    if (plan.type === 'calculator' && plan.calculatorData) {
      setLoadedCalcPlan({
        token,
        data: {
          ...plan.calculatorData,
          currency: plan.currency,
        },
      })
      handleSelectView('calculator')
      return
    }

    if (plan.type === 'debt-payoff' && plan.debtPayoffData) {
      setLoadedDebtPlan({
        token,
        data: {
          ...plan.debtPayoffData,
          currency: plan.currency,
        },
      })
      handleSelectView('debt-payoff')
      return
    }

    if (plan.type === 'ops-vs-payroll' && plan.opsVsPayrollData) {
      setLoadedOpsPlan({
        token,
        data: {
          ...plan.opsVsPayrollData,
          id: plan.id,
        },
      })
      handleSelectView('ops-vs-payroll')
      return
    }

    if (plan.type === 'expense-radiography' && plan.expenseRadiographyData) {
      setLoadedRadiographyPlan({
        token,
        data: {
          ...plan.expenseRadiographyData,
          currency: plan.currency,
        },
      })
      handleSelectView('expense-radiography')
      return
    }

    if (plan.type === 'save-vs-debt' && plan.saveVsDebtData) {
      setLoadedSaveVsDebtPlan({
        token,
        data: {
          ...plan.saveVsDebtData,
          currency: plan.currency,
        },
      })
      handleSelectView('save-vs-debt')
      return
    }

    if (plan.type === 'self-benefits' && plan.selfBenefitsData) {
      setLoadedSelfBenefitsPlan({
        token,
        data: {
          ...plan.selfBenefitsData,
          currency: plan.currency,
        },
      })
      handleSelectView('self-benefits')
      return
    }

    if (plan.type === 'amazon-vs-local' && plan.amazonVsLocalData) {
      setLoadedAmazonPlan({
        token,
        data: {
          ...plan.amazonVsLocalData,
          currency: plan.currency,
        },
      })
      handleSelectView('amazon-vs-local')
    }
  }

  function handleTransferSurplusToDebtPayoff(
    surplusAmount: number,
    currency: SavedPlan['currency'],
  ) {
    if (surplusAmount <= 0) return
    setCurrency(currency)
    setLoadedDebtPlan({
      token: `surplus-${Date.now()}`,
      data: {
        strategy: 'avalanche',
        extraMonthlyInput: String(Math.round(surplusAmount)),
        rows: [
          {
            id: `debt-surplus-${Date.now()}`,
            name: t.debtPayoff.newDebtDefaultName(1),
            balanceInput: '',
            eaInput: t.debtPayoff.newDebtDefaultEa,
            ratePeriod: 'annual',
            minPaymentInput: '',
          },
        ],
        totalMonths: 0,
        interestSaved: 0,
        totalDebt: 0,
        currency,
      },
    })
    handleSelectView('debt-payoff')
  }

  return (
    <div className="slp-app-shell min-h-screen bg-ui-bg text-ui-ink">
      <header className="slp-no-print print:hidden">
        <Navbar activeView={activeView} onChangeView={handleSelectView} />

        <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
          <div className="slp-hero-surface relative overflow-hidden rounded-2xl border border-[#543D2C] bg-[#6B4F3A] p-6 shadow-sm sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-3">
                <div className="slp-hero-pill inline-flex items-center gap-2 rounded-full border border-[#85664E] bg-[#543D2C] px-3.5 py-1 text-xs font-bold tracking-wide text-[#FAF8F5]">
                  <span>{t.hero.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.hero.currencyPill}</span>
                </div>

                <div className="flex items-start gap-3.5 sm:items-center">
                  <div
                    aria-hidden="true"
                    className="slp-hc-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#262420] text-[#FFFFFF] shadow-sm"
                  >
                    <BadgeDollarSign className="h-7 w-7" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#FAF8F5] sm:text-3xl">
                      {t.hero.title}
                    </h1>
                    <p className="mt-1 text-sm text-[#EAE4D7] sm:text-base">
                      {t.hero.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10 print:max-w-none print:space-y-0 print:p-0">
        {activeView === 'calculator' && (
          <CreditCalculator
            key={loadedCalcPlan?.token ?? 'default-calc'}
            initialPlan={loadedCalcPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'debt-payoff' && (
          <DebtPayoffSimulator
            key={loadedDebtPlan?.token ?? 'default-debt'}
            initialPlan={loadedDebtPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'ops-vs-payroll' && (
          <OpsVsPayrollCalculator
            key={loadedOpsPlan?.token ?? 'default-ops'}
            initialPlan={loadedOpsPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'expense-radiography' && (
          <ExpenseRadiography
            key={loadedRadiographyPlan?.token ?? 'default-radiography'}
            initialPlan={loadedRadiographyPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
            onTransferSurplusToDebtPayoff={handleTransferSurplusToDebtPayoff}
          />
        )}
        {activeView === 'save-vs-debt' && (
          <SaveVsDebtSimulator
            key={loadedSaveVsDebtPlan?.token ?? 'default-save-vs-debt'}
            initialPlan={loadedSaveVsDebtPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'self-benefits' && (
          <SelfBenefitsPlanner
            key={loadedSelfBenefitsPlan?.token ?? 'default-self-benefits'}
            initialPlan={loadedSelfBenefitsPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'amazon-vs-local' && (
          <AmazonVsLocalCalculator
            key={loadedAmazonPlan?.token ?? 'default-amazon-vs-local'}
            initialPlan={loadedAmazonPlan?.data ?? null}
            onGoToMyPlan={() => handleSelectView('my-plan')}
          />
        )}
        {activeView === 'glossary' && (
          <GlossarySection onSelectLscTerm={handleSelectLscTerm} />
        )}
        {activeView === 'blog' && (
          <BlogSection
            selectedPostSlug={selectedBlogSlug}
            onSelectPostSlug={handleSelectBlogSlug}
            onSelectTool={handleSelectView}
            isLscOpen={isLscOpen}
            isLscInlineActive={
              isLscOpen && Boolean(selectedBlogSlug) && !isLscFloatingOnArticle
            }
            onToggleLsc={handleToggleBlogLsc}
            onDetachLscFloating={handleDetachLscFloating}
          />
        )}
        {activeView === 'my-plan' && (
          <MyPlanSection
            onLoadPlan={handleLoadPlan}
            onNavigateView={handleSelectView}
          />
        )}
      </main>

      <footer className="slp-no-print slp-footer border-t border-ui-card-border bg-ui-footer text-ui-ink-muted print:hidden">
        <div className="mx-auto max-w-5xl space-y-4 px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-3 text-xs leading-relaxed text-ui-ink-muted sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2.5 sm:max-w-2xl">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-ui-cta"
              />
              <p>
                <strong className="font-semibold text-ui-ink">
                  {t.footer.educationalNoteTitle}
                </strong>{' '}
                {t.footer.educationalNoteBody}
              </p>
            </div>
            <p className="shrink-0 font-semibold text-ui-cta">
              {t.footer.brandRegion}
            </p>
          </div>

          <nav
            aria-label={t.footer.legalNavAria}
            className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-ui-card-border pt-4 text-xs"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {(
                ['privacy', 'terms', 'affiliates', 'about'] as LegalDocId[]
              ).map((docId) => (
                <button
                  key={docId}
                  type="button"
                  onClick={() => setActiveLegalDoc(docId)}
                  className="font-semibold text-ui-ink-muted underline-offset-4 transition hover:text-ui-cta hover:underline"
                >
                  {t.footer.links[docId]}
                </button>
              ))}
            </div>

            <a
              href={`mailto:${t.legal.about.contactEmail}`}
              className="font-medium text-ui-affiliate transition hover:text-ui-affiliate-hover hover:underline"
            >
              {t.legal.about.contactEmail}
            </a>
          </nav>
        </div>
      </footer>

      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={setActiveLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
      <AuthModal />
      <LscInterpreterWindow
        isOpen={isLscOpen}
        isMinimized={isLscMinimized}
        activeView={activeView}
        selectedGlossaryTermId={selectedLscTermId}
        selectedBlogSlug={activeView === 'blog' ? selectedBlogSlug : null}
        isInlineVisible={
          activeView === 'blog' &&
          Boolean(selectedBlogSlug) &&
          isLscOpen &&
          !isLscFloatingOnArticle
        }
        onToggleMinimize={() => setIsLscMinimized((prev) => !prev)}
        onClose={() => {
          setIsLscOpen(false)
          setIsLscFloatingOnArticle(false)
        }}
        onClearGlossaryTerm={() => setSelectedLscTermId(null)}
        onDockInline={
          activeView === 'blog' && selectedBlogSlug
            ? handleDockLscInline
            : undefined
        }
      />
      <AccessibilityWidget
        isLscActive={isLscOpen}
        onToggleLsc={handleToggleLsc}
      />
    </div>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
