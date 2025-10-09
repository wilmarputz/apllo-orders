// src/app/layout.tsx
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "apllo",
  description:
    "A APLLO transforma maçãs em experiências: maçã caramelizada e maçã do amor artesanais. Doce de ver, irresistível de provar.",
  keywords: [
    "maçã caramelizada",
    "maçã do amor",
    "APLLO",
    "sobremesa artesanal Lisboa",
    "candy apple Portugal",
    "doce artesanal",
    "apple dessert Lisbon",
    "maçã caramelizada delivery Lisboa",
    "maçã do amor gourmet",
    "APLLO maçã caramelizada"
  ],
  openGraph: {
    title: "APLLO • Maçã Caramelizada & Maçã do Amor Artesanal em Lisboa",
    description:
      "Descubra a APLLO — a marca portuguesa que reinventou a maçã do amor e a maçã caramelizada. Feita com carinho, entregue em Lisboa e Cascais.",
    url: "https://www.sweetapllo.com/",
    siteName: "APLLO",
    type: "website",
    locale: "pt_PT",
    images: [
      {
        url: "https://www.sweetapllo.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "APLLO — Maçã Caramelizada Artesanal",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.sweetapllo.com/",
  },
  authors: [
    { name: "APLLO", url: "https://www.sweetapllo.com/" },
  ],
  metadataBase: new URL("https://www.sweetapllo.com"),
  category: "Desserts",
  applicationName: "APLLO",
  generator: "Next.js",
  themeColor: "#b4181d",
  other: {
    "og:locale:alternate": "en_GB",
    "og:updated_time": new Date().toISOString(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
