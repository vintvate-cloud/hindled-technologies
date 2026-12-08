import { motion, useScroll, useSpring } from "framer-motion";
import { useMeta } from "../hooks/use-meta";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TechPage() {
  useMeta({
    title: "Technology — HINDLED Technologies Engineering",
    description:
      "Optics, thermal architecture, drivers, control protocols and solar autonomy. The engineering behind HINDLED Technologies.",
  });

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });

  const pillars = [
    {
      n: "01",
      t: "Precision Optics",
      d: "Custom-cast PMMA lenses delivering beam angles from 10° to 120°, with FT6 and P-series asymmetric distributions for spill-critical environments.",
    },
    {
      n: "02",
      t: "Thermal Architecture",
      d: "Die-cast aluminium heat pathways engineered for continuous output at ambient temperatures up to 50°C — preserving lumen maintenance beyond L90/B10 at 100,000h.",
    },
    {
      n: "03",
      t: "Driver Platform",
      d: "Flicker-free constant-current drivers with surge protection to 20kV. DALI-2, DMX512, and 0–10V integration for broadcast and architectural control.",
    },
    {
      n: "04",
      t: "Solar Autonomy",
      d: "HPBC photovoltaics paired with LiFePO₄ banks rated for 3000+ cycles. Onboard MPPT, smart dimming, and bird-spike protection.",
    },
    {
      n: "05",
      t: "Modular Service",
      d: "Tool-free module replacement on flagship FL07 keeps stadiums lit during maintenance windows. Independent driver-per-module redundancy.",
    },
    {
      n: "06",
      t: "Ingress & Impact",
      d: "Tested to IP66 and IK10. Salt-fog, vibration, monsoon and UV cycles validated against IEC 60598.",
    },
  ];

  const standards = [
    "IEC 60598",
    "ENEC",
    "CE / UKCA",
    "RoHS",
    "FCC",
    "IES TM-30",
    "DALI-2 DiiA",
    "IDA Dark-Sky",
  ];

  return (
    <div className="overflow-x-clip">
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-signal origin-left z-40 pointer-events-none will-change-transform"
      />

      <section className="bg-paper pt-28 sm:pt-36 lg:pt-40 pb-10 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="text-mono mb-4 sm:mb-8 text-ink/60"
          >
            — Discipline / Technology
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: SMOOTH_EASE }}
            className="text-display text-ink text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.04] font-bold will-change-transform transform-gpu"
          >
            INTELLIGENT
            <br />
            <span className="text-signal block mt-2 sm:mt-5">ILLUMINATION.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: SMOOTH_EASE }}
            className="mt-5 sm:mt-8 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink/75 will-change-transform transform-gpu"
          >
            Every HINDLED Technologies luminaire is the sum of six engineering disciplines working in concert.
            Below: the systems behind the performance.
          </motion.p>
        </div>
      </section>

      <section className="bg-paper pb-14 sm:pb-24 lg:pb-32 overflow-x-clip">
        <div className="mx-auto grid max-w-[1600px] gap-px bg-border px-0 md:grid-cols-2">
          {pillars.map((p, i) => {
            const fromLeft = i % 2 === 0;
            return (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, x: fromLeft ? -32 : 32, y: 14, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.14 }}
                transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease: SMOOTH_EASE }}
                whileTap={{ scale: 0.985 }}
                className="group relative bg-paper px-5 py-8 sm:p-10 lg:p-16 will-change-transform transform-gpu"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-mono text-signal font-bold text-sm sm:text-base">{p.n}</span>
                  <span className="text-mono text-ink/40 text-[11px] sm:text-sm">PILLAR</span>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: SMOOTH_EASE }}
                  className="mt-4 h-[2px] w-10 bg-signal/60 origin-left rounded-full"
                />
                <h2 className="text-display mt-4 sm:mt-5 text-[1.5rem] leading-tight text-ink sm:text-3xl lg:text-4xl font-bold group-hover:text-signal transition-colors duration-300">
                  {p.t}
                </h2>
                <p className="mt-3 sm:mt-4 max-w-md text-[15px] sm:text-sm lg:text-base leading-relaxed text-ink/75">{p.d}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink py-14 sm:py-24 lg:py-32 text-paper overflow-x-clip">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="text-display text-[2.1rem] sm:text-5xl lg:text-6xl leading-[1] sm:leading-[0.95] font-bold will-change-transform transform-gpu"
          >
            STANDARDS WE
            <br />
            <span className="text-signal">EXCEED.</span>
          </motion.h2>
          <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-10 lg:grid-cols-4">
            {standards.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: SMOOTH_EASE }}
                className="relative pt-4 will-change-transform transform-gpu"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: (i % 4) * 0.06 + 0.08, ease: SMOOTH_EASE }}
                  className="absolute top-0 left-0 right-0 h-[1px] bg-paper/20 origin-left"
                />
                <div className="text-mono text-paper/60 text-[11px] sm:text-sm">Certified</div>
                <div className="text-display mt-1.5 sm:mt-2 text-xl sm:text-2xl break-words">{s}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
