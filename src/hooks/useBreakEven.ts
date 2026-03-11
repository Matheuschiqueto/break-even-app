import { useState, useMemo } from 'react';
import { 
  FixedCostItem, 
  calcularCustoFixoMensalTotal, 
  calcularUsuariosBreakEven, 
  calcularTicketMedioAlvo, 
  calcularReceitaLiquidaUnitaria 
} from '../utils/breakeven';

export type PricingMode = 'classic' | 'target';

export const useBreakEven = () => {
  // Mode State
  const [mode, setMode] = useState<PricingMode>('classic');

  // Revenue & Target State
  const [ticketMedio, setTicketMedio] = useState<number>(49.90);
  const [metaUsuarios, setMetaUsuarios] = useState<number>(100);
  
  // Costs & Fees State
  const [custoVariavel, setCustoVariavel] = useState<number>(5.00);
  const [impostoP, setImpostoP] = useState<number>(6.00); // 6%
  const [gatewayP, setGatewayP] = useState<number>(3.99); // 3.99%
  const [gatewayFixo, setGatewayFixo] = useState<number>(0.39); // R$ 0.39
  
  // Fixed Costs List State
  const [fixedCosts, setFixedCosts] = useState<FixedCostItem[]>([
    { id: '1', name: 'Software/SaaS', value: 150, type: 'monthly' },
    { id: '2', name: 'Hospedagem', value: 50, type: 'monthly' },
    { id: '3', name: 'Domínio', value: 60, type: 'annual' }
  ]);

  // Actions
  const addFixedCost = (cost: Omit<FixedCostItem, 'id'>) => {
    setFixedCosts(prev => [...prev, { ...cost, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const removeFixedCost = (id: string) => {
    setFixedCosts(prev => prev.filter(c => c.id !== id));
  };

  // Derived Calculations
  const custoFixoTotalMensal = useMemo(() => calcularCustoFixoMensalTotal(fixedCosts), [fixedCosts]);

  // Results
  const results = useMemo(() => {
    // Mode: Classic
    if (mode === 'classic') {
      const params = {
        ticketMedio,
        custoFixoTotalMensal,
        custoVariavelPorUsuario: custoVariavel,
        impostoPercentual: impostoP,
        gatewayPercentual: gatewayP,
        gatewayFixo
      };
      
      const breakEvenUsers = calcularUsuariosBreakEven(params);
      const margemUnitaria = calcularReceitaLiquidaUnitaria(params);
      const breakEvenRevenue = breakEvenUsers === Infinity ? 0 : breakEvenUsers * ticketMedio;

      return {
        mode: 'classic',
        primaryResult: breakEvenUsers,
        margemUnitaria,
        breakEvenRevenue
      };
    } 
    // Mode: Target
    else {
      const params = {
        metaUsuarios,
        custoFixoTotalMensal,
        custoVariavelPorUsuario: custoVariavel,
        impostoPercentual: impostoP,
        gatewayPercentual: gatewayP,
        gatewayFixo
      };

      const ticketAlvo = calcularTicketMedioAlvo(params);
      
      // Quando definimos o ticket médio como sendo o alvo, a margem unitária pode ser calculada com base nele.
      const margemUnitaria = calcularReceitaLiquidaUnitaria({
        ticketMedio: ticketAlvo,
        custoVariavelPorUsuario: custoVariavel,
        impostoPercentual: impostoP,
        gatewayPercentual: gatewayP,
        gatewayFixo
      });
      
      const breakEvenRevenue = metaUsuarios * ticketAlvo;

      return {
        mode: 'target',
        primaryResult: ticketAlvo,
        margemUnitaria,
        breakEvenRevenue
      };
    }
  }, [mode, ticketMedio, metaUsuarios, custoFixoTotalMensal, custoVariavel, impostoP, gatewayP, gatewayFixo]);

  return {
    // State
    mode, setMode,
    ticketMedio, setTicketMedio,
    metaUsuarios, setMetaUsuarios,
    custoVariavel, setCustoVariavel,
    impostoP, setImpostoP,
    gatewayP, setGatewayP,
    gatewayFixo, setGatewayFixo,
    fixedCosts, 
    
    // Actions
    addFixedCost,
    removeFixedCost,
    
    // Derived
    custoFixoTotalMensal,
    results
  };
};
