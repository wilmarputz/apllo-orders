import { jsonErr, jsonOk, readJson } from "../../_utils";
import { supabaseService } from "@/lib/supabase";
import { createCheckout } from "@/services/sumup";

export async function POST(req: Request) {
  try {
    const { order_id } = await readJson<{ order_id?: string }>(req);
    if (!order_id) return jsonErr("order_id é obrigatório.", 400);

    const sb = supabaseService();
    const { data: ord, error } = await sb
      .from("orders")
      .select("id,total_cents,payment_status,sumup_url,sumup_checkout_id")
      .eq("id", order_id)
      .single();
    if (error || !ord) return jsonErr("Pedido não encontrado.", 404);

    if (ord.payment_status === "paid" && ord.sumup_url) {
      return jsonOk({ sumup_url: ord.sumup_url });
    }

    const { checkout_id, checkout_url } = await createCheckout({
      orderId: ord.id,
      amount_cents: ord.total_cents,
      description: `APLLO Order ${ord.id}`,
    });

    const { error: upErr } = await sb
      .from("orders")
      .update({ sumup_checkout_id: checkout_id, sumup_url: checkout_url })
      .eq("id", ord.id);
    if (upErr) throw upErr;

    return jsonOk({ sumup_url: checkout_url });
  } catch (e: any) {
    if (e instanceof Response) return e;
    console.error("orders/checkout error:", e);
    return jsonErr("Erro ao iniciar checkout.", 500);
  }
}
