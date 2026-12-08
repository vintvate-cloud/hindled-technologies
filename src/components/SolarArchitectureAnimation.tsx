import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Sun,
  Shield,
  Cpu,
  BatteryCharging,
  Eye,
} from "lucide-react";

// The 5 Curated Architectural Layers of HINDLED Solar Illumination
const solarLayers = [
  {
    id: 1,
    number: "01",
    title: "360° Vertical Solar Panels",
    subtitle: "Continuous All-Day Sunlight Harvest",
    tag: "Energy Generation · 0W Grid Draw",
    desc: "Vertical solar panels wrap the pole to capture direct, reflected, and diffuse sunlight from all 360 degrees. The vertical profile naturally sheds dust and rain without requiring manual cleaning or maintenance.",
    specs: ["360° All-Day Solar Capture", "Self-Cleaning Vertical Profile", "Zero Electricity Bills"],
    color: "#10B981", // Signal Emerald
    icon: Sun,
  },
  {
    id: 2,
    number: "02",
    title: "Weatherproof Storm Armor",
    subtitle: "Engineered for Harsh Outdoor Climates",
    tag: "Mechanical Armor · IP66 / IK10",
    desc: "Aluminium 6063 paired with high-impact toughened protective glass. Built to withstand high-wind cyclones, coastal salt humidity, and intense summer temperatures without degradation.",
    specs: ["High Wind Resistance", "Corrosion & Rust Proof Shell", "Impact-Resistant Shield"],
    color: "#3B82F6", // Ocean Blue
    icon: Shield,
  },
  {
    id: 3,
    number: "03",
    title: "Smart Solar Brain & Sensors",
    subtitle: "Intelligent Dusk-to-Dawn Automation",
    tag: "Smart Control · Automatic Dimming",
    desc: "Onboard microcontroller optimizes energy storage and consumption in real time. Automatically illuminates at sunset, conserves power during quiet hours, and brightens instantly upon radar motion detection.",
    specs: ["Automatic Dusk-to-Dawn", "Radar Motion Detection", "Power-Saving Adaptive Dimming"],
    color: "#8B5CF6", // Electric Purple
    icon: Cpu,
  },
  {
    id: 4,
    number: "04",
    title: "Long-Life Lithium Battery Storage",
    subtitle: "Multi-Night Continuous Power Reserve",
    tag: "Energy Storage · 3,000+ Cycles",
    desc: "High-density Lithium Iron Phosphate (LiFePO4) energy cells safely housed inside the core. Delivers up to 3 consecutive nights of uninterrupted illumination during heavy monsoons and overcast winters.",
    specs: ["Up to 3 Consecutive Nights Backup", "3,000+ Deep Life Cycles", "Safe Lithium Chemistry"],
    color: "#F59E0B", // Amber Gold
    icon: BatteryCharging,
  },
  {
    id: 5,
    number: "05",
    title: "Low-Glare Optical Illumination",
    subtitle: "Uniform Light Across Roads & Campuses",
    tag: "Optics · Low-Glare Precision",
    desc: "Precision optical lenses designed to ensure high luminaire LED light uniformly across roadways, pathways, and large public spaces with low driver glare, no dark spots, and zero upward light pollution.",
    specs: ["Uniform Roadway Coverage", "Low Driver Glare", "No Dark Spots"],
    color: "#10B981", // Signal Emerald
    icon: Eye,
  },
];

interface StackingCardProps {
  layer: (typeof solarLayers)[0];
  index: number;
  total: number;
}

function StackingCard({ layer, index, total }: StackingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = layer.icon;
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 18%", "end 18%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.15,
    restDelta: 0.001,
  });
  const stackScale = useTransform(smoothProgress, [0, 1], [1, index === total - 1 ? 1 : 0.92]);
  const stackOpacity = useTransform(smoothProgress, [0, 1], [1, index === total - 1 ? 1 : 0.72]);

  return (
    <div
      ref={cardRef}
      className={`w-full sticky top-[var(--card-top-mobile)] sm:top-[var(--card-top)] ${index === total - 1 ? "pb-2 mb-0" : "h-[66vh] sm:h-[72vh]"}`}
      style={{
        ["--card-top-mobile" as any]: `calc(5.5rem + ${index * 16}px)`,
        ["--card-top" as any]: `calc(5.5rem + ${index * 26}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale: stackScale, opacity: stackOpacity }}
        className="w-full relative rounded-[28px] sm:rounded-[44px] bg-white border border-ink/10 p-5 sm:p-12 lg:p-14 shadow-[0_-6px_25px_rgba(0,0,0,0.03),_0_25px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.12)] transition-shadow overflow-hidden group origin-top will-change-transform transform-gpu"
      >
        {/* Lightweight static glow on mobile for 60fps touch scroll; animated bloom on sm+ */}
        <div
          className="sm:hidden absolute -right-16 -top-16 w-48 h-48 rounded-full opacity-15 blur-2xl pointer-events-none"
          style={{ background: layer.color }}
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute -right-20 -top-20 w-80 h-80 rounded-full blur-[110px] pointer-events-none"
          style={{ background: layer.color }}
        />

        {/* Ghost Typography Watermark Number */}
        <span className="absolute top-4 sm:top-6 right-6 sm:right-12 font-mono text-6xl sm:text-8xl lg:text-9xl font-black text-ink/[0.03] select-none pointer-events-none">
          {layer.number}
        </span>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl"
        >
          {/* Layer Header Badge */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-8">
            <span
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${layer.color}15`,
                color: layer.color,
                borderColor: `${layer.color}35`,
                borderWidth: 1,
              }}
            >
              <Icon className="w-3.5 h-3.5" />
              LAYER {layer.number}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-ink/50 uppercase tracking-widest font-semibold">
              {layer.tag}
            </span>
          </div>

          {/* Layer Title & Subtitle */}
          <h3 className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight leading-tight">
            {layer.title}
          </h3>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-mono text-signal font-bold uppercase tracking-wider">
            {layer.subtitle}
          </p>

          {/* Short, High-End Description (Not Content Heavy) */}
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-ink/85 leading-relaxed font-normal sm:font-medium">
            {layer.desc}
          </p>

          {/* Crisp Feature Specs Strip */}
          <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-ink/10 flex flex-wrap items-center gap-2 sm:gap-3.5">
            {layer.specs.map((spec, sIdx) => (
              <span
                key={sIdx}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-stone/70 border border-ink/10 text-ink/80"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: layer.color }}
                />
                {spec}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function SolarArchitectureAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} id="solar-anatomy" className="relative z-0 bg-paper pt-12 sm:pt-20 lg:pt-32 pb-8 sm:pb-8 lg:pb-12 overflow-x-clip">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 sm:mb-14 lg:mb-20 max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-signal" />
            <span className="text-mono text-xs uppercase tracking-widest text-signal font-bold">
              SOLAR ANATOMY
            </span>
          </div>
          
          <h2 className="text-display text-ink text-[1.75rem] sm:text-4xl lg:text-5xl leading-[1.04] tracking-[-0.04em] font-bold">
            Engineered from the <span className="text-signal">inside out.</span>
          </h2>
          
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-ink/80 font-medium leading-relaxed">
            Scroll to explore how each layer works together to harvest sunlight, store clean energy, and deliver dependable all-night illumination.
          </p>
        </motion.div>

        {/* Scroll-Driven Card Stacking Container */}
        <div className="relative">
          {solarLayers.map((layer, idx) => (
            <StackingCard
              key={layer.id}
              layer={layer}
              index={idx}
              total={solarLayers.length}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default SolarArchitectureAnimation;
