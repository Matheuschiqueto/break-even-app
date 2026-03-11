'use client';

import React, { useState } from 'react';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';
import { Trash2, Plus } from 'lucide-react';

export default function FixedCostsList() {
  const { fixedCosts, addFixedCost, removeFixedCost, custoFixoTotalMensal } = useDashboardContext();
  const { isDark } = useTheme();
  const [newName, setNewName] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newType, setNewType] = useState<'monthly' | 'annual'>('monthly');

  const handleAdd = () => {
    const safeName = newName.trim().substring(0, 60);
    if (safeName === '' || !newValue || Number(newValue) <= 0) return;
    addFixedCost({ name: safeName, value: Math.max(0, Number(newValue)), type: newType });
    setNewName('');
    setNewValue('');
  };

  const cardClass = isDark ? 'bg-slate-800/60 border-slate-700/50 backdrop-blur-sm' : 'bg-white border-slate-200 shadow-sm';
  const itemClass = isDark ? 'bg-slate-900/50 border-slate-700/30 hover:border-slate-600/50' : 'bg-slate-50 border-slate-100 hover:border-slate-200';
  const inputClass = isDark
    ? 'bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-600 focus:ring-blue-500/50 focus:border-blue-500'
    : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-blue-500 focus:border-blue-500';
  const addAreaClass = isDark ? 'bg-slate-900/30 border-slate-700/50' : 'bg-slate-50/80 border-slate-100';

  return (
    <div className={`p-5 rounded-xl border ${cardClass} print:!bg-white print:!border-slate-200 print:!shadow-none print:!backdrop-blur-none print:!p-3`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-900'} print:!text-slate-900`}>
          Custos Fixos (OPEX)
        </h3>
        <div className={`text-xs font-bold px-2.5 py-1 rounded-md tabular-nums ${
          isDark ? 'bg-slate-700/50 text-blue-400' : 'bg-slate-100 text-slate-700'
        } print:!bg-transparent print:!text-slate-900 print:!text-sm`}>
          Total: R$ {custoFixoTotalMensal.toFixed(2)}/mês
        </div>
      </div>
      
      <div className="space-y-2 mb-4 max-h-[250px] overflow-y-auto pr-1">
        {fixedCosts.length === 0 ? (
          <p className="text-sm text-slate-500 italic text-center py-4">Nenhum custo fixo adicionado.</p>
        ) : (
          fixedCosts.map((cost) => (
            <div key={cost.id} className={`flex items-center justify-between text-sm py-2.5 px-3 rounded-lg border transition-colors ${itemClass} print:!bg-slate-50 print:!border-slate-100`}>
              <div className={`flex-1 truncate pr-2 font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'} print:!text-slate-800 print:!whitespace-normal`}>
                {cost.name}
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-semibold tabular-nums ${isDark ? 'text-slate-100' : 'text-slate-900'} print:!text-slate-900`}>
                  R$ {cost.value.toFixed(2)} <span className="text-slate-500 text-xs font-normal">/{cost.type === 'monthly' ? 'mês' : 'ano'}</span>
                </span>
                <button onClick={() => removeFixedCost(cost.id)}
                  className={`transition-colors cursor-pointer print:!hidden ${isDark ? 'text-slate-600 hover:text-red-400' : 'text-slate-400 hover:text-red-600'}`}
                  title="Remover custo">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className={`pt-4 border-t -mx-5 -mb-5 p-5 rounded-b-xl print:!hidden ${addAreaClass}`}>
        <h4 className={`text-xs font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>Adicionar Novo Custo</h4>
        <div className="flex flex-col gap-3">
          <input type="text" placeholder="Nome (Ex: Servidor AWS)" value={newName} maxLength={60}
            onChange={(e) => setNewName(e.target.value)}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 ${inputClass}`} />
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">R$</span>
              <input type="number" min="0" step="0.01" placeholder="Valor" value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className={`w-full pl-8 pr-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 ${inputClass}`} />
            </div>
            <select value={newType} onChange={(e) => setNewType(e.target.value as 'monthly' | 'annual')}
              className={`w-24 px-2 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 cursor-pointer ${inputClass}`}>
              <option value="monthly">/ mês</option>
              <option value="annual">/ ano</option>
            </select>
            <button onClick={handleAdd} disabled={!newName || !newValue}
              className="px-3 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-md transition-colors cursor-pointer">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
