import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { solutionApplications } from "@/assets/products";
import { useContactDrawer } from "../components/ContactDrawer";
import { useMeta } from "../hooks/use-meta";
import { Compass, Sparkles } from "lucide-react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ApplicationCard({
  app,
  i,
}: {
  app: (typeof solutionApplications)[number];
  i: number;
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
  const imgLeftY = useTransform(smoothProgress, [0, 1], ["-3%", "3%"]);
  const imgRightY = useTransform(smoothProgress, [0, 1], ["3%", "-3%"]);
  const fromLeft = i % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: fromLeft ? -34 : 34, y: 16, scale: 0.98 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.65, ease: SMOOTH_EASE }}
      className={`relative grid grid-cols-1 items-center gap-5 sm:gap-8 lg:gap-10 py-8 sm:py-12 lg:py-16 lg:grid-cols-12 will-change-transform transform-gpu ${
        i % 2 ? "lg:[&>div:first-child]:order-2" : ""
      }`}
    >
      {/* Animated Top Divider Hairline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.65, ease: SMOOTH_EASE }}
        className="absolute top-0 left-0 right-0 h-[1px] bg-ink/12 origin-left"
      />

      {/* Dual Image Box: Luminaire + Project Field Pic */}
      <div className="lg:col-span-7 min-w-0">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-stone border border-ink/10 shadow-sm">
            <motion.img
              src={app.image}
              alt={app.title}
              style={{ y: imgLeftY, scale: 1.07 }}
              className="w-full h-full object-cover will-change-transform transform-gpu"
              loading="eager"
            />
            <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-ink text-paper px-1.5 sm:px-2 py-0.5 rounded-full shadow-xs">
              Platform Luminaire
            </span>
          </div>
          <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-stone border border-ink/10 shadow-sm">
            <motion.img
              src={app.projectPic}
              alt={`${app.title} field project`}
              style={{ y: imgRightY, scale: 1.07 }}
              className="w-full h-full object-cover will-change-transform transform-gpu"
              loading="eager"
            />
            <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-signal text-white px-1.5 sm:px-2 py-0.5 rounded-full shadow-xs">
              Field Installation
            </span>
          </div>
        </div>
      </div>

      {/* Application Details */}
      <div className="lg:col-span-5 space-y-3 sm:space-y-4 min-w-0">
        <div className="text-mono text-signal font-bold text-xs">
          {String(i + 1).padStart(2, "0")} · {app.category}
        </div>
        <h2 className="text-display text-[1.5rem] leading-tight font-bold text-ink sm:text-3xl lg:text-4xl tracking-tight">
          {app.title}
        </h2>
        <p className="text-[11px] sm:text-xs font-semibold text-ink/50 uppercase tracking-wider">
          {app.subtitle}
        </p>
        <p className="text-[15px] sm:text-base leading-relaxed text-ink/75 font-normal">
          {app.description}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1, ease: SMOOTH_EASE }}
          className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-ink/80 space-y-1 will-change-transform transform-gpu"
        >
          <span className="font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Consultant Guidance
          </span>
          <p className="text-[13px] sm:text-xs leading-relaxed">
            {app.consultantNote}
          </p>
        </motion.div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Link
            to={`/products/${app.id}`}
            className="text-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 text-signal border-b border-signal pb-1 hover:text-ink hover:border-ink transition-colors"
          >
            View Product Platforms &amp; Photometrics →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function AppsPage() {
  const { openDrawer } = useContactDrawer();

  useMeta({
    title: "Applications — HINDLED Technologies Lighting Solutions",
    description:
      "Solar Urban Lighting, Architectural & Landscape, Solar Camera Poles, Outdoor and Sports Lighting, Industrial Lighting, and Hybrid Solar + AC systems.",
  });

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });

  return (
    <div className="overflow-x-clip">
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-signal origin-left z-40 pointer-events-none will-change-transform"
      />

      <section className="bg-paper pt-28 pb-6 sm:pt-36 sm:pb-12 lg:pt-40 lg:pb-16 overflow-x-clip">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: SMOOTH_EASE }}
            className="flex items-center gap-2 text-mono mb-5 sm:mb-6 text-signal font-bold uppercase tracking-widest text-[10px] sm:text-xs"
          >
            <Compass className="w-4 h-4 shrink-0" /> Lighting Infrastructure Applications
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: SMOOTH_EASE }}
            className="text-display text-ink text-[2rem] sm:text-5xl lg:text-6xl font-bold [word-spacing:0.06em] sm:[word-spacing:0.12em] tracking-tight leading-[1.02] will-change-transform transform-gpu"
          >
            <span className="block sm:whitespace-nowrap">WHERE THE LIGHT</span>
            <span className="text-signal block sm:whitespace-nowrap mt-2 sm:mt-3">HAS TO PERFORM.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: SMOOTH_EASE }}
            className="mt-5 sm:mt-8 max-w-2xl text-[15px] sm:text-base lg:text-lg leading-relaxed text-ink/75 font-normal will-change-transform transform-gpu"
          >
            We consult, engineer, and deploy high-performance illumination solutions across 6 specialized infrastructure categories. Tailored for extreme thermal, electrical, and environmental demands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: SMOOTH_EASE }}
            className="mt-6 sm:mt-8 grid grid-cols-1 min-[400px]:flex min-[400px]:flex-wrap gap-2.5 sm:gap-4"
          >
            <button
              onClick={openDrawer}
              className="text-center rounded-full bg-signal px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-ink transition-all cursor-pointer"
            >
              Request Application Audit →
            </button>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-stone/60 px-6 sm:px-7 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-all cursor-pointer"
            >
              Explore 21 Hardware Platforms →
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-paper pb-14 sm:pb-24 lg:pb-32 overflow-x-clip">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          {solutionApplications.map((app, i) => (
            <ApplicationCard key={app.id} app={app} i={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
