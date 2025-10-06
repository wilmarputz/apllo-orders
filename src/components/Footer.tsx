import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageSquare } from "lucide-react";
import Logo from "@/media/images/MAÇA-APLLO-COR.png";

export default function Footer() {
  return (
    <footer className="w-full bg-apllo-red text-apllo-cream mt-auto">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          {/* Column 1: Sobre nós */}
          <div className="md:col-span-4 space-y-6">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <div className="relative h-24 w-24 rounded-full p-4 bg-apllo-cream ">
                <Image 
                  src={Logo} 
                  alt="APLLO Logo" 
                  fill
                  className="object-contain p-1"
                />
              </div>
            </Link>
            
            {/* Column Title */}
            <h3 className="text-xl font-display">Sobre nós</h3>
            
            {/* Links */}
            <nav className="space-y-3">
              <Link href="/nossa-historia" className="block hover:underline transition-all">
                Nossa História
              </Link>
              <Link href="/produtos" className="block hover:underline transition-all">
                Produtos
              </Link>
            </nav>
          </div>
          
          {/* Column 2: Informação Nutricional e Alérgenicos */}
          <div className="md:col-span-4 space-y-6">
            {/* Column Title */}
            <h3 className="text-xl font-display">Informação Nutricional e Alergénicos</h3>
            
            {/* Links */}
            <nav className="space-y-3">
              <Link href="/info-nutricional" className="block hover:underline transition-all">
                Informação Nutricional
              </Link>
              <Link href="/alergenicos" className="block hover:underline transition-all">
                Alergénicos
              </Link>
            </nav>
          </div>
          
          {/* Column 3: Social Media */}
          <div className="md:col-span-4 space-y-6 md:border-l md:border-apllo-cream/30 md:pl-8">
            {/* Column Title */}
            <h3 className="text-xl font-display">Siga-nos nas redes!</h3>
            
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/applofoods" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-apllo-cream text-apllo-red transition-transform hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://tiktok.com/@applofoods" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-apllo-cream text-apllo-red transition-transform hover:scale-110"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Links */}
      <div className="border-t border-apllo-cream/20">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-apllo-cream/80">
            <Link href="/privacidade" className="hover:opacity-100 hover:underline">
              Política de privacidade
            </Link>
            <Link href="/lovers-termos" className="hover:opacity-100 hover:underline">
              Apllo Lovers Termos
            </Link>
            <Link href="/legal" className="hover:opacity-100 hover:underline">
              Aviso Legal
            </Link>
            <Link href="/cookies" className="hover:opacity-100 hover:underline">
              Política de cookies
            </Link>
            <Link href="/contatos" className="hover:opacity-100 hover:underline">
              Contatos e Parcerias
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
