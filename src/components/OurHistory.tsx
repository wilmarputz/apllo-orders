"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import History1 from "@/media/images/history1.png";
import History2 from "@/media/images/history2.png";
import History3 from "@/media/images/history3.png";
import History4 from "@/media/images/history4.png";
import History5 from "@/media/images/history5.png";
import History6 from "@/media/images/history6.png";
import History7 from "@/media/images/history7.png";
import History8 from "@/media/images/history8.png";

const historyImages = [
  { src: History1, alt: "APLLO na Fiartil - início da história" },
  { src: History2, alt: "APLLO vendendo na praia" },
  { src: History3, alt: "APLLO crescendo nas redes sociais" },
  { src: History4, alt: "APLLO expandindo o negócio" },
  { src: History5, alt: "APLLO em eventos" },
  { src: History6, alt: "APLLO conquistando clientes" },
  { src: History8, alt: "APLLO hoje" },
];

export default function OurHistory() {
  const [modalImage, setModalImage] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const openModal = (i: number) => setModalImage(i);
  const closeModal = () => setModalImage(null);
  const nextImage = () => setModalImage((p) => (p !== null ? (p + 1) % historyImages.length : p));
  const prevImage = () => setModalImage((p) => (p !== null ? (p === 0 ? historyImages.length - 1 : p - 1) : p));

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="nossa-historia" className="w-full bg-[#fef7d5] px-4 sm:px-6 lg:px-8 pb-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="bg-[#b4181d] mt-8 rounded-full mb-6 sm:mb-8">
          <div className="px-8 sm:px-12 py-4 sm:py-5 flex items-center justify-center">
            <div className="relative flex items-center">
              <div className="w-16 sm:w-24 md:w-32 h-px bg-[#fef7d5]/70 mr-6 sm:mr-8" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#fef7d5] text-center font-display whitespace-nowrap">
                Nossa História
              </h2>
              <div className="w-16 sm:w-24 md:w-32 h-px bg-[#fef7d5]/70 ml-6 sm:ml-8" />
            </div>
          </div>
        </div>

        {/* Subtítulo */}
        <p className="text-center mb-8 sm:mb-12 text-lg sm:text-xl md:text-2xl text-[#b4181d] max-w-4xl mx-auto leading-relaxed">
          A APLLO surgiu de forma simples, mas com um propósito poderoso: relembrar a doçura da infância em cada mordida.
        </p>

        {/* Simple Horizontal Scrollable Gallery */}
        <div className="relative mb-12">
          {/* Navigation arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 hover:bg-white shadow-md -ml-4 sm:ml-0 focus:outline-none"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-6 w-6 text-[#b4181d]" />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 hover:bg-white shadow-md -mr-4 sm:mr-0 focus:outline-none"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-6 w-6 text-[#b4181d]" />
          </button>

          {/* Images container with horizontal scroll */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto pb-6 gap-6 snap-x snap-mandatory scrollbar-hide px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {historyImages.map((img, i) => (
              <div key={i} className="flex-none snap-center">
                <button
                  onClick={() => openModal(i)}
                  className="group relative focus:outline-none rounded-[20px] overflow-hidden"
                  aria-label={`Ver ${img.alt}`}
                >
                  <div className="relative w-[240px] md:w-[300px] lg:w-[320px] aspect-[3/4] overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105 rounded-[20px]"
                      sizes="(max-width:768px) 240px, (max-width:1024px) 300px, 320px"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10 rounded-[20px]" />

                    {/* Custom focus ring that follows the rounded shape */}
                    <div className="absolute inset-0 rounded-[20px] ring-[#b4181d] ring-offset-2 ring-opacity-70 pointer-events-none opacity-0 focus-within:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Separador */}
        <div className="mb-12 sm:mb-16 h-[2px] w-full bg-[#b4181d]" />

        {/* Texto + image (previously video placeholder) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: History7 image instead of video placeholder */}
          <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
            <Image
              src={History7}
              alt="APLLO na mídia"
              fill
              className="object-cover"
            />
          </div>

          {/* Right: Story Content */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-center justify-center gap-3 mb-2">
              <MapPin className="h-10 w-10 text-[#b4181d]" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#b4181d] font-[Nimbus]">O Começo</h3>
            </div>
            <p className="text-center text-base sm:text-lg text-[#b4181d] font-sans font-semibold leading-relaxed">
              A APLLO nasceu nas feirinhas de Lisboa, em espaços como a FIARTIL e a Feira da Ladra. Com uma estrutura
              simples, muito amor e vontade de compartilhar uma receita especial, começamos a conquistar os primeiros
              clientes. Cada maçã era feita com cuidado, criando conexões instantâneas com quem provava.
            </p>
            <p className="text-center text-base sm:text-lg text-[#b4181d] font-sans font-semibold leading-relaxed">
              Participamos também de eventos e colaborações — como as ações com a Glovo — que ampliaram nosso alcance.
              Em pouco tempo, a novidade se espalhou e as maçãs APLLO se tornaram presença marcante em diferentes cantos
              da cidade.
            </p>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalImage !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={prevImage}
              className="absolute left-4 z-10 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 z-10 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="relative w-full h-full max-w-3xl max-h-[80vh]">
              <Image
                src={historyImages[modalImage].src}
                alt={historyImages[modalImage].alt}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}