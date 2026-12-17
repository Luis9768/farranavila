"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Instagram, Facebook } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurantData";

export function Footer() {
  return (
    <footer className="bg-farra-ink text-zinc-300 border-t-4 border-farra-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-zinc-800">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-20 h-14 bg-white rounded-xl p-1 flex-shrink-0">
                <Image
                  src="/images/original/logo.png"
                  alt="Logo Farra na Villa"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display font-extrabold text-xl text-white">
                  Farra na Villa
                </p>
                <p className="text-xs font-semibold text-farra-yellow">
                  {RESTAURANT_INFO.slogan}
                </p>
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Um espaço pensado para reunir a família com gastronomia à la carte de alto padrão, drinks autorais e uma das maiores áreas kids da região.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-zinc-800 hover:bg-farra-orange text-white transition-colors"
                aria-label="Instagram do Farra na Villa"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-zinc-800 hover:bg-farra-orange text-white transition-colors"
                aria-label="Facebook do Farra na Villa"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                aria-label="WhatsApp do Farra na Villa"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-farra-yellow transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/cardapio" className="hover:text-farra-yellow transition-colors">
                  Cardápio Completo
                </Link>
              </li>
              <li>
                <Link href="/#espaco-kids" className="hover:text-farra-yellow transition-colors">
                  Espaço Kids
                </Link>
              </li>
              <li>
                <Link href="/galeria" className="hover:text-farra-yellow transition-colors">
                  Galeria de Fotos
                </Link>
              </li>
              <li>
                <Link href="/reservas" className="hover:text-farra-yellow transition-colors">
                  Reservas de Mesas
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-farra-yellow transition-colors">
                  Sobre o Farra
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4 space-y-3 text-sm">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Visite-nos e Reserve
            </h4>
            <div className="space-y-3 text-zinc-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-farra-yellow flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-farra-yellow transition-colors"
                >
                  {RESTAURANT_INFO.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-farra-yellow flex-shrink-0" />
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-400 pt-1">
                <Clock className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                <span>
                  Almoço: Sáb e Dom (12h às 17h). Jantar: Ter à Sex (18h às 23h) e Sáb (18h30 às 23h).
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Farra na Villa Restaurante. Todos os direitos reservados.</p>
          <p>Alameda São Caetano, 395, Bairro Jardim, Santo André/SP</p>
        </div>
      </div>
    </footer>
  );
}
