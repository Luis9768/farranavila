"use client";

import { MapPin, Clock, Navigation, ExternalLink } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurantData";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function LocationHoursSection() {
  return (
    <section id="visite-nos" className="py-16 lg:py-24 bg-ivory-100 border-t border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-xl space-y-3 mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-farra-ink tracking-tight">
            Visite-nos em Santo André
          </h2>
          <p className="text-base text-farra-muted">
            Estamos no Bairro Jardim com fácil acesso para todo o Grande ABC.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Routes */}
          <MotionReveal className="lg:col-span-6 bg-white rounded-3xl p-8 border border-ivory-200 shadow-card flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-farra-orangeSoft text-farra-orange flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-2xl text-farra-ink">
                  Endereço
                </h3>
                <p className="text-base font-bold text-farra-ink mt-2">
                  Alameda São Caetano, 395
                </p>
                <p className="text-sm text-farra-muted">
                  Bairro Jardim, Santo André, SP
                </p>
              </div>
              <p className="text-sm text-farra-muted leading-relaxed pt-2">
                Região residencial tranquila no Bairro Jardim, próxima às principais vias de Santo André e São Caetano do Sul.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-ivory-200 flex flex-col sm:flex-row gap-3">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-farra-ink hover:bg-zinc-800 text-white py-3 px-5 rounded-full font-bold text-sm transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 text-farra-yellow" />
                <span>Abrir no Google Maps</span>
              </a>
              <a
                href={RESTAURANT_INFO.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-ivory-100 hover:bg-ivory-200 text-farra-ink py-3 px-5 rounded-full font-bold text-sm border border-ivory-200 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-farra-orange" />
                <span>Ir com Waze</span>
              </a>
            </div>
          </MotionReveal>

          {/* Operating Hours */}
          <MotionReveal delay={0.1} className="lg:col-span-6 bg-white rounded-3xl p-8 border border-ivory-200 shadow-card flex flex-col justify-between">
            <div className="space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-farra-yellowSoft text-amber-800 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-farra-ink">
                Horário de atendimento
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-ivory-50 rounded-2xl p-4 border border-ivory-200">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-farra-orange">
                    Almoço
                  </span>
                  <div className="mt-2 space-y-1.5 text-sm">
                    {RESTAURANT_INFO.hours.almoco.map((item) => (
                      <div key={item.day} className="flex items-center justify-between gap-2">
                        <span className="font-bold text-farra-ink">{item.day}</span>
                        <span className="text-farra-muted">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-ivory-50 rounded-2xl p-4 border border-ivory-200">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-farra-green">
                    Jantar
                  </span>
                  <div className="mt-2 space-y-1.5 text-sm">
                    {RESTAURANT_INFO.hours.jantar.map((item) => (
                      <div key={item.day} className="flex items-center justify-between gap-2">
                        <span className="font-bold text-farra-ink">{item.day}</span>
                        <span className="text-farra-muted">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-farra-muted pt-6 mt-6 border-t border-ivory-200">
              {RESTAURANT_INFO.hours.note}
            </p>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
