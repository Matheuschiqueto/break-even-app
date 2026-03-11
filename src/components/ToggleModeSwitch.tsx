'use client';

import React from 'react';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';
import { Target, TrendingUp } from 'lucide-react';

export default function ToggleModeSwitch() {
  const { mode, setMode } = useDashboardContext();
  const { isDark } = useTheme();

  return (
    <div className={`flex rounded-lg p-1 border w-full md:w-fit mb-6 ${
      isDark ? 'bg-slate-800/80 border-slate-700/50' : 'bg-white border-slate-200 shadow-sm'
    }`}>
      <button
        onClick={() => setMode('classic')}
        className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
          mode === 'classic'
            ? 'bg-blue-500 text-white shadow-md shadow-blue-500/25'
            : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
        }`}
      >
        <TrendingUp className="w-4 h-4" />
        Break-Even (Clássico)
      </button>
      <button
        onClick={() => setMode('target')}
        className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
          mode === 'target'
            ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
            : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
        }`}
      >
        <Target className="w-4 h-4" />
        Preço Alvo (Target)
      </button>
    </div>
  );
}
