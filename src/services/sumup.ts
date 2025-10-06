type CreateCheckoutArgs = {
    orderId: string;
    amount_cents: number;
    description?: string;
  };
  
  const SUMUP_TOKEN_URL = "https://api.sumup.com/token";
  const SUMUP_CHECKOUTS_URL = "https://api.sumup.com/v0.1/checkouts";
  
  async function getAccessToken() {
    const id = process.env.SUMUP_CLIENT_ID!;
    const secret = process.env.SUMUP_CLIENT_SECRET!;
    if (!id || !secret) throw new Error("SUMUP_CLIENT_ID/SECRET missing");
  
    const params = new URLSearchParams();
    params.set("grant_type", "client_credentials");
    params.set("client_id", id);
    params.set("client_secret", secret);
  
    const res = await fetch(SUMUP_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
  
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`SumUp OAuth error: ${res.status} ${text}`);
    }
  
    const json = await res.json();
    return json.access_token as string;
  }
  
  export async function createCheckout({
    orderId,
    amount_cents,
    description,
  }: CreateCheckoutArgs): Promise<{ checkout_id: string; checkout_url: string }> {
    const base = process.env.APP_BASE_URL || "http://localhost:3000";
  
    // ⚠️ fallback DEV se faltar credenciais ou escopos não liberados
    if (!process.env.SUMUP_CLIENT_ID || !process.env.SUMUP_CLIENT_SECRET) {
      const fakeId = `DEVCHK_${orderId.slice(0, 8)}`;
      const url = `${base}/api/orders/confirm?dev=1&order=${orderId}`;
      return { checkout_id: fakeId, checkout_url: url };
    }
  
    try {
      const access = await getAccessToken();
  
      const body = {
        amount: Number((amount_cents / 100).toFixed(2)),
        currency: "EUR",
        checkout_reference: orderId,
        description: description || `APLLO Order ${orderId}`,
        return_url: process.env.SUMUP_REDIRECT_URL || `${base}/api/orders/confirm`,
        // opcional: pay_to_email ou merchant_code se necessário pela tua conta
        // pay_to_email: "seu-email-sumup@dominio.com",
        // merchant_code: process.env.SUMUP_MERCHANT_CODE,
      };
  
      const res = await fetch(SUMUP_CHECKOUTS_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
  
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`SumUp create checkout error: ${res.status} ${txt}`);
      }
  
      const json = await res.json();
      return {
        checkout_id: json.id || json.checkout_id || orderId,
        checkout_url: json.checkout_url || json.redirect_url || `${base}/api/orders/confirm?order=${orderId}`,
      };
    } catch (err) {
      console.warn("[SumUp] falling back to DEV flow:", err);
      const url = `${base}/api/orders/confirm?dev=1&order=${orderId}`;
      return { checkout_id: `DEVCHK_${orderId.slice(0, 8)}`, checkout_url: url };
    }
  }
  