'use client';

import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceDot
} from 'recharts';
import { useDashboardContext } from '../context/DashboardContext';
import { useTheme } from '../context/ThemeContext';
import { generateBreakEvenData } from '../utils/chartData';

export default function BreakEvenChart() {
  const { results, ticketMedio, custoFixoTotalMensal, custoVariavel, impostoP, gatewayP, gatewayFixo, metaUsuarios, mode } = useDashboardContext();
  const { isDark } = useTheme();

  const data = useMemo(() => {
    const ticket = mode === 'classic' ? ticketMedio : results.primaryResult;
    const beUsers = mode === 'classic' ? results.primaryResult : metaUsuarios;
    return generateBreakEvenData({
      ticketMedio: ticket, custoFixoTotalMensal,
      custoVariavelPorUsuario: custoVariavel,
      impostoPercentual: impostoP, gatewayPercentual: gatewayP, gatewayFixo
    }, beUsers, metaUsuarios);
  }, [mode, ticketMedio, results.primaryResult, custoFixoTotalMensal, custoVariavel, impostoP, gatewayP, gatewayFixo, metaUsuarios]);

  const validBreakEven = results.primaryResult !== Infinity && results.primaryResult >= 0;
  const breakEvenUsers = mode === 'classic' ? results.primaryResult : metaUsuarios;
  const breakEvenRevenue = results.breakEvenRevenue;

  const gridColor = isDark ? '#334155' : '#E2E8F0';
  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const axisLineColor = isDark ? '#475569' : '#CBD5E1';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#1E293B';
  const tooltipLabel = isDark ? '#94A3B8' : '#64748B';
  const cardClass = isDark ? 'bg-slate-800/60 border-slate-700/50 backdrop-blur-sm' : 'bg-white border-slate-200 shadow-sm';
  const titleClass = isDark ? 'text-slate-300' : 'text-slate-900';

  return (
    <div className={`p-5 rounded-xl border w-full h-80 ${cardClass} print:!bg-white print:!border-slate-200 print:!shadow-none print:!backdrop-blur-none`}>
      <h3 className={`text-sm font-semibold mb-4 uppercase tracking-wider ${titleClass} print:!text-slate-900`}>
        Projeção de Ponto de Equilíbrio
      </h3>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }} className="text-sm">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis dataKey="usuarios" tick={{fill: axisColor, fontSize: 12}} axisLine={{stroke: axisLineColor}} tickLine={false} dy={10} />
            <YAxis tick={{fill: axisColor, fontSize: 12}}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              tickFormatter={(val: any) => `R$ ${val >= 1000 ? (val/1000).toFixed(1)+'k' : val}`}
              axisLine={false} tickLine={false} dx={-10} />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [`R$ ${Number(value).toFixed(2)}`, '']}
              labelFormatter={(label) => `${label} usuários`}
              contentStyle={{ borderRadius: '8px', border: `1px solid ${tooltipBorder}`, backgroundColor: tooltipBg, color: tooltipText, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: tooltipText }} labelStyle={{ color: tooltipLabel, fontWeight: 600 }} />
            <Legend wrapperStyle={{paddingTop: '20px', color: axisColor}} iconType="circle" />
            <Line type="monotone" name="Custo Total" dataKey="custoTotal" stroke="#F97316" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#F97316' }} />
            <Line type="monotone" name="Faturamento Bruto" dataKey="receita" stroke="#3B82F6" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#3B82F6' }} />
            {validBreakEven && (
              <ReferenceDot x={breakEvenUsers} y={breakEvenRevenue} r={6} fill="#10B981" stroke={isDark ? '#0F172A' : '#FFFFFF'} strokeWidth={2} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
