'use client';

import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Printer } from 'lucide-react';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { DashboardProvider } from '@/context/DashboardContext';
import ThemeToggle from '@/components/ThemeToggle';
import ToggleModeSwitch from '@/components/ToggleModeSwitch';
import RevenueInput from '@/components/RevenueInput';
import FeesInput from '@/components/FeesInput';
import FixedCostsList from '@/components/FixedCostsList';
import ResultsCards from '@/components/ResultsCards';
import BreakEvenChart from '@/components/BreakEvenChart';
import UnitEconomicsChart from '@/components/UnitEconomicsChart';

function DashboardContent() {
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });
  const { isDark } = useTheme();

  const handlePrint = () => {
    if (reactToPrintFn) reactToPrintFn();
  };

  return (
    <main className={`min-h-screen font-sans p-4 md:p-8 transition-colors duration-300 print:p-0 print:bg-white print:text-slate-900 ${
      isDark ? 'bg-slate-950 text-slate-50' : 'bg-slate-100 text-slate-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="mb-8 pl-1 flex flex-col md:flex-row md:items-start justify-between gap-4 print:hidden">
          <div>
            <h1 className={`text-2xl md:text-3xl font-bold tracking-tight ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
              Break-Even Simulator
            </h1>
            <p className={`mt-1 ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>Calcule sua meta para empatar custos no seu Micro-SaaS.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-md shadow-orange-500/20 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Exportar PDF
            </button>
          </div>
        </header>
        
        <div className="print:hidden">
          <ToggleModeSwitch />
        </div>
        
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:grid-cols-1 print:block print:w-full print:p-8 print:m-0">
          {/* Header visível apenas no PDF */}
          <div className="hidden print:block print:col-span-1 print:mb-8 border-b border-slate-200 pb-4">
            <h1 className="text-2xl font-bold text-slate-900">Relatório Financeiro: Break-Even</h1>
            <p className="text-slate-500 text-sm mt-1">Gerado via Simulador Break-Even Micro-SaaS</p>
          </div>

          {/* Esquerda: Inputs */}
          <div className="lg:col-span-1 space-y-6 print:hidden">
            <RevenueInput />
            <FeesInput />
            <FixedCostsList />
          </div>
          
          {/* Direita: Outputs */}
          <div className="lg:col-span-2 space-y-6 print:col-span-1 print:w-full">
            <ResultsCards />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4 print:break-inside-avoid">
              <BreakEvenChart />
              <UnitEconomicsChart />
            </div>

            {/* Tabela Resumo dos Inputs (Apenas no Print) */}
            <div className="hidden print:block mt-8 pt-8 border-t border-slate-200 break-inside-avoid">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Resumo dos Parâmetros Utilizados</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="pointer-events-none">
                  <RevenueInput />
                </div>
                <div className="pointer-events-none">
                  <FeesInput />
                </div>
              </div>
              <div className="mt-6 pointer-events-none">
                <FixedCostsList />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <DashboardProvider>
        <DashboardContent />
      </DashboardProvider>
    </ThemeProvider>
  );
}
