import { 
  BreakEvenClassicParams,
  calcularTaxaRetencao
} from './breakeven';

export interface ChartPoint {
  usuarios: number;
  receita: number;
  custoTotal: number;
}

export interface EconomicsSlice {
  name: string;
  value: number;
  color: string;
}

/**
 * Gera pontos do gráfico de linha, mapeando de 0 até (meta * 1.5) usuários.
 */
export const generateBreakEvenData = (
  params: BreakEvenClassicParams, 
  breakEvenUsers: number, 
  metaOriginal?: number
): ChartPoint[] => {
  const { ticketMedio, custoFixoTotalMensal, custoVariavelPorUsuario, impostoPercentual, gatewayPercentual, gatewayFixo } = params;
  const tr = calcularTaxaRetencao(impostoPercentual, gatewayPercentual);

  // Se o breakEven for Infinity (não é possível lucrar), a linha termina na "metaOriginal" ou empírica 100.
  let limit = breakEvenUsers === Infinity ? (metaOriginal || 100) : breakEvenUsers;
  // Plota + 50% de segurança visual
  limit = Math.max(10, Math.ceil(limit * 1.5));
  
  // Plota no máximo ~50 pontos para não pesar no browser
  const maxPoints = 50;
  const step = Math.max(1, Math.ceil(limit / maxPoints));

  const data: ChartPoint[] = [];

  for (let u = 0; u <= limit + step; u += step) {
    const revenue = u * ticketMedio;
    // Custo Total = Custo Fixo + (Custo Variavel Unitário * Usuários) + (Taxa Fixo Gateway * Usuários) + (Revenue * TR Impostos/Gtw)
    const cost = custoFixoTotalMensal + (custoVariavelPorUsuario * u) + (gatewayFixo * u) + (revenue * tr);

    data.push({
      usuarios: u,
      receita: Number(revenue.toFixed(2)),
      custoTotal: Number(cost.toFixed(2))
    });
  }

  return data;
};

/**
 * Mapeia os dados do Ticket Médio destrinchando para onde ele vai (Gráfico de Composição Pie)
 */
export const generateEconomicsData = (
  params: Omit<BreakEvenClassicParams, 'custoFixoTotalMensal'>,
  margem: number
): EconomicsSlice[] => {
  const { ticketMedio, custoVariavelPorUsuario, impostoPercentual, gatewayPercentual, gatewayFixo } = params;
  
  // Se o valor do ticket é 0 ou inviável
  if (ticketMedio <= 0) return [];

  const tr = calcularTaxaRetencao(impostoPercentual, gatewayPercentual);
  const taxasEPercentuais = ticketMedio * tr;
  const totalGatewayEImpostos = taxasEPercentuais + gatewayFixo;

  const data: EconomicsSlice[] = [
    {
      name: 'Margem Bruta (O que sobra)',
      value: Number(margem.toFixed(2)),
      color: '#10b981' // emerald-500
    },
    {
      name: 'Custo Variável Direto',
      value: Number(custoVariavelPorUsuario.toFixed(2)),
      color: '#f59e0b' // amber-500
    },
    {
      name: 'Impostos e Gateway',
      value: Number(totalGatewayEImpostos.toFixed(2)),
      color: '#ef4444' // red-500
    }
  ];

  // Filtra fatias com valor vazio/negativo (edge cases de MVP)
  return data.map(d => ({...d, value: Math.max(0, d.value)})).filter(d => d.value > 0);
};
