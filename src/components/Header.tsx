"use client";

import Image from "next/image";
import Link from "next/link";
import { Truck, Handshake, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Modal from "@/components/ui/Modal";

function Sep() {
  return <span className="mx-8 hidden h-6 w-px bg-[#B4181D]/30 sm:inline-block" />;
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGlovoPopupOpen, setIsGlovoPopupOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Simple and reliable smooth scroll function
  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (!element) {
      console.log(`Element with id "${elementId}" not found`);
      return;
    }

    // Remove any existing scroll-behavior temporarily
    document.documentElement.style.scrollBehavior = 'auto';
    
    // Calculate position
    const headerHeight = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerHeight;

    console.log(`Scrolling to ${elementId} at position ${offsetPosition}`);

    // Use a simple animation approach
    const startPosition = window.pageYOffset;
    const distance = offsetPosition - startPosition;
    const duration = 1000;
    let startTime: number | null = null;

    function animateScroll(currentTime: number) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Easing function
      const easeInOutQuad = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const easedProgress = easeInOutQuad(progress);
      
      const currentPosition = startPosition + (distance * easedProgress);
      window.scrollTo(0, currentPosition);

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        // Restore scroll-behavior
        document.documentElement.style.scrollBehavior = 'smooth';
      }
    }

    requestAnimationFrame(animateScroll);
  };

  // Handle smooth scroll when page loads with hash
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.slice(1);
      console.log('Page loaded with hash:', hash);
      setTimeout(() => {
        smoothScrollTo(hash);
      }, 500); // Longer timeout for page load
    }
  }, [pathname]);

  const handleSobreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('Sobre button clicked, pathname:', pathname);
    
    if (pathname !== '/') {
      console.log('Navigating to home page first');
      router.push('/#nossa-historia');
    } else {
      console.log('Already on home page, scrolling to nossa-historia');
      setTimeout(() => {
        smoothScrollTo('nossa-historia');
      }, 100);
    }
  };

  const handleProdutosClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('Produtos button clicked, pathname:', pathname);
    
    if (pathname !== '/') {
      console.log('Navigating to home page first');
      router.push('/#produtos');
    } else {
      console.log('Already on home page, scrolling to produtos');
      setTimeout(() => {
        smoothScrollTo('produtos');
      }, 100);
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
              src="/images/MAÇA-APLLO-COR.png"
              alt="APLLO Apple Icon"
              width={64}
              height={64}
              className="h-12 sm:h-16 w-auto"
              priority
            />
            <Image 
              src="/images/APLLO-ESCRITO-VERMELHO.png"
              alt="APLLO Text"
              width={120}
              height={64}
              className="h-12 sm:h-16 w-auto mt-3 sm:mt-4"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-[15px]">
            <button 
              onClick={handleDeliveryClick} 
              className="group inline-flex items-center gap-2 hover:opacity-80 cursor-pointer transition-all duration-200 hover:scale-105"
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
                className="flex items-center gap-3 py-2 hover:bg-[#B4181D]/10 rounded-lg px-2 transition-colors w-full text-left cursor-pointer"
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
              className="font-medium px-4 hover:scale-110 transition-transform duration-200 cursor-pointer"
            >
              SOBRE APLLO
            </button>
            <Sep />
            <button 
              onClick={handleProdutosClick}
              className="font-medium px-4 hover:scale-110 transition-transform duration-200 cursor-pointer"
            >
              PRODUTOS
            </button>
            <Sep />
            <Link href="/#contatos" className="font-medium px-4 hover:scale-110 transition-transform duration-200">
              CONTATOS
            </Link>
          </nav>
        </div>
      </div>

      {/* Glovo Popup */}
      <Modal isOpen={isGlovoPopupOpen} onClose={() => setIsGlovoPopupOpen(false)}>
        <div className="bg-[#fef7d5] p-8 rounded-2xl max-w-md w-full shadow-xl mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-[#b4181d] font-display">Entrega via WhatsApp</h3>
              <button 
                onClick={() => setIsGlovoPopupOpen(false)}
                className="p-1 hover:bg-[#b4181d]/10 rounded-full"
              >
                <X className="h-6 w-6 text-[#b4181d]" />
              </button>
            </div>
            
            {/* Updated WhatsApp logo container with rounded border */}
            <div className="flex items-center justify-center my-6">
              <div className="relative h-34 w-34 rounded-full p-1 border-4 border-[#179E17] bg-[#fef7d5] overflow-hidden">
                <div className="relative h-full w-full rounded-full overflow-hidden flex items-center justify-center">
                  <Image 
                    src="/images/whatsapp.png"
                    alt="WhatsApp Logo"
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            
            <p className="hidden text-[#b4181d] mb-6 text-center">
              Clique no botão abaixo para fazer seu pedido através do nosso parceiro Glovo
            </p>
            <p className="text-[#b4181d] mb-6 text-center">Fale conosco no WhatsApp para fazer seu pedido.</p>
            <div className="flex justify-center">
            <a 
              href="https://wa.me/351961265601?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20pedido%20APLLO."
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#b4181d] text-white py-3 px-8 rounded-xl font-medium hover:bg-[#b4181d]/90 transition-colors text-center w-full"
            >
              Pedir no WhatsApp
            </a>
            </div>
        </div>
      </Modal>
    </header>
  );
}
