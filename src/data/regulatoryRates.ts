export interface ColombianRegulatoryRates {
  /** Tasa de Usura vigente para crédito de consumo y ordinario (% Efectivo Anual) */
  usuraConsumoEA: number
  /** Mes y año de vigencia de la certificación */
  lastUpdated: string
  /** Resolución de referencia publicada por la SFC */
  resolutionRef: string
  /** Entidad emisora oficial */
  sourceName: string
}

/**
 * Valores regulatorios de referencia en Colombia.
 * Actualiza `usuraConsumoEA`, `lastUpdated` y `resolutionRef` cada mes
 * según la certificación oficial de la Superintendencia Financiera de Colombia.
 */
export const COLOMBIA_REGULATORY_RATES: ColombianRegulatoryRates = {
  usuraConsumoEA: 29.27,
  lastUpdated: 'Diciembre 2026',
  resolutionRef: 'Resolución 1908 de 2026',
  sourceName: 'Superintendencia Financiera de Colombia',
}
