import { Check } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import { CtaLink } from "./cta-link";

const plans = [
  {
    name: "Monthly",
    tag: "Start light",
    blurb: "Commit to a month and see what changes.",
    perks: ["Full gym access", "Group floor sessions", "Form coaching on the floor"],
  },
  {
    name: "Quarterly",
    tag: "Most chosen",
    blurb: "The window where results become visible.",
    perks: [
      "Everything in Monthly",
      "Fitness assessment & re-test",
      "Customized workout plan",
      "Nutrition guidance",
    ],
    featured: true,
  },
  {
    name: "Annual",
    tag: "All in",
    blurb: "For the version of you that doesn't quit.",
    perks: [
      "Everything in Quarterly",
      "Priority personal training slots",
      "Quarterly plan revisions",
      "Progress tracking reviews",
    ],
  },
];

export function Membership() {
  return (
    <section id="membership" className="bg-wash relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Membership"
          align="center"
          title={
            <>
              Choose your <span className="text-gradient">commitment.</span>
            </>
          }
          intro="Transparent options, no lock-in games. Pricing is shared on your visit or over a quick call — so we can recommend what actually fits your goal."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article
                className={`hover-lift relative flex h-full flex-col rounded-[1.75rem] p-8 ${
                  p.featured
                    ? "bg-ink grain text-navy-foreground shadow-lift"
                    : "border border-border bg-card"
                }`}
              >
                <span
                  className={`eyebrow relative ${p.featured ? "text-cyan" : "text-primary"}`}
                >
                  {p.tag}
                </span>
                <h3 className="font-display relative mt-4 text-3xl font-bold">{p.name}</h3>
                <p
                  className={`relative mt-3 text-sm ${
                    p.featured ? "text-navy-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  {p.blurb}
                </p>
                <ul className="relative mt-7 space-y-3 text-sm">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${p.featured ? "text-lime" : "text-primary"}`}
                      />
                      <span className={p.featured ? "text-navy-foreground/85" : ""}>{perk}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-9 pt-2">
                  <CtaLink
                    href="#contact"
                    variant={p.featured ? "onDark" : "ghost"}
                    className="w-full"
                  >
                    Enquire Now
                  </CtaLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
