import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SITE } from "@/lib/content";
import { Globe, Mail, Send, Twitter, Linkedin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with RAXUS Protocol. Join the community, ask questions, or explore partnership opportunities.",
};

const CHANNELS = [
  {
    icon: Globe,
    label: "Website",
    value: "www.raxusprotocol.xyz",
    href: SITE.social.website,
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    value: "@Raxusprotocol",
    href: SITE.social.twitter,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "RAXUS Protocol",
    href: SITE.social.linkedin,
  },
  {
    icon: Send,
    label: "Telegram",
    value: "RAXUS Marketplace",
    href: SITE.social.telegram,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-28">
      <section className="section-padding">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              Get in Touch
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Join the RAXUS community, explore investment opportunities, or
              reach out for partnership inquiries.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.label !== "Email" ? "_blank" : undefined}
                  rel={channel.label !== "Email" ? "noopener noreferrer" : undefined}
                  className="group"
                >
                  <Card className="h-full text-center">
                    <div className="icon-surface mx-auto flex h-12 w-12 items-center justify-center rounded-full transition-colors group-hover:bg-accent-muted">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold">
                      {channel.label}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {channel.value}
                    </p>
                  </Card>
                </a>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Button href={SITE.docs} external size="lg">
              Read the Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
