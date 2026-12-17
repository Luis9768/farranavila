"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Utensils } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurantData";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative bg-ivory-50 pt-7 pb-12 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-20 overflow-hidden">
      {/* Subtle warm radial glow */}
      <div className="absolute -top-24 right-0 w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full bg-farra-yellowSoft/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Core Value Proposition (Max 4 text elements) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left"
          >
            <span className="inline-block uppercase tracking-[0.14em] text-[11px] sm:text-xs font-extrabold text-farra-orange bg-farra-orangeSoft px-4 py-1.5 rounded-full">
              Bairro Jardim, Santo André
            </span>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-farra-ink tracking-tight leading-[1.1]">
              Gastronomia e diversão para você e sua família.
            </h1>

            <p className="text-base sm:text-lg text-farra-muted leading-relaxed max-w-[48ch] mx-auto lg:mx-0">
              Cortes nobres no rechaud, pratos fartos e drinks autorais enquanto as crianças aproveitam a maior área kids gratuita do ABC.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-farra-orange hover:bg-farra-orangeHover text-white px-7 py-4 rounded-full font-bold text-sm sm:text-base shadow-cta active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Reservar Mesa</span>
              </a>

              <Link
                href="/#cardapio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-ivory-100 text-farra-ink border border-zinc-300 px-7 py-4 rounded-full font-bold text-sm sm:text-base active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Utensils className="w-4 h-4 text-farra-orange" />
                <span>Explorar Cardápio</span>
              </Link>
            </div>
          </motion.div>

          {/* Right: Real Kids Park & Mascot Visual Composition */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card border border-ivory-200 bg-white aspect-[4/3]">
              <Image
                src="/images/original/hero-space.jpeg"
                alt="Salão e Casa da Árvore na área kids do Farra na Villa"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
                priority
              />
            </div>

            {/* Secondary inset photo of Farrinha at the venue entrance */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white p-2.5 rounded-2xl shadow-card-hover border border-ivory-200 flex items-center gap-3.5 max-w-xs mx-auto sm:mx-0">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src="/images/original/sobre-30.jpg"
                  alt="Mascote Farrinha na entrada do Farra na Villa"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="pr-2">
                <p className="font-display font-extrabold text-sm text-farra-ink leading-tight">
                  Farrinha no Salão
                </p>
                <p className="text-xs text-farra-muted mt-0.5 leading-snug">
                  Brinquedos gratuitos para clientes e recreadores dedicados.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
