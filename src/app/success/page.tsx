"use client";
import { useSearchParams } from "next/navigation";

export default function SuccessPage() {
  const params = useSearchParams();
  const orderId = params.get("order");
  return (
    <main style={{ padding: 24 }}>
      <h1>Pedido concluído ✅</h1>
      {orderId ? (
        <p style={{ marginTop: 8 }}>Número do pedido: <b>{orderId}</b></p>
      ) : (
        <p style={{ marginTop: 8 }}>Obrigado! Em breve você receberá o email de confirmação.</p>
      )}
    </main>
  );
}
