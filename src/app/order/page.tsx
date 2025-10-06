"use client";

import { useEffect, useMemo, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  price_cents: number;
  active: boolean;
  image_url: string | null;
};

type ItemsState = Record<string, number>;

type CreateOrderResponse = { order_id: string; total_cents: number } | { error: string };
type CheckoutResponse = { sumup_url: string } | { error: string };

function pad(n: number) { return String(n).padStart(2, "0"); }
function toDateStr(d: Date) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function addDays(d: Date, days: number) { const nd = new Date(d); nd.setDate(nd.getDate() + days); return nd; }
function isAtLeastHoursAhead(date: Date, hours = 24) { const now = new Date(); return date.getTime() - now.getTime() >= hours * 3600 * 1000; }
function nextWeekday(start: Date, weekday: number) { const d = new Date(start); const diff = (weekday + 7 - d.getDay()) % 7; if (diff === 0) d.setDate(d.getDate() + 7); else d.setDate(d.getDate() + diff); return d; }
function formatPtShort(d: Date) { const dias = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"]; const meses = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"]; return `${dias[d.getDay()]}, ${pad(d.getDate())} ${meses[d.getMonth()]}`; }
function getNextThreeOptions(): { value: string; label: string }[] {
  const now = new Date();
  const base = isAtLeastHoursAhead(now, 24) ? now : addDays(now, 1);
  const targets = [2,4,6]; // Tue, Thu, Sat
  const options: Date[] = [];
  for (const w of targets) {
    const d = nextWeekday(base, w);
    options.push(isAtLeastHoursAhead(d, 24) ? d : addDays(d, 7));
  }
  options.sort((a,b) => a.getTime() - b.getTime());
  return options.slice(0,3).map((d)=>({ value: toDateStr(d), label: `${formatPtShort(d)} · janela 14:00–19:00` }));
}

export default function OrderPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  // guard
  const [ready, setReady] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login?next=/order");
      else setReady(true);
    });
  }, []);

  // etapas: 1=endereço, 2=produtos, 3=data, 4=review/pagar
  const [step, setStep] = useState<number>(1);

  // endereço
  const [addresses, setAddresses] = useState<any[]>([]);
  const [defaultAddressId, setDefaultAddressId] = useState<string | null>(null);
  const [addressId, setAddressId] = useState<string>("");

  // produtos
  const [products, setProducts] = useState<Product[]>([]);
  const [items, setItems] = useState<ItemsState>({});

  // data
  const [options, setOptions] = useState<{ value: string; label: string }[]>([]);
  const [deliveryDate, setDeliveryDate] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    let alive = true;
    // produtos
    supabase.from("products").select("id,slug,name,description,price_cents,active,image_url").eq("active", true)
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setErrorMsg("Falha ao carregar produtos.");
        else setProducts(data || []);
      });
    // endereços do usuário
    fetch("/api/me/addresses").then(r => r.json()).then((data) => {
      if (!alive) return;
      if (data.error) setErrorMsg(data.error);
      else {
        setAddresses(data.addresses || []);
        setDefaultAddressId(data.default_address_id || null);
        if (data.default_address_id) setAddressId(data.default_address_id);
        else if (data.addresses?.[0]) setAddressId(data.addresses[0].id);
      }
    });
    setOptions(getNextThreeOptions());
    return () => { alive = false; };
  }, [ready]);

  // totais
  const { totalQty, subtotalCents } = useMemo(() => {
    let qty = 0, subtotal = 0;
    for (const p of products) {
      const q = items[p.slug] || 0;
      qty += q; subtotal += q * p.price_cents;
    }
    return { totalQty: qty, subtotalCents: subtotal };
  }, [products, items]);

  function inc(slug: string) { setItems((prev) => ({ ...prev, [slug]: (prev[slug] || 0) + 1 })); }
  function dec(slug: string) { setItems((prev) => { const next = { ...prev }; next[slug] = Math.max(0, (prev[slug] || 0) - 1); return next; }); }

  function proceed() { setErrorMsg(null); setStep((s) => s + 1); }
  function back() { setErrorMsg(null); setStep((s) => Math.max(1, s - 1)); }

  async function handleSubmit() {
    setErrorMsg(null);
    if (!addressId) { setErrorMsg("Selecione um endereço."); setStep(1); return; }
    if (totalQty < 5) { setErrorMsg("Pedido mínimo de 5 unidades."); setStep(2); return; }
    if (!deliveryDate) { setErrorMsg("Selecione a data de entrega."); setStep(3); return; }

    const payload = {
      address_id: addressId,
      items: products.map((p) => ({ product_slug: p.slug, quantity: items[p.slug] || 0 })).filter((it) => it.quantity > 0),
      delivery: { iso: deliveryDate },
    };

    setSubmitting(true);
    try {
      const resCreate = await fetch("/api/orders/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const dataCreate: CreateOrderResponse = await resCreate.json();
      if (!resCreate.ok) throw new Error((dataCreate as any)?.error || "Erro ao criar pedido.");

      const resCheckout = await fetch("/api/orders/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ order_id: (dataCreate as any).order_id }) });
      const dataCheckout: CheckoutResponse = await resCheckout.json();
      if (!resCheckout.ok) throw new Error((dataCheckout as any)?.error || "Erro ao iniciar pagamento.");

      window.location.href = (dataCheckout as any).sumup_url;
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || "Falha no processo de pedido.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) return null;

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ marginBottom: 12 }}>Fazer Pedido</h1>
      <p style={{ marginBottom: 24, opacity: 0.8 }}>
        Entregas em Lisboa e Cascais · Ter/Qui/Sáb · Janela 14:00–19:00 · 24h de antecedência · Mínimo 5 maçãs.
      </p>

      {!!errorMsg && (
        <div style={{ background: "#ffe6e6", border: "1px solid #ffb3b3", padding: 12, borderRadius: 8, marginBottom: 16 }}>
          {errorMsg}
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <small>Etapa {step} de 4</small>
        <div style={{ height: 6, background: "#eee", borderRadius: 999, marginTop: 6 }}>
          <div style={{ width: `${(step / 4) * 100}%`, height: 6, background: "#111", borderRadius: 999, transition: "width .2s" }} />
        </div>
      </div>

      {step === 1 && (
        <section>
          <h2>1) Endereço de entrega</h2>
          {addresses.length === 0 ? (
            <p style={{ marginTop: 8 }}>Você ainda não tem endereços. Adicione um na sua conta (temporariamente via suporte / API).</p>
          ) : (
            <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
              {addresses.map((a) => (
                <label key={a.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, display: "flex", gap: 8 }}>
                  <input type="radio" name="address" value={a.id} checked={addressId === a.id} onChange={() => setAddressId(a.id)} />
                  <div>
                    <div><b>{a.street}</b></div>
                    <div style={{ opacity: 0.8, fontSize: 13 }}>{a.postal_code} · {a.city} · {a.municipality}</div>
                    {defaultAddressId === a.id && <small style={{ color: "#1f5133" }}>Endereço padrão</small>}
                  </div>
                </label>
              ))}
            </div>
          )}
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button onClick={() => router.push("/login")}>Gerenciar endereços</button>
            <button onClick={() => (!addressId ? setErrorMsg("Selecione um endereço.") : proceed())}>Continuar →</button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section>
          <h2>2) Produtos</h2>
          {products.length === 0 && <p style={{ opacity: 0.7, marginTop: 8 }}>Carregando produtos…</p>}
          <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
            {products.map((p) => {
              const qty = items[p.slug] || 0;
              return (
                <div key={p.slug} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <b>{p.name}</b>
                      <div style={{ fontSize: 12, opacity: 0.7 }}>{p.description}</div>
                      <div style={{ marginTop: 6, fontSize: 14 }}>€ {(p.price_cents / 100).toFixed(2)}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button onClick={() => dec(p.slug)}>-</button>
                      <span>{qty}</span>
                      <button onClick={() => inc(p.slug)}>+</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 12 }}>
            <div>Quantidade total: <b>{totalQty}</b></div>
            <div>Subtotal: <b>€ {(subtotalCents / 100).toFixed(2)}</b></div>
            <small style={{ display: "block", marginTop: 4, opacity: 0.7 }}>Pedido mínimo: 5 unidades</small>
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button onClick={back}>← Voltar</button>
            <button onClick={() => (totalQty < 5 ? setErrorMsg("Pedido mínimo de 5 unidades.") : proceed())}>Continuar →</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section>
          <h2>3) Escolha a data</h2>
          <p style={{ marginTop: 8, opacity: 0.8 }}>Terça, Quinta ou Sábado · janela 14:00–19:00</p>
          <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
            {options.map((opt) => (
              <label key={opt.value} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <input type="radio" name="deliveryDate" value={opt.value} checked={deliveryDate === opt.value} onChange={(e) => setDeliveryDate(e.target.value)} />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button onClick={back}>← Voltar</button>
            <button onClick={() => (!deliveryDate ? setErrorMsg("Selecione a data de entrega.") : proceed())}>Continuar →</button>
          </div>
        </section>
      )}

      {step === 4 && (
        <section>
          <h2>4) Revisão & Pagamento</h2>
          <div style={{ marginTop: 12, border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
            <h3>Resumo</h3>
            <div><b>Endereço:</b> {addresses.find(a => a.id === addressId)?.street || "—"}</div>
            <div><b>Entrega:</b> {deliveryDate || "—"} (janela 14:00–19:00)</div>
            <div style={{ marginTop: 8 }}>
              <b>Itens:</b>
              <ul>
                {products.filter((p) => (items[p.slug] || 0) > 0).map((p) => (
                  <li key={p.slug}>{p.name} x{items[p.slug]} — € {((p.price_cents * (items[p.slug] || 0)) / 100).toFixed(2)}</li>
                ))}
              </ul>
            </div>
            <div><b>Total:</b> € {(subtotalCents / 100).toFixed(2)}</div>
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <button onClick={back}>← Voltar</button>
            <button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Processando..." : "Ir para pagamento"}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
