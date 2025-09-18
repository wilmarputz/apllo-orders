🍏 APLLO Orders – MVP

Sistema de pedidos online automatizados para a APLLO, marca premium de maçãs caramelizadas.
Construído com Next.js + Supabase + SumUp + EmailJS para permitir pedidos simples, validados e integrados com pagamentos.

✨ Funcionalidades

📋 Formulário multi-etapas para pedidos:

Dados pessoais

Endereço validado (Lisboa e Cascais)

Produtos e quantidades (mínimo 5 unidades)

Data de entrega (terça, quinta, sábado – 14h às 19h, com 24h de antecedência)

💳 Integração com SumUp:

Criação de checkout

Redirecionamento para pagamento

Webhook automático para confirmar status

📦 Central de pedidos (backend):

Pedidos gravados no Supabase

Produtos configuráveis

Slots e regras de entrega dinâmicos

📧 Confirmação automática por email (via EmailJS)

🛠️ Stack

Frontend: Next.js (App Router)

Banco de Dados: Supabase
 (Postgres + RLS)

Validações: Zod
 + Day.js
 (com timezone Europe/Lisbon)

Pagamentos: SumUp API

Emails: EmailJS

Deploy: Vercel

📂 Estrutura do Projeto
src/
  app/
    order/page.tsx          # formulário multi-etapas (front mínimo)
    success/page.tsx        # página de pedido concluído
    api/
      orders/
        create/route.ts     # cria pedido (pending)
        checkout/route.ts   # gera link de pagamento SumUp
        confirm/route.ts    # callback pós-pagamento
      webhooks/
        sumup/route.ts      # webhook de confirmação
  lib/
    supabase.ts             # clientes supabase (public / service role)
    validators.ts           # schemas Zod
    rules.ts                # regras de negócio (24h, município, etc.)
    pricing.ts              # cálculo de totais
    email.ts                # integração EmailJS
    sumup.ts                # integração SumUp

⚙️ Regras de Negócio

🏙️ Apenas pedidos de Lisboa e Cascais

⏰ Entrega: terça, quinta e sábado
Horário: 14h–19h
Antecedência mínima: 24h

🍎 Pedido mínimo: 5 maçãs

💳 Pagamento obrigatório via SumUp

🚀 Como Rodar
1. Clone o repositório
git clone https://github.com/SEU_USUARIO/apllo-orders.git
cd apllo-orders

2. Instale as dependências
pnpm install
# ou
npm install

3. Configure variáveis de ambiente

Crie um arquivo .env.local na raiz:

NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE=...

APP_BASE_URL=http://localhost:3000
ALLOWED_MUNICIPALITIES=Lisboa,Cascais
MIN_ORDER_QTY=5
MIN_LEAD_HOURS=24
DELIVERY_DAYS=2,4,6
DELIVERY_START=14:00
DELIVERY_END=19:00
TZ=Europe/Lisbon

SUMUP_CLIENT_ID=...
SUMUP_CLIENT_SECRET=...
SUMUP_MERCHANT_CODE=...
SUMUP_REDIRECT_URL=http://localhost:3000/api/orders/confirm
SUMUP_WEBHOOK_SECRET=...

EMAILJS_PUBLIC_KEY=...
EMAILJS_SERVICE_ID=...
EMAILJS_TEMPLATE_ID=...

4. Rode em desenvolvimento
pnpm dev
# ou
npm run dev

5. Deploy na Vercel

Conecte o repo na Vercel

Configure as Environment Variables no painel da Vercel

Deploy automático 🎉

📊 Diagrama do Banco (Supabase)

(baseado no Supabase, com tabelas customers, addresses, orders, order_items, products, delivery_slots, settings)

📌 Roadmap Próximo

 Melhorar UX do formulário (design APLLO após rebranding)

 Dashboard Admin para gestão de pedidos

 Adicionar taxa de entrega dinâmica

 Suporte a kits e edições limitadas

 Integração com token NFC de fidelidade APLLO

👨‍🍳 Sobre a APLLO

A APLLO é uma marca premium de maçãs caramelizadas, nascida em Cascais – Portugal.
Mais que produto, somos uma experiência sensorial que une arte, sabor e lifestyle.

💚 Feito com amor pela equipe APLLO 🍏✨