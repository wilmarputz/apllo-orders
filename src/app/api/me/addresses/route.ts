// src/app/api/me/addresses/route.ts
import { NextRequest } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

function json(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function GET() {
  const supabase = createRouteHandlerClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return json({ error: "Unauthorized" }, 401);

  // pega o customer do usuário autenticado
  const { data: customer, error: custErr } = await supabase
    .from("customers")
    .select("id, default_address_id")
    .eq("auth_user_id", session.user.id)
    .maybeSingle();

  if (custErr) return json({ error: custErr.message }, 500);
  if (!customer) return json({ addresses: [], default_address_id: null });

  const { data: addresses, error } = await supabase
    .from("addresses")
    .select("id, street, postal_code, city, municipality, created_at")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false });

  if (error) return json({ error: error.message }, 500);

  return json({
    addresses: addresses || [],
    default_address_id: customer.default_address_id,
  });
}

export async function POST(req: NextRequest) {
  const supabase = createRouteHandlerClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return json({ error: "Unauthorized" }, 401);

  const body = await req.json().catch(() => null);
  const { street, postal_code, city, municipality, set_default } = body || {};

  if (!street || !postal_code || !city || !municipality) {
    return json({ error: "Campos do endereço são obrigatórios." }, 400);
  }

  // customer do usuário autenticado
  const { data: customer, error: cErr } = await supabase
    .from("customers")
    .select("id")
    .eq("auth_user_id", session.user.id)
    .single();

  if (cErr || !customer) return json({ error: "Cliente não encontrado." }, 404);

  // cria endereço
  const { data: addr, error: aErr } = await supabase
    .from("addresses")
    .insert({
      customer_id: customer.id,
      street,
      postal_code,
      city,
      municipality,
      district: "Lisboa",
      country: "Portugal",
    })
    .select("id")
    .single();

  if (aErr) return json({ error: aErr.message }, 500);

  // define como padrão (se solicitado)
  if (set_default) {
    // 1ª tentativa: usar RPC (se a função existir)
    const { error: rpcErr } = await supabase.rpc("set_default_address", {
      p_address_id: addr.id,
    });

    if (rpcErr) {
      // fallback: update direto
      const { error: updErr } = await supabase
        .from("customers")
        .update({ default_address_id: addr.id })
        .eq("id", customer.id);

      if (updErr) return json({ error: updErr.message }, 500);
    }
  }

  return json({ id: addr.id });
}
