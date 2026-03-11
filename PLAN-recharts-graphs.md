# PLAN: Simulador de Break-Even (Gráficos - Fase 4)

## 🎯 Goal
Implementar a visualização de dados (Fase 4 do `PRD.md`) do Simulador de Break-Even, convertendo os cálculos puros já existentes no `DashboardContext` em gráficos dinâmicos usando Recharts.

## 🏗️ Project Info
- **Project Type:** WEB (React/Next.js)
- **Tech Stack:** Next.js, React, Recharts, Tailwind CSS
- **Target OS:** Linux

## 📋 Tasks

### Fase 4: Visualização Gráfica e Composição

- [ ] Task 1: Instalar a biblioteca `recharts` → Verify: Verificar se `recharts` está no `package.json` em dependencies. Agent: `app-builder`.
- [ ] Task 2: Criar arquivo utility `src/utils/chartData.ts` para gerar as matrizes de dados do gráfico de linha (plotando de 0 a 2x o volume de Break-Even em pontos no eixo X). Usar lógicas do `breakeven.ts` → Verify: Log do output mostrando array de objetos `{ users: 10, cost: 500, revenue: 1000 }`. Agent: `backend-specialist`.
- [ ] Task 3: Criar componente visual `src/components/BreakEvenChart.tsx` integrando o `recharts` (LineChart) alimentado pelo `useDashboardContext` e a func da Task 2. Deve mostrar as linhas de "Custo Total" e "Faturamento", destacando o ponto de intersecção → Verify: Gráfico renderiza responsivo e as linhas se cruzam visualmente no Break-Even. Agent: `frontend-specialist`.
- [ ] Task 4: Criar componente visual `src/components/UnitEconomicsChart.tsx` integrando `recharts` (PieChart/Donut) alimentado pelo `useDashboardContext`. Exibe a composição de um ingresso/ticket médio fatiado em: Impostos, Gateway, Custo Variável e Margem de Lucro → Verify: Gráfico renderiza em modo donut contendo todas as partições do Ticket Médio. Agent: `frontend-specialist`.
- [ ] Task 5: Atualizar `src/app/page.tsx` para substituir a "área reservada" atual (`<div>` vazia/placeholder) pela colagem interativa de `BreakEvenChart` e `UnitEconomicsChart` → Verify: Salvar e visualizar os dois gráficos funcionando ao vivo e reagindo ao Toggle entre Modo Alvo/Clássico. Agent: `frontend-specialist`.

## ✅ Done When
- [ ] Recharts instalado.
- [ ] Gráfico de Linha mostra claramente as curvas financeiras do negócio onde os Custos ultrapassam (ou perdem para) o Faturamento.
- [ ] Gráfico de Composição ilustra graficamente as fatias de "para onde vai o meu dinheiro" sobrecada venda.
- [ ] Tudo se adapta elegantemente à web mobile responsiva (como Recharts's `<ResponsiveContainer>`).

---
## ✅ PHASE X COMPLETE
*Fase 3 e 4 Concluídas - Integração Recharts Completa*
- Lint: ✅ Pass
- Security: ⚪ Pendente
- Build: ✅ TypeScript checks pass
- UX Audit: ⚪ Pendente
- Date: 2026-03-10
