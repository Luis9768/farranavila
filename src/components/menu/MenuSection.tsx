"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Search, X, MessageCircle, ArrowRight, Users } from "lucide-react";
import {
  DISH_CATEGORIES,
  DISHES_DATA,
  Dish,
  DishCategory,
  RESTAURANT_INFO,
} from "@/data/restaurantData";
import { DishCard } from "./DishCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface MenuSectionProps {
  showAllCategories?: boolean;
}

export function MenuSection({ showAllCategories = false }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<DishCategory>("rechaud");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDish(null);
    };
    if (activeDish) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDish]);

  const filteredDishes = DISHES_DATA.filter((dish) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (searchQuery.trim() !== "") {
      return matchesSearch;
    }

    return dish.category === selectedCategory;
  });

  const activeCategoryMeta = DISH_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <section id="cardapio" className="py-16 lg:py-24 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stacked Editorial Header */}
        <MotionReveal className="max-w-2xl space-y-3 mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-farra-ink tracking-tight">
            Um cardápio mega especial
          </h2>
          <p className="text-base sm:text-lg text-farra-muted leading-relaxed">
            Pratos fartos no rechaud, clássicos à la carte, porções para compartilhar, opções kids e carta completa de drinks.
          </p>
        </MotionReveal>

        {/* Search + Category Controls */}
        <div className="space-y-5 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar picanha, parmegiana, kids, drinks..."
                aria-label="Buscar no cardápio"
                className="w-full bg-white border border-zinc-300 rounded-full pl-10 pr-9 py-2.5 text-sm text-farra-ink placeholder:text-zinc-400 focus:border-farra-orange transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-farra-ink p-1"
                  aria-label="Limpar busca"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {!showAllCategories && (
              <Link
                href="/cardapio"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-farra-orange hover:text-farra-orangeHover transition-colors self-start sm:self-auto"
              >
                <span>Ver cardápio completo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          {/* Animated Category Filter Pills */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
            role="tablist"
            aria-label="Categorias do cardápio"
          >
            {DISH_CATEGORIES.map((category) => {
              const isActive = searchQuery.trim() === "" && selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setSearchQuery("");
                  }}
                  className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white text-farra-ink border border-ivory-200 hover:border-farra-orange/50"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduce ? undefined : "activeMenuTab"}
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-farra-orange shadow-sm -z-0"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          {searchQuery.trim() === "" && activeCategoryMeta && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-farra-muted pt-1">
              <span className="font-semibold text-farra-ink">
                {activeCategoryMeta.label} - {activeCategoryMeta.highlight}
              </span>
              <span>Cozinha encerra 1h antes do fechamento da casa</span>
            </div>
          )}
        </div>

        {/* Dish Grid */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDishes.map((dish, idx) => (
              <MotionReveal key={dish.id} delay={Math.min(idx * 0.04, 0.2)}>
                <DishCard dish={dish} onSelect={setActiveDish}>
                  <DishCard.Image />
                  <DishCard.Body />
                  <DishCard.Footer />
                </DishCard>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-ivory-200 p-10 text-center max-w-md mx-auto">
            <p className="font-display font-bold text-lg text-farra-ink">
              Nenhum prato encontrado
            </p>
            <p className="text-sm text-farra-muted mt-1.5 mb-5">
              Não encontramos opções para &ldquo;{searchQuery}&rdquo;. Que tal ver os cortes no rechaud?
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("rechaud");
              }}
              className="bg-farra-orange text-white px-5 py-2.5 rounded-full text-sm font-bold cursor-pointer"
            >
              Ver Cortes no Rechaud
            </button>
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      {activeDish && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveDish(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-ivory-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDish(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-farra-ink hover:bg-white shadow"
              aria-label="Fechar detalhes do prato"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[4/3] bg-ivory-100">
              <Image
                src={activeDish.image}
                alt={activeDish.name}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {activeDish.badge && (
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-farra-orange bg-farra-orangeSoft px-2.5 py-0.5 rounded-full mb-1.5">
                      {activeDish.badge}
                    </span>
                  )}
                  <h3 className="font-display font-extrabold text-2xl text-farra-ink">
                    {activeDish.name}
                  </h3>
                </div>
                <span className="font-display font-extrabold text-2xl text-farra-orange whitespace-nowrap">
                  {activeDish.price}
                </span>
              </div>

              {activeDish.secondaryPrice && (
                <p className="text-sm font-semibold text-zinc-600">
                  Opções de tamanho: {activeDish.secondaryPrice}
                </p>
              )}

              <p className="text-sm sm:text-base text-farra-muted leading-relaxed">
                {activeDish.description}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-ivory-200">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
                  <Users className="w-4 h-4 text-farra-orange" />
                  <span>{activeDish.serves || "Servido na mesa"}</span>
                </span>

                <a
                  href={`https://api.whatsapp.com/send?phone=${RESTAURANT_INFO.whatsapp}&text=${encodeURIComponent(
                    `Olá! Gostaria de reservar uma mesa e saber mais sobre o prato "${activeDish.name}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-farra-orange hover:bg-farra-orangeHover text-white px-6 py-3 rounded-full font-bold text-sm shadow-cta transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Reservar Mesa</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
