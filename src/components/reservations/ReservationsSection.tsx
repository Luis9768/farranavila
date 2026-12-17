"use client";

import { MessageCircle, Phone, CheckCircle2, Info } from "lucide-react";
import { RESERVATION_RULES, RESTAURANT_INFO } from "@/data/restaurantData";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function ReservationsSection() {
  return (
    <section id="reservas" className="py-16 lg:py-24 bg-white border-t border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: High-Contrast Booking Card */}
          <MotionReveal className="lg:col-span-5 bg-farra-ink text-white rounded-3xl p-8 sm:p-10 shadow-card">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
              Informações e reservas de mesas
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 mt-4 leading-relaxed">
              Trabalhamos com reservas de mesas pelo WhatsApp e telefone, especialmente aos finais de semana e feriados.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 bg-farra-orange hover:bg-farra-orangeHover text-white py-4 px-6 rounded-full font-bold text-sm sm:text-base shadow-cta active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Reservar Mesa</span>
              </a>

              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white py-3.5 px-6 rounded-full font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-farra-yellow" />
                <span>Ligar: {RESTAURANT_INFO.phone}</span>
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-zinc-800 flex items-start gap-2.5 text-xs text-zinc-400">
              <Info className="w-4 h-4 text-farra-yellow flex-shrink-0 mt-0.5" />
              <span>
                Tolerância de 15 minutos para o horário reservado. Atendimento por ordem de chegada após a tolerância.
              </span>
            </div>
          </MotionReveal>

          {/* Right: 2-Column Clean Rules Grid (replaces long plain bullet list) */}
          <MotionReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display font-extrabold text-2xl text-farra-ink">
                Regras importantes para sua visita
              </h3>
              <p className="text-sm text-farra-muted mt-1">
                Confira as orientações oficiais do restaurante para garantir uma ótima experiência.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESERVATION_RULES.map((rule, index) => (
                <div
                  key={index}
                  className="bg-ivory-50 rounded-2xl p-4 border border-ivory-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-farra-green flex-shrink-0 mt-1" />
                  <p className="text-sm text-farra-ink leading-relaxed">{rule}</p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
