import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Compass, 
  Shield, 
  Database, 
  Globe, 
  Waves, 
  Cpu, 
  ArrowUpRight 
} from 'lucide-react';
import { PageRoute } from '../types';

interface BentoItem {
  id: string;
  sysTag: string;
  title: string;
  copy: string;
  icon: any;
  route: PageRoute;
  className: string;
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'shm',
    sysTag: 'Core Monitoring // 01',
    title: 'Smart Structural Health Monitoring',
    copy: 'Protect public safety around the clock. We combine smart vibration sensors, predictive software, and instant wireless alerts to identify structural movement or stress before it poses a danger.',
    icon: Activity,
    route: 'solutions/shm',
    className: 'md:col-span-2 md:row-span-2 bg-gradient-to-br from-amber-500/10 via-transparent to-amber-500/5',
  },
  {
    id: 'bridge-inspection',
    sysTag: 'Visual Inspection // 02',
    title: 'Bridge Inspections & Drone Surveys',
    copy: 'Get high-definition visual reports of hard-to-reach bridge segments safely using active drone cameras and aquatic survey equipment.',
    icon: Compass,
    route: 'solutions/bridge-inspection',
    className: 'bg-slate-900/10 dark:bg-slate-950/10',
  },
  {
    id: 'fatigue-assessment',
    sysTag: 'Fatigue Wear // 03',
    title: 'Fatigue & Lifetime Assessment',
    copy: 'Know exactly how long your assets will last. We analyze physical wearing, structural fatigue, and bending stress to calculate exact lifespans.',
    icon: Shield,
    route: 'solutions/fatigue-assessment',
    className: 'bg-slate-900/10 dark:bg-slate-950/10',
  },
  {
    id: 'asset-monitoring',
    sysTag: 'Asset Tracking // 04',
    title: 'Asset Lifecycle Management',
    copy: 'Monitor essential public utility components, structural nodes, and transport bypass tunnels through one integrated dashboard.',
    icon: Database,
    route: 'solutions/asset-monitoring',
    className: 'bg-slate-900/10 dark:bg-slate-950/10',
  },
  {
    id: 'geotechnical',
    sysTag: 'Ground Foundation // 05',
    title: 'Soil & Foundation Monitoring',
    copy: 'Detect shifting ground, landslide risks, and water pressure dynamics near supportive pillars before foundation shifts happen.',
    icon: Globe,
    route: 'solutions/geotechnical',
    className: 'bg-slate-900/10 dark:bg-slate-950/10',
  },
  {
    id: 'ndt',
    sysTag: 'Diagnostic Testing // 06',
    title: 'Non-Destructive Material Testing',
    copy: 'Identify internal material cracks and steel cable corrosion without boring or cutting, using advanced acoustic scans.',
    icon: Waves,
    route: 'solutions/ndt',
    className: 'bg-slate-900/10 dark:bg-slate-950/10',
  },
  {
    id: 'digital-engineering',
    sysTag: 'Digital Twins // 07',
    title: 'Digital Engineering & Interactive Models',
    copy: 'Design real-time interactive 3D digital models of physical structures to plan bridge repairs and simulate storm resistance.',
    icon: Cpu,
    route: 'solutions/digital-engineering',
    className: 'md:col-span-2 bg-gradient-to-r from-[#00f0ff]/5 via-transparent to-amber-500/5',
  }
];

interface SolutionsBentoProps {
  onNavigate: (route: PageRoute) => void;
}

export function SolutionsBento({ onNavigate }: SolutionsBentoProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="w-full space-y-12" id="solutions-bento-grid-container">
      {/* Dynamic Header Section */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
          <span className="text-amber-500 font-mono text-xs tracking-[0.25em] uppercase font-black">
            OUR TECHNICAL CAPABILITIES
          </span>
        </div>
        
        <h2 className="text-3xl md:text-5.5xl font-black font-display text-white uppercase tracking-tight">
          How We Protect Critical Infrastructure
        </h2>
        
        <p className="text-sm md:text-base text-slate-300 font-sans font-light leading-relaxed">
          We combine high-performance IoT sensors, safe drone inspections, and predictive data analysis to identify physical stability hazards before they impact public safety.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px] max-w-7xl mx-auto px-4 md:px-0">
        {BENTO_ITEMS.map((item) => {
          const Icon = item.icon;
          const isHovered = hoveredId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.route)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group backdrop-blur-xl bg-white/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 rounded-[24px] p-6 flex flex-col justify-between overflow-hidden relative cursor-pointer shadow-xl transition-all duration-300 transform hover:translate-y-[-4px] hover:shadow-2xl ${item.className}`}
              id={`bento-item-${item.id}`}
            >
              {/* Laser-thin animated border path on hover */}
              <AnimatePresence>
                {isHovered && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-[24px] overflow-visible">
                    <motion.rect
                      x="0.75"
                      y="0.75"
                      width="calc(100% - 1.5px)"
                      height="calc(100% - 1.5px)"
                      rx="23.25"
                      fill="none"
                      stroke="#d97706"
                      strokeWidth="1.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      exit={{ pathLength: 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                  </svg>
                )}
              </AnimatePresence>

              {/* Top Details block */}
              <div className="w-full flex justify-between items-start">
                <span className="text-xs font-mono text-amber-600 dark:text-amber-400 block font-bold uppercase tracking-wider">
                  {item.sysTag}
                </span>

                <div className={`p-2.5 rounded-xl border transition-colors ${
                  isHovered ? 'bg-amber-500 border-amber-400 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Middle Title & Copy block */}
              <div className="space-y-2 mt-4 flex-1 flex flex-col justify-end">
                <h3 className="text-lg font-display font-bold uppercase text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-300 font-sans font-light leading-relaxed line-clamp-3">
                  {item.copy}
                </p>
              </div>

              {/* Bottom detail action marker */}
              <div className="w-full border-t border-black/5 dark:border-white/5 pt-3.5 flex justify-between items-center text-xs font-mono text-slate-400 dark:text-slate-500 uppercase mt-4">
                <span>SECTOR ACCREDITED</span>
                <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform font-bold">
                  <span>LEARN MORE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
