import Link from "next/link";
import { Globe, Twitter, Linkedin, Send, Mail } from "lucide-react";
import { FOOTER_LINKS, SITE } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";

const SOCIAL_ICONS = {
  Website: Globe,
  "Twitter/X": Twitter,
  LinkedIn: Linkedin,
  Telegram: Send,
  Email: Mail,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-card">
      <div className="section-container section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo size="lg" />
            <p className="mt-4 max-w-xs text-sm text-text-secondary">
              {SITE.tagline}. Tokenized. Transparent. Built for the Diaspora.
            </p>
            <div className="mt-6 flex gap-4">
              {FOOTER_LINKS.Community.filter(
                (l): l is typeof l & { external: true } => "external" in l && l.external
              ).map((link) => {
                const Icon =
                  SOCIAL_ICONS[link.label as keyof typeof SOCIAL_ICONS] ?? Globe;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-300 hover:border-accent hover:text-accent"
                    aria-label={link.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
              <a
                href={`mailto:${SITE.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-300 hover:border-accent hover:text-accent"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-heading text-sm font-semibold text-text-primary">
                {category}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-text-secondary transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-text-secondary transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-text-secondary">
            © 2025 RAXUS Protocol. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary">
            Built on{" "}
            <a
              href="https://solana.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Solana
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
