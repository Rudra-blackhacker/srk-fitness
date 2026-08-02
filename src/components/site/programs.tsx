import { Reveal, SectionHeading } from "./primitives";
import { CtaLink } from "./cta-link";
import {
  Dumbbell,
  Flame,
  Activity,
  Zap,
  HeartPulse,
  UserRound,
  Sparkles,
  Timer,
} from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    name: "Strength Training",
    desc: "Progressive lifting that adds real, usable strength — plate by plate, week by week.",
  },
  {
    icon: Flame,
    name: "Weight Loss",
    desc: "Sustainable fat loss built on training you enjoy and food you can actually keep eating.",
  },
  {
    icon: Activity,
    name: "Muscle Building",
    desc: "Hypertrophy blocks with tracked volume, so growth is planned instead of hoped for.",
  },
  {
    icon: Zap,
    name: "Functional Training",
    desc: "Move better outside the gym — stairs, sports, kids, long days. Strength that transfers.",
  },
  {
    icon: Timer,
    name: "HIIT",
    desc: "Short, brutal, effective. Maximum conditioning when your calendar has no mercy.",
  },
  {
    icon: HeartPulse,
    name: "Cardio",
    desc: "Heart-rate work that builds stamina and calm — not punishment on a treadmill.",
  },
  {
    icon: UserRound,
    name: "Personal Training",
    desc: "One coach, one plan, full accountability. The fastest route from intention to result.",
  },
  {
    icon: Sparkles,
    name: "General Fitness",
    desc: "New to all this? Start here. Simple habits, clean form, steady confidence.",
  },
];

export function Programs() {
  return (
    <section id="programs" className="bg-wash relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Programs"
            title={
              <>
                Pick your path.
                <br />
                We'll build the plan.
              </>
            }
          />
          <Reveal delay={0.15}>
            <CtaLink href="#contact" variant="ghost">
              Not sure? Talk to a coach
            </CtaLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.06}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift">
                <div
                  aria-hidden
                  className="bg-electric absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                />
                <p.icon
                  size={22}
                  className="text-primary transition-transform duration-500 group-hover:scale-110"
                />
                <div className="mt-10">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
