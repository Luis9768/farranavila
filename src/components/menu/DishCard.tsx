"use client";

import React, { createContext, useContext } from "react";
import Image from "next/image";
import { Users } from "lucide-react";
import { Dish } from "@/data/restaurantData";

interface DishCardContextValue {
  dish: Dish;
  onSelect?: (dish: Dish) => void;
}

const DishCardContext = createContext<DishCardContextValue | null>(null);

function useDishCard() {
  const ctx = useContext(DishCardContext);
  if (!ctx) {
    throw new Error("DishCard subcomponents must be used inside <DishCard>");
  }
  return ctx;
}

interface DishCardProps {
  dish: Dish;
  onSelect?: (dish: Dish) => void;
  children: React.ReactNode;
  className?: string;
}

export function DishCard({ dish, onSelect, children, className = "" }: DishCardProps) {
  return (
    <DishCardContext.Provider value={{ dish, onSelect }}>
      <article
        onClick={() => onSelect && onSelect(dish)}
        className={`group bg-white rounded-2xl overflow-hidden border border-ivory-200 shadow-card hover:shadow-card-hover hover:border-farra-orange/40 transition-all duration-300 flex flex-col justify-between ${
          onSelect ? "cursor-pointer" : ""
        } ${className}`}
      >
        {children}
      </article>
    </DishCardContext.Provider>
  );
}

DishCard.Image = function DishCardImage() {
  const { dish } = useDishCard();
  return (
    <div className="relative w-full aspect-[4/3] bg-ivory-100 overflow-hidden">
      <Image
        src={dish.image}
        alt={dish.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
};

DishCard.Body = function DishCardBody() {
  const { dish } = useDishCard();
  return (
    <div className="p-5 flex-1 flex flex-col">
      {dish.badge && (
        <span className="self-start text-[11px] font-bold uppercase tracking-wider text-farra-orange bg-farra-orangeSoft px-2.5 py-0.5 rounded-full mb-2">
          {dish.badge}
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-bold text-lg text-farra-ink group-hover:text-farra-orange transition-colors leading-snug">
          {dish.name}
        </h3>
        <span className="font-display font-extrabold text-base text-farra-orange whitespace-nowrap">
          {dish.price}
        </span>
      </div>

      {dish.secondaryPrice && (
        <p className="text-xs font-semibold text-zinc-500 mt-1">
          {dish.secondaryPrice}
        </p>
      )}

      <p className="text-sm text-farra-muted leading-relaxed mt-2.5 line-clamp-3">
        {dish.description}
      </p>
    </div>
  );
};

DishCard.Footer = function DishCardFooter() {
  const { dish } = useDishCard();
  return (
    <div className="px-5 py-3.5 border-t border-ivory-200/80 flex items-center justify-between text-xs text-farra-muted">
      <span className="inline-flex items-center gap-1.5 font-medium">
        <Users className="w-3.5 h-3.5 text-farra-orange" />
        <span>{dish.serves || "À la carte"}</span>
      </span>
      <span className="font-bold text-farra-ink group-hover:text-farra-orange transition-colors">
        Ver detalhes
      </span>
    </div>
  );
};
