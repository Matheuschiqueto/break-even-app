/**
 * Break-Even Simulator Core Engine
 * 
 * Centraliza as regras de negócio e fórmulas matemáticas do simulador.
 */

export interface FixedCostItem {
  id: string;
  name: string;
  value: number;
  type: 'monthly' | 'annual';
}

export interface BreakEvenClassicParams {
  ticketMedio: number;
  custoFixoTotalMensal: number;
  custoVariavelPorUsuario: number;
  impostoPercentual: number;
  gatewayPercentual: number;
  gatewayFixo: number;
}

export interface BreakEvenTargetParams {
  metaUsuarios: number;
  custoFixoTotalMensal: number;
  custoVariavelPorUsuario: number;
  impostoPercentual: number;
  gatewayPercentual: number;
  gatewayFixo: number;
}

/**
 * Calcula o custo fixo mensal total a partir de uma lista de custos.
 * Custos anuais são divididos por 12.
 */
export const calcularCustoFixoMensalTotal = (custos: FixedCostItem[]): number => {
  return custos.reduce((acc, cost) => {
    const valorMensal = cost.type === 'annual' ? cost.value / 12 : cost.value;
    return acc + valorMensal;
  }, 0);
};

/**
 * Calcula a Taxa de Retenção (TR) que é o desconto percentual do Gateway + Impostos.
 * Ex: 6% de imposto + 3.99% gateway = 0.0999 (9.99%) -> Retorna 0.0999
 */
export const calcularTaxaRetencao = (impostoP: number, gatewayP: number): number => {
  return (impostoP + gatewayP) / 100;
};

/**
 * MODO CLÁSSICO
 * Calcula a Receita Líquida Unitária (Margem de Contribuição).
 * O quanto "sobra" de cada venda após descontos.
 */
export const calcularReceitaLiquidaUnitaria = (params: Omit<BreakEvenClassicParams, 'custoFixoTotalMensal'>): number => {
  const { ticketMedio, custoVariavelPorUsuario, impostoPercentual, gatewayPercentual, gatewayFixo } = params;
  
  const tr = calcularTaxaRetencao(impostoPercentual, gatewayPercentual);
  
  // Fórmula: Ticket - (Ticket * TR) - GatewayFixo - CustoVariável
  const margem = ticketMedio - (ticketMedio * tr) - gatewayFixo - custoVariavelPorUsuario;
  
  return isNaN(margem) ? 0 : margem;
};

/**
 * MODO CLÁSSICO
 * Calcula o número de clientes pagantes necessários para atingir o Break-Even.
 */
export const calcularUsuariosBreakEven = (params: BreakEvenClassicParams): number => {
  // Guard clause contra dados nulos/NaN não sanitizados
  if (Object.values(params).some(val => isNaN(val) || val < 0)) return Infinity;

  const margemUnitaria = calcularReceitaLiquidaUnitaria(params);
  
  // Trava de segurança: Se a margem for zero ou negativa, o negócio é matematicamente inviável.
  if (margemUnitaria <= 0) {
    return Infinity;
  }
  
  const result = Math.ceil(params.custoFixoTotalMensal / margemUnitaria);
  return isNaN(result) || !isFinite(result) ? Infinity : result;
};

/**
 * MODO TARGET (CALCULADORA DE PREÇO ALVO)
 * Calcula qual deve ser o Ticket Médio mínimo para empatar os custos
 * considerando uma meta fixa de clientes iniciais.
 */
export const calcularTicketMedioAlvo = (params: BreakEvenTargetParams): number => {
  if (Object.values(params).some(val => isNaN(val) || val < 0)) return Infinity;

  const { metaUsuarios, custoFixoTotalMensal, custoVariavelPorUsuario, impostoPercentual, gatewayPercentual, gatewayFixo } = params;
  
  if (metaUsuarios <= 0) return Infinity;

  const tr = calcularTaxaRetencao(impostoPercentual, gatewayPercentual);
  
  // Trava de segurança para TR >= 100% (impossível matematicamente faturar se impostos engolem tudo)
  if (tr >= 1) return Infinity;
  
  // ( (CustoFixo / MetaUsers) + GatewayFixo + CMV ) / (1 - TR)
  const ticketAlvo = ((custoFixoTotalMensal / metaUsuarios) + gatewayFixo + custoVariavelPorUsuario) / (1 - tr);
  
  return isNaN(ticketAlvo) || !isFinite(ticketAlvo) ? Infinity : Number(ticketAlvo.toFixed(2));
};
