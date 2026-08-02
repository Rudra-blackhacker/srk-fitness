import { Reveal, SectionHeading } from "./primitives";
import gymImg from "@/assets/gym-interior.jpg";
import communityImg from "@/assets/community.jpg";

const pillars = [
  { title: "Motivation", body: "Music up, phones down. A floor that pulls the effort out of you." },
  { title: "Consistency", body: "Flexible timings and coaches who notice when you go missing." },
  { title: "Support", body: "Spotters, cues, and encouragement from your first rep onward." },
  { title: "Confidence", body: "Strength you can see in the mirror and feel in every room you enter." },
];

export function MemberExperience() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] shadow-soft">
                <img
                  src={gymImg}
                  alt="Bright modern training floor at SRK Fitness"
                  loading="lazy"
                  width={1408}
                  height={1008}
                  className="h-[22rem] w-full object-cover sm:h-[28rem]"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="glass absolute -right-2 -bottom-10 w-44 overflow-hidden rounded-3xl p-2 sm:-right-8 sm:w-56">
                <img
                  src={communityImg}
                  alt="Group class training together"
                  loading="lazy"
                  width={1408}
                  height={1008}
                  className="h-28 w-full rounded-2xl object-cover sm:h-36"
                />
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Member experience"
              title={
                <>
                  It stops feeling like effort. It starts feeling like{" "}
                  <span className="text-gradient">identity.</span>
                </>
              }
              intro="The first two weeks are about showing up. After that, the gym becomes the best hour of your day."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="hover-lift rounded-2xl border border-border bg-card p-5">
                    <h3 className="font-display text-base font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
