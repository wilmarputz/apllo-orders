// src/app/layout.tsx
import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import OurHistory from "@/components/OurHistory";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apllo - Maçã caramelizada como você nunca viu",
  description: "Fácil de comer e difícil de partilhar!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Quicksand:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-apllo-cream font-sans text-[#B4181D]">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Products />
          <OurHistory />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
