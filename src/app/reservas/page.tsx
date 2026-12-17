import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { ReservationsSection } from "@/components/reservations/ReservationsSection";
import { LocationHoursSection } from "@/components/location/LocationHoursSection";
import { Footer } from "@/components/footer/Footer";

export default function ReservasPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-ivory-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-farra-muted hover:text-farra-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a página inicial</span>
        </Link>
      </div>

      <main className="flex-1">
        <ReservationsSection />
        <LocationHoursSection />
      </main>

      <Footer />
    </div>
  );
}
