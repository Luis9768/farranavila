"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowRight, Instagram } from "lucide-react";
import { GALLERY_PHOTOS, GalleryPhoto, RESTAURANT_INFO } from "@/data/restaurantData";
import { MotionReveal } from "@/components/ui/MotionReveal";

type GalleryFilter = "all" | "espaco-kids" | "gastronomia" | "salao" | "mascote";

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "espaco-kids", label: "Espaço Kids" },
  { id: "gastronomia", label: "Pratos & Drinks" },
  { id: "mascote", label: "Farrinha & Peteleco" },
  { id: "salao", label: "Salão & Terraço" },
];

interface GallerySectionProps {
  compact?: boolean;
}

export function GallerySection({ compact = false }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    if (lightboxPhoto) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const photos =
    filter === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === filter);

  const visiblePhotos = compact && filter === "all" ? photos.slice(0, 6) : photos;

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <MotionReveal className="max-w-xl space-y-3">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-farra-ink tracking-tight">
              Fotos reais da casa
            </h2>
            <p className="text-base sm:text-lg text-farra-muted leading-relaxed">
              Um passeio visual pelo salão, brinquedoteca, pratos servidos no rechaud e encontros com o Farrinha.
            </p>
          </MotionReveal>

          <div className="flex items-center gap-3 flex-wrap">
            {compact && (
              <Link
                href="/galeria"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-farra-orange hover:text-farra-orangeHover transition-colors"
              >
                <span>Ver galeria completa</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-farra-orange text-farra-ink px-4 py-2 rounded-full text-xs font-bold transition-colors"
            >
              <Instagram className="w-4 h-4 text-farra-orange" />
              <span>@farranavilla</span>
            </a>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-farra-ink text-white"
                    : "bg-white text-farra-ink border border-ivory-200 hover:border-farra-orange/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Clean Photo Grid (captions sit outside the photo frame) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <MotionReveal key={photo.id} delay={Math.min(idx * 0.05, 0.2)}>
              <figure
                onClick={() => setLightboxPhoto(photo)}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-ivory-200 border border-ivory-200 shadow-card group-hover:shadow-card-hover transition-all">
                  <Image
                    src={photo.image}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-1">
                  <h3 className="font-display font-bold text-base text-farra-ink group-hover:text-farra-orange transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-farra-muted mt-0.5 leading-relaxed">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-farra-ink hover:bg-white shadow"
              aria-label="Fechar foto ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full aspect-[4/3] bg-zinc-900">
              <Image
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display font-extrabold text-xl text-farra-ink">
                {lightboxPhoto.title}
              </h3>
              <p className="text-sm text-farra-muted mt-1">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
