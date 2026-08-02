import { useState } from "react";
import { Reveal, SectionHeading } from "./primitives";
import { CtaLink } from "./cta-link";
import beforeImg from "@/assets/coaching.jpg";
import afterImg from "@/assets/hero.jpg";

export function Transformations() {
  const [pos, setPos] = useState(50);

  return (
    <section id="transformations" className="bg-ink grain relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 size-[24rem] rounded-full bg-cyan opacity-20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Transformations"
          tone="dark"
          align="center"
          title={
            <>
              Every great transformation starts with{" "}
              <span className="text-cyan">one decision.</span>
            </>
          }
          intro="Drag the slider to compare. These are placeholder visuals — your real member results will live here."
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 max-w-4xl">
            <div
              className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-navy-foreground/15 select-none"
            >
              <img
                src={afterImg}
                alt="After transformation placeholder"
                loading="lazy"
                width={1600}
                height={1200}
                className="absolute inset-0 size-full object-cover"
              />
              <img
                src={beforeImg}
                alt="Before transformation placeholder"
                loading="lazy"
                width={1200}
                height={1504}
                className="absolute inset-0 size-full object-cover"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              />

              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-navy-foreground/80"
                style={{ left: `${pos}%` }}
              >
                <span className="glass absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-bold">
                  ↔
                </span>
              </div>

              <span className="glass-dark absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-semibold text-navy-foreground">
                Before
              </span>
              <span className="glass-dark absolute top-4 right-4 rounded-full px-3 py-1.5 text-xs font-semibold text-navy-foreground">
                After
              </span>

              <input
                aria-label="Compare before and after"
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                className="absolute inset-0 size-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="mt-10 text-center">
              <p className="text-lg text-navy-foreground/75">
                The plan works. The equipment works. The coaching works.
                <br className="hidden sm:block" /> All that's missing is your first session.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <CtaLink href="#contact">Start Your Fitness Journey</CtaLink>
                <CtaLink href="#membership" variant="onDark">
                  See Membership
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
