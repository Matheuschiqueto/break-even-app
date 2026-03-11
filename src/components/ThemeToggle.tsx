'use client';

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-lg transition-colors cursor-pointer ${
        isDark
          ? 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
          : 'bg-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-300'
      }`}
      title={isDark ? 'Modo Claro' : 'Modo Escuro'}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}
