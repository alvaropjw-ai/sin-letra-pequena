import type { TranslationDictionary } from './types'

export const pt: TranslationDictionary = {
  meta: {
    language: 'pt',
    currencyCode: 'BRL',
    currencySymbol: 'R$',
    numberLocale: 'pt-BR',
    annualRateShort: 'a.a.',
    monthlyRateShort: 'a.m.',
    decimalSeparator: ',',
    pageTitle: 'Sin Letra Pequeña — Finanças sem letras miúdas',
    metaDescription:
      'Calculadoras financeiras, simulador para sair das dívidas, glossário bancário e guias práticos em português claro, sem letras miúdas.',
    routes: {
      calculator: {
        title: 'Sin Letra Pequeña — Finanças sem letras miúdas',
        description:
          'Calculadoras financeiras, simulador para sair das dívidas, glossário bancário e guias práticos em português claro, sem letras miúdas.',
      },
      'debt-payoff': {
        title: 'Simulador Sair das Dívidas (Avalanche vs. Bola de Neve) | Sem Letras Miúdas',
        description:
          'Organize suas dívidas, simule aportes extras mensais e compare Avalanche vs. Bola de Neve para zerar tudo mais rápido.',
      },
      'ops-vs-payroll': {
        title:
          'Calculadora OPS vs. Folha na Colômbia (Salário Real) | Sem Letras Miúdas',
        description:
          'Compare um contrato de prestação de serviços (OPS) na Colômbia com um contrato formal (Nómina), descontos de PILA, benefícios e equivalência exata.',
      },
      'expense-radiography': {
        title:
          'Radiografia de Gastos: Para Onde Vai o Meu Dinheiro? | Sem Letras Miúdas',
        description:
          'Organize seu orçamento em Essenciais, Dívidas e Gastos Formiga, descubra quanto sobra livre por mês e projete seus vazamentos anuais.',
      },
      'save-vs-debt': {
        title: 'Simulador Poupar vs. Quitar Dívida | Sem Letras Miúdas',
        description:
          'Compare guardar seu dinheiro em renda fixa descontando imposto de referência frente a amortizar o saldo de uma dívida ativa.',
      },
      'self-benefits': {
        title:
          'Planejador de Autobenefícios (PJ / Freelancer) | Sem Letras Miúdas',
        description:
          'Calcule quanto separar por mês em caixinhas para seu 13º próprio, férias remuneradas e meses sem contrato como autônomo ou OPS.',
      },
      'amazon-vs-local': {
        title:
          'Calculadora Amazon EUA vs. Loja Local na Colômbia | Sem Letras Miúdas',
        description:
          'Calcule o custo real em pesos colombianos (COP) de importar da Amazon EUA (frete grátis acima de US$ 35, isenção até US$ 200 ou imposto CIF) frente à loja local à vista ou parcelada.',
      },
      glossary: {
        title: 'Glossário Financeiro Descomplicado | Sem Letras Miúdas',
        description:
          'Dicionário bancário em português claro explicando taxa anual, taxa mensal equivalente, juros compostos e Tabela Price.',
      },
      blog: {
        title: 'Guias Práticos de Finanças Pessoais | Sem Letras Miúdas',
        description:
          'Explicações diretas sobre cartão de crédito, taxas reais, parcelamento e consumo consciente.',
      },
      'my-plan': {
        title: 'Meu Plano Financeiro Salvo | Sem Letras Miúdas',
        description:
          'Recarregue, compare e imprima em PDF seus cenários de crédito e quitação de dívidas.',
      },
    },
  },
  navbar: {
    brand: 'Sin Letra Pequeña',
    ariaMainNav: 'Navegação principal',
    ariaToolsNav: 'Ferramentas financeiras',
    ariaLanguageSelector: 'Seletor de idioma',
    toolsMenuLabel: 'Ferramentas',
    toolsMenuAria: 'Abrir menu de ferramentas financeiras',
    tabs: {
      calculator: 'Calculadora de Crédito',
      debtPayoff: 'Sair das Dívidas',
      opsVsPayroll: 'OPS vs. Folha (CO)',
      expenseRadiography: 'Radiografia de Gastos',
      saveVsDebt: 'Poupar vs. Quitar Dívida',
      selfBenefits: 'Autobenefícios (PJ/OPS)',
      amazonVsLocal: 'Amazon EUA vs. Colômbia',
      glossary: 'Glossário',
      blog: 'Blog',
      myPlan: 'Meu Plano',
    },
    toolsDescriptions: {
      calculator: 'Parcelas mensais, taxa real e amortização extra.',
      debtPayoff: 'Plano mês a mês com Avalanche ou Bola de Neve.',
      opsVsPayroll: 'Salário real na Colômbia: PILA, benefícios e equivalência.',
      expenseRadiography: 'Para onde vai seu dinheiro: sobra mensal e vazamentos.',
      saveVsDebt: 'Guardar em CDB/poupança ou amortizar dívida? Veja o saldo real.',
      selfBenefits: 'Caixinhas de 13º próprio, férias e meses sem contrato.',
      amazonVsLocal: 'Importação em COP (isenção US$ 200) vs. loja local parcelada.',
    },
    newBadge: 'Novo',
    loginButton: 'Entrar',
    signOutButton: 'Sair',
    userMenuAria: 'Conta de usuário',
    loginTooltip: 'Entrar ou criar conta',
  },
  hero: {
    domain: 'comprainteligente.me',
    currencyPill: 'Reais brasileiros (R$ BRL)',
    title: 'Sem Letras Miúdas — Finanças e compras sem complicação',
    subtitle:
      'Calcule quanto custa de verdade pegar dinheiro emprestado, quitar dívidas mais rápido ou parcelar compras no Brasil, em português claro.',
  },
  footer: {
    educationalNoteTitle: 'Nota educativa:',
    educationalNoteBody:
      'Esta ferramenta usa a fórmula padrão de parcela fixa (Tabela Price) com conversão real de taxa anual (a.a.) para mensal (a.m.). Antes de contratar um empréstimo ou parcelar uma compra, confira se o banco cobra IOF, seguro prestamista ou tarifa de cadastro (TAC).',
    brandRegion: 'Sin Letra Pequeña · Brasil',
    legalNavAria: 'Links legais e de transparência',
    links: {
      privacy: 'Política de Privacidade',
      terms: 'Termos e Condições',
      affiliates: 'Transparência e Afiliados',
      about: 'Sobre Nós e Contato',
    },
  },
  transparency: {
    badge: 'Transparência editorial',
    title: 'Por que existe o Sem Letras Miúdas',
    subtitle:
      'Nascemos com um objetivo direto: ajudar qualquer pessoa a enxergar o custo real de empréstimos, cartões e parcelamentos antes de assinar, em linguagem clara e sem enrolação bancária.',
    pillars: [
      {
        title: 'Educação financeira gratuita',
        description:
          'Todas as calculadoras, o simulador para sair das dívidas, o glossário e os guias são livres e gratuitos, sem assinatura paga nem cadastro obrigatório para simular.',
      },
      {
        title: 'Sem venda de crédito nem letras miúdas',
        description:
          'Não somos banco nem financeira, não concedemos empréstimos e não vendemos seus dados ou simulações para terceiros.',
      },
      {
        title: 'Preparado para recomendações verificadas',
        description:
          'Se no futuro incluirmos recomendações de instituições autorizadas ou parceiros verificados, deixaremos tudo explícito — sem nunca distorcer taxas nem esconder custos.',
      },
    ],
    promiseNote:
      'Nosso compromisso: comparar juros com a mesma regra matemática real para você decidir com clareza.',
  },
  calculator: {
    badge: 'Simulador de crédito em BRL',
    title: 'Quanto você realmente acaba pagando?',
    subtitle:
      'Calcule sua parcela fixa real convertendo a taxa anual (a.a.) em taxa mensal equivalente (a.m.), sem letras miúdas.',
    amountLabel: 'Valor que você vai pedir ou financiar',
    amountPlaceholder: '0',
    defaultAmount: '',
    defaultEa: '32',
    monthsLabel: 'Número de parcelas (1 a 60 meses)',
    monthsAriaLabel: 'Número de parcelas em meses',
    monthSingular: 'mês',
    monthPlural: 'meses',
    installmentPlural: 'parcelas',
    monthPresets: [6, 12, 24, 36, 48, 60, 120, 180],
    eaLabel: 'Taxa de juros anual (% a.a.)',
    eaPlaceholder: '32',
    monthlyRateLabel: 'Taxa de juros mensal (% a.m.)',
    equivMonthlyPrefix: 'Equivale a',
    equivMonthlySuffix: '% a.m. real',
    equivAnnualPrefix: 'Equivale a',
    ratePresets: [
      { label: 'Cartão Parcelado ~60% a.a.', rate: 60 },
      { label: 'Empréstimo Pessoal ~32% a.a.', rate: 32 },
      { label: 'Consignado / Veículo ~18% a.a.', rate: 18 },
      {
        label: 'Financiamento Imobiliário ~0,85% a.m.',
        rate: 0.85,
        ratePeriod: 'monthly',
      },
      { label: 'Sem juros 0% a.a.', rate: 0 },
    ],
    currencySelectAria: 'Selecionar moeda',
    entitySelectLabel: 'Instituição financeira de referência',
    entitySelectPlaceholder: 'Escolher banco / instituição ▾',
    customRateOption: 'Taxa personalizada (manual)',
    rateStepDownAria: 'Diminuir taxa em 0,5%',
    rateStepUpAria: 'Aumentar taxa em 0,5%',
    rateModeAnnual: 'Anual (a.a.)',
    rateModeMonthly: 'Mensal (a.m.)',
    rateModeToggleAria: 'Alternar entre taxa anual e mensal',
    monthlyPaymentTitle: 'Parcela mensal estimada',
    monthlyPaymentNotePrefix: 'Valor fixo aproximado durante',
    monthlyPaymentNoteSuffix: '(sem incluir IOF, seguros ou tarifas).',
    totalPaidTitle: 'Total que você acaba pagando',
    originalPrincipalLabel: 'Capital original:',
    interestTitle: 'Dinheiro extra que fica com o banco (Juros)',
    interestExtraSuffix: 'adicional sobre o valor pedido.',
    noInterestLabel: 'Sem juros extras na sua compra.',
    proportionTitle: 'Proporção do seu pagamento total',
    capitalWord: 'capital',
    interestWord: 'juros',
    proportionAriaLabel: (capitalPct, interestPct) =>
      `Capital ${capitalPct} por cento, juros ${interestPct} por cento`,
    borrowedLegendPrefix: 'O que você pegou',
    interestLegendPrefix: 'Só de juros',
    extraTrickTitle: 'Truque anti-bancos: Simule uma amortização extra',
    extraTrickSubtitle:
      'Veja quantos meses e quanto de juros você economiza pagando um valor extra todo mês direto no saldo devedor.',
    extraMonthlyLabel: 'Quanto você amortizaria a mais por mês?',
    extraPlaceholder: '200',
    clearExtraLabel: 'Limpar (R$ 0)',
    perMonthSuffix: 'BRL / mês',
    shortcutsLabel: 'Atalhos de aporte mensal',
    extraPresets: [100, 250, 500],
    extraResultFinishIn: 'Você quita tudo em',
    extraResultYouSave: 'economiza',
    extraResultInInterest: 'em juros.',
    extraResultTotalMonthlyPrefix: 'Seu pagamento mensal total seria de',
    extraResultBaseLabel: 'parcela base',
    extraResultExtraLabel: 'extra',
    highRateAlertTitle: 'Alerta de juros altos (efeito rotativo no Brasil):',
    highRateAlertBody: (formattedRate) =>
      `A taxa de ${formattedRate} equivale a juros elevados de cartão rotativo/parcelado, onde os juros compostos mensais multiplicam a dívida rápido. Compare com empréstimo pessoal ou crédito consignado.`,
    usuraWithinLimit: (formattedLimit) =>
      `Dentro do teto legal na Colômbia (Usura ref.: ${formattedLimit}% E.A.)`,
    usuraExceeded: (formattedLimit) =>
      `Acima da Taxa de Usura de referência na Colômbia (${formattedLimit}% E.A.)`,
    usuraMeta: (lastUpdated, sourceName) =>
      `${lastUpdated} · ${sourceName}`,
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria: 'Compartilhar resumo desta simulação no WhatsApp',
  },
  debtPayoff: {
    badge: 'Planejador anti-dívidas em BRL',
    title: 'Sair das Dívidas Rápido',
    subtitle:
      'Organize suas dívidas reais, escolha sua estratégia e veja em qual mês você zera tudo.',
    restoreExamples: 'Restaurar exemplos',
    debtsHeading: (count) => `1. Suas dívidas atuais (${count})`,
    debtsSubheading:
      'Adicione suas dívidas reais em reais para montar seu plano passo a passo.',
    addDebt: 'Adicionar outra dívida',
    emptyTitle: 'Comece com tranquilidade: nenhuma dívida adicionada ainda',
    emptySubtitle:
      'Adicione seu primeiro cartão, empréstimo ou financiamento para descobrir em qual mês você zera tudo.',
    emptyAddDebt: 'Adicionar dívida',
    emptyLoadExamples: 'Adicionar dívida',
    debtNameLabel: (index) => `Dívida #${index + 1} (Nome)`,
    debtNamePlaceholder: 'Ex. Cartão de Crédito',
    balanceLabel: 'Saldo atual (R$ BRL)',
    balancePlaceholder: '3.500',
    rateLabel: 'Taxa (% a.a. / a.m.)',
    ratePlaceholder: '48',
    entityLabel: 'Instituição de referência (opcional)',
    entitySelectPlaceholder: 'Escolher banco / instituição ▾',
    rateStepDownAria: 'Diminuir taxa em 0,5%',
    rateStepUpAria: 'Aumentar taxa em 0,5%',
    minPaymentLabel: 'Parcela mínima / mês',
    minPaymentPlaceholder: '220',
    termMonthsLabel: 'Prazo contratado (meses, opcional)',
    termMonthsPlaceholder: 'Ex. 48 ou 60',
    termMonthsPresets: [12, 24, 36, 48, 60],
    termAutoCalcHint: 'Calcula a parcela fixa automaticamente; você pode editar se a fatura for diferente.',
    removeDebtAria: (name) => `Remover ${name}`,
    removeDebtTitle: 'Remover dívida',
    minBelowInterestWarning: (formattedInterest) =>
      `Atenção: esta parcela mínima não cobre os juros mensais aproximados (${formattedInterest}). Sem aporte extra, a dívida cresce todo mês.`,
    highRateAlertTitle: 'Alerta de juros compostos mensais (Brasil):',
    highRateAlertBody: (debtName, formattedRate) =>
      `${debtName} está com ${formattedRate}, faixa de cartão rotativo ou parcelado caro. Ataque essa dívida primeiro ou avalie trocar por crédito consignado.`,
    strategyHeading: '2. Escolha sua estratégia de ataque',
    strategyInstantHint: 'Atualiza na hora',
    avalancheTitle: 'Método Avalanche',
    avalancheBadge: 'Economiza mais dinheiro',
    avalancheDescPrefix: 'Ataca primeiro a dívida com a ',
    avalancheDescHighlight: 'maior taxa a.a.',
    avalancheDescSuffix:
      '. É matematicamente o caminho mais barato para quitar tudo.',
    snowballTitle: 'Método Bola de Neve',
    snowballBadge: 'Vitórias rápidas',
    snowballDescPrefix: 'Ataca primeiro a dívida com o ',
    snowballDescHighlight: 'menor saldo',
    snowballDescSuffix:
      '. Você elimina boletos rápido e mantém a motivação lá em cima.',
    extraMonthlyHeading:
      'Aporte extra no saldo após pagar sua parcela do mês (R$ BRL)',
    extraPrincipalBadge: 'Reduza meses e juros',
    extraPrincipalNote:
      'Primeiro você paga a parcela mínima do mês na data certa; todo valor extra vai direto para abater o saldo devedor e reduz meses e juros mesmo em financiamentos de 4 ou 5 anos.',
    extraMonthlyPlaceholder: '100',
    clearExtraLabel: 'Limpar (R$ 0)',
    defaultExtraMonthly: '250',
    extraPresets: [50, 100, 200, 500],
    oneTimeExtraHeading: 'Aporte único / pontual no principal no mês 1 (opcional)',
    oneTimeExtraHint: 'Recebeu 13º ou bônus? Abate direto do saldo devedor já no primeiro mês.',
    oneTimeExtraPlaceholder: '0',
    oneTimePresets: [250, 500, 1000],
    directComparisonBanner: (
      baselineMonths,
      newMonths,
      monthsSaved,
      formattedSaved,
    ) =>
      `De ${baselineMonths} meses originais você cai para ${newMonths} meses (${monthsSaved} ${monthsSaved === 1 ? 'mês' : 'meses'} a menos) e economiza ${formattedSaved} em juros.`,
    fromBaselinePrefix: 'Cai de',
    toNewMonthsConnector: 'para',
    defaultDebts: [
      {
        id: 'debt-tarjeta',
        name: 'Cartão de Crédito',
        balance: '3500',
        ea: '48',
        minPayment: '220',
      },
      {
        id: 'debt-libre-inversion',
        name: 'Empréstimo Pessoal',
        balance: '8000',
        ea: '28',
        minPayment: '340',
      },
      {
        id: 'debt-celular',
        name: 'Celular Parcelado',
        balance: '1800',
        ea: '24',
        minPayment: '130',
      },
    ],
    newDebtDefaultName: (nextIndex) => `Dívida ${nextIndex}`,
    newDebtDefaultBalance: '1500',
    newDebtDefaultEa: '26',
    newDebtDefaultMin: '120',
    maxMonthsReachedTitle: 'Limite de segurança atingido (360 meses):',
    maxMonthsReachedBody:
      'com as parcelas atuais, o pagamento mensal não liquida todas as dívidas em 30 anos. Aumente o aporte extra mensal ou as parcelas mínimas.',
    rescuedTitle: 'Seu plano salva você a tempo!',
    rescuedBodyPrefix:
      'Pagando apenas o mínimo sem efeito bola de neve ou aportes extras, pelo menos uma dívida passaria do limite de 360 meses. Com seu plano atual, você quita tudo em',
    rescuedBodySuffix: '',
    debtFreeInTitle: 'Livre das dívidas em',
    monthsCapLabel: '360+ meses',
    monthsCapHint:
      'Aumente seu aporte mensal para liquidar todas as dívidas.',
    equivalentToPrefix: 'Equivale a',
    lessThanMinOnly: 'a menos do que pagar só o mínimo.',
    interestSavedTitle: 'Dinheiro economizado em juros',
    vsMinOnlyPrefix: 'Contra pagar só os mínimos (',
    vsMinOnlySuffix: 'em juros sem plano).',
    totalPlanInterestTitle: 'Juros totais do plano',
    totalDebtLabel: 'Dívida total:',
    monthlyPlanLabel: 'Pagamento mensal do plano:',
    mathAdvantageTitle: 'Vantagem matemática:',
    transparentFactTitle: 'Dado transparente:',
    avalancheName: 'Método Avalanche',
    snowballName: 'Método Bola de Neve',
    advantageText: (activeName, formattedDiff, altName) =>
      `com o ${activeName}, você paga ${formattedDiff} a menos em juros do que usando o ${altName}.`,
    tradeoffText: (altName, formattedDiff) =>
      `com suas dívidas atuais, o ${altName} economizaria ${formattedDiff} adicionais em juros, mas a Bola de Neve traz conquistas psicológicas mais rápidas.`,
    planTitle: 'Seu plano passo a passo: qual dívida atacar primeiro este mês',
    planSubtitle:
      'Pague o mínimo em todas e concentre cada real extra (mais as parcelas que forem sendo liberadas) seguindo exatamente esta ordem.',
    avalancheOrderPill: 'Ordem Avalanche (maior % a.a.)',
    snowballOrderPill: 'Ordem Bola de Neve (menor saldo)',
    attackFirstBadge: 'Ataque primeiro este mês',
    nextTargetBadge: (rank) => `Próximo alvo #${rank}`,
    balanceInlineLabel: 'Saldo:',
    rateInlineLabel: 'Taxa:',
    recommendedThisMonth: 'Pagamento recomendado este mês',
    minMeanwhile: 'Parcela mínima enquanto isso',
    reachesZeroLabel: 'Zera no',
    monthPrefix: 'Mês',
    moreThanMaxMonths: 'Mais de 360 meses',
    chronologicalOrderTitle:
      'Ordem cronológica exata em que suas dívidas são quitadas',
    overMaxShort: '> 360m',
    planTabAttack: 'Plano de ataque passo a passo',
    planTabSchedule: 'Tabela mês a mês (Parcelas até R$ 0)',
    scheduleTitle: 'Cronograma parcela por parcela até zerar',
    scheduleSubtitle:
      'Veja mês a mês quanto você paga no total, quanto vai para juros, quanto abate o saldo e em qual mês você quita tudo.',
    scheduleInstallmentsPill: (count) =>
      `${count} ${count === 1 ? 'parcela' : 'parcelas'}`,
    scheduleColMonth: 'Parcela',
    scheduleColDate: 'Data est.',
    scheduleColPaid: 'Total pago',
    scheduleColInterest: 'Juros',
    scheduleColPrincipal: 'Amortização',
    scheduleColBalance: 'Saldo restante',
    schedulePaidOffPrefix: 'Quitada:',
    scheduleZeroBadge: 'Dívida quitada em R$ 0!',
    scheduleSavedInstallmentsNote: (saved) =>
      `Você economizou ${saved} ${saved === 1 ? 'parcela' : 'parcelas'} em relação ao prazo original`,
    yearSingular: 'ano',
    yearPlural: 'anos',
    andConnector: 'e',
    monthSingular: 'mês',
    monthPlural: 'meses',
    quickGuide: {
      title: 'Como usar este simulador? Guia em 3 passos',
      showLabel: 'Ver guia rápido',
      hideLabel: 'Ocultar guia rápido',
      step1Title: 'Passo 1',
      step1Body:
        'Anote suas dívidas atuais e a parcela mínima que você paga por mês em cada uma.',
      step2Title: 'Passo 2',
      step2Body:
        'Informe quanto dinheiro extra você pode aportar por mês (todo esse extra será concentrado em uma dívida por vez).',
      step3Title: 'Passo 3',
      step3Intro: 'Escolha como atacá-las:',
      avalancheLabel: 'Avalanche:',
      avalancheDesc:
        'pague primeiro a taxa mais alta para economizar mais dinheiro.',
      snowballLabel: 'Bola de Neve:',
      snowballDesc:
        'pague primeiro a menor dívida para eliminar boletos rápido e ganhar ritmo.',
    },
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria:
      'Compartilhar resumo do meu plano para sair das dívidas no WhatsApp',
  },
  glossary: {
    badge: 'Dicionário bancário sem enrolação',
    title: 'Glossário financeiro descomplicado',
    subtitle:
      'Toque em cada termo para ver a tradução sem letras miúdas e um exemplo em reais.',
    heroImageAlt:
      'Caderno aberto, caneta e óculos de leitura em uma mesa clara para estudar finanças com calma',
    exampleLabel: 'Exemplo em reais (R$)',
    viewInLscButton: 'Ver sinal em LSC',
    viewInLscAria: (term) =>
      `Ver explicação de ${term} em Língua de Sinais Colombiana (LSC)`,
    terms: [
      {
        id: 'tasa-ea',
        category: 'annual-rate',
        categoryLabel: 'Taxa anual',
        term: 'Taxa Efetiva Anual (% a.a.)',
        plainTranslation:
          'Mostra o custo real completo de um crédito ao longo de um ano inteiro, já considerando o efeito dos juros compostos mês a mês.\nServe como régua justa para comparar empréstimos e cartões sem cair em taxas mensais aparentemente pequenas.',
        example:
          'Se você pega R$ 1.000 a 32% a.a. e quita tudo de uma vez após 12 meses, devolve R$ 1.320: seus R$ 1.000 originais mais R$ 320 de juros.',
      },
      {
        id: 'tasa-mv',
        category: 'monthly-rate',
        categoryLabel: 'Cobrança mensal',
        term: 'Taxa Mensal Equivalente (% a.m.)',
        plainTranslation:
          'É o percentual exato cobrado a cada mês sobre o saldo que você ainda deve.\nAtenção: não basta dividir a taxa anual por 12; na conversão composta real, a taxa mensal equivalente é sempre um pouco menor.',
        example:
          'Uma taxa de 32% a.a. equivale a 2,34% a.m. (e não 2,67%). Sobre um saldo de R$ 2.000 em um mês, os juros ficam em cerca de R$ 47.',
      },
      {
        id: 'interes-compuesto',
        category: 'compound-interest',
        categoryLabel: 'Efeito bola de neve',
        term: 'Juros Compostos',
        plainTranslation:
          'É o famoso juros sobre juros: o rendimento ou encargo de um mês se soma ao saldo base e gera novos juros no mês seguinte.\nQuando você investe no Tesouro Direto ou CDB, multiplica seu dinheiro; quando atrasa uma fatura, faz a dívida disparar.',
        example:
          'Se você aplica R$ 1.000 a 1% ao mês, no 1º mês ganha R$ 10 (fica com R$ 1.010). No 2º mês ganha R$ 10,10, porque 1% incide sobre o novo total.',
      },
      {
        id: 'tasa-usura',
        category: 'rate-cap',
        categoryLabel: 'Limite legal & CET',
        term: 'Teto de Juros & Custo Efetivo Total (CET)',
        plainTranslation:
          'Modalidades como o crédito consignado têm teto máximo definido por lei, enquanto o CET reúne juros, IOF, seguros e tarifas em uma única taxa anual.\nSempre compare ofertas pelo CET, não apenas pela taxa de juros anunciada na propaganda.',
        example:
          'Se um empréstimo de R$ 5.000 anuncia juros de 28% a.a., mas inclui R$ 300 de tarifa e seguro obrigatório, o CET real sobe e revela o custo verdadeiro.',
      },
      {
        id: 'abono-capital',
        category: 'principal-prepayment',
        categoryLabel: 'Economia inteligente',
        term: 'Amortização Extra (Abater Capital)',
        plainTranslation:
          'É um pagamento adicional que vai direto para reduzir o valor principal da dívida, eliminando os juros futuros que incidiriam sobre essa fatia.\nVocê pode escolher diminuir o prazo (quitar meses antes) ou reduzir o valor das próximas parcelas.',
        example:
          'Em um empréstimo de R$ 5.000 em 24x a 32% a.a. (parcela ~R$ 274), pagar R$ 100 extras por mês na amortização reduz o prazo em 7 meses e economiza mais de R$ 530 em juros.',
      },
      {
        id: 'sistema-frances',
        category: 'fixed-amortization',
        categoryLabel: 'Parcela fixa',
        term: 'Tabela Price (Sistema Francês)',
        plainTranslation:
          'É o modelo padrão de parcelamento fixo usado por bancos e financeiras no Brasil: você paga o mesmo valor todo mês, mas a composição interna muda.\nNas primeiras parcelas, a maior parte paga juros; nas últimas, quase tudo abate a dívida principal.',
        example:
          'Em R$ 5.000 em 12 meses a 32% a.a., a parcela fixa é ~R$ 482. No 1º mês, cerca de R$ 117 são juros e R$ 365 amortizam capital; no 12º mês, apenas ~R$ 11 são juros.',
      },
      {
        id: 'abono-vs-reduccion-cuota',
        category: 'principal-prepayment',
        categoryLabel: 'Estratégia extra',
        term: 'Amortização no prazo vs. Redução de parcela',
        plainTranslation:
          'Ao fazer uma amortização extra, você costuma escolher entre diminuir o prazo (mantém a parcela atual, quita meses antes e economiza bem mais juros) ou reduzir o valor da parcela (mantém o prazo final, mas alivia o orçamento mensal).\nSe a parcela atual cabe no seu bolso, abater no prazo gera a maior economia.',
        example:
          'Em um empréstimo de R$ 6.000 em 24x a 28% a.a. (parcela ~R$ 321), amortizar R$ 1.000 no prazo corta quase 5 meses e economiza cerca de R$ 560 em juros; na redução de parcela, o boleto cai para ~R$ 268.',
      },
      {
        id: 'cuota-manejo',
        category: 'card-fees',
        categoryLabel: 'Tarifa fixa',
        term: 'Anuidade e Tarifa de Manutenção',
        plainTranslation:
          'É a taxa cobrada mensal ou anualmente pelo cartão ou pacote de conta apenas para manter o produto ativo, mesmo sem uso.\nAntes de aceitar um cartão com pontos, confira se a anuidade é zero ou qual gasto mínimo é exigido para isenção.',
        example:
          'Um cartão com anuidade de 12x de R$ 35 custa R$ 420 por ano mesmo se você quase não usar.',
      },
      {
        id: 'seguro-vida',
        category: 'credit-insurance',
        categoryLabel: 'Custo embutido',
        term: 'Seguro Prestamista (Vida Devedor)',
        plainTranslation:
          'É o seguro vinculado a empréstimos e financiamentos para quitar o saldo em caso de morte ou invalidez do titular.\nEle eleva o CET do contrato e, no Brasil, você não é obrigado a contratar o seguro do próprio banco (venda casada é proibida).',
        example:
          'Em um crédito de R$ 10.000, um seguro prestamista embutido de R$ 25 por mês soma R$ 600 extras ao longo de 24 parcelas.',
      },
      {
        id: 'periodo-gracia',
        category: 'grace-period',
        categoryLabel: 'Prazo sem juros',
        term: 'Período de Carência e Fechamento da Fatura',
        plainTranslation:
          'No cartão de crédito, comprar logo após o fechamento dá até ~40 dias sem juros se você pagar o valor total até o vencimento.\nAtenção: em empréstimos que oferecem "carência de 60 ou 90 dias para começar a pagar", os juros normalmente continuam correndo durante a espera.',
        example:
          'Se sua fatura fecha dia 10 e vence dia 20, uma compra feita no dia 11 só será paga no dia 20 do mês seguinte sem nenhum juro.',
      },
      {
        id: 'compra-cartera',
        category: 'debt-consolidation',
        categoryLabel: 'Refinanciamento',
        term: 'Portabilidade de Crédito (Compra de Dívida)',
        plainTranslation:
          'É o direito de transferir sua dívida de um banco caro para outro que ofereça juros menores, unificando ou reduzindo o custo mensal.\nSó vale a pena se o CET da nova proposta for realmente menor e você não voltar a usar o limite liberado.',
        example:
          'Migrar R$ 8.000 de um empréstimo a 4,5% a.m. para portabilidade a 2,1% a.m. em 24x pode economizar mais de R$ 2.800 em juros.',
      },
      {
        id: 'historial-crediticio',
        category: 'credit-score',
        categoryLabel: 'Reputação financeira',
        term: 'Histórico de Crédito (Serasa / SPC / Cadastro Positivo)',
        plainTranslation:
          'É a sua pontuação de crédito baseada em como você paga faturas, financiamentos e contas em seu nome.\nPagar em dia e usar menos de 30% do limite do cartão eleva seu score e garante taxas muito menores quando você precisar de crédito.',
        example:
          'Com limite de R$ 2.000, manter seus gastos mensais abaixo de R$ 600 e pagar antes do vencimento ajuda seu score muito mais do que estourar o limite todo mês.',
      },
    ],
  },
  blog: {
    badge: 'Guias Sem Letras Miúdas',
    title: 'Guias práticos para cuidar do seu dinheiro',
    subtitle:
      'Explicações diretas, exemplos reais em reais (R$) e zero jargão bancário para tomar decisões melhores.',
    allCategoriesLabel: 'Todas',
    searchPlaceholder: 'Buscar por título ou tema (ex. cartão, taxas, Pix)...',
    clearSearchAria: 'Limpar busca',
    resetFiltersButton: 'Ver todos os guias',
    categories: {
      cards: 'Cartões',
      rates: 'Taxas reais',
      debt: 'Sair das dívidas',
      shopping: 'Compras e parcelas',
      psychology: 'Psicologia e Hábitos',
    },
    minReadSuffix: 'min de leitura',
    readGuideButton: 'Ler guia completo',
    backToGuides: 'Voltar aos guias',
    summaryBoxTitle: 'Em 30 segundos (Sem letras miúdas)',
    ctaCalculatorTitle: 'Quer ver os números exatos com o seu próprio valor?',
    ctaCalculatorSubtitle:
      'Teste valor, prazo e taxa na nossa Calculadora de Crédito em reais.',
    ctaCalculatorButton: 'Testar na Calculadora de Crédito',
    ctaDebtPayoffTitle: 'Pronto para montar seu plano mês a mês até zerar tudo?',
    ctaDebtPayoffSubtitle:
      'Compare Avalanche e Bola de Neve com suas dívidas reais no simulador.',
    ctaDebtPayoffButton: 'Ir para o Simulador Sair das Dívidas',
    ctaBlockTitle: 'Coloque à prova com os seus próprios números',
    ctaMidPrompt:
      'Quer testar isso com os seus valores reais? Abra um dos simuladores sem precisar de cadastro:',
    ctaSimCalculatorButton: 'Simular este caso na Calculadora de Crédito',
    ctaSimDebtButton: 'Montar meu plano em Sair das Dívidas',
    toolCtas: {
      calculator: {
        title: 'Quer ver os números exatos com o seu próprio valor?',
        subtitle:
          'Teste valor, prazo e taxa na nossa Calculadora de Crédito em reais.',
        button: 'Testar na Calculadora de Crédito',
      },
      'debt-payoff': {
        title: 'Pronto para montar seu plano mês a mês até zerar tudo?',
        subtitle:
          'Compare Avalanche e Bola de Neve com suas dívidas reais no simulador.',
        button: 'Ir para o Simulador Sair das Dívidas',
      },
      'ops-vs-payroll': {
        title: 'Avaliando uma proposta OPS ou Folha na Colômbia?',
        subtitle:
          'Veja o líquido real após descontos de PILA, benefícios trabalhistas e equivalência exata.',
        button: 'Abrir Calculadora OPS vs. Folha',
      },
      'expense-radiography': {
        title: 'Quer descobrir quanto sobra livre por mês e onde está o vazamento?',
        subtitle:
          'Organize seus gastos em Essenciais, Dívidas e Gastos Formiga em dois minutos.',
        button: 'Fazer minha Radiografia de Gastos',
      },
      'save-vs-debt': {
        title: 'Vale mais poupar em renda fixa ou quitar suas dívidas primeiro?',
        subtitle:
          'Compare o rendimento líquido após imposto frente aos juros compostos evitados na dívida.',
        button: 'Simular Poupar vs. Quitar Dívida',
      },
      'self-benefits': {
        title: 'Trabalha como autônomo ou OPS? Crie suas próprias caixinhas',
        subtitle:
          'Calcule quanto reservar todo mês para 13º próprio, férias e meses sem contrato.',
        button: 'Planejar meus Autobenefícios',
      },
      'amazon-vs-local': {
        title: 'Compensa importar da Amazon EUA ou comprar na loja da Colômbia?',
        subtitle:
          'Calcule TRM, frete grátis US$ 35, isenção US$ 200 ou impostos CIF vs. parcelamento local.',
        button: 'Comparar Amazon EUA vs. Colômbia',
      },
    },
    emptyCategory:
      'Nenhum guia corresponde à sua busca ou categoria no momento.',
    share: {
      regionAriaLabel: 'Compartilhar este guia',
      label: 'Este guia ajudou você? Compartilhe:',
      whatsappButton: 'Compartilhar no WhatsApp',
      whatsappAria: 'Compartilhar este guia no WhatsApp',
      copyLinkButton: 'Copiar link',
      copyLinkCopied: 'Link copiado!',
      copyLinkAria: 'Copiar link direto deste guia',
      whatsappMessage: (title, summary, url) =>
        [
          'Compartilho este guia do Sin Letra Pequeña que explica isso sem complicação:',
          '',
          `*${title}*`,
          summary,
          '',
          `Leia o guia completo aqui: ${url}`,
        ].join('\n'),
    },
    speechReader: {
      regionAriaLabel: 'Leitor de voz do guia',
      listenButton: 'Ouvir guia',
      pauseButton: 'Pausar',
      resumeButton: 'Retomar',
      stopButton: 'Parar',
      speakingStatus: 'Lendo guia em voz alta...',
      pausedStatus: 'Leitura em pausa',
      unsupportedMessage:
        'Seu navegador não oferece suporte à leitura de voz integrada.',
      summaryPrefix: 'Em 30 segundos:',
    },
    recommendedResources: {
      badge: 'Leituras complementares',
      title: 'Recursos e leituras recomendadas',
      subtitle:
        'Livros clássicos e práticos selecionados para complementar este guia, fortalecer seus hábitos financeiros e sair das dívidas sem fórmulas mágicas.',
      transparencyNote:
        'Nota de transparência: Estes links podem incluir código de afiliado. Se você comprar por meio deles, podemos receber uma pequena comissão sem custo extra para você — isso nunca altera nossas calculadoras nem recomendações.',
      viewLinkLabel: 'Ver livro recomendado',
      midArticleBadge: 'Leitura recomendada para aprofundar',
      midArticleBestForLabel: 'Ideal para você se:',
      midArticleCtaLabel: 'Ver livro na Amazon',
      catalog: {
        'la-psicologia-del-dinero': {
          title: 'A psicologia financeira',
          author: 'Morgan Housel',
          description:
            'Mostra com histórias reais por que cuidar bem do dinheiro depende muito mais de calma, hábitos e controle de impulsos do que de planilhas complexas.',
          bestFor:
            'Você quer entender os gatilhos emocionais por trás dos gastos e tomar decisões mais tranquilas.',
          url: 'https://link.amazon/B07odmXGj',
        },
        'tu-dinero-o-tu-vida': {
          title: 'Seu dinheiro ou sua vida',
          author: 'Vicki Robin e Joe Dominguez',
          description:
            'Um método prático para medir cada compra em horas de trabalho, cortar vazamentos silenciosos, quitar dívidas e recuperar paz no orçamento.',
          bestFor:
            'Você sente que trabalha muito, mas o salário some antes do fim do mês sem deixar reserva.',
          url: 'https://link.amazon/B0dlPDQIP',
        },
        'habitos-atomicos': {
          title: 'Hábitos Atômicos',
          author: 'James Clear',
          description:
            'Um método prático de pequenas mudanças diárias (1% ao dia) para automatizar a poupança, cortar compras por impulso e manter seu plano sem depender só de força de vontade.',
          bestFor:
            'Você começa o controle financeiro animado, mas desiste na terceira semana e precisa de rotinas simples.',
          url: 'https://link.amazon/B05oDpRH8',
        },
        'padre-rico-padre-pobre': {
          title: 'Pai Rico, Pai Pobre',
          author: 'Robert Kiyosaki',
          description:
            'Mostra de forma clara a diferença prática entre adquirir ativos que geram valor e assumir passivos parcelados que drenam o salário todos os meses.',
          bestFor:
            'Você está pensando em financiar carro, imóvel ou bens caros e quer evitar dívidas que apertam o fluxo mensal.',
          url: 'https://link.amazon/B0iBioYK6',
        },
        'el-hombre-mas-rico-de-babilonia': {
          title: 'O homem mais rico da Babilônia',
          author: 'George S. Clason',
          description:
            'Com histórias curtas e atemporais, ensina a regra de pagar a si mesmo primeiro (separar ao menos 10% assim que o salário cai) e evitar dívidas caras.',
          bestFor:
            'Você procura uma leitura leve e direta para criar sua primeira reserva e organizar prioridades.',
          url: 'https://link.amazon/B0aI5yCTH',
        },
      },
    },
  },
  accessibility: {
    regionAriaLabel: 'Opções de acessibilidade visual',
    buttonAriaLabel: 'Abrir menu de acessibilidade visual',
    buttonTooltip: 'Acessibilidade',
    panelTitle: 'Acessibilidade Visual',
    panelSubtitle: 'Ajuste contraste, tamanho da fonte e destaque de foco.',
    closeAriaLabel: 'Fechar painel de acessibilidade',
    contrastLabel: 'Modo de contraste',
    contrastOptions: {
      standard: 'Padrão',
      highContrast: 'Alto Contraste',
      sepia: 'Leitura Quente / Sépia',
    },
    fontSizeLabel: 'Tamanho da letra',
    fontSizeOptions: {
      '100': '100%',
      '115': '115%',
      '130': '130%',
    },
    highlightLinksLabel: 'Destacar links e botões',
    highlightLinksDesc: 'Adiciona contorno de foco visível e sublinhado claro.',
    lscToggleLabel: 'Intérprete LSC (Língua de Sinais)',
    lscToggleDesc:
      'Abre uma janela flutuante com explicação em Língua de Sinais Colombiana (LSC).',
    resetButton: 'Redefinir ajustes',
  },
  auth: {
    modalTitleSignIn: 'Entrar no Meu Plano Financeiro',
    modalTitleSignUp: 'Criar conta gratuita',
    modalSubtitle:
      'Salve suas simulações, compare bancos e retome seu plano quando quiser.',
    tabSignIn: 'Entrar',
    tabSignUp: 'Criar conta',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Ex. Lucas Silva',
    emailLabel: 'E-mail',
    emailPlaceholder: 'voce@email.com',
    passwordLabel: 'Senha',
    passwordPlaceholder: 'Mínimo 6 caracteres',
    showPassword: 'Mostrar senha',
    hidePassword: 'Ocultar senha',
    submitSignIn: 'Entrar',
    submitSignUp: 'Criar minha conta',
    submitting: 'Processando...',
    closeAria: 'Fechar janela de acesso',
    modeBadgeSupabase: 'Conectado ao Supabase Auth',
    modeBadgeLocal: 'Sessão local persistente (pronta para Supabase)',
    errorInvalidEmail: 'Digite um e-mail válido.',
    errorPasswordLength: 'A senha deve ter pelo menos 6 caracteres.',
    errorWrongCredentials: 'E-mail ou senha incorretos.',
    errorEmailExists: 'Já existe uma conta cadastrada com este e-mail.',
    successSignUpConfirm:
      'Conta criada. Verifique seu e-mail para confirmar o acesso.',
    forgotPasswordLink: 'Esqueceu sua senha?',
    resetPasswordTitle: 'Recuperar senha',
    resetPasswordSubtitle:
      'Digite seu e-mail e enviaremos um link seguro para redefinir seu acesso.',
    resetSubmitButton: 'Enviar link de recuperação',
    backToSignIn: '← Voltar para Entrar',
    resetEmailSentSuccess:
      'Pronto! Se esse e-mail estiver cadastrado, enviamos um link de recuperação. Confira sua caixa de entrada ou spam.',
    resetLocalModeNotice:
      'Você está no modo local do navegador (sem servidor de e-mail conectado). Crie uma nova conta local ou conecte o Supabase Auth para envio de e-mails.',
    newPasswordTitle: 'Defina sua nova senha',
    newPasswordSubtitle:
      'Seu link de recuperação foi confirmado. Digite uma nova senha com pelo menos 6 caracteres.',
    newPasswordLabel: 'Nova senha',
    newPasswordSubmit: 'Salvar nova senha',
    newPasswordSuccess: 'Senha atualizada com sucesso! Você já pode continuar na sua conta.',
  },
  myPlan: {
    saveButton: 'Salvar no Meu Plano',
    saveDialogTitle: 'Salvar cenário no Meu Plano',
    planNameLabel: 'Nome do cenário',
    planNamePlaceholderCalculator: 'Ex. Empréstimo Consignado 24x',
    planNamePlaceholderDebt: 'Ex. Plano quitar cartões 2026',
    planNamePlaceholderOps: 'Ex. Oferta OPS Colômbia vs. Folha',
    planNamePlaceholderRadiography: 'Ex. Orçamento familiar dezembro 2026',
    planNamePlaceholderSaveVsDebt: 'Ex. 13º salário: CDB 11% vs. Cartão 25%',
    planNamePlaceholderSelfBenefits: 'Ex. Minhas caixinhas PJ/OPS 2026',
    planNamePlaceholderAmazonVsLocal: 'Ex. Fones Amazon US$ 149 vs. Loja Local',
    confirmSave: 'Salvar cenário',
    cancelSave: 'Cancelar',
    savedFeedback: 'Cenário salvo no Meu Plano!',
    viewInMyPlan: 'Ver no Meu Plano',
    badge: 'Meu Plano Financeiro',
    title: 'Seus cenários e metas salvas',
    subtitle:
      'Recarregue qualquer simulação com um clique para comparar bancos, ajustar taxas ou acompanhar seu progresso.',
    guestNoticeTitle: 'Salvando localmente neste navegador',
    guestNoticeBody:
      'Entre ou crie uma conta gratuita para vincular seus cenários ao seu perfil.',
    openAuthButton: 'Entrar / Criar conta',
    signedInAs: 'Conectado como:',
    emptyTitle: 'Você ainda não tem cenários salvos',
    emptyBody:
      'Use qualquer uma das nossas calculadoras e clique em "Salvar no Meu Plano" para compará-los aqui.',
    goToCalculator: 'Ir para Calculadora',
    goToDebtPayoff: 'Ir para Sair das Dívidas',
    goToOpsVsPayroll: 'Ir para OPS vs. Folha',
    goToRadiography: 'Ir para Radiografia de Gastos',
    goToSaveVsDebt: 'Ir para Poupar vs. Dívida',
    goToSelfBenefits: 'Ir para Autobenefícios',
    goToAmazonVsLocal: 'Ir para Amazon EUA vs. Colômbia',
    typeCalculator: 'Calculadora de Crédito',
    typeDebtPayoff: 'Sair das Dívidas',
    typeOpsVsPayroll: 'OPS vs. Folha (CO)',
    typeExpenseRadiography: 'Radiografia de Gastos',
    typeSaveVsDebt: 'Poupar vs. Dívida',
    typeSelfBenefits: 'Autobenefícios (PJ)',
    typeAmazonVsLocal: 'Amazon EUA vs. Colômbia',
    entityRateLabel: 'Instituição / Taxa',
    currencyLabel: 'Moeda',
    savedOnLabel: 'Salvo em',
    loadButton: 'Carregar no simulador',
    deleteButton: 'Excluir',
    deleteAria: (name) => `Excluir cenário ${name}`,
    metricMonthlyPayment: 'Parcela est.',
    metricTotalInterest: 'Juros',
    metricDebtFreeIn: 'Sem dívidas em',
    metricInterestSaved: 'Economia em juros',
    metricOpsNet: 'Líquido OPS no bolso',
    metricPayrollReal: 'Pacote real Folha',
    metricFreeSurplus: 'Sobra livre / mês',
    metricAnnualLeak: 'Vazamento / ano',
    metricSavingsNetGain: 'Rendimento líquido',
    metricDebtInterestSaved: 'Juros evitados dívida',
    metricSelfReserveMonthly: 'Separado em caixinhas',
    metricSpendableSalary: 'Salário real livre',
    metricAmazonTotalCop: 'Total Amazon EUA',
    metricLocalTotalCop: 'Total loja local',
    monthsSuffix: 'meses',
    syncingLabel: 'Sincronizando planos na nuvem...',
    cloudSyncedBadge: 'Sincronizado com Supabase',
    localBackupBadge: 'Salvo localmente no navegador',
    printAllButton: 'Baixar / Imprimir Plano (PDF)',
    printSingleButton: 'Imprimir / PDF',
    printSingleAria: (name) => `Baixar ou imprimir cenário ${name} em PDF`,
    printReportBrand: 'Sin Letra Pequeña — comprainteligente.me',
    printReportTitle: 'Relatório Pessoal de Cenários Financeiros',
    printReportGeneratedLabel: 'Data de geração',
    printReportUserLabel: 'Titular / Sessão',
    printReportGuestUser: 'Sessão local neste navegador',
    printColScenario: 'Cenário',
    printColType: 'Simulação',
    printColEntityRate: 'Instituição / Taxa',
    printColTerm: 'Prazo',
    printColPayment: 'Parcela est.',
    printColInterest: 'Total de juros',
    printColSavings: 'Economia projetada',
    printNoSavings: 'Sem aporte extra',
    printAmountLabel: 'Valor',
    printStrategyLabel: 'Estratégia',
    printOpsOfferLabel: 'Oferta OPS',
    printPayrollOfferLabel: 'Oferta Folha',
    printRadiographyIncomeLabel: 'Renda líquida',
    printSaveVsDebtCapitalLabel: 'Capital comparado',
    printSelfBenefitsIncomeLabel: 'Renda líquida autônoma',
    printAmazonVsLocalLabel: 'Preço Amazon EUA',
    printFooterTitle: 'Nota educativa antes de assinar:',
    printFooterBody:
      'Estes valores são simulações educativas com conversão exponencial real entre taxa anual e mensal. Antes de assinar um contrato de crédito ou aceitar um cartão, confira sempre se há seguro prestamista, anuidade, IOF ou tarifas administrativas adicionais.',
  },
  legal: {
    closeAria: 'Fechar documento legal',
    navAria: 'Documentos legais e contato',
    lastUpdatedLabel: 'Última atualização: dezembro de 2026',
    tabs: {
      privacy: 'Privacidade',
      terms: 'Termos',
      affiliates: 'Transparência e Afiliados',
      about: 'Sobre Nós e Contato',
    },
    privacy: {
      title: 'Política de Privacidade',
      subtitle:
        'Explicação clara sobre o uso de dados de conta, armazenamento local, analítica web e futuras cookies publicitárias.',
      sections: [
        {
          heading: '1. Dados de conta e simulações (Supabase)',
          body: 'Você pode usar todas as calculadoras, o glossário e os guias sem criar conta. Se optar por entrar no "Meu Plano", seu e-mail, nome e cenários salvos ficam protegidos via Supabase. Sem login, seus planos ficam apenas no localStorage do próprio navegador.',
        },
        {
          heading: '2. O que nunca fazemos com seus dados',
          body: 'Não somos instituição financeira, não consultamos birôs de crédito, não pedimos CPF ou dados bancários e jamais vendemos seus dados a terceiros.',
        },
        {
          heading: '3. Analítica web, cookies de terceiros e Google AdSense',
          body: 'Para manter a plataforma gratuita no futuro, poderemos usar analítica agregada e redes como o Google AdSense (declaradas em /ads.txt). Você pode ajustar sua preferência abaixo ou nas configurações de anúncios do Google.',
        },
      ],
      preferencesTitle: 'Preferências de cookies e publicidade',
      preferencesSubtitle:
        'Escolha como salvar sua preferência de privacidade neste navegador:',
      preferenceEssentialLabel: 'Somente cookies e armazenamento essenciais (conta, idioma e acessibilidade)',
      preferenceAllLabel: 'Permitir analítica e publicidade personalizada futura (Google AdSense)',
      preferenceSavedText: 'Preferência salva neste navegador.',
      adSettingsLinkLabel: 'Configurar anúncios no Google Ads Settings',
    },
    terms: {
      title: 'Termos e Condições de Uso',
      subtitle:
        'Regras claras sobre o caráter exclusivamente educativo das ferramentas em comprainteligente.me.',
      sections: [
        {
          heading: '1. Caráter educativo e informativo',
          body: 'Todas as calculadoras, o simulador de dívidas, o glossário e os artigos têm finalidade estritamente informativa e educacional.',
        },
        {
          heading: '2. Taxas referenciais e custos extras',
          body: 'As taxas exibidas por instituição são referenciais e podem variar conforme análise de crédito. Sempre confira IOF, seguros e tarifas antes de contratar.',
        },
        {
          heading: '3. Sem oferta vinculante de crédito',
          body: 'Os cálculos seguem a Tabela Price e conversão exponencial real, não representando aprovação de empréstimo nem consultoria financeira individual.',
        },
      ],
    },
    affiliates: {
      title: 'Política de Transparência e Afiliados',
      subtitle:
        'Como o projeto se sustenta com transparência, sem vender empréstimos nem esconder letras miúdas.',
      sections: [
        {
          heading: '1. Recomendações de livros e links de afiliados',
          body: 'Em blocos editoriais como "Recursos e leituras recomendadas", alguns links podem usar parâmetros de afiliado (com rel="nofollow sponsored noopener noreferrer"), gerando uma comissão sem custo extra para você.',
        },
        {
          heading: '2. Independência total nos cálculos',
          body: 'Nenhum parceiro ou anunciante pode alterar as fórmulas, a ordem das taxas ou os resultados dos simuladores.',
        },
      ],
    },
    about: {
      title: 'Sobre Nós e Contato',
      subtitle:
        'Educação financeira direta para tomar decisões conscientes antes de assinar qualquer contrato.',
      sections: [
        {
          heading: 'Nossa missão',
          body: 'O projeto Sin Letra Pequeña (comprainteligente.me) traduz o jargão bancário para a vida real, mostrando juros, parcelas e planos de quitação com clareza.',
        },
        {
          heading: 'Canal de contato',
          body: 'Encontrou algo para melhorar ou tem dúvidas sobre privacidade? Fale conosco pelo e-mail abaixo ou pelo formulário.',
        },
      ],
      contactTitle: 'Fale diretamente conosco',
      contactEmailLabel: 'E-mail:',
      contactEmail: 'contacto@comprainteligente.me',
      formNameLabel: 'Seu nome',
      formNamePlaceholder: 'Ex. Camila Souza',
      formEmailLabel: 'Seu e-mail',
      formEmailPlaceholder: 'voce@email.com',
      formMessageLabel: 'Mensagem',
      formMessagePlaceholder: 'Conte como podemos ajudar ou qual tema gostaria de ver...',
      formSubmitButton: 'Enviar sugestão ou mensagem',
      formSubmittingButton: 'Enviando...',
      formSentNotice:
        'Abrimos seu aplicativo de e-mail para contacto@comprainteligente.me. Se preferir, escreva diretamente para esse endereço.',
      formSentSupabaseNotice:
        'Obrigado! Recebemos sua sugestão na nossa caixa de entrada e vamos analisá-la em breve.',
      formFallbackEmailPrompt: 'Prefere enviar por e-mail direto?',
      formErrorNotice:
        'Não foi possível enviar sua mensagem agora. Escreva diretamente para contacto@comprainteligente.me.',
    },
  },
  lsc: {
    regionAriaLabel: 'Janela de intérprete em Língua de Sinais Colombiana (LSC)',
    windowTitle: 'Intérprete LSC',
    sectionBadge: 'Seção atual',
    glossaryBadge: 'Termo do glossário',
    blogBadge: 'Guia do blog',
    minimizeAria: 'Minimizar janela de intérprete LSC',
    expandAria: 'Expandir janela de intérprete LSC',
    theaterEnableAria: 'Ampliar janela LSC para modo teatro (520px)',
    theaterDisableAria: 'Voltar janela LSC ao tamanho padrão',
    closeAria: 'Fechar intérprete LSC',
    minimizedHint: 'Toque para ampliar o vídeo em LSC',
    backToSectionButton: 'Ver explicação da seção',
    durationLabel: 'Duração est.:',
    productionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta seção',
    blogProductionMessage:
      'Interpretación en Lengua de Señas Colombiana (LSC) en producción — Próximamente disponible para esta guía',
    openButton: 'Ver interpretación en LSC',
    activeButton: 'Intérprete LSC ativo',
    blogHeaderBoxTitle: 'Apoio em Língua de Sinais Colombiana (LSC)',
    blogHeaderBoxSubtitle:
      'Ative o painel de LSC sincronizado com cada guia financeiro sem cobrir o texto durante a leitura.',
    inlineRegionAriaLabel:
      'Painel integrado de intérprete em Língua de Sinais Colombiana para este guia',
    dockFloatingButton: 'Abrir janela flutuante',
    closeInlineAria: 'Ocultar painel LSC',
  },
  opsVsPayroll: {
    badge: 'Salário Real Colômbia · COP',
    title: 'Calculadora OPS vs. Folha na Colômbia (Sem letras miúdas)',
    subtitle:
      'Descubra quanto sobra de verdade no bolso após pagar o PILA em prestação de serviços (OPS) na Colômbia e quanto vale um contrato formal com benefícios.',
    modeLabel: 'Qual proposta você quer avaliar?',
    modeOpsButton: 'Tenho uma proposta em OPS',
    modePayrollButton: 'Tenho uma proposta em Folha (Nómina)',
    amountLabelOps: 'Valor bruto mensal em OPS (COP)',
    amountLabelPayroll: 'Salário bruto mensal em Folha (COP)',
    amountPlaceholder: '0',
    quickExampleButton: 'Testar exemplo ($ 5.000.000 COP)',
    clearButton: 'Limpar',
    presets: [
      { label: '$ 3M COP', amount: 3_000_000 },
      { label: '$ 5M COP', amount: 5_000_000 },
      { label: '$ 8M COP', amount: 8_000_000 },
      { label: '$ 12M COP', amount: 12_000_000 },
    ],
    arlLabel: 'Nível de risco ARL (aplica-se à OPS)',
    arlAria: 'Selecionar nível de risco ARL para OPS',
    arlLevels: {
      I: 'Nível I · Risco mínimo (0,522% — escritório / remoto)',
      II: 'Nível II · Risco baixo (1,044% — comércio / logística)',
      III: 'Nível III · Risco médio (2,436% — indústria)',
      IV: 'Nível IV · Risco alto (4,350% — transporte / obras)',
      V: 'Nível V · Risco máximo (6,960% — altura / mineração)',
    },
    smmlvNote: (formattedSmmlv) =>
      `Referência Colômbia 2026: 1 SMMLV = ${formattedSmmlv} COP. Se 40% dos honorários ficar abaixo de 1 SMMLV, a contribuição PILA usa o piso mínimo de 1 SMMLV.`,
    emptyTitle: 'Digite o valor mensal em COP para revelar as letras miúdas',
    emptySubtitle:
      'Informe o valor da proposta em pesos colombianos ou use o botão de exemplo rápido para comparar OPS vs. Folha na hora.',
    verdictBadge: 'Veredito Sem Letras Miúdas',
    verdictOpsTitle: (formattedOpsGross, formattedPayrollGross) =>
      `Uma OPS de ${formattedOpsGross} equivale a um salário em Folha de ${formattedPayrollGross}`,
    verdictOpsSubtitle: (formattedNetOps, formattedSameNominalDiff) =>
      `Após Saúde, Pensão e ARL, seu líquido real em OPS é ${formattedNetOps}/mês. Se esse mesmo valor fosse pago em Folha, você receberia ${formattedSameNominalDiff}/mês a mais em pacote real.`,
    verdictPayrollTitle: (formattedPayrollGross, formattedOpsGross) =>
      `Para igualar uma Folha de ${formattedPayrollGross}, você precisa faturar ${formattedOpsGross} em OPS`,
    verdictPayrollSubtitle: (
      formattedRealPayroll,
      premiumPct,
      formattedSameNominalDiff,
    ) =>
      `Somando líquido, prima, cesantías, juros e férias, essa Folha vale ${formattedRealPayroll}/mês reais. Em OPS você precisaria cobrar ~${premiumPct}% a mais bruto (ou perderia ${formattedSameNominalDiff}/mês pelo mesmo valor nominal).`,
    sameNominalBannerTitle: 'E se oferecerem exatamente o mesmo valor nominal nos dois formatos?',
    sameNominalBannerBody: (
      formattedAmount,
      formattedOpsNet,
      formattedPayrollReal,
      formattedDiff,
      formattedYearlyDiff,
    ) =>
      `Com ${formattedAmount} brutos/mês, na OPS sobram ${formattedOpsNet} livres no bolso, enquanto na Folha o pacote real soma ${formattedPayrollReal}/mês. A Folha supera a OPS em ${formattedDiff} por mês (${formattedYearlyDiff} ao ano).`,
    opsCardBadgeOffer: 'Sua proposta atual',
    opsCardBadgeEquivalent: 'Faturamento OPS equivalente',
    opsCardTitle: 'Contrato OPS (Prestação de Serviços)',
    opsGrossLabel: 'Honorários brutos mensais',
    opsIbcLabel: 'Base IBC obrigatória (40% do bruto)',
    opsIbcFloorWarning: (formattedSmmlv) =>
      `Piso mínimo aplicado: 1 SMMLV (${formattedSmmlv}). A contribuição PILA usa esse piso mesmo com 40% menor.`,
    opsHealthLabel: 'Saúde obrigatória (12,5% do IBC)',
    opsPensionLabel: 'Previdência obrigatória (16% do IBC)',
    opsArlLabel: (level, rateLabel) => `ARL Nível ${level} (${rateLabel} do IBC)`,
    opsTotalPilaLabel: 'Total PILA mensal a pagar',
    opsNetPocketLabel: 'Líquido real no bolso',
    opsNetPocketHint: (retentionPct) =>
      `Desconto efetivo de seguridade social: ${retentionPct}% do bruto (sem contar possível retenção na fonte ou ICA).`,
    payrollCardBadgeOffer: 'Sua proposta atual',
    payrollCardBadgeEquivalent: 'Salário em Folha equivalente',
    payrollCardTitle: 'Contrato Formal (Nómina / CLT Colômbia)',
    payrollGrossLabel: 'Salário básico mensal bruto',
    payrollEmployeeDeductionsTitle: 'Descontos do trabalhador',
    payrollHealthLabel: 'Saúde (4% do salário)',
    payrollPensionLabel: 'Previdência (4% do salário)',
    payrollNetMonthlyLabel: 'Líquido mensal na conta (92%)',
    payrollBenefitsTitle: 'Benefícios pagos pela empresa (equivalente mensal)',
    payrollPrimaLabel: 'Prima de serviços (8,33%)',
    payrollCesantiasLabel: 'Cesantías (8,33%)',
    payrollInteresesLabel: 'Juros sobre cesantías (1%)',
    payrollVacacionesLabel: 'Provisão férias remuneradas (4,17%)',
    payrollTotalBenefitsLabel: 'Total de benefícios mensais (+21,83%)',
    payrollRealValueLabel: 'Pacote econômico real mensal',
    payrollRealValueHint:
      'Soma seu salário líquido mensal mais os benefícios trabalhistas colombianos proporcionais ao mês.',
    transparencyNote:
      'Cálculo educativo referencial para a Colômbia (não inclui auxílio-transporte, retenção na fonte, fundo solidário para IBC >= 4 SMMLV ou afastamentos). Use como base clara antes de negociar.',
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria:
      'Compartilhar esta comparação OPS vs. Folha no WhatsApp',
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
        'Comparação OPS vs. Folha no Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Cenário: ${modeLabel} (ARL Nível ${arlLevel})`,
        `• Em OPS faturando ${opsGross}: sobram ${opsNet} livres após PILA`,
        `• Equivale em Folha a um básico de ${payrollGross}:`,
        `  - Líquido mensal na conta: ${payrollNet}`,
        `  - Pacote real com benefícios: ${payrollReal}/mês`,
        '',
        'Calcule o seu sem letras miúdas aqui: https://comprainteligente.me/ops-vs-nomina',
      ].join('\n'),
  },
  expenseRadiography: {
    badge: 'Regra 50/30/20 · Diagnóstico',
    title: 'Radiografia de Gastos: Para onde vai o meu dinheiro?',
    subtitle:
      'Classifique suas despesas em Essenciais, Dívidas e Gastos Formiga para descobrir quanto dinheiro livre realmente sobra todo mês e quanto vaza no ano.',
    incomeLabel: 'Sua renda líquida recebida',
    incomePlaceholder: '0',
    frequencyLabel: 'Frequência',
    frequencyMonthly: 'Mensal',
    frequencyBiweekly: 'Quinzenal (× 2)',
    biweeklyCalculatedHint: (formattedMonthly) =>
      `Equivale a ${formattedMonthly} líquidos por mês.`,
    currencySelectAria: 'Alterar moeda da radiografia de gastos',
    loadExampleButton: 'Carregar exemplo típico',
    clearAllButton: 'Limpar tudo',
    emptyTitle: 'Informe sua renda líquida e seus gastos para ver a radiografia',
    emptySubtitle:
      'Comece tudo em R$ 0 ou carregue um exemplo típico para enxergar na hora seu saldo livre mensal e seus vazamentos anuais.',
    distributionTitle: 'Distribuição visual da sua renda mensal',
    distributionRuleHint: 'Guia de referência: 50% Essenciais · 30% Estilo de vida · 20% Dívidas/Reserva',
    freeSurplusLegend: 'Dinheiro livre',
    deficitLegend: 'Déficit mensal',
    diagnosticFreeTitle: (formattedAmount) =>
      `Sobram ${formattedAmount} livres por mês`,
    diagnosticFreeSubtitle: (surplusPct) =>
      `Equivale a ${surplusPct}% da sua renda líquida. Use esse excedente para quitar dívidas ou montar sua reserva de emergência.`,
    diagnosticZeroTitle: 'No limite: você gasta exatamente tudo o que ganha (0 livre)',
    diagnosticZeroSubtitle:
      'Ainda não está no negativo, mas qualquer imprevisto empurra você para o cartão. Revise primeiro os gastos formiga.',
    diagnosticDeficitTitle: (formattedDeficit) =>
      `Alerta: déficit de ${formattedDeficit} por mês`,
    diagnosticDeficitSubtitle:
      'Você está gastando mais do que recebe. Corte saídas, assinaturas e pequenos gastos diários antes de assumir novas parcelas.',
    cardTotalSpentLabel: 'Total gasto no mês',
    cardTotalSpentSub: (pctOfIncome) => `Consome ${pctOfIncome}% da sua renda líquida`,
    cardFreeCashLabel: 'Dinheiro livre real / mês',
    cardDeficitCashLabel: 'Falta no mês (déficit)',
    cardAnnualLeakLabel: 'Vazamento anual em gastos formiga',
    cardAnnualLeakSub: (formattedMonthly) =>
      `${formattedMonthly}/mês × 12 meses em estilo de vida e pequenos prazeres`,
    transferSurplusButton: 'Levar este excedente para Sair das Dívidas',
    transferSurplusDisabledHint:
      'É preciso ter saldo livre acima de 0 para enviá-lo como aporte extra em Sair das Dívidas.',
    shareWhatsappButton: 'Compartilhar diagnóstico no WhatsApp',
    shareWhatsappAria:
      'Compartilhar diagnóstico da minha radiografia de gastos no WhatsApp',
    groupMeta: {
      essentials: {
        title: 'Essenciais (Necessidades)',
        subtitle: 'Moradia, contas da casa, mercado, transporte e saúde.',
        benchmarkLabel: 'Meta ref. ≤ 50%',
      },
      debts: {
        title: 'Dívidas e Compromissos',
        subtitle: 'Faturas de cartão de crédito, empréstimos e consignados.',
        benchmarkLabel: 'Meta ref. ≤ 20%',
      },
      lifestyle: {
        title: 'Estilo de Vida e Gastos Formiga',
        subtitle: 'Lazer, delivery, assinaturas, cafés e compras diárias.',
        benchmarkLabel: 'Meta ref. ≤ 30%',
      },
    },
    ofIncomeSuffix: '% da renda',
    amountInputAria: (itemLabel) => `Valor mensal para ${itemLabel}`,
    removeCustomItemAria: (itemLabel) => `Remover item ${itemLabel}`,
    addItemButton: '+ Adicionar item',
    addItemPlaceholder: 'Nome da despesa (ex. Academia, Pet)',
    addItemConfirm: 'Adicionar',
    addItemCancel: 'Cancelar',
    defaultItems: [
      {
        id: 'rent',
        group: 'essentials',
        label: 'Aluguel / Financiamento',
        exampleAmount: 1_800,
      },
      {
        id: 'utilities',
        group: 'essentials',
        label: 'Contas da casa (água, luz, internet)',
        exampleAmount: 320,
      },
      {
        id: 'groceries',
        group: 'essentials',
        label: 'Mercado / Alimentação',
        exampleAmount: 950,
      },
      {
        id: 'transport',
        group: 'essentials',
        label: 'Transporte / Combustível',
        exampleAmount: 420,
      },
      {
        id: 'health-edu',
        group: 'essentials',
        label: 'Saúde / Educação',
        exampleAmount: 280,
      },
      {
        id: 'cards',
        group: 'debts',
        label: 'Parcelas de cartão de crédito',
        exampleAmount: 450,
      },
      {
        id: 'loans',
        group: 'debts',
        label: 'Empréstimos / Financiamentos',
        exampleAmount: 380,
      },
      {
        id: 'payroll-deductions',
        group: 'debts',
        label: 'Crédito consignado',
        exampleAmount: 0,
      },
      {
        id: 'dining-delivery',
        group: 'lifestyle',
        label: 'Saídas / Delivery',
        exampleAmount: 350,
        isAntExpense: true,
      },
      {
        id: 'subscriptions',
        group: 'lifestyle',
        label: 'Assinaturas (streaming, apps)',
        exampleAmount: 140,
        isAntExpense: true,
      },
      {
        id: 'treats-coffee',
        group: 'lifestyle',
        label: 'Cafés / Lanches / Gastos diários',
        exampleAmount: 260,
        isAntExpense: true,
      },
    ],
    exampleIncome: '6200',
    transparencyNote:
      'A regra 50/30/20 é um guia educativo flexível: em capitais com aluguel caro os essenciais podem passar de 50%. O essencial é medir seu saldo livre real sem se enganar.',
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
        'Minha Radiografia de Gastos no Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Renda líquida mensal: ${monthlyIncome}`,
        `• Total gasto: ${totalSpent}`,
        `• ${freeOrDeficitLine}`,
        `• Essenciais: ${essentialsTotal} | Dívidas: ${debtsTotal} | Estilo de vida e formiga: ${lifestyleTotal}`,
        `• Projeção anual em gastos formiga e lazer: ${annualLeak}/ano`,
        '',
        'Faça sua radiografia grátis aqui: https://comprainteligente.me/radiografia-gastos',
      ].join('\n'),
  },
  saveVsDebt: {
    badge: 'Decisão Inteligente · Taxa Anual',
    title: 'Simulador Poupar vs. Quitar Dívida',
    subtitle:
      'Tem um bônus, 13º ou reserva mensal enquanto paga dívidas? Descubra se rende mais deixar aplicado ou amortizar o saldo devedor.',
    modeLabel: 'Como você vai usar esse valor?',
    modeLumpSum: 'Valor único disponível (13º / bônus / reserva)',
    modeMonthly: 'Aporte mensal equivalente',
    amountLabelLumpSum: 'Dinheiro disponível hoje',
    amountLabelMonthly: 'Valor que você separaria por mês',
    amountPlaceholder: '0',
    currencySelectAria: 'Alterar moeda do simulador Poupar vs. Quitar Dívida',
    loadExampleButton: 'Carregar exemplo típico (R$ 8.000)',
    clearButton: 'Limpar',
    exampleAmount: '8000',
    savingsRateLabel: 'Taxa anual da aplicação (% a.a.)',
    savingsPresets: [
      { label: 'Conta / CDB ~11% a.a.', rate: 11 },
      { label: 'Tesouro / CDB ~10,5% a.a.', rate: 10.5 },
      { label: 'Reserva conservadora ~9% a.a.', rate: 9 },
    ],
    debtRateLabel: 'Taxa anual da dívida ativa (% a.a.)',
    debtPresets: [
      { label: 'Cartão / Parcelado ~25% a.a.', rate: 25 },
      { label: 'Empréstimo pessoal ~18,5% a.a.', rate: 18.5 },
      { label: 'Financiamento subsidiado ~9% a.a.', rate: 9 },
    ],
    monthsLabel: 'Prazo da comparação',
    monthsPresets: [6, 12, 24, 36, 48, 60],
    monthPlural: 'meses',
    emptyTitle: 'Digite o valor disponível para revelar a conta real',
    emptySubtitle:
      'Informe quanto dinheiro você tem (ou use o exemplo típico) para comparar uma aplicação a 11% a.a. contra uma dívida a 25% a.a.',
    verdictBadge: 'Veredito Sem Letras Miúdas',
    verdictPayDebtTitle: (formattedLoss, savingsRate, debtRate) =>
      `Sem letras miúdas: você perde ${formattedLoss} líquidos se poupar a ${savingsRate}% a.a. devendo a ${debtRate}% a.a.`,
    verdictPayDebtSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `Sua aplicação renderia ${formattedSavingsNet} líquidos (já descontando 4% de retenção ref.), mas a dívida custará ${formattedDebtSaved} em juros. Quitar a dívida garante retorno livre de imposto.`,
    verdictSaveTitle: (formattedGain, debtRate) =>
      `Sem letras miúdas: poupar deixa ${formattedGain} líquidos a favor diante de uma dívida a ${debtRate}% a.a.`,
    verdictSaveSubtitle: (formattedSavingsNet, formattedDebtSaved) =>
      `O rendimento líquido da aplicação (${formattedSavingsNet}) supera os juros dessa dívida (${formattedDebtSaved}). Nesse caso específico, manter investido compensa mais.`,
    verdictTieTitle: 'Empate matemático entre poupar e quitar a dívida',
    verdictTieSubtitle:
      'O rendimento líquido após retenção fica praticamente igual ao custo de juros da sua dívida.',
    scenarioABadge: 'Cenário A · Poupar',
    scenarioATitle: 'Guardar em conta remunerada / CDB',
    scenarioAContributedLabel: 'Capital total aplicado',
    scenarioAGrossYieldLabel: 'Rendimento bruto acumulado',
    scenarioAWithholdingLabel: 'Retenção de referência (4%)',
    scenarioANetYieldLabel: 'Rendimento líquido real',
    scenarioAFinalBalanceLabel: 'Saldo final líquido acumulado',
    scenarioBBadge: 'Cenário B · Amortizar Dívida',
    scenarioBTitle: 'Amortizar o saldo principal da dívida',
    scenarioBAppliedLabel: 'Capital abatido da dívida',
    scenarioBDebtRateLabel: 'Taxa anual da dívida',
    scenarioBInterestSavedLabel: 'Juros que você deixa de pagar',
    scenarioBTotalBenefitLabel: 'Benefício total liberado (capital + juros)',
    scenarioBHint:
      'Cada real abatido do principal para de gerar juros compostos contra você — equivale a um ganho garantido na taxa da dívida.',
    transparencyNote:
      'Nota educativa: usa retenção referencial de 4% sobre rendimentos financeiros (padrão de referência colombiano). Mantenha sempre uma pequena reserva de emergência antes de usar todo o caixa.',
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria:
      'Compartilhar simulação Poupar vs. Quitar Dívida no WhatsApp',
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
        'Simulação Poupar vs. Quitar Dívida no Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Modalidade: ${modeLabel} (${capitalFormatted} em ${months} meses)`,
        `• Cenário A (Aplicação ${savingsRate}% - 4% retenção): +${savingsNetFormatted} líquidos`,
        `• Cenário B (Amortizar dívida ${debtRate}%): ${debtSavedFormatted} de juros evitados`,
        `• Veredito: ${verdictLine}`,
        '',
        'Faça sua conta sem letras miúdas aqui: https://comprainteligente.me/ahorrar-vs-deuda',
      ].join('\n'),
  },
  selfBenefits: {
    badge: 'Autônomos e OPS · Caixinhas',
    title: 'Planejador de "Autobenefícios" (OPS / Freelance / PJ)',
    subtitle:
      'Quem trabalha por conta própria não recebe 13º, férias nem janeiro garantido. Descubra quanto separar por mês em caixinhas para blindar o seu ano.',
    incomeLabel: 'Sua renda líquida mensal recebida (após descontos)',
    incomePlaceholder: '0',
    currencySelectAria: 'Alterar moeda do planejador de Autobenefícios',
    loadExampleButton: 'Carregar exemplo típico ($ 4.500.000)',
    clearButton: 'Limpar',
    exampleAmount: '4500000',
    presets: [
      { label: '2,5M', amount: 2_500_000 },
      { label: '4,5M', amount: 4_500_000 },
      { label: '7M', amount: 7_000_000 },
      { label: '10M', amount: 10_000_000 },
    ],
    uncoveredMonthsLabel: 'Meses sem contrato por ano ("Buraco de Janeiro")',
    uncoveredMonthsOptions: [
      { months: 1, label: '1 mês', workedHint: '11 meses trabalhados' },
      { months: 2, label: '2 meses', workedHint: '10 meses trabalhados' },
      { months: 3, label: '3 meses', workedHint: '9 meses trabalhados' },
    ],
    vacationDaysLabel: 'Dias de descanso remunerado por ano',
    vacationDaysPresets: [10, 15, 20, 30],
    daysSuffix: 'dias',
    emptyTitle: 'Informe sua renda líquida para calcular suas 3 caixinhas',
    emptySubtitle:
      'Comece em 0 ou carregue o exemplo típico para saber quanto transferir para caixinhas todo pagamento e quanto você pode gastar com calma.',
    summaryBadge: 'Sua Divisão Automática Todo Mês',
    summaryReserveTitle: 'Total a separar para caixinhas',
    summaryReserveSub: (pct) =>
      `Transfira ${pct}% assim que receber para garantir 13º/Prima, Férias e reserva de meses parados.`,
    summarySpendableTitle: 'Seu salário real disponível para gastar',
    summarySpendableSub: (pct) =>
      `Estes ${pct}% podem pagar moradia, mercado, contas e lazer sem desorganizar o resto do ano.`,
    distributionTitle: 'Como cada pagamento mensal é dividido',
    spendableLegend: 'Salário disponível',
    primaCardTitle: 'Caixinha 13º / Prima Própria',
    primaCardBadge: 'Junho e Dezembro',
    primaCardDesc:
      'Separe 8,33% por mês para pagar a si mesmo meio salário extra em junho e meio em dezembro.',
    primaHalfYearLabel: (formattedHalfYear) =>
      `Parcela semestral (jun / dez): ${formattedHalfYear}`,
    vacationCardTitle: 'Caixinha Férias Remuneradas',
    vacationCardBadge: 'Descanso tranquilo',
    vacationCardDesc: (days) =>
      `Reserva proporcional para tirar ${days} dias de folga no ano sem ficar sem renda.`,
    vacationAnnualLabel: (formattedAnnual) =>
      `Fundo anual de descanso: ${formattedAnnual}`,
    januaryGapCardTitle: 'Caixinha "Buraco de Janeiro"',
    januaryGapCardBadge: 'Meses sem contrato',
    januaryGapCardDesc: (uncoveredMonths, workedMonths) =>
      `Divide o custo de sustentar ${uncoveredMonths} ${uncoveredMonths === 1 ? 'mês' : 'meses'} sem contrato pelos ${workedMonths} meses trabalhados.`,
    januaryGapAnnualLabel: (formattedReserve) =>
      `Colchão meta para pausas: ${formattedReserve}`,
    ofIncomeSuffix: '% do líquido',
    transparencyNote:
      'Dica prática: deixe essas 3 caixinhas em uma conta separada com rendimento diário para que seu dinheiro renda juros até a chegada das férias ou de janeiro.',
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria:
      'Compartilhar plano de Autobenefícios no WhatsApp',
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
        'Meu plano de Autobenefícios no Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Renda líquida mensal: ${incomeFormatted}`,
        `• Total separado em caixinhas: ${totalReserveFormatted}/mês (${reservePct}%)`,
        `  - Prima / 13º próprio (8,33%): ${primaFormatted}/mês`,
        `  - Férias (${vacationDays} dias): ${vacationFormatted}/mês`,
        `  - Meses sem contrato (${uncoveredMonths} ${uncoveredMonths === 1 ? 'mês' : 'meses'}): ${januaryGapFormatted}/mês`,
        `• Salário real disponível: ${spendableFormatted}/mês (${spendablePct}%)`,
        '',
        'Calcule suas caixinhas grátis aqui: https://comprainteligente.me/autoprestaciones',
      ].join('\n'),
  },
  amazonVsLocal: {
    badge: 'Compra Inteligente Colômbia · USD vs. COP',
    title: 'Amazon EUA vs. Loja Local na Colômbia',
    subtitle:
      'Calcule o custo real em pesos colombianos (COP) pela regra de envios expressos da Colômbia (frete grátis a partir de US$ 35, isenção até US$ 200 ou tarifa + IVA sobre CIF) frente à compra local à vista ou parcelada.',
    amazonPriceLabel: 'Preço do produto na Amazon EUA (USD)',
    amazonPricePlaceholder: '0',
    trmLabel: 'TRM editável (COP por 1 USD)',
    trmPlaceholder: '4350',
    trmHint: 'Ajuste a cotação do dólar conforme seu cartão ou câmbio do dia.',
    shippingLabel: 'Frete internacional estimado (USD)',
    shippingAutoFreeHint:
      'Acima de US$ 35 aplica Frete Grátis elegível para a Colômbia (US$ 0). Ajuste caso o vendedor cobre frete.',
    shippingUnder35Hint:
      'Abaixo de US$ 35, há frete internacional estimado (ex. US$ 15 ref.). Continua isento de IVA e tarifa aduaneira.',
    shippingOver200Hint:
      'Acima de US$ 200, itens elegíveis mantêm US$ 0 de frete (ou edite se houver frete) e a alfândega aplica imposto sobre o CIF.',
    localPriceLabel: 'Preço na loja local da Colômbia (COP)',
    localPricePlaceholder: '0',
    localPaymentLabel: 'Como você pagaria localmente?',
    localOptionCash: 'À vista (1x)',
    localOption12: 'Em 12 parcelas',
    localOption24: 'Em 24 parcelas',
    localEaLabel: 'Taxa do cartão ou crédito local (% E.A.)',
    localEaPresets: [
      { label: '0% sem juros', rate: 0 },
      { label: '18,5% Crédito pessoal', rate: 18.5 },
      { label: '25% Cartão ref.', rate: 25 },
      { label: '28,5% Teto ref.', rate: 28.5 },
    ],
    loadExampleButton: 'Testar exemplo (US$ 149 vs. $ 950.000 COP)',
    clearButton: 'Limpar',
    exampleAmazonUsd: '149',
    exampleLocalCop: '950000',
    quickPresets: [
      { label: '< US$ 35 (US$ 28 vs $ 210k)', usd: '28', localCop: '210000' },
      { label: 'Isento (US$ 149 vs $ 950k)', usd: '149', localCop: '950000' },
      { label: '> US$ 200 (US$ 320 vs $ 1,75M)', usd: '320', localCop: '1750000' },
    ],
    tierUnder35Badge: 'Faixa < US$ 35 · Com frete + 0% impostos',
    tierUnder35Desc:
      'Não atinge o mínimo de US$ 35 para frete grátis, somando frete internacional, mas segue isento de IVA e tarifa por estar abaixo de US$ 200.',
    tierExemptBadge: 'Faixa US$ 35 – US$ 200 · Frete Grátis + 0% IVA e 0% Tarifa',
    tierExemptDesc:
      'Faixa ideal de importação na Colômbia: frete grátis elegível na Amazon e isenção total de IVA (0%) e tarifa (0%) para envios urgentes.',
    tierOver200Badge: 'Faixa > US$ 200 · Tarifa ref. (10%) + IVA (19%)',
    tierOver200Desc:
      'Supera o teto de US$ 200 FOB: estima-se tarifa referencial de 10% sobre CIF mais IVA de 19% sobre (CIF + Tarifa) na alfândega.',
    emptyTitle: 'Informe o valor na Amazon EUA e na loja local para comparar',
    emptySubtitle:
      'Digite o preço em dólares (USD), ajuste a TRM e compare com o preço local em COP à vista ou parcelado em 12 ou 24 vezes.',
    verdictBadge: 'Veredito Compra Inteligente',
    verdictAmazonTitle: (formattedSavings) =>
      `Você economiza ${formattedSavings} trazendo da Amazon EUA`,
    verdictAmazonSubtitle: (formattedAmazonCop, formattedLocalCop, paymentLabel) =>
      `O custo final posto na Colômbia seria ${formattedAmazonCop}, contra ${formattedLocalCop} localmente (${paymentLabel}).`,
    verdictAmazonCloseCallNote:
      'Nota transparente: a diferença é pequena; avalie se a garantia local imediata compensa pagar um pouco mais.',
    verdictLocalTitle: (formattedExtra) =>
      `Compensa comprar localmente (${formattedExtra} mais barato com garantia/impostos)`,
    verdictLocalSubtitleOver200: (formattedAmazonCop, formattedTaxesCop, formattedLocalCop) =>
      `Acima de US$ 200, os ${formattedTaxesCop} estimados em impostos elevam a importação para ${formattedAmazonCop}, superando os ${formattedLocalCop} locais.`,
    verdictLocalSubtitleStandard: (formattedAmazonCop, formattedLocalCop) =>
      `Importar custaria ${formattedAmazonCop}, enquanto localmente você paga ${formattedLocalCop} com garantia direta.`,
    verdictTieTitle: 'Empate técnico: vale comprar localmente pela garantia imediata',
    verdictTieSubtitle:
      'O custo final de importação praticamente empata com o preço local; a garantia direta faz diferença.',
    amazonCardBadge: 'Cenário A · Amazon EUA',
    amazonCardTitle: 'Importação simplificada para a Colômbia',
    amazonProductRow: 'Preço do produto (FOB)',
    amazonShippingRow: 'Frete internacional estimado',
    amazonFreeShippingTag: 'Frete Grátis (US$ 0)',
    amazonCifRow: 'Base CIF aduaneira (Produto + Frete)',
    amazonTariffRow: 'Tarifa referencial (10% sobre CIF)',
    amazonVatRow: 'IVA importação (19% sobre CIF + Tarifa)',
    amazonExemptTag: 'Isento 0%',
    amazonTotalUsdRow: 'Total estimado em USD',
    amazonTotalCopLabel: 'Custo real em pesos colombianos (COP)',
    localCardBadge: 'Cenário B · Loja Local na Colômbia',
    localCardTitle: 'Preço local (à vista vs. parcelado)',
    localCashRow: 'Preço à vista (1x)',
    local12MonthsRow: 'Parcelado em 12x',
    local24MonthsRow: 'Parcelado em 24x',
    localInstallmentDetail: (formattedMonthly, formattedInterest) =>
      `${formattedMonthly}/mês · ${formattedInterest} de juros`,
    localSelectedTotalLabel: 'Total comparado na forma escolhida',
    localSelectedExtraInterestHint: (formattedInterest) =>
      `Inclui ${formattedInterest} adicionais em juros em relação ao pagamento à vista.`,
    searchBlockBadge: 'Busca Direta na Amazon EUA',
    searchBlockTitle: 'Confira o preço atual e elegibilidade de Frete Grátis para a Colômbia',
    searchBlockSubtitle:
      'Pesquise o item exato na Amazon dos EUA antes de decidir e verifique se o anúncio indica frete grátis e depósito de impostos.',
    searchInputLabel: 'Qual produto você quer buscar na Amazon EUA?',
    searchInputPlaceholder: 'Ex. Fones Sony WH-1000XM5, Kindle, SSD 1TB...',
    searchButtonLabel: 'Buscar na Amazon EUA',
    searchGeneralButtonLabel: 'Explorar Amazon EUA',
    searchQuickChips: [
      'Kindle Paperwhite',
      'Fones Sony Bluetooth',
      'SSD NVMe 1TB',
      'Teclado mecânico',
    ],
    affiliateDisclosureTitle: 'Transparência e aviso de afiliados:',
    affiliateDisclosureBody:
      'Este bloco está preparado com suporte oficial de afiliado Amazon (ID configurado via ambiente / OneLink). Ao comprar por este link, o Sin Letra Pequeña pode receber comissão sem nenhum custo extra para você, sem alterar os cálculos.',
    transparencyNote:
      'Nota educativa aduaneira: a isenção de 0% de IVA e 0% de tarifa vale para envios urgentes na Colômbia até US$ 200 FOB. Acima de US$ 200, alíquotas reais variam conforme a NCM/subpartida.',
    shareWhatsappButton: 'Compartilhar no WhatsApp',
    shareWhatsappAria: 'Compartilhar comparação Amazon EUA vs. Colômbia no WhatsApp',
    whatsappMessage: ({
      amazonUsd,
      trm,
      amazonTotalCop,
      localTotalCop,
      localModeLabel,
      verdictLine,
    }) =>
      [
        'Comparação Amazon EUA vs. Colômbia no Sin Letra Pequeña (comprainteligente.me)',
        '',
        `• Produto Amazon EUA: ${amazonUsd} (TRM ${trm})`,
        `• Custo na Colômbia: ${amazonTotalCop}`,
        `• Loja local (${localModeLabel}): ${localTotalCop}`,
        `• Veredito: ${verdictLine}`,
        '',
        'Compare antes de comprar aqui: https://comprainteligente.me/amazon-usa-vs-colombia',
      ].join('\n'),
  },
  toolGuides: {
    calculator: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Seus dados',
          title: 'O que você deve informar',
          body: 'Digite quanto pretende pegar emprestado ou parcelar, escolha o número de meses e informe a taxa de juros ou selecione um banco de referência na lista.',
        },
        {
          badge: 'Passo 2 · O cálculo real',
          title: 'O que a ferramenta faz por trás',
          body: 'Converte a taxa anual para a taxa mensal composta real e calcula a parcela fixa (Tabela Price), separando o principal dos juros totais.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'Veja o total de juros extras no fim do prazo e teste somar uma pequena amortização mensal extra para descobrir quantos meses e dinheiro você economiza.',
        },
      ],
    },
    opsVsPayroll: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Sua proposta',
          title: 'O que você deve informar',
          body: 'Escolha se a proposta é em contrato OPS (autônomo) ou Folha formal na Colômbia, informe o valor bruto mensal em COP e selecione o nível de risco ARL.',
        },
        {
          badge: 'Passo 2 · PILA e benefícios',
          title: 'O que a ferramenta faz por trás',
          body: 'Na OPS desconta Saúde, Pensão e ARL sobre 40% (piso de 1 SMMLV). Na Folha desconta 8% e soma Prima, Cesantías, juros e férias proporcionais.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'Compare o valor líquido no bolso em OPS contra o pacote mensal real da Folha e use o valor equivalente para negociar seus honorários sem sair perdendo.',
        },
      ],
    },
    expenseRadiography: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Seus gastos',
          title: 'O que você deve informar',
          body: 'Informe sua renda líquida (mensal ou quinzenal) e preencha seus gastos aproximados em três blocos: Essenciais, Dívidas e Estilo de Vida / Gastos Formiga.',
        },
        {
          badge: 'Passo 2 · Seu balanço',
          title: 'O que a ferramenta faz por trás',
          body: 'Compara seus três grupos com o guia 50/30/20, revela sua sobra livre real ou déficit mensal e projeta em 12 meses o vazamento com pequenos gastos.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'Se houver saldo livre positivo, envie-o com um clique para Sair das Dívidas. Se estiver no vermelho, corte primeiro os vazamentos anuais menos essenciais.',
        },
      ],
    },
    saveVsDebt: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Valor e taxas',
          title: 'O que você deve informar',
          body: 'Escolha aporte único ou mensal, informe o valor disponível, a taxa do seu investimento/CDB e a taxa anual da sua dívida ativa.',
        },
        {
          badge: 'Passo 2 · Duelo matemático',
          title: 'O que a ferramenta faz por trás',
          body: 'Projeta o rendimento líquido da sua reserva no prazo escolhido (descontando imposto de referência de 4%) contra os juros compostos evitados ao amortizar a dívida.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'Quando a dívida custa mais do que o rendimento líquido do seu dinheiro guardado, o veredito mostra exatamente quanto você perde se não abater a dívida primeiro.',
        },
      ],
    },
    selfBenefits: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Renda líquida',
          title: 'O que você deve informar',
          body: 'Informe sua renda mensal líquida como autônomo/OPS após encargos, quantos meses costuma ficar sem contrato no ano e quantos dias de férias deseja.',
        },
        {
          badge: 'Passo 2 · Suas 3 caixinhas',
          title: 'O que a ferramenta faz por trás',
          body: 'Calcula o percentual exato para separar seu 13º próprio (8,33%), férias remuneradas proporcionais e o colchão dos meses parados diluído nos meses trabalhados.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'Assim que receber, transfira o valor das caixinhas para uma conta separada e viva tranquilo com o "Salário real livre" sem sufoco na virada do ano.',
        },
      ],
    },
    amazonVsLocal: {
      title: 'Como funciona esta ferramenta? (em 3 passos simples)',
      showLabel: 'Ver guia',
      hideLabel: 'Ocultar guia',
      steps: [
        {
          badge: 'Passo 1 · Preços e TRM',
          title: 'O que você deve informar',
          body: 'Digite o preço na Amazon EUA (USD), ajuste a cotação TRM em COP, informe o preço na loja local da Colômbia e escolha à vista ou parcelado em 12/24x.',
        },
        {
          badge: 'Passo 2 · Regra aduaneira',
          title: 'O que a ferramenta faz por trás',
          body: 'Entre US$ 35 e US$ 200 aplica frete grátis elegível e 0% imposto; abaixo de US$ 35 soma frete; acima de US$ 200 estima 10% tarifa + 19% IVA sobre CIF vs. parcelas locais.',
        },
        {
          badge: 'Passo 3 · Sua decisão',
          title: 'Como interpretar o resultado',
          body: 'O veredito mostra quanto você economiza importando dos EUA ou quando vale mais comprar localmente pelos impostos e pela garantia imediata.',
        },
      ],
    },
  },
}
