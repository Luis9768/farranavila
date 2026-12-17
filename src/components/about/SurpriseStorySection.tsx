"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ArrowRight } from "lucide-react";

export function SurpriseStorySection() {
  return (
    <section id="sobre" className="bg-farra-orange text-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Brand Copy (authentic voice preserved) */}
          <MotionReveal className="lg:col-span-6 space-y-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1]">
              Vamos surpreender você!
            </h2>

            <p className="text-base sm:text-lg text-amber-50 leading-relaxed">
              O restaurante Farra na Villa é um espaço para a família e possui uma das maiores e mais fantásticas áreas kids da região, pensada para despertar a imaginação e a criatividade das crianças.
            </p>

            <p className="text-base text-orange-100 leading-relaxed">
              Enquanto elas se divertem, os pais ficam tranquilos e desfrutam da melhor gastronomia, regada de excelentes drinks e boas risadas. Além dos brinquedos, todo o ambiente preza em ser aconchegante, agradável e seguro, para garantir que cada refeição seja única em cada detalhe, mantendo um padrão de excelente qualidade.
            </p>

            <div className="pt-2">
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 bg-white hover:bg-farra-yellow text-farra-ink px-7 py-3.5 rounded-full font-bold text-sm shadow-sm active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span>Conheça o Farra</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </MotionReveal>

          {/* Right: 2-Photo Real Venue Collage */}
          <MotionReveal delay={0.12} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-white/20">
                <Image
                  src="/images/original/sobre-27.jpg"
                  alt="Salão principal climatizado do Farra na Villa"
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-medium text-orange-100">
                Salão interno climatizado para famílias e grupos.
              </p>
            </div>

            <div className="space-y-2 sm:mt-8">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-white/20">
                <Image
                  src="/images/original/sobre-19.jpg"
                  alt="Terraço externo com mesas e ombrelones no Farra na Villa"
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-medium text-orange-100">
                Terraço externo arejado para almoços de fim de semana.
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
