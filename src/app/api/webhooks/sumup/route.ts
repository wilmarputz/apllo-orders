import { jsonErr, jsonOk, readJson } from "../../_utils";
import { supabaseService } from "@/lib/supabase";
import { sendOrderReceipt } from "@/services/email";

interface WebhookPayload {
  id?: string;
  checkout_id?: string;
  status?: string;
  event?: string;
}

interface OrderItem {
  quantity: number;
  unit_price_cents: number;
  total_cents: number;
  product_id: string;
  products: {
    name: string;
  }[] | null;
}

export async function POST(req: Request) {
  const secret = req.headers.get("x-webhook-secret");
  if (!secret || secret !== process.env.SUMUP_WEBHOOK_SECRET) {
    return jsonErr("Unauthorized", 401);
  }

  try {
    const payload = await readJson<WebhookPayload>(req);
    // Ajuste aqui conforme payload real da SumUp:
    const checkoutId: string | undefined = payload?.id || payload?.checkout_id;
    const status: string | undefined = payload?.status || payload?.event;

    if (!checkoutId) return jsonErr("checkout_id ausente.", 400);
    if (!status) return jsonErr("status ausente.", 400);

    const isPaid = String(status).toUpperCase().includes("PAID") || String(status).toUpperCase().includes("SUCCEEDED");
    if (!isPaid) return jsonOk({ ok: true, ignored: true });

    const sb = supabaseService();

    const { data: order, error } = await sb
      .from("orders")
      .select("id, customer_id, address_id, total_cents, payment_status, delivery_ts")
      .eq("sumup_checkout_id", checkoutId)
      .single();

    if (error || !order) return jsonErr("Pedido não encontrado para este checkout.", 404);
    if (order.payment_status === "paid") return jsonOk({ ok: true, already_paid: true });

    const { error: upErr } = await sb
      .from("orders")
      .update({ payment_status: "paid", paid_at: new Date().toISOString() })
      .eq("id", order.id);
    if (upErr) throw upErr;

    const [{ data: cust }, { data: addr }, { data: items, error: itemsErr }] = await Promise.all([
      sb.from("customers").select("name,email").eq("id", order.customer_id).single(),
      sb.from("addresses").select("municipality").eq("id", order.address_id).single(),
      sb
        .from("order_items")
        .select("quantity,unit_price_cents,total_cents,product_id,products(name)")
        .eq("order_id", order.id),
    ]);

    if (itemsErr) throw itemsErr;

    const emailItems =
      (items || []).map((it: OrderItem) => ({
        name: it.products?.[0]?.name ?? "Produto",
        quantity: it.quantity,
        unit_price_cents: it.unit_price_cents,
        total_cents: it.total_cents,
      })) ?? [];

    await sendOrderReceipt({
      to_email: cust?.email ?? "",
      to_name: cust?.name ?? "",
      order_id: order.id,
      delivery_iso: order.delivery_ts,
      municipality: addr?.municipality ?? "",
      items: emailItems,
      total_cents: order.total_cents,
    });

    return jsonOk({ ok: true });
  } catch (e) {
    if (e instanceof Response) return e;
    console.error("webhooks/sumup error:", e);
    return jsonErr("Erro ao processar webhook.", 500);
  }
}
