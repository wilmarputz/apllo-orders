import type { ProductRow } from "./products";

export type ItemInput = { product_slug: string; quantity: number };

export function computeTotals(
  items: ItemInput[],
  productsMap: Map<string, ProductRow>,
  delivery_fee_cents = 0
) {
  let subtotal = 0;
  const resolved: Array<{
    product_id: string;
    product_slug: string;
    quantity: number;
    unit_price_cents: number;
    total_cents: number;
  }> = [];

  for (const it of items) {
    const p = productsMap.get(it.product_slug);
    if (!p || !p.active) {
      throw new Error(`Produto inválido ou inativo: ${it.product_slug}`);
    }
    const unit = p.price_cents;
    const total = unit * it.quantity;
    subtotal += total;
    resolved.push({
      product_id: p.id,
      product_slug: p.slug,
      quantity: it.quantity,
      unit_price_cents: unit,
      total_cents: total,
    });
  }

  const total = subtotal + (delivery_fee_cents || 0);
  return { itemsResolved: resolved, subtotal_cents: subtotal, delivery_fee_cents, total_cents: total };
}

export function sumQty(items: ItemInput[]): number {
  return items.reduce((acc, it) => acc + (it.quantity || 0), 0);
}
