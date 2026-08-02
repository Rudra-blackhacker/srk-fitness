import {
  BadgeCheck,
  Dumbbell,
  ClipboardList,
  Salad,
  HeartHandshake,
  CalendarClock,
} from "lucide-react";
import { Counter, Reveal, SectionHeading } from "./primitives";

const features = [
  {
    icon: BadgeCheck,
    title: "Certified Trainers",
    body: "Coaches who correct your form, track your numbers, and keep you honest — every single session.",
  },
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    body: "Free weights, machines and functional rigs maintained to feel new on your hundredth rep.",
  },
  {
    icon: ClipboardList,
    title: "Customized Plans",
    body: "Your body, your schedule, your goal. Programming built around you — never copy-pasted.",
  },
  {
    icon: Salad,
    title: "Nutrition Guidance",
    body: "Real food, Indian kitchens, practical portions. Fuel that fits the life you already live.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Community",
    body: "No egos, no staring. Just people who show up and quietly make each other better.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Memberships",
    body: "Monthly, quarterly or annual. Train early, train late — your membership bends, not you.",
  },
];

const stats = [
  { to: 100, suffix: "%", label: "Form-first coaching" },
  { to: 7, suffix: "", label: "Days a week open" },
  { to: 8, suffix: "", label: "Training programs" },
  { to: 1, suffix: "", label: "Free trial session" },
];

export function WhyUs() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="bg-electric pointer-events-none absolute top-20 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full opacity-10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why SRK Fitness"
          title={
            <>
              A gym engineered for <span className="text-gradient">results</span>, not
              routines.
            </>
          }
          intro="We built SRK FITNESS in Ashwini Nagar for people who are done starting over. Everything here — the coaching, the floor, the energy — exists to make consistency easy."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07}>
              <article className="group hover-lift relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7">
                <div
                  aria-hidden
                  className="bg-electric absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                />
                <span className="bg-electric relative grid size-12 place-items-center rounded-2xl text-primary-foreground">
                  <f.icon size={20} />
                </span>
                <h3 className="relative mt-6 text-xl font-semibold">{f.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="bg-ink grain mt-16 grid gap-8 rounded-[2rem] px-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-14">
            {stats.map((s) => (
              <div key={s.label} className="relative">
                <p className="font-display text-4xl font-bold text-navy-foreground sm:text-5xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-navy-foreground/65">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
