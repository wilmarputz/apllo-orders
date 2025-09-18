// src/app/api/orders/create/route.ts
export async function POST() {
    return new Response(JSON.stringify({ ok: true, step: "create" }), { status: 200 });
  }
  