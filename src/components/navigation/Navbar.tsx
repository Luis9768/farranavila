"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, Calendar } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurantData";

const NAV_LINKS = [
  { label: "Cardápio", href: "/#cardapio", routeHref: "/cardapio" },
  { label: "Espaço Kids", href: "/#espaco-kids", routeHref: "/#espaco-kids" },
  { label: "Galeria", href: "/#galeria", routeHref: "/galeria" },
  { label: "Reservas", href: "/#reservas", routeHref: "/reservas" },
  { label: "Sobre", href: "/#sobre", routeHref: "/sobre" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Top Info Strip */}
      <div className="bg-farra-ink text-ivory-50 text-[11px] sm:text-xs font-medium py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2 text-center sm:text-left">
          <span className="font-semibold tracking-wide text-farra-yellow">
            {RESTAURANT_INFO.slogan.toUpperCase()}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-farra-yellow" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
            <a
              href={RESTAURANT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-farra-yellow transition-colors font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: {RESTAURANT_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header (<= 80px height, single line desktop) */}
      <header className="sticky top-0 z-40 h-16 sm:h-20 bg-farra-yellow border-b border-amber-400/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-2 sm:gap-4">
          {/* Authentic Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 rounded-xl py-1 focus-visible:ring-2 focus-visible:ring-farra-orange min-w-0"
          >
            <div className="relative w-12 h-10 sm:w-16 sm:h-12 flex-shrink-0">
              <Image
                src="/images/original/logo.png"
                alt="Farra na Villa Restaurante"
                fill
                sizes="64px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-display font-extrabold text-base sm:text-lg text-farra-ink tracking-tight truncate">
                Farra na Villa
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-zinc-800 truncate">
                Santo André, SP
              </span>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-bold text-farra-ink"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((item) => {
              const target = pathname === "/" ? item.href.replace("/", "") : item.routeHref;
              return (
                <Link
                  key={item.label}
                  href={target}
                  className="py-1.5 border-b-2 border-transparent hover:border-farra-orange hover:text-farra-orange transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <a
              href={RESTAURANT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-farra-orange hover:bg-farra-orangeHover text-white px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-sm active:scale-[0.98] transition-all whitespace-nowrap min-h-[40px]"
            >
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Reservar Mesa</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-farra-ink text-farra-yellow hover:bg-zinc-800 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-ivory-50 h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-ivory-200">
                <div className="relative w-20 h-14">
                  <Image
                    src="/images/original/logo.png"
                    alt="Farra na Villa"
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-farra-ink text-white"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2" aria-label="Menu mobile">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl font-display font-bold text-farra-ink hover:bg-farra-yellowSoft transition-colors"
                >
                  Início
                </Link>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.routeHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl font-display font-bold text-farra-ink hover:bg-farra-yellowSoft transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-ivory-200 space-y-3">
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-farra-orange text-white py-3.5 rounded-full font-bold text-sm shadow-cta"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Reservar Mesa</span>
              </a>
              <p className="text-xs text-farra-muted text-center">
                {RESTAURANT_INFO.address}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
