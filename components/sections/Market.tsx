"use client";

import { useEffect, useRef } from "react";
import { MARKET_STATS } from "@/lib/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { registerGSAP, prefersReducedMotion } from "@/lib/animations";
import { gsap } from "gsap";

export function Market() {
  const mapRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    registerGSAP();
    const map = mapRef.current;
    if (!map || prefersReducedMotion()) return;

    gsap.from(map.querySelectorAll(".connection-line"), {
      strokeDashoffset: 200,
      duration: 2,
      stagger: 0.3,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: map,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section className="section-padding relative z-10 bg-bg-dark">
      <div className="section-container">
        <h2 className="text-center font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
          The Opportunity Is Enormous
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_STATS.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.suffix === "%" ? 2 : 0}
              label={stat.label}
            />
          ))}
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl">
          <svg
            ref={mapRef}
            viewBox="0 0 800 400"
            className="w-full text-text-secondary opacity-80"
            aria-hidden="true"
          >
            <ellipse
              cx="420"
              cy="220"
              rx="80"
              ry="100"
              fill="none"
              stroke="currentColor"
              className="text-primary"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <text x="400" y="230" fill="currentColor" fontSize="12" textAnchor="middle">
              Africa
            </text>

            {[
              { x1: 150, y1: 120, x2: 360, y2: 180, label: "UK" },
              { x1: 100, y1: 160, x2: 340, y2: 200, label: "US" },
              { x1: 120, y1: 100, x2: 380, y2: 160, label: "Canada" },
            ].map((line, i) => (
              <g key={i}>
                <line
                  className="connection-line text-accent"
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="200"
                  strokeDashoffset="200"
                  opacity="0.7"
                />
                <circle cx={line.x1} cy={line.y1} r="4" fill="currentColor" className="text-accent" />
                <text x={line.x1 - 10} y={line.y1 - 10} fill="currentColor" fontSize="10">
                  {line.label}
                </text>
              </g>
            ))}

            {[
              { cx: 380, cy: 200, label: "Nigeria" },
              { cx: 450, cy: 240, label: "Kenya" },
              { cx: 420, cy: 280, label: "S. Africa" },
            ].map((point) => (
              <g key={point.label}>
                <circle cx={point.cx} cy={point.cy} r="5" fill="currentColor" className="text-primary" />
                <text x={point.cx + 10} y={point.cy + 4} fill="currentColor" fontSize="10">
                  {point.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
