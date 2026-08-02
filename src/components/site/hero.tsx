import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Dumbbell, Users, ShieldCheck, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { CtaLink } from "./cta-link";

const floatStats = [
  { icon: Dumbbell, label: "Premium Equipment", note: "Built for real progress" },
  { icon: ShieldCheck, label: "Expert Trainers", note: "Certified, hands-on coaching" },
  { icon: Users, label: "Supportive Community", note: "Rajarhat's strongest crew" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="bg-wash relative overflow-hidden pt-32 pb-16 sm:pt-40">
      {/* floating gradient orbs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -26, 0], x: [0, 14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="bg-electric pointer-events-none absolute -top-24 -left-24 size-[26rem] rounded-full opacity-25 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 -right-20 size-[22rem] rounded-full bg-cyan opacity-30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <Star size={13} className="fill-lime text-lime" />
            Rajarhat · Ashwini Nagar · Kolkata
          </motion.div>

          <h1 className="mt-7 text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.9] font-bold">
            {["Transform", "Your Body."].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-gradient block"
            >
              Transform Your Life.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Expert coaching, modern equipment, and a motivating environment designed to help you
            achieve lasting results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <CtaLink href="#contact">Book Your Free Trial</CtaLink>
            <CtaLink href="#programs" variant="ghost">
              Explore Programs
            </CtaLink>
          </motion.div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {floatStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 + i * 0.1 }}
                className="glass hover-lift rounded-2xl p-4"
              >
                <s.icon size={18} className="text-primary" />
                <p className="mt-3 text-sm font-semibold">{s.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div style={{ opacity: fade }} className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-lift">
            <motion.img
              style={{ y: imgY }}
              src={heroImg}
              width={1600}
              height={1200}
              alt="Member training with dumbbells inside SRK Fitness in Kolkata"
              className="h-[30rem] w-full scale-110 object-cover sm:h-[38rem]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="glass absolute -bottom-6 left-4 rounded-3xl p-5 sm:left-8"
          >
            <p className="font-display text-3xl font-bold">1:1</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Coaching attention
              <br />
              from day one
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
