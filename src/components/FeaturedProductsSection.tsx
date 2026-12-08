import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Link } from "react-router-dom";
import {
  featured,
  enrichProduct,
  type EnrichedProduct
} from "@/assets/products";
import { useContactDrawer } from "./ContactDrawer";
import {
  Camera,
  Sun,
  ZapOff,
  ShieldCheck,
  ArrowRight,
  Radio,
  Sparkles,
  Layers,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Curated highlight cards for each of the 4 featured products
const productHighlights: Record<string, { badge1: string; badge2: string; icon1: any; title1: string; desc1: string; icon2: any; title2: string; desc2: string }> = {
  "tejas-smart-pole": {
    badge1: "100% Without Electricity",
    badge2: "Integrated CCTV Camera",
    icon1: Camera,
    title1: "Off-Grid Security Camera",
    desc1: "24/7 continuous wireless recording & 4G/Wi-Fi live cloud feed powered entirely by vertical PV battery backup.",
    icon2: Sun,
    title2: "360° Cylindrical Solar Harvesting",
    desc2: "Vertical wrap monocrystalline PV modules capture daylight seamlessly from all angles with multi-day battery autonomy.",
  },
  "hl-gaj": {
    badge1: "Up to 360,000 Lumens",
    badge2: "HDTV Broadcast Ready",
    icon1: Radio,
    title1: "Professional Stadium Sports Optics",
    desc1: "High-performance sports and stadium flood lighting for demanding output applications.",
    icon2: ShieldCheck,
    title2: "5° Low-Glare Forward Tilt",
    desc2: "Lights engineered for professional sports facilities, stadiums, and large outdoor areas with modular cooling.",
  },
  "hl-aditi": {
    badge1: "100% Solar Powered Lighting",
    badge2: "30W to 150W Luminaire",
    icon1: ZapOff,
    title1: "100% Solar Powered Lighting",
    desc1: "Robust, die cast aluminium housing with an aerodynamic design that reduces wind resistance and facilitates rainwater runoff with integrated high capacity lithium batteries, MPPTs and optical sensors.",
    icon2: Sun,
    title2: "High Efficiency Optics (130–165 lm/W)",
    desc2: "High efficiency optics 130–165 lm/W with customized optical distribution and diverse roadway applications.",
  },
  "sandhya": {
    badge1: "100% Without Electricity",
    badge2: "Heritage Architectural Luminaire",
    icon1: Sun,
    title1: "360° Monocrystalline PV Column",
    desc1: "Vertical wrap solar capture seamlessly integrated into classic heritage architectural column aesthetics.",
    icon2: Sparkles,
    title2: "360° Low-Glare Illumination",
    desc2: "Delivers soft, low-glare 360° warm illumination for heritage promenades, royal hotels, and civic plazas.",
  },
  "shiva": {
    badge1: "100% Without Electricity",
    badge2: "Architectural Solar Bollard",
    icon1: Sparkles,
    title1: "Sculptural Twisted Geometry",
    desc1: "Architectural form casting asymmetric low-glare pools of illumination along luxury paths.",
    icon2: Sun,
    title2: "Integrated Cylindrical PV",
    desc2: "High-efficiency HPBC monocrystalline solar cells with internal LiFePO4 battery for dependable all-night operation.",
  },
  "mangal-stambh-wooden": {
    badge1: "100% Without Electricity",
    badge2: "Wooden & Aluminium Optional",
    icon1: Layers,
    title1: "Wooden & Aluminium Optional",
    desc1: "Architectural timber and heavy-duty aluminium construction provided as optional choices.",
    icon2: Sun,
    title2: "Philips LED Precision Optics",
    desc2: "High-yield solar capture paired with precision Philips LED optics delivering high-efficiency output.",
  },
  "vion-lightning": {
    badge1: "100% Without Electricity",
    badge2: "Linear Solar Luminaire",
    icon1: Sparkles,
    title1: "Façade Grazing Optics",
    desc1: "Flagship lens with selectable wide, medium, and narrow optics to create distinctive wall washing effects.",
    icon2: ShieldCheck,
    title2: "Linear 20W Solar Luminaire",
    desc2: "Linear 20W solar luminaire with selectable wide, medium, and narrow optics options integrated.",
  },
  "zono-post-top": {
    badge1: "100% Without Electricity",
    badge2: "Premium Pedestrian Luminaire",
    icon1: Sun,
    title1: "Vertical Wrap Solar PV",
    desc1: "Aesthetic combines with integrated solar PV module for LED suitable outdoor illumination.",
    icon2: Sparkles,
    title2: "Low-Glare Ambient Lighting",
    desc2: "Type II & Type V optical distributions engineered for municipal parks, university campuses, and civic paths.",
  },
};

export function FeaturedProductsSection() {
  const { openDrawer } = useContactDrawer();
  const [selectedProduct, setSelectedProduct] = useState<EnrichedProduct | null>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const isAnimatingRef = useState({ current: false })[0];

  // Enriched featured items (8 products)
  const enrichedList = featured.map(enrichProduct);

  // Seamless infinite loop clones: [last, ...items, first]
  const slides = [
    enrichedList[enrichedList.length - 1],
    ...enrichedList,
    enrichedList[0]
  ];

  // Map activeSlide (1..4) to realIndex (0..3)
  const realIndex = (activeSlide - 1 + enrichedList.length) % enrichedList.length;

  const next = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setTransitionEnabled(true);
    setActiveSlide((prev) => prev + 1);
  };

  const prev = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setTransitionEnabled(true);
    setActiveSlide((prev) => prev - 1);
  };

  const goToSlide = (targetRealIndex: number) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setTransitionEnabled(true);
    setActiveSlide(targetRealIndex + 1);
  };

  const handleAnimationComplete = () => {
    isAnimatingRef.current = false;
    if (activeSlide === slides.length - 1) {
      // Reached clone of first slide (index 5) -> jump to real first slide (index 1) with 0 duration
      setTransitionEnabled(false);
      setActiveSlide(1);
    } else if (activeSlide === 0) {
      // Reached clone of last slide (index 0) -> jump to real last slide (index 4) with 0 duration
      setTransitionEnabled(false);
      setActiveSlide(slides.length - 2);
    }
  };

  // After instant zero-duration jump, re-enable transitions for the next slide interaction
  useEffect(() => {
    if (!transitionEnabled) {
      const raf = requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [transitionEnabled]);

  // ---------- Scroll-driven sideways carousel (desktop) ----------
  // On large screens the carousel pins while the user scrolls, and vertical
  // scroll moves the products sideways one by one.
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [scrollDriven, setScrollDriven] = useState(false);
  const [inScrollZone, setInScrollZone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setScrollDriven(mq.matches && !reduce.matches);
    update();
    mq.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start 12vh", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!scrollDriven) return;
    setInScrollZone(p > 0 && p < 1);
    // Always map scroll position to a product: above the section = first product.
    const clamped = Math.max(0, Math.min(1, p));
    const target = Math.min(enrichedList.length - 1, Math.floor(clamped * enrichedList.length));
    const desired = target + 1;
    if (desired !== activeSlide) {
      isAnimatingRef.current = false;
      setTransitionEnabled(true);
      setActiveSlide(desired);
    }
  });

  // When scroll mode turns on (or on load), sync the carousel to the scroll position,
  // so it starts from the first product whenever the user arrives at the section.
  useEffect(() => {
    if (!scrollDriven) return;
    const p = Math.max(0, Math.min(1, scrollYProgress.get()));
    const target = Math.min(enrichedList.length - 1, Math.floor(p * enrichedList.length));
    setTransitionEnabled(false);
    setActiveSlide(target + 1);
  }, [scrollDriven]);

  // Gentle auto-advance every 4.5 seconds (paused while scroll is driving the carousel)
  useEffect(() => {
    // On desktop the scroll position owns the carousel, so no auto-advance there.
    if (isPaused || scrollDriven) return;
    const interval = setInterval(() => {
      next();
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, activeSlide, scrollDriven, inScrollZone]);

  return (
    <section id="featured-products" className="relative z-10 bg-paper pt-10 pb-20 sm:pb-24 lg:pt-12 lg:pb-28 overflow-x-clip">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-8 mb-8 sm:mb-12 lg:mb-14 will-change-transform transform-gpu"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-sans text-xs uppercase tracking-wider text-signal font-bold block mb-3"
            >
              — BENCHMARK HARDWARE
            </motion.span>
            <h2 className="text-display text-ink text-[1.75rem] sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em]">
              Featured <span className="text-signal">Products.</span>
            </h2>
            <p className="mt-3 sm:mt-4 max-w-xl text-[15px] sm:text-lg text-ink/80 font-medium leading-relaxed">
              Explore our leading solar street lights and smart poles, built for roads, campuses, parks, and large outdoor projects — powered 100% by the sun with zero electricity bills.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="self-start md:self-end"
          >
            <Link
              to="/products"
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink inline-flex items-center gap-3 border-b-2 border-signal pb-1 hover:border-ink hover:text-signal transition-colors shrink-0"
            >
              Full 21-Product Catalogue
              <span>→</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll track: tall on desktop so the pinned carousel slides sideways as you scroll */}
        <div
          ref={scrollTrackRef}
          className="relative"
          style={scrollDriven ? { height: `${enrichedList.length * 60 + 40}vh` } : undefined}
        >
        {/* Sliding Featured Product Showcase Card Container */}
        <div
          className={scrollDriven ? "sticky top-[12vh]" : "relative"}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Prominent Floating Left Shift Button - Desktop only */}
          <button
            onClick={prev}
            aria-label="Previous product"
            className="hidden sm:flex absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 backdrop-blur-md text-ink hover:text-signal border border-ink/15 shadow-[0_10px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer group"
          >
            <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* Prominent Floating Right Shift Button - Desktop only */}
          <button
            onClick={next}
            aria-label="Next product"
            className="hidden sm:flex absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 backdrop-blur-md text-ink hover:text-signal border border-ink/15 shadow-[0_10px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer group"
          >
            <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Master Card Frame with Masked Track & Pinned Controls */}
          <div className="w-full overflow-hidden rounded-[28px] sm:rounded-[44px] bg-white border border-ink/10 shadow-lg sm:shadow-xl hover:shadow-2xl transition-shadow">
            
            {/* Sliding Horizontal Viewport */}
            <div className="w-full overflow-hidden">
              <motion.div
                className="flex w-full items-stretch"
                animate={{ x: `-${activeSlide * 100}%` }}
                onAnimationComplete={handleAnimationComplete}
                transition={
                  transitionEnabled
                    ? { duration: 0.7, ease: [0.25, 1, 0.5, 1] }
                    : { duration: 0 }
                }
              >
                {slides.map((prod, slideIdx) => {
                  const highlights = productHighlights[prod.slug] || {
                    badge1: "100% Without Electricity",
                    badge2: `${prod.series} Series`,
                    icon1: Sun,
                    title1: "High Performance Optics",
                    desc1: "Engineered with precision LED drivers and ultra-high efficiency luminous flux.",
                    icon2: ShieldCheck,
                    title2: "Industrial Grade Build",
                    desc2: "Corrosion-resistant housing rated for harsh outdoor environments.",
                  };

                  return (
                    <div
                      key={`${prod.slug}-${slideIdx}`}
                      className="w-full shrink-0 p-5 sm:p-10 lg:p-14 relative overflow-hidden group select-none"
                    >
                      {/* Subtle Ambient Solar Glow */}
                      <motion.div
                        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.55, 0.9, 0.55] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-20 -top-20 w-96 h-96 bg-signal/10 rounded-full blur-[120px] pointer-events-none"
                      />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
                        
                        {/* Left Image Showcase - Clean Floating Hero */}
                        <div className="lg:col-span-6 relative w-full flex items-center justify-center py-2 sm:py-8 lg:py-12 min-h-0 sm:min-h-[380px]">
                          <motion.img
                            animate={{ y: [0, -7, 0], scale: [1, 1.02, 1] }}
                            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                            src={prod.image}
                            alt={prod.name}
                            className="max-h-[220px] sm:max-h-[400px] lg:max-h-[440px] max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-700 drop-shadow-[0_12px_24px_rgba(0,0,0,0.1)] sm:drop-shadow-[0_20px_35px_rgba(0,0,0,0.12)] pointer-events-none"
                          />
                        </div>

                        {/* Right Story & Product Details */}
                        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                          <div>
                            <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-tight">
                              {prod.name}
                            </h3>
                            <p className="text-[11px] sm:text-xs lg:text-sm font-mono text-signal font-bold mt-1.5 uppercase tracking-wider">
                              {prod.tagline}
                            </p>
                          </div>

                          <p className="text-sm sm:text-base lg:text-lg text-ink/85 leading-relaxed font-normal sm:font-medium">
                            {prod.description}
                          </p>

                          {/* Clean Minimal Architectural Highlights - Hidden on mobile per request */}
                          <div className="hidden sm:grid pt-3 pb-3 border-y border-ink/10 grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-xl bg-signal/10 flex items-center justify-center text-signal shrink-0 mt-0.5">
                                <highlights.icon1 className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-display text-base font-bold text-ink">{highlights.title1}</div>
                                <p className="text-sm sm:text-base text-ink/85 leading-relaxed font-medium mt-1">{highlights.desc1}</p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-xl bg-signal/10 flex items-center justify-center text-signal shrink-0 mt-0.5">
                                <highlights.icon2 className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-display text-base font-bold text-ink">{highlights.title2}</div>
                                <p className="text-sm sm:text-base text-ink/85 leading-relaxed font-medium mt-1">{highlights.desc2}</p>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4">
                            <button
                              onClick={() => setSelectedProduct(prod)}
                              className="w-full sm:w-auto justify-center rounded-full bg-ink hover:bg-signal px-6 sm:px-8 py-3 sm:py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer shadow-lg inline-flex items-center gap-2"
                            >
                              Inspect Specifications
                              <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                              onClick={openDrawer}
                              className="w-full sm:w-auto justify-center rounded-full border border-ink/20 hover:border-signal bg-white px-5 sm:px-6 py-3 sm:py-3.5 text-xs font-bold uppercase tracking-widest text-ink hover:text-signal transition-all cursor-pointer shadow-sm inline-flex items-center"
                            >
                              Consult Engineering
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Pinned Bottom Slide Controls Bar */}
            <div className="px-5 sm:px-10 lg:px-14 py-3.5 sm:py-5 flex items-center justify-between border-t border-ink/10 bg-white">
              <div className="text-mono text-xs font-bold text-ink/40 tracking-widest">
                0{realIndex + 1} <span className="text-ink/20">/</span> 0{enrichedList.length}
              </div>

              {/* Indicator Dots */}
              <div className="flex items-center gap-2">
                {enrichedList.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => goToSlide(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                      dotIdx === realIndex ? "w-8 bg-signal" : "w-2 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>

              {/* Next / Prev Chevrons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous product"
                  className="w-9 h-9 rounded-full border border-ink/10 flex items-center justify-center text-ink/60 hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next product"
                  className="w-9 h-9 rounded-full border border-ink/10 flex items-center justify-center text-ink/60 hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
        </div>

      </div>

      {/* Technical Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-0 md:p-6"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.9 }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              className="relative flex h-full w-full max-w-[1100px] md:h-[85vh] flex-col overflow-hidden rounded-none md:rounded-[32px] bg-paper border border-ink/10 shadow-2xl text-ink"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar */}
              <div className="flex-shrink-0 flex items-center justify-between px-8 py-5 border-b border-ink/10 bg-paper">
                <div className="flex flex-col">
                  <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-stone text-ink/70 w-fit">
                    {selectedProduct.category} · Product {selectedProduct.code}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-ink">
                    {selectedProduct.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-stone text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Showcase Body */}
              <div className="flex-grow overflow-y-auto p-6 md:p-10 no-scrollbar" data-lenis-prevent>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start h-full">

                  {/* Left Column Image */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="relative w-full rounded-[24px] overflow-hidden shadow-sm border border-ink/10 bg-stone p-6 flex items-center justify-center min-h-[320px]">
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="max-h-[360px] w-auto h-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Right Column Specs & Summary */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-mono text-xs text-ink/60 uppercase tracking-widest font-bold">Engineering Overview</h4>
                      <p className="mt-2 text-base text-ink/85 leading-relaxed font-medium">
                        {selectedProduct.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-mono text-xs text-ink/40 uppercase tracking-widest font-bold mb-3">Specifications</h4>
                      <div className="border border-ink/10 rounded-2xl overflow-hidden bg-paper shadow-sm">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody>
                            {Object.entries(selectedProduct.specs).map(([key, val], idx) => (
                              <tr key={key} className={`border-b border-ink/5 ${idx % 2 === 0 ? "bg-paper" : "bg-stone/50"}`}>
                                <td className="px-4 py-2.5 font-bold text-ink/50 uppercase tracking-wider text-[10px]">{key}</td>
                                <td className="px-4 py-2.5 font-medium text-ink">{val}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-ink/10">
                      <button
                        onClick={() => {
                          setSelectedProduct(null);
                          openDrawer();
                        }}
                        className="flex-1 rounded-full bg-ink hover:bg-signal py-3.5 text-center text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer shadow-md"
                      >
                        Request Quote & Photometrics
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
