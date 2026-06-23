"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Building2, Home, Landmark } from "lucide-react";
import { registerGSAP, prefersReducedMotion } from "@/lib/animations";

const cards = [
  { icon: Building2, title: "Lagos Tower", value: "$2.4M", yield: "8.2%" },
  { icon: Home, title: "Nairobi Residences", value: "$1.8M", yield: "7.5%" },
  { icon: Landmark, title: "Accra Commercial", value: "$3.1M", yield: "9.1%" },
];

export function PropertyCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;

    gsap.from(container.children, {
      y: 100,
      opacity: 0,
      rotation: () => Math.random() * 10 - 5,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      delay: 0.5,
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block xl:-right-8"
    >
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="card-base pointer-events-auto mb-4 w-64 transition-transform duration-300 hover:rotate-1 hover:scale-105"
            style={{ transform: `translateX(${i * 20}px) rotate(${i * 3 - 3}deg)` }}
          >
            <div className="flex items-center gap-3">
              <div className="icon-surface flex h-10 w-10 items-center justify-center rounded-lg">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-heading text-sm font-semibold">{card.title}</p>
                <p className="text-xs text-text-secondary">
                  {card.value} · {card.yield} yield
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
