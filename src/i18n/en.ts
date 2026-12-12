import type { TranslationDictionary } from './types'

export const en: TranslationDictionary = {
  meta: {
    language: 'en',
    currencyCode: 'USD',
    currencySymbol: '$',
    numberLocale: 'en-US',
    annualRateShort: 'APR',
    monthlyRateShort: 'Monthly Rate',
    decimalSeparator: '.',
    pageTitle: 'No Fine Print — Clear Finance & Smart Borrowing',
    metaDescription:
      'Interactive loan calculator, debt payoff simulator, plain-English financial glossary, and practical money guides with zero fine print.',
    routes: {
      calculator: {
        title: 'No Fine Print — Clear Finance & Smart Borrowing',
        description:
          'Interactive loan calculator, debt payoff simulator, plain-English financial glossary, and practical money guides with zero fine print.',
      },
      'debt-payoff': {
        title: 'Debt Payoff Simulator (Avalanche vs. Snowball) | No Fine Print',
        description:
          'List your balances, simulate extra monthly payments, and compare Debt Avalanche vs. Snowball to reach $0 faster.',
      },
      'ops-vs-payroll': {
        title:
          'Colombia Contractor (OPS) vs. Payroll Calculator | No Fine Print',
        description:
          'Compare Colombian independent contractor (OPS) net take-home pay after PILA contributions against a formal payroll contract with statutory benefits.',
      },
      'expense-radiography': {
        title:
          'Expense X-Ray: Where Does My Money Go? | No Fine Print',
        description:
          'Categorize monthly spending into Essentials, Debt Commitments, and Lifestyle / Small Leaks to find your real free cash flow and annual spending leaks.',
      },
      'save-vs-debt': {
        title: 'Save vs. Pay Off Debt Simulator | No Fine Print',
        description:
          'Compare keeping cash in a high-yield savings account or CD after withholding tax versus putting that same cash straight onto high-interest debt.',
      },
      'self-benefits': {
        title:
          'Freelancer Self-Benefits Planner (Contractor Reserves) | No Fine Print',
        description:
          'Calculate how much independent contractors should set aside monthly into dedicated pockets for mid-year/year-end bonuses, paid vacation, and contract gaps.',
      },
      'amazon-vs-local': {
        title:
          'Amazon USA vs. Colombia Local Store Calculator | No Fine Print',
        description:
          'Calculate the real landed cost in COP of importing from Amazon USA (free shipping from $35 USD, duty/VAT exemption up to $200 USD, or CIF tariff + VAT) vs. buying locally in cash or installments.',
      },
      glossary: {
        title: 'Clear Finance Glossary (APR, Compounding) | No Fine Print',
        description:
          'Plain-English banking glossary explaining effective annual rate, monthly compounding, prepayment, and fixed amortization.',
      },
      blog: {
        title: 'Practical Personal Finance Guides | No Fine Print',
        description:
          'Short, plain-English guides on credit cards, real interest rates, debt payoff, and mindful spending.',
      },
      'my-plan': {
        title: 'My Saved Financial Plan | No Fine Print',
        description:
          'Reload, compare, and print your saved loan scenarios and debt payoff plans.',
      },
    },
  },
  navbar: {
    brand: 'Sin Letra Pequeña',
    ariaMainNav: 'Main navigation',
    ariaToolsNav: 'Financial tools',
    ariaLanguageSelector: 'Language selector',
    toolsMenuLabel: 'Tools',
    toolsMenuAria: 'Open financial tools menu',
    tabs: {
      calculator: 'Loan Calculator',
      debtPayoff: 'Debt Payoff',
      opsVsPayroll: 'OPS vs. Payroll (CO)',
      expenseRadiography: 'Expense X-Ray',
      saveVsDebt: 'Save vs. Pay Debt',
      selfBenefits: 'Freelance Reserves',
      amazonVsLocal: 'Amazon USA vs. Colombia',
      glossary: 'Glossary',
      blog: 'Blog',
      myPlan: 'My Plan',
    },
    toolsDescriptions: {
      calculator: 'Monthly payments, true APR, and principal prepayments.',
      debtPayoff: 'Month-by-month Avalanche vs. Snowball payoff plan.',
      opsVsPayroll: 'Colombia take-home pay: PILA, benefits & exact equivalence.',
      expenseRadiography: 'Find where your paycheck goes, free cash & annual leaks.',
      saveVsDebt: 'High-yield savings vs. paying off debt — see the real math.',
      selfBenefits: 'Monthly pockets for bonus, paid time off & contract gaps.',
      amazonVsLocal: 'US import landed cost in COP ($200 exemption) vs. local installments.',
    },
    newBadge: 'New',
    loginButton: 'Sign in',
    signOutButton: 'Sign out',
    userMenuAria: 'User account',
    loginTooltip: 'Sign in or create an account',
  },
  hero: {
    domain: 'comprainteligente.me',
    currencyPill: 'US Dollars ($ USD)',
    title: 'No Fine Print — Clear Finance & Smart Borrowing',
    subtitle:
      'See the real cost of borrowing money, build a faster debt-free plan, or compare installment purchases in plain English.',
  },
  footer: {
    educationalNoteTitle: 'Educational note:',
    educationalNoteBody:
      'This tool uses the standard fixed monthly payment formula (level-payment amortization) with real annual-to-monthly effective compounding. Before signing a loan or financing a purchase, check if your lender charges origination fees, credit insurance, or account maintenance fees.',
    brandRegion: 'Sin Letra Pequeña · Clear Finance',
    legalNavAria: 'Legal and transparency links',
    links: {
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      affiliates: 'Transparency & Affiliates',
      about: 'About & Contact',
    },
  },
  transparency: {
    badge: 'Editorial transparency',
    title: 'Why No Fine Print Exists',
    subtitle:
      'Built with a simple goal: helping anyone see the true cost of borrowing, credit cards, and installment plans before signing, in plain language with zero bank jargon.',
    pillars: [
      {
        title: 'Free financial education',
        description:
          'Our calculators, debt payoff simulator, glossary, and guides are completely free to use — no paywalls and no mandatory sign-up just to run your numbers.',
      },
      {
        title: 'No loans sold, no fine print',
        description:
          'We are not a bank or lender, we do not originate credit, and we never sell your personal data or simulations to lead brokers.',
      },
      {
        title: 'Ready for verified recommendations',
        description:
          'If we ever feature verified financial partners in the future, any referral relationship will be clearly labeled — and we will never skew rate math or hide fees for a commission.',
      },
    ],
    promiseNote:
      'Our commitment: every offer compared on the same real compounding math so you keep control of your money.',
  },
  calculator: {
    badge: 'Loan simulator in USD',
    title: 'How much will you actually pay?',
    subtitle:
      'Calculate your real fixed monthly payment by converting the annual rate into its true monthly equivalent, with zero fine print.',
    amountLabel: 'Amount you plan to borrow or finance',
    amountPlaceholder: '0',
    defaultAmount: '',
    defaultEa: '24',
    monthsLabel: 'Number of payments (1 to 60 months)',
    monthsAriaLabel: 'Number of payments in months',
    monthSingular: 'month',
    monthPlural: 'months',
    installmentPlural: 'mo',
    monthPresets: [6, 12, 24, 36, 48, 60, 120, 180],
    eaLabel: 'Annual interest rate (APR %)',
    eaPlaceholder: '24',
    monthlyRateLabel: 'Monthly interest rate (% / mo)',
    equivMonthlyPrefix: 'Equals',
    equivMonthlySuffix: '% real Monthly Rate',
    equivAnnualPrefix: 'Equals',
    ratePresets: [
      { label: 'Credit Card ~24% APR', rate: 24 },
      { label: 'Personal Loan ~12% APR', rate: 12 },
      { label: 'Auto / Secured ~7% APR', rate: 7 },
      { label: 'Mortgage ~6.5% APR', rate: 6.5 },
      { label: '0% Interest Promo', rate: 0 },
    ],
    currencySelectAria: 'Select currency',
    entitySelectLabel: 'Reference financial institution',
    entitySelectPlaceholder: 'Select bank / reference lender ▾',
    customRateOption: 'Custom rate (manual)',
    rateStepDownAria: 'Decrease rate by 0.5%',
    rateStepUpAria: 'Increase rate by 0.5%',
    rateModeAnnual: 'Annual (APR)',
    rateModeMonthly: 'Monthly',
    rateModeToggleAria: 'Switch between annual and monthly rate',
    monthlyPaymentTitle: 'Estimated monthly payment',
    monthlyPaymentNotePrefix: 'Approximate fixed payment for',
    monthlyPaymentNoteSuffix: '(excluding insurance or lender fees).',
    totalPaidTitle: 'Total amount you end up paying',
    originalPrincipalLabel: 'Original principal:',
    interestTitle: 'Extra money paid to the bank (Interest)',
    interestExtraSuffix: 'extra on top of what you borrowed.',
    noInterestLabel: 'Zero extra interest on your purchase.',
    proportionTitle: 'Breakdown of your total payment',
    capitalWord: 'principal',
    interestWord: 'interest',
    proportionAriaLabel: (capitalPct, interestPct) =>
      `Principal ${capitalPct} percent, interest ${interestPct} percent`,
    borrowedLegendPrefix: 'What you borrowed',
    interestLegendPrefix: 'Pure interest',
    extraTrickTitle: 'Bank-buster trick: Simulate extra principal payments',
    extraTrickSubtitle:
      'See how many months and interest dollars you save by putting an extra fixed amount toward principal every month.',
    extraMonthlyLabel: 'How much extra could you pay per month?',
    extraPlaceholder: '100',
    clearExtraLabel: 'Clear ($0)',
    perMonthSuffix: 'USD / mo',
    shortcutsLabel: 'Monthly extra shortcuts',
    extraPresets: [50, 100, 250],
    extraResultFinishIn: 'You pay it off in',
    extraResultYouSave: 'you save',
    extraResultInInterest: 'in interest.',
    extraResultTotalMonthlyPrefix: 'Your total monthly payment would be',
    extraResultBaseLabel: 'base payment',
    extraResultExtraLabel: 'extra',
    highRateAlertTitle: 'High U.S. APR alert (credit & retail card range):',
    highRateAlertBody: (formattedRate) =>
      `At ${formattedRate}, you are paying typical U.S. credit card or retail store card rates. Making extra principal payments or refinancing with a credit union / personal loan can cut interest dramatically.`,
    usuraWithinLimit: (formattedLimit) =>
      `Within Colombian legal cap (Usury ref.: ${formattedLimit}% E.A.)`,
    usuraExceeded: (formattedLimit) =>
      `Exceeds Colombian reference Usury Cap (${formattedLimit}% E.A.)`,
    usuraMeta: (lastUpdated, sourceName) =>
      `${lastUpdated} · ${sourceName}`,
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share summary of this loan simulation via WhatsApp',
  },
  debtPayoff: {
    badge: 'Debt-free planner in USD',
    title: 'Get Out of Debt Faster',
    subtitle:
      'List your balances, pick your payoff strategy, and see the exact month you reach $0.',
    restoreExamples: 'Reset examples',
    debtsHeading: (count) => `1. Your current debts (${count})`,
    debtsSubheading:
      'Add your real balances in US dollars to build your step-by-step payoff roadmap.',
    addDebt: 'Add another debt',
    emptyTitle: 'Start at your own pace: no debts added yet',
    emptySubtitle:
      'Add your first credit card or loan to see the exact month you reach $0 and how much interest you can save.',
    emptyAddDebt: 'Add debt',
    emptyLoadExamples: 'Add debt',
    debtNameLabel: (index) => `Debt #${index + 1} (Name)`,
    debtNamePlaceholder: 'e.g. Credit Card',
    balanceLabel: 'Current balance ($ USD)',
    balancePlaceholder: '2,800',
    rateLabel: 'Rate (% APR)',
    ratePlaceholder: '24',
    entityLabel: 'Reference lender (optional)',
    entitySelectPlaceholder: 'Select bank / reference lender ▾',
    rateStepDownAria: 'Decrease rate by 0.5%',
    rateStepUpAria: 'Increase rate by 0.5%',
    minPaymentLabel: 'Min payment / mo',
    minPaymentPlaceholder: '110',
    termMonthsLabel: 'Scheduled term (months, optional)',
    termMonthsPlaceholder: 'e.g. 48 or 60',
    termMonthsPresets: [12, 24, 36, 48, 60],
    termAutoCalcHint: 'Auto-calculates your fixed monthly payment; edit freely if your statement differs.',
    removeDebtAria: (name) => `Remove ${name}`,
    removeDebtTitle: 'Remove debt',
    minBelowInterestWarning: (formattedInterest) =>
      `Heads up: this minimum payment does not cover the estimated monthly interest (${formattedInterest}). Without extra payments, the balance will grow every month.`,
    highRateAlertTitle: 'High APR alert (U.S.):',
    highRateAlertBody: (debtName, formattedRate) =>
      `${debtName} carries ${formattedRate}, which is in the average U.S. credit card / retail card range. Attack it first or explore a lower-APR consolidation loan.`,
    strategyHeading: '2. Choose your payoff strategy',
    strategyInstantHint: 'Updates instantly',
    avalancheTitle: 'Avalanche Method',
    avalancheBadge: 'Saves the most money',
    avalancheDescPrefix: 'Targets the debt with the ',
    avalancheDescHighlight: 'highest APR rate',
    avalancheDescSuffix:
      ' first. Mathematically the cheapest way to become debt-free.',
    snowballTitle: 'Snowball Method',
    snowballBadge: 'Quick wins',
    snowballDescPrefix: 'Targets the debt with the ',
    snowballDescHighlight: 'smallest balance',
    snowballDescSuffix:
      ' first. Clears bills quickly to keep your momentum high.',
    extraMonthlyHeading:
      'Extra principal payment after your monthly minimum ($ USD)',
    extraPrincipalBadge: 'Cut months & interest',
    extraPrincipalNote:
      'First pay your regular monthly minimum on the due date; every extra dollar goes straight toward principal and cuts months and interest even on a 4- or 5-year loan.',
    extraMonthlyPlaceholder: '100',
    clearExtraLabel: 'Clear ($0)',
    defaultExtraMonthly: '150',
    extraPresets: [50, 100, 200, 500],
    oneTimeExtraHeading: 'One-time lump-sum principal payment in month 1 (optional)',
    oneTimeExtraHint: 'Got a bonus or tax refund? Applied straight to principal on month 1 after covering interest.',
    oneTimeExtraPlaceholder: '0',
    oneTimePresets: [250, 500, 1000],
    directComparisonBanner: (
      baselineMonths,
      newMonths,
      monthsSaved,
      formattedSaved,
    ) =>
      `From ${baselineMonths} scheduled months down to ${newMonths} months (${monthsSaved} ${monthsSaved === 1 ? 'month' : 'months'} saved) and you save ${formattedSaved} in interest.`,
    fromBaselinePrefix: 'Down from',
    toNewMonthsConnector: 'to',
    defaultDebts: [
      {
        id: 'debt-tarjeta',
        name: 'Credit Card',
        balance: '2800',
        ea: '24',
        minPayment: '110',
      },
      {
        id: 'debt-libre-inversion',
        name: 'Personal Loan',
        balance: '6500',
        ea: '12',
        minPayment: '210',
      },
      {
        id: 'debt-celular',
        name: 'Phone Installment Plan',
        balance: '1200',
        ea: '18',
        minPayment: '75',
      },
    ],
    newDebtDefaultName: (nextIndex) => `Debt ${nextIndex}`,
    newDebtDefaultBalance: '1000',
    newDebtDefaultEa: '18',
    newDebtDefaultMin: '65',
    maxMonthsReachedTitle: 'Safety cap reached (360 months):',
    maxMonthsReachedBody:
      'at your current monthly payments, these balances cannot be cleared within 30 years. Increase your extra monthly contribution or minimum payments.',
    rescuedTitle: 'Your plan rescues you in time!',
    rescuedBodyPrefix:
      'Paying only minimums without rollover or extra payments would exceed the 360-month cap on at least one debt. With your current plan, you are debt-free in',
    rescuedBodySuffix: '',
    debtFreeInTitle: 'Debt-free in',
    monthsCapLabel: '360+ months',
    monthsCapHint:
      'Increase your monthly contribution to clear all balances.',
    equivalentToPrefix: 'Equals',
    lessThanMinOnly: 'faster than minimum payments only.',
    interestSavedTitle: 'Interest money saved',
    vsMinOnlyPrefix: 'Compared to minimums only (',
    vsMinOnlySuffix: 'in interest without a plan).',
    totalPlanInterestTitle: 'Total plan interest',
    totalDebtLabel: 'Total debt:',
    monthlyPlanLabel: 'Monthly plan payment:',
    mathAdvantageTitle: 'Mathematical edge:',
    transparentFactTitle: 'Transparent trade-off:',
    avalancheName: 'Avalanche Method',
    snowballName: 'Snowball Method',
    advantageText: (activeName, formattedDiff, altName) =>
      `with the ${activeName}, you pay ${formattedDiff} less in interest than using the ${altName}.`,
    tradeoffText: (altName, formattedDiff) =>
      `with your current debts, the ${altName} would save an extra ${formattedDiff} in interest, while Snowball gives you faster psychological wins.`,
    planTitle: 'Your step-by-step plan: which debt to attack first this month',
    planSubtitle:
      'Pay the minimum on every account and direct every extra dollar (plus freed-up minimums as debts hit $0) in this exact order.',
    avalancheOrderPill: 'Avalanche order (highest APR %)',
    snowballOrderPill: 'Snowball order (lowest balance)',
    attackFirstBadge: 'Attack first this month',
    nextTargetBadge: (rank) => `Next target #${rank}`,
    balanceInlineLabel: 'Balance:',
    rateInlineLabel: 'Rate:',
    recommendedThisMonth: 'Recommended payment this month',
    minMeanwhile: 'Minimum payment meanwhile',
    reachesZeroLabel: 'Hits $0',
    monthPrefix: 'Month',
    moreThanMaxMonths: 'Over 360 months',
    chronologicalOrderTitle:
      'Exact chronological order in which your debts are paid off',
    overMaxShort: '> 360m',
    planTabAttack: 'Step-by-step attack plan',
    planTabSchedule: 'Month-by-month table (Until $0)',
    scheduleTitle: 'Payment-by-payment amortization schedule to $0',
    scheduleSubtitle:
      'Inspect each monthly installment, how much goes to interest, how much reduces principal, and your exact payoff date.',
    scheduleInstallmentsPill: (count) =>
      `${count} ${count === 1 ? 'payment' : 'payments'}`,
    scheduleColMonth: 'Payment',
    scheduleColDate: 'Est. date',
    scheduleColPaid: 'Total paid',
    scheduleColInterest: 'Interest',
    scheduleColPrincipal: 'Principal paid',
    scheduleColBalance: 'Remaining balance',
    schedulePaidOffPrefix: 'Paid off:',
    scheduleZeroBadge: 'Debt paid off at $0!',
    scheduleSavedInstallmentsNote: (saved) =>
      `Saved ${saved} ${saved === 1 ? 'payment' : 'payments'} vs. original term`,
    yearSingular: 'year',
    yearPlural: 'years',
    andConnector: 'and',
    monthSingular: 'month',
    monthPlural: 'months',
    quickGuide: {
      title: 'How to use this simulator? 3-step guide',
      showLabel: 'Show quick guide',
      hideLabel: 'Hide quick guide',
      step1Title: 'Step 1',
      step1Body:
        'Enter your current debts and the minimum monthly payment you make on each one.',
      step2Title: 'Step 2',
      step2Body:
        'Set how much extra money you can pay per month (every extra dollar focuses on one debt at a time).',
      step3Title: 'Step 3',
      step3Intro: 'Choose how to attack them:',
      avalancheLabel: 'Avalanche:',
      avalancheDesc:
        'pay off the highest interest rate first to save the most money.',
      snowballLabel: 'Snowball:',
      snowballDesc:
        'pay off the smallest balance first to clear bills quickly and build momentum.',
    },
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share summary of my debt payoff plan via WhatsApp',
  },
  glossary: {
    badge: 'Banking terms in plain English',
    title: 'Clear Finance Glossary',
    subtitle:
      'Tap any term to see its no-jargon explanation and a real-world USD example.',
    heroImageAlt:
      'Open notebook, pen, and reading glasses on a bright luminous desk for calm financial learning',
    exampleLabel: 'Example in US dollars',
    viewInLscButton: 'View sign in LSC',
    viewInLscAria: (term) =>
      `View ${term} explanation in Colombian Sign Language (LSC)`,
    terms: [
      {
        id: 'tasa-ea',
        category: 'annual-rate',
        categoryLabel: 'Annual cost',
        term: 'Effective Annual Rate (APR / APY)',
        plainTranslation:
          'It reflects the true yearly cost of borrowing once monthly compounding is taken into account.\nUse it as a single yardstick to compare credit cards and loans fairly without getting tricked by low-looking monthly numbers.',
        example:
          'If you borrow $1,000 at a 24% effective annual rate and settle it in one lump sum after 12 months, you pay back $1,240: your $1,000 principal plus $240 in interest.',
      },
      {
        id: 'tasa-mv',
        category: 'monthly-rate',
        categoryLabel: 'Monthly charge',
        term: 'Effective Monthly Rate',
        plainTranslation:
          'This is the exact percentage charged each month on your remaining balance.\nCareful: you do not get the true compounded monthly rate by simply dividing the effective annual rate by 12 — compounding makes the real monthly factor slightly lower.',
        example:
          'A 24% effective annual rate equals 1.81% per month (not 2.00%). On a $2,000 balance for one month, interest comes out to about $36.',
      },
      {
        id: 'interes-compuesto',
        category: 'compound-interest',
        categoryLabel: 'Snowball effect',
        term: 'Compound Interest',
        plainTranslation:
          'Interest earned or charged in one period is added to the principal, so the next period calculates interest on a larger base.\nWhen you invest, it grows your wealth faster; when you carry unpaid debt, it makes balances balloon.',
        example:
          'If you put $1,000 into a savings account paying 1% monthly, month 1 earns $10 ($1,010 total). Month 2 earns $10.10 because 1% applies to the new $1,010 balance.',
      },
      {
        id: 'tasa-usura',
        category: 'rate-cap',
        categoryLabel: 'Legal ceiling',
        term: 'Usury & Rate Caps',
        plainTranslation:
          'Statutory interest rate caps set the legal ceiling lenders can charge in certain jurisdictions or loan categories.\nAlways check whether a high-cost loan or payday product is bypassing caps through hidden origination or service fees.',
        example:
          'If a state caps consumer loans at 36% APR, a lender charging 45% APR on a $5,000 loan is exceeding the legal ceiling — or hiding the extra cost in mandatory fees.',
      },
      {
        id: 'abono-capital',
        category: 'principal-prepayment',
        categoryLabel: 'Smart savings',
        term: 'Principal Prepayment',
        plainTranslation:
          'An extra payment applied directly toward the original amount you borrowed rather than future interest.\nLowering your principal immediately shrinks every future month’s interest charge and cuts months off your loan.',
        example:
          'On a $3,000 loan over 24 months at 18% APR (monthly payment ~$148), adding $50 extra toward principal each month cuts 6 months off the loan and saves over $160 in interest.',
      },
      {
        id: 'sistema-frances',
        category: 'fixed-amortization',
        categoryLabel: 'Fixed payment',
        term: 'Fixed-Payment Amortization',
        plainTranslation:
          'The standard structure for personal and auto loans: your monthly bill stays the same, while the split between interest and principal shifts every month.\nEarly payments go mostly toward interest; later payments pay down mostly principal.',
        example:
          'On a $2,500 loan for 12 months at 24% APR, your fixed payment is ~$234. In month 1, roughly $45 goes to interest and $189 to principal; by month 12, only ~$4 goes to interest.',
      },
      {
        id: 'abono-vs-reduccion-cuota',
        category: 'principal-prepayment',
        categoryLabel: 'Payoff strategy',
        term: 'Principal Prepayment vs. Payment Reduction',
        plainTranslation:
          'When you make a lump-sum extra payment toward principal, lenders handle it in one of two ways: shortening your loan term (keeping the same monthly payment so you finish months earlier and save far more interest) or recasting/lowering your monthly payment while keeping the original end date.\nIf your current monthly budget feels comfortable, shortening the term saves the most money.',
        example:
          'On a $4,000 loan over 24 months at 18% APR (~$200/mo), putting $600 extra toward principal to shorten the term saves roughly 4 months and ~$220 in interest, while lowering the monthly bill instead cuts it to ~$170/mo.',
      },
      {
        id: 'cuota-manejo',
        category: 'card-fees',
        categoryLabel: 'Fixed fee',
        term: 'Account Maintenance / Annual Fee',
        plainTranslation:
          'A recurring monthly or annual fee charged by some cards or checking accounts simply for keeping the account open, even if you barely use it.\nBefore opening a card with perks, check whether the fee is $0 or requires a monthly spending minimum to waive.',
        example:
          'A card charging a $10/month maintenance fee costs $120 per year even if it sits untouched in your wallet for emergencies.',
      },
      {
        id: 'seguro-vida',
        category: 'credit-insurance',
        categoryLabel: 'Hidden add-on',
        term: 'Credit Life & Debt Protection Insurance',
        plainTranslation:
          'An optional or bundled policy added to loan or credit card balances to cover payments in case of death or disability.\nLender-sold credit protection is often expensive relative to a standalone term life policy — always review your statement so you are not paying unknowingly.',
        example:
          'Paying $22/month for bundled credit card protection on a $3,000 balance adds $264 a year on top of your APR.',
      },
      {
        id: 'periodo-gracia',
        category: 'grace-period',
        categoryLabel: 'Interest-free window',
        term: 'Grace Period',
        plainTranslation:
          'On credit cards, the window between your statement closing date and your payment due date: pay the full statement balance by the due date and you owe $0 in purchase interest.\nCareful: on student or personal loans, a deferred "grace period" before payments start often still accrues interest that capitalizes onto your balance.',
        example:
          'If your card closes on the 15th and is due on the 10th of the following month, a $400 purchase made on the 16th gives you nearly 55 days interest-free if paid in full.',
      },
      {
        id: 'compra-cartera',
        category: 'debt-consolidation',
        categoryLabel: 'Refinancing',
        term: 'Balance Transfer & Debt Consolidation',
        plainTranslation:
          'Moving high-interest credit card balances onto a new loan or card with a much lower APR so more of every dollar reduces principal.\nIt only works in your favor if you account for transfer/origination fees and avoid running balances back up on the cleared cards.',
        example:
          'Moving $6,000 from a 26% APR store card into a 12% APR consolidation loan over 24 months cuts total interest by nearly $960.',
      },
      {
        id: 'historial-crediticio',
        category: 'credit-score',
        categoryLabel: 'Financial profile',
        term: 'Credit History & Credit Score (Bureau)',
        plainTranslation:
          'Your financial track record maintained by credit bureaus (such as Equifax, Experian, and TransUnion) showing how reliably you pay loans and credit cards.\nPaying on time and keeping card utilization below 30% earns higher scores, unlocking much lower interest rates when you need a mortgage or car loan.',
        example:
          'With a $2,000 credit limit, keeping your statement balance under $600 and paying on time builds a far stronger score than maxing out the card every month.',
      },
    ],
  },
  blog: {
    badge: 'No Fine Print Guides',
    title: 'Practical guides to protect your money',
    subtitle:
      'Short, plain-English guides with real USD examples so you can borrow smarter and get debt-free faster.',
    allCategoriesLabel: 'All',
    searchPlaceholder: 'Search by title or topic (e.g. card, APR, cash)...',
    clearSearchAria: 'Clear search',
    resetFiltersButton: 'View all guides',
    categories: {
      cards: 'Credit Cards',
      rates: 'Real Rates',
      debt: 'Debt Payoff',
      shopping: 'Smart Buying',
      psychology: 'Psychology & Habits',
    },
    minReadSuffix: 'min read',
    readGuideButton: 'Read full guide',
    backToGuides: 'Back to guides',
    summaryBoxTitle: 'In 30 seconds (No fine print)',
    ctaCalculatorTitle: 'Want to test the exact math with your own numbers?',
    ctaCalculatorSubtitle:
      'Run your loan amount, term, and rate in our interactive Loan Calculator.',
    ctaCalculatorButton: 'Open Loan Calculator',
    ctaDebtPayoffTitle: 'Ready to build your month-by-month plan to reach $0?',
    ctaDebtPayoffSubtitle:
      'Compare Avalanche vs. Snowball with your real balances in the simulator.',
    ctaDebtPayoffButton: 'Open Debt Payoff Simulator',
    ctaBlockTitle: 'Put it to the test with your own numbers',
    ctaMidPrompt:
      'Want to check this with your real balances? Jump straight into either simulator with no sign-up required:',
    ctaSimCalculatorButton: 'Simulate this case in Loan Calculator',
    ctaSimDebtButton: 'Build my plan in Debt Payoff',
    toolCtas: {
      calculator: {
        title: 'Want to check the exact numbers with your own loan amount?',
        subtitle:
          'Run your loan amount, term, and rate in our interactive Loan Calculator.',
        button: 'Open Loan Calculator',
      },
      'debt-payoff': {
        title: 'Ready to build your month-by-month plan to reach $0?',
        subtitle:
          'Compare Avalanche vs. Snowball with your real balances in the simulator.',
        button: 'Open Debt Payoff Simulator',
      },
      'ops-vs-payroll': {
        title: 'Evaluating a Colombia OPS contractor or Payroll offer?',
        subtitle:
          'See exact take-home pay after PILA contributions, statutory benefits, and equivalent gross salary.',
        button: 'Open OPS vs. Payroll Calculator',
      },
      'expense-radiography': {
        title: 'Want to see your real monthly surplus and annual spending leaks?',
        subtitle:
          'Group your spending into Essentials, Debts, and Small Leaks in under two minutes.',
        button: 'Open Expense X-Ray',
      },
      'save-vs-debt': {
        title: 'Should you keep cash in high-yield savings or pay off debt first?',
        subtitle:
          'Compare after-tax savings growth directly against the compound interest your debt costs you.',
        button: 'Open Save vs. Pay Debt',
      },
      'self-benefits': {
        title: 'Freelancing or on OPS? Automate your own contractor reserves',
        subtitle:
          'Calculate the exact monthly percentage for bonus, paid time off, and off-contract months.',
        button: 'Open Freelance Reserves',
      },
      'amazon-vs-local': {
        title: 'Cheaper to import from Amazon USA or buy locally in Colombia?',
        subtitle:
          'Calculate FX rate, $35 free shipping, $200 duty/VAT exemption or CIF taxes vs. local installments.',
        button: 'Compare Amazon USA vs. Colombia',
      },
    },
    emptyCategory: 'No guides match your current search or category.',
    share: {
      regionAriaLabel: 'Share this guide',
      label: 'Found this helpful? Share it:',
      whatsappButton: 'Share on WhatsApp',
      whatsappAria: 'Share this guide on WhatsApp',
      copyLinkButton: 'Copy link',
      copyLinkCopied: 'Link copied!',
      copyLinkAria: 'Copy direct link to this guide',
      whatsappMessage: (title, summary, url) =>
        [
          'Thought you might find this plain-English guide from Sin Letra Pequeña helpful:',
          '',
          `*${title}*`,
          summary,
          '',
          `Read the full guide here: ${url}`,
        ].join('\n'),
    },
    speechReader: {
      regionAriaLabel: 'Guide voice reader',
      listenButton: 'Listen to guide',
      pauseButton: 'Pause',
      resumeButton: 'Resume',
      stopButton: 'Stop',
      speakingStatus: 'Reading guide aloud...',
      pausedStatus: 'Reading paused',
      unsupportedMessage:
        'Your browser does not support built-in speech synthesis.',
      summaryPrefix: 'In 30 seconds:',
    },
    recommendedResources: {
      badge: 'Further reading',
      title: 'Recommended Resources & Books',
      subtitle:
        'Classic, practical books paired with this guide to strengthen your money habits and clear debt without gimmicks.',
      transparencyNote:
        'Transparency note: These links may include affiliate tracking. If you purchase through them, we may earn a small commission at no extra cost to you — this never influences our calculators or math.',
      viewLinkLabel: 'View recommended book',
      midArticleBadge: 'Recommended reading to go deeper',
      midArticleBestForLabel: 'Best for you if:',
      midArticleCtaLabel: 'View book on Amazon',
      catalog: {
        'la-psicologia-del-dinero': {
          title: 'The Psychology of Money',
          author: 'Morgan Housel',
          description:
            'Shows through memorable stories why lasting financial peace depends far more on calm behavior, habits, and patience than on complex spreadsheets.',
          bestFor:
            'You want to understand the hidden emotional triggers behind spending and build calmer financial decisions.',
          url: 'https://link.amazon/B07odmXGj',
        },
        'tu-dinero-o-tu-vida': {
          title: 'Your Money or Your Life',
          author: 'Vicki Robin & Joe Dominguez',
          description:
            'A step-by-step framework to measure every purchase against real life hours, trim silent leaks, eliminate debt, and regain budget freedom.',
          bestFor:
            'You work hard every week yet wonder where your paycheck went, and want a clear metric for intentional spending.',
          url: 'https://link.amazon/B0dlPDQIP',
        },
        'habitos-atomicos': {
          title: 'Atomic Habits',
          author: 'James Clear',
          description:
            'A practical blueprint of tiny 1% daily systems to automate saving, eliminate impulse friction, and stick with your payoff plan without relying on willpower.',
          bestFor:
            'You start budgets with energy only to quit after two weeks, or want effortless systems that run on autopilot.',
          url: 'https://link.amazon/B05oDpRH8',
        },
        'padre-rico-padre-pobre': {
          title: 'Rich Dad Poor Dad',
          author: 'Robert Kiyosaki',
          description:
            'Breaks down the real-life difference between acquiring income-producing assets and financing depreciating liabilities that drain your paycheck every month.',
          bestFor:
            'You are weighing a car loan, home mortgage, or big upgrade and want to avoid debt traps that squeeze your monthly cash flow.',
          url: 'https://link.amazon/B0iBioYK6',
        },
        'el-hombre-mas-rico-de-babilonia': {
          title: 'The Richest Man in Babylon',
          author: 'George S. Clason',
          description:
            'Timeless, easy-to-read parables centered on paying yourself first (setting aside at least 10% the day you get paid) and staying clear of costly debt.',
          bestFor:
            'You want a short, motivating read to start saving consistently and protect your paycheck from day one.',
          url: 'https://link.amazon/B0aI5yCTH',
        },
      },
    },
  },
  accessibility: {
    regionAriaLabel: 'Visual accessibility options',
    buttonAriaLabel: 'Open visual accessibility menu',
    buttonTooltip: 'Accessibility',
    panelTitle: 'Visual Accessibility',
    panelSubtitle: 'Customize contrast, text size, and focus highlights for comfort.',
    closeAriaLabel: 'Close accessibility panel',
    contrastLabel: 'Contrast mode',
    contrastOptions: {
      standard: 'Standard',
      highContrast: 'High Contrast',
      sepia: 'Warm Reading / Sepia',
    },
    fontSizeLabel: 'Text size',
    fontSizeOptions: {
      '100': '100%',
      '115': '115%',
      '130': '130%',
    },
    highlightLinksLabel: 'Highlight links & buttons',
    highlightLinksDesc: 'Adds visible focus outlines and clear underlines.',
    lscToggleLabel: 'LSC Interpreter (Sign Language)',
    lscToggleDesc:
      'Opens a floating Colombian Sign Language (LSC) interpreter panel.',
    resetButton: 'Reset settings',
  },
  auth: {
    modalTitleSignIn: 'Sign in to My Financial Plan',
    modalTitleSignUp: 'Create free account',
    modalSubtitle:
      'Save your simulations, compare lenders, and reload your plan anytime.',
    tabSignIn: 'Sign in',
    tabSignUp: 'Create account',
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. Alex Rivera',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 6 characters',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    submitSignIn: 'Sign in',
    submitSignUp: 'Create my account',
    submitting: 'Processing...',
    closeAria: 'Close sign-in dialog',
    modeBadgeSupabase: 'Connected to Supabase Auth',
    modeBadgeLocal: 'Persistent local session (Supabase-ready)',
    errorInvalidEmail: 'Enter a valid email address.',
    errorPasswordLength: 'Password must be at least 6 characters.',
    errorWrongCredentials: 'Incorrect email or password.',
    errorEmailExists: 'An account with this email already exists.',
    successSignUpConfirm:
      'Account created. Check your email to confirm access.',
    forgotPasswordLink: 'Forgot your password?',
    resetPasswordTitle: 'Reset your password',
    resetPasswordSubtitle:
      'Enter your email address and we will send you a secure link to reset your password.',
    resetSubmitButton: 'Send recovery link',
    backToSignIn: '← Back to Sign in',
    resetEmailSentSuccess:
      'Done! If an account exists for that email, we sent a password reset link. Check your inbox or spam folder.',
    resetLocalModeNotice:
      'You are using local browser mode (no email server connected). You can create a new local account in this browser or connect Supabase Auth for email resets.',
    newPasswordTitle: 'Set your new password',
    newPasswordSubtitle:
      'Your recovery link was verified. Enter a new password with at least 6 characters.',
    newPasswordLabel: 'New password',
    newPasswordSubmit: 'Save new password',
    newPasswordSuccess: 'Password updated! You can now continue using your account.',
  },
  myPlan: {
    saveButton: 'Save to My Plan',
    saveDialogTitle: 'Save scenario to My Plan',
    planNameLabel: 'Scenario name',
    planNamePlaceholderCalculator: 'e.g. Chase Card 12-month payoff',
    planNamePlaceholderDebt: 'e.g. Avalanche Debt-Free 2026',
    planNamePlaceholderOps: 'e.g. Colombia OPS $6M vs. Payroll',
    planNamePlaceholderRadiography: 'e.g. Household Budget December 2026',
    planNamePlaceholderSaveVsDebt: 'e.g. $2,500 Bonus: 4.5% HYSA vs 22% Card',
    planNamePlaceholderSelfBenefits: 'e.g. Freelance Reserves 2026 (1 mo gap)',
    planNamePlaceholderAmazonVsLocal: 'e.g. Headphones Amazon $149 USD vs Local Store',
    confirmSave: 'Save scenario',
    cancelSave: 'Cancel',
    savedFeedback: 'Scenario saved to My Plan!',
    viewInMyPlan: 'View in My Plan',
    badge: 'My Financial Plan',
    title: 'Your saved scenarios and payoff plans',
    subtitle:
      'Reload any calculation in one click to compare lenders, adjust rates, or track your progress.',
    guestNoticeTitle: 'Saving locally in this browser',
    guestNoticeBody:
      'Sign in or create a free account to link your saved plans to your profile.',
    openAuthButton: 'Sign in / Create account',
    signedInAs: 'Signed in as:',
    emptyTitle: 'No saved scenarios yet',
    emptyBody:
      'Use any of our calculators and click "Save to My Plan" to keep and compare them here.',
    goToCalculator: 'Open Loan Calculator',
    goToDebtPayoff: 'Open Debt Payoff',
    goToOpsVsPayroll: 'Open OPS vs. Payroll',
    goToRadiography: 'Open Expense X-Ray',
    goToSaveVsDebt: 'Open Save vs. Debt',
    goToSelfBenefits: 'Open Freelance Reserves',
    goToAmazonVsLocal: 'Open Amazon USA vs. Colombia',
    typeCalculator: 'Loan Calculator',
    typeDebtPayoff: 'Debt Payoff',
    typeOpsVsPayroll: 'OPS vs. Payroll',
    typeExpenseRadiography: 'Expense X-Ray',
    typeSaveVsDebt: 'Save vs. Pay Debt',
    typeSelfBenefits: 'Freelance Reserves',
    typeAmazonVsLocal: 'Amazon USA vs. Colombia',
    entityRateLabel: 'Lender / Rate',
    currencyLabel: 'Currency',
    savedOnLabel: 'Saved',
    loadButton: 'Load into simulator',
    deleteButton: 'Delete',
    deleteAria: (name) => `Delete scenario ${name}`,
    metricMonthlyPayment: 'Est. payment',
    metricTotalInterest: 'Interest',
    metricDebtFreeIn: 'Debt-free in',
    metricInterestSaved: 'Interest saved',
    metricOpsNet: 'OPS take-home',
    metricPayrollReal: 'Payroll real value',
    metricFreeSurplus: 'Free cash / mo',
    metricAnnualLeak: 'Annual leak',
    metricSavingsNetGain: 'Net savings yield',
    metricDebtInterestSaved: 'Debt interest avoided',
    metricSelfReserveMonthly: 'Monthly reserves',
    metricSpendableSalary: 'Spendable pay',
    metricAmazonTotalCop: 'Amazon USA total',
    metricLocalTotalCop: 'Local store total',
    monthsSuffix: 'months',
    syncingLabel: 'Syncing plans with the cloud...',
    cloudSyncedBadge: 'Synced with Supabase',
    localBackupBadge: 'Saved locally in browser',
    printAllButton: 'Download / Print Plan (PDF)',
    printSingleButton: 'Print / PDF',
    printSingleAria: (name) => `Download or print scenario ${name} as PDF`,
    printReportBrand: 'Sin Letra Pequeña — comprainteligente.me',
    printReportTitle: 'Personal Financial Scenarios Report',
    printReportGeneratedLabel: 'Generated on',
    printReportUserLabel: 'Account / Session',
    printReportGuestUser: 'Local browser session',
    printColScenario: 'Scenario',
    printColType: 'Simulation',
    printColEntityRate: 'Lender / Rate',
    printColTerm: 'Term',
    printColPayment: 'Est. payment',
    printColInterest: 'Total interest',
    printColSavings: 'Projected savings',
    printNoSavings: 'No extra payment',
    printAmountLabel: 'Amount',
    printStrategyLabel: 'Strategy',
    printOpsOfferLabel: 'OPS Offer',
    printPayrollOfferLabel: 'Payroll Offer',
    printRadiographyIncomeLabel: 'Net income',
    printSaveVsDebtCapitalLabel: 'Capital compared',
    printSelfBenefitsIncomeLabel: 'Net freelance income',
    printAmazonVsLocalLabel: 'Amazon USA price',
    printFooterTitle: 'Educational note before signing:',
    printFooterBody:
      'These figures are educational simulations calculated with true compounding rate conversion. Before signing a loan or credit card agreement, always verify credit life insurance, monthly account maintenance fees, origination fees, and any mandatory add-on charges.',
  },
  legal: {
    closeAria: 'Close legal document',
    navAria: 'Legal documents and contact',
    lastUpdatedLabel: 'Last updated: December 2026',
    tabs: {
      privacy: 'Privacy',
      terms: 'Terms',
      affiliates: 'Transparency & Affiliates',
      about: 'About & Contact',
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle:
        'Clear disclosure of how Sin Letra Pequeña (comprainteligente.me) handles account data, browser storage, analytics, and future ad cookies.',
      sections: [
        {
          heading: '1. Account data and saved plans (Supabase)',
          body: 'You can use every calculator, glossary entry, and guide without creating an account. If you choose to sign in to "My Plan", your email, name, and saved scenarios are stored securely via Supabase with user-scoped access. In guest mode, saved scenarios stay only in your own browser localStorage.',
        },
        {
          heading: '2. What we never do with your data',
          body: 'We are not a lender, we never run credit bureau pulls, we do not ask for national ID or bank account numbers, and we never sell your personal information to third-party lead brokers.',
        },
        {
          heading: '3. Web analytics, third-party cookies, and Google AdSense',
          body: 'To understand aggregate site usage and keep this platform free, we may use privacy-conscious analytics and ad networks such as Google AdSense (declared in /ads.txt). Google and its partners may use cookies to serve ads based on prior visits to this or other websites. You can set your cookie preference below or manage ad personalization in Google Ads Settings.',
        },
      ],
      preferencesTitle: 'Cookie & advertising preferences',
      preferencesSubtitle:
        'Choose how your privacy preference is stored in this browser:',
      preferenceEssentialLabel: 'Essential storage only (session, language, and accessibility)',
      preferenceAllLabel: 'Allow analytics and future personalized ads (Google AdSense)',
      preferenceSavedText: 'Preference saved in this browser.',
      adSettingsLinkLabel: 'Manage preferences in Google Ads Settings',
    },
    terms: {
      title: 'Terms & Conditions',
      subtitle:
        'Educational scope and usage terms for the tools published on comprainteligente.me.',
      sections: [
        {
          heading: '1. Educational and informational purpose only',
          body: 'Sin Letra Pequeña is an independent educational platform. All loan calculators, debt payoff simulations, glossary entries, and blog articles are strictly informational.',
        },
        {
          heading: '2. Reference rates and lender-specific fees',
          body: 'Sample institution rates shown in the simulator are reference benchmarks and may vary by credit score, term, or lender policy. Always verify origination fees, credit insurance, and account charges with your lender before signing.',
        },
        {
          heading: '3. No financial advice or credit offer',
          body: 'Calculations use standard fixed-payment amortization and exponential rate conversion and do not constitute loan approval, personalized financial advice, or a binding offer.',
        },
      ],
    },
    affiliates: {
      title: 'Transparency & Affiliate Policy',
      subtitle:
        'How Sin Letra Pequeña stays free without selling loans or hiding fine print.',
      sections: [
        {
          heading: '1. Recommended resources and affiliate links',
          body: 'In editorial blocks such as "Recommended Resources & Books", links to books or verified educational tools may include affiliate tags (marked with rel="nofollow sponsored noopener noreferrer"). Purchases made through those links may earn a small commission at zero extra cost to you.',
        },
        {
          heading: '2. Zero impact on math or rankings',
          body: 'No lender or affiliate partner can pay to alter our rate conversions, Avalanche/Snowball payoff order, or calculator outputs.',
        },
      ],
    },
    about: {
      title: 'About Us & Contact',
      subtitle:
        'Plain-language financial education built to make borrowing and debt payoff transparent.',
      sections: [
        {
          heading: 'Our mission',
          body: 'Sin Letra Pequeña (comprainteligente.me) translates complex bank math into everyday clarity so anyone can see the true cost of credit before signing.',
        },
        {
          heading: 'Direct contact',
          body: 'Spotted a bug, want to suggest a guide, or have a privacy question? Reach out directly by email or use the form below.',
        },
      ],
      contactTitle: 'Write to us directly',
      contactEmailLabel: 'Email:',
      contactEmail: 'contacto@comprainteligente.me',
      formNameLabel: 'Your name',
      formNamePlaceholder: 'e.g. Alex Rivera',
      formEmailLabel: 'Your email',
      formEmailPlaceholder: 'you@example.com',
      formMessageLabel: 'Message',
      formMessagePlaceholder: 'Tell us how we can help or what topic you would like covered...',
      formSubmitButton: 'Send suggestion or message',
      formSubmittingButton: 'Sending...',
      formSentNotice:
        'Your email app has been opened to contacto@comprainteligente.me. You can also write directly to that address anytime.',
      formSentSupabaseNotice:
        'Thank you! Your suggestion has been received in our mailbox and we will review it soon.',
      formFallbackEmailPrompt: 'Prefer sending an email directly?',
      formErrorNotice:
        'We could not submit your message right now. Please write directly to contacto@comprainteligente.me.',
    },
  },
  lsc: {
    regionAriaLabel: 'Colombian Sign Language (LSC) interpreter window',
    windowTitle: 'LSC Interpreter',
    sectionBadge: 'Current section',
    glossaryBadge: 'Glossary term',
    blogBadge: 'Blog guide',
    minimizeAria: 'Minimize LSC interpreter window',
    expandAria: 'Expand LSC interpreter window',
    theaterEnableAria: 'Expand LSC window to theater size (520px)',
    theaterDisableAria: 'Return LSC window to standard size',
    closeAria: 'Close LSC interpreter',
    minimizedHint: 'Tap to expand LSC video',
    backToSectionButton: 'View section explanation',
    durationLabel: 'Est. duration:',
    productionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta sección',
    blogProductionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta guía',
    openButton: 'Ver interpretación en LSC',
    activeButton: 'LSC interpreter active',
    blogHeaderBoxTitle: 'Colombian Sign Language (LSC) Support',
    blogHeaderBoxSubtitle:
      'Open the LSC interpreter synced with any financial guide you read, without covering the article text.',
    inlineRegionAriaLabel:
      'Integrated Colombian Sign Language interpreter panel for this guide',
    dockFloatingButton: 'Open floating window',
    closeInlineAria: 'Hide LSC panel',
  },
  opsVsPayroll: {
    badge: 'Colombia Real Take-Home · COP',
    title: 'Colombia OPS vs. Payroll Calculator (No Fine Print)',
    subtitle:
      'See how much cash actually stays in your pocket after mandatory PILA contributions on an OPS contractor agreement versus a formal payroll contract with statutory benefits.',
    modeLabel: 'Which offer are you evaluating?',
    modeOpsButton: 'I have an OPS contractor offer',
    modePayrollButton: 'I have a Payroll offer',
    amountLabelOps: 'Monthly gross OPS fee (COP)',
    amountLabelPayroll: 'Monthly gross Payroll salary (COP)',
    amountPlaceholder: '0',
    quickExampleButton: 'Try example ($ 5.000.000 COP)',
    clearButton: 'Clear',
    presets: [
      { label: '$ 3M COP', amount: 3_000_000 },
      { label: '$ 5M COP', amount: 5_000_000 },
      { label: '$ 8M COP', amount: 8_000_000 },
      { label: '$ 12M COP', amount: 12_000_000 },
    ],
    arlLabel: 'ARL occupational risk level (applies to OPS)',
    arlAria: 'Select ARL risk level for OPS contractor',
    arlLevels: {
      I: 'Level I · Minimal risk (0.522% — office / remote)',
      II: 'Level II · Low risk (1.044% — retail / logistics)',
      III: 'Level III · Medium risk (2.436% — manufacturing)',
      IV: 'Level IV · High risk (4.350% — transport / construction)',
      V: 'Level V · Maximum risk (6.960% — heights / mining)',
    },
    smmlvNote: (formattedSmmlv) =>
      `Colombia 2026 reference: 1 SMMLV = ${formattedSmmlv} COP. If 40% of your OPS fee falls below 1 SMMLV, mandatory PILA contributions still use 1 SMMLV as the minimum base.`,
    emptyTitle: 'Enter a monthly amount in COP to uncover the fine print',
    emptySubtitle:
      'Type your offer in Colombian pesos or tap the quick example button to compare OPS vs. Payroll take-home pay side by side.',
    verdictBadge: 'No Fine Print Verdict',
    verdictOpsTitle: (formattedOpsGross, formattedPayrollGross) =>
      `An OPS fee of ${formattedOpsGross} equals a Payroll salary of ${formattedPayrollGross}`,
    verdictOpsSubtitle: (formattedNetOps, formattedSameNominalDiff) =>
      `After Health, Pension, and ARL, your real OPS pocket pay is ${formattedNetOps}/mo. If that exact gross amount were a Payroll contract, it would deliver ${formattedSameNominalDiff}/mo more in total value.`,
    verdictPayrollTitle: (formattedPayrollGross, formattedOpsGross) =>
      `To match a ${formattedPayrollGross} Payroll offer, you must invoice ${formattedOpsGross} in OPS`,
    verdictPayrollSubtitle: (
      formattedRealPayroll,
      premiumPct,
      formattedSameNominalDiff,
    ) =>
      `Including net salary, prima, cesantías, interest, and paid vacation, that Payroll package is worth ${formattedRealPayroll}/mo. An OPS offer needs ~${premiumPct}% more gross pay just to break even (or you lose ${formattedSameNominalDiff}/mo at the same nominal figure).`,
    sameNominalBannerTitle: 'What if both contracts offer the exact same nominal amount?',
    sameNominalBannerBody: (
      formattedAmount,
      formattedOpsNet,
      formattedPayrollReal,
      formattedDiff,
      formattedYearlyDiff,
    ) =>
      `At ${formattedAmount} gross/mo, OPS leaves ${formattedOpsNet} in your pocket, while Payroll delivers ${formattedPayrollReal}/mo in real value. Payroll beats OPS by ${formattedDiff} every month (${formattedYearlyDiff} per year).`,
    opsCardBadgeOffer: 'Your current offer',
    opsCardBadgeEquivalent: 'Equivalent OPS invoice',
    opsCardTitle: 'OPS Contractor Agreement',
    opsGrossLabel: 'Monthly gross fee',
    opsIbcLabel: 'Mandatory IBC base (40% of gross)',
    opsIbcFloorWarning: (formattedSmmlv) =>
      `Minimum floor applied: 1 SMMLV (${formattedSmmlv}). PILA is calculated on this floor even though 40% is lower.`,
    opsHealthLabel: 'Mandatory Health (12.5% of IBC)',
    opsPensionLabel: 'Mandatory Pension (16% of IBC)',
    opsArlLabel: (level, rateLabel) => `ARL Level ${level} (${rateLabel} of IBC)`,
    opsTotalPilaLabel: 'Total monthly PILA contribution',
    opsNetPocketLabel: 'Real monthly take-home pay',
    opsNetPocketHint: (retentionPct) =>
      `Effective social security deduction: ${retentionPct}% of gross fee (excluding potential withholding tax or local ICA).`,
    payrollCardBadgeOffer: 'Your current offer',
    payrollCardBadgeEquivalent: 'Equivalent Payroll salary',
    payrollCardTitle: 'Formal Payroll Contract (Nómina)',
    payrollGrossLabel: 'Monthly gross base salary',
    payrollEmployeeDeductionsTitle: 'Employee deductions',
    payrollHealthLabel: 'Health contribution (4% of salary)',
    payrollPensionLabel: 'Pension contribution (4% of salary)',
    payrollNetMonthlyLabel: 'Monthly net cash to your bank account (92%)',
    payrollBenefitsTitle: 'Employer-paid statutory benefits (monthly equivalent)',
    payrollPrimaLabel: 'Service bonus — Prima (8.33%)',
    payrollCesantiasLabel: 'Severance — Cesantías (8.33%)',
    payrollInteresesLabel: 'Interest on severance (1%)',
    payrollVacacionesLabel: 'Paid vacation accrual (4.17%)',
    payrollTotalBenefitsLabel: 'Total monthly benefits (+21.83%)',
    payrollRealValueLabel: 'True monthly economic package',
    payrollRealValueHint:
      'Combines your monthly bank take-home pay plus prorated Colombian statutory benefits.',
    transparencyNote:
      'Educational reference for Colombia (excludes transport allowance, income withholding tax, Solidarity Pension Fund for IBC >= 4 SMMLV, and paid sick-leave differences). Use as a clear benchmark before negotiating.',
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share this OPS vs. Payroll comparison via WhatsApp',
    whatsappMessage: ({
      modeLabel,
      arlLevel,
      opsGross,
      opsNet,
      payrollGross,
      payrollNet,
      payrollReal,
    }) =>
      [
        'Colombia OPS vs. Payroll comparison on Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Scenario: ${modeLabel} (ARL Level ${arlLevel})`,
        `• OPS invoicing ${opsGross}: ${opsNet} net take-home after PILA`,
        `• Equivalent Payroll base salary ${payrollGross}:`,
        `  - Monthly net cash: ${payrollNet}`,
        `  - True monthly value incl. benefits: ${payrollReal}/mo`,
        '',
        'Check your real take-home pay here: https://comprainteligente.me/ops-vs-nomina',
      ].join('\n'),
  },
  expenseRadiography: {
    badge: '50/30/20 Rule · Cash-Flow X-Ray',
    title: 'Expense X-Ray: Where Does My Money Go?',
    subtitle:
      'Group your monthly spending into Essentials, Debt Commitments, and Lifestyle / Small Leaks to see your true free cash flow and 12-month leak projection.',
    incomeLabel: 'Your net take-home pay',
    incomePlaceholder: '0',
    frequencyLabel: 'Pay cycle',
    frequencyMonthly: 'Monthly',
    frequencyBiweekly: 'Biweekly (× 2)',
    biweeklyCalculatedHint: (formattedMonthly) =>
      `Equals ${formattedMonthly} net per month.`,
    currencySelectAria: 'Change currency for expense X-ray',
    loadExampleButton: 'Load typical example',
    clearAllButton: 'Clear all',
    emptyTitle: 'Enter your net income and monthly expenses to run the X-ray',
    emptySubtitle:
      'Start clean at $0 or load a realistic sample budget to reveal your monthly surplus and annual spending leaks.',
    distributionTitle: 'Visual breakdown of your monthly net income',
    distributionRuleHint: 'Reference guide: 50% Essentials · 30% Lifestyle · 20% Debt & Savings',
    freeSurplusLegend: 'Free cash',
    deficitLegend: 'Monthly deficit',
    diagnosticFreeTitle: (formattedAmount) =>
      `You have ${formattedAmount} free each month`,
    diagnosticFreeSubtitle: (surplusPct) =>
      `That is ${surplusPct}% of your net income. Send it straight toward debt payoff or automate your emergency fund.`,
    diagnosticZeroTitle: 'Breaking even: you spend every dollar you earn ($0 left)',
    diagnosticZeroSubtitle:
      'You are not in deficit yet, but any surprise bill will push you onto a credit card. Audit your small leaks first.',
    diagnosticDeficitTitle: (formattedDeficit) =>
      `Alert: you are running a ${formattedDeficit} monthly deficit`,
    diagnosticDeficitSubtitle:
      'You are spending more than comes in. Trim dining out, subscriptions, and daily impulse buys before taking on any new payments.',
    cardTotalSpentLabel: 'Total monthly spending',
    cardTotalSpentSub: (pctOfIncome) => `Consumes ${pctOfIncome}% of your net income`,
    cardFreeCashLabel: 'True monthly free cash',
    cardDeficitCashLabel: 'Monthly shortfall (deficit)',
    cardAnnualLeakLabel: 'Annual lifestyle & small leaks',
    cardAnnualLeakSub: (formattedMonthly) =>
      `${formattedMonthly}/mo × 12 months on lifestyle & daily treats`,
    transferSurplusButton: 'Send this surplus to Debt Payoff',
    transferSurplusDisabledHint:
      'You need a positive free surplus above $0 to send as an extra payment to Debt Payoff.',
    shareWhatsappButton: 'Share diagnosis via WhatsApp',
    shareWhatsappAria: 'Share my Expense X-Ray diagnosis via WhatsApp',
    groupMeta: {
      essentials: {
        title: 'Essentials (Needs)',
        subtitle: 'Housing, utilities, groceries, transit, and healthcare.',
        benchmarkLabel: 'Target ≤ 50%',
      },
      debts: {
        title: 'Debts & Commitments',
        subtitle: 'Credit card payments, personal loans, and payroll deductions.',
        benchmarkLabel: 'Target ≤ 20%',
      },
      lifestyle: {
        title: 'Lifestyle & Small Leaks',
        subtitle: 'Dining out, delivery, subscriptions, coffee, and impulse buys.',
        benchmarkLabel: 'Target ≤ 30%',
      },
    },
    ofIncomeSuffix: '% of income',
    amountInputAria: (itemLabel) => `Monthly amount for ${itemLabel}`,
    removeCustomItemAria: (itemLabel) => `Remove item ${itemLabel}`,
    addItemButton: '+ Add item',
    addItemPlaceholder: 'Expense name (e.g. Gym, Pet care)',
    addItemConfirm: 'Add',
    addItemCancel: 'Cancel',
    defaultItems: [
      {
        id: 'rent',
        group: 'essentials',
        label: 'Rent / Mortgage',
        exampleAmount: 1_350,
      },
      {
        id: 'utilities',
        group: 'essentials',
        label: 'Utilities (water, power, internet)',
        exampleAmount: 180,
      },
      {
        id: 'groceries',
        group: 'essentials',
        label: 'Groceries / Food',
        exampleAmount: 520,
      },
      {
        id: 'transport',
        group: 'essentials',
        label: 'Transit / Gas',
        exampleAmount: 240,
      },
      {
        id: 'health-edu',
        group: 'essentials',
        label: 'Health / Education',
        exampleAmount: 160,
      },
      {
        id: 'cards',
        group: 'debts',
        label: 'Credit card payments',
        exampleAmount: 220,
      },
      {
        id: 'loans',
        group: 'debts',
        label: 'Personal / Auto loans',
        exampleAmount: 280,
      },
      {
        id: 'payroll-deductions',
        group: 'debts',
        label: 'Payroll-deducted loans',
        exampleAmount: 0,
      },
      {
        id: 'dining-delivery',
        group: 'lifestyle',
        label: 'Dining out / Delivery',
        exampleAmount: 220,
        isAntExpense: true,
      },
      {
        id: 'subscriptions',
        group: 'lifestyle',
        label: 'Subscriptions (streaming, apps)',
        exampleAmount: 75,
        isAntExpense: true,
      },
      {
        id: 'treats-coffee',
        group: 'lifestyle',
        label: 'Coffee / Treats / Daily spending',
        exampleAmount: 140,
        isAntExpense: true,
      },
    ],
    exampleIncome: '3800',
    transparencyNote:
      'The 50/30/20 rule is a flexible benchmark: in high-rent cities essentials often exceed 50%. What matters most is measuring your honest monthly free cash flow.',
    whatsappMessage: ({
      monthlyIncome,
      totalSpent,
      freeOrDeficitLine,
      essentialsTotal,
      debtsTotal,
      lifestyleTotal,
      annualLeak,
    }) =>
      [
        'My Expense X-Ray on Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Monthly net income: ${monthlyIncome}`,
        `• Total spent: ${totalSpent}`,
        `• ${freeOrDeficitLine}`,
        `• Essentials: ${essentialsTotal} | Debts: ${debtsTotal} | Lifestyle & leaks: ${lifestyleTotal}`,
        `• Annualized lifestyle & small leaks: ${annualLeak}/yr`,
        '',
        'Run your free X-ray here: https://comprainteligente.me/radiografia-gastos',
      ].join('\n'),
  },
  saveVsDebt: {
    badge: 'Smart Money Math · APR',
    title: 'Save vs. Pay Off Debt Simulator',
    subtitle:
      'Have a bonus, tax refund, or monthly extra cash while carrying debt? See whether parking it in high-yield savings beats paying down debt principal.',
    modeLabel: 'How are you deploying this money?',
    modeLumpSum: 'One-time lump sum (bonus / savings)',
    modeMonthly: 'Monthly recurring contribution',
    amountLabelLumpSum: 'Cash available today',
    amountLabelMonthly: 'Monthly amount to allocate',
    amountPlaceholder: '0',
    currencySelectAria: 'Change currency for Save vs. Pay Debt simulator',
    loadExampleButton: 'Load typical example ($2,500)',
    clearButton: 'Clear',
    exampleAmount: '2500',
    savingsRateLabel: 'Savings / CD annual yield (%)',
    savingsPresets: [
      { label: 'High-Yield Savings ~11% (CO ref)', rate: 11 },
      { label: 'CD / Money Market ~4.5%', rate: 4.5 },
      { label: 'Treasury / Vault ~4.0%', rate: 4 },
    ],
    debtRateLabel: 'Active debt annual rate (%)',
    debtPresets: [
      { label: 'Credit Card ~25%', rate: 25 },
      { label: 'Personal Loan ~18.5%', rate: 18.5 },
      { label: 'Low-rate Student / Auto ~6%', rate: 6 },
    ],
    monthsLabel: 'Comparison horizon',
    monthsPresets: [6, 12, 24, 36, 48, 60],
    monthPlural: 'months',
    emptyTitle: 'Enter an amount to uncover the true net return',
    emptySubtitle:
      'Type how much cash you have (or load the sample) to compare saving after withholding tax against paying down high-interest debt.',
    verdictBadge: 'No Fine Print Verdict',
    verdictPayDebtTitle: (formattedLoss, savingsRate, debtRate) =>
      `No fine print: you lose ${formattedLoss} net by saving at ${savingsRate}% while owing at ${debtRate}%`,
    verdictPayDebtSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `Your savings earn ${formattedSavingsNet} net (after 4% yield withholding), while that same debt costs ${formattedDebtSaved} in interest. Paying down debt delivers a guaranteed, tax-free return.`,
    verdictSaveTitle: (formattedGain, debtRate) =>
      `No fine print: saving puts you ${formattedGain} net ahead of a ${debtRate}% debt`,
    verdictSaveSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `Your net savings yield (${formattedSavingsNet}) beats the debt interest cost (${formattedDebtSaved}). In this low-rate debt case, keeping your money invested wins mathematically.`,
    verdictTieTitle: 'Mathematical tie between saving and paying debt',
    verdictTieSubtitle:
      'Your net after-withholding savings return nearly matches the interest cost of your debt.',
    scenarioABadge: 'Scenario A · Save',
    scenarioATitle: 'Keep in High-Yield Savings / CD',
    scenarioAContributedLabel: 'Total cash contributed',
    scenarioAGrossYieldLabel: 'Gross compound yield',
    scenarioAWithholdingLabel: 'Ref. yield withholding (4%)',
    scenarioANetYieldLabel: 'Net take-home yield',
    scenarioAFinalBalanceLabel: 'Net ending balance',
    scenarioBBadge: 'Scenario B · Pay Debt',
    scenarioBTitle: 'Put cash straight toward debt principal',
    scenarioBAppliedLabel: 'Principal paid down',
    scenarioBDebtRateLabel: 'Debt annual rate',
    scenarioBInterestSavedLabel: 'Interest charges avoided',
    scenarioBTotalBenefitLabel: 'Total value freed (principal + interest)',
    scenarioBHint:
      'Every dollar paid toward principal stops compounding against you — equivalent to a guaranteed, risk-free return at your debt APR.',
    transparencyNote:
      'Educational note: applies a referential 4% withholding on financial yields (Colombia standard benchmark). Always keep a starter emergency cushion before putting every last dollar into debt.',
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share Save vs. Pay Off Debt simulation via WhatsApp',
    whatsappMessage: ({
      modeLabel,
      capitalFormatted,
      months,
      savingsRate,
      debtRate,
      savingsNetFormatted,
      debtSavedFormatted,
      verdictLine,
    }) =>
      [
        'Save vs. Pay Debt simulation on Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Mode: ${modeLabel} (${capitalFormatted} over ${months} months)`,
        `• Scenario A (Save at ${savingsRate}% - 4% withholding): +${savingsNetFormatted} net`,
        `• Scenario B (Pay debt at ${debtRate}%): ${debtSavedFormatted} interest avoided`,
        `• Verdict: ${verdictLine}`,
        '',
        'Run your own math here: https://comprainteligente.me/ahorrar-vs-deuda',
      ].join('\n'),
  },
  selfBenefits: {
    badge: 'Freelance & OPS · Money Pockets',
    title: 'Self-Benefits Planner for Independent Contractors',
    subtitle:
      'As an OPS contractor or freelancer, nobody pays your bonuses, paid time off, or dry spells between contracts. Calculate exactly what to move into buckets every month.',
    incomeLabel: 'Your net monthly income (after social security)',
    incomePlaceholder: '0',
    currencySelectAria: 'Change currency for Freelance Reserves planner',
    loadExampleButton: 'Load typical example ($ 4.500.000 COP)',
    clearButton: 'Clear',
    exampleAmount: '4500000',
    presets: [
      { label: '$ 2.5M', amount: 2_500_000 },
      { label: '$ 4.5M', amount: 4_500_000 },
      { label: '$ 7M', amount: 7_000_000 },
      { label: '$ 10M', amount: 10_000_000 },
    ],
    uncoveredMonthsLabel: 'Months without contract per year ("January Gap")',
    uncoveredMonthsOptions: [
      { months: 1, label: '1 month', workedHint: '11 worked months' },
      { months: 2, label: '2 months', workedHint: '10 worked months' },
      { months: 3, label: '3 months', workedHint: '9 worked months' },
    ],
    vacationDaysLabel: 'Paid time off days desired per year',
    vacationDaysPresets: [10, 15, 20, 30],
    daysSuffix: 'days',
    emptyTitle: 'Enter your net monthly income to build your 3 pockets',
    emptySubtitle:
      'Start at 0 or load the sample to see how much to automate into buckets every payday and how much is truly safe to spend.',
    summaryBadge: 'Your Automatic Payday Split',
    summaryReserveTitle: 'Total to transfer into benefit pockets',
    summaryReserveSub: (pct) =>
      `Move ${pct}% as soon as you get paid to fund your Bonus, Paid Vacation, and Contract Gap reserves.`,
    summarySpendableTitle: 'Your true safe-to-spend monthly pay',
    summarySpendableSub: (pct) =>
      `This is the ${pct}% you can comfortably spend on living costs and goals without starving your year.`,
    distributionTitle: 'How every monthly paycheck gets divided',
    spendableLegend: 'Safe to spend',
    primaCardTitle: 'Self-Bonus Pocket (Prima)',
    primaCardBadge: 'June & December',
    primaCardDesc:
      'Set aside 8.33% monthly to pay yourself half a month extra in June and half in December.',
    primaHalfYearLabel: (formattedHalfYear) =>
      `Semi-annual payout (Jun / Dec): ${formattedHalfYear}`,
    vacationCardTitle: 'Paid Vacation Pocket',
    vacationCardBadge: 'Guilt-free rest',
    vacationCardDesc: (days) =>
      `Prorated reserve so you can take ${days} paid days off per year without hurting your cash flow.`,
    vacationAnnualLabel: (formattedAnnual) =>
      `Annual rest fund: ${formattedAnnual}`,
    januaryGapCardTitle: 'Contract-Gap Pocket ("January Gap")',
    januaryGapCardBadge: 'Uncovered months',
    januaryGapCardDesc: (uncoveredMonths, workedMonths) =>
      `Spreads the cost of covering ${uncoveredMonths} uncovered ${uncoveredMonths === 1 ? 'month' : 'months'} across ${workedMonths} working months.`,
    januaryGapAnnualLabel: (formattedReserve) =>
      `Target gap cushion: ${formattedReserve}`,
    ofIncomeSuffix: '% of net',
    transparencyNote:
      'Practical tip: keep these 3 buckets in a separate high-yield savings pocket so your reserves earn interest while waiting for June, vacation, or January.',
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share Freelance Self-Benefits plan via WhatsApp',
    whatsappMessage: ({
      incomeFormatted,
      totalReserveFormatted,
      reservePct,
      spendableFormatted,
      spendablePct,
      primaFormatted,
      vacationFormatted,
      vacationDays,
      januaryGapFormatted,
      uncoveredMonths,
    }) =>
      [
        'My Freelance Self-Benefits Plan on Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Net monthly income: ${incomeFormatted}`,
        `• Total set aside into pockets: ${totalReserveFormatted}/mo (${reservePct}%)`,
        `  - Self-Bonus (8.33%): ${primaFormatted}/mo`,
        `  - Paid Vacation (${vacationDays} days): ${vacationFormatted}/mo`,
        `  - Contract Gap (${uncoveredMonths} ${uncoveredMonths === 1 ? 'month' : 'months'}): ${januaryGapFormatted}/mo`,
        `• Safe-to-spend monthly salary: ${spendableFormatted}/mo (${spendablePct}%)`,
        '',
        'Plan your contractor pockets here: https://comprainteligente.me/autoprestaciones',
      ].join('\n'),
  },
  amazonVsLocal: {
    badge: 'Smart Shopping Colombia · USD vs. COP',
    title: 'Amazon USA vs. Colombia Local Store',
    subtitle:
      'Calculate the real landed cost in Colombian Pesos (COP) under Colombia’s express import rules (free shipping from $35 USD, 0% VAT & duty up to $200 USD, or CIF tariff + VAT over $200 USD) versus buying locally in cash or installments.',
    amazonPriceLabel: 'Product price on Amazon USA (USD)',
    amazonPricePlaceholder: '0',
    trmLabel: 'Editable exchange rate / TRM (COP per 1 USD)',
    trmPlaceholder: '4350',
    trmHint: 'Adjust the FX rate to match your card issuer or today’s official TRM.',
    shippingLabel: 'Estimated international shipping (USD)',
    shippingAutoFreeHint:
      'Orders from $35 USD qualify for eligible Free Shipping to Colombia ($0 USD). Edit if the seller charges freight.',
    shippingUnder35Hint:
      'Below $35 USD, Amazon typically charges international shipping (~$15 USD ref.). Still exempt from VAT and tariff under $200 USD.',
    shippingOver200Hint:
      'Above $200 USD, eligible items keep $0 USD shipping (or adjust freight), while customs applies tariff and VAT on the CIF value.',
    localPriceLabel: 'Local store price in Colombia (COP)',
    localPricePlaceholder: '0',
    localPaymentLabel: 'How would you pay in Colombia?',
    localOptionCash: 'Cash / 1 payment',
    localOption12: '12 installments',
    localOption24: '24 installments',
    localEaLabel: 'Local card or loan interest rate (% E.A. / APR)',
    localEaPresets: [
      { label: '0% interest-free', rate: 0 },
      { label: '18.5% Personal loan', rate: 18.5 },
      { label: '25% Credit card', rate: 25 },
      { label: '28.5% High card', rate: 28.5 },
    ],
    loadExampleButton: 'Try example ($149 USD vs. $ 950,000 COP)',
    clearButton: 'Clear',
    exampleAmazonUsd: '149',
    exampleLocalCop: '950000',
    quickPresets: [
      { label: '< $35 USD ($28 vs $ 210k)', usd: '28', localCop: '210000' },
      { label: 'Tax-free ($149 vs $ 950k)', usd: '149', localCop: '950000' },
      { label: '> $200 USD ($320 vs $ 1.75M)', usd: '320', localCop: '1750000' },
    ],
    tierUnder35Badge: 'Tier < $35 USD · Shipping added + 0% import taxes',
    tierUnder35Desc:
      'Below the $35 USD free-shipping minimum, so estimated international shipping applies, while staying exempt from VAT and tariff under $200 USD.',
    tierExemptBadge: 'Tier $35 – $200 USD · Free Shipping + 0% VAT & 0% Tariff',
    tierExemptDesc:
      'Colombia import sweet spot: eligible Amazon Free Shipping plus full 0% VAT and 0% Tariff exemption for urgent courier shipments up to $200 USD.',
    tierOver200Badge: 'Tier > $200 USD · Reference Tariff (10%) + VAT (19%)',
    tierOver200Desc:
      'Exceeds the $200 USD FOB threshold: Colombian customs estimates 10% reference tariff on CIF plus 19% VAT on (CIF + Tariff) to prevent customs surprises.',
    emptyTitle: 'Enter the Amazon USA USD price and local COP price to compare',
    emptySubtitle:
      'Type the USD price, adjust today’s TRM exchange rate, and compare against buying locally in cash or financed across 12 or 24 installments.',
    verdictBadge: 'Smart Shopping Verdict',
    verdictAmazonTitle: (formattedSavings) =>
      `You save ${formattedSavings} importing from Amazon USA`,
    verdictAmazonSubtitle: (formattedAmazonCop, formattedLocalCop, paymentLabel) =>
      `Estimated landed cost in Colombia is ${formattedAmazonCop}, compared to ${formattedLocalCop} locally (${paymentLabel}).`,
    verdictAmazonCloseCallNote:
      'Honest note: the margin is narrow — weigh whether immediate local warranty in Colombia is worth the small difference.',
    verdictLocalTitle: (formattedExtra) =>
      `Better to buy locally (${formattedExtra} cheaper with local warranty / lower taxes)`,
    verdictLocalSubtitleOver200: (formattedAmazonCop, formattedTaxesCop, formattedLocalCop) =>
      `Above $200 USD, ${formattedTaxesCop} in estimated customs taxes push your import total to ${formattedAmazonCop}, more expensive than ${formattedLocalCop} locally.`,
    verdictLocalSubtitleStandard: (formattedAmazonCop, formattedLocalCop) =>
      `Importing would cost ${formattedAmazonCop}, while buying locally costs ${formattedLocalCop} with direct local warranty.`,
    verdictTieTitle: 'Tie on price: buying locally wins for immediate warranty',
    verdictTieSubtitle:
      'The landed import cost virtually matches the local store price, so same-day pickup and local warranty tip the scale.',
    amazonCardBadge: 'Scenario A · Amazon USA',
    amazonCardTitle: 'Simplified Colombia import breakdown',
    amazonProductRow: 'Product price (FOB)',
    amazonShippingRow: 'Estimated international shipping',
    amazonFreeShippingTag: 'Free Shipping ($0)',
    amazonCifRow: 'Customs CIF value (Product + Shipping)',
    amazonTariffRow: 'Reference tariff (10% of CIF)',
    amazonVatRow: 'Import VAT (19% of CIF + Tariff)',
    amazonExemptTag: 'Exempt 0%',
    amazonTotalUsdRow: 'Estimated total in USD',
    amazonTotalCopLabel: 'Real landed cost in Colombian Pesos (COP)',
    localCardBadge: 'Scenario B · Colombia Local Store',
    localCardTitle: 'Local price (cash vs. installments)',
    localCashRow: 'Cash price (1 payment)',
    local12MonthsRow: 'Financed in 12 installments',
    local24MonthsRow: 'Financed in 24 installments',
    localInstallmentDetail: (formattedMonthly, formattedInterest) =>
      `${formattedMonthly}/mo · ${formattedInterest} in interest`,
    localSelectedTotalLabel: 'Compared total for your payment method',
    localSelectedExtraInterestHint: (formattedInterest) =>
      `Includes ${formattedInterest} in extra interest compared to paying cash.`,
    searchBlockBadge: 'Direct Search on Amazon USA',
    searchBlockTitle: 'Verify live USD pricing and Free Shipping eligibility to Colombia',
    searchBlockSubtitle:
      'Search the exact product on Amazon US before deciding. Check the listing for "FREE Shipping to Colombia" and any estimated import fees deposit.',
    searchInputLabel: 'What product do you want to search on Amazon USA?',
    searchInputPlaceholder: 'e.g. Sony WH-1000XM5 headphones, Kindle, 1TB SSD...',
    searchButtonLabel: 'Search on Amazon USA',
    searchGeneralButtonLabel: 'Browse Amazon USA',
    searchQuickChips: [
      'Kindle Paperwhite',
      'Sony Bluetooth Headphones',
      '1TB NVMe SSD',
      'Mechanical Keyboard',
    ],
    affiliateDisclosureTitle: 'Affiliate transparency notice:',
    affiliateDisclosureBody:
      'This section supports an official Amazon Associates tag (configured via environment / OneLink). If you purchase through this link, Sin Letra Pequeña may earn a commission at zero extra cost to you. It never alters exchange rates, tax math, or verdicts.',
    transparencyNote:
      'Educational customs note: Colombia’s 0% VAT and 0% tariff exemption applies to non-commercial courier shipments with FOB value up to $200 USD (max 6 units of the same kind). Above $200 USD, actual tariff rates vary by HS code (10% is a standard reference; some electronics have specific rules). Also check your card’s FX markup.',
    shareWhatsappButton: 'Share via WhatsApp',
    shareWhatsappAria: 'Share Amazon USA vs. Colombia comparison via WhatsApp',
    whatsappMessage: ({
      amazonUsd,
      trm,
      amazonTotalCop,
      localTotalCop,
      localModeLabel,
      verdictLine,
    }) =>
      [
        'Amazon USA vs. Colombia Comparison on Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Amazon USA item: ${amazonUsd} (FX ${trm})`,
        `• Landed cost in Colombia: ${amazonTotalCop}`,
        `• Local store (${localModeLabel}): ${localTotalCop}`,
        `• Verdict: ${verdictLine}`,
        '',
        'Compare before buying here: https://comprainteligente.me/amazon-usa-vs-colombia',
      ].join('\n'),
  },
  toolGuides: {
    calculator: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Your inputs',
          title: 'What numbers to enter',
          body: 'Type the amount you plan to borrow or finance, pick how many monthly installments you want, and enter your interest rate or choose a reference lender from the list.',
        },
        {
          badge: 'Step 2 · True math',
          title: 'What the calculator does behind the scenes',
          body: 'It converts the annual rate (APR/E.A.) into true monthly compounding and computes your fixed payment, separating principal from total extra interest.',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'Check how much extra interest you would pay over the term and test adding a small extra monthly payment to see how many months and dollars you save.',
        },
      ],
    },
    opsVsPayroll: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Your offer',
          title: 'What numbers to enter',
          body: 'Select whether your offer is an OPS contractor agreement or formal Payroll in Colombia, enter the monthly gross amount, and choose your ARL risk level.',
        },
        {
          badge: 'Step 2 · PILA & benefits',
          title: 'What the calculator does behind the scenes',
          body: 'For OPS it deducts Health, Pension, and ARL on the 40% base (1 SMMLV floor). For Payroll it deducts 8% and adds mandatory Prima, Cesantías, interest, and paid vacation.',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'Compare actual take-home OPS pay against the true monthly Payroll package and use the equivalent figure to negotiate contractor fees without underpricing yourself.',
        },
      ],
    },
    expenseRadiography: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Your spending',
          title: 'What numbers to enter',
          body: 'Enter your net paycheck (monthly or biweekly) and fill in your estimated spending across three buckets: Essentials, Debt Payments, and Lifestyle / Small Leaks.',
        },
        {
          badge: 'Step 2 · Your cash flow',
          title: 'What the calculator does behind the scenes',
          body: 'It compares your three groups against the 50/30/20 benchmark, reveals your real monthly surplus or deficit, and projects your annual lifestyle spending leaks (×12).',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'If you have positive free cash, send it directly to Debt Payoff with one click. If you are in deficit, trim the annual small leaks that add the least value first.',
        },
      ],
    },
    saveVsDebt: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Cash & rates',
          title: 'What numbers to enter',
          body: 'Choose lump sum or monthly contribution, enter your available amount, your savings/CD annual yield, and your active debt annual interest rate.',
        },
        {
          badge: 'Step 2 · Net comparison',
          title: 'What the calculator does behind the scenes',
          body: 'It compounds your savings over the chosen horizon (net of 4% withholding tax on gains) and compares it directly against the debt interest you avoid by paying down principal.',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'When debt costs more than your net after-tax savings return, the verdict shows exactly how much net cash you lose by not paying the debt down first.',
        },
      ],
    },
    selfBenefits: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Net income',
          title: 'What numbers to enter',
          body: 'Enter your monthly net contractor income after mandatory contributions, how many uncovered months you typically face per year, and your target paid vacation days.',
        },
        {
          badge: 'Step 2 · Three buckets',
          title: 'What the calculator does behind the scenes',
          body: 'It calculates the exact monthly share for your Self-Bonus (8.33%), Paid Time Off reserve, and Contract-Gap cushion spread across the months you actually bill.',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'Each payday, transfer the total reserve into a separate high-yield pocket and spend your "Safe-to-spend monthly salary" worry-free without starving your off-contract months.',
        },
      ],
    },
    amazonVsLocal: {
      title: 'How does this tool work? (in 3 simple steps)',
      showLabel: 'Show guide',
      hideLabel: 'Hide guide',
      steps: [
        {
          badge: 'Step 1 · Prices & FX',
          title: 'What numbers to enter',
          body: 'Enter the Amazon USA price in USD, adjust today’s COP exchange rate (TRM), type the Colombian local store price in COP, and choose cash or 12/24 local installments.',
        },
        {
          badge: 'Step 2 · Customs rules',
          title: 'What the calculator does behind the scenes',
          body: 'Items from $35 to $200 USD get eligible free shipping and 0% VAT/tariff; under $35 adds shipping; over $200 adds estimated 10% tariff + 19% VAT on CIF vs. local installments.',
        },
        {
          badge: 'Step 3 · Your decision',
          title: 'How to read the result',
          body: 'The verdict shows your exact COP savings importing from the US—or tells you when local purchase wins thanks to lower after-tax cost and immediate local warranty.',
        },
      ],
    },
  },
}
