import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { SurpriseStorySection } from "@/components/about/SurpriseStorySection";
import { MenuSection } from "@/components/menu/MenuSection";
import { KidsParkSection } from "@/components/kids-park/KidsParkSection";
import { GallerySection } from "@/components/gallery/GallerySection";
import { ReservationsSection } from "@/components/reservations/ReservationsSection";
import { LocationHoursSection } from "@/components/location/LocationHoursSection";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-ivory-50">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SurpriseStorySection />
        <MenuSection />
        <KidsParkSection />
        <GallerySection compact />
        <ReservationsSection />
        <LocationHoursSection />
      </main>

      <Footer />
    </div>
  );
}
