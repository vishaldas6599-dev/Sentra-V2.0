import { motion } from 'motion/react';
import { 
  Activity, 
  Waves, 
  Compass, 
  Database, 
  ArrowRight,
  Sparkles,
  Shield
} from 'lucide-react';
import { useTranslation } from '../LanguageContext';
import { PageRoute } from '../types';

interface CinematicSolutionsGridProps {
  /**
   * Callback to navigate within the app.
   */
  onNavigate?: (route: PageRoute) => void;
}

interface SolutionItem {
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  route: PageRoute;
  accentGlow: string;
}

export function CinematicSolutionsGrid({ onNavigate }: CinematicSolutionsGridProps) {
  const { t } = useTranslation();

  // Pillar 1: Content array containing the exact 4 services with their original website descriptions
  const solutions: SolutionItem[] = [
    {
      title: "Structural Health Monitoring (SHM)",
      subtitle: "REAL-TIME STRUCTURAL SURVEILLANCE & IOT",
      description: "At Sentra, we help infrastructure owners, contractors, and operators monitor the health of structures through purpose-built IoT systems. From deploying GNSS meters and tilt sensors to running edge AI for instant anomaly detection and feeding digital twin dashboards, we deliver an end-to-end service tailored to your asset type and risk profile. Whether you need short-term construction monitoring or permanent asset surveillance, our solutions scale from single-structure deployments to city-wide sensor networks.",
      icon: Activity,
      route: "solutions/shm" as PageRoute,
      accentGlow: "rgba(244, 129, 32, 0.4)"
    },
    {
      title: "Non-Destructive Testing (NDT)",
      subtitle: "ADVANCED SUBSURFACE MATERIAL DIAGNOSTICS",
      description: "At Sentra, we help infrastructure owners, contractors, and operators monitor the health of structures through purpose-built IoT systems. From deploying GNSS meters and tilt sensors to running edge AI for instant anomaly detection and feeding digital twin dashboards, we deliver an end-to-end service tailored to your asset type and risk profile. Whether you need short-term construction monitoring or permanent asset surveillance, our solutions scale from single-structure deployments to city-wide sensor networks.",
      icon: Shield,
      route: "solutions/ndt" as PageRoute,
      accentGlow: "rgba(14, 165, 233, 0.4)"
    },
    {
      title: "Bridge Inspection",
      subtitle: "AUTONOMOUS AERIAL & SEABED CAPTURE",
      description: "At Sentra, we help infrastructure owners, contractors, and operators monitor the health of structures through purpose-built IoT systems. From deploying GNSS meters and tilt sensors to running edge AI for instant anomaly detection and feeding digital twin dashboards, we deliver an end-to-end service tailored to your asset type and risk profile. Whether you need short-term construction monitoring or permanent asset surveillance, our solutions scale from single-structure deployments to city-wide sensor networks.",
      icon: Compass,
      route: "solutions/bridge-inspection" as PageRoute,
      accentGlow: "rgba(168, 85, 247, 0.4)"
    },
    {
      title: "Asset Monitoring",
      subtitle: "CORRIDOR CONSOLIDATION & RISK PROFILES",
      description: "At Sentra, we help infrastructure owners, contractors, and operators monitor the health of structures through purpose-built IoT systems. From deploying GNSS meters and tilt sensors to running edge AI for instant anomaly detection and feeding digital twin dashboards, we deliver an end-to-end service tailored to your asset type and risk profile. Whether you need short-term construction monitoring or permanent asset surveillance, our solutions scale from single-structure deployments to city-wide sensor networks.",
      icon: Database,
      route: "solutions/asset-monitoring" as PageRoute,
      accentGlow: "rgba(52, 211, 153, 0.4)"
    }
  ];

  // Pillar 2: Viewport container spring physics and staggered reveal configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05
      }
    }
  };

  // Pillar 2/3: Spring physics reveal card states
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      scale: 0.95 
    },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100, 
        damping: 20
      }
    }
  };

  return (
    <section 
      className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto bg-transparent overflow-hidden"
      id="cinematic-solutions-spring-grid-region"
    >
      {/* Background ambient aesthetic lighting glow fields */}
      <div className="absolute top-[30%] left-[-15%] w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-amber-500/5 blur-[150px] pointer-events-none select-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none select-none" />

      {/* Center aligned top headers */}
      <div className="max-w-4xl mx-auto text-center mb-20 space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 select-none">
          <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
          <span className="text-amber-500 font-mono text-[9px] font-extrabold tracking-[0.25em] uppercase">
            {t("ACTIVE DIVISION REGISTRY")}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5vw font-display font-black text-white uppercase tracking-tight">
          {t("Core Solutions")}
        </h2>
        <p className="text-sm md:text-base text-slate-350 max-w-2xl mx-auto font-light leading-relaxed font-sans">
          {t("Explore the specialized structural telemetry and non-destructive material diagnostic methodologies built to safeguard modern civil architecture.")}
        </p>
      </div>

      {/* Pillar 2 Grid Container Wrapper with Spring Staggering */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        // Pillar 1: Required CSS Grid structure with 2 columns
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-7xl mx-auto bg-transparent"
      >
        {solutions.map((sol, index) => {
          const IconComponent = sol.icon;
          return (
            <motion.div
              key={sol.title}
              variants={cardVariants}
              onClick={() => onNavigate?.(sol.route)}
              // Pillar 3: Real Glassmorphism Standard Class + High performance Hover transitions & translate
              className="group bg-slate-950/20 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] rounded-3xl p-10 relative overflow-hidden flex flex-col justify-between hover:bg-white/5 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(244,129,32,0.15)] transition-all duration-300 cursor-pointer select-none"
              style={{
                perspective: 1000
              }}
            >
              {/* Subtle hover gradient node active flare */}
              <div 
                className="absolute -top-16 -left-16 w-40 h-40 rounded-full blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" 
                style={{ backgroundColor: sol.accentGlow }}
              />

              <div>
                {/* Pillar 4: Brand Accent wrapped icon with glowing overlay */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-amber-500 drop-shadow-[0_0_15px_rgba(244,129,32,0.5)] bg-amber-500/10 p-4 rounded-2xl w-fit group-hover:scale-105 transition-transform duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <span className="font-mono text-[9px] text-white/20 font-bold group-hover:text-amber-500/40 transition-colors duration-300">
                    SYS_NODE_0{index + 1}
                  </span>
                </div>

                {/* Metadata sub-header label */}
                <span className="block font-mono text-[9px] tracking-widest text-amber-500 font-extrabold uppercase mb-2">
                  {t(sol.subtitle)}
                </span>

                {/* Pillar 4: Card Headers */}
                <h3 className="text-3xl font-display font-bold text-white mb-4 mt-6 tracking-tight leading-tight group-hover:text-amber-500 transition-colors duration-300">
                  {t(sol.title)}
                </h3>

                {/* Pillar 4: Card Description Body */}
                <p className="text-slate-300 leading-relaxed text-lg font-sans font-light mb-8">
                  {t(sol.description)}
                </p>
              </div>

              {/* Intuitive dynamic system connection card link footer */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                <span className="text-[10px] font-mono text-white/45 group-hover:text-white transition-colors duration-250 font-bold uppercase">
                  {t("EXPLORE SYSTEM NODE")}
                </span>
                <div className="flex items-center gap-1.5 text-white/35 group-hover:text-amber-500 transition-colors duration-300">
                  <span className="font-mono text-[8px] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    {t("INIT")}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
