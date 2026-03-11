'use client';

import React from 'react';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';

export default function FeesInput() {
  const { custoVariavel, setCustoVariavel, impostoP, setImpostoP, gatewayP, setGatewayP, gatewayFixo, setGatewayFixo } = useDashboardContext();
  const { isDark } = useTheme();

  const cardClass = isDark ? 'bg-slate-800/60 border-slate-700/50 backdrop-blur-sm' : 'bg-white border-slate-200 shadow-sm';
  const inputBase = `w-full py-2.5 rounded-lg tabular-nums focus:outline-none focus:ring-2 transition-colors border`;
  const inputTheme = isDark
    ? 'bg-slate-900/80 border-slate-700 text-slate-100 focus:ring-blue-500/50 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-blue-500 focus:border-blue-500 focus:bg-white';
  const inputPrint = 'print:!bg-slate-50 print:!border-slate-200 print:!text-slate-900';
  const inputClass = `${inputBase} ${inputTheme} ${inputPrint}`;
  const labelClass = `${isDark ? 'text-slate-400' : 'text-slate-700'} print:!text-slate-700`;
  const dividerClass = isDark ? 'border-slate-700/50' : 'border-slate-100';

  return (
    <div className={`p-5 rounded-xl border space-y-4 ${cardClass} print:!bg-white print:!border-slate-200 print:!shadow-none print:!backdrop-blur-none`}>
      <h3 className={`text-sm font-semibold mb-2 uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-900'} print:!text-slate-900`}>
        Custos Variáveis e Taxas
      </h3>
      
      <div>
        <label className={`block text-sm font-medium mb-1 ${labelClass}`}>Custo Variável Direto por Cliente (R$)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-medium text-slate-500">R$</span>
          <input type="number" min="0" step="0.01" value={custoVariavel}
            onChange={(e) => setCustoVariavel(Number(e.target.value))}
            className={`${inputClass} pl-9 pr-4`} />
        </div>
        <p className="text-xs mt-1 text-slate-500">APIs (AI, Email), Serverless, etc, por usuário.</p>
      </div>

      <div className={`grid grid-cols-2 gap-4 pt-2 border-t ${dividerClass} print:!border-slate-100`}>
        <div>
          <label className={`block text-sm font-medium mb-1 ${labelClass}`}>Impostos (%)</label>
          <div className="relative">
            <input type="number" min="0" step="0.01" value={impostoP}
              onChange={(e) => setImpostoP(Number(e.target.value))}
              className={`${inputClass} pr-8 pl-3`} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
          </div>
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${labelClass}`}>Gateway (%)</label>
          <div className="relative">
            <input type="number" min="0" step="0.01" value={gatewayP}
              onChange={(e) => setGatewayP(Number(e.target.value))}
              className={`${inputClass} pr-8 pl-3`} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
          </div>
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${labelClass}`}>Gateway Taxa Fixa (R$)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-medium text-slate-500">R$</span>
          <input type="number" min="0" step="0.01" value={gatewayFixo}
            onChange={(e) => setGatewayFixo(Number(e.target.value))}
            className={`${inputClass} pl-9 pr-4`} />
        </div>
      </div>
    </div>
  );
}
