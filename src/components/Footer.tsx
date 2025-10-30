import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contatos" className="w-full bg-apllo-red text-apllo-cream mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Marca */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="Página inicial">
              <div className="relative h-16 w-16 rounded-full p-3 bg-apllo-cream">
                <Image src="/images/APLLO-CIRCULO.png" alt="APLLO Logo" fill className="object-contain" />
              </div>
            </Link>
          </div>

          {/* Links */}
          <nav className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-apllo-cream/70">Navegação</p>
              <Link href="/#nossa-historia" className="block hover:underline">Nossa História</Link>
              <Link href="/#produtos" className="block hover:underline">Produtos</Link>
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-apllo-cream/70">Informações</p>
              <Link href="/#produtos" className="block hover:underline">Informação Nutricional</Link>
              <Link href="/#produtos" className="block hover:underline">Alergénicos</Link>
            </div>
          </nav>

          {/* Social */}
          <div className="md:justify-self-end">
            <p className="text-xs uppercase tracking-wide text-apllo-cream/70 mb-3">Siga-nos</p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/sweetapllo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-apllo-cream text-apllo-red hover:opacity-90"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.tiktok.com/@sweetapllo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-apllo-cream text-apllo-red hover:opacity-90"
                aria-label="TikTok"
              >
                <i className="fa-brands fa-tiktok text-[16px]"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
