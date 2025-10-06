"use client";

import { useEffect } from "react";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import OurHistory from "@/components/OurHistory";

export default function Home() {
  useEffect(() => {
    // Handle hash navigation when page loads
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <main className="bg-apllo-cream">
      <Hero />
      <Products />
      <OurHistory />
    </main>
  );
}
