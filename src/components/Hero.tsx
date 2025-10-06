"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import AppleHero from "@/media/images/maçã.png";

export default function Hero() {  return (
    <section className="bg-[#b4181d] w-full">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col md:grid md:items-center gap-8 md:gap-12 md:grid-cols-2">
          {/* Lado esquerdo: texto */}
          <div className="relative order-1 md:order-1">
            <div className="space-y-4 sm:space-y-5 text-white text-center md:text-left">              <h1 className="font-['Nimbus'] text-4xl leading-[1.1] sm:text-5xl md:text-7xl lg:text-6xl">
                The Original<br />
                <span className="block mt-1 sm:mt-2 md:mt-3">Glazed Aplle</span>
              </h1>

              <p className="max-w-xl mx-auto md:mx-0 text-lg/7 sm:text-xl/8 md:text-2xl/8 text-white/90">
                Maçã caramelizada como você nunca viu.
                <br />
                Fácil de comer e difícil de partilhar!
              </p>

              <div className="pt-2">
                <a
                  href="/lovers"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-[#b4181d] shadow-sm transition-transform hover:scale-[1.02] font-medium"
                >
                  <Star className="h-4 w-4" />
                  <span className="text-sm sm:text-base">Ganhe pontos!</span>
                </a>
              </div>
            </div>
          </div>

          {/* Lado direito: imagem */}
          <div className="flex items-center justify-center order-2 md:order-2 flex-1">
            <div className="relative mx-auto w-48 sm:w-56 md:w-72 lg:w-80 aspect-[3/4]">
              <Image
                src={AppleHero}
                alt="Maçã caramelizada APLLO"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
