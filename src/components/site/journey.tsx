import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, SectionHeading } from "./primitives";

const steps = [
  {
    title: "Book a Free Trial",
    body: "One call, one visit. Walk the floor, feel the energy, no pressure to sign anything.",
  },
  {
    title: "Meet Your Trainer",
    body: "Tell us your goal, your history, your schedule. We listen before we prescribe.",
  },
  {
    title: "Personal Fitness Assessment",
    body: "Movement, strength and body composition — a real baseline instead of guesswork.",
  },
  {
    title: "Customized Plan",
    body: "Training split, progression and nutrition mapped to the life you actually live.",
  },
  {
    title: "Achieve Your Goals",
    body: "Show up. Get measured. Watch the numbers — and your confidence — climb.",
  },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 65%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Your fitness journey"
          title={
            <>
              Five steps. <span className="text-gradient">Zero confusion.</span>
            </>
          }
          intro="From your first walk-in to your best-ever lift, here's exactly how it goes."
          align="center"
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-2xl pl-6 sm:pl-0">
          <div className="absolute top-2 bottom-2 left-6 w-px bg-border sm:left-7" />
          <motion.div
            style={{ height }}
            className="bg-electric absolute top-2 left-6 w-px sm:left-7"
          />

          <ol className="space-y-8">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={0.04 * i}>
                <li className="relative flex items-start gap-6 sm:gap-8">
                  <span className="bg-electric glow-cta font-display relative z-10 grid size-12 shrink-0 place-items-center rounded-full text-base font-bold text-primary-foreground sm:size-14">
                    {i + 1}
                  </span>
                  <div className="hover-lift flex-1 rounded-3xl border border-border bg-card p-6">
                    <h3 className="text-lg font-semibold sm:text-xl">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
