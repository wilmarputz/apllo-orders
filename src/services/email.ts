type EmailOrderItem = {
    name: string;
    quantity: number;
    unit_price_cents: number;
    total_cents: number;
  };
  
  type SendReceiptArgs = {
    to_email: string;
    to_name: string;
    order_id: string;
    delivery_iso: string;
    municipality: string;
    items: EmailOrderItem[];
    total_cents: number;
  };
  
  export async function sendOrderReceipt(args: SendReceiptArgs) {
    const publicKey = process.env.EMAILJS_PUBLIC_KEY!;
    const serviceId = process.env.EMAILJS_SERVICE_ID!;
    const templateId = process.env.EMAILJS_TEMPLATE_ID!;
  
    if (!publicKey || !serviceId || !templateId) {
      console.warn("[EmailJS] Missing envs — skipping send.");
      return;
    }
  
    const items_text = args.items
      .map(
        (it) =>
          `• ${it.name} x${it.quantity} — € ${(it.total_cents / 100).toFixed(2)}`
      )
      .join("\n");
  
    const template_params = {
      to_name: args.to_name,
      to_email: args.to_email,
      order_id: args.order_id,
      delivery_iso: args.delivery_iso,
      municipality: args.municipality,
      items_text,
      total_eur: (args.total_cents / 100).toFixed(2),
    };
  
    const payload = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params,
    };
  
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  
    if (!res.ok) {
      const text = await res.text();
      console.error("[EmailJS] send failed:", text);
      throw new Error("Falha ao enviar email de recibo.");
    }
  }
  