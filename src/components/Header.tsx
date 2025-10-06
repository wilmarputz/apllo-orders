"use client";

import Image from "next/image";
import Link from "next/link";
import { Truck, Handshake, Menu, X } from "lucide-react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import Logo from "@/media/images/MAÇA-APLLO-COR.png";
import LogoText from "@/media/images/APLLO-ESCRITO-VERMELHO.png";
import GlovoLogo from "@/media/images/glovologo.png";

function Sep() {
  return <span className="mx-8 hidden h-6 w-px bg-[#B4181D]/30 sm:inline-block" />;
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGlovoPopupOpen, setIsGlovoPopupOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleSobreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (pathname !== '/') {
      // If not on home page, navigate to home first then scroll
      router.push('/#nossa-historia');
    } else {
      // If on home page, scroll directly
      const historySection = document.getElementById('nossa-historia');
      if (historySection) {
        historySection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleProdutosClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (pathname !== '/') {
      // If not on home page, navigate to home first then scroll
      router.push('/#produtos');
    } else {
      // If on home page, scroll directly
      const productsSection = document.getElementById('produtos');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDeliveryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsGlovoPopupOpen(true);
  };

  return (
    <header className="w-full text-[#B4181D]">
      {/* faixa superior */}
      <div className="bg-[#FFF7E7]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-6 px-4 py-2 sm:py-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src={Logo}
              alt="APLLO Apple Icon"
              className="h-12 sm:h-16 w-auto"
              priority
            />
            <Image 
              src={LogoText}
              alt="APLLO Text"
              className="h-12 sm:h-16 w-auto mt-3 sm:mt-4"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-[15px]">
            <button 
              onClick={handleDeliveryClick} 
              className="group inline-flex items-center gap-2 hover:opacity-80"
            >
              <Truck className="h-5 w-5" />
              <span>Delivery</span>
            </button>

            <Link href="/parcerias" className="group inline-flex items-center gap-2 hover:opacity-80">
              <Handshake className="h-5 w-5" />
              <span>Parcerias</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-[#B4181D]/10 rounded-lg transition-colors"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>        
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FFF7E7] border-t border-[#B4181D]/20">
            <nav className="mx-auto max-w-6xl px-4 py-4 space-y-3">
              <button 
                onClick={(e) => {
                  handleDeliveryClick(e);
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors w-full text-left"
              >
                <Truck className="h-5 w-5" />
                <span>Delivery</span>
              </button>

              <Link 
                href="/parcerias" 
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Handshake className="h-5 w-5" />
                <span>Parcerias</span>
              </Link>
            </nav>
          </div>
        )}
      </div>      
      
      {/* faixa inferior (menu) */}
      <div className="bg-[#FBEDD0] overflow-x-auto">
        <div className="mx-auto flex max-w-6xl items-center px-4">
          <nav className="flex w-full items-center justify-center py-3 text-[15px] gap-2 min-w-max">
            <button 
              onClick={handleSobreClick}
              className="font-medium px-4 hover:scale-110 transition-transform duration-200"
            >
              SOBRE APLLO
            </button>
            <Sep />
            <button 
              onClick={handleProdutosClick}
              className="font-medium px-4 hover:scale-110 transition-transform duration-200"
            >
              PRODUTOS
            </button>
            <Sep />
            <Link href="/parcerias" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              CONTATOS
            </Link>
          </nav>
        </div>
      </div>

      {/* Glovo Popup */}
      {isGlovoPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-[#fef7d5] p-8 rounded-2xl max-w-md w-full shadow-xl mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-[#b4181d] font-display">Delivery com Glovo</h3>
              <button 
                onClick={() => setIsGlovoPopupOpen(false)}
                className="p-1 hover:bg-[#b4181d]/10 rounded-full"
              >
                <X className="h-6 w-6 text-[#b4181d]" />
              </button>
            </div>
            
            {/* Updated Glovo logo container with rounded border */}
            <div className="flex items-center justify-center my-6">
              <div className="relative h-28 w-28 rounded-full p-1 border-4 border-[#b4181d] bg-white overflow-hidden">
                <div className="relative h-full w-full rounded-full overflow-hidden flex items-center justify-center">
                  <Image 
                    src={GlovoLogo}
                    alt="Glovo Logo"
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            
            <p className="text-[#b4181d] mb-6 text-center">
              Clique no botão abaixo para fazer seu pedido através do nosso parceiro Glovo
            </p>
            
            <div className="flex justify-center">
              <a 
                href="https://glovoapp.com/pt/pt/lisboa/apllo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#b4181d] text-white py-3 px-8 rounded-xl font-medium hover:bg-[#b4181d]/90 transition-colors text-center w-full"
              >
                Pedir no Glovo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
