"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <main className="w-full min-h-screen bg-apllo-cream flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-apllo-red mb-4">
          Pagamento Confirmado!
        </h1>
        <p className="text-lg text-apllo-red mb-8">
          Obrigado pela sua compra. Você receberá um email com os detalhes do pedido.
        </p>
        <p className="text-sm text-apllo-red/70">
          Redirecionando para a página inicial em {countdown} segundos...
        </p>
      </div>
    </main>
  );
}
