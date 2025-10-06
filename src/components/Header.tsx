"use client";

import Image from "next/image";
import Link from "next/link";
import { Truck, Handshake, User, Menu, X } from "lucide-react";
import { useState } from "react";

import Logo from "@/media/images/MAÇA-APLLO-COR.png";
import LogoText from "@/media/images/APLLO-ESCRITO-VERMELHO.png";

const pulseAnimation = {
  '@keyframes subtlePulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.05)' },
    '100%': { transform: 'scale(1)' }
  }
}

function Sep() {
  // Increased the margin between separators
  return <span className="mx-8 hidden h-6 w-px bg-[#B4181D]/30 sm:inline-block" />;
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            <Link href="/order" className="group inline-flex items-center gap-2 hover:opacity-80">
              <Truck className="h-5 w-5" />
              <span>Delivery</span>
            </Link>

            <Link href="/parcerias" className="group inline-flex items-center gap-2 hover:opacity-80">
              <Handshake className="h-5 w-5" />
              <span>Parcerias</span>
            </Link>

            <Link href="/login" className="group inline-flex items-center gap-2 hover:opacity-80">
              <User className="h-5 w-5" />
              <span>Entre ou Cadastre-se</span>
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
        </div>        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FFF7E7] border-t border-[#B4181D]/20">
            <nav className="mx-auto max-w-6xl px-4 py-4 space-y-3">
              <Link 
                href="/order" 
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Truck className="h-5 w-5" />
                <span>Delivery</span>
              </Link>

              <Link 
                href="/parcerias" 
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Handshake className="h-5 w-5" />
                <span>Parcerias</span>
              </Link>

              <Link 
                href="/login" 
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="h-5 w-5" />
                <span>Entre ou Cadastre-se</span>
              </Link>
            </nav>
          </div>
        )}
      </div>      {/* faixa inferior (menu) */}
      <div className="bg-[#FBEDD0] overflow-x-auto">
        <div className="mx-auto flex max-w-6xl items-center px-4">
          <nav className="flex w-full items-center justify-center py-3 text-[15px] gap-2 min-w-max">
            <Link href="/sobre" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              SOBRE APLLO
            </Link>
            <Sep />
            <Link href="/produtos" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              PRODUTOS
            </Link>
            <Sep />
            <Link href="/midia" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              APLLO NA MÍDIA
            </Link>
            <Sep />
            <Link href="/lovers" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              APLLO LOVERS
            </Link>
            <Sep />
            <Link href="/contatos" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              CONTATOS
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
