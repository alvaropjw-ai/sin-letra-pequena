export type Language = 'es' | 'en' | 'pt'

export type CurrencyCode = 'COP' | 'USD' | 'BRL'

export type ActiveView =
  | 'calculator'
  | 'debt-payoff'
  | 'ops-vs-payroll'
  | 'expense-radiography'
  | 'save-vs-debt'
  | 'self-benefits'
  | 'amazon-vs-local'
  | 'glossary'
  | 'blog'
  | 'my-plan'

export type LegalDocId = 'privacy' | 'terms' | 'affiliates' | 'about'

export type BlogCategory = 'cards' | 'rates' | 'debt' | 'shopping' | 'psychology'

export type BlogRelatedTool =
  | 'calculator'
  | 'debt-payoff'
  | 'ops-vs-payroll'
  | 'expense-radiography'
  | 'save-vs-debt'
  | 'self-benefits'
  | 'amazon-vs-local'

export type RecommendedBookId =
  | 'la-psicologia-del-dinero'
  | 'tu-dinero-o-tu-vida'
  | 'habitos-atomicos'
  | 'padre-rico-padre-pobre'
  | 'el-hombre-mas-rico-de-babilonia'

export interface RecommendedBookItem {
  title: string
  author: string
  description: string
  bestFor: string
  url: string
}

export interface RatePreset {
  label: string
  rate: number
  ratePeriod?: 'annual' | 'monthly'
}

export interface DefaultDebtExample {
  id: string
  name: string
  balance: string
  ea: string
  minPayment: string
}

export type GlossaryCategoryId =
  | 'annual-rate'
  | 'monthly-rate'
  | 'compound-interest'
  | 'rate-cap'
  | 'principal-prepayment'
  | 'fixed-amortization'
  | 'card-fees'
  | 'credit-insurance'
  | 'grace-period'
  | 'debt-consolidation'
  | 'credit-score'

export interface LocalizedGlossaryTerm {
  id: string
  category: GlossaryCategoryId
  categoryLabel: string
  term: string
  plainTranslation: string
  example: string
}

export interface ToolGuideStep {
  badge: string
  title: string
  body: string
}

export interface ToolGuideContent {
  title: string
  showLabel: string
  hideLabel: string
  steps: [ToolGuideStep, ToolGuideStep, ToolGuideStep]
}

export interface TranslationDictionary {
  meta: {
    language: Language
    currencyCode: CurrencyCode
    currencySymbol: string
    numberLocale: string
    annualRateShort: string
    monthlyRateShort: string
    decimalSeparator: ',' | '.'
    pageTitle: string
    metaDescription: string
    routes: Record<ActiveView, { title: string; description: string }>
  }
  navbar: {
    brand: string
    ariaMainNav: string
    ariaToolsNav: string
    ariaLanguageSelector: string
    toolsMenuLabel: string
    toolsMenuAria: string
    tabs: {
      calculator: string
      debtPayoff: string
      opsVsPayroll: string
      expenseRadiography: string
      saveVsDebt: string
      selfBenefits: string
      amazonVsLocal: string
      glossary: string
      blog: string
      myPlan: string
    }
    toolsDescriptions: {
      calculator: string
      debtPayoff: string
      opsVsPayroll: string
      expenseRadiography: string
      saveVsDebt: string
      selfBenefits: string
      amazonVsLocal: string
    }
    newBadge: string
    loginButton: string
    signOutButton: string
    userMenuAria: string
    loginTooltip: string
  }
  hero: {
    domain: string
    currencyPill: string
    title: string
    subtitle: string
  }
  footer: {
    educationalNoteTitle: string
    educationalNoteBody: string
    brandRegion: string
    legalNavAria: string
    links: Record<LegalDocId, string>
  }
  transparency: {
    badge: string
    title: string
    subtitle: string
    pillars: {
      title: string
      description: string
    }[]
    promiseNote: string
  }
  calculator: {
    badge: string
    title: string
    subtitle: string
    amountLabel: string
    amountPlaceholder: string
    defaultAmount: string
    defaultEa: string
    monthsLabel: string
    monthsAriaLabel: string
    monthSingular: string
    monthPlural: string
    installmentPlural: string
    monthPresets: number[]
    eaLabel: string
    eaPlaceholder: string
    monthlyRateLabel: string
    equivMonthlyPrefix: string
    equivMonthlySuffix: string
    equivAnnualPrefix: string
    ratePresets: RatePreset[]
    currencySelectAria: string
    entitySelectLabel: string
    entitySelectPlaceholder: string
    customRateOption: string
    rateStepDownAria: string
    rateStepUpAria: string
    rateModeAnnual: string
    rateModeMonthly: string
    rateModeToggleAria: string
    monthlyPaymentTitle: string
    monthlyPaymentNotePrefix: string
    monthlyPaymentNoteSuffix: string
    totalPaidTitle: string
    originalPrincipalLabel: string
    interestTitle: string
    interestExtraSuffix: string
    noInterestLabel: string
    proportionTitle: string
    capitalWord: string
    interestWord: string
    proportionAriaLabel: (capitalPct: number, interestPct: number) => string
    borrowedLegendPrefix: string
    interestLegendPrefix: string
    extraTrickTitle: string
    extraTrickSubtitle: string
    extraMonthlyLabel: string
    extraPlaceholder: string
    clearExtraLabel: string
    perMonthSuffix: string
    shortcutsLabel: string
    extraPresets: number[]
    extraResultFinishIn: string
    extraResultYouSave: string
    extraResultInInterest: string
    extraResultTotalMonthlyPrefix: string
    extraResultBaseLabel: string
    extraResultExtraLabel: string
    highRateAlertTitle: string
    highRateAlertBody: (formattedRate: string) => string
    usuraWithinLimit: (formattedLimit: string) => string
    usuraExceeded: (formattedLimit: string) => string
    usuraMeta: (lastUpdated: string, sourceName: string) => string
    shareWhatsappButton: string
    shareWhatsappAria: string
  }
  debtPayoff: {
    badge: string
    title: string
    subtitle: string
    restoreExamples: string
    debtsHeading: (count: number) => string
    debtsSubheading: string
    addDebt: string
    emptyTitle: string
    emptySubtitle: string
    emptyAddDebt: string
    emptyLoadExamples: string
    debtNameLabel: (index: number) => string
    debtNamePlaceholder: string
    balanceLabel: string
    balancePlaceholder: string
    rateLabel: string
    ratePlaceholder: string
    entityLabel: string
    entitySelectPlaceholder: string
    rateStepDownAria: string
    rateStepUpAria: string
    minPaymentLabel: string
    minPaymentPlaceholder: string
    termMonthsLabel: string
    termMonthsPlaceholder: string
    termMonthsPresets: number[]
    termAutoCalcHint: string
    removeDebtAria: (name: string) => string
    removeDebtTitle: string
    minBelowInterestWarning: (formattedInterest: string) => string
    highRateAlertTitle: string
    highRateAlertBody: (debtName: string, formattedRate: string) => string
    strategyHeading: string
    strategyInstantHint: string
    avalancheTitle: string
    avalancheBadge: string
    avalancheDescPrefix: string
    avalancheDescHighlight: string
    avalancheDescSuffix: string
    snowballTitle: string
    snowballBadge: string
    snowballDescPrefix: string
    snowballDescHighlight: string
    snowballDescSuffix: string
    extraMonthlyHeading: string
    extraPrincipalBadge: string
    extraPrincipalNote: string
    extraMonthlyPlaceholder: string
    clearExtraLabel: string
    defaultExtraMonthly: string
    extraPresets: number[]
    oneTimeExtraHeading: string
    oneTimeExtraHint: string
    oneTimeExtraPlaceholder: string
    oneTimePresets: number[]
    directComparisonBanner: (
      baselineMonths: number,
      newMonths: number,
      monthsSaved: number,
      formattedSaved: string,
    ) => string
    fromBaselinePrefix: string
    toNewMonthsConnector: string
    defaultDebts: DefaultDebtExample[]
    newDebtDefaultName: (nextIndex: number) => string
    newDebtDefaultBalance: string
    newDebtDefaultEa: string
    newDebtDefaultMin: string
    maxMonthsReachedTitle: string
    maxMonthsReachedBody: string
    rescuedTitle: string
    rescuedBodyPrefix: string
    rescuedBodySuffix: string
    debtFreeInTitle: string
    monthsCapLabel: string
    monthsCapHint: string
    equivalentToPrefix: string
    lessThanMinOnly: string
    interestSavedTitle: string
    vsMinOnlyPrefix: string
    vsMinOnlySuffix: string
    totalPlanInterestTitle: string
    totalDebtLabel: string
    monthlyPlanLabel: string
    mathAdvantageTitle: string
    transparentFactTitle: string
    avalancheName: string
    snowballName: string
    advantageText: (
      activeName: string,
      formattedDiff: string,
      altName: string,
    ) => string
    tradeoffText: (altName: string, formattedDiff: string) => string
    planTitle: string
    planSubtitle: string
    avalancheOrderPill: string
    snowballOrderPill: string
    attackFirstBadge: string
    nextTargetBadge: (rank: number) => string
    balanceInlineLabel: string
    rateInlineLabel: string
    recommendedThisMonth: string
    minMeanwhile: string
    reachesZeroLabel: string
    monthPrefix: string
    moreThanMaxMonths: string
    chronologicalOrderTitle: string
    overMaxShort: string
    planTabAttack: string
    planTabSchedule: string
    scheduleTitle: string
    scheduleSubtitle: string
    scheduleInstallmentsPill: (count: number) => string
    scheduleColMonth: string
    scheduleColDate: string
    scheduleColPaid: string
    scheduleColInterest: string
    scheduleColPrincipal: string
    scheduleColBalance: string
    schedulePaidOffPrefix: string
    scheduleZeroBadge: string
    scheduleSavedInstallmentsNote: (saved: number) => string
    yearSingular: string
    yearPlural: string
    andConnector: string
    monthSingular: string
    monthPlural: string
    quickGuide: {
      title: string
      showLabel: string
      hideLabel: string
      step1Title: string
      step1Body: string
      step2Title: string
      step2Body: string
      step3Title: string
      step3Intro: string
      avalancheLabel: string
      avalancheDesc: string
      snowballLabel: string
      snowballDesc: string
    }
    shareWhatsappButton: string
    shareWhatsappAria: string
  }
  glossary: {
    badge: string
    title: string
    subtitle: string
    heroImageAlt: string
    exampleLabel: string
    viewInLscButton: string
    viewInLscAria: (term: string) => string
    terms: LocalizedGlossaryTerm[]
  }
  blog: {
    badge: string
    title: string
    subtitle: string
    allCategoriesLabel: string
    searchPlaceholder: string
    clearSearchAria: string
    resetFiltersButton: string
    categories: Record<BlogCategory, string>
    minReadSuffix: string
    readGuideButton: string
    backToGuides: string
    summaryBoxTitle: string
    ctaCalculatorTitle: string
    ctaCalculatorSubtitle: string
    ctaCalculatorButton: string
    ctaDebtPayoffTitle: string
    ctaDebtPayoffSubtitle: string
    ctaDebtPayoffButton: string
    ctaBlockTitle: string
    ctaMidPrompt: string
    ctaSimCalculatorButton: string
    ctaSimDebtButton: string
    toolCtas: Record<
      BlogRelatedTool,
      {
        title: string
        subtitle: string
        button: string
      }
    >
    emptyCategory: string
    share: {
      regionAriaLabel: string
      label: string
      whatsappButton: string
      whatsappAria: string
      copyLinkButton: string
      copyLinkCopied: string
      copyLinkAria: string
      whatsappMessage: (title: string, summary: string, url: string) => string
    }
    speechReader: {
      regionAriaLabel: string
      listenButton: string
      pauseButton: string
      resumeButton: string
      stopButton: string
      speakingStatus: string
      pausedStatus: string
      unsupportedMessage: string
      summaryPrefix: string
    }
    recommendedResources: {
      badge: string
      title: string
      subtitle: string
      transparencyNote: string
      viewLinkLabel: string
      midArticleBadge: string
      midArticleBestForLabel: string
      midArticleCtaLabel: string
      catalog: Record<RecommendedBookId, RecommendedBookItem>
    }
  }
  accessibility: {
    regionAriaLabel: string
    buttonAriaLabel: string
    buttonTooltip: string
    panelTitle: string
    panelSubtitle: string
    closeAriaLabel: string
    contrastLabel: string
    contrastOptions: {
      standard: string
      highContrast: string
      sepia: string
    }
    fontSizeLabel: string
    fontSizeOptions: {
      '100': string
      '115': string
      '130': string
    }
    highlightLinksLabel: string
    highlightLinksDesc: string
    lscToggleLabel: string
    lscToggleDesc: string
    resetButton: string
  }
  auth: {
    modalTitleSignIn: string
    modalTitleSignUp: string
    modalSubtitle: string
    tabSignIn: string
    tabSignUp: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    passwordLabel: string
    passwordPlaceholder: string
    showPassword: string
    hidePassword: string
    submitSignIn: string
    submitSignUp: string
    submitting: string
    closeAria: string
    modeBadgeSupabase: string
    modeBadgeLocal: string
    errorInvalidEmail: string
    errorPasswordLength: string
    errorWrongCredentials: string
    errorEmailExists: string
    successSignUpConfirm: string
    forgotPasswordLink: string
    resetPasswordTitle: string
    resetPasswordSubtitle: string
    resetSubmitButton: string
    backToSignIn: string
    resetEmailSentSuccess: string
    resetLocalModeNotice: string
    newPasswordTitle: string
    newPasswordSubtitle: string
    newPasswordLabel: string
    newPasswordSubmit: string
    newPasswordSuccess: string
  }
  myPlan: {
    saveButton: string
    saveDialogTitle: string
    planNameLabel: string
    planNamePlaceholderCalculator: string
    planNamePlaceholderDebt: string
    planNamePlaceholderOps: string
    planNamePlaceholderRadiography: string
    planNamePlaceholderSaveVsDebt: string
    planNamePlaceholderSelfBenefits: string
    planNamePlaceholderAmazonVsLocal: string
    confirmSave: string
    cancelSave: string
    savedFeedback: string
    viewInMyPlan: string
    badge: string
    title: string
    subtitle: string
    guestNoticeTitle: string
    guestNoticeBody: string
    openAuthButton: string
    signedInAs: string
    emptyTitle: string
    emptyBody: string
    goToCalculator: string
    goToDebtPayoff: string
    goToOpsVsPayroll: string
    goToRadiography: string
    goToSaveVsDebt: string
    goToSelfBenefits: string
    goToAmazonVsLocal: string
    typeCalculator: string
    typeDebtPayoff: string
    typeOpsVsPayroll: string
    typeExpenseRadiography: string
    typeSaveVsDebt: string
    typeSelfBenefits: string
    typeAmazonVsLocal: string
    entityRateLabel: string
    currencyLabel: string
    savedOnLabel: string
    loadButton: string
    deleteButton: string
    deleteAria: (name: string) => string
    metricMonthlyPayment: string
    metricTotalInterest: string
    metricDebtFreeIn: string
    metricInterestSaved: string
    metricOpsNet: string
    metricPayrollReal: string
    metricFreeSurplus: string
    metricAnnualLeak: string
    metricSavingsNetGain: string
    metricDebtInterestSaved: string
    metricSelfReserveMonthly: string
    metricSpendableSalary: string
    metricAmazonTotalCop: string
    metricLocalTotalCop: string
    monthsSuffix: string
    syncingLabel: string
    cloudSyncedBadge: string
    localBackupBadge: string
    printAllButton: string
    printSingleButton: string
    printSingleAria: (name: string) => string
    printReportBrand: string
    printReportTitle: string
    printReportGeneratedLabel: string
    printReportUserLabel: string
    printReportGuestUser: string
    printColScenario: string
    printColType: string
    printColEntityRate: string
    printColTerm: string
    printColPayment: string
    printColInterest: string
    printColSavings: string
    printNoSavings: string
    printAmountLabel: string
    printStrategyLabel: string
    printOpsOfferLabel: string
    printPayrollOfferLabel: string
    printRadiographyIncomeLabel: string
    printSaveVsDebtCapitalLabel: string
    printSelfBenefitsIncomeLabel: string
    printAmazonVsLocalLabel: string
    printFooterTitle: string
    printFooterBody: string
  }
  legal: {
    closeAria: string
    navAria: string
    lastUpdatedLabel: string
    tabs: Record<LegalDocId, string>
    privacy: {
      title: string
      subtitle: string
      sections: { heading: string; body: string }[]
      preferencesTitle: string
      preferencesSubtitle: string
      preferenceEssentialLabel: string
      preferenceAllLabel: string
      preferenceSavedText: string
      adSettingsLinkLabel: string
    }
    terms: {
      title: string
      subtitle: string
      sections: { heading: string; body: string }[]
    }
    affiliates: {
      title: string
      subtitle: string
      sections: { heading: string; body: string }[]
    }
    about: {
      title: string
      subtitle: string
      sections: { heading: string; body: string }[]
      contactTitle: string
      contactEmailLabel: string
      contactEmail: string
      formNameLabel: string
      formNamePlaceholder: string
      formEmailLabel: string
      formEmailPlaceholder: string
      formMessageLabel: string
      formMessagePlaceholder: string
      formSubmitButton: string
      formSubmittingButton: string
      formSentNotice: string
      formSentSupabaseNotice: string
      formFallbackEmailPrompt: string
      formErrorNotice: string
    }
  }
  lsc: {
    regionAriaLabel: string
    windowTitle: string
    sectionBadge: string
    glossaryBadge: string
    blogBadge: string
    minimizeAria: string
    expandAria: string
    theaterEnableAria: string
    theaterDisableAria: string
    closeAria: string
    minimizedHint: string
    backToSectionButton: string
    durationLabel: string
    productionMessage: string
    blogProductionMessage: string
    openButton: string
    activeButton: string
    blogHeaderBoxTitle: string
    blogHeaderBoxSubtitle: string
    inlineRegionAriaLabel: string
    dockFloatingButton: string
    closeInlineAria: string
  }
  opsVsPayroll: {
    badge: string
    title: string
    subtitle: string
    modeLabel: string
    modeOpsButton: string
    modePayrollButton: string
    amountLabelOps: string
    amountLabelPayroll: string
    amountPlaceholder: string
    quickExampleButton: string
    clearButton: string
    presets: { label: string; amount: number }[]
    arlLabel: string
    arlAria: string
    arlLevels: Record<'I' | 'II' | 'III' | 'IV' | 'V', string>
    smmlvNote: (formattedSmmlv: string) => string
    emptyTitle: string
    emptySubtitle: string
    verdictBadge: string
    verdictOpsTitle: (
      formattedOpsGross: string,
      formattedPayrollGross: string,
    ) => string
    verdictOpsSubtitle: (
      formattedNetOps: string,
      formattedSameNominalDiff: string,
    ) => string
    verdictPayrollTitle: (
      formattedPayrollGross: string,
      formattedOpsGross: string,
    ) => string
    verdictPayrollSubtitle: (
      formattedRealPayroll: string,
      premiumPct: string,
      formattedSameNominalDiff: string,
    ) => string
    sameNominalBannerTitle: string
    sameNominalBannerBody: (
      formattedAmount: string,
      formattedOpsNet: string,
      formattedPayrollReal: string,
      formattedDiff: string,
      formattedYearlyDiff: string,
    ) => string
    opsCardBadgeOffer: string
    opsCardBadgeEquivalent: string
    opsCardTitle: string
    opsGrossLabel: string
    opsIbcLabel: string
    opsIbcFloorWarning: (formattedSmmlv: string) => string
    opsHealthLabel: string
    opsPensionLabel: string
    opsArlLabel: (level: string, rateLabel: string) => string
    opsTotalPilaLabel: string
    opsNetPocketLabel: string
    opsNetPocketHint: (retentionPct: string) => string
    payrollCardBadgeOffer: string
    payrollCardBadgeEquivalent: string
    payrollCardTitle: string
    payrollGrossLabel: string
    payrollEmployeeDeductionsTitle: string
    payrollHealthLabel: string
    payrollPensionLabel: string
    payrollNetMonthlyLabel: string
    payrollBenefitsTitle: string
    payrollPrimaLabel: string
    payrollCesantiasLabel: string
    payrollInteresesLabel: string
    payrollVacacionesLabel: string
    payrollTotalBenefitsLabel: string
    payrollRealValueLabel: string
    payrollRealValueHint: string
    transparencyNote: string
    shareWhatsappButton: string
    shareWhatsappAria: string
    whatsappMessage: (params: {
      modeLabel: string
      arlLevel: string
      opsGross: string
      opsNet: string
      payrollGross: string
      payrollNet: string
      payrollReal: string
    }) => string
  }
  expenseRadiography: {
    badge: string
    title: string
    subtitle: string
    incomeLabel: string
    incomePlaceholder: string
    frequencyLabel: string
    frequencyMonthly: string
    frequencyBiweekly: string
    biweeklyCalculatedHint: (formattedMonthly: string) => string
    currencySelectAria: string
    loadExampleButton: string
    clearAllButton: string
    emptyTitle: string
    emptySubtitle: string
    distributionTitle: string
    distributionRuleHint: string
    freeSurplusLegend: string
    deficitLegend: string
    diagnosticFreeTitle: (formattedAmount: string) => string
    diagnosticFreeSubtitle: (surplusPct: string) => string
    diagnosticZeroTitle: string
    diagnosticZeroSubtitle: string
    diagnosticDeficitTitle: (formattedDeficit: string) => string
    diagnosticDeficitSubtitle: string
    cardTotalSpentLabel: string
    cardTotalSpentSub: (pctOfIncome: string) => string
    cardFreeCashLabel: string
    cardDeficitCashLabel: string
    cardAnnualLeakLabel: string
    cardAnnualLeakSub: (formattedMonthly: string) => string
    transferSurplusButton: string
    transferSurplusDisabledHint: string
    shareWhatsappButton: string
    shareWhatsappAria: string
    groupMeta: {
      essentials: {
        title: string
        subtitle: string
        benchmarkLabel: string
      }
      debts: {
        title: string
        subtitle: string
        benchmarkLabel: string
      }
      lifestyle: {
        title: string
        subtitle: string
        benchmarkLabel: string
      }
    }
    ofIncomeSuffix: string
    amountInputAria: (itemLabel: string) => string
    removeCustomItemAria: (itemLabel: string) => string
    addItemButton: string
    addItemPlaceholder: string
    addItemConfirm: string
    addItemCancel: string
    defaultItems: {
      id: string
      group: 'essentials' | 'debts' | 'lifestyle'
      label: string
      exampleAmount: number
      isAntExpense?: boolean
    }[]
    exampleIncome: string
    transparencyNote: string
    whatsappMessage: (params: {
      monthlyIncome: string
      totalSpent: string
      freeOrDeficitLine: string
      essentialsTotal: string
      debtsTotal: string
      lifestyleTotal: string
      annualLeak: string
    }) => string
  }
  saveVsDebt: {
    badge: string
    title: string
    subtitle: string
    modeLabel: string
    modeLumpSum: string
    modeMonthly: string
    amountLabelLumpSum: string
    amountLabelMonthly: string
    amountPlaceholder: string
    currencySelectAria: string
    loadExampleButton: string
    clearButton: string
    exampleAmount: string
    savingsRateLabel: string
    savingsPresets: { label: string; rate: number }[]
    debtRateLabel: string
    debtPresets: { label: string; rate: number }[]
    monthsLabel: string
    monthsPresets: number[]
    monthPlural: string
    emptyTitle: string
    emptySubtitle: string
    verdictBadge: string
    verdictPayDebtTitle: (
      formattedLoss: string,
      savingsRate: string,
      debtRate: string,
    ) => string
    verdictPayDebtSubtitle: (
      formattedSavingsNet: string,
      formattedDebtSaved: string,
    ) => string
    verdictSaveTitle: (formattedGain: string, debtRate: string) => string
    verdictSaveSubtitle: (
      formattedSavingsNet: string,
      formattedDebtSaved: string,
    ) => string
    verdictTieTitle: string
    verdictTieSubtitle: string
    scenarioABadge: string
    scenarioATitle: string
    scenarioAContributedLabel: string
    scenarioAGrossYieldLabel: string
    scenarioAWithholdingLabel: string
    scenarioANetYieldLabel: string
    scenarioAFinalBalanceLabel: string
    scenarioBBadge: string
    scenarioBTitle: string
    scenarioBAppliedLabel: string
    scenarioBDebtRateLabel: string
    scenarioBInterestSavedLabel: string
    scenarioBTotalBenefitLabel: string
    scenarioBHint: string
    transparencyNote: string
    shareWhatsappButton: string
    shareWhatsappAria: string
    whatsappMessage: (params: {
      modeLabel: string
      capitalFormatted: string
      months: number
      savingsRate: string
      debtRate: string
      savingsNetFormatted: string
      debtSavedFormatted: string
      verdictLine: string
    }) => string
  }
  selfBenefits: {
    badge: string
    title: string
    subtitle: string
    incomeLabel: string
    incomePlaceholder: string
    currencySelectAria: string
    loadExampleButton: string
    clearButton: string
    exampleAmount: string
    presets: { label: string; amount: number }[]
    uncoveredMonthsLabel: string
    uncoveredMonthsOptions: { months: number; label: string; workedHint: string }[]
    vacationDaysLabel: string
    vacationDaysPresets: number[]
    daysSuffix: string
    emptyTitle: string
    emptySubtitle: string
    summaryBadge: string
    summaryReserveTitle: string
    summaryReserveSub: (pct: string) => string
    summarySpendableTitle: string
    summarySpendableSub: (pct: string) => string
    distributionTitle: string
    spendableLegend: string
    primaCardTitle: string
    primaCardBadge: string
    primaCardDesc: string
    primaHalfYearLabel: (formattedHalfYear: string) => string
    vacationCardTitle: string
    vacationCardBadge: string
    vacationCardDesc: (days: number) => string
    vacationAnnualLabel: (formattedAnnual: string) => string
    januaryGapCardTitle: string
    januaryGapCardBadge: string
    januaryGapCardDesc: (uncoveredMonths: number, workedMonths: number) => string
    januaryGapAnnualLabel: (formattedReserve: string) => string
    ofIncomeSuffix: string
    transparencyNote: string
    shareWhatsappButton: string
    shareWhatsappAria: string
    whatsappMessage: (params: {
      incomeFormatted: string
      totalReserveFormatted: string
      reservePct: string
      spendableFormatted: string
      spendablePct: string
      primaFormatted: string
      vacationFormatted: string
      vacationDays: number
      januaryGapFormatted: string
      uncoveredMonths: number
    }) => string
  }
  amazonVsLocal: {
    badge: string
    title: string
    subtitle: string
    amazonPriceLabel: string
    amazonPricePlaceholder: string
    trmLabel: string
    trmPlaceholder: string
    trmHint: string
    shippingLabel: string
    shippingAutoFreeHint: string
    shippingUnder35Hint: string
    shippingOver200Hint: string
    localPriceLabel: string
    localPricePlaceholder: string
    localPaymentLabel: string
    localOptionCash: string
    localOption12: string
    localOption24: string
    localEaLabel: string
    localEaPresets: { label: string; rate: number }[]
    loadExampleButton: string
    clearButton: string
    exampleAmazonUsd: string
    exampleLocalCop: string
    quickPresets: { label: string; usd: string; localCop: string }[]
    tierUnder35Badge: string
    tierUnder35Desc: string
    tierExemptBadge: string
    tierExemptDesc: string
    tierOver200Badge: string
    tierOver200Desc: string
    emptyTitle: string
    emptySubtitle: string
    verdictBadge: string
    verdictAmazonTitle: (formattedSavings: string) => string
    verdictAmazonSubtitle: (
      formattedAmazonCop: string,
      formattedLocalCop: string,
      paymentLabel: string,
    ) => string
    verdictAmazonCloseCallNote: string
    verdictLocalTitle: (formattedExtra: string) => string
    verdictLocalSubtitleOver200: (
      formattedAmazonCop: string,
      formattedTaxesCop: string,
      formattedLocalCop: string,
    ) => string
    verdictLocalSubtitleStandard: (
      formattedAmazonCop: string,
      formattedLocalCop: string,
    ) => string
    verdictTieTitle: string
    verdictTieSubtitle: string
    amazonCardBadge: string
    amazonCardTitle: string
    amazonProductRow: string
    amazonShippingRow: string
    amazonFreeShippingTag: string
    amazonCifRow: string
    amazonTariffRow: string
    amazonVatRow: string
    amazonExemptTag: string
    amazonTotalUsdRow: string
    amazonTotalCopLabel: string
    localCardBadge: string
    localCardTitle: string
    localCashRow: string
    local12MonthsRow: string
    local24MonthsRow: string
    localInstallmentDetail: (
      formattedMonthly: string,
      formattedInterest: string,
    ) => string
    localSelectedTotalLabel: string
    localSelectedExtraInterestHint: (formattedInterest: string) => string
    searchBlockBadge: string
    searchBlockTitle: string
    searchBlockSubtitle: string
    searchInputLabel: string
    searchInputPlaceholder: string
    searchButtonLabel: string
    searchGeneralButtonLabel: string
    searchQuickChips: string[]
    affiliateDisclosureTitle: string
    affiliateDisclosureBody: string
    transparencyNote: string
    shareWhatsappButton: string
    shareWhatsappAria: string
    whatsappMessage: (params: {
      amazonUsd: string
      trm: string
      amazonTotalCop: string
      localTotalCop: string
      localModeLabel: string
      verdictLine: string
    }) => string
  }
  toolGuides: {
    calculator: ToolGuideContent
    opsVsPayroll: ToolGuideContent
    expenseRadiography: ToolGuideContent
    saveVsDebt: ToolGuideContent
    selfBenefits: ToolGuideContent
    amazonVsLocal: ToolGuideContent
  }
}
