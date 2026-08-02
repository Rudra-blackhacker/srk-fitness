import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, SectionHeading } from "./primitives";
import { CtaLink } from "./cta-link";

const faqs = [
  {
    q: "Do you offer a free trial?",
    a: "Yes. Call us and we'll book a complimentary trial session — train on the floor, meet a coach, and decide only after you've felt the place.",
  },
  {
    q: "Are beginners welcome?",
    a: "Absolutely. A large part of our floor is people who started from zero. You'll be taught the basics properly, at your pace, without judgement.",
  },
  {
    q: "Do you provide personal training?",
    a: "Yes. One-to-one personal training is available with certified trainers, including progress tracking and plan revisions as you improve.",
  },
  {
    q: "Do you create diet plans?",
    a: "We provide practical nutrition guidance built around Indian home food and your daily routine — simple, sustainable, and matched to your training.",
  },
  {
    q: "What are the membership options?",
    a: "Monthly, quarterly and annual memberships are available, with add-on personal training. Share your goal on a quick call and we'll recommend the right fit.",
  },
  {
    q: "Where exactly are you located?",
    a: "H/H-12, 4, Baguihati Main Road, near Samrat Medico, Narayantola East, Ashwini Nagar, Rajarhat, Kolkata 700159 — with directions available in the contact section.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-wash relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="text-gradient">answered.</span>
                </>
              }
              intro="Still unsure? A two-minute call clears everything up."
            />
            <Reveal delay={0.15}>
              <div className="mt-8">
                <CtaLink href="#contact">Talk to us</CtaLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f) => (
                <AccordionItem
                  key={f.q}
                  value={f.q}
                  className="mb-3 rounded-2xl border border-border bg-card px-5 last:border-b"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
