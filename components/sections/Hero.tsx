"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/content";
import { registerGSAP, splitWordsAnimation, prefersReducedMotion } from "@/lib/animations";

const HeroBackground = dynamic(
  () => import("@/components/sections/HeroBackground").then((m) => m.HeroBackground),
  { ssr: false }
);

const PropertyCards = dynamic(
  () => import("@/components/sections/PropertyCards").then((m) => m.PropertyCards),
  { ssr: false }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return;

    if (!prefersReducedMotion()) {
      splitWordsAnimation(headline);

      gsap.to(section.querySelector(".hero-content"), {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 md:pt-28"
    >
      <HeroBackground />
      <div className="section-container relative z-10 hero-content">
        <div className="max-w-3xl">
          <h1
            ref={headlineRef}
            className="font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl xl:text-7xl"
          >
            The On-Chain Access Layer for African Real Estate
          </h1>
          <p className="mt-6 font-heading text-xl text-accent md:text-2xl">
            Tokenized. Transparent. Built for the Diaspora.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
            The global real estate market is valued at over $12 trillion, yet Africa
            represents only 0.15% of this market. RAXUS Protocol changes that:
            fractional ownership, USD-denominated, on-chain.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/how-it-works" size="lg">
              Explore Properties
            </Button>
            <Button href={SITE.docs} variant="secondary" size="lg" external>
              Read the Docs
            </Button>
          </div>
        </div>
        <PropertyCards />
      </div>
    </section>
  );
}
