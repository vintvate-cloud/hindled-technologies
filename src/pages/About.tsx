import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { useMeta } from "../hooks/use-meta";
import { leadershipTeam } from "@/assets/products";
import { CheckCircle2 } from "lucide-react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function LeadershipCard({
  member,
  index,
}: {
  member: (typeof leadershipTeam)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });
  const imgY = useTransform(smoothProgress, [0, 1], ["-3.5%", "3.5%"]);
  const cardScale = useTransform(smoothProgress, [0, 0.25, 0.8, 1], [0.97, 1, 1, 0.985]);

  return (
    <div ref={cardRef} className="space-y-5 sm:space-y-8">
      {/* Individual Header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: SMOOTH_EASE }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 pb-1 sm:pb-4 will-change-transform transform-gpu"
      >
        <div>
          <span className="text-mono text-xs uppercase tracking-widest text-signal font-bold block mb-1">
            — {member.categoryTag}
          </span>
          <h3 className="text-display text-xl sm:text-2xl md:text-3xl font-bold text-ink">
            {member.headline}
          </h3>
        </div>
        <p className="max-w-lg text-sm text-ink/70 font-normal leading-relaxed">
          {member.subhead}
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        style={{ scale: cardScale }}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ duration: 0.7, ease: SMOOTH_EASE }}
        className="rounded-[24px] sm:rounded-[36px] bg-stone border border-ink/15 p-4 sm:p-8 lg:p-14 shadow-md sm:shadow-lg grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center will-change-transform transform-gpu"
      >
        {/* Photo Container */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, delay: 0.08, ease: SMOOTH_EASE }}
          className={`md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left will-change-transform transform-gpu ${
            index % 2 === 1 ? "lg:order-2" : ""
          }`}
        >
          <div className="w-full max-w-[440px] flex flex-col gap-3 sm:gap-4">
            <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[460px] lg:h-[580px] rounded-[20px] sm:rounded-[32px] overflow-hidden border-2 border-ink/20 shadow-2xl bg-paper group">
              <motion.img
                src={member.image}
                alt={member.name}
                style={{ y: imgY, scale: 1.07 }}
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 will-change-transform transform-gpu"
              />
            </div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.15, ease: SMOOTH_EASE }}
              className="w-full text-center font-mono text-[11px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider sm:tracking-widest bg-paper text-ink py-2.5 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl border border-ink/15 shadow-sm"
            >
              {member.experienceYears} Industry Leadership
            </motion.span>
          </div>
        </motion.div>

        {/* Biography & Impact */}
        <div
          className={`md:col-span-7 space-y-5 sm:space-y-8 flex flex-col justify-between px-1 sm:px-0 ${
            index % 2 === 1 ? "lg:order-1" : ""
          }`}
        >
          <div className="space-y-4 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1, ease: SMOOTH_EASE }}
              className="will-change-transform transform-gpu"
            >
              <span className="text-mono text-xs font-bold uppercase tracking-widest text-signal block mb-2">
                — BIOGRAPHY &amp; IMPACT
              </span>
              <h4 className="font-display text-[1.6rem] sm:text-3xl lg:text-4xl leading-tight font-bold text-ink tracking-tight">
                {member.name}
              </h4>
              <p className="text-xs sm:text-sm text-signal font-mono font-bold tracking-wider uppercase mt-2">
                {member.title}
              </p>
            </motion.div>

            {/* Editorial Bio Quote */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.16, ease: SMOOTH_EASE }}
              className="border-l-3 border-signal pl-4 sm:pl-5 py-1 will-change-transform transform-gpu"
            >
              <p className="text-[15px] sm:text-base lg:text-lg text-ink/80 font-normal leading-relaxed">
                "{member.bio}"
              </p>
            </motion.div>

            {/* Highlights Pill Badges */}
            <div className="pt-4 border-t border-ink/10">
              <span className="text-mono text-[10px] uppercase tracking-wider text-ink/50 font-bold block mb-3">
                CORE LEADERSHIP PILLARS
              </span>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {member.highlights.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: 0.18 + i * 0.06, ease: SMOOTH_EASE }}
                    className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-semibold bg-paper text-ink px-3 sm:px-3.5 py-1.5 rounded-xl border border-ink/10 shadow-xs will-change-transform transform-gpu"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-signal" />
                    {h}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AboutPage() {
  useMeta({
    title: "About — HINDLED Technologies",
    description:
      "A professional outdoor lighting manufacturer engineering luminaires for the most demanding infrastructure venues.",
  });

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });

  return (
    <>
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-signal origin-left z-40 pointer-events-none will-change-transform"
      />

      <section className="bg-paper pt-28 pb-10 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="text-mono mb-4 sm:mb-8 text-ink/60"
          >
            — Studio / About
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: SMOOTH_EASE }}
            className="text-display text-ink text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.06] font-bold [word-spacing:0.08em] sm:[word-spacing:0.12em] tracking-tight will-change-transform transform-gpu"
          >
            WE DON'T MAKE
            <br />
            FIXTURES. WE
            <br />
            <span className="text-signal block mt-2 sm:mt-4">SHAPE LIGHT.</span>
          </motion.h1>
        </div>
      </section>

      <section className="bg-paper pb-14 sm:pb-20 lg:pb-32">
        <div className="mx-auto grid max-w-[1600px] gap-3 sm:gap-10 lg:gap-16 px-5 sm:px-6 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="lg:col-span-5"
          >
            <div className="text-mono text-ink/50 text-xs uppercase tracking-widest font-bold">Manifesto</div>
          </motion.div>
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, ease: SMOOTH_EASE }}
              className="text-display text-[1.6rem] sm:text-4xl leading-tight text-ink lg:text-5xl font-bold will-change-transform transform-gpu"
            >
              Light is infrastructure. We engineer it like aerospace, every optic, driver, vertical PV module, and
              housing tested against the environments most manufacturers retreat from.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
              className="mt-5 sm:mt-8 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink/75 font-normal will-change-transform transform-gpu"
            >
              From high-performance sports stadiums to off-grid 360° solar smart poles, HINDLED Technologies ships luminaires that perform
              when the lights matter most. Operating 100% without electricity on solar platforms with zero maintenance overheads.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="bg-stone py-12 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 px-5 sm:px-6 lg:grid-cols-4 lg:px-10">
          {[
            { v: "125+", l: "Years Combined Leadership" },
            { v: "100%", l: "Solar Grid Autonomy" },
            { v: "360K", l: "Lumens Peak Output" },
            { v: "21", l: "Engineered Platforms" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: SMOOTH_EASE }}
              className="will-change-transform transform-gpu"
            >
              <div className="text-display text-[2.25rem] sm:text-6xl lg:text-7xl leading-none font-bold text-ink">{s.v}</div>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.12, ease: SMOOTH_EASE }}
                className="mt-2.5 h-[2px] w-10 bg-signal/60 origin-left rounded-full"
              />
              <div className="text-mono mt-2 text-ink/60 text-[10px] sm:text-xs uppercase tracking-wider font-bold leading-snug">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership & Technical Advisory Section */}
      <section className="bg-paper text-ink pt-14 pb-14 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10 space-y-10 sm:space-y-16 lg:space-y-24">
          {/* Main Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="pb-0 sm:pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 will-change-transform transform-gpu"
          >
            <div>
              <span className="text-mono text-xs uppercase tracking-widest text-signal font-bold block mb-2">
                — EXECUTIVE LEADERSHIP &amp; TECHNICAL MASTERY
              </span>
              <h2 className="text-display text-ink text-[1.75rem] sm:text-4xl lg:text-[2.75rem] leading-[1.02] tracking-[-0.03em] font-bold">
                Guided by Over <span className="text-signal">125+ Years</span> of Combined Expertise.
              </h2>
            </div>
            <p className="max-w-xl lg:max-w-md text-[15px] sm:text-sm text-ink/75 font-normal leading-relaxed">
              Decades of veteran leadership in strategic infrastructure consulting, advanced R&amp;D, product engineering, and PSU execution.
            </p>
          </motion.div>

          {/* Leadership Profiles Sequential Showcase */}
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {leadershipTeam.map((member, index) => (
              <LeadershipCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="text-display text-ink text-[2rem] sm:text-5xl leading-[1] sm:leading-[0.95] font-bold will-change-transform transform-gpu"
          >
            VENUES WE'VE LIT.
          </motion.h2>
        </div>
      </section>
    </>
  );
}
