"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useFadeInOnScroll } from "@/lib/useFadeInOnScroll";

// Imagens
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
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false); // portal safety
  const [modalVisible, setModalVisible] = useState(false); // fade in/out
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

  // --- Auto scroll do carrossel ---
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let raf = 0;
    let x = el.scrollLeft;
    const speed = 0.5;

    const loop = () => {
      if (!isPaused) {
        x += speed;
        const half = el.scrollWidth / 2;
        if (x >= half) x = 0;
        el.scrollLeft = x;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isPaused]);

  // Setas manuais
  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const amt = 400;
    el.scrollTo({
      left: dir === "left" ? el.scrollLeft - amt : el.scrollLeft + amt,
      behavior: "smooth",
    });
  };

  // Portal
  useEffect(() => setMounted(true), []);

  // Travar scroll fundo + fade do modal
  useEffect(() => {
    if (modalIndex === null) {
      setModalVisible(false);
      // destrava
      const top = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.left = "";
      document.body.style.right = "";
      if (top) {
        const y = parseInt(top || "0", 10) * -1;
        window.scrollTo(0, y);
      }
      return;
    }

    // trava
    const y = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${y}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    // dá tempo para aplicar o fade-in
    const id = setTimeout(() => setModalVisible(true), 10);
    return () => clearTimeout(id);
  }, [modalIndex]);

  // Navegação modal por teclado
  useEffect(() => {
    if (modalIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIndex(null);
      if (e.key === "ArrowRight")
        setModalIndex((i) => (i === null ? i : (i + 1) % historyImages.length));
      if (e.key === "ArrowLeft")
        setModalIndex((i) =>
          i === null ? i : i === 0 ? historyImages.length - 1 : i - 1
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalIndex]);

  // Swipe no modal (mobile)
  const startX = useRef(0);
  const swiping = useRef(false);
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    swiping.current = false;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const dx = e.touches[0].clientX - startX.current;
    if (Math.abs(dx) > 28) swiping.current = true;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 60) {
      if (dx < 0) {
        // next
        setModalIndex((i) =>
          i === null ? i : (i + 1) % historyImages.length
        );
      } else {
        // prev
        setModalIndex((i) =>
          i === null ? i : i === 0 ? historyImages.length - 1 : i - 1
        );
      }
    }
  };

  const duplicated = useMemo(
    () => [...historyImages, ...historyImages],
    []
  );

  return (
    <section
      id="nossa-historia"
      ref={ref}
      className={`w-full bg-[#fef7d5] px-4 sm:px-6 lg:px-8 pb-16 fade-in-section${
        isVisible ? " visible" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="bg-[#b4181d] mt-8 rounded-[30px] mb-6 sm:mb-8">
          <div className="px-8 sm:px-12 py-4 sm:py-5 flex items-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#fef7d5] font-display whitespace-nowrap mr-6 sm:mr-8">
              Nossa História
            </h2>
            <div className="flex-1 h-px bg-[#fef7d5]/70" />
          </div>
        </div>

        {/* SUBTITLE */}
        <p className="text-center mb-8 sm:mb-12 text-lg font-semibold sm:text-xl md:text-2xl text-[#b4181d] max-w-4xl mx-auto leading-relaxed">
          A APLLO surgiu de forma simples, mas com um propósito poderoso: relembrar a doçura da infância em cada mordida.
        </p>

        {/* CARROSSEL */}
        <div
          className="relative mb-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          <div ref={trackRef} className="flex select-none gap-6 overflow-hidden px-4">
            {duplicated.map((img, i) => (
              <div key={`${img.alt}-${i}`} className="flex-none">
                <button
                  onClick={() => setModalIndex(i % historyImages.length)}
                  className="group relative overflow-hidden rounded-[20px] focus:outline-none"
                  aria-label={`Ver ${img.alt}`}
                >
                  <div className="relative aspect-[3/4] w-[240px] rounded-[20px] shadow-[0_10px_25px_rgba(0,0,0,0.1)] md:w-[300px] lg:w-[320px]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="rounded-[20px] object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      sizes="(max-width:768px) 240px, (max-width:1024px) 300px, 320px"
                    />
                    <div className="absolute inset-0 rounded-[20px] bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SEPARATOR */}
        <div className="mb-12 h-[2px] w-full bg-[#b4181d] sm:mb-16" />

        {/* TEXTO */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-96">
            <Image src={History7} alt="APLLO na mídia" fill className="object-cover" />
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div className="mb-2 flex items-center justify-center gap-3">
              <MapPin className="h-10 w-10 text-[#b4181d]" />
              <h3 className="font-[Nimbus] text-3xl font-bold text-[#b4181d] sm:text-4xl md:text-5xl">
                O Começo
              </h3>
            </div>
            <p className="font-sans text-center text-base font-semibold leading-relaxed text-[#b4181d] sm:text-lg">
              A APLLO nasceu nas feirinhas de Lisboa, em espaços como a FIARTIL e a Feira da Ladra. Com uma estrutura
              simples, muito amor e vontade de compartilhar uma receita especial, começamos a conquistar os primeiros
              clientes. Cada maçã é feita com cuidado, criando conexões instantâneas com quem prova.
            </p>
            <p className="font-sans text-center text-base font-semibold leading-relaxed text-[#b4181d] sm:text-lg">
              Participamos também de eventos e colaborações — como as ações com a Glovo — que ampliaram nosso alcance.
              Em pouco tempo, a novidade se espalhou e as maçãs APLLO se tornaram presença marcante em diferentes cantos
              da cidade.
            </p>
          </div>
        </div>
      </div>

      {/* MODAL (Portal) */}
      {mounted &&
        modalIndex !== null &&
        createPortal(
          <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
              modalVisible ? "opacity-100" : "opacity-0"
            }`}
            // Clique fora para fechar
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalIndex(null);
            }}
          >
            <div
              className="relative w-full max-w-5xl overflow-auto rounded-2xl p-0"
              // evita que o clique na área interna feche
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              {/* Área da imagem com altura garantida */}
              <div className="relative h-[70vh] w-full md:h-[80vh]">
                <Image
                  src={historyImages[modalIndex].src}
                  alt={historyImages[modalIndex].alt}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Controles */}
              <button
                aria-label="Fechar"
                onClick={() => setModalIndex(null)}
                className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
              >
                <X className="h-6 w-6" />
              </button>
              <button
                aria-label="Anterior"
                onClick={() =>
                  setModalIndex((i) => (i === null ? i : i === 0 ? historyImages.length - 1 : i - 1))
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                aria-label="Próxima"
                onClick={() =>
                  setModalIndex((i) => (i === null ? i : (i + 1) % historyImages.length))
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Indicador opcional */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1 text-xs text-white">
                {modalIndex + 1} / {historyImages.length}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
