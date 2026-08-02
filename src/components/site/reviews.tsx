import { Star, Quote } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import { MAP_DIRECTIONS } from "@/lib/site";

const placeholders = [
  { initial: "A", name: "Google reviewer", meta: "Review placeholder" },
  { initial: "B", name: "Google reviewer", meta: "Review placeholder" },
  { initial: "C", name: "Google reviewer", meta: "Review placeholder" },
];

export function Reviews() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Google Reviews"
              title={
                <>
                  Rated by the people who <span className="text-gradient">train here.</span>
                </>
              }
            />
            <Reveal delay={0.12}>
              <div className="glass mt-8 rounded-3xl p-6">
                <div className="flex items-center gap-4">
                  <div className="font-display text-5xl font-bold">—</div>
                  <div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={15} className="fill-lime text-lime" />
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      Rating &amp; review count pending — pulled from Google Business Profile
                    </p>
                  </div>
                </div>
                <a
                  href={MAP_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
                >
                  Read reviews on Google
                </a>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {placeholders.map((r, i) => (
              <Reveal key={r.initial} delay={i * 0.08} className={i === 0 ? "sm:col-span-2" : ""}>
                <article className="hover-lift h-full rounded-3xl border border-border bg-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-electric grid size-10 place-items-center rounded-full text-sm font-bold text-primary-foreground">
                      {r.initial}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.meta}</p>
                    </div>
                    <Quote size={18} className="ml-auto text-primary/40" />
                  </div>
                  <div className="mt-5 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={13} className="fill-lime text-lime" />
                    ))}
                  </div>
                  <div className="mt-4 space-y-2" aria-hidden>
                    <span className="block h-2.5 w-full rounded-full bg-muted" />
                    <span className="block h-2.5 w-11/12 rounded-full bg-muted" />
                    <span className="block h-2.5 w-8/12 rounded-full bg-muted" />
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Verified Google review text will appear here.
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
