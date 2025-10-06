import { jsonErr, jsonOk, readJson } from "../../_utils";
import { createOrderSchema } from "@/lib/validators";
import {
  normalizeDeliveryISO,
  isAllowedWeekdayISO,
  isWithinWindowISO,
  isAtLeastHoursAheadISO,
} from "@/lib/rules";
import { getProductsMapBySlug } from "@/lib/products";
import { computeTotals, sumQty } from "@/lib/pricing";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { supabaseService } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const supa = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supa.auth.getSession();
    if (!session) return jsonErr("Unauthorized", 401);

    const body = await readJson(req);
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return jsonErr(parsed.error.issues.map(i => i.message).join("; "), 400);
    }

    const { address_id, items, delivery } = parsed.data;
    const deliveryISO = normalizeDeliveryISO(delivery.iso);

    // pega customer do usuário logado
    const { data: customer, error: cErr } = await supa
      .from("customers")
      .select("id")
      .eq("auth_user_id", session.user.id)
      .single();
    if (cErr || !customer) return jsonErr("Cliente não encontrado.", 404);

    // valida que o address_id pertence a este customer
    const { data: addr, error: aErr } = await supa
      .from("addresses")
      .select("id")
      .eq("id", address_id)
      .eq("customer_id", customer.id)
      .single();
    if (aErr || !addr) return jsonErr("Endereço inválido.", 400);

    // Regras
    const totalQty = sumQty(items);
    const min = parseInt(process.env.MIN_ORDER_QTY || "5", 10);
    if (totalQty < min) return jsonErr(`Pedido mínimo de ${min} unidades.`, 400);
    if (!isAtLeastHoursAheadISO(deliveryISO)) {
      const need = process.env.MIN_LEAD_HOURS || "24";
      return jsonErr(`Pedidos precisam de pelo menos ${need}h de antecedência.`, 400);
    }
    if (!isAllowedWeekdayISO(deliveryISO)) return jsonErr("Entregas apenas às terças, quintas e sábados.", 400);
    if (!isWithinWindowISO(deliveryISO)) return jsonErr("Horário de entrega permitido: 14:00–19:00.", 400);

    // Produtos + totais
    const productsMap = await getProductsMapBySlug();
    const { itemsResolved, subtotal_cents, delivery_fee_cents, total_cents } =
      computeTotals(items, productsMap, 0);

    // usa service para gravar (menos atrito com RLS)
    const sb = supabaseService();

    // pedido
    const { data: order, error: oErr } = await sb
      .from("orders")
      .insert({
        customer_id: customer.id,
        address_id: addr.id,
        delivery_ts: deliveryISO,
        subtotal_cents,
        delivery_fee_cents,
        total_cents,
        payment_status: "pending",
      })
      .select("id")
      .single();
    if (oErr) throw oErr;

    // itens
    const payloadItems = itemsResolved.map((it) => ({
      order_id: order.id,
      product_id: it.product_id,
      quantity: it.quantity,
      unit_price_cents: it.unit_price_cents,
      total_cents: it.total_cents,
    }));
    const { error: oiErr } = await sb.from("order_items").insert(payloadItems);
    if (oiErr) throw oiErr;

    return jsonOk({ order_id: order.id, total_cents });
  } catch (e: any) {
    if (e instanceof Response) return e;
    console.error("orders/create error:", e);
    return jsonErr("Erro ao criar pedido.", 500);
  }
}
