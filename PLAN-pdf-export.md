# PLAN: Exportação de Relatório PDF (Fase 5)
## 🎯 Goal
Adicionar a funcionalidade de exportar todo o dashboard (resumo financeiro, inputs, outputs e gráficos gerados) para um documento PDF. O objetivo é permitir que o usuário salve e compartilhe suas análises completas de Break-Even de forma profissional.

## 🏗️ Project Info
- **Project Type:** WEB (React/Next.js)
- **Tech Stack:** Next.js, React, Tailwind CSS
- **Biblioteca Recomendada:** `react-to-print` (Gera PDF convertendo as divs para a caixa de impressão natural do browser, sendo altamente compatível e preservando a altíssima fidelidade com gráficos complexos de SVG gerados pelo *Recharts*). Uma alternativa nativa de PDF puro (como `jspdf` + `html2canvas`) pode apresentar problemas ao renderizar SVG. 

## 📋 Tasks

### Fase 5: Exportação e Print de Relatório PDF

- [x] **Task 1: Setup e Instalação**
  - Instalar `react-to-print` nas dependências.
  - Verificar se a build de Recharts é corretamente renderizada. `Agent: app-builder`

- [x] **Task 2: Componente de Ação**
  - Adicionar no cabeçalho (ao lado do título `Break-Even Simulator`) um botão "Exportar PDF" estilizado que usa o hook `useReactToPrint`. `Agent: frontend-specialist`

- [x] **Task 3: Refatoração de Área Alvo**
  - Envolver o corpo de outputs (`ResultsCards`, `BreakEvenChart` e `UnitEconomicsChart`) e a lista formatada num único `<div ref={componentRef}>`. `Agent: frontend-specialist`

- [x] **Task 4: Otimizações com Tailwind Print (Ajuste visual de relatórios)**
  - Adicionar as utilidades de print do Tailwind CSS (classes como `print:shadow-none`, `print:bg-white`, `print:text-black`, `print:hidden`).
  - Ocultar no PDF gerado o botão de exportar, barras de navegação (se existirem) e controles em excesso/inputs irrelevantes.
  - Forçar a impressão limpa, garantindo que "Faturamento de Empate" e "Gráficos" apareçam perfeitamente um abaixo do outro caso seja quebrado por página.
  - Testar a paleta (o tema escuro pode não ser ideal no PDF; se necessário, forçar `print:bg-slate-50` ou similar). `Agent: frontend-specialist`

- [x] **Task 5: Finalização e Linting**
  - Verificar erros de ESLint no script e corrigir a tipagem das `refs` apontadas. `Agent: code-archaeologist`

## ✅ Done When
- [x] O usuário pode clicar em "Exportar PDF" na interface principal a qualquer momento.
- [x] A interface invoca o diálogo padrão nativo da OS configurado para PDF contendo apenas os dados essências (Valores e Gráficos), limpos e sem botões indesejados.
- [x] A exportação não quebra a responsividade da versão de tela nativa.

---
## ✅ PHASE X COMPLETE
*Para ser preenchido ao término da execução - Fase 5 Feita*
- Lint: ✅ Pass
- ComponentRef Bound: ✅ Yes
- PDF Visualizado: ✅ Yes (via Print Media CSS formatado)
- Date: 2026-03-10
