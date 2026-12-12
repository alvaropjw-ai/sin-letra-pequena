import type {
  BlogCategory,
  BlogRelatedTool,
  Language,
  RecommendedBookId,
} from '../i18n'

export type RelatedTool = BlogRelatedTool

export interface BlogCoverImage {
  url: string
  alt: string
}

export interface BlogArticleSection {
  heading: string
  paragraphs: string[]
}

export interface LocalizedBlogContent {
  title: string
  summary: string
  keyTakeaways: [string, string, string]
  sections: BlogArticleSection[]
}

export interface BlogPost {
  id: string
  slug: string
  category: BlogCategory
  readTimeMinutes: number
  publishedDate: string
  relatedTool: RelatedTool
  recommendedBookIds: [RecommendedBookId, RecommendedBookId]
  coverImage: BlogCoverImage
  translations: Record<Language, LocalizedBlogContent>
}

export interface LocalizedBlogPost extends LocalizedBlogContent {
  id: string
  slug: string
  category: BlogCategory
  readTimeMinutes: number
  publishedDate: string
  relatedTool: RelatedTool
  recommendedBookIds: [RecommendedBookId, RecommendedBookId]
  coverImage: BlogCoverImage
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'pago-minimo-tarjeta',
    slug: 'trampa-pago-minimo-tarjeta-credito',
    category: 'cards',
    readTimeMinutes: 4,
    publishedDate: '2026-12-01',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1556740720-776b84291f8e?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona pagando con tarjeta de crédito en una mesa de cafetería junto a un teléfono móvil y un café',
    },
    translations: {
      es: {
        title: 'La trampa del pago mínimo en tarjetas de crédito',
        summary:
          'Pagar solo el mínimo parece un alivio mensual, pero hace que casi todo tu dinero se vaya en intereses y tardes años en salir de una compra pequeña.',
        keyTakeaways: [
          'El pago mínimo está diseñado para mantener el crédito vivo, no para liberarte rápido.',
          'Con tasas cercanas al 28% E.A., gran parte del mínimo cubre intereses, seguros y cuota de manejo.',
          'Abonar un extra fijo cada mes —aunque sea $ 50.000 o $ 100.000— recorta años de deuda.',
        ],
        sections: [
          {
            heading: '¿Por qué el extracto te invita a pagar tan poquito?',
            paragraphs: [
              'Cuando llega el extracto de tu tarjeta en Colombia, ves dos cifras: el pago total del mes y el pago mínimo. Ese mínimo suele rondar entre el 3% y el 5% del saldo total, más los intereses causados y cargos fijos como cuota de manejo o seguro de deudores.',
              'El problema es que al pagar solo el mínimo, reduces una fracción diminuta del capital que debes. El resto sigue generando intereses el mes siguiente, convirtiendo una compra de fin de semana en una deuda que dura años.',
            ],
          },
          {
            heading: 'Un ejemplo real en pesos colombianos',
            paragraphs: [
              'Imagina una deuda de $ 2.800.000 en tarjeta de crédito al 28% E.A. (equivale a 2,08% M.V. real). Solo en el primer mes se generan alrededor de $ 58.200 en intereses. Si tu pago mínimo fuera de $ 120.000 (y además pagas $ 25.000 de cuota de manejo), apenas estarías bajando $ 36.800 de la deuda real.',
              'Si en cambio fijas una cuota constante de $ 260.000 o destinas un abono extra mensual a capital, liquidas la tarjeta en menos de un año y ahorras cientos de miles de pesos que no se lleva el banco.',
            ],
          },
          {
            heading: 'Cómo romper el ciclo desde este mes',
            paragraphs: [
              'Primero, deja de diferir compras diarias como mercado o gasolina a varias cuotas: todo a 1 cuota sin interés. Segundo, nunca pagues solo el mínimo automático; define una cuota fija más alta y mantenla incluso cuando el mínimo del extracto vaya bajando.',
            ],
          },
        ],
      },
      en: {
        title: 'The Credit Card Minimum Payment Trap',
        summary:
          'Paying only the minimum feels harmless each month, yet it funnels most of your cash into interest and stretches a modest balance across years.',
        keyTakeaways: [
          'Minimum payments are engineered to keep your balance open, not to help you finish early.',
          'At 24% APR, a huge slice of a minimum bill pays monthly interest instead of reducing principal.',
          'Locking in a higher fixed monthly payment cuts years off your payoff timeline.',
        ],
        sections: [
          {
            heading: 'Why your statement makes the minimum look tempting',
            paragraphs: [
              'Every credit card statement highlights a tiny minimum due — often just 2% to 3% of your balance, or interest plus 1% of principal. It keeps your account in good standing while leaving nearly the entire debt intact.',
              'Because the minimum shrinks as your balance slowly drops, sticking to the minimum stretches repayment for years and multiplies the total cost of whatever you bought.',
            ],
          },
          {
            heading: 'How the math works on a $2,800 balance',
            paragraphs: [
              'On a $2,800 card balance at 24% APR (~1.81% effective monthly rate), month one generates roughly $51 in interest alone. If your minimum payment is $80, only $29 actually reduces what you owe.',
              'By adding an extra $100 to $150 each month and keeping that total payment fixed until the balance hits $0, you wipe out the card in well under two years and keep hundreds of dollars in your pocket.',
            ],
          },
          {
            heading: 'Three habits to escape minimum-payment mode',
            paragraphs: [
              'Freeze new revolving charges while paying down the card, choose one priority balance (either highest APR or smallest balance), and automate a fixed monthly transfer above the minimum.',
            ],
          },
        ],
      },
      pt: {
        title: 'A armadilha do pagamento mínimo no cartão de crédito',
        summary:
          'Pagar apenas o mínimo parece aliviar o mês, mas joga quase todo o seu dinheiro para os juros e transforma uma compra simples em anos de dívida.',
        keyTakeaways: [
          'O pagamento mínimo foi feito para manter o saldo rendendo juros ao banco, não para quitar rápido.',
          'No parcelamento da fatura ou rotativo, grande parte da parcela paga encargos e IOF antes do capital.',
          'Definir um valor fixo acima do mínimo todo mês derruba drasticamente o prazo e os juros totais.',
        ],
        sections: [
          {
            heading: 'Por que o mínimo da fatura engana tanto',
            paragraphs: [
              'Quando a fatura aperta, o valor mínimo (ou o parcelamento de fatura) parece uma saída rápida. Porém, o restante não pago entra em juros altíssimos e passa a gerar novos encargos no mês seguinte.',
              'Mesmo quando a parcela mínima cabe no bolso, você abate muito pouco do valor original da compra e acaba pagando o produto duas ou três vezes.',
            ],
          },
          {
            heading: 'Um exemplo prático em reais',
            paragraphs: [
              'Em um saldo de R$ 3.500 a 48% a.a. (cerca de 3,32% a.m. real), só no primeiro mês os juros passam de R$ 116. Se você paga apenas R$ 180, quase dois terços do dinheiro somem em juros e apenas R$ 64 diminuem a dívida.',
              'Ao somar um aporte extra mensal fixo e direcionar as sobras para a dívida prioritária, você encurta o prazo em vários meses e economiza centenas ou milhares de reais.',
            ],
          },
          {
            heading: 'Como sair desse ciclo neste mês',
            paragraphs: [
              'Interrompa novos parcelamentos no mesmo cartão enquanto quita o saldo, escolha a estratégia Avalanche ou Bola de Neve e trate o pagamento acima do mínimo como conta fixa prioritária.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'entender-tasas-reales',
    slug: 'como-entender-tasas-reales-ea-mv-apr',
    category: 'rates',
    readTimeMinutes: 5,
    publishedDate: '2026-12-03',
    relatedTool: 'calculator',
    recommendedBookIds: ['la-psicologia-del-dinero', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Computador portátil sobre escritorio mostrando gráficos y métricas financieras para comparar tasas reales',
    },
    translations: {
      es: {
        title: 'Cómo entender las tasas reales: E.A. vs. M.V. sin enredos',
        summary:
          'Dividir la tasa anual entre 12 es el error más común al evaluar un crédito. Aprende a convertir Efectiva Anual (E.A.) a Mes Vencido (M.V.) real en segundos.',
        keyTakeaways: [
          'La tasa E.A. no se divide entre 12: la conversión real usa interés compuesto con raíz doceava.',
          'Por ejemplo, 28% E.A. equivale a 2,08% M.V. real (y no a 2,33%).',
          'Siempre compara créditos distintos pasándolos a la misma regla: tasa Efectiva Anual.',
        ],
        sections: [
          {
            heading: 'El error de dividir entre 12',
            paragraphs: [
              'Muchas personas ven un crédito al 24% E.A. y piensan automáticamente: "eso es 2% mensual". En realidad, como los intereses se capitalizan mes a mes, un 2% mensual compuesto durante 12 meses termina costando 26,82% E.A., no 24%.',
              'La fórmula financiera real es (1 + tasa E.A.)^(1/12) - 1. Así, un 24% E.A. equivale exactamente a 1,81% Mes Vencido (M.V.).',
            ],
          },
          {
            heading: '¿Por qué los bancos muestran a veces M.V. y a veces E.A.?',
            paragraphs: [
              'Una cifra mensual como "1,9% M.V." suena inofensiva frente a "25,3% E.A.", aunque representan exactamente el mismo costo. Por regulación en Colombia, las entidades deben informar la tasa Efectiva Anual para que puedas comparar manzanas con manzanas.',
              'Además de la tasa, pregunta siempre por el costo total con seguros de vida, avales o cuotas de manejo: ahí suele esconderse la verdadera letra pequeña.',
            ],
          },
          {
            heading: 'Regla práctica antes de firmar',
            paragraphs: [
              'Ingresa el monto, el plazo en meses y la tasa E.A. en nuestra Calculadora de Crédito. Si ves la equivalencia M.V. real y cuánto dinero extra se lleva el banco en intereses, sabrás en 10 segundos si el préstamo vale la pena.',
            ],
          },
        ],
      },
      en: {
        title: 'How to Read Real Interest Rates: APR vs. Effective Monthly Rate',
        summary:
          'Simply dividing an annual rate by 12 gives the wrong picture when compounding is involved. Learn how lenders convert annual rates into monthly charges.',
        keyTakeaways: [
          'Compounded annual rates convert to monthly rates exponentially, not by dividing by 12.',
          'A 24% effective annual rate equals 1.81% per month compounded — whereas 2% monthly compounds to 26.82% per year.',
          'Always compare loan offers by effective annual cost plus mandatory origination or service fees.',
        ],
        sections: [
          {
            heading: 'Why dividing by 12 can mislead you',
            paragraphs: [
              'When an effective annual rate is 24%, dividing by 12 gives 2.00%. Yet if you charge 2.00% every month and compound it 12 times, the true yearly cost jumps to 26.82%.',
              'Using the true compounding conversion (1 + annual_rate)^(1/12) - 1, a 24% effective annual rate translates to 1.81% per month.',
            ],
          },
          {
            heading: 'Nominal APR vs. Effective APY & Fees',
            paragraphs: [
              'In the US, credit cards and personal loans quote APR, while daily or monthly compounding pushes your true APY higher if you carry a balance. Meanwhile, origination fees and mandatory add-ons raise your effective borrowing cost even further.',
              'Whenever two offers look close on paper, compare the total dollars repaid over the exact same term — not just the advertised rate.',
            ],
          },
          {
            heading: 'Check the real numbers before signing',
            paragraphs: [
              'Plug any loan amount, month count, and rate into our Loan Calculator to see both the true monthly percentage and the exact share of your payments going to pure interest.',
            ],
          },
        ],
      },
      pt: {
        title: 'Como entender as taxas reais: % a.a. vs. % a.m. sem mistério',
        summary:
          'Dividir a taxa anual por 12 é o erro mais comum na hora de contratar crédito. Entenda a conversão composta real entre taxa anual (a.a.) e mensal (a.m.).',
        keyTakeaways: [
          'Taxa anual não se divide por 12: os juros compostos exigem conversão exponencial.',
          'Uma taxa de 32% a.a. equivale a 2,34% a.m. real (e não a 2,67% a.m.).',
          'Além da taxa de juros, sempre confira o CET (Custo Efetivo Total) com IOF e seguros.',
        ],
        sections: [
          {
            heading: 'Por que 2% ao mês é bem mais do que 24% ao ano',
            paragraphs: [
              'Muita gente multiplica 2% por 12 e acha que vai pagar 24% no ano. Mas, como os juros incidem sobre o saldo acumulado todos os meses, 2% a.m. viram 26,82% a.a. na prática.',
              'Da mesma forma, o caminho inverso usa a fórmula (1 + taxa_anual)^(1/12) - 1. Por isso, 32% a.a. correspondem a 2,34% a.m. reais.',
            ],
          },
          {
            heading: 'Taxa anunciada vs. Custo Efetivo Total (CET)',
            paragraphs: [
              'Bancos e financeiras costumam destacar a taxa mensal porque "2,3% ao mês" parece leve. Mas o que realmente sai do seu bolso depende do prazo, do IOF, de seguros embutidos e de tarifas administrativas.',
              'Comparar ofertas olhando para o valor total pago no final do contrato evita surpresas e revela qual empréstimo é realmente mais barato.',
            ],
          },
          {
            heading: 'Simule antes de fechar o contrato',
            paragraphs: [
              'Use a Calculadora de Crédito para converter a taxa anual em mensal equivalente e visualizar exatamente quanto do seu pagamento vai para juros puros.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'avalancha-vs-bola-de-nieve',
    slug: 'metodo-avalancha-vs-bola-de-nieve',
    category: 'debt',
    readTimeMinutes: 5,
    publishedDate: '2026-12-05',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Dos personas revisando su presupuesto y plan de pagos en papel con computadores portátiles sobre una mesa de madera',
    },
    translations: {
      es: {
        title: 'Método Avalancha vs. Bola de Nieve: ¿cuál te conviene más?',
        summary:
          'Cuando tienes varias deudas al tiempo, el orden en que las atacas cambia cuántos meses tardas y cuánta plata ahorras. Conoce la diferencia práctica.',
        keyTakeaways: [
          'En ambos métodos pagas el mínimo en todas las deudas y concentras tu extra en una sola a la vez.',
          'Avalancha ataca primero la tasa E.A. más alta para pagar la menor cantidad posible de intereses.',
          'Bola de Nieve ataca primero el saldo más pequeño para darte victorias rápidas y motivación.',
        ],
        sections: [
          {
            heading: 'El secreto que comparten ambos métodos: el efecto cascada',
            paragraphs: [
              'El error típico al tener 3 o 4 deudas es repartir un abono extra de $ 150.000 en pedacitos entre todas. Así ninguna desaparece rápido y sientes que no avanzas.',
              'Tanto la Avalancha como la Bola de Nieve te piden pagar el mínimo en todas y lanzar TODO el dinero extra hacia una única deuda objetivo. Cuando esa deuda llega a $ 0, tomas su cuota liberada y la sumas al ataque de la siguiente.',
            ],
          },
          {
            heading: 'Cuándo elegir el Método Avalancha',
            paragraphs: [
              'Ordena tus deudas de mayor a menor tasa E.A. Por ejemplo, si tienes una tarjeta al 28% E.A., un celular al 25% E.A. y un préstamo libre inversión al 19% E.A., atacas primero la tarjeta del 28%.',
              'Es matemáticamente la estrategia óptima: cada peso extra cancela los intereses más caros primero y maximiza tu ahorro total.',
            ],
          },
          {
            heading: 'Cuándo elegir la Bola de Nieve',
            paragraphs: [
              'Ordena tus deudas de menor a mayor saldo, sin importar la tasa. Si debes $ 1.200.000 del celular, lo liquidas en pocos meses y liberas flujo de caja rápido.',
              'Aunque a veces pagas un poco más en intereses que con Avalancha, ver desaparecer una deuda en los primeros meses evita que abandones el plan. El mejor método es el que logras cumplir hasta el final.',
            ],
          },
        ],
      },
      en: {
        title: 'Debt Avalanche vs. Snowball: Which Payoff Plan Fits You Best?',
        summary:
          'Juggling multiple balances? The order in which you attack them changes both your interest savings and how fast you score your first $0 win.',
        keyTakeaways: [
          'Both methods pay minimums on all debts while focusing every extra dollar onto one target debt.',
          'Avalanche targets the highest APR first to minimize total interest paid to lenders.',
          'Snowball targets the smallest balance first to deliver quick psychological wins.',
        ],
        sections: [
          {
            heading: 'The shared engine: rolling over freed-up minimums',
            paragraphs: [
              'Spreading an extra $150 across three different loans dilutes your momentum. Instead, both Avalanche and Snowball focus 100% of your extra budget on one priority balance at a time.',
              'The moment that first debt hits $0, you roll its entire old minimum payment into the next target — creating a snowball of cash flow that accelerates every payoff.',
            ],
          },
          {
            heading: 'When Avalanche wins on math',
            paragraphs: [
              'Avalanche ranks your debts from highest APR to lowest APR. Eliminating a 24% credit card before a 12% personal loan guarantees the lowest possible total interest cost.',
              'Pick Avalanche if your highest-rate debt also has a manageable balance or if maximizing every dollar saved keeps you motivated.',
            ],
          },
          {
            heading: 'When Snowball wins on behavior',
            paragraphs: [
              'Snowball ranks debts from smallest balance to largest. Clearing a $1,200 installment plan in a few months frees up a monthly bill fast and builds unstoppable confidence.',
              'Often the interest gap between the two methods is small — and the best debt plan is always the one you stick with until every balance reads $0.',
            ],
          },
        ],
      },
      pt: {
        title: 'Método Avalanche vs. Bola de Neve: qual quita suas dívidas melhor?',
        summary:
          'Com várias dívidas ao mesmo tempo, a ordem de ataque muda o total de juros pagos e a velocidade da sua primeira conquista. Veja qual escolher.',
        keyTakeaways: [
          'Nos dois métodos você paga o mínimo em todas e concentra todo o aporte extra em uma só dívida por vez.',
          'O Avalanche ataca a maior taxa (% a.a.) primeiro para economizar o máximo possível em juros.',
          'A Bola de Neve ataca o menor saldo primeiro para eliminar boletos rápido e manter o foco.',
        ],
        sections: [
          {
            heading: 'A força dos dois métodos: efeito cascata',
            paragraphs: [
              'Dividir um dinheiro extra em várias pequenas parcelas raramente dá resultado visível. Em vez disso, você concentra 100% do aporte extra na dívida #1 da fila.',
              'Assim que essa dívida zera, você soma a parcela que ficou livre ao ataque da dívida #2. A capacidade de pagamento cresce mês após mês sem precisar tirar dinheiro novo do orçamento.',
            ],
          },
          {
            heading: 'Quando escolher o Método Avalanche',
            paragraphs: [
              'Você ordena da maior taxa anual para a menor. Em um cenário com cartão a 48% a.a. e empréstimo a 28% a.a., quitar primeiro o cartão estanca os juros mais agressivos.',
              'Matematicamente é sempre a estratégia mais barata: você paga menos juros totais aos bancos.',
            ],
          },
          {
            heading: 'Quando escolher o Método Bola de Neve',
            paragraphs: [
              'Você ordena do menor saldo devedor para o maior, ignorando a taxa. Liquidar rápido uma dívida de R$ 1.800 dá alívio imediato e prova que o plano funciona.',
              'Muitas vezes a diferença em juros entre os dois métodos é pequena — e o melhor método é sempre aquele que você consegue manter firme até o último mês.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'cuotas-vs-contado',
    slug: 'comprar-a-cuotas-vs-pagar-de-contado',
    category: 'shopping',
    readTimeMinutes: 4,
    publishedDate: '2026-12-07',
    relatedTool: 'calculator',
    recommendedBookIds: ['la-psicologia-del-dinero', 'tu-dinero-o-tu-vida'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Clienta pagando con su teléfono móvil en el mostrador de un comercio mientras evalúa su compra',
    },
    translations: {
      es: {
        title: 'Comprar a cuotas vs. pagar de contado: cuándo vale la pena',
        summary:
          'No todas las cuotas son malas ni todo pago de contado es siempre mejor. Aprende la regla rápida para decidir sin regalar plata en intereses ni quedarte sin liquidez.',
        keyTakeaways: [
          'Si las cuotas cobran interés (ej. 28% E.A.), pagar de contado casi siempre gana por goleada.',
          'Las cuotas al 0% real solo valen la pena si NO suben el precio del producto ni cobran seguros ocultos.',
          'Nunca comprometas tu fondo de emergencia por pagar de contado una compra no urgente.',
        ],
        sections: [
          {
            heading: 'La prueba de los 3 filtros antes de diferir',
            paragraphs: [
              'Antes de decir "a 12 cuotas", hazte tres preguntas: ¿cuánto sube el total por intereses?, ¿el comercio da descuento por pagar de contado?, y ¿esas cuotas caben cómodas en tu flujo mensual sin apretar tus gastos básicos?',
              'En una compra de $ 2.500.000 a 12 meses al 28% E.A., terminas pagando cerca de $ 2.849.000. Es decir, regalas casi $ 349.000 extra por no esperar o pagar de contado.',
            ],
          },
          {
            heading: 'El mito del "0% de interés"',
            paragraphs: [
              'Muchas tiendas ofrecen "12 cuotas sin interés", pero te cobran un precio inflado frente al pago en efectivo o transferencia, o agregan un seguro mensual obligatorio en la tarjeta.',
              'Si el precio de contado es idéntico al precio a cuotas, la tasa es 0% E.A. real y no hay cuota de manejo adicional por esa compra, diferir sin interés te permite conservar tu plata rentando mientras pagas mes a mes.',
            ],
          },
          {
            heading: 'La regla de oro de la vida útil',
            paragraphs: [
              'Jamás financies a 12 o 24 cuotas algo que dura menos que la deuda (como ropa, viajes rápidos o mercado). Si vas a financiar, resérvalo para bienes duraderos o herramientas de trabajo, al menor plazo posible y verificando el costo real.',
            ],
          },
        ],
      },
      en: {
        title: 'Installment Plans vs. Paying Cash: When Each Option Wins',
        summary:
          'Not every installment plan is a trap, and paying cash is not always automatic. Use this quick framework to protect both your interest bill and your emergency buffer.',
        keyTakeaways: [
          'Whenever installments carry high APR (18%–28%), paying cash saves massive interest.',
          'True 0% APR financing only helps if there is no cash discount and no hidden monthly fees.',
          'Never drain your entire emergency fund just to pay cash for a non-urgent purchase.',
        ],
        sections: [
          {
            heading: 'Run the 3-question test before splitting payments',
            paragraphs: [
              'Before choosing monthly installments, check three numbers: the total interest added, whether the merchant offers a cash discount, and whether the payment fits comfortably inside your monthly budget.',
              'Financing $2,500 over 12 months at 24% APR adds roughly $304 in interest — money you could keep simply by saving upfront or negotiating a cash price.',
            ],
          },
          {
            heading: 'Watch the fine print on "0% APR" promos',
            paragraphs: [
              'Zero-interest financing is genuinely useful only when the total sticker price is identical to the cash price, there are zero account fees, and you never miss a payment (many deferred-interest store cards retroactively charge 25%+ APR if you are late or leave $1 unpaid at promo end).',
            ],
          },
          {
            heading: 'Match the loan length to the item lifespan',
            paragraphs: [
              'Avoid financing consumables, clothes, or short trips across 12 to 24 months. Keep installments strictly for essential durable goods or income-producing tools, and simulate the total cost first.',
            ],
          },
        ],
      },
      pt: {
        title: 'Parcelar ou pagar à vista? Quando cada escolha realmente compensa',
        summary:
          'Nem todo parcelamento é vilão e nem sempre o desconto à vista é pequeno. Aprenda a comparar Pix à vista contra parcelamento com ou sem juros.',
        keyTakeaways: [
          'Quando há juros no parcelamento, pagar à vista com desconto quase sempre sai muito mais barato.',
          'Parcelar sem juros só compensa se o preço for idêntico ao pagamento à vista (sem desconto perdido).',
          'Nunca zere sua reserva de emergência apenas para pagar à vista uma compra que pode esperar.',
        ],
        sections: [
          {
            heading: 'O truque do "sem juros" que já vem embutido no preço',
            paragraphs: [
              'No Brasil, é comum a loja anunciar "10x sem juros", mas oferecer 10% de desconto no Pix ou boleto à vista. Na prática, esse desconto perdido é um juro escondido dentro do preço parcelado.',
              'Se o valor total à vista for menor, compare essa diferença na Calculadora de Crédito para descobrir a taxa real que você estaria pagando ao parcelar.',
            ],
          },
          {
            heading: 'Quando parcelar faz sentido inteligente',
            paragraphs: [
              'Se o preço no cartão em 6x ou 10x é exatamente igual ao do Pix à vista, não há tarifas extras e você mantém o dinheiro aplicado rendendo acima da inflação enquanto paga as parcelas em dia, o parcelamento trabalha a seu favor.',
              'O perigo surge quando você soma vários parcelamentos "pequenos" que juntos comprometem todo o salário dos próximos meses.',
            ],
          },
          {
            heading: 'Regra simples para decidir em segundos',
            paragraphs: [
              'Tem juros ou perde bom desconto no Pix? Pague à vista se não mexer na sua reserva. O preço é igual e as parcelas cabem com folga? Parcele com controle.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'psicologia-compra-impulsiva',
    slug: 'psicologia-compra-impulsiva-regla-72-horas',
    category: 'psychology',
    readTimeMinutes: 5,
    publishedDate: '2026-12-08',
    relatedTool: 'calculator',
    recommendedBookIds: ['la-psicologia-del-dinero', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1643148636637-58b3eb95cdad?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Cuaderno de notas abierto con bolígrafo y taza de café sobre escritorio de madera para planificar compras con calma',
    },
    translations: {
      es: {
        title:
          'Psicología de la compra impulsiva: por qué compras cosas que no necesitas',
        summary:
          'Tu cerebro ama la recompensa inmediata y minimiza el dolor de pagar cuando pasas la tarjeta. Entiende los trucos de urgencia falsa y aplica la regla de las 72 horas.',
        keyTakeaways: [
          'Comprar activa dopamina al instante, mientras el "dolor de pago" se aplaza para el próximo extracto.',
          'Los contadores regresivos y "últimas unidades" fabrican urgencia emocional para apagar tu filtro racional.',
          'Esperar 72 horas antes de comprar algo no esencial elimina más del 70% de los gastos impulsivos.',
        ],
        sections: [
          {
            heading: 'Dopamina hoy, dolor de pago en 30 días',
            paragraphs: [
              'Cuando pagas en efectivo sientes físicamente cómo salen los billetes de tu billetera; los economistas llaman a eso "dolor de pago". En cambio, pasar una tarjeta, pagar con un clic o diferir a cuotas anestesia esa sensación en el momento.',
              'Tu cerebro recibe el subidón inmediato de dopamina por estrenar algo hoy, mientras el sacrificio real se empuja para el mes siguiente. Esa desconexión explica por qué es tan fácil gastar de más en plataformas digitales.',
            ],
          },
          {
            heading: 'Las falsas urgencias que activan tu bolsillo',
            paragraphs: [
              'Mensajes como "solo por hoy 40% de descuento", "quedan 2 unidades" o "envío gratis si compras en 15 minutos" están diseñados para generar miedo a perder una oportunidad. Cuando sientes prisa, dejas de calcular cuánto te cuesta realmente en horas de trabajo o intereses.',
              'Si además financias ese impulso de $ 600.000 a 12 cuotas al 28% E.A., no solo pagaste algo que quizá no necesitabas, sino que terminaste entregando casi $ 84.000 extra en intereses.',
            ],
          },
          {
            heading: 'La regla de las 72 horas y el filtro del costo real',
            paragraphs: [
              'Anota cualquier compra no esencial que supere cierto monto —por ejemplo $ 150.000— en una lista de espera de 72 horas. Si tres días después la emoción bajó y ya ni te acuerdas del producto, acabas de ahorrarte el 100% de ese dinero.',
              'Si después de 72 horas sigue siendo útil, simula primero su costo a cuotas o paga de contado solo si ya tienes el presupuesto asignado.',
            ],
          },
        ],
      },
      en: {
        title:
          'The Psychology of Impulse Buying: Why You Buy Things You Don’t Need',
        summary:
          'Your brain craves instant dopamine while digital checkout numbs the pain of paying. Spot manufactured urgency and break the habit with the 72-hour rule.',
        keyTakeaways: [
          'Buying triggers an instant dopamine hit while credit cards delay the pain of paying until next month.',
          'Countdown timers and "only 2 left" banners manufacture urgency to bypass logical math.',
          'Waiting 72 hours before non-essential purchases eliminates most impulse regret.',
        ],
        sections: [
          {
            heading: 'Instant dopamine vs. delayed pain of paying',
            paragraphs: [
              'Handing over physical cash activates a mild warning signal in the brain called the pain of paying. One-click checkouts, saved cards, and Buy Now, Pay Later buttons remove almost all of that friction.',
              'You get the emotional reward immediately at checkout, while the financial hangover arrives 30 days later on your card statement — making small impulses pile up invisibly.',
            ],
          },
          {
            heading: 'How fake scarcity hijacks your budget',
            paragraphs: [
              'Flash sales, countdown clocks, and "14 people are viewing this item" badges trigger loss aversion. Under artificial time pressure, you focus on the "30% off" sticker rather than asking whether you need the item at all.',
              'If a $600 impulse purchase sits on a 24% APR credit card for a year, that "bargain" quietly picks up over $70 in interest on top of the sticker price.',
            ],
          },
          {
            heading: 'Use the 72-hour cooling-off rule',
            paragraphs: [
              'Before buying any non-essential item above your threshold (say $75 or $100), close the tab and wait 72 hours. Once the emotional spike fades, most impulse wants vanish on their own.',
              'If you still genuinely want or need it three days later, run the real payment cost first and pay from budgeted cash rather than carrying a card balance.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Psicologia da compra por impulso: por que você compra o que não precisa',
        summary:
          'O cérebro adora recompensa imediata enquanto o cartão e o parcelamento adiam a dor de pagar. Entenda a falsa urgência e aplique a regra das 72 horas.',
        keyTakeaways: [
          'Comprar libera dopamina na hora, enquanto a dor de pagar só aparece na fatura do mês seguinte.',
          'Contadores regressivos e "últimas unidades" criam urgência artificial para desligar seu senso crítico.',
          'Esperar 72 horas antes de compras não essenciais corta a maior parte dos gastos por impulso.',
        ],
        sections: [
          {
            heading: 'Dopamina imediata vs. dor de pagar adiada',
            paragraphs: [
              'Pagar em dinheiro vivo gera um freio psicológico natural chamado "dor do pagamento". Já o checkout com um clique, a aproximação do celular e as parcelas pequenas quase apagam esse sinal de alerta.',
              'Você sente o prazer de comprar na hora e empurra o sacrifício para os próximos meses, o que facilita estourar o orçamento sem perceber.',
            ],
          },
          {
            heading: 'As falsas urgências do comércio digital',
            paragraphs: [
              'Avisos como "só hoje", "oferta acaba em 10 minutos" ou "restam 2 no estoque" são gatilhos mentais para fazer você agir antes de fazer conta.',
              'Se você parcela uma compra impulsiva de R$ 800 com juros ou entra no rotativo do cartão, o suposto desconto desaparece rapidamente nos encargos.',
            ],
          },
          {
            heading: 'A regra prática das 72 horas',
            paragraphs: [
              'Crie uma regra pessoal: qualquer compra não essencial acima de R$ 150 vai para uma lista de espera de 72 horas. Na maioria das vezes, depois de três dias a vontade passa e o dinheiro fica no seu bolso.',
              'Se depois de 72 horas ainda fizer sentido, simule o custo real e só compre se couber à vista ou sem comprometer suas metas.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'mito-cuotas-sin-interes',
    slug: 'mito-cuotas-sin-interes-ganancia-comercio',
    category: 'shopping',
    readTimeMinutes: 5,
    publishedDate: '2026-12-08',
    relatedTool: 'calculator',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1634733988596-093e2a324c2f?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Tarjetas de pago junto a cajas pequeñas, computador portátil y taza de café sobre una mesa sobria',
    },
    translations: {
      es: {
        title:
          'El mito de las "cuotas sin interés": dónde está realmente la ganancia del comercio',
        summary:
          'Nadie presta plata gratis por pura generosidad. Descubre cómo los comercios recuperan ese costo con precios inflados, comisiones escondidas y compras más grandes.',
        keyTakeaways: [
          'El costo financiero del "0% interés" suele estar ya sumado dentro del precio de lista del producto.',
          'Al dividir el precio en cuotas pequeñas, tiendes a elegir modelos más caros de lo que pensabas gastar.',
          'Las tarjetas de tienda pueden cobrar cuotas de manejo o seguros que vuelven costosa una compra "sin interés".',
        ],
        sections: [
          {
            heading: 'El precio inflado y el descuento fantasma de contado',
            paragraphs: [
              'Cuando un almacén ofrece "12 cuotas sin interés" por un televisor de $ 2.400.000, el banco igual le cobra al comercio una comisión por anticipar esa plata. ¿De dónde sale ese margen? Casi siempre de un precio de venta más alto.',
              'La prueba es sencilla: pregunta cuánto queda el producto si pagas hoy mismo por transferencia o efectivo. Si te bajan $ 200.000 o un 10%, esas cuotas nunca fueron realmente sin interés.',
            ],
          },
          {
            heading: 'El sesgo de "solo son $ 90.000 al mes"',
            paragraphs: [
              'Los vendedores saben que tu mente compara la cuota mensual contra tu quincena, no el precio total contra tu ahorro. Así es muy fácil pasar de un celular de $ 1.200.000 a uno de $ 2.200.000 porque "apenas sube un poquito la cuota".',
              'Cuando sumas cinco o seis compras pequeñas "sin interés", terminas comprometiendo la mitad de tu salario antes de que empiece el mes.',
            ],
          },
          {
            heading: 'Comisiones y seguros escondidos en la tarjeta del almacén',
            paragraphs: [
              'Muchas promociones sin interés exigen usar la tarjeta propia de la tienda, que cobra cuota de manejo mensual, envío de extracto o seguros obligatorios. En compras pequeñas, esos cargos fijos equivalen a pagar una tasa altísima.',
              'Antes de aceptar, suma las cuotas reales más cualquier cargo mensual de la tarjeta y compáralo con el precio en efectivo.',
            ],
          },
        ],
      },
      en: {
        title:
          'The "0% Interest" Myth: Where Retailers Actually Make Their Money',
        summary:
          'No lender finances purchases out of charity. Learn how merchants bake financing costs into sticker prices, upsize your cart, and hide fees in deferred-interest plans.',
        keyTakeaways: [
          'Retailers often build financing fees directly into the base sticker price instead of offering a cash discount.',
          'Low monthly payments nudge shoppers to upgrade into pricier models beyond their original budget.',
          'Deferred-interest store cards can retroactively bill 25%+ APR if a single payment is late or $1 remains unpaid.',
        ],
        sections: [
          {
            heading: 'Baked-in markups vs. hidden cash discounts',
            paragraphs: [
              'When a furniture or electronics store advertises "12 months 0% financing", the financing partner still charges the merchant a fee — often 4% to 10% of the sale. Merchants protect their margin by keeping retail prices higher for everyone.',
              'Always ask if there is a cash or pay-in-full discount, or compare the exact item price at cash-first retailers before assuming financing is free.',
            ],
          },
          {
            heading: 'Why monthly-payment framing makes you overspend',
            paragraphs: [
              'Quoting "$65/month" instead of "$1,560 total" shrinks the perceived price tag. Shoppers routinely step up to higher-tier laptops, phones, or appliances simply because the monthly jump looks minor.',
              'Stacking several "harmless" 0% installment plans quietly locks up your monthly cash flow and leaves less room for emergencies.',
            ],
          },
          {
            heading: 'The deferred-interest fine print trap',
            paragraphs: [
              'Watch the wording on store cards: "No interest if paid in full within 12 months" is NOT true 0% APR. If you miss one due date or leave $10 unpaid when month 12 ends, the lender can retroactively apply 25%–30% APR to the entire original purchase.',
            ],
          },
        ],
      },
      pt: {
        title:
          'O mito das "parcelas sem juros": onde está o lucro real do lojista',
        summary:
          'Ninguém antecipa dinheiro de graça. Veja como o "sem juros" costuma vir embutido no preço cheio, estimula compras maiores e esconde custos extras.',
        keyTakeaways: [
          'A taxa da maquininha e da antecipação muitas vezes já está somada no preço "sem juros".',
          'Olhar só para o valor da parcela faz você escolher produtos mais caros do que planejava.',
          'Cartões de loja podem cobrar anuidade, seguro ou avaliação emergencial que anulam a vantagem.',
        ],
        sections: [
          {
            heading: 'Preço cheio inflado e o desconto esquecido no Pix',
            paragraphs: [
              'Quando uma loja vende em "10x sem juros", ela paga taxas para receber esse valor antes do banco ou da adquirente. Para não perder margem, o comércio costuma embutir esse custo financeiro no preço de etiqueta.',
              'Sempre pergunte o valor no Pix ou débito à vista. Se houver desconto real de 5% a 12%, esse desconto perdido é exatamente o juro disfarçado do parcelamento.',
            ],
          },
          {
            heading: 'A armadilha do "só R$ 80 por mês"',
            paragraphs: [
              'Dividir uma compra grande em parcelas pequenas faz um gasto pesado parecer leve. É assim que muita gente sai de casa querendo gastar R$ 1.500 e volta com uma compra de R$ 2.800.',
              'Quando várias compras "sem juros" se acumulam na fatura, o seu salário do próximo mês já nasce comprometido.',
            ],
          },
          {
            heading: 'Tarifas escondidas no cartão próprio da loja',
            paragraphs: [
              'Algumas ofertas de parcelamento sem juros exigem o cartão da própria rede, que pode trazer anuidade mensal, seguro prestamista ou tarifa de emissão de fatura. Antes de aceitar, some todos os encargos e compare na Calculadora de Crédito.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'compra-de-cartera-guia',
    slug: 'compra-de-cartera-cuando-salva-cuando-trampa',
    category: 'debt',
    readTimeMinutes: 5,
    publishedDate: '2026-12-08',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['el-hombre-mas-rico-de-babilonia', 'tu-dinero-o-tu-vida'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Vivienda familiar con jardín al atardecer que representa la tranquilidad y estabilidad financiera del hogar',
    },
    translations: {
      es: {
        title:
          'Compra de cartera: cuándo te salva la vida y cuándo es una trampa',
        summary:
          'Unificar tus tarjetas en un solo crédito a menor tasa puede ahorrarte millones, pero si dejas los cupos anteriores abiertos corres el riesgo de duplicar tu deuda.',
        keyTakeaways: [
          'Solo sirve si la nueva tasa E.A. (incluyendo seguros y aval) es claramente menor que tus deudas actuales.',
          'Regla de oro: cancela o congela las tarjetas liquidadas para no volver a llenarlas.',
          'Evita alargar el plazo a 60 meses solo por bajar la cuota si terminas pagando más intereses totales.',
        ],
        sections: [
          {
            heading: '¿Cómo funciona una compra de cartera?',
            paragraphs: [
              'Consiste en que un banco paga tus deudas actuales —por ejemplo tarjetas al 28% E.A.— y las reúne en un único préstamo con una tasa más baja, digamos 16% o 18% E.A.',
              'Sobre el papel es una jugada excelente: simplificas varios pagos en una sola fecha y reduces el interés mensual que te están cobrando.',
            ],
          },
          {
            heading: 'La trampa silenciosa: cupos limpios y deuda duplicada',
            paragraphs: [
              'El error más frecuente ocurre al mes siguiente de hacer la compra de cartera. Ves tus tarjetas viejas en $ 0 con todo el cupo disponible, sientes un falso alivio y vuelves a usarlas para gastos del día a día.',
              'En menos de un año terminas pagando el crédito de la compra de cartera MÁS las nuevas deudas de las tarjetas originales. Así la solución se vuelve el doble de problema.',
            ],
          },
          {
            heading: '3 requisitos para que sí te salve las finanzas',
            paragraphs: [
              'Primero, compara el costo total incluyendo seguros de vida y comisiones, no solo la tasa anunciada. Segundo, no estires el plazo demasiado; usa el ahorro en tasa para mantener o acelerar tu ritmo de pago.',
              'Tercero, y lo más importante: llama a cancelar o reduce al mínimo los cupos de las tarjetas que acabas de pagar hasta quedar completamente libre de deudas.',
            ],
          },
        ],
      },
      en: {
        title:
          'Debt Consolidation Loans: When They Rescue You and When They Backfire',
        summary:
          'Rolling high-APR cards into one lower-rate loan can save thousands, but leaving paid-off credit lines open tempts many borrowers into doubling their debt.',
        keyTakeaways: [
          'Consolidation only works if the new APR — including origination fees — beats your current weighted rate.',
          'Freeze or limit old credit cards after payoff so you do not run balances back up.',
          'Beware of stretching terms to 60+ months where a lower payment hides higher lifetime interest.',
        ],
        sections: [
          {
            heading: 'When consolidating multiple balances makes real math sense',
            paragraphs: [
              'If you are carrying $9,000 across credit cards charging 24% APR and qualify for a personal consolidation loan at 12% APR, your monthly interest charge drops sharply from day one.',
              'Combining three due dates into one fixed payoff schedule also lowers the odds of missing a payment or triggering late fees.',
            ],
          },
          {
            heading: 'The hidden trap: fresh zero-balance cards',
            paragraphs: [
              'Once a consolidation loan zeroes out your credit cards, all that available credit feels like breathing room. Without changing spending habits, many borrowers start swiping the old cards again within months.',
              'The result is brutal: the new consolidation loan payment PLUS brand-new card balances.',
            ],
          },
          {
            heading: 'Checklist before signing a consolidation offer',
            paragraphs: [
              'Factor in any 2%–6% origination fee, verify the payoff term doesn’t inflate total interest paid, and remove saved cards from online stores until the consolidation loan is completely paid off.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Portabilidade e consolidação de dívidas: quando salva e quando vira armadilha',
        summary:
          'Trocar várias dívidas caras por uma parcela menor com juros mais baixos pode aliviar o orçamento — mas manter os limites antigos abertos pode dobrar o estrago.',
        keyTakeaways: [
          'Só vale a pena quando o CET da nova dívida é realmente menor do que a média das dívidas atuais.',
          'Regra essencial: bloqueie ou reduza os cartões quitados para não gerar novas faturas.',
          'Cuidado ao alongar demais o prazo só para diminuir a parcela e acabar pagando mais juros no total.',
        ],
        sections: [
          {
            heading: 'Quando trocar dívidas caras por uma mais barata funciona',
            paragraphs: [
              'Se você tem saldo no cartão rotativo ou empréstimos com juros altos e consegue portabilidade ou crédito consignado com taxa bem menor, o alívio nos juros mensais é imediato.',
              'Além disso, juntar tudo em um único boleto facilita o controle e evita esquecimentos.',
            ],
          },
          {
            heading: 'O perigo de ver o limite do cartão liberado',
            paragraphs: [
              'O erro clássico acontece logo depois da quitação: o cartão volta a ter limite livre e, no primeiro aperto do mês, volta a ser usado para compras parceladas.',
              'Meses depois, você acumula a parcela do empréstimo de consolidação E uma nova fatura de cartão, dobrando o endividamento.',
            ],
          },
          {
            heading: 'Como garantir que a troca jogue a seu favor',
            paragraphs: [
              'Compare o CET completo (incluindo IOF e seguros), escolha o menor prazo que caiba com segurança no bolso e mantenha o mesmo esforço mensal para quitar mais rápido no simulador.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'gastos-hormiga-suscripciones',
    slug: 'costo-invisible-gastos-hormiga-suscripciones',
    category: 'psychology',
    readTimeMinutes: 4,
    publishedDate: '2026-12-08',
    relatedTool: 'expense-radiography',
    recommendedBookIds: ['habitos-atomicos', 'tu-dinero-o-tu-vida'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1772588627479-06ac7a264916?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Libreta en blanco con lápiz y taza de café lista para registrar y controlar gastos diarios del hogar',
    },
    translations: {
      es: {
        title:
          'El costo invisible de los "gastos hormiga" y las suscripciones fantasma',
        summary:
          'Un domicilio extra, dos cafés o tres apps que casi no abres parecen inofensivos hoy, pero al año suman millones de pesos que podrían borrar tus deudas.',
        keyTakeaways: [
          'Pequeños cobros automáticos pasan por debajo de tu radar porque no requieren decisión diaria.',
          '$ 12.000 diarios en gastos hormiga equivalen a $ 360.000 al mes y más de $ 4.300.000 al año.',
          'Redirigir apenas $ 150.000 mensuales de fugas silenciosas recorta muchos meses en tu plan de deudas.',
        ],
        sections: [
          {
            heading: 'Por qué no sientes los gastos pequeños',
            paragraphs: [
              'Nadie quiebra por una sola compra de $ 10.000, y justamente por eso tu cerebro la ignora. Pero el efecto acumulado de domicilios por pereza, propinas de apps, snacks y comisiones pequeñas se come silenciosamente el dinero de tu abono extra.',
              'A eso súmale las suscripciones fantasma: plataformas de streaming, almacenamiento o gimnasios que se debitan automáticamente cada mes aunque lleves semanas sin usarlos.',
            ],
          },
          {
            heading: 'La matemática anual que sorprende',
            paragraphs: [
              'Si gastas $ 8.000 diarios en antojos evitables más $ 120.000 al mes entre tres suscripciones poco usadas, estás dejando escapar $ 360.000 cada mes — es decir, $ 4.320.000 al año.',
              'En nuestro Simulador Salir de Deudas, convertir apenas la mitad de esa fuga ($ 150.000/mes) en aporte extra a capital recorta más de un año de cuotas y ahorra más de un millón en intereses sobre deudas promedio.',
            ],
          },
          {
            heading: 'Auditoría de 10 minutos este fin de semana',
            paragraphs: [
              'Abre los últimos 30 días de movimientos de tu banco, marca todos los débitos automáticos y gastos repetidos menores a $ 30.000, y cancela lo que no hayas usado en las últimas dos semanas. Convierte ese ahorro exacto en tu aporte extra mensual.',
            ],
          },
        ],
      },
      en: {
        title:
          'The Hidden Cost of Micro-Spending and Forgotten Subscriptions',
        summary:
          'A few daily delivery fees and unused monthly apps barely register in the moment, yet over a year they drain thousands that could wipe out your debt.',
        keyTakeaways: [
          'Recurring auto-charges slip past your attention because you only approve them once.',
          'Just $10 a day in small leaks adds up to $300 a month — or $3,650 a year.',
          'Redirecting $150/month from silent leaks straight to debt payoff cuts months or years off balances.',
        ],
        sections: [
          {
            heading: 'Death by a thousand small checkouts',
            paragraphs: [
              'A $6 coffee, a $9 delivery markup, and four $15 streaming or app subscriptions rarely feel like budget breakers on any single Tuesday. Because each transaction is tiny, your brain marks it as harmless.',
              'Auto-renewals are especially sneaky: companies rely on friction and forgetfulness so monthly charges keep billing long after you stopped using the service.',
            ],
          },
          {
            heading: 'Run the annual math on $150 a month',
            paragraphs: [
              'Trimming just $150 per month in unused subscriptions and impulse delivery fees frees $1,800 a year. Applied as an extra monthly debt payment, that single habit can eliminate an entire credit card balance in months.',
            ],
          },
          {
            heading: 'The 10-minute statement audit',
            paragraphs: [
              'Scan your last 30 days of card and bank statements, highlight every recurring charge and convenience fee, cancel anything unused in the past 14 days, and lock that exact dollar amount into your monthly debt payoff plan.',
            ],
          },
        ],
      },
      pt: {
        title:
          'O custo invisível dos pequenos gastos diários e assinaturas esquecidas',
        summary:
          'Taxas extras de entrega, cafés e aplicativos que você mal abre parecem insignificantes hoje, mas somam milhares de reais por ano que quitariam suas dívidas.',
        keyTakeaways: [
          'Cobranças automáticas passam despercebidas porque não exigem uma decisão nova todo mês.',
          'Apenas R$ 15 por dia em pequenos vazamentos somam R$ 450 por mês e R$ 5.400 em um ano.',
          'Direcionar R$ 200 ou R$ 250 desse dinheiro para amortizar dívidas encurta meses do seu plano.',
        ],
        sections: [
          {
            heading: 'Por que os "gastos formiguinha" passam sem filtro',
            paragraphs: [
              'Ninguém entra em crise por um gasto isolado de R$ 12, mas a soma silenciosa de entregas por impulso, taxas extras e serviços por assinatura que você nem lembra que paga drena justamente o dinheiro que deveria sobrar no fim do mês.',
            ],
          },
          {
            heading: 'A conta anual que muda o jogo',
            paragraphs: [
              'Se você corta R$ 250 por mês entre assinaturas pouco usadas e taxas evitáveis, recupera R$ 3.000 em um ano. Jogado como aporte extra no Simulador Sair das Dívidas, esse valor antecipa vários meses da sua liberdade financeira.',
            ],
          },
          {
            heading: 'Auditoria rápida de 10 minutos no extrato',
            paragraphs: [
              'Abra o extrato dos últimos 30 dias no app do banco, liste todas as cobranças recorrentes e pequenos gastos repetitivos, cancele o que não usou nas últimas duas semanas e transforme essa economia no seu aporte extra mensal.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'creditos-rapidos-gota-a-gota-digital',
    slug: 'creditos-rapidos-apps-gota-a-gota-senales-alerta',
    category: 'rates',
    readTimeMinutes: 5,
    publishedDate: '2026-12-08',
    relatedTool: 'calculator',
    recommendedBookIds: ['el-hombre-mas-rico-de-babilonia', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona revisando aplicaciones en su teléfono inteligente frente a un computador portátil y una libreta',
    },
    translations: {
      es: {
        title:
          'Créditos rápidos y apps "gota a gota" digitales: señales de alerta roja',
        summary:
          'Muchas aplicaciones prometen plata en 5 minutos "al 1% mensual", pero inflan el costo real con cobros de estudio, fianza o tecnología. Aprende a detectarlas.',
        keyTakeaways: [
          'Si te cobran "estudio de crédito", "fianza" o "uso de plataforma" descontado al inicio, la tasa real se dispara.',
          'Desconfía de apps que piden acceso a tus contactos y galería de fotos antes de desembolsar.',
          'Verifica siempre si la entidad está vigilada y calcula la tasa real sobre el dinero que efectivamente recibes.',
        ],
        sections: [
          {
            heading: 'El truco de la tasa baja + cargos obligatorios gigantes',
            paragraphs: [
              'Una app puede anunciarte un interés legal del 24% E.A. para cumplir en el papel, pero al pedir $ 500.000 a 30 días te cobra $ 95.000 adicionales por "aval", "firma digital" y "administración tecnológica".',
              'En realidad estás pagando casi un 20% por un solo mes de préstamo: equivalente a cientos por ciento anual si se repitiera todo el año.',
            ],
          },
          {
            heading: 'Señales de alerta roja antes de instalar una app',
            paragraphs: [
              'Huye de inmediato si la aplicación exige permiso para leer tu lista de contactos, fotos o WhatsApp (método usado luego para extorsión y acoso), si no informa NIT ni razón social verificable, o si presiona con plazos de pago de apenas 7 a 14 días.',
              'Jamás pagues dinero por adelantado como "depósito de garantía" para que te aprueben un préstamo: eso es estafa segura.',
            ],
          },
          {
            heading: 'Cómo calcular el costo real antes de aceptar',
            paragraphs: [
              'Toma todo lo que vas a devolver (capital + intereses + fianza + tecnología + IVA de comisiones) y réstale lo que realmente entró a tu cuenta bancaria. Esa diferencia es el costo verdadero. Si excede por mucho la tasa de usura vigente, no firmes.',
            ],
          },
        ],
      },
      en: {
        title:
          'Fast Cash Apps & Predatory Digital Loans: Red Flags to Watch For',
        summary:
          'Instant loan apps often advertise modest rates while burying steep "platform", "expedite", or "verification" fees that push effective APR into triple digits.',
        keyTakeaways: [
          'Upfront origination, "membership", or instant-transfer fees can turn a small loan into triple-digit APR.',
          'Avoid lenders requesting access to your phone contacts or demanding upfront fees before funding.',
          'Compare total dollars repaid against the exact net cash deposited into your account.',
        ],
        sections: [
          {
            heading: 'How hidden fees disguise triple-digit borrowing costs',
            paragraphs: [
              'A short-term app may claim "0% interest" or a low rate, then tack on a $45 "instant funding fee", $25 "verification fee", and a suggested "tip" on a $300 two-week advance. Paying $370 back in 14 days equals an effective APR well above 300%.',
            ],
          },
          {
            heading: 'Five immediate red flags',
            paragraphs: [
              'Never trust an app that asks for contacts or photo permissions, hides its registered business address and state license, charges an upfront "insurance deposit" prior to disbursement, or pressures you with 7-day repayment windows.',
            ],
          },
          {
            heading: 'Check the net cash math first',
            paragraphs: [
              'Subtract every fee deducted from what actually lands in your checking account, compare that against the total you must pay back, and run the numbers in a transparent loan calculator before borrowing.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Crédito rápido e apps suspeitos: sinais de alerta antes de pegar dinheiro',
        summary:
          'Aplicativos que prometem dinheiro na hora muitas vezes escondem juros abusivos atrás de "taxa de análise", "seguro" ou "cadastro". Saiba identificar as armadilhas.',
        keyTakeaways: [
          'Cobranças obrigatórias de análise, garantia ou uso de plataforma elevam muito o CET real.',
          'Nunca pague qualquer valor antecipado para "liberar" um empréstimo: isso é golpe.',
          'Desconfie de apps que pedem acesso aos seus contatos e fotos ou têm prazos de poucos dias.',
        ],
        sections: [
          {
            heading: 'Onde o juro abusivo se esconde no crédito expresso',
            paragraphs: [
              'Mesmo quando a taxa mensal parece aceitável na tela inicial, taxas extras de cadastro, seguro obrigatório e tarifas digitais descontadas na saída diminuem o valor que cai na sua conta enquanto você paga juros sobre o total.',
            ],
          },
          {
            heading: 'Sinais vermelhos para fechar o aplicativo na hora',
            paragraphs: [
              'Fuja se pedirem depósito prévio para aprovação, se não houver CNPJ e autorização regulatória claros, ou se o aplicativo exigir acesso à sua agenda de contatos — tática comum de cobrança abusiva ilegal.',
            ],
          },
          {
            heading: 'Faça a conta pelo dinheiro líquido que entra',
            paragraphs: [
              'Compare o total que vai sair do seu bolso contra o valor líquido que realmente entrou na sua conta. Use a Calculadora de Crédito para enxergar o peso real dos juros antes de contratar.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'fondo-emergencia-vs-deudas',
    slug: 'primer-fondo-emergencia-vs-pagar-deudas',
    category: 'debt',
    readTimeMinutes: 5,
    publishedDate: '2026-12-08',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['el-hombre-mas-rico-de-babilonia', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1634474588707-de99f09285c0?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona sosteniendo con ambas manos un frasco de vidrio de ahorros para imprevistos del hogar',
    },
    translations: {
      es: {
        title:
          '¿Tu primer fondo de emergencia o pagar deudas primero? La respuesta honesta',
        summary:
          'Lanzar cada peso libre a deudas sin tener ni un colchón mínimo suele salir mal al primer imprevisto. Descubre el orden inteligente para no volver a la tarjeta.',
        keyTakeaways: [
          'Sin un mini-colchón inicial, cualquier llanta pinchada o urgencia médica te obliga a usar la tarjeta otra vez.',
          'Paso 1: arma primero un mini-fondo de emergencia (ej. 1 mes de gastos básicos o $ 1.000.000–$ 2.000.000).',
          'Paso 2: con ese escudo listo, ataca tus deudas a toda velocidad con Avalancha o Bola de Nieve.',
        ],
        sections: [
          {
            heading: 'El círculo vicioso de pagar deudas sin colchón',
            paragraphs: [
              'Muchas personas deciden ahorrar $ 0 y meter hasta el último peso a sus tarjetas. Todo va bien durante dos meses... hasta que se daña la nevera, surge una cita médica o sube un recibo.',
              'Como no hay efectivo disponible, vuelves a pasar la tarjeta de crédito para resolver la urgencia. Psicológicamente sientes que retrocediste y terminas abandonando el plan.',
            ],
          },
          {
            heading: 'La regla del mini-fondo antes del ataque total',
            paragraphs: [
              'La solución equilibrada es construir primero un "mini-fondo de emergencia": un monto alcanzable —por ejemplo $ 1.000.000 a $ 2.000.000 COP, o el equivalente a un mes de gastos esenciales— guardado aparte en una cuenta de ahorro o bolsillo intocable.',
              'Mientras armas ese escudo inicial, pagas puntualmente las cuotas mínimas de tus deudas para no entrar en mora.',
            ],
          },
          {
            heading: 'Después del escudo: acelerador a fondo contra las deudas',
            paragraphs: [
              'Apenas completes tu mini-fondo, detienes el ahorro extra y rediriges el 100% de tu flujo libre al plan de salida de deudas. Cuando quedes en $ 0, amplías ese fondo hasta cubrir de 3 a 6 meses de tranquilidad.',
            ],
          },
        ],
      },
      en: {
        title:
          'Starter Emergency Fund vs. Paying Off Debt First: The Honest Answer',
        summary:
          'Throwing every spare dollar at debt with $0 in savings backfires the moment a flat tire hits. Here is the two-stage order that keeps you out of the card cycle.',
        keyTakeaways: [
          'With zero cash buffer, every minor car repair or medical bill forces you right back onto high-APR cards.',
          'Stage 1: Build a starter buffer ($1,000–$2,000 or 1 month of essentials) while paying minimums.',
          'Stage 2: Once protected, channel 100% of extra cash into Avalanche or Snowball payoff.',
        ],
        sections: [
          {
            heading: 'Why going all-in on debt with $0 saved often fails',
            paragraphs: [
              'If you put every extra dollar toward credit cards and leave your checking account near zero, life will inevitably throw a $400 surprise at you. Without cash, the card comes right back out — wiping out months of progress.',
            ],
          },
          {
            heading: 'Build your starter safety cushion first',
            paragraphs: [
              'Before launching an aggressive debt payoff sprint, park a starter emergency fund of $1,000 to $2,000 (or one month of bare-bones expenses) in a separate high-yield savings account while keeping all debt minimums current.',
            ],
          },
          {
            heading: 'Then shift 100% of extra cash to debt payoff',
            paragraphs: [
              'With that starter shield in place, switch every extra monthly dollar into your Avalanche or Snowball plan. Once all high-interest debt hits $0, grow your emergency fund to 3–6 months of living expenses.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Reserva de emergência ou pagar dívidas primeiro? A resposta sincera',
        summary:
          'Jogar todo dinheiro livre nas dívidas deixando zero guardado costuma falhar no primeiro imprevisto. Veja a ordem inteligente para não voltar ao cartão.',
        keyTakeaways: [
          'Sem um colchão mínimo, qualquer conserto ou remédio inesperado empurra você de volta para o cartão.',
          'Etapa 1: junte uma mini-reserva inicial (ex. R$ 1.500 a R$ 3.000 ou 1 mês de gastos essenciais).',
          'Etapa 2: com esse escudo pronto, ataque as dívidas com força total usando Avalanche ou Bola de Neve.',
        ],
        sections: [
          {
            heading: 'Por que zerar o caixa para pagar dívida dá errado',
            paragraphs: [
              'Quando você não tem nem uma pequena reserva e acontece um imprevisto de saúde, carro ou casa, a única saída acaba sendo parcelar no cartão ou entrar no cheque especial — quebrando todo o esforço dos meses anteriores.',
            ],
          },
          {
            heading: 'Monte primeiro sua mini-reserva de proteção',
            paragraphs: [
              'Enquanto paga as parcelas mínimas em dia, separe uma reserva inicial rápida em conta com liquidez diária (como CDB 100% do CDI ou Tesouro Selic) para cobrir emergências pequenas sem recorrer a juros.',
            ],
          },
          {
            heading: 'Depois, acelere 100% na quitação',
            paragraphs: [
              'Assim que completar esse colchão inicial, redirecione todo aporte extra mensal para o Simulador Sair das Dívidas. Só depois de zerar as dívidas caras você amplia a reserva para 3 a 6 meses.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'tarjeta-credito-a-tu-favor',
    slug: 'tarjeta-credito-como-usarla-a-tu-favor',
    category: 'cards',
    readTimeMinutes: 4,
    publishedDate: '2026-12-08',
    relatedTool: 'calculator',
    recommendedBookIds: ['la-psicologia-del-dinero', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1556742059-47b93231f536?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona realizando un pago controlado con tarjeta de crédito en el datáfono de una cafetería',
    },
    translations: {
      es: {
        title:
          'Tarjeta de crédito: cómo usarla a tu favor sin regalarle un peso al banco',
        summary:
          'La tarjeta de crédito no es dinero extra ni enemiga automática: bien usada a 1 cuota te da flujo y beneficios gratis; mal usada a cuotas te cobra de las tasas más altas del país.',
        keyTakeaways: [
          'Pagar todo a 1 cuota antes de la fecha límite genera $ 0 de intereses en compras corrientes.',
          'Los puntos, millas o cashback nunca compensan pagar intereses del 25%–28% E.A.',
          'Evita avances en efectivo con tarjeta: suelen cobrar intereses desde el mismo día más comisión fija.',
        ],
        sections: [
          {
            heading: 'El superpoder de comprar a 1 cuota sin interés',
            paragraphs: [
              'Cuando pasas compras presupuestadas a 1 sola cuota y pagas el total del extracto antes de la fecha límite, el banco te presta esa plata entre 15 y 45 días sin cobrarte un peso de interés (en tarjetas sin cuota de manejo o con exoneración).',
              'Además construyes historial crediticio positivo que luego te abre tasas mucho más bajas para vivienda o proyectos grandes.',
            ],
          },
          {
            heading: 'Cuándo los "beneficios" salen carísimos',
            paragraphs: [
              'Un programa de cashback del 1% o millas te devuelve $ 10.000 por cada millón gastado. Pero si difieres ese millón a 12 meses al 28% E.A., le pagas al banco alrededor de $ 140.000 en intereses: pierdes 14 veces más de lo que ganaste en puntos.',
            ],
          },
          {
            heading: '3 reglas para dominar tu tarjeta',
            paragraphs: [
              'Primera: gasta solo el dinero que ya tienes en tu cuenta débito. Segunda: evita los avances en efectivo porque causan intereses desde el día uno sin período de gracia. Tercera: negocia exoneración de cuota de manejo o elige tarjetas sin ese cobro fijo.',
            ],
          },
        ],
      },
      en: {
        title:
          'How to Use a Credit Card in Your Favor Without Paying a Cent in Interest',
        summary:
          'A credit card is neither free money nor automatically evil: paid in full every month it gives rewards and protection for $0 interest; carried at 24% APR it drains wealth fast.',
        keyTakeaways: [
          'Paying your full statement balance every month gives you an interest-free grace period.',
          'A 2% cashback reward never makes up for carrying a 24% APR balance.',
          'Skip credit card cash advances: they charge upfront fees and accrue interest immediately from day one.',
        ],
        sections: [
          {
            heading: 'The grace-period rule that keeps interest at $0',
            paragraphs: [
              'When you pay your entire statement balance in full on or before the due date every month, credit card issuers waive all purchase interest — giving you 20 to 50 days of free float, fraud protection, and credit-score history.',
            ],
          },
          {
            heading: 'Why rewards fail when you carry a balance',
            paragraphs: [
              'Earning 2% cash back on $1,000 nets you $20. Leaving that $1,000 revolving on a 24% APR card for a year costs well over $130 in interest. Rewards only count when your interest bill is $0.',
            ],
          },
          {
            heading: 'Three habits of smart cardholders',
            paragraphs: [
              'Turn on autopay for the full statement balance, treat your card limit like a debit cap backed by cash in checking, and never take cash advances at an ATM.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Cartão de crédito: como usar a seu favor sem dar um real de juros ao banco',
        summary:
          'O cartão não é renda extra nem vilão automático: pago integralmente no vencimento oferece prazo e pontos de graça; no rotativo cobra alguns dos juros mais caros do mercado.',
        keyTakeaways: [
          'Pagar 100% da fatura em dia garante até 40 dias de prazo com R$ 0 de juros.',
          'Cashback de 1% ou milhas nunca compensam pagar juros do rotativo ou parcelamento de fatura.',
          'Evite saques no crédito: cobram tarifa imediata, IOF e juros desde o primeiro dia.',
        ],
        sections: [
          {
            heading: 'O poder de usar o cartão como meio de pagamento à vista',
            paragraphs: [
              'Se você concentra gastos já planejados no cartão sem anuidade e quita o valor total da fatura até o vencimento, usa o dinheiro por semanas sem pagar juros e ainda constrói histórico de bom pagador.',
            ],
          },
          {
            heading: 'Quando os pontos saem caro demais',
            paragraphs: [
              'Ganhar R$ 20 de cashback em uma fatura de R$ 2.000 não serve de nada se você atrasar ou parcelar a fatura e pagar centenas de reais em juros compostos.',
            ],
          },
          {
            heading: 'Três regras de ouro para nunca perder o controle',
            paragraphs: [
              'Regra 1: só passe no cartão o que você já poderia pagar hoje no Pix. Regra 2: evite somar muitos parcelamentos longos. Regra 3: ative o lembrete ou débito automático do valor total da fatura.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'analfabetismo-financiero-frases-bancos',
    slug: 'analfabetismo-financiero-7-frases-bancos',
    category: 'rates',
    readTimeMinutes: 6,
    publishedDate: '2026-12-08',
    relatedTool: 'calculator',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona leyendo y revisando con detenimiento los documentos de un contrato antes de firmar',
    },
    translations: {
      es: {
        title:
          'Analfabetismo financiero: 7 frases que usan los bancos para que firmes sin mirar',
        summary:
          'Seguro de vida deudor, período de gracia, tasa indexada o abono con reducción de plazo: traducimos al español claro los 7 términos que más cuestan cuando no se entienden.',
        keyTakeaways: [
          'Un "período de gracia" casi nunca es gratis: los intereses suelen seguir corriendo y se suman luego.',
          'Al hacer abonos extra a capital, pide "reducción de plazo" para ahorrar muchos más intereses que bajando cuota.',
          'Revisa siempre seguros de vida deudor, tasa variable (IBR/UVR) y comisiones antes de firmar.',
        ],
        sections: [
          {
            heading: '1–3: Período de gracia, tasa indexada y seguro de vida deudor',
            paragraphs: [
              '1) "Tienes 3 meses de período de gracia": suena a regalo, pero normalmente solo aplaza el pago de capital mientras los intereses de esos 3 meses se acumulan y suben tu deuda total.',
              '2) "Tasa variable indexada (IBR / UVR + puntos)": significa que tu cuota puede subir si sube la inflación o las tasas del mercado. Si prefieres estabilidad, exige cuota y tasa fija en pesos.',
              '3) "Seguro de vida deudor incluido": protege al banco si faltas, pero el costo se suma cada mes a tu cuota. Puedes cotizar un endoso externo si resulta más económico.',
            ],
          },
          {
            heading: '4–5: Cuota de manejo vs. exoneración y pago mínimo sugerido',
            paragraphs: [
              '4) "Sin cuota de manejo los primeros 6 meses": revisa cuánto cuesta desde el mes 7 o qué consumo mínimo mensual te exigen para mantenerla en $ 0.',
              '5) "Pago mínimo del mes": es el monto mínimo para no quedar en mora, no una recomendación financiera; si pagas solo eso, maximizas los intereses para el banco.',
            ],
          },
          {
            heading: '6–7: Reducción de plazo vs. de cuota y costo total del crédito',
            paragraphs: [
              '6) "Abono a capital con reducción de plazo vs. reducción de cuota": al hacer un abono extra, elegir "reducción de plazo" (manteniendo tu cuota mensual) liquida el crédito mucho antes y ahorra bastante más dinero en intereses que bajar el valor de la cuota.',
              '7) "Tasa desde X% M.V.": recuerda siempre preguntar la tasa Efectiva Anual exacta para tu perfil y simular la cuota total en nuestra Calculadora de Crédito antes de firmar.',
            ],
          },
        ],
      },
      en: {
        title:
          'Financial Literacy Decoded: 7 Bank Phrases Used So You Sign Without Looking',
        summary:
          'Deferred payments, variable APR, credit protection insurance, and prepayment rules: here is the plain-English translation of the 7 phrases that cost borrowers most.',
        keyTakeaways: [
          '"Skip a payment" or payment holidays almost always accrue extra interest while paused.',
          'Applying extra payments directly to principal while keeping your payment fixed cuts term and interest fastest.',
          'Always watch for variable APRs, add-on credit insurance, and "rates starting as low as" fine print.',
        ],
        sections: [
          {
            heading: '1–3: Payment holidays, variable APR, and optional protection plans',
            paragraphs: [
              '1) "No payments for 90 days": interest usually starts accruing on day one and gets tacked onto your balance before payments even begin.',
              '2) "Variable APR tied to Prime": your monthly bill can climb automatically if benchmark rates rise. Lock a fixed APR whenever predictability matters.',
              '3) "Payment protection / credit insurance": optional add-on coverage billed monthly onto your balance that often costs far more than standard term life insurance.',
            ],
          },
          {
            heading: '4–5: "Rates as low as" and minimum payment traps',
            paragraphs: [
              '4) "APR as low as 6.99%": advertised teaser rates go to top-tier credit scores on the shortest terms; check your actual quoted APR and origination fee.',
              '5) "Minimum payment due": keeps your account out of default while stretching interest payments over years.',
            ],
          },
          {
            heading: '6–7: Principal-only extra payments and total repayment cost',
            paragraphs: [
              '6) "Apply extra toward future payments vs. principal only": confirm your lender applies extra dollars directly to principal reduction rather than simply advancing next month’s due date.',
              '7) "Low monthly payment": stretching a loan to 72 or 84 months shrinks the monthly bill while quietly multiplying total interest paid.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Alfabetização financeira: 7 frases que os bancos usam para você assinar sem olhar',
        summary:
          'Carência, taxa pós-fixada, seguro prestamista e amortização no prazo: traduzimos em português claro os 7 termos que mais pesam no bolso quando passam batidos.',
        keyTakeaways: [
          '"Carência para começar a pagar" quase nunca é gratuita: os juros continuam correndo durante a pausa.',
          'Ao amortizar a mais, reduzir o prazo costuma economizar bem mais juros do que reduzir a parcela.',
          'Sempre cheque seguro prestamista embutido, CET completo e se a taxa é fixa ou variável.',
        ],
        sections: [
          {
            heading: '1–3: Carência, taxa pós-fixada e seguro prestamista',
            paragraphs: [
              '1) "Comece a pagar só daqui a 90 dias": durante a carência os juros seguem correndo sobre o valor total e aumentam as parcelas seguintes.',
              '2) "Taxa pós-fixada ou indexada": se a inflação ou os juros básicos subirem, sua parcela sobe junto. Para previsibilidade, prefira taxa prefixada.',
              '3) "Seguro prestamista incluso": muitas vezes é vendido junto ao empréstimo como se fosse obrigatório, encarecendo o CET sem necessidade.',
            ],
          },
          {
            heading: '4–5: Anuidade grátis temporária e parcela mínima',
            paragraphs: [
              '4) "Anuidade grátis nos primeiros meses": verifique quanto passa a custar depois do período promocional e qual gasto mensal exigem para manter a isenção.',
              '5) "Pagamento mínimo ou parcelamento fácil": serve só para evitar atraso imediato, mas multiplica os juros compostos contra você.',
            ],
          },
          {
            heading: '6–7: Amortização no prazo vs. parcela e taxa "a partir de"',
            paragraphs: [
              '6) "Amortizar no prazo vs. na parcela": ao adiantar dinheiro, escolher diminuir o prazo (mantendo a parcela) elimina o contrato antes e gera economia maior em juros.',
              '7) "Taxas a partir de X% a.m.": a taxa mínima anunciada vale para poucos perfis; simule sempre com a sua taxa real e confira o CET antes de assinar.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'por-que-vivimos-al-dia',
    slug: 'por-que-vivimos-al-dia-mentalidad-financiera',
    category: 'psychology',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'expense-radiography',
    recommendedBookIds: ['la-psicologia-del-dinero', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona organizando recibos y cuentas del hogar en escritorio con calculadora y libreta',
    },
    translations: {
      es: {
        title:
          'Por qué el 80 % de las personas vive al día (y el cambio de mentalidad que lo frena)',
        summary:
          'Ganar más plata no arregla automáticamente el bolsillo si tus gastos crecen al mismo ritmo que tu quincena. Descubre por qué ocurre la inflación de estilo de vida y cómo invertir el orden del ahorro.',
        keyTakeaways: [
          'Vivir al día no depende solo de cuánto ganas, sino de la fórmula: ahorrar lo que sobra al final casi siempre deja $ 0.',
          'La inflación de estilo de vida hace que cada aumento salarial o prima se convierta en nuevas cuotas fijas.',
          'Invertir la regla —apartar tu ahorro o abono a deudas el mismo día del pago— rompe el ciclo desde la primera quincena.',
        ],
        sections: [
          {
            heading: 'La trampa invisible de "este mes sí me sobra"',
            paragraphs: [
              'En Colombia y buena parte de Latinoamérica es normal escuchar: "cuando me suban el sueldo o llegue la prima, ahí sí empiezo a ahorrar". Sin embargo, pasan los años, el ingreso sube y la cuenta vuelve a quedar en ceros antes de la siguiente quincena.',
              'Esto pasa por dos razones concretas: primero, la llamada inflación de estilo de vida (cambias de plan de celular, pides más domicilios o sacas un carro a cuotas apenas mejora tu salario). Segundo, usar la fórmula incorrecta: Ingreso − Gastos = Ahorro. Como siempre aparecen gastos, el ahorro queda en cero.',
            ],
          },
          {
            heading: 'El cambio de mentalidad: comparar estatus vs. tranquilidad',
            paragraphs: [
              'Muchos gastos que nos dejan sin oxígeno no nacen de necesidades reales, sino de querer mostrar cierto nivel frente a colegas, familia o redes sociales. El problema es que el banco sí cobra puntual las cuotas de esa apariencia, mientras tu tranquilidad financiera se evapora.',
              'La verdadera riqueza es lo que NO se ve: la plata que tienes libre en tu cuenta, las deudas que ya liquidaste y la calma de no temerle a una incapacidad, un daño en la casa o un retraso en la nómina.',
            ],
          },
          {
            heading: 'Cómo frenar el ciclo en tu próxima quincena',
            paragraphs: [
              'Aplica dos reglas prácticas desde este mes. Primera: invierte la fórmula a Ingreso − Ahorro (o Abono a Deudas) = Gastos disponibles; programa un traslado automático a un bolsillo separado el mismo día en que entra tu pago.',
              'Segunda: congela al menos el 50 % de cualquier aumento salarial, bono o prima futura. Si hoy vives con $ 2.500.000 y te suben $ 400.000, destina $ 200.000 directo a matar deudas o crear tu colchón antes de acostumbrarte a gastarlos.',
            ],
          },
        ],
      },
      en: {
        title:
          'Why 80% of People Live Paycheck to Paycheck (and the Mindset Shift That Stops It)',
        summary:
          'Earning more money rarely fixes cash-flow stress if spending rises with every raise. Learn how lifestyle creep traps high and modest earners alike — and how to reverse the formula.',
        keyTakeaways: [
          'Saving "whatever is left at the end of the month" almost always leaves $0.',
          'Lifestyle inflation turns every raise or bonus into permanent new monthly bills.',
          'Paying yourself first on payday — before discretionary spending starts — breaks the paycheck-to-paycheck loop.',
        ],
        sections: [
          {
            heading: 'The hidden trap of saving what is left over',
            paragraphs: [
              'Most households tell themselves they will start saving right after the next raise, bonus, or tax refund. Yet income climbs while checking accounts still hit near zero before the next payday.',
              'That happens because spending naturally expands to fill whatever balance sits in checking. Under the default formula Income − Expenses = Savings, unplanned purchases always eat the surplus first.',
            ],
          },
          {
            heading: 'Rich looks loud; real financial peace stays quiet',
            paragraphs: [
              'Upgrading cars, gadgets, and dining habits to match peers creates visible lifestyle upgrades backed by invisible debt. Real wealth is the cash buffer and zero-balance freedom nobody sees from the outside.',
            ],
          },
          {
            heading: 'Reverse the formula starting this payday',
            paragraphs: [
              'Switch to Income − Automatic Savings / Extra Debt Payment = Spendable Cash. Route a fixed percentage into a separate account the same morning your paycheck lands, and lock in at least 50% of every future raise toward debt freedom or reserves.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Por que 80% das pessoas vive no limite do salário (e a mudança de mentalidade que freia isso)',
        summary:
          'Ganhar mais não resolve o aperto se o padrão de gastos cresce na mesma velocidade do salário. Entenda a inflação do estilo de vida e como virar esse jogo.',
        keyTakeaways: [
          'Guardar "o que sobrar no fim do mês" quase sempre resulta em saldo zero.',
          'A inflação do estilo de vida transforma qualquer aumento ou 13º em novas parcelas fixas.',
          'Inverter a conta — separar a poupança ou amortização no dia em que o salário cai — quebra o ciclo.',
        ],
        sections: [
          {
            heading: 'A armadilha de esperar "sobrar" no fim do mês',
            paragraphs: [
              'Muita gente acredita que só vai conseguir poupar quando ganhar um aumento. Mas, sem método, o salário sobe e as faturas sobem junto, mantendo o sufoco antes mesmo do dia 20.',
              'Isso acontece porque a fórmula tradicional (Salário − Gastos = Poupança) deixa o futuro por último.',
            ],
          },
          {
            heading: 'Aparência cara vs. tranquilidade silenciosa',
            paragraphs: [
              'Boa parte do aperto financeiro nasce de trocar de celular, carro ou planos por pressão social. Riqueza de verdade não é o que aparece nas redes, mas a reserva disponível e os boletos quitados que dão paz à noite.',
            ],
          },
          {
            heading: 'Como virar a chave já no próximo pagamento',
            paragraphs: [
              'Adote a ordem Salário − Aporte automático = Orçamento do mês. Programe uma transferência no dia do pagamento e direcione pelo menos metade de qualquer aumento ou renda extra direto para quitar dívidas ou formar sua reserva.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'cuanto-vale-hora-de-tu-vida',
    slug: 'cuanto-vale-una-hora-de-tu-vida-compras-impulsivas',
    category: 'shopping',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'calculator',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Reloj clásico sobre escritorio junto a libreta de cuentas para medir el valor del tiempo de vida',
    },
    translations: {
      es: {
        title:
          'Cómo calcular cuánto vale realmente una hora de tu vida antes de hacer una compra impulsiva',
        summary:
          'Una chaqueta de $ 260.000 o un celular de $ 2.600.000 dejan de verse "baratos" cuando los traduces a horas reales de trabajo, transporte y desgaste. Aprende la fórmula exacta.',
        keyTakeaways: [
          'El valor real de tu hora laboral NO es tu salario bruto dividido entre 240: debes restar descuentos, transporte y horas de desplazamiento.',
          'Medir precios en "horas de vida" apaga el impulso emocional antes de pasar la tarjeta.',
          'Si además financias a cuotas con tarjeta al 28% E.A., terminas trabajando varias horas extra gratis para el banco.',
        ],
        sections: [
          {
            heading: 'Por qué el salario bruto te engaña al comprar',
            paragraphs: [
              'Supón que ganas un salario neto mensual de $ 2.600.000 COP después de aportes a salud y pensión. Si piensas rápido, podrías creer que trabajas 180 horas al mes. Pero la realidad del día a día incluye tiempo de transporte en tráfico, almuerzos o cafés ligados al trabajo y preparación diaria.',
              'Si sumas 180 horas de oficina más 40 horas al mes en desplazamientos —y restas $ 260.000 en transporte y gastos por trabajar— tu ingreso neto ajustado ($ 2.340.000) dividido entre 220 horas reales da cerca de $ 10.600 por hora de tu vida.',
            ],
          },
          {
            heading: 'La prueba de la etiqueta en horas antes de pagar',
            paragraphs: [
              'Con esa cifra clara ($ 10.600/hora), cualquier etiqueta cambia de rostro. Un antojo de fin de semana de $ 160.000 ya no es "un detallito": son más de 15 horas completas de tu semana —casi dos jornadas enteras de madrugadas y trancón.',
              'Y si compras un artículo de $ 1.300.000 (122 horas de vida) a 12 cuotas al 28% E.A., los intereses suman alrededor de $ 181.000 adicionales: es decir, otras 17 horas de trabajo regaladas al banco solo por no esperar.',
            ],
          },
          {
            heading: 'Cómo aplicar este filtro en 10 segundos',
            paragraphs: [
              'Calcula hoy tu tarifa horaria real (ingreso neto mensual menos gastos laborales, dividido entre horas totales trabajadas más transporte) y guárdala en las notas de tu celular.',
              'Cada vez que veas una oferta irresistible, divide el precio entre tu tarifa horaria real y pregúntate: "¿De verdad vale X horas de mi tiempo y energía?" Si la respuesta no es un sí rotundo, cierra la tienda y usa nuestra Calculadora de Crédito si piensas diferir.',
            ],
          },
        ],
      },
      en: {
        title:
          'How to Calculate What One Hour of Your Life Is Worth Before Making an Impulse Buy',
        summary:
          'A $250 gadget or $120 takeout week looks harmless in dollars — until you translate the price tag into real life hours after taxes, commute time, and work expenses.',
        keyTakeaways: [
          'Your true hourly wage is lower than your paycheck rate once you subtract taxes, commuting, and work-related costs.',
          'Converting price tags into hours of life energy cools impulse spending fast.',
          'Financing an impulse on a 24% APR card forces you to work extra unpaid hours just to cover bank interest.',
        ],
        sections: [
          {
            heading: 'Why headline salary overstates your true hourly wage',
            paragraphs: [
              'Imagine taking home $3,600 a month after taxes. Counting a 40-hour workweek (173 hours/month), it looks like $20.80/hour. But once you add 30 hours of commuting and subtract $350 for transit, lunches, and work gear, $3,250 across 203 hours equals roughly $16.00 per real life hour.',
            ],
          },
          {
            heading: 'Translate any price tag into hours of your week',
            paragraphs: [
              'At $16/hour, a $320 impulse purchase costs 20 hours of life energy — half a workweek gone. Put that same $320 on a 24% APR card for 12 months and interest adds extra hours you end up donating to the lender.',
            ],
          },
          {
            heading: 'The 10-second checkout filter',
            paragraphs: [
              'Save your real hourly number in your phone notes. Before checking out on any non-essential item, divide the total price by your true hourly rate and ask whether the item genuinely earns those hours.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Como calcular quanto vale realmente uma hora da sua vida antes de uma compra por impulso',
        summary:
          'Um gasto de R$ 300 parece pequeno até você traduzi-lo em horas reais de trabalho, trânsito e desgaste. Aprenda a conta que freia compras impulsivas na hora.',
        keyTakeaways: [
          'Sua hora real vale menos do que o salário bruto dividido pelas horas do contrato quando você inclui transporte e despesas do trabalho.',
          'Converter preços em "horas de vida" esfria o impulso emocional na hora de passar o cartão.',
          'Parcelar com juros significa trabalhar horas extras de graça apenas para pagar o banco.',
        ],
        sections: [
          {
            heading: 'Por que o salário bruto engana na hora de gastar',
            paragraphs: [
              'Se você recebe R$ 3.400 líquidos e gasta R$ 350 com deslocamento e alimentação ligada ao trabalho, sobram R$ 3.050 reais. Dividindo por 210 horas mensais (incluindo o tempo de ida e volta), cada hora real de vida vale cerca de R$ 14,50.',
            ],
          },
          {
            heading: 'O teste da etiqueta em horas antes do checkout',
            paragraphs: [
              'Com esse valor em mente, uma compra impulsiva de R$ 290 custa 20 horas inteiras da sua semana. Se for parcelada com juros altos, você ainda entrega horas adicionais ao banco.',
            ],
          },
          {
            heading: 'Filtro prático de 10 segundos',
            paragraphs: [
              'Calcule hoje o valor real da sua hora e anote no celular. Antes de comprar algo não essencial, divida o preço total por esse valor e decida com clareza se o item merece o seu tempo.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'regla-50-30-20-vs-base-cero',
    slug: 'regla-50-30-20-vs-presupuesto-base-cero',
    category: 'debt',
    readTimeMinutes: 6,
    publishedDate: '2026-12-10',
    relatedTool: 'expense-radiography',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Planilla de presupuesto familiar con calculadora y lápiz sobre escritorio claro para comparar métodos',
    },
    translations: {
      es: {
        title:
          'Regla 50/30/20 vs. Presupuesto Base Cero: ¿Cuál funciona mejor cuando ganas en pesos?',
        summary:
          'El famoso 50/30/20 falla en muchas ciudades latinoamericanas cuando arriendo y mercado superan la mitad del salario. Compara ambos métodos y elige el que sí te deja ahorrar y pagar deudas.',
        keyTakeaways: [
          'En Colombia, arriendo, servicios, transporte y mercado suelen consumir el 60%–70% del ingreso, haciendo difícil el 50% exacto.',
          'El Presupuesto Base Cero le asigna un trabajo exacto a cada peso desde el día 1 hasta dejar $ 0 sin rumbo.',
          'Si tienes deudas activas o ingresos variables, Base Cero supera al 50/30/20 para liberar abonos extra.',
        ],
        sections: [
          {
            heading: 'Por qué el 50/30/20 clásico se queda corto en pesos',
            paragraphs: [
              'La regla 50/30/20 propone gastar 50% en necesidades básicas, 30% en gustos y 20% en ahorro o abono extra a deudas. Suena ordenadísima en libros estadounidenses, pero en Bogotá, Medellín, Cali o cualquier capital latinoamericana, entre arriendo, administración, servicios públicos, transporte y mercado, lo básico fácilmente llega al 60% o 65% de un sueldo promedio.',
              'Cuando intentas forzar un 50% imposible y te sientes culpable por pasarte, terminas abandonando el presupuesto por completo.',
            ],
          },
          {
            heading: 'Cómo funciona el Presupuesto Base Cero (sin llegar a $ 0 en tu cuenta)',
            paragraphs: [
              'Presupuesto Base Cero NO significa gastarte toda la plata hasta quedar vacío. Significa que antes de empezar el mes o la quincena tomas tu ingreso exacto —por ejemplo $ 3.200.000— y le das nombre a cada peso: arriendo, mercado, servicios, cuotas mínimas, fondo de imprevistos, gustos permitidos y abono extra a tu deuda prioritaria, hasta que Ingresos − Asignaciones = $ 0.',
              'Así ningún peso queda "huérfano" en la cuenta débito tentando compras impulsivas el fin de semana.',
            ],
          },
          {
            heading: '¿Cuál elegir según tu etapa financiera actual?',
            paragraphs: [
              'Elige el Presupuesto Base Cero si estás saliendo de deudas, si tu ingreso varía por comisiones o trabajo independiente, o si tus gastos básicos superan el 55%. Te da control milimétrico para encontrar cada $ 50.000 o $ 100.000 que puedes mandar a tu plan Avalancha o Bola de Nieve.',
              'Usa una versión realista del 50/30/20 (por ejemplo 60/20/20) cuando ya estés libre de deudas caras, tengas tus gastos esenciales estables y solo necesites una brújula simple sin anotar cada recibo.',
            ],
          },
        ],
      },
      en: {
        title:
          'The 50/30/20 Rule vs. Zero-Based Budgeting: Which Works Better on a Tight Paycheck?',
        summary:
          'When rent, groceries, and utilities absorb 60%+ of take-home pay, textbook 50/30/20 breaks down. Compare both frameworks and pick the one that accelerates debt payoff.',
        keyTakeaways: [
          'High housing and food costs often push essential spending past 50%, making rigid 50/30/20 ratios unrealistic.',
          'Zero-based budgeting gives every incoming dollar a specific job — including savings and extra debt payoff — until unassigned cash equals $0.',
          'If you are paying off high-APR debt or earn variable income, zero-based budgeting unlocks far more extra cash.',
        ],
        sections: [
          {
            heading: 'Where the textbook 50/30/20 split breaks down',
            paragraphs: [
              'The 50/30/20 guideline allocates 50% to needs, 30% to wants, and 20% to savings or extra debt payments. In high-cost cities, rent, groceries, childcare, and transit frequently eat 60% to 70% of net income before any wants even begin.',
            ],
          },
          {
            heading: 'How zero-based budgeting works (without draining your account)',
            paragraphs: [
              'Zero-based budgeting means assigning every single dollar of your monthly paycheck to named categories — bills, groceries, emergency savings, planned fun, and extra debt payoff — until Income − Planned Categories = $0. Nothing sits unguarded in checking.',
            ],
          },
          {
            heading: 'Which method fits your current stage',
            paragraphs: [
              'Use zero-based budgeting while paying off debt or managing fluctuating income: it spotlights leaks fast so you can feed your Debt Payoff plan. Switch to a flexible percentage rule (like 60/20/20) once high-interest debt is gone.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Regra 50/30/20 vs. Orçamento Base Zero: qual funciona melhor para quem ganha em reais?',
        summary:
          'Quando aluguel, mercado e contas já consomem mais da metade do salário, o 50/30/20 trava. Compare os dois métodos e escolha o que realmente sobra para quitar dívidas.',
        keyTakeaways: [
          'Em muitas cidades brasileiras, moradia e alimentação passam de 60% da renda, dificultando o corte exato de 50%.',
          'No Orçamento Base Zero, cada real recebido ganha destino antes de o mês começar (incluindo reserva e amortização extra).',
          'Quem tem dívidas caras ou renda variável colhe resultados muito mais rápidos com o Base Zero.',
        ],
        sections: [
          {
            heading: 'Por que o 50/30/20 tradicional falha na prática',
            paragraphs: [
              'A regra divide a renda em 50% essenciais, 30% desejos e 20% metas financeiras. Mas com aluguel, energia, transporte e supermercado pesados, o bloco essencial facilmente chega a 60% ou 65%, gerando frustração em quem tenta seguir a fórmula ao pé da letra.',
            ],
          },
          {
            heading: 'Como funciona o Orçamento Base Zero',
            paragraphs: [
              'Não significa gastar até zerar o banco: significa carimbar 100% da sua renda líquida antes do mês começar entre despesas fixas, lazer planejado, reserva e aporte extra nas dívidas, até não sobrar nenhum real "solto" na conta.',
            ],
          },
          {
            heading: 'Qual escolher agora',
            paragraphs: [
              'Use o Base Zero enquanto estiver quitando dívidas ou com renda variável para liberar mais dinheiro no Simulador Sair das Dívidas. Depois de zerar os juros caros, uma divisão flexível como 60/20/20 mantém o controle sem esforço.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'microhabitos-financieros-ahorrar',
    slug: 'microhabitos-financieros-ahorrar-sin-privarte',
    category: 'psychology',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['habitos-atomicos', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Planta joven creciendo sobre monedas y frasco de ahorro transparente representando microhábitos financieros',
    },
    translations: {
      es: {
        title:
          'Microhábitos financieros: cómo ahorrar tus primeros millones sin sentir que te privas de todo',
        summary:
          'Las "dietas extremas" de no gastar en nada duran dos semanas antes del rebote. Usa microhábitos automáticos y fricción inteligente para juntar tus primeros millones con calma.',
        keyTakeaways: [
          'Prohibirte cada gusto dispara el agotamiento mental y termina en compras impulsivas por compensación.',
          'La regla del 10% automático (pagarte a ti primero el día de pago) elimina el esfuerzo de decidir cada semana.',
          'Combinar fricción para gastar (borrar tarjetas de apps) y cero fricción para ahorrar acumula millones en meses.',
        ],
        sections: [
          {
            heading: 'Por qué las "dietas financieras" fracasan al mes',
            paragraphs: [
              'Cuando alguien decide de golpe "este mes no salgo, no pido domicilio y ahorro la mitad del sueldo", suele resistir 15 días. Luego llega el estrés laboral, siente que trabaja sin disfrutar nada y termina pidiendo comida cara o comprando por impulso para premiarse.',
              'Los hábitos financieros duraderos no nacen de la restricción brutal, sino de diseñar un entorno donde ahorrar ocurra por defecto y gastar de más requiera un paso extra.',
            ],
          },
          {
            heading: '4 microhábitos que suman millones sin dolor',
            paragraphs: [
              '1) Págate el 10% (o tu primer monto realista, ej. $ 150.000 por quincena) apenas te consignen: sepáralo a un bolsillo o cuenta de alto rendimiento que no tenga tarjeta débito a la mano.',
              '2) Ponle fricción a las apps: borra los datos guardados de tu tarjeta en plataformas de domicilio y tiendas online. Tener que levantarte a buscar la billetera frena cerca de la mitad de las compras nocturnas.',
              '3) Presupuesta un "fondo de gusto libre": asigna una cifra fija semanal (ej. $ 40.000 o $ 60.000) para cafés o salidas sin culpa; así proteges el resto del plan.',
              '4) Redondeo o reto de $ 10.000 diarios: cada vez que evites un domicilio o antojo innecesario, transfiere de una vez esos $ 10.000 o $ 20.000 a tu bolsillo de ahorro o abono extra.',
            ],
          },
          {
            heading: 'De microhábitos a tus primeros millones (o deudas en $ 0)',
            paragraphs: [
              'Ahorrar $ 250.000 quincenales más apenas $ 100.000 mensuales de microhábitos suma $ 600.000 al mes: en 6 meses ya tienes $ 3.600.000 —tu primer gran colchón de tranquilidad o un golpe directo en el Simulador Salir de Deudas.',
            ],
          },
        ],
      },
      en: {
        title:
          'Financial Micro-Habits: How to Save Your First Thousands Without Feeling Deprived',
        summary:
          'Extreme "no-spend" crash diets trigger burnout and rebound splurges. Use automated micro-habits and smart checkout friction to build real cash savings effortlessly.',
        keyTakeaways: [
          'All-or-nothing spending bans exhaust willpower and lead to rebound impulse purchases.',
          'Automating an initial 10% transfer on payday removes weekly decision fatigue.',
          'Adding friction to impulse spending while making saving automatic builds thousands in months.',
        ],
        sections: [
          {
            heading: 'Why extreme money diets collapse by week three',
            paragraphs: [
              'Slashing every joy overnight feels virtuous for ten days until stress hits and you splurge out of sheer fatigue. Sustainable wealth comes from environment design, not constant willpower battles.',
            ],
          },
          {
            heading: 'Four low-friction micro-habits that compound fast',
            paragraphs: [
              'First, automate a 10% "pay yourself first" transfer every payday into a separate high-yield savings account. Second, delete saved credit cards from delivery and shopping apps so impulse buys require walking to your wallet.',
              'Third, keep a small guilt-free fun allowance so you never feel trapped. Fourth, transfer $10–$20 into savings or extra debt payoff every time you skip an unplanned delivery.',
            ],
          },
          {
            heading: 'Watch small habits stack into your first $3,000',
            paragraphs: [
              'Combining $200 per paycheck with $100/month in micro-transfers creates $500/month — $3,000 in six months to seed your emergency cushion or wipe out high-interest debt.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Micro-hábitos financeiros: como juntar seus primeiros milhares sem sentir que se priva de tudo',
        summary:
          'Dietas financeiras radicais duram duas semanas e terminam em compras por compensação. Use micro-hábitos automáticos e atrito inteligente para poupar com leveza.',
        keyTakeaways: [
          'Cortar todo lazer de uma vez esgota a força de vontade e provoca recaídas no cartão.',
          'Automatizar os primeiros 10% no dia do pagamento tira o peso de decidir toda semana.',
          'Criar atrito para gastar por impulso e facilidade para poupar constrói reserva em poucos meses.',
        ],
        sections: [
          {
            heading: 'Por que proibições extremas falham rápido',
            paragraphs: [
              'Prometer "não gastar nada com lazer este mês" quase sempre acaba em compras por cansaço emocional na terceira semana. Hábitos duradouros funcionam por padrão automático, não por sofrimento diário.',
            ],
          },
          {
            heading: 'Quatro micro-hábitos práticos que dão resultado',
            paragraphs: [
              '1) Pague-se primeiro separando 10% (ou um valor fixo viável) no mesmo dia em que o salário cai. 2) Remova o cartão salvo em aplicativos de entrega e lojas para criar um pequeno atrito antes de comprar.',
              '3) Deixe uma verba pequena e livre para lazer sem culpa. 4) Sempre que pular um pedido por impulso, transfira R$ 20 ou R$ 30 na hora para sua reserva ou para amortizar dívidas.',
            ],
          },
          {
            heading: 'Do micro-hábito à primeira grande reserva',
            paragraphs: [
              'Juntar R$ 350 automáticos por mês com R$ 150 de pequenos desvios evitados soma R$ 500 por mês — R$ 3.000 em seis meses para sua reserva ou para acelerar o Simulador Sair das Dívidas.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'activos-vs-pasivos-vida-real',
    slug: 'activos-vs-pasivos-vida-real-colombia',
    category: 'shopping',
    readTimeMinutes: 6,
    publishedDate: '2026-12-10',
    relatedTool: 'calculator',
    recommendedBookIds: ['padre-rico-padre-pobre', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Llaves de vivienda y vehículo junto a planos financieros representando decisiones entre activos y pasivos',
    },
    translations: {
      es: {
        title:
          'Activos vs. Pasivos en la vida real: errores comunes al comprar carro, celular o vivienda',
        summary:
          'Que algo sea "tuyo" o cueste millones no lo convierte en activo. Aprende la regla práctica de flujo de caja antes de endeudarte por un carro, un teléfono de gama alta o una vivienda.',
        keyTakeaways: [
          'Un activo pone dinero en tu bolsillo o crece sin drenarte; un pasivo saca dinero de tu cuenta todos los meses.',
          'Un carro particular a crédito suele sumar cuota, SOAT, impuesto, gasolina, parqueadero y depreciación — es un pasivo costoso si no produce ingresos.',
          'Antes de financiar un celular, vehículo o inmueble, calcula el costo total mensual real frente a tu tranquilidad financiera.',
        ],
        sections: [
          {
            heading: 'La definición sin rodeos: ¿pone plata o saca plata?',
            paragraphs: [
              'En contabilidad tradicional te dicen que tu carro o tu televisor son "activos". En la vida real de tu quincena, la regla más honesta es otra: un activo mete dinero en tu bolsillo (o te evita un gasto mayor de forma sostenible), mientras un pasivo saca dinero de tu bolsillo cada mes.',
              'Confundir un lujo a cuotas con una inversión es una de las razones principales por las que profesionales con buenos ingresos sienten que nunca les alcanza.',
            ],
          },
          {
            heading: 'Carro, celular y vivienda: 3 errores frecuentes en Colombia',
            paragraphs: [
              '1) El carro financiado: un vehículo de $ 60.000.000 con $ 12.000.000 de cuota inicial y $ 48.000.000 a 60 meses al 19% E.A. deja una cuota cercana a $ 1.210.000 mensuales. Sumando gasolina, SOAT, seguro todo riesgo, impuesto vehicular, parqueadero y mantenimientos, fácilmente supera $ 1.900.000 al mes mientras pierde valor cada año. Solo es activo si genera ingreso directo (por ejemplo, logística o trabajo indispensable) mayor a su costo.',
              '2) El celular de $ 4.500.000 a 24 cuotas: si no lo usas para vender, grabar o trabajar de forma directa, pagarlo al 28% E.A. te cuesta casi $ 1.250.000 extra en intereses por un equipo que valdrá la mitad al terminar de pagarlo.',
              '3) Vivienda propia vs. sobreendeudamiento: comprar casa te da estabilidad y patrimonio a largo plazo, pero si la cuota hipotecaria más administración, predial y arreglos supera el 35% de tu ingreso neto (o está en UVR sin margen), puede asfixiar tu flujo diario.',
            ],
          },
          {
            heading: 'Cómo decidir sin renunciar a vivir bien',
            paragraphs: [
              'No se trata de no comprarte nunca un carro o un buen teléfono, sino de llamarlos por su nombre: gustos o pasivos de comodidad que se compran cuando tus ingresos o activos ya los soportan sin ahogarte.',
              'Antes de firmar cualquier financiación, mete el monto, el plazo y la tasa real en nuestra Calculadora de Crédito y verifica cuántos millones extra se irán en intereses.',
            ],
          },
        ],
      },
      en: {
        title:
          'Assets vs. Liabilities in Real Life: Common Mistakes When Buying a Car, Phone, or Home',
        summary:
          'Owning something expensive does not automatically make it an asset. Use this practical cash-flow test before financing a car, flagship phone, or home.',
        keyTakeaways: [
          'In personal cash flow, an asset puts money in your pocket; a liability drains cash out every month.',
          'A financed daily-driver car stacks loan payments, insurance, gas, maintenance, and depreciation every single month.',
          'Measure every big purchase by its full monthly carrying cost — not just the dealer payment.',
        ],
        sections: [
          {
            heading: 'The plain-English rule: does it feed or drain your checking account?',
            paragraphs: [
              'Traditional balance sheets call a financed car an asset, yet your monthly budget experiences it very differently. In real life, an asset generates income or grows sustainably; a liability pulls cash out of your account month after month.',
            ],
          },
          {
            heading: 'Three everyday traps: cars, phones, and over-leveraged homes',
            paragraphs: [
              '1) Financing a $32,000 car over 60 months locks in a $600+ loan payment plus insurance, fuel, registration, and repairs — easily $1,000/month while the vehicle depreciates. 2) Splitting a $1,200 phone over 24 high-APR installments turns a convenience upgrade into a costly drag.',
              '3) A primary home builds long-term equity, yet stretching your mortgage, HOA, taxes, and repairs past 35% of net pay leaves you house-rich and cash-poor.',
            ],
          },
          {
            heading: 'Make lifestyle upgrades intentionally',
            paragraphs: [
              'You can enjoy nice things — just pay for them after your emergency buffer and investments are solid, and simulate the full interest bill in our Loan Calculator before signing.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Ativos vs. Passivos na vida real: erros comuns ao comprar carro, celular ou imóvel',
        summary:
          'Ter um bem caro financiado não significa construir patrimônio. Entenda o teste prático do fluxo de caixa antes de assumir parcelas de carro, smartphone ou financiamento imobiliário.',
        keyTakeaways: [
          'No orçamento real, ativo coloca dinheiro no seu bolso; passivo tira dinheiro todo mês.',
          'Carro financiado soma parcela, IPVA, seguro, combustível, manutenção e depreciação mensal.',
          'Antes de parcelar bens caros, simule o custo total com juros e manutenção no mês.',
        ],
        sections: [
          {
            heading: 'A regra direta: gera renda ou gera boleto?',
            paragraphs: [
              'Na vida prática, chamar um carro financiado de "investimento" engana o bolso. Um ativo aumenta seu patrimônio líquido ou gera renda; um passivo exige saídas mensais constantes para continuar funcionando.',
            ],
          },
          {
            heading: 'Carro, celular e imóvel sem ilusão',
            paragraphs: [
              'Um carro de R$ 70.000 financiado somado a seguro, IPVA, revisões e combustível facilmente consome mais de R$ 2.300 por mês. Já um celular parcelado com juros ou um imóvel acima de 30%–35% da renda líquida pode travar todo o seu fôlego financeiro por anos.',
            ],
          },
          {
            heading: 'Como escolher com equilíbrio',
            paragraphs: [
              'Primeiro construa reserva e ativos; depois compre seus bens de conforto sem comprometer sua tranquilidade. E sempre simule o custo total dos juros na Calculadora de Crédito antes de assinar.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'pagate-a-ti-mismo-primero',
    slug: 'pagate-a-ti-mismo-primero-cada-quincena',
    category: 'psychology',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'self-benefits',
    recommendedBookIds: ['el-hombre-mas-rico-de-babilonia', 'habitos-atomicos'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Monedas y alcancía sobre escritorio luminoso simbolizando el hábito de pagarse primero cada quincena',
    },
    translations: {
      es: {
        title:
          'El principio de "Págate a ti mismo primero": cómo aplicarlo automáticamente cada quincena',
        summary:
          'Si primero pagas arriendo, servicios, supermercado y tarjetas, para ti nunca queda nada. Descubre cómo automatizar tu primer 10% el mismo día que entra tu sueldo.',
        keyTakeaways: [
          'El dinero que dejas en tu cuenta principal siempre encuentra en qué gastarse antes de fin de mes.',
          'Apartar al menos el 10% (o un 5% inicial si estás ajustado) el día 1 de cada quincena protege tu futuro antes que cualquier recibo.',
          'Si tienes deudas caras activas, usa ese "pago a ti mismo" para construir tu mini-colchón y luego acelerar tus abonos a capital.',
        ],
        sections: [
          {
            heading: 'Por qué el "primer empleado" de tu quincena debes ser tú',
            paragraphs: [
              'Cada vez que recibes tu salario, repartes plata para todo el mundo: el arrendador, la empresa de energía, el operador de internet, el supermercado y el banco. Si dejas tu ahorro para el día 29, cuando ya pagaste todo lo demás, la realidad es que trabajaste todo el mes para otros y $ 0 para tu tranquilidad.',
              'Pagarte a ti mismo primero consiste en cambiar el orden: apenas entra tu quincena, la primera transferencia sale hacia tu propio patrimonio.',
            ],
          },
          {
            heading: 'Cómo automatizarlo paso a paso en Colombia',
            paragraphs: [
              'Supón una quincena neta de $ 1.500.000 COP. El mismo día de pago (por débito automático o transferencia programada), mueves $ 150.000 (10%) a un bolsillo separado, cuenta remunerada o fondo sin tarjeta débito vinculada.',
              'Si hoy tus deudas apenas te dejan respirar, arranca con un 5% ($ 75.000 por quincena) durante tres meses y súbelo un 1% o 2% cada trimestre. Lo decisivo al principio no es la cifra gigante, sino consolidar la rutina automática.',
            ],
          },
          {
            heading: '¿Y si tengo tarjetas al 28% E.A.? Úsalo como escudo y acelerador',
            paragraphs: [
              'Primero usa tu "pago a ti mismo" para reunir un mini-fondo de emergencia de 1 mes de gastos básicos (así no vuelves a usar la tarjeta ante un imprevisto). Una vez listo, dirige ese mismo porcentaje fijo directamente como abono extra mensual en el Simulador Salir de Deudas.',
            ],
          },
        ],
      },
      en: {
        title:
          'The "Pay Yourself First" Rule: How to Automate It Every Single Paycheck',
        summary:
          'If rent, utilities, groceries, and cards get paid before you do, nothing is ever left for your future. Learn how to put your first 10% on autopilot on payday.',
        keyTakeaways: [
          'Money left sitting in your main checking account almost always gets spent before next payday.',
          'Routing 10% (or a starter 5%) on payday morning into a separate account guarantees consistent progress.',
          'With high-APR debt, channel your pay-yourself-first share into a starter buffer and then straight into extra principal.',
        ],
        sections: [
          {
            heading: 'Why you must be the first bill paid every month',
            paragraphs: [
              'When your paycheck lands, everyone else gets paid immediately — landlord, utilities, phone carrier, grocery stores, and lenders. Waiting until day 28 to save whatever remains leaves your future self with leftovers.',
            ],
          },
          {
            heading: 'How to automate your paycheck split in five minutes',
            paragraphs: [
              'Set up direct-deposit splitting or an automatic payday transfer of 10% (or even 5% to start) into a separate high-yield savings account with no debit card attached. Adjust your everyday spending to the remaining 90%–95%.',
            ],
          },
          {
            heading: 'Combining pay-yourself-first with debt payoff',
            paragraphs: [
              'Use that automatic transfer first to build a $1,000–$2,000 starter cushion so surprises stay off your credit cards, then route the exact same automated amount into your Avalanche or Snowball payoff plan.',
            ],
          },
        ],
      },
      pt: {
        title:
          'O princípio "Pague-se primeiro": como automatizar isso a cada salário ou quinzena',
        summary:
          'Se aluguel, contas, mercado e faturas recebem antes de você, nunca sobra nada para o seu futuro. Veja como automatizar seus primeiros 10% no dia do pagamento.',
        keyTakeaways: [
          'Dinheiro parado na conta principal do dia a dia quase sempre encontra um gasto antes do fim do mês.',
          'Separar 10% (ou 5% iniciais) no mesmo dia em que o salário cai protege sua reserva antes dos boletos.',
          'Com dívidas caras ativas, use essa fatia primeiro para a mini-reserva e depois para acelerar a amortização.',
        ],
        sections: [
          {
            heading: 'Por que você precisa ser a primeira conta do mês',
            paragraphs: [
              'Todo mês você paga banco, internet, mercado, energia e aluguel pontualmente — e deixa seu próprio futuro para o que sobrar no dia 30. Inverter essa ordem é o hábito mais simples e poderoso das finanças pessoais.',
            ],
          },
          {
            heading: 'Passo a passo automático em 5 minutos',
            paragraphs: [
              'Programe uma transferência automática para o dia seguinte ao pagamento enviando 10% (ou 5% se o orçamento estiver muito apertado) para uma conta separada de liquidez diária, longe do cartão de débito principal.',
            ],
          },
          {
            heading: 'Como usar com dívidas no cartão',
            paragraphs: [
              'Com esse valor automático, monte primeiro uma mini-reserva de emergência e em seguida jogue o mesmo valor todos os meses como aporte extra no Simulador Sair das Dívidas.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'interes-compuesto-ejemplos-reales',
    slug: 'interes-compuesto-explicado-ejemplos-reales',
    category: 'rates',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'calculator',
    recommendedBookIds: ['la-psicologia-del-dinero', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Gráfico de crecimiento exponencial financiero mostrando el efecto del interés compuesto en el tiempo',
    },
    translations: {
      es: {
        title:
          'Interés compuesto explicado con ejemplos reales: por qué empezar hoy importa más que el monto',
        summary:
          'El interés compuesto puede duplicar tus deudas si lo ignoras o multiplicar tus ahorros si empiezas temprano. Mira con números reales por qué el tiempo vence a los montos grandes.',
        keyTakeaways: [
          'En el interés compuesto, los rendimientos nuevos también generan rendimientos sobre lo acumulado.',
          'Empezar hoy con $ 250.000 o $ 300.000 al mes suele vencer a esperar 10 años para ahorrar el doble.',
          'Recuerda que en créditos y tarjetas al 28% E.A. ese mismo efecto bola de nieve trabaja a favor del banco.',
        ],
        sections: [
          {
            heading: 'Interés simple vs. interés compuesto en palabras claras',
            paragraphs: [
              'En el interés simple, si inviertes $ 1.000.000 al 10% anual, ganas $ 100.000 cada año y siempre se calcula sobre el millón inicial. En el interés compuesto, el año 2 ganas el 10% sobre $ 1.100.000 ($ 110.000), el año 3 sobre $ 1.210.000 ($ 121.000), y así sucesivamente.',
              'Al comienzo la curva parece lenta, casi plana. Pero después de varios años los intereses acumulados empiezan a generar más dinero nuevo que tus propios aportes mensuales.',
            ],
          },
          {
            heading: 'Ejemplo real en pesos: empezar hoy con poco vs. esperar',
            paragraphs: [
              'Imagina a Laura, que a los 25 años empieza a ahorrar $ 300.000 al mes al 10% E.A. durante 10 años (aporta $ 36.000.000 en total) y a los 35 deja de aportar, dejando su dinero quieto hasta los 55. A esa edad acumula cerca de $ 413.000.000.',
              'Ahora mira a Carlos, que espera hasta los 35 años y aporta los mismos $ 300.000 al mes durante 20 años seguidos ($ 72.000.000 de su bolsillo, el doble que Laura). A los 55 años, Carlos tiene alrededor de $ 227.000.000. Laura puso la mitad de dinero y terminó con casi el doble solo por arrancar 10 años antes.',
            ],
          },
          {
            heading: 'El lado oscuro: el interés compuesto en contra en tus tarjetas',
            paragraphs: [
              'Exactamente esa misma matemática explica por qué una tarjeta al 28% E.A. se vuelve impagable si solo cubres el mínimo: el interés no pagado se suma a la bola de nieve del banco. Usa nuestra Calculadora de Crédito para medir siempre el impacto compuesto antes de endeudarte.',
            ],
          },
        ],
      },
      en: {
        title:
          'Compound Interest Explained With Real Examples: Why Starting Today Beats Waiting for More Money',
        summary:
          'Compounding silently multiplies wealth over decades — or multiplies credit card debt if you carry a balance. See with concrete numbers why time matters more than size.',
        keyTakeaways: [
          'Compound growth earns returns on both your original deposits and all previously earned returns.',
          'Starting today with $200/month often beats waiting 10 years to invest twice as much.',
          'On 24% APR credit cards, compounding runs in reverse — working aggressively for the lender.',
        ],
        sections: [
          {
            heading: 'How compounding turns steady habits into exponential growth',
            paragraphs: [
              'Simple interest pays returns only on your starting principal. Compound interest reinvests each year’s gains so your money earns returns on prior returns — slowly at first, then rapidly in later decades.',
            ],
          },
          {
            heading: 'Why starting early beats contributing twice as much later',
            paragraphs: [
              'Suppose Maya invests $250/month from age 25 to 35 ($30,000 total) at an average 8% annual return and never adds another dollar, letting it grow until age 55 — finishing near $213,000. Leo waits until 35 and invests $250/month for 20 straight years ($60,000 total) and reaches roughly $147,000. Time in the market outweighs double the cash.',
            ],
          },
          {
            heading: 'Respect compounding on debt too',
            paragraphs: [
              'Just as an 8% investment compounds in your favor, a 24% credit card balance compounds against you. Clear high-rate debt fast and start putting time on your side as early as possible.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Juros compostos explicados com exemplos reais: por que começar hoje importa mais que o valor',
        summary:
          'Os juros compostos multiplicam seu dinheiro quando você começa cedo — ou multiplicam suas dívidas no cartão. Veja na prática por que o tempo vale mais do que grandes aportes tardios.',
        keyTakeaways: [
          'Nos juros compostos, o rendimento de cada mês passa a render também nos meses seguintes.',
          'Começar hoje com R$ 300 por mês costuma vencer esperar 10 anos para investir o dobro.',
          'No cartão rotativo e empréstimos caros, essa mesma força joga contra você todos os dias.',
        ],
        sections: [
          {
            heading: 'A curva lenta que depois dispara',
            paragraphs: [
              'Nos primeiros anos o ganho dos juros compostos parece pequeno, mas com o tempo os rendimentos acumulados passam a gerar mais dinheiro do que o próprio aporte mensal.',
            ],
          },
          {
            heading: 'Exemplo prático: começar antes com menos',
            paragraphs: [
              'Quem aplica R$ 300 por mês dos 25 aos 35 anos a 10% ao ano (R$ 36.000 investidos no total) e apenas deixa render até os 55 supera com folga quem espera até os 35 e investe R$ 300 por mês por 20 anos inteiros (R$ 72.000 do próprio bolso).',
            ],
          },
          {
            heading: 'Use essa força a favor, não contra você',
            paragraphs: [
              'Elimine primeiro os juros compostos negativos das dívidas caras usando a Calculadora de Crédito e comece hoje mesmo a construir sua reserva com constância.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'deuda-buena-vs-deuda-mala',
    slug: 'deuda-buena-vs-deuda-mala-tarjetas-credito',
    category: 'cards',
    readTimeMinutes: 5,
    publishedDate: '2026-12-10',
    relatedTool: 'debt-payoff',
    recommendedBookIds: ['padre-rico-padre-pobre', 'tu-dinero-o-tu-vida'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Tarjetas de crédito sobre libreta de cuentas representando cómo distinguir deuda productiva de deuda mala',
    },
    translations: {
      es: {
        title:
          'Deuda buena vs. Deuda mala: cómo salir del círculo de tarjetas de crédito sin ahogarte',
        summary:
          'No toda deuda tiene el mismo impacto en tu futuro. Aprende a distinguir crédito productivo de deuda cara de consumo y sigue un plan de 4 pasos para salir de tarjetas sin reventar tu mes.',
        keyTakeaways: [
          'Deuda buena financia herramientas, formación o activos que aumentan tus ingresos o patrimonio a una tasa razonable.',
          'Deuda mala financia consumo rápido (ropa, comidas, viajes, avances) al 25%–28% E.A. en tarjetas de crédito.',
          'Para salir sin ahogarte: frena nuevas cuotas, arma un mini-colchón, aplica Avalancha o Bola de Nieve y nunca tapes una tarjeta con avances de otra.',
        ],
        sections: [
          {
            heading: 'Cómo diferenciar deuda buena de deuda mala sin excusas',
            paragraphs: [
              'La deuda buena es aquella que te ayuda a generar más dinero o construir patrimonio sólido a un costo financiero moderado: por ejemplo, financiar una herramienta indispensable para tu trabajo que duplica tu producción, o un crédito de vivienda bien calculado cuya cuota cabe holgada en tu presupuesto.',
              'La deuda mala, en cambio, compra cosas que pierden valor o desaparecen en días (mercado, salidas, vacaciones, tecnología por impulso) usando tarjetas de crédito o créditos de consumo al 24%–29% E.A.',
            ],
          },
          {
            heading: 'El círculo peligroso de "tapar un hueco abriendo otro"',
            paragraphs: [
              'Cuando la quincena ya no alcanza para cubrir tres cuotas mínimas, muchas personas sacan un avance en efectivo de la tarjeta B para pagar el mínimo de la tarjeta A. Ese movimiento suma comisiones inmediatas por avance más intereses diarios sin período de gracia, duplicando la bola de nieve en pocos meses.',
            ],
          },
          {
            heading: 'Plan de 4 pasos para salir sin ahogarte este trimestre',
            paragraphs: [
              'Paso 1: guarda las tarjetas físicas y bórralas de apps mientras dure el plan de choque (cero nuevas cuotas). Paso 2: aparta un mini-colchón de emergencia para no volver a pasar el plástico ante cualquier imprevisto.',
              'Paso 3: registra todas tus tarjetas y créditos en nuestro Simulador Salir de Deudas para elegir Avalancha o Bola de Nieve con un aporte extra realista. Paso 4: si calificas a una compra de cartera con tasa mucho menor (sin seguros inflados), úsala SOLO si cancelas o congelas los cupos anteriores.',
            ],
          },
        ],
      },
      en: {
        title:
          'Good Debt vs. Bad Debt: How to Break the Credit Card Cycle Without Overwhelming Your Budget',
        summary:
          'Not all borrowing hurts equally. Learn the difference between productive leverage and high-APR consumer debt, plus a realistic 4-step plan to exit the card loop.',
        keyTakeaways: [
          'Good debt funds education, work tools, or sustainable assets at a manageable fixed rate.',
          'Bad debt finances short-lived consumption (dining, clothes, trips, cash advances) at 20%–29% APR.',
          'Stop the cycle with four moves: freeze new card charges, keep a starter buffer, pick Avalanche or Snowball, and avoid cash advances.',
        ],
        sections: [
          {
            heading: 'The real difference between good debt and bad debt',
            paragraphs: [
              'Good debt finances something that increases your earning power or long-term net worth at a moderate fixed rate — such as essential business equipment or an affordable mortgage. Bad debt locks in 24%+ APR to pay for meals, flights, and impulse purchases long after the thrill is gone.',
            ],
          },
          {
            heading: 'Why juggling cards with cash advances deepens the hole',
            paragraphs: [
              'Using a cash advance or convenience check from Card B to pay Card A triggers immediate transaction fees and day-one interest with zero grace period — accelerating the debt spiral without reducing total balances.',
            ],
          },
          {
            heading: 'Four realistic steps to exit card debt calmly',
            paragraphs: [
              '1) Pause new card charges and switch daily spending to debit. 2) Protect a $1,000 starter cushion so surprises don’t force you back onto credit. 3) Load every card into our Debt Payoff Simulator (Avalanche or Snowball) with a sustainable extra monthly amount. 4) Consolidate at a lower fixed rate only if you keep old cards locked at $0.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Dívida boa vs. Dívida ruim: como sair do ciclo do cartão de crédito sem sufocar o mês',
        summary:
          'Nem toda dívida tem o mesmo efeito na sua vida. Aprenda a separar crédito produtivo de consumo caro no cartão e siga um plano realista em 4 passos.',
        keyTakeaways: [
          'Dívida boa financia ferramentas, capacitação ou ativos que aumentam sua renda com juros baixos.',
          'Dívida ruim financia consumo rápido (lazer, roupas, compras por impulso, saque no crédito) com juros altíssimos.',
          'Para sair sem sufoco: congele novos parcelamentos, mantenha mini-reserva e siga Avalanche ou Bola de Neve no simulador.',
        ],
        sections: [
          {
            heading: 'Dívida produtiva vs. dívida de consumo caro',
            paragraphs: [
              'Financiar um equipamento que aumenta seu faturamento com juros controlados é diferente de parcelar compras do dia a dia ou cair no rotativo e no parcelamento de fatura.',
            ],
          },
          {
            heading: 'A armadilha de pagar um cartão usando outro',
            paragraphs: [
              'Fazer saque no crédito ou pagar boleto com outro cartão soma tarifas, IOF e juros imediatos — só empurra o problema para o mês seguinte com um valor maior.',
            ],
          },
          {
            heading: 'Plano de 4 passos para recuperar o fôlego',
            paragraphs: [
              '1) Trave novos parcelamentos no cartão. 2) Separe uma mini-reserva de emergência. 3) Organize todas as dívidas no Simulador Sair das Dívidas (Avalanche ou Bola de Neve). 4) Só troque por empréstimo consignado ou mais barato se bloquear os limites antigos para não dobrar a dívida.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'ops-vs-nomina-colombia',
    slug: 'ops-vs-nomina-colombia-cuanto-queda-libre',
    category: 'rates',
    readTimeMinutes: 5,
    publishedDate: '2026-12-11',
    relatedTool: 'ops-vs-payroll',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona revisando contrato laboral y cuentas en computador portátil para comparar salario real',
    },
    translations: {
      es: {
        title:
          'OPS vs. Nómina en Colombia: cómo calcular cuánto te queda libre realmente',
        summary:
          'Un contrato por Prestación de Servicios de $ 5.000.000 no equivale a un salario de Nómina de $ 5.000.000. Entiende el IBC del 40%, la PILA y las prestaciones que no ves en el pago mensual.',
        keyTakeaways: [
          'En OPS pagas Salud (12,5%), Pensión (16%) y ARL sobre el 40% de tus honorarios (mínimo 1 SMMLV).',
          'En Nómina solo te descuentan 8% y la empresa paga Prima, Cesantías, Intereses y Vacaciones (+21,83% adicional).',
          'Para igualar el valor real de una Nómina, en OPS necesitas cobrar alrededor de 35% a 40% más en honorarios brutos.',
        ],
        sections: [
          {
            heading: 'El espejismo de comparar el bruto contra el bruto',
            paragraphs: [
              'Es uno de los errores más costosos al negociar trabajo en Colombia: aceptar $ 5.000.000 en OPS creyendo que es lo mismo que ganar $ 5.000.000 por contrato laboral.',
              'En OPS debes asumir de tu bolsillo toda la seguridad social (PILA) y no recibes Prima de junio y diciembre, ni Cesantías, ni vacaciones pagadas.',
            ],
          },
          {
            heading: 'Cómo funciona la PILA con el IBC del 40%',
            paragraphs: [
              'Por ley, tu Ingreso Base de Cotización (IBC) en OPS es el 40% de tus honorarios brutos (con piso obligatorio de 1 SMMLV). Sobre ese IBC pagas 12,5% de Salud, 16% de Pensión y el porcentaje de ARL según tu riesgo.',
              'Sobre unos honorarios de $ 5.000.000, el IBC es $ 2.000.000 y la PILA ronda los $ 580.440 en Riesgo I, dejándote cerca de $ 4.419.560 libres — y aún sin apartar tus propias vacaciones ni prima.',
            ],
          },
          {
            heading: 'Qué cifra exigir antes de firmar en OPS',
            paragraphs: [
              'Antes de decir que sí, ingresa tu oferta en nuestra Calculadora OPS vs. Nómina para ver la equivalencia exacta y separar además tus bolsillos de Autoprestaciones cada mes.',
            ],
          },
        ],
      },
      en: {
        title:
          'Colombia OPS vs. Payroll: How to Calculate What Truly Stays in Your Pocket',
        summary:
          'A $5,000,000 COP contractor (OPS) fee is nowhere near a $5,000,000 COP formal Payroll salary. Learn how the 40% IBC base, PILA, and hidden statutory benefits shift the math.',
        keyTakeaways: [
          'Under OPS, contractors pay Health (12.5%), Pension (16%), and ARL on 40% of gross fees (1 SMMLV floor).',
          'Payroll employees only see 8% deducted while the employer funds Prima, Cesantías, interest, and paid vacation (+21.83%).',
          'To match a Payroll package in real value, an OPS rate typically needs to be 35% to 40% higher in gross billing.',
        ],
        sections: [
          {
            heading: 'The gross-to-gross comparison trap',
            paragraphs: [
              'Accepting an OPS contract at the same headline figure as a formal Payroll job quietly cuts your true annual compensation by hundreds of thousands of pesos every month.',
              'Contractors cover mandatory PILA contributions out of pocket and receive zero mid-year/year-end bonuses, severance savings, or paid time off.',
            ],
          },
          {
            heading: 'How the 40% IBC rule works',
            paragraphs: [
              'Colombian law sets your contribution base (IBC) at 40% of gross monthly fees, floored at 1 minimum wage (SMMLV). On that base you pay 12.5% Health, 16% Pension, and ARL risk coverage.',
            ],
          },
          {
            heading: 'Know your exact counter-offer number',
            paragraphs: [
              'Run your offer through our OPS vs. Payroll Calculator before negotiating so you quote an equivalent contractor fee—and remember to automate reserves in Freelance Reserves.',
            ],
          },
        ],
      },
      pt: {
        title:
          'OPS vs. Folha na Colômbia: como calcular quanto realmente sobra no bolso',
        summary:
          'Um contrato OPS de $ 5.000.000 COP não equivale a um salário formal (Nómina) do mesmo valor. Entenda a base de 40% (IBC), os descontos de PILA e os benefícios ocultos.',
        keyTakeaways: [
          'Na OPS você paga Saúde (12,5%), Pensão (16%) e ARL sobre 40% dos honorários (piso de 1 SMMLV).',
          'Na Folha o desconto é de 8% e a empresa paga Prima, Cesantías, juros e férias (+21,83% em valor real).',
          'Para igualar uma vaga formal, o valor bruto na OPS precisa ser cerca de 35% a 40% maior.',
        ],
        sections: [
          {
            heading: 'A armadilha de comparar valor bruto com bruto',
            paragraphs: [
              'Aceitar prestação de serviços pelo mesmo valor nominal de um contrato trabalhista reduz bastante sua renda real ao longo do ano, pois você assume previdência e fica sem 13º nem férias pagas.',
            ],
          },
          {
            heading: 'Como funciona o IBC de 40% na Colômbia',
            paragraphs: [
              'A base de cálculo (IBC) equivale a 40% do valor bruto faturado (respeitando o mínimo de 1 salário mínimo). Sobre ela incidem 12,5% de Saúde, 16% de Pensão e o percentual de risco ARL.',
            ],
          },
          {
            heading: 'Qual valor negociar antes de fechar',
            paragraphs: [
              'Use nossa Calculadora OPS vs. Folha para encontrar a equivalência exata antes de aceitar uma proposta e separe suas caixinhas no planejador de Autobenefícios.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'ahorrar-vs-pagar-tarjetas',
    slug: 'ahorrar-alto-rendimiento-vs-pagar-tarjetas',
    category: 'debt',
    readTimeMinutes: 5,
    publishedDate: '2026-12-11',
    relatedTool: 'save-vs-debt',
    recommendedBookIds: ['la-psicologia-del-dinero', 'el-hombre-mas-rico-de-babilonia'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Monedas creciendo junto a balanza financiera representando decidir entre ahorrar o pagar deudas',
    },
    translations: {
      es: {
        title:
          '¿Ahorrar en cuenta de alto rendimiento o pagar tarjetas primero?',
        summary:
          'Muchos ahorran en cuentas del 11% E.A. o CDT mientras cargan tarjetas al 25% E.A. Descubre con cuentas reales por qué esa decisión te hace perder dinero neto cada mes.',
        keyTakeaways: [
          'Una cuenta rentable al 11% E.A. te deja ~10,56% neto tras retención en la fuente del 4% sobre rendimientos.',
          'Una tarjeta de crédito al 25% E.A. cobra intereses compuestos más de dos veces por encima de lo que paga el ahorro.',
          'Salvo tu mini fondo de emergencia inicial, abonar a deuda cara es una rentabilidad garantizada y libre de impuestos.',
        ],
        sections: [
          {
            heading: 'La ilusión de tener ahorros y deudas caras al tiempo',
            paragraphs: [
              'Ver $ 5.000.000 quietos en una cajita rentable da sensación de seguridad. Pero si al mismo tiempo debes $ 5.000.000 en una tarjeta al 25% E.A., estás pagando por mantener esa ilusión.',
              'En 12 meses, esa cuenta al 11% E.A. te generará alrededor de $ 528.000 netos (ya descontada retención del 4%), mientras que tu deuda habría acumulado $ 1.250.000 en intereses.',
            ],
          },
          {
            heading: 'La única excepción inteligente: tu colchón básico',
            paragraphs: [
              'No te quedes en $ 0 de efectivo si no tienes respaldo para una urgencia médica o doméstica. Mantén un fondo base pequeño (por ejemplo 1 mes de gastos esenciales) y destina cualquier excedente adicional a liquidar primero la deuda más cara.',
            ],
          },
          {
            heading: 'Haz la prueba con tus propias tasas',
            paragraphs: [
              'Compara la tasa de tu CDT o cuenta de ahorros contra la tasa de tu crédito en nuestro Simulador Ahorrar vs. Pagar Deuda y revisa la diferencia neta exacta en pesos.',
            ],
          },
        ],
      },
      en: {
        title:
          'Save in a High-Yield Account or Pay Off Credit Cards First?',
        summary:
          'Keeping cash in an 11% yield account or HYSA while carrying a 25% credit card balance quietly drains your net worth. See the exact after-tax math.',
        keyTakeaways: [
          'High-yield interest is subject to tax/withholding, reducing your real take-home return.',
          'Credit card APR compounds against you at double or triple the rate most savings accounts pay.',
          'Once you hold a starter emergency buffer, paying off expensive debt delivers a guaranteed, tax-free return.',
        ],
        sections: [
          {
            heading: 'Why holding high-interest debt cancels out savings interest',
            paragraphs: [
              'Watching $5,000 sit in a savings pocket feels reassuring—yet if you carry $5,000 on a 25% APR card at the same time, you are losing net money every single month.',
              'Paying down a 25% card gives you an immediate, guaranteed 25% risk-free return on every dollar applied to principal.',
            ],
          },
          {
            heading: 'Keep a starter emergency buffer first',
            paragraphs: [
              'Before throwing every spare dollar at debt, protect a small emergency cushion so a flat tire or medical bill does not push you straight back onto your credit card.',
            ],
          },
          {
            heading: 'Test your exact numbers in seconds',
            paragraphs: [
              'Enter your savings yield and debt rate in our Save vs. Pay Debt Simulator to see the exact net difference over 6 to 60 months.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Guardar em conta de alto rendimento ou quitar o cartão de crédito primeiro?',
        summary:
          'Deixar dinheiro rendendo 11% ao ano enquanto carrega dívida no cartão a 25% ou mais faz você perder dinheiro líquido todos os meses. Veja a conta real.',
        keyTakeaways: [
          'O rendimento de CDBs ou contas remuneradas ainda sofre desconto de imposto sobre o lucro.',
          'Juros de cartão ou empréstimo pessoal costumam ser muito maiores do que qualquer renda fixa conservadora.',
          'Garanta uma pequena reserva de emergência e depois use o excedente para abater primeiro a dívida mais cara.',
        ],
        sections: [
          {
            heading: 'A ilusão de ter reserva e dívida cara ao mesmo tempo',
            paragraphs: [
              'Ter dinheiro aplicado traz conforto psicológico, mas se a taxa da sua dívida supera o rendimento líquido do investimento, você perde patrimônio todo mês que adia a quitação.',
            ],
          },
          {
            heading: 'Quando faz sentido manter uma parte em caixa',
            paragraphs: [
              'Preserve primeiro um colchão básico de emergências para não voltar ao rotativo no primeiro imprevisto; todo excedente acima disso rende muito mais abatendo dívidas caras.',
            ],
          },
          {
            heading: 'Compare com suas taxas reais',
            paragraphs: [
              'Simule no Poupar vs. Quitar Dívida exatamente quanto você economiza ou deixa de perder em 6 a 60 meses.',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'regla-200-usd-amazon-colombia',
    slug: 'regla-200-usd-amazon-colombia-sin-impuestos-de-mas',
    category: 'shopping',
    readTimeMinutes: 5,
    publishedDate: '2026-12-11',
    relatedTool: 'amazon-vs-local',
    recommendedBookIds: ['tu-dinero-o-tu-vida', 'la-psicologia-del-dinero'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=960&h=540&q=80',
      alt: 'Persona comparando precios en tienda en línea con tarjeta y libreta antes de comprar',
    },
    translations: {
      es: {
        title:
          'Regla de los $200 USD en Amazon Colombia: cómo comprar en EE. UU. sin pagar impuestos de más',
        summary:
          'Conoce el umbral exacto de envíos urgentes en Colombia: envío gratis desde $35 USD, exención de IVA y arancel hasta $200 USD, y cuándo sí te conviene comprar en tienda local.',
        keyTakeaways: [
          'Compras entre $35 y $200 USD en artículos elegibles cuentan con Envío Gratis a Colombia y 0% IVA / 0% Arancel.',
          'Si el carrito baja de $35 USD, pagas envío internacional; si supera $200 USD FOB, aplican arancel referencial e IVA del 19% sobre CIF.',
          'Siempre compara contra el precio local en COP (incluyendo intereses si aquí ibas a diferir a 12 o 24 cuotas) y evalúa la garantía.',
        ],
        sections: [
          {
            heading: 'La zona dulce entre $35 USD y $200 USD',
            paragraphs: [
              'En Colombia, los envíos urgentes bajo modalidad courier con valor FOB de hasta $200 USD (sin fines comerciales) están exentos de IVA (0%) y Arancel (0%).',
              'Si además el producto cuesta desde $35 USD y es elegible para envío internacional gratis en Amazon USA, solo pagas el precio en dólares multiplicado por la TRM de tu tarjeta — muchas veces ahorrando entre 25% y 45% frente al comercio local.',
            ],
          },
          {
            heading: 'Qué pasa si pasas los $200 USD (el efecto CIF)',
            paragraphs: [
              'Apenas el valor del producto supera los $200 USD, la DIAN liquida arancel según subpartida (tomando 10% referencial sobre valor CIF) e IVA del 19% sobre (CIF + Arancel). Eso eleva el costo alrededor de un 30,9% adicional.',
              'En varios casos de tecnología pesada o electrodomésticos, ese salto tributario más la espera de entrega hace que comprarlo en una tienda colombiana (especialmente en promoción de contado) sea igual o más barato y con garantía directa.',
            ],
          },
          {
            heading: 'Un truco extra: separa pedidos si son artículos independientes',
            paragraphs: [
              'Si vas a comprar dos productos de $120 USD que juntos suman $240 USD en el mismo envío, pasarías el tope de $200 USD. Revisar el carrito por separado y comparar contra las cuotas locales te evita pagar impuestos innecesarios.',
            ],
          },
        ],
      },
      en: {
        title:
          'Colombia’s $200 USD Amazon Rule: How to Buy from the US Without Overpaying Import Taxes',
        summary:
          'Understand Colombia’s courier import tiers: free shipping from $35 USD, 0% VAT and duty up to $200 USD, and when buying locally in Colombia still wins.',
        keyTakeaways: [
          'Eligible items between $35 and $200 USD qualify for Free Shipping to Colombia plus 0% VAT and 0% tariff.',
          'Below $35 USD adds international shipping; above $200 USD FOB triggers reference tariff plus 19% VAT on CIF.',
          'Always compare landed COP cost against the local store total—especially if you would finance locally across 12 or 24 installments.',
        ],
        sections: [
          {
            heading: 'The $35 to $200 USD import sweet spot',
            paragraphs: [
              'Under Colombia’s express courier rules, non-commercial shipments up to $200 USD FOB enjoy full 0% VAT and 0% customs duty exemption.',
              'Pair that with Amazon’s $35+ eligible free shipping and you only pay the USD price converted at your card’s COP exchange rate—often beating local retail prices by 25% to 45%.',
            ],
          },
          {
            heading: 'What changes above $200 USD',
            paragraphs: [
              'Once an item crosses $200 USD, customs charges apply (reference 10% tariff on CIF plus 19% VAT on CIF + tariff), adding roughly 30.9% to the landed cost. At that point, local Colombian warranties and cash discounts can easily win.',
            ],
          },
          {
            heading: 'Compare before hitting checkout',
            paragraphs: [
              'Run the exact USD price, today’s TRM, and your local store cash or installment price in our Amazon USA vs. Colombia Calculator before buying.',
            ],
          },
        ],
      },
      pt: {
        title:
          'Regra dos US$ 200 na Amazon Colômbia: como importar dos EUA sem pagar imposto a mais',
        summary:
          'Entenda as faixas de envio expresso para a Colômbia: frete grátis a partir de US$ 35, isenção de IVA e tarifa até US$ 200 e quando compensa comprar na loja local.',
        keyTakeaways: [
          'Itens elegíveis entre US$ 35 e US$ 200 têm frete grátis para a Colômbia e 0% de IVA / 0% de tarifa.',
          'Abaixo de US$ 35 soma frete internacional; acima de US$ 200 FOB incidem tarifa referencial e IVA de 19% sobre CIF.',
          'Sempre compare o total em COP com o preço local à vista ou parcelado em 12/24x levando em conta a garantia.',
        ],
        sections: [
          {
            heading: 'A faixa ideal entre US$ 35 e US$ 200',
            paragraphs: [
              'Na Colômbia, remessas expressas não comerciais até US$ 200 FOB contam com isenção de IVA e imposto de importação. Com frete grátis acima de US$ 35, o custo final costuma ficar bem abaixo do varejo local.',
            ],
          },
          {
            heading: 'O impacto alfandegário acima de US$ 200',
            paragraphs: [
              'Ultrapassando US$ 200, estimam-se tarifa referencial (10% sobre CIF) e IVA de 19% sobre (CIF + tarifa), somando cerca de 30,9%. Nessa faixa, comprar localmente com garantia imediata muitas vezes vale mais a pena.',
            ],
          },
          {
            heading: 'Compare em segundos antes de finalizar',
            paragraphs: [
              'Use nossa calculadora Amazon EUA vs. Colômbia para testar o preço em dólares, a TRM do dia e as parcelas locais antes de decidir.',
            ],
          },
        ],
      },
    },
  },
]

export function getLocalizedBlogPosts(language: Language): LocalizedBlogPost[] {
  return BLOG_POSTS.map((post) => {
    const localized = post.translations[language]
    return {
      id: post.id,
      slug: post.slug,
      category: post.category,
      readTimeMinutes: post.readTimeMinutes,
      publishedDate: post.publishedDate,
      relatedTool: post.relatedTool,
      recommendedBookIds: post.recommendedBookIds,
      coverImage: post.coverImage,
      title: localized.title,
      summary: localized.summary,
      keyTakeaways: localized.keyTakeaways,
      sections: localized.sections,
    }
  })
}
