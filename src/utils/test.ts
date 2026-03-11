import { 
  calcularReceitaLiquidaUnitaria, 
  calcularUsuariosBreakEven, 
  calcularTicketMedioAlvo 
} from './breakeven';

const classicParams = {
  ticketMedio: 50,
  custoFixoTotalMensal: 1000,
  custoVariavelPorUsuario: 5,
  impostoPercentual: 6,
  gatewayPercentual: 4,
  gatewayFixo: 0.5,
};

console.log("=== MODO CLÁSSICO ===");
const margem = calcularReceitaLiquidaUnitaria(classicParams);
console.log(`Receita Líquida Unitária (Margem): R$ ${margem.toFixed(2)}`);
// TR = 10% -> 50 * 0.1 = 5.
// Margem = 50 - 5 - 0.5 - 5 = 39.5
// BE = 1000 / 39.5 = 25.3 -> 26 usuários

const breakeven = calcularUsuariosBreakEven(classicParams);
console.log(`Usuários necessarios para Break-Even: ${breakeven}`);

const targetParams = {
  metaUsuarios: 50, // Quer empatar com 50 usuários
  custoFixoTotalMensal: 1000, // Custo médio de $20 por usuário
  custoVariavelPorUsuario: 5,
  impostoPercentual: 6,
  gatewayPercentual: 4, // TR = 10%
  gatewayFixo: 0.5, // Total custos marginais base = 20(fixo/usr) + 5(var) + 0.5(gfx) = 25.5
  // Para empatar, 0.9 * Ticket = 25.5 -> Ticket = 25.5 / 0.9 = 28.33
};

console.log("\n=== MODO TARGET ===");
const ticketAlvo = calcularTicketMedioAlvo(targetParams);
console.log(`Meta de Usuários: ${targetParams.metaUsuarios}`);
console.log(`Ticket Médio Necessário (Alvo): R$ ${ticketAlvo}`);
