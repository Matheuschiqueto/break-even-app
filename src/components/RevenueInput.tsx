'use client';

import React from 'react';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';

export default function RevenueInput() {
  const { mode, ticketMedio, setTicketMedio, metaUsuarios, setMetaUsuarios } = useDashboardContext();
  const { isDark } = useTheme();

  const cardClass = isDark
    ? 'bg-slate-800/60 border-slate-700/50 backdrop-blur-sm'
    : 'bg-white border-slate-200 shadow-sm';
  const inputClass = isDark
    ? 'bg-slate-900/80 border-slate-700 text-slate-100 focus:ring-blue-500/50 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-blue-500 focus:border-blue-500 focus:bg-white';
  const labelClass = isDark ? 'text-slate-400' : 'text-slate-700';

  return (
    <div className={`p-5 rounded-xl border ${cardClass} print:!bg-white print:!border-slate-200 print:!shadow-none print:!backdrop-blur-none`}>
      <h3 className={`text-sm font-semibold mb-4 uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-900'} print:!text-slate-900`}>
        {mode === 'classic' ? 'Receita / Venda' : 'Meta Mínima'}
      </h3>
      
      {mode === 'classic' ? (
        <div>
          <label className={`block text-sm font-medium mb-1 ${labelClass} print:!text-slate-700`}>Ticket Médio (R$)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-medium text-slate-500 print:!text-slate-500">R$</span>
            <input type="number" min="0" step="0.01" value={ticketMedio}
              onChange={(e) => setTicketMedio(Number(e.target.value))}
              className={`w-full pl-9 pr-4 py-2.5 rounded-lg tabular-nums focus:outline-none focus:ring-2 transition-colors ${inputClass} print:!bg-slate-50 print:!border-slate-200 print:!text-slate-900`}
            />
          </div>
          <p className="text-xs mt-2 text-slate-500 print:!text-slate-500">Valor médio mensal cobrado do cliente.</p>
        </div>
      ) : (
        <div>
          <label className={`block text-sm font-medium mb-1 ${labelClass} print:!text-slate-700`}>Meta de Clientes</label>
          <input type="number" min="1" step="1" value={metaUsuarios}
            onChange={(e) => setMetaUsuarios(Number(e.target.value))}
            className={`w-full px-4 py-2.5 rounded-lg tabular-nums focus:outline-none focus:ring-2 transition-colors ${inputClass} print:!bg-slate-50 print:!border-slate-200 print:!text-slate-900`}
          />
          <p className="text-xs mt-2 text-slate-500 print:!text-slate-500">Quantos assinantes iniciais fáceis você pode alcançar para pagar as contas.</p>
        </div>
      )}
    </div>
  );
}
