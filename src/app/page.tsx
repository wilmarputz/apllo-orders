import Hero from "@/components/Hero";
import Products from "@/components/Products";
import OurHistory from "@/components/OurHistory";
import ClientHomePage from "@/components/ClientHomePage";

export default function Home() {
  return (
    <ClientHomePage>
      <main className="bg-apllo-cream">
        <Hero />
        <Products />
        <OurHistory />
      </main>
    </ClientHomePage>
  );
}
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
