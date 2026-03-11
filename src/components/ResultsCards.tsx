'use client';

import React from 'react';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';

export default function ResultsCards() {
  const { results, mode } = useDashboardContext();
  const { isDark } = useTheme();

  const isImpossible = 
    !isFinite(results.primaryResult) || 
    isNaN(results.primaryResult) || 
    (mode === 'classic' && results.primaryResult <= 0);

  const heroClass = isImpossible
    ? isDark ? 'bg-red-950/30 border-red-500/30' : 'bg-red-50 border-red-200'
    : isDark ? 'bg-gradient-to-br from-blue-500/10 via-slate-800 to-slate-800 border-blue-500/20 shadow-lg shadow-blue-500/5' : 'bg-gradient-to-br from-blue-50 to-white border-blue-200 shadow-lg shadow-blue-500/10';

  const subCardClass = isDark
    ? 'bg-slate-800/60 border-slate-700/50'
    : 'bg-white border-slate-200 shadow-sm';

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Card */}
      <div className={`p-6 md:p-8 rounded-2xl border transition-colors ${heroClass} print:!shadow-none print:!border-slate-200 print:!bg-white print:!bg-none`}>
        <h2 className={`text-lg font-semibold mb-2 ${isImpossible ? 'text-red-400' : isDark ? 'text-blue-400' : 'text-blue-600'} print:!text-slate-800`}>
          {mode === 'classic' ? 'Break-Even Goal' : 'Mensalidade Alvo (Ticket Médio Mínimo)'}
        </h2>
        
        <div className="flex items-end gap-3 flex-wrap">
          {isImpossible ? (
            <div className="text-xl md:text-2xl font-bold text-red-400 print:!text-red-700">
              Matematicamente Inviável (Margem Negativa ou Zero)
            </div>
          ) : (
            <>
              <div className={`text-4xl md:text-6xl font-extrabold tabular-nums ${isDark ? 'text-slate-50' : 'text-slate-900'} print:!text-slate-900`}>
                {mode === 'classic' ? results.primaryResult : `R$ ${results.primaryResult.toFixed(2)}`}
              </div>
              <div className={`text-lg mb-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'} print:!text-slate-600`}>
                {mode === 'classic' ? 'usuários pagantes' : '/ mês por usuário'}
              </div>
            </>
          )}
        </div>
        
        {!isImpossible && mode === 'classic' && (
          <p className={`mt-4 text-sm ${isDark ? 'text-slate-500' : 'text-slate-600'} print:!text-slate-600`}>
            Você precisa de <span className="text-blue-500 font-semibold">{results.primaryResult}</span> assinantes para cobrir todos os seus custos.
          </p>
        )}
        {!isImpossible && mode === 'target' && (
          <p className={`mt-4 text-sm ${isDark ? 'text-slate-500' : 'text-slate-600'} print:!text-slate-600`}>
            Para empatar os custos com essa meta, cada cliente deve pagar no mínimo <span className="text-orange-500 font-semibold">R$ {results.primaryResult.toFixed(2)}</span>.
          </p>
        )}
      </div>

      {/* Sub Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-6 rounded-xl border ${subCardClass} print:!shadow-none print:!p-4 print:!bg-white print:!border-slate-200`}>
          <h3 className={`text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'} print:!text-slate-800`}>Margem de Contribuição</h3>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold tabular-nums border-b-2 print:!border-b-4 ${
              isImpossible || results.margemUnitaria <= 0 
                ? 'border-red-500 text-red-400 print:!text-red-600' 
                : `border-emerald-500 ${isDark ? 'text-emerald-400' : 'text-slate-900'} print:!text-slate-900`
            }`}>
              R$ {results.margemUnitaria.toFixed(2)}
            </span>
            <span className={`text-sm font-medium ${isDark ? 'text-slate-500' : 'text-slate-500'} print:!text-slate-700`}>/ usuário</span>
          </div>
          <p className={`text-xs mt-2 print:!hidden ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>Valor que &quot;sobra&quot; de cada venda pagando apenas custos diretos e taxas.</p>
        </div>

        <div className={`p-6 rounded-xl border ${subCardClass} print:!shadow-none print:!p-4 print:!bg-white print:!border-slate-200`}>
          <h3 className={`text-sm font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'} print:!text-slate-800`}>Faturamento de Empate</h3>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold tabular-nums border-b-2 ${
              isImpossible 
                ? 'border-red-500 text-red-400 print:!text-red-600' 
                : `border-blue-500 ${isDark ? 'text-slate-100' : 'text-slate-900'} print:!text-slate-900`
            }`}>
              {isImpossible ? 'R$ 0,00' : `R$ ${results.breakEvenRevenue.toFixed(2)}`}
            </span>
            <span className={`text-sm font-medium ${isDark ? 'text-slate-500' : 'text-slate-500'} print:!text-slate-700`}>/ mês</span>
          </div>
          <p className={`text-xs mt-2 print:!hidden ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>Volume bruto transacionado necessário para lucro de R$ 0,00 na operação.</p>
        </div>
      </div>
    </div>
  );
}
