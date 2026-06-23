import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SITE } from "@/lib/content";
import { Shield, Target, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about RAXUS Protocol's mission to democratize African real estate through blockchain tokenization.",
};

const VALUES = [
  {
    icon: Target,
    title: "Mission-Driven",
    description:
      "Democratize access to African real estate, mitigate investment barriers, and unlock liquidity for diaspora and global investors.",
  },
  {
    icon: Shield,
    title: "Security First",
    description:
      "Immutable blockchain records, smart contract automation, and KYC/AML compliance at every layer.",
  },
  {
    icon: Users,
    title: "Diaspora-Focused",
    description:
      "Tailored to connect African diaspora investors with emerging opportunities across Nigeria, Kenya, South Africa, and beyond.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "Fractional ownership, USD-denominated investments, and secondary market liquidity powered by blockchain.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-28">
      <section className="section-padding">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              About RAXUS Protocol
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              RAXUS Protocol addresses the challenges diaspora investors face by
              creating a blockchain-powered platform for African real estate
              tokenization, offering fractional ownership, transparent governance,
              and seamless access to high-growth markets.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title}>
                  <div className="icon-surface flex h-10 w-10 items-center justify-center rounded-lg">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding section-surface">
        <div className="section-container">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            Key Features
          </h2>
          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            {[
              "Real Estate Tokenization: Fractional ownership of African properties, unlocking access to high-value projects with lower capital requirements.",
              "USD-Denominated Investments & Off-Ramping: Stable investment reference and flexible withdrawal into local currencies.",
              "Blockchain Transparency & Governance: Immutable records, automated revenue distribution, and on-chain voting for investor decision-making.",
              "Secondary Market Liquidity: Token trading for real-time liquidity in traditionally illiquid real estate assets.",
              "Diaspora-Focused Strategy: Tailored to connect African diaspora investors with emerging opportunities across Nigeria, Kenya, South Africa, and beyond.",
            ].map((feature) => (
              <div
                key={feature}
                className="flex gap-4 rounded-card border border-border bg-bg-card p-4"
              >
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <p className="text-sm text-text-secondary md:text-base">
                  {feature}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href={SITE.docs} external>
              Read Full Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
