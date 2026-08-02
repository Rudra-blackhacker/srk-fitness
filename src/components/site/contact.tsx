import { MapPin, Phone, MessageCircle, Navigation, Clock } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import { SITE, MAP_EMBED, MAP_DIRECTIONS } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title={
            <>
              Come see the floor. <span className="text-gradient">Then decide.</span>
            </>
          }
          intro="We're on Baguihati Main Road in Ashwini Nagar — easy to reach, easier to keep coming back to."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-border bg-card p-8">
              <div>
                <h3 className="font-display text-2xl font-bold">{SITE.name}</h3>
                <div className="mt-6 flex gap-3 text-sm text-muted-foreground">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                  <address className="not-italic leading-relaxed">
                    {SITE.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <div className="mt-5 flex items-center gap-3 text-sm">
                  <Phone size={18} className="shrink-0 text-primary" />
                  <a href={SITE.phoneHref} className="font-semibold hover:text-primary">
                    {SITE.phone}
                  </a>
                </div>
                <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock size={18} className="shrink-0 text-primary" />
                  Open 7 days a week — morning &amp; evening batches
                </div>
              </div>

              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                <a
                  href={SITE.phoneHref}
                  className="bg-electric glow-cta inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary px-4 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <a
                  href={MAP_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary px-4 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  <Navigation size={15} /> Directions
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="h-full overflow-hidden rounded-[1.75rem] border border-border shadow-soft">
              <iframe
                title="SRK Fitness location on Google Maps"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[24rem] w-full lg:h-full lg:min-h-[26rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
