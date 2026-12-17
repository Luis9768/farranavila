"use client";

import Image from "next/image";
import { ShieldCheck, Sparkles, Clock } from "lucide-react";
import { KIDS_ZONES } from "@/data/restaurantData";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function KidsParkSection() {
  return (
    <section id="espaco-kids" className="py-16 lg:py-24 bg-ivory-100 border-y border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <MotionReveal className="max-w-2xl space-y-3 mb-12">
          <span className="inline-block uppercase tracking-[0.14em] text-xs font-extrabold text-farra-green bg-farra-greenSoft px-3.5 py-1 rounded-full">
            Entrada gratuita para clientes
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-farra-ink tracking-tight">
            O maior espaço kids do ABC
          </h2>
          <p className="text-base sm:text-lg text-farra-muted leading-relaxed">
            Estrutura completa com recreadores dedicados e visão direta das mesas para que os pais aproveitem a refeição com tranquilidade.
          </p>
        </MotionReveal>

        {/* 4-Cell Asymmetric Bento Grid (exact 4 items -> 4 cells) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {KIDS_ZONES.map((zone, index) => {
            const colSpan =
              index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <MotionReveal
                key={zone.id}
                delay={index * 0.06}
                className={`${colSpan} bg-white rounded-3xl overflow-hidden border border-ivory-200 shadow-card flex flex-col`}
              >
                <div className="relative w-full h-64 sm:h-72 bg-ivory-200">
                  <Image
                    src={zone.image}
                    alt={zone.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 650px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className="text-xs font-bold text-farra-orange">
                        {zone.subtitle}
                      </span>
                      <span className="text-xs font-semibold text-zinc-500 whitespace-nowrap">
                        {zone.ageRange}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-farra-ink">
                      {zone.title}
                    </h3>
                    <p className="text-sm text-farra-muted leading-relaxed mt-2">
                      {zone.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Clean 3-Point Safety & Comfort Strip (spacing + border-t, no repetitive heavy cards) */}
        <MotionReveal delay={0.15} className="mt-12 pt-10 border-t border-ivory-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-farra-greenSoft text-farra-green flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-farra-ink">
                Recreadores na Área Kids
              </h4>
              <p className="text-sm text-farra-muted mt-1 leading-relaxed">
                Equipe acompanhando as brincadeiras. Caso a criança precise, o responsável pode entrar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-farra-yellowSoft text-amber-800 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-farra-ink">
                Sem Taxa de Brinquedos
              </h4>
              <p className="text-sm text-farra-muted mt-1 leading-relaxed">
                Não é cobrado valor de entrada nem taxa extra pelo uso do espaço kids durante sua visita.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-farra-orangeSoft text-farra-orange flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-farra-ink">
                Diversão Sem Pressa
              </h4>
              <p className="text-sm text-farra-muted mt-1 leading-relaxed">
                Ambiente seguro e climatizado para toda a família aproveitar o almoço ou jantar com calma.
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
