# PRD: Simulador de Break-Even para Micro-SaaS

> Este documento contém os requisitos do produto para um simulador de ponto de equilíbrio focado em fundadores de Micro-SaaS.

## 🎯 Objetivo

Criar uma ferramenta web simples, visual e direta para calcular **quantos assinantes são necessários** para cobrir os custos operacionais (OPEX) + impostos + taxas de gateway e empatar as contas (Break-Even Point).

**Público-alvo:** Empreendedores independentes, criadores de SaaS, Indie Hackers.

---

## 🛠️ Premissas Técnicas Definidas

Conforme as decisões do *Socratic Gate* inicial, o modelo de cálculo seguirá estas premissas:

1. **Modelo de Receita:** Ticket Médio Único (ARPU). Simples e focado na métrica central.
2. **Modelo de Custos:** Preciso e realista. Custos Fixos + Taxas de Gateway (% + Fixo) + Custo Marginal Direto por Usuário (ex: OpenAI API, disparo de emails).
3. **Tributação (Impostos):** Alíquota única (% fixa sobre o faturamento bruto). Adequado para Simples Nacional ou MEI inicial.

---

## 💻 Funcionalidades Principais (MVP)

A aplicação deve ser dividida visualmente em duas áreas principais: **Inputs (Configuração)** e **Outputs (Resultados Visuais)**.

### 1. Seção de Inputs (Parâmetros)

O usuário deve poder preencher facilmente os seguintes dados:

#### Receita e Comercial

A aplicação deve permitir alternar entre dois modos:
- **Modo Clássico (Break-even):** O usuário informa o **Ticket Médio Mensal (ARPU)** e o app calcula quantos clientes faltam.
- **Calculadora de Preço (Target):** O usuário informa uma **Meta de Clientes Iniciais** e o app calcula qual deveria ser o Ticket Médio.

- **Custo Variável por Usuário (CMV)**: Custo marginal para manter cada assinatura ativa (ex: R$ 5,00/mês com cloud/APIs) (usado em ambos os modos).

#### Custos Fixos (OPEX)
- Possibilidade de adicionar itens em formato de lista (Nome + Valor R$). Exemplo:
  - Servidor AWS: R$ 150,00
  - Domínio: R$ 10,00
  - Vercel/Render: R$ 100,00
- O sistema calcula e exibe a soma total dos **Custos Fixos**.

#### Taxas e Impostos
- **Gateway de Pagamento (%):** Porcentagem descontada (ex: Stripe 3.99% ou Pagar.me 4.99%).
- **Tarifa Fixa do Gateway (R$):** Valor fixo por transação (ex: R$ 0,39 Stripe).
- **Impostos (%):** Alíquota de imposto sobre receita bruta (ex: Simples Nacional 6%).

### 2. Seção de Outputs (Resultados em Tempo Real)

À medida que o usuário edita os inputs, a interface deve exibir instantaneamente:

**Métricas Principais (Cards de Destaque):**
1. **Resultado Principal (Variável Pelo Modo):**
   - *Modo Clássico:* **Break-Even em Usuários:** Número de clientes para empatar.
   - *Modo Target:* **Mensalidade Alvo:** Ticket médio Mínimo exigido para empatar com a Meta de Clientes informada.
2. **Break-Even Financeiro (Faturamento Bruto):** O montante que precisa transacionar para sobrar o valor dos custos fixos.
3. **Receita Líquida por Usuário (Unit Economics):** Quanto *realmente* sobra de um usuário após tirar o Gateway, Imposto e o Custo Variável (Margem de Contribuição unitária).

### 3. Visualização Gráfica (Dashboard)

- **Gráfico de Break-Even (Linhas):**
  - Eixo X: Número de Usuários (de 0 até 2x o volume de break-even).
  - Eixo Y: Dinheiro (R$).
  - Linha 1: Custo Total (Fixos + Variáveis + Taxas + Impostos em função dos usuários).
  - Linha 2: Faturamento Bruto.
  - Ponto de Interseção: Destacado visualmente com a label "Break-Even = X Usuários".
  
- **Gráfico de Composição (Pizza / Donut):**
  - Para onde vai cada Real (Ticket Médio)?
  - Fatias: Impostos, Gateway, Custo Variável e "Lucro/Margem". Exibido em %.

---

## 🧮 Fórmulas Matemáticas Base (O Motor)

O cálculo precisa ser matematicamente robusto.

- `TR` = Taxa do Gateway em % + Imposto em %

**Para o Modo Clássico:**
- `Receita Líquida Unitária (Margem de Contribuição)` = `Ticket Médio` - `(Ticket Médio * TR)` - `Tarifa Fixa Gateway` - `Custo Variável por Usuário`
- `Break-Even (Usuários)` = Custo Fixo Total / Receita Líquida Unitária (Arredondado para cima `Math.ceil()`)

**Para a Calculadora de Preço Alvo (Target_Users):**
- `Ticket Médio Exigido` = `( (Custo Fixo Total / Meta_Users) + Tarifa Fixa Gateway + Custo Variável por Usuário ) / (1 - TR)`

*Nota de segurança matemática: O simulador deve alertar e bloquear cálculos onde a soma dos custos por unidade, taxas e impostos sejam maiores ou iguais ao Ticket Médio (Margem Negativa - o negócio quebra a cada venda).*

---

## 🎨 Requisitos de UI/UX (Frontend Design)

Conforme padrões de `frontend-design`:

- **Layout Mobile-First:** Funcional em telas pequenas, aproveitando as stacks modernas de componentes empilhados.
- **Interação Fluida:** Atualização instantânea dos cálculos sem *reloads* ou botões de "Calcular".
- **Empty States Inteligentes:** Entrar na página já com valores "placeholder" realistas (ex: Ticket de R$ 49,90, 6% imposto, Stripe padrão) para a pessoa ver o app funcionando imediatamente. Não deve iniciar "zerado".
- **Sem roxo/violeta:** Cumprimento da *Purple Ban* estabelecida nos padrões de UI/UX interno.
- **Tipografia:** Moderna, limpa, alto contraste para os números principais de resultado.

---

## 🚀 Fases de Entrega (Roadmap de Implementação)

* Baseado no workflow de 4 fases do `project-planner` *

- [ ] **Fase 1: Motor Core (Lógica)**
  - Criação da classe/função pura com as fórmulas financeiras, garantindo cobertura de edge cases (unit economics negativo, zero div, etc).
- [ ] **Fase 2: Tela e Layout Base**
  - Construção da UI principal: Sidebar/Painel com inputs de números + **Switch (Toggle de Modo Clássico vs Target Price)**. Componente visual de custo fixo listável.
- [ ] **Fase 3: Data-Binding e Feedback**
  - Conectar estado Reativo da UI com as funções puras de cálculo, populando os *Cards de Resultado*. Criação das validações de tela.
- [ ] **Fase 4: Visualização de Dados (Gráficos)**
  - Implementação do gráfico de linhas de interseção e gráfico de composição de unit economics (ex: via Recharts ou Chart.js).

---
*Gerado por `@product-owner` via `app-builder` & `plan-writing`*
/create implemente as Fases 1 e 2 conforme o PLAN-breakeven-mvp.md.