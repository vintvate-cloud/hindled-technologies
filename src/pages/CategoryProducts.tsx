import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { useMemo, useState, useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { enrichedCatalogue, solutionApplications, type EnrichedProduct } from "@/assets/products";
import { useContactDrawer } from "../components/ContactDrawer";
import { useMeta } from "../hooks/use-meta";
import {
  Sun,
  BatteryCharging,
  ShieldAlert,
  Cpu,
  Lightbulb,
  Thermometer,
  ShieldCheck,
  Milestone,
  Building2,
  Car,
  Trophy,
  Ship,
  Warehouse,
  TrendingUp,
  Leaf,
  CheckCircle2,
  Settings,
  Activity,
  Info,
  FileText,
  DollarSign,
  BookOpen,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    Sun,
    BatteryCharging,
    ShieldAlert,
    Cpu,
    Lightbulb,
    Thermometer,
    ShieldCheck,
    Milestone,
    Building: Building2,
    Car,
    Trophy,
    Ship,
    Warehouse,
    TrendingUp,
    Leaf,
    CheckCircle2,
    Settings,
    Activity,
    Info,
    FileText,
    DollarSign,
    BookOpen,
  };
  const IconComponent = icons[name] || Info;
  return <IconComponent className={className} />;
};

export default function CategoryProductsPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProduct, setSelectedProduct] = useState<EnrichedProduct | null>(null);
  const [activeInfoTab, setActiveInfoTab] = useState<"overview" | "specs">("overview");
  const [viewingSpecImage, setViewingSpecImage] = useState(false);
  const { openDrawer } = useContactDrawer();
  const lenis = useLenis();

  const currentIndex = useMemo(
    () => solutionApplications.findIndex((app) => app.id === categoryId),
    [categoryId]
  );
  const currentApp = currentIndex >= 0 ? solutionApplications[currentIndex] : null;

  const products = useMemo(() => {
    if (!currentApp) return [];
    if (currentApp.matchingSlugs && currentApp.matchingSlugs.length > 0) {
      return currentApp.matchingSlugs
        .map((slug) => enrichedCatalogue.find((prod) => prod.slug === slug))
        .filter((p): p is EnrichedProduct => Boolean(p));
    }
    return enrichedCatalogue.filter((prod) => prod.category === currentApp.category);
  }, [currentApp]);

  useMeta({
    title: currentApp ? `${currentApp.title} — HINDLED Technologies` : "Products — HINDLED Technologies",
    description: currentApp ? `${currentApp.title} hardware portfolio.` : "HINDLED hardware catalogue.",
  });

  useEffect(() => {
    const productSlug = searchParams.get("product");
    if (!productSlug) return;
    const found = enrichedCatalogue.find((p) => p.slug === productSlug);
    if (found) {
      setSelectedProduct(found);
      setActiveInfoTab("overview");
      setViewingSpecImage(false);
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [selectedProduct, lenis]);

  const closeModal = () => {
    setSelectedProduct(null);
    if (searchParams.has("product")) {
      const next = new URLSearchParams(searchParams);
      next.delete("product");
      setSearchParams(next, { replace: true });
    }
  };

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });

  if (!currentApp) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="relative min-h-screen bg-paper text-ink font-sans selection:bg-signal selection:text-white pt-24 sm:pt-32 pb-16 sm:pb-24 lg:pb-28 overflow-x-clip">
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-signal origin-left z-40 pointer-events-none will-change-transform"
      />
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {/* Top Minimal Navigation Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="flex flex-col gap-3 sm:gap-4 border-b border-ink/10 pb-4 sm:pb-6"
        >
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/12 bg-stone px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Categories</span>
            </Link>

            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/50">
              {String(products.length).padStart(2, "0")} {products.length === 1 ? "Model" : "Models"}
            </span>
          </div>

          {/* Minimal Quick-Switch Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {solutionApplications.map((app, idx) => {
              const isActive = app.id === currentApp.id;
              return (
                <Link
                  key={app.id}
                  to={`/products/${app.id}`}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                    isActive ? "text-paper" : "text-ink/65 hover:text-ink hover:bg-stone"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">
                    {String(idx + 1).padStart(2, "0")} · {app.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Text-Minimal Category Heading */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentApp.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="mt-6 sm:mt-10 lg:mt-12"
          >
            <div className="mb-5 sm:mb-8 lg:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
              <div>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-signal mb-2">
                  {String(currentIndex + 1).padStart(2, "0")} — CATEGORY
                </span>
                <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.02]">
                  {currentApp.title}
                </h1>
              </div>
            </div>

            {/* Text-Minimal Product Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {products.map((p, idx) => (
                <MinimalProductCard
                  key={p.slug}
                  p={p}
                  idx={idx}
                  onOpen={() => {
                    setSelectedProduct(p);
                    setActiveInfoTab("overview");
                    setViewingSpecImage(false);
                  }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-0 md:p-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ y: 28, scale: 0.98, opacity: 0.9 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 24, scale: 0.98, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="relative flex h-full w-full max-w-[1060px] md:h-[84vh] flex-col overflow-hidden rounded-none md:rounded-[28px] bg-paper border border-ink/10 shadow-2xl text-ink"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex-shrink-0 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 sm:py-5 border-b border-ink/10 bg-paper">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-signal">
                    {selectedProduct.series} · {selectedProduct.code}
                  </span>
                  <h2 className="font-display mt-0.5 text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {selectedProduct.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close specifications modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-stone text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-grow overflow-y-auto p-5 sm:p-6 md:p-10 no-scrollbar" data-lenis-prevent>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
                  {/* Left Product Image */}
                  <div className="lg:col-span-5 lg:sticky lg:top-0 space-y-3">
                    <div className="relative w-full rounded-[22px] overflow-hidden border border-ink/10 bg-stone p-5 sm:p-6 flex items-center justify-center min-h-[220px] sm:min-h-[300px]">
                      <img
                        src={viewingSpecImage && selectedProduct.specImage ? selectedProduct.specImage : selectedProduct.image}
                        alt={selectedProduct.name}
                        className="max-h-[240px] sm:max-h-[340px] w-auto h-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Right Specifications */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex border-b border-ink/10 relative">
                      {[
                        { id: "overview" as const, label: "Overview", icon: Info },
                        { id: "specs" as const, label: "Specifications", icon: FileText },
                      ].map((t) => {
                        const IconComponent = t.icon;
                        const active = activeInfoTab === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setActiveInfoTab(t.id);
                              setViewingSpecImage(t.id === "specs" && Boolean(selectedProduct.specImage));
                            }}
                            className={`relative flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                              active ? "text-signal" : "text-ink/50 hover:text-ink"
                            }`}
                          >
                            <IconComponent className="w-3.5 h-3.5" />
                            <span>{t.label}</span>
                            {active && (
                              <motion.span
                                layoutId="spec-tab-underline"
                                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                className="absolute bottom-0 inset-x-0 h-[2px] bg-signal"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="min-h-[240px]">
                      {activeInfoTab === "overview" && (
                        <div className="space-y-6">
                          <p className="text-[15px] sm:text-sm text-ink/80 leading-relaxed font-normal">
                            {selectedProduct.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {selectedProduct.featuresDetails.map((f) => (
                              <div key={f.title} className="p-3.5 rounded-xl bg-stone border border-ink/10 flex items-start gap-3">
                                <div className="p-1.5 rounded-lg bg-paper text-signal shrink-0">
                                  <IconRenderer name={f.icon} className="w-4 h-4" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-xs text-ink">{f.title}</h4>
                                  <p className="text-[11px] text-ink/60 leading-relaxed mt-0.5">{f.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeInfoTab === "specs" && (
                        <div className="border border-ink/10 rounded-2xl overflow-hidden bg-paper">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-stone border-b border-ink/10 text-ink/60 uppercase font-bold font-mono">
                                <th className="px-5 py-3">Parameter</th>
                                <th className="px-5 py-3">Value</th>
                              </tr>
                            </thead>
                            <tbody>
                              {Object.entries(selectedProduct.specs).map(([key, val], idx) => (
                                <tr key={key} className={`border-b border-ink/5 ${idx % 2 === 0 ? "bg-paper" : "bg-stone/50"}`}>
                                  <td className="px-3 sm:px-5 py-3 font-bold text-ink/50 uppercase tracking-wider text-[10px] align-top w-[40%]">{key}</td>
                                  <td className="px-3 sm:px-5 py-3 font-medium text-ink break-words">{val}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-ink/10">
                      <button
                        type="button"
                        onClick={openDrawer}
                        className="w-full rounded-full bg-ink hover:bg-signal py-3.5 text-center text-xs font-bold uppercase tracking-widest text-white transition-colors cursor-pointer shadow-sm"
                      >
                        Request Quote & Photometrics →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MinimalProductCard({
  p,
  idx,
  onOpen,
}: {
  p: EnrichedProduct;
  idx: number;
  onOpen: () => void;
}) {
  const primarySpec = p.specs["Power Range"] || p.specs["Wattage"] || p.specs["Rated Power"] || "Specification Sheet";
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });
  const imgY = useTransform(smoothProgress, [0, 1], ["-3%", "3%"]);

  const fromLeft = idx % 2 === 0;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, x: fromLeft ? -36 : 36, y: 12, scale: 0.97 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.6, delay: (idx % 4) * 0.05, ease: LUXURY_EASE }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group flex flex-col justify-between rounded-[18px] sm:rounded-[24px] border border-ink/10 bg-stone p-2.5 sm:p-4 transition-colors duration-300 hover:border-signal hover:shadow-lg cursor-pointer will-change-transform transform-gpu"
    >
      <div>
        <div className="relative w-full rounded-[14px] sm:rounded-[18px] bg-paper border border-ink/5 aspect-square sm:aspect-[4/3] flex items-center justify-center p-3 sm:p-4 overflow-hidden">
          <motion.img
            src={p.image}
            alt={p.name}
            style={{ y: imgY }}
            className="max-h-full max-w-full w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform transform-gpu"
          />
          <span className="font-mono absolute top-2 left-2 sm:top-3 sm:left-3 text-[9px] sm:text-[10px] bg-paper/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-ink/80 border border-ink/10 font-bold">
            {p.code}
          </span>
        </div>

        <div className="mt-2.5 sm:mt-4 px-0.5 sm:px-1">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-signal font-bold block truncate">
            {p.series}
          </span>
          <h3 className="font-display mt-1 text-[14px] sm:text-lg font-bold leading-snug text-ink tracking-tight line-clamp-2">
            {p.name}
          </h3>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-ink/10 flex items-center justify-between px-0.5 sm:px-1 relative">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: (idx % 4) * 0.06 + 0.1, ease: LUXURY_EASE }}
          className="absolute top-0 left-0 h-[1.5px] w-12 bg-signal/60 origin-left"
        />
        <span className="hidden sm:inline text-[11px] font-mono text-ink/55 truncate pr-2">
          {primarySpec}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink group-hover:text-signal transition-colors shrink-0">
          Specs
          <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </motion.article>
  );
}

