# PLAN: Simulador de Break-Even (Fases 1 e 2)

## 🎯 Goal
Implementar o motor matemático de ponto de equilíbrio (Fase 1) e construir a base da interface responsiva com Next.js e Tailwind CSS (Fase 2) para o MVP do Micro-SaaS.

## 🏗️ Project Info
- **Project Type:** WEB (React/Next.js)
- **Tech Stack:** Next.js (App Router), React, Tailwind CSS, TypeScript
- **Target OS:** Linux

## 📋 Tasks

### Fase 1: Motor Core (Lógica Matemática)
- [ ] Task 1: Scaffolding inicial do projeto `npx create-next-app@latest ./` (Next.js, TS, Tailwind, App Router) → Verify: `npm run dev` abre a tela inicial padrão do Next.js. Agent: `app-builder` / Skill: `clean-code`.
- [ ] Task 2: Criar arquivo `src/utils/breakeven.ts` contendo as funções puras: cálculo de *TR*, *Receita Líquida Unitária*, *Break-Even Clássico (Usuários)* e *Ticket Médio Exigido (Calculadora de Preço Alvo)* → Verify: Chamar as funções em um script de teste simples e confirmar output aritmético correto. Agent: `backend-specialist` / Skill: `testing-patterns`.
- [ ] Task 3: Criar um hook React `src/hooks/useBreakEven.ts` para gerenciar o estado dos inputs (Ticket, Meta de Clientes, Taxas, Fixos, Variáveis) e do Modo Atual (Clássico vs Alvo). O hook calculará os resultados dinamicamente via funções da Task 2 → Verify: Implementar hook em um componente dummy e ver valores refletindo no console/UI simples. Agent: `frontend-specialist` / Skill: `react-best-practices`.

### Fase 2: Interface Básica (Layout e Inputs)
- [ ] Task 4: Criar o layout base `src/app/page.tsx` dividindo a tela usando CSS Grid/Flexbox: Esquerda (Inputs) e Direita (Outputs). Design limpo e moderno (Mobile-First) guiado pelas *frontend-design* e *Purple Ban* → Verify: Inspecionar responsividade e ausência de violeta/roxo na paleta. Agent: `frontend-specialist`.
- [ ] Task 5: Implementar o componente `DashboardContext` (React Context) para fornecer os estados, resultados e funções de `toggleMode` globalmente para a página → Verify: O estado compartilhado funciona sem lint errors ou loops. Agent: `frontend-specialist`.
- [ ] Task 6: Desenvolver componentes base:
  - `ToggleModeSwitch.tsx` (Alterna entre clássico e alvo)
  - `RevenueInput.tsx` (Que vira "Ticket" ou "Meta" dependendo do modo)
  - `FixedCostsList.tsx` (lista dinâmica de opEX)
  - `FeesInput.tsx` (Gateway, Variável e Impostos) integrando com o estado global. Valores iniciais preenchidos confome PRD → Verify: Ao alterar o valor em um input e alternar o switch, os dados no Context mudam refletindo no devtools. Agent: `frontend-specialist` / Skill: `tailwind-patterns`.

## ✅ Done When
- [ ] Setup do Next.js completo com TypeScript.
- [ ] Estado da aplicação reage à mudança de parâmetros perfeitamente.
- [ ] Fórmulas puras calculando o "Break-Even (Usuários)" rigorosamente correto para diversos cenários via TDD/teste simples.
- [ ] Tela rudimentar porém elegante exibindo as caixas de input conectadas e o resultado textualmente ("Você precisa de X usuários").

---
## ✅ PHASE X COMPLETE
*Fases 1 e 2 concluídas*
- Lint: ✅ Pass
- Security: ⚪ Pendente (Será feito ao fim da Fase 4)
- Build: ⚪ Pendente
- UX Audit: ⚪ Pendente
- Date: 2026-03-10
