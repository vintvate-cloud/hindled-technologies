import { Link, useSearchParams, useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { enrichedCatalogue, solutionApplications } from "@/assets/products";
import { useMeta } from "../hooks/use-meta";
import { ArrowRight } from "lucide-react";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function CategoryCard({
  app,
  idx,
  count,
}: {
  app: (typeof solutionApplications)[number];
  idx: number;
  count: number;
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
  const imgY = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);

  const fromLeft = idx % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: fromLeft ? -36 : 36, y: 12, scale: 0.97 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: (idx % 3) * 0.06,
        ease: LUXURY_EASE,
      }}
      whileTap={{ scale: 0.985 }}
      className="will-change-transform transform-gpu"
    >
      <Link
        to={`/products/${app.id}`}
        className="group relative block aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[20px] sm:rounded-[26px] border border-ink/10 bg-stone shadow-sm transition-all duration-500 hover:border-signal hover:shadow-xl"
      >
        {/* Scroll-Parallax Visual Stage */}
        <motion.img
          src={app.image}
          alt={app.title}
          style={{ y: imgY, scale: 1.08 }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12] will-change-transform transform-gpu"
        />

        {/* Subtle Editorial Gradient Veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 transition-opacity duration-500 group-hover:from-black/85" />

        {/* Top Minimal Badges */}
        <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold tracking-widest text-white/90 bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/90 bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full">
            {count} {count === 1 ? "Model" : "Models"}
          </span>
        </div>

        {/* Bottom Minimal Title & Forward Arrow */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3 sm:gap-4">
          <h2 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
            {app.title}
          </h2>
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white transition-all duration-300 group-hover:bg-signal group-hover:border-signal">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  useMeta({
    title: "Products — HINDLED Technologies",
    description: "Select a lighting category to explore HINDLED precision hardware.",
  });

  // Preserve deep links (?product=slug or #category-id) by routing straight into CategoryProducts
  useEffect(() => {
    const productSlug = searchParams.get("product");
    const rawHash = location.hash.replace("#", "");

    if (productSlug) {
      const found = enrichedCatalogue.find((p) => p.slug === productSlug);
      const matchingApp = found
        ? solutionApplications.find(
            (app) => app.matchingSlugs?.includes(found.slug) || app.category === found.category
          )
        : solutionApplications.find((app) => app.id === rawHash);

      const targetCategory = matchingApp?.id || solutionApplications[0].id;
      navigate(`/products/${targetCategory}?product=${encodeURIComponent(productSlug)}`, { replace: true });
    } else if (rawHash) {
      const matchingApp = solutionApplications.find((app) => app.id === rawHash);
      if (matchingApp) {
        navigate(`/products/${matchingApp.id}`, { replace: true });
      }
    }
  }, [searchParams, location.hash, navigate]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const app of solutionApplications) {
      map[app.id] =
        app.matchingSlugs && app.matchingSlugs.length > 0
          ? app.matchingSlugs.filter((slug) => enrichedCatalogue.some((prod) => prod.slug === slug)).length
          : enrichedCatalogue.filter((prod) => prod.category === app.category).length;
    }
    return map;
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
  });

  return (
    <div className="relative min-h-screen bg-paper text-ink font-sans selection:bg-signal selection:text-white pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 overflow-x-clip">
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-signal origin-left z-40 pointer-events-none will-change-transform"
      />
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {/* Minimal Gateway Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="mb-7 sm:mb-10 lg:mb-14"
        >
          <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-signal mb-2.5">
            — PORTFOLIO
          </span>
          <h1 className="font-display text-[2rem] sm:text-5xl lg:text-6xl font-bold text-ink tracking-tight leading-[1.0]">
            Choose a <span className="text-signal">Category.</span>
          </h1>
        </motion.div>

        {/* Minimal 6-Category Selection Grid with Scroll Parallax */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {solutionApplications.map((app, idx) => (
            <CategoryCard
              key={app.id}
              app={app}
              idx={idx}
              count={categoryCounts[app.id] ?? 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
