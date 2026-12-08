import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featured, catalogue } from "@/assets/products";
import { useContactDrawer } from "../components/ContactDrawer";
import { useMeta } from "../hooks/use-meta";
import { SolarArchitectureAnimation } from "../components/SolarArchitectureAnimation";
import { FeaturedProductsSection } from "../components/FeaturedProductsSection";
import { EditorialPreloader } from "../components/EditorialPreloader";
import { ZapOff, Sun, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Radio, ChevronLeft, ChevronRight } from "lucide-react";

import { HeroSolarLight } from "../components/HeroSolarLight";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    // The in-view trigger lives on the (always visible) clipping wrapper; the inner
    // line was being clipped while hidden, so it never counted as "in view" and
    // stayed invisible, leaving an empty gap (very noticeable on phones).
    <motion.div
      className="overflow-hidden py-1"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.div
        variants={{
          hidden: { y: "105%", opacity: 0.2 },
          shown: { y: "0%", opacity: 1 },
        }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className="will-change-transform transform-gpu"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function IndexPage() {
  useMeta({
    title: "HINDLED Technologies — 360° Solar & Infrastructure Lighting Solutions",
    description: "Lighting consultant & solution provider: 360° Solar Smart Poles, Stadium Floodlights, CCTV Solar Security, Industrial High-Bays, and Custom Off-Grid Lighting without electricity.",
  });

  const [heroReady, setHeroReady] = useState(false);
  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <EditorialPreloader onComplete={handlePreloaderComplete} />
      <HeroSolarLight isReady={heroReady} />
      <Philosophy />
      <SolarArchitectureAnimation />
      <FeaturedProductsSection />

      <About />
      <Stats />
      <FAQ />
      <Closer />
    </>
  );
}

/* ============================================================ PHILOSOPHY / VALUE PROPOSITION */
function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { openDrawer } = useContactDrawer();

  useEffect(() => {
    if (!titleRef.current) return;
    const ctx = gsap.context(() => {
      const words = titleRef.current!.querySelectorAll(".phil-word");
      gsap.from(words, {
        yPercent: 110,
        stagger: 0.08,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const lines = [
    "Engineered for",
    "pure solar lighting.",
    "Zero electric bills.",
  ];

  const tenets = [
    {
      n: "01",
      icon: Sun,
      k: "100% Solar-Powered Freedom",
      v: "Eliminates monthly electricity bills completely. High-efficiency vertical solar cells absorb sunlight from every angle to power your lighting completely free from the electric grid.",
      tag: "Zero Electricity Bills · Off-Grid",
    },
    {
      n: "02",
      icon: Sparkles,
      k: "Brilliant All-Night Illumination",
      v: "Engineered for high-output, glare-free illumination from dusk until dawn. High-capacity battery storage delivers dependable light even during consecutive rainy or overcast days.",
      tag: "Dusk-to-Dawn Automation · Multi-Day Backup",
    },
    {
      n: "03",
      icon: ShieldCheck,
      k: "Complete Turnkey Solutions",
      v: "We act as your lighting partner from start to finish — assessing your site, calculating exact lux requirements, and delivering custom solar poles built to withstand extreme climates.",
      tag: "Custom Pole Design · Turnkey Projects",
    },
  ];

  return (
    <section ref={sectionRef} className="relative bg-paper py-14 sm:py-20 md:py-24 lg:py-44 overflow-x-clip">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">

        {/* Subtle Category Badge */}
        <div className="mb-5 sm:mb-6 flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-signal shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="font-sans text-xs sm:text-[13px] uppercase tracking-wider text-signal font-bold">
            Solar Infrastructure Illumination
          </span>
        </div>

        {/* Proportionate, Bold, Dark & Visible Headline */}
        <h2
          ref={titleRef}
          className="text-display text-ink text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] sm:leading-[1.06] tracking-[-0.03em] font-extrabold max-w-5xl"
        >
          {lines.map((line, i) => (
            <div key={i} className="overflow-hidden pb-1.5 sm:pb-2.5 pt-0.5">
              <span className="phil-word inline-block">{line}</span>
            </div>
          ))}
        </h2>

        {/* 3 Premium Glassmorphic Feature Cards with Micro-Animations */}
        <div className="mt-10 sm:mt-14 lg:mt-20 grid gap-4 sm:gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tenets.map((b, i) => (
            <motion.div
              key={b.k}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
              whileTap={{ scale: 0.985 }}
              className={`group relative flex flex-col justify-between rounded-3xl bg-white/85 sm:bg-white/80 sm:backdrop-blur-md p-6 sm:p-8 lg:p-9 ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""} border border-ink/10 hover:border-signal/50 hover:shadow-2xl hover:shadow-signal/10 transition-all shadow-sm overflow-hidden will-change-transform transform-gpu`}
            >
              {/* Animated Top Laser Hairline */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, delay: i * 0.08 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-signal/70 to-transparent origin-center"
              />

              {/* Lightweight static glow on mobile; animated solar bloom on sm+ */}
              <div className="sm:hidden absolute -right-12 -top-12 w-36 h-36 rounded-full bg-signal/10 blur-2xl pointer-events-none" />
              <motion.div
                animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.95, 1.08, 0.95] }}
                transition={{ duration: 4.5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute -right-16 -top-16 w-52 h-52 rounded-full bg-signal/15 blur-[70px] opacity-0 group-hover:opacity-100 pointer-events-none"
              />

              <div className="relative z-10">
                {/* Top Header: Clean SVG Icon on Right */}
                <div className="flex items-center justify-end mb-4 sm:mb-6 lg:mb-8">
                  {/* Circular SVG Icon Container */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3.2 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-100/90 border border-ink/10 flex items-center justify-center text-signal sm:text-ink/75 group-hover:text-signal group-hover:border-signal/30 group-hover:bg-signal/10 transition-colors shadow-xs"
                  >
                    <b.icon className="w-4.5 h-4.5 sm:w-5 sm:h-5 stroke-[1.75]" />
                  </motion.div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-ink font-bold tracking-tight group-hover:text-signal transition-colors duration-300">
                  {b.k}
                </h3>
                <p className="mt-3 sm:mt-4 text-[15px] sm:text-base lg:text-lg leading-relaxed text-ink/80 font-medium">
                  {b.v}
                </p>
              </div>

              {/* Bottom Tag Bar with Interactive Accent */}
              <div className="relative z-10 mt-6 lg:mt-8 pt-4 lg:pt-5 border-t border-ink/10 flex items-center justify-between text-xs sm:text-sm font-sans font-bold text-ink/70 group-hover:text-ink transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-signal/70 group-hover:bg-signal group-hover:scale-125 transition-all" />
                  <span>{b.tag}</span>
                </div>
                <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-signal font-bold text-base">
                  →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Consultancy & Turnkey Solutions Callout with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 lg:mt-28 rounded-3xl bg-stone/60 border border-ink/10 p-6 sm:p-10 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 sm:backdrop-blur-sm shadow-sm will-change-transform transform-gpu"
        >
          <div className="max-w-2xl">
            <div className="font-sans text-xs uppercase tracking-wider text-signal font-bold mb-3">
              Consultancy &amp; Turnkey Projects
            </div>
            <h3 className="font-display text-[1.4rem] sm:text-3xl lg:text-4xl font-bold text-ink leading-tight tracking-tight">
              We don't just supply lights. We design <span className="text-signal">complete solar illumination systems</span> for your project.
            </h3>
            <p className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-ink/80 leading-relaxed font-medium">
              From project evaluations and lux calculations to customized engineering solutions and turnkey installation across roads, townships, landscapes, and industrial projects.
            </p>
          </div>

          <button
            onClick={openDrawer}
            className="shrink-0 rounded-full bg-signal hover:bg-signal/90 text-white font-bold uppercase tracking-widest px-8 py-4 text-xs transition-all shadow-lg hover:shadow-signal/25 cursor-pointer flex items-center justify-center gap-2 group w-full sm:w-auto self-stretch sm:self-start lg:self-center"
          >
            <span>Request Project Consultation</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}




/* ============================================================ ABOUT */
function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bigY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const aditiImages = [
    { src: "/aditi 2.jpg.jpeg", label: "Highway Avenue" },
    { src: "/aditi_smart_column_landscape.jpg", label: "Smart Column" },
    { src: "/ADITI 3.jpg.jpeg", label: "Expressway Skyline" },
  ];
  const [activeAditiIdx, setActiveAditiIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAditiIdx((prev) => (prev + 1) % aditiImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [aditiImages.length]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper pt-6 pb-16 sm:pb-24 lg:pt-12 lg:pb-32">
      <motion.div
        style={{ y: bigY }}
        className="text-display pointer-events-none absolute -left-[5vw] top-0 text-[26vw] leading-[0.85] tracking-[-0.05em] text-ink/[0.04]"
      >
        STUDIO
      </motion.div>

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 px-5 sm:px-6 lg:px-10 items-start">
        <div className="lg:col-span-6 flex items-start -mt-2 lg:-mt-6 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="w-full aspect-[4/3] sm:aspect-auto sm:h-[460px] lg:h-[500px] overflow-hidden rounded-[24px] sm:rounded-[32px] shadow-2xl border border-ink/10 group relative bg-stone/40 select-none will-change-transform transform-gpu"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={aditiImages[activeAditiIdx].src}
                src={aditiImages[activeAditiIdx].src}
                alt="HINDLED Technologies Aditi Solar Infrastructure"
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full rounded-[24px] sm:rounded-[32px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none rounded-[24px] sm:rounded-[32px] z-10" />

            {/* Prev / Next Chevrons (Visible on touchscreens + hover on desktop) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveAditiIdx((prev) => (prev - 1 + aditiImages.length) % aditiImages.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 active:scale-95 transition-all duration-300 cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveAditiIdx((prev) => (prev + 1) % aditiImages.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 active:scale-95 transition-all duration-300 cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Caption and Pagination Dots */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 pointer-events-auto z-20">
              <span className="text-[9px] sm:text-xs font-mono font-bold uppercase tracking-tight sm:tracking-wider bg-paper/95 backdrop-blur-md text-ink px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-ink/10 shadow-sm truncate min-w-0">
                ADITI Solar Infrastructure · {aditiImages[activeAditiIdx].label}
              </span>
              <div className="flex items-center gap-1 sm:gap-1.5 bg-black/50 backdrop-blur-md px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full border border-white/20 shrink-0">
                {aditiImages.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => setActiveAditiIdx(i)}
                    aria-label={img.label}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${i === activeAditiIdx ? "w-4 sm:w-6 bg-signal" : "w-1.5 sm:w-2 bg-white/50 hover:bg-white"
                      }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-start sm:-mt-4 lg:-mt-8 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="text-mono text-xs uppercase tracking-widest text-signal font-bold"
          >
            About — The Studio
          </motion.div>

          <h2 className="text-display mt-3 text-[1.9rem] sm:text-4xl md:text-[3.25rem] leading-[1.0] sm:leading-[0.95] tracking-[-0.04em] text-ink font-bold break-words">
            <Reveal>A studio of</Reveal>
            <Reveal delay={0.1}>engineers,</Reveal>
            <Reveal delay={0.2}>
              <span className="text-signal">opticists</span> &amp;
            </Reveal>
            <Reveal delay={0.3}>thermodynamicists.</Reveal>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 max-w-2xl text-[15px] sm:text-xl md:text-2xl leading-relaxed text-ink/80 font-medium"
          >
            HINDLED Technologies is a focused engineering collective specializing in precision outdoor lighting, zero-grid solar infrastructure, and broadcast stadium luminaires. Every instrument is calibrated to a project's geometry, DIALux photometric code, and atmosphere.
          </motion.p>

          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-8 border-t border-ink/10 pt-5">
            {[
              { k: "21", v: "Engineered Products" },
              { k: "100%", v: "Solar Grid Autonomy" },
              { k: "360K", v: "Lumens Peak Stadium Output" },
            ].map((s, i) => (
              <motion.div
                key={s.v}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0 will-change-transform transform-gpu"
              >
                <div className="text-display text-2xl sm:text-4xl text-ink lg:text-5xl font-bold">{s.k}</div>
                <div className="text-mono mt-1.5 sm:mt-2 text-ink/70 text-[9px] sm:text-xs lg:text-sm font-bold uppercase tracking-wide sm:tracking-wider leading-snug">{s.v}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ STATS */
function Stats() {
  const stats = [
    { v: "200", u: "Lm/W", l: "Peak Efficacy" },
    { v: "360K", u: "lumens", l: "GAJ Stadium Luminaire" },
    { v: "IP66", u: "/ IK10", l: "Ingress + Impact Armor" },
    { v: "21", u: "platforms", l: "Catalogue Inventory" },
  ];
  return (
    <section className="bg-stone/60 py-12 sm:py-20 lg:py-24 overflow-x-clip">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 px-5 sm:px-6 lg:grid-cols-4 lg:px-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 will-change-transform transform-gpu"
          >
            <div className="text-display flex flex-wrap items-baseline gap-1.5 sm:gap-2 text-ink font-bold min-w-0">
              <span className="text-[2rem] sm:text-5xl lg:text-7xl leading-none">{s.v}</span>
              <span className="text-mono text-signal text-[10px] sm:text-xs md:text-sm font-bold">{s.u}</span>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: i * 0.07 + 0.14, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 h-[2px] w-10 bg-signal/60 origin-left rounded-full"
            />
            <div className="text-mono mt-2 text-ink/70 text-[10px] sm:text-xs lg:text-sm font-bold uppercase tracking-wider leading-snug">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ FAQ */
const faqs = [
  {
    q: "How do HINDLED vertical solar smart poles operate 100% without electricity?",
    a: "Platforms like SOLERA, ZONO, and TEJAS integrate 6-sided cylindrical HPBC monocrystalline photovoltaic modules wrapped directly around the pole column. High-density LiFePO4 batteries store generated energy, delivering 100% off-grid autonomy for both high-lumen LED lighting and continuous CCTV security recording without drawing any municipal electricity.",
  },
  {
    q: "How does the TEJAS Solar Camera Pole operate 100% without electricity?",
    a: "TEJAS features an integrated smart bay supporting high-definition PTZ / dome security cameras with 4G LTE/Wi-Fi telemetry. The 360° vertical solar matrix and dedicated LiFePO4 battery power continuous 24/7 autonomous security recording without drawing any municipal electricity.",
  },
  {
    q: "What makes GAJ the ideal stadium and sports floodlight?",
    a: "GAJ scales from 600W up to 2250W delivering up to 360,000 lumens. It features a 5° forward-tilted optical surface to eliminate backlight and spectator glare, modular convective thermal chimney heat dissipation, ±45° vertical aiming with 56-increment precision scale, and HDTV 4K/8K broadcast compliance with DMX512 / DALI controls.",
  },
  {
    q: "What is the difference between Solar and Hybrid Solar + AC platforms?",
    a: "Our pure solar platforms run 100% off-grid with 4–8 days of autonomy. Hybrid platforms (like Voltage and Pranjal) run on solar power primarily, with automatic AC grid backup during extended severe monsoon periods for 100% guaranteed 365-day uptime.",
  },
  {
    q: "Do you offer custom OEM / ODM specifications and photometric DIALux planning?",
    a: "Yes. Our engineering team provides custom optical profiles, tailored mounting brackets, 3D CAD drawings, and certified DIALux photometric simulations for complex infrastructure tenders and iconic architecture.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} className="bg-paper py-14 sm:py-24 lg:py-48 overflow-x-clip">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 min-w-0 will-change-transform transform-gpu"
        >
          <div className="text-mono text-xs uppercase tracking-widest text-signal font-bold">FAQ</div>
          <h2 className="text-display mt-3 sm:mt-4 text-ink text-[1.75rem] sm:text-4xl lg:text-[3rem] leading-[1.02] lg:leading-[0.95] tracking-[-0.03em] lg:tracking-[-0.04em] font-bold">
            Engineering <span className="text-signal">questions,</span> answered.
          </h2>
          <p className="mt-3 sm:mt-5 max-w-full sm:max-w-xl text-[15px] sm:text-base lg:text-lg leading-relaxed text-ink/85 font-medium">
            Zero-electricity solar autonomy, CCTV integration, stadium optics, warranty, and custom DIALux simulations.
          </p>
        </motion.div>

        <div className="lg:col-span-7 lg:col-start-6 min-w-0">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="faq-row hairline-t will-change-transform transform-gpu"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 sm:gap-6 py-4 sm:py-6 text-left cursor-pointer"
                >
                  <span className="text-display text-base sm:text-xl lg:text-2xl text-ink font-bold leading-snug min-w-0 flex-1">
                    {f.q}
                  </span>
                  <span
                    className={`text-mono text-signal transition-transform duration-500 font-bold text-lg sm:text-xl shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-signal/10 flex items-center justify-center leading-none ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 sm:pb-6 pr-2 sm:pr-12 text-[14.5px] sm:text-base lg:text-lg leading-relaxed text-ink/75 font-medium">
                      {f.a}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ CLOSER */
function Closer() {
  const { openDrawer } = useContactDrawer();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current!.querySelectorAll(".closer-line"), {
        yPercent: 100,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
      });
    }, headingRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-paper pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-48 lg:pt-20 overflow-x-clip">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
        <h2
          ref={headingRef}
          className="text-display text-ink text-[2.4rem] sm:text-6xl lg:text-[4.5rem] font-bold leading-[0.95] tracking-[-0.04em]"
        >
          <div className="overflow-hidden py-1">
            <span className="closer-line inline-block">Illuminating</span>
          </div>
          <div className="overflow-hidden py-1">
            <span className="closer-line inline-block">India’s next</span>
          </div>
          <div className="overflow-hidden py-1">
            <span className="closer-line inline-block text-signal">chapter.</span>
          </div>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-12 lg:mt-14 flex flex-nowrap sm:flex-wrap items-center gap-2.5 sm:gap-6 will-change-transform transform-gpu"
        >
          <button
            onClick={openDrawer}
            className="text-mono group flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 sm:gap-4 rounded-full border border-ink bg-ink px-4 py-3.5 sm:px-10 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white hover:border-signal hover:bg-signal cursor-pointer shadow-xl transition-all whitespace-nowrap"
          >
            Start a project
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </button>

          <Link
            to="/products"
            className="text-mono flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 sm:gap-3 rounded-full border border-ink/20 hover:border-ink px-4 py-3.5 sm:px-8 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-ink transition-colors whitespace-nowrap"
          >
            Browse Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
