import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { SurpriseStorySection } from "@/components/about/SurpriseStorySection";
import { KidsParkSection } from "@/components/kids-park/KidsParkSection";
import { Footer } from "@/components/footer/Footer";

export default function SobrePage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-ivory-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-farra-muted hover:text-farra-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a página inicial</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-farra-ink tracking-tight">
              Conheça o Farra na Villa
            </h1>
            <p className="text-base sm:text-lg text-farra-muted leading-relaxed">
              Localizado na Alameda São Caetano, 395, no Bairro Jardim em Santo André, o Farra na Villa reúne gastronomia à la carte para adultos e uma das maiores áreas kids gratuitas da região.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-ivory-200 shadow-card">
              <Image
                src="/images/original/sobre-23.jpg"
                alt="Farrinha interagindo com criança no Farra na Villa"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <SurpriseStorySection />
        <KidsParkSection />
      </main>

      <Footer />
    </div>
  );
}
