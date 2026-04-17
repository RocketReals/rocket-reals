"use client";

import { useState } from "react";
import { BrainCircuit, Fingerprint, MapPin } from "lucide-react";

const ITEM_ICONS = [
  <BrainCircuit key="brain" size={28} strokeWidth={1.5} />,
  <Fingerprint  key="finger" size={28} strokeWidth={1.5} />,
  <MapPin       key="map"    size={28} strokeWidth={1.5} />,
];

interface WhyCarouselProps {
  items: string[];
}

export function WhyCarousel({ items }: WhyCarouselProps) {
  // Track item đang được touch/hover để hiện icon trên mobile
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="w-full">
      <div
        className={`
          flex gap-4
          md:flex-row md:flex-nowrap
          overflow-x-auto md:overflow-x-visible
          scroll-smooth snap-x snap-mandatory
          [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          pb-2 md:pb-0
          py-5 px-4
        `}
      >
        {items.map((text, i) => {
          const isActive = activeIndex === i;
          return (
            <div
              key={i}
              // Desktop: group hover | Mobile: touch active
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              onTouchStart={() => setActiveIndex(i)}
              onTouchEnd={() => setActiveIndex(null)}
              onTouchCancel={() => setActiveIndex(null)}
              className={`
                hover:shadow-xl
                group shrink-0 snap-start
                w-[80vw] md:w-0 md:flex-1
                p-5 rounded-lg
                transition-all duration-200
                cursor-pointer
                ${isActive
                  ? " ring-neutral-700 ring-2 shadow-2xl"
                  : "shadow-md ring-neutral-200 ring"
                }
              `}
            >
              {/* Badge: flip số ↔ icon */}
              <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-black text-green-500 mb-3 overflow-hidden">
                {/* Số */}
                <span
                  className="absolute inset-0 flex items-center justify-center text-2xl font-bold transition-all duration-300 ease-in-out"
                  style={{
                    opacity:   isActive ? 0 : 1,
                    transform: isActive ? "translateY(-12px) scale(0.75)" : "translateY(0) scale(1)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Icon */}
                <span
                  className="absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out"
                  style={{
                    opacity:   isActive ? 1 : 0,
                    transform: isActive ? "translateY(0) scale(1)" : "translateY(12px) scale(1.2)",
                  }}
                >
                  {ITEM_ICONS[i]}
                </span>
              </span>

              <p className="m-0 text-black text-base md:text-lg font-medium leading-relaxed">
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
