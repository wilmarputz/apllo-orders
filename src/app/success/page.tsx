"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-apllo-red"></div>
    </div>
  );
}

function SuccessContent() {
  const params = useSearchParams();
  const orderId = params.get("order");
  return (
    <main className="w-full bg-apllo-cream min-h-screen flex items-center justify-center">
      <div className="mx-auto max-w-md px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-apllo-red font-display mb-4">
            Obrigado!
          </h1>
          {orderId ? (
            <p className="text-gray-600 mb-6">
              Número do pedido: <b>{orderId}</b>
            </p>
          ) : (
            <p className="text-gray-600 mb-6">
              Sua mensagem foi recebida com sucesso.
            </p>
          )}
          <a
            href="/"
            className="inline-block bg-apllo-red text-white py-3 px-6 rounded-xl font-medium hover:bg-apllo-red/90 transition-colors"
          >
            Voltar ao Início
          </a>
        </div>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SuccessContent />
    </Suspense>
  );
}
