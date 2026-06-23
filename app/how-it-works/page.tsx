import type { Metadata } from "next";
import { Journey } from "@/components/sections/Journey";
import { Solution } from "@/components/sections/Solution";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Your step-by-step journey investing in tokenized African real estate through RAXUS Protocol.",
};

export default function HowItWorksPage() {
  return (
    <div className="pt-24 md:pt-28">
      <section className="section-padding">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              How RAXUS Works
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              From onboarding to secondary market trading: a transparent,
              blockchain-powered path to African real estate ownership.
            </p>
          </div>
        </div>
      </section>

      <Journey />

      <section className="section-padding section-surface">
        <div className="section-container text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            What Makes RAXUS Different
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
            By denominating all investments in USD and providing an inbuilt
            off-ramping system, RAXUS mitigates currency risk, enabling investors
            to receive returns in their preferred currencies without exposure to
            local exchange volatility.
          </p>
          <div className="mt-8">
            <Button href={SITE.docs} external size="lg">
              Read the Docs
            </Button>
          </div>
        </div>
      </section>

      <Solution />
    </div>
  );
}
