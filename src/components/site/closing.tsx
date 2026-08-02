import { motion } from "framer-motion";
import { Dumbbell, Instagram, Facebook, MapPin } from "lucide-react";
import { Reveal } from "./primitives";
import { CtaLink } from "./cta-link";
import { SITE, MAP_DIRECTIONS } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="px-3 pb-16 sm:px-6">
      <Reveal>
        <div className="bg-ink grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-20 text-center sm:px-12 sm:py-28">
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="bg-electric pointer-events-none absolute -bottom-32 left-1/2 size-[34rem] -translate-x-1/2 rounded-full blur-3xl"
          />
          <div className="relative">
            <h2 className="font-display mx-auto max-w-3xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[0.95] font-bold text-navy-foreground">
              Your strongest self <span className="text-cyan">starts today.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/70">
              Take the first step toward a healthier, stronger, and more confident life.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <CtaLink href={SITE.phoneHref}>Book Your Free Trial</CtaLink>
              <CtaLink href={SITE.whatsapp} variant="onDark" target="_blank" rel="noreferrer">
                WhatsApp Us
              </CtaLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="bg-electric grid size-9 place-items-center rounded-full text-primary-foreground">
                <Dumbbell size={17} />
              </span>
              <span className="font-display text-base font-bold">
                SRK<span className="text-primary"> FITNESS</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A premium fitness club in Rajarhat, Kolkata built for transformation — not
              transactions.
            </p>
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Quick Links</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Programs", href: "#programs" },
                { label: "Membership", href: "#membership" },
                { label: "Contact", href: "#contact" },
                { label: "FAQ", href: "#faq" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted-foreground hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Follow</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Instagram size={15} /> Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <Facebook size={15} /> Facebook
                </a>
              </li>
              <li>
                <a
                  href={MAP_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <MapPin size={15} /> Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Visit</p>
            <address className="mt-4 text-sm leading-relaxed text-muted-foreground not-italic">
              {SITE.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              href={SITE.phoneHref}
              className="mt-3 inline-block text-sm font-semibold hover:text-primary"
            >
              {SITE.phone}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} SRK FITNESS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
