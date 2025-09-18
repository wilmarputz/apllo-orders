// src/app/api/orders/checkout/route.ts
export async function POST() {
    return new Response(JSON.stringify({ ok: true, step: "checkout" }), { status: 200 });
  }
  