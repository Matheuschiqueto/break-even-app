'use client';

import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';
import { generateEconomicsData } from '../utils/chartData';

export default function UnitEconomicsChart() {
  const { results, ticketMedio, custoVariavel, impostoP, gatewayP, gatewayFixo, mode } = useDashboardContext();
  const { isDark } = useTheme();

  const data = useMemo(() => {
    const ticket = mode === 'classic' ? ticketMedio : results.primaryResult;
    return generateEconomicsData({
      ticketMedio: ticket, custoVariavelPorUsuario: custoVariavel,
      impostoPercentual: impostoP, gatewayPercentual: gatewayP, gatewayFixo
    }, results.margemUnitaria);
  }, [mode, ticketMedio, results.primaryResult, custoVariavel, impostoP, gatewayP, gatewayFixo, results.margemUnitaria]);

  const cardClass = isDark ? 'bg-slate-800/60 border-slate-700/50 backdrop-blur-sm' : 'bg-white border-slate-200 shadow-sm';
  const titleClass = isDark ? 'text-slate-300' : 'text-slate-900';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#1E293B';
  const legendColor = isDark ? '#94A3B8' : '#64748B';

  return (
    <div className={`p-5 rounded-xl border w-full h-80 flex flex-col ${cardClass} print:!bg-white print:!border-slate-200 print:!shadow-none print:!backdrop-blur-none`}>
      <h3 className={`text-sm font-semibold mb-2 uppercase tracking-wider text-center ${titleClass} print:!text-slate-900`}>
        Composição do Ticket
      </h3>
      
      {data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-slate-500 text-sm">Sem dados para processar.</p>
        </div>
      ) : (
        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [`R$ ${Number(value).toFixed(2)}`, '']}
                contentStyle={{ borderRadius: '8px', border: `1px solid ${tooltipBorder}`, backgroundColor: tooltipBg, color: tooltipText, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: tooltipText }} />
              <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle"
                wrapperStyle={{fontSize: '12px', color: legendColor}} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
