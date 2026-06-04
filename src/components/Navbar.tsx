import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Layers, 
  ChevronDown, 
  ChevronRight, 
  Activity, 
  Cpu, 
  Globe, 
  Compass, 
  Shield, 
  Waves, 
  Database, 
  MapPin, 
  Mail, 
  ExternalLink,
  BookOpen,
  FileText,
  Clock,
  Phone
} from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const SOLUTIONS_ITEMS = [
  {
    id: 'shm',
    route: 'solutions/shm' as PageRoute,
    title: 'Structural Health Monitoring (SHM)',
    desc: 'Real-time monitoring solutions linking high-fidelity sensors, edge gateways, and machine learning models to reduce unplanned repairs and extend asset life.',
    icon: Activity,
    color: '#00f0ff'
  },
  {
    id: 'ndt',
    route: 'solutions/ndt' as PageRoute,
    title: 'Advanced Non-Destructive Testing (NDT)',
    desc: 'Non-invasive testing methods utilizing Ultrasonic, GPR, and acoustic technologies to uncover hidden defects.',
    icon: Waves,
    color: '#38bdf8'
  },
  {
    id: 'bridge-inspection',
    route: 'solutions/bridge-inspection' as PageRoute,
    title: 'Bridge Inspection & Assessment',
    desc: 'Comprehensive condition assessment using drone-based aerial surveys and underwater ROV inspections.',
    icon: Compass,
    color: '#0ea5e9'
  },
  {
    id: 'asset-monitoring',
    route: 'solutions/asset-monitoring' as PageRoute,
    title: 'Asset Monitoring Solutions',
    desc: 'Lifecycle management solutions providing continuous asset surveillance scaled to city-wide sensor networks.',
    icon: Database,
    color: '#00ffc2'
  },
  {
    id: 'geotechnical',
    route: 'solutions/geotechnical' as PageRoute,
    title: 'Geotechnical & Foundation',
    desc: 'Soil and foundation analysis tracking soil behavior, pore pressure, settlement, and seismic response.',
    icon: Globe,
    color: '#a855f7'
  },
  {
    id: 'fatigue-assessment',
    route: 'solutions/fatigue-assessment' as PageRoute,
    title: 'Fatigue & Life Assessment',
    desc: 'Structural lifespan evaluation via advanced fatigue analysis, vibration monitoring, and predictive diagnostics.',
    icon: Shield,
    color: '#ffb700'
  },
  {
    id: 'digital-engineering',
    route: 'solutions/digital-engineering' as PageRoute,
    title: 'Digital Engineering & BIM',
    desc: 'BIM, reality capture (LiDAR, photogrammetry), and digital twin workflows to convert site data into traceable as-built geometry.',
    icon: Cpu,
    color: '#ec4899'
  }
];

const PRODUCTS_CATEGORIES = [
  { id: 'wireless-dl', name: 'Wireless Data Acquisition', desc: 'Analog, Digital & PicoNode Data Loggers' },
  { id: 'wireless-s', name: 'Wireless Sensors', desc: 'Tilt, Laser & Vibration Meters' },
  { id: 'core-comm', name: 'Core Communications', desc: '4G Gateways, Repeaters & Broadband Nodes' },
  { id: 'wired-s', name: 'Wired Sensors', desc: 'Strain Gauges & Accelerometers' }
];

const CASE_STUDIES_ITEMS = [
  {
    route: 'case-studies/bridgepulse' as PageRoute,
    title: 'BridgePulse AI & Drone System',
    desc: 'Drone-powered photogrammetry and mesh data tracking absolute crack depth, width, and rust overlays across Andhra Pradesh.'
  },
  {
    route: 'case-studies' as PageRoute,
    title: 'Railway IoT Integrations',
    desc: '24/7 continuous monitoring, load deflection tracing, and instant alert setups deployed on active rail bridge networks.'
  }
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'products' | 'studies' | 'corporate' | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (menu: 'solutions' | 'products' | 'studies' | 'corporate') => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const navigateTo = (route: PageRoute) => {
    onNavigate(route);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="fixed top-6 left-0 right-0 z-[100] px-4 md:px-8">
      <div 
        className="max-w-7xl mx-auto bg-slate-950/60 backdrop-blur-md rounded-[2rem] px-5 py-3 md:px-8 border border-slate-800/80 flex justify-between items-center relative shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
        onMouseLeave={handleMouseLeave}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/3 to-transparent pointer-events-none rounded-[2rem]" />

        {/* Brand logo & Secure pulse indicator */}
        <div className="flex items-center gap-6 relative z-10">
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 FocusOutline cursor-pointer text-left focus:outline-none"
            aria-label="Sentra Home"
          >
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-transform hover:scale-105">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-black tracking-tight uppercase leading-none text-white font-extrabold flex items-center gap-1.5">
                Sentra
              </span>
              <span className="text-xs font-mono tracking-[0.15em] text-amber-500/95 uppercase leading-none mt-1 font-semibold">
                A Clove Technologies Platform
              </span>
            </div>
          </button>
          
          {/* Active indicator */}
          <div className="hidden lg:flex items-center gap-2 px-4 border-l border-slate-800">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_12px_#f59e0b] animate-pulse shrink-0" />
            <span className="text-xs font-mono uppercase tracking-[0.1em] text-amber-500/80 font-bold font-medium">
              SECURE MONITORING NETWORK / ONLINE
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Cluster */}
        <div className="hidden md:flex items-center gap-8 text-[9.5px] font-mono uppercase tracking-[0.25em] text-slate-300 relative z-10">
          
          <button
            onClick={() => navigateTo('home')}
            className={`transition-all relative py-2 cursor-pointer focus:outline-none ${currentPage === 'home' ? 'text-amber-500 font-bold' : 'text-slate-300 hover:text-amber-500'}`}
          >
            Home
            {currentPage === 'home' && (
              <motion.span layoutId="nav-glow-indicator" className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-amber-500 shadow-[0_0_10px_#f59e0b]" />
            )}
          </button>

          {/* SOLUTIONS DROPDOWN CONTAINER */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('solutions')}
          >
            <button
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${currentPage.startsWith('solutions/') ? 'text-amber-500 font-bold animate-pulse' : 'text-slate-300 hover:text-amber-500'}`}
            >
              <span>Solutions</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:rotate-180" />
            </button>
            
            <AnimatePresence>
              {activeDropdown === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute left-1/2 -translate-x-[40%] top-full mt-4 w-[580px] bg-slate-950/95 border border-slate-800 rounded-2xl p-6 shadow-[0_30px_70px_rgba(0,0,0,0.95)] backdrop-blur-3xl"
                >
                  <div className="absolute top-0 left-12 w-4 h-4 bg-slate-950 border-t border-l border-slate-800 -translate-y-2 rotate-45" />
                  
                  <div className="mb-4 pb-2 border-b border-slate-800 flex justify-between items-center gap-2">
                    <span className="text-xs tracking-widest text-slate-400 font-bold block">🧭 SOLUTIONS DEPLOYMENT REGISTRY</span>
                    <span className="text-xs text-amber-500 font-mono bg-amber-500/15 px-2 py-0.5 rounded font-bold shrink-0">7 ACTIVE MODULES</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                    {SOLUTIONS_ITEMS.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => navigateTo(item.route)}
                          className="group/item flex flex-col gap-1.5 p-3 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/40 text-left transition-all cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-slate-900/50 flex items-center justify-center border border-slate-800 group-hover/item:border-amber-500/30 transition-all">
                              <IconComponent className="w-4 h-4 text-amber-500" />
                            </div>
                            <span className="text-[10px] text-white/90 font-bold tracking-wide uppercase group-hover/item:text-amber-500 transition-colors">
                              {item.title}
                            </span>
                          </div>
                          <p className="text-[9.5px] leading-relaxed text-slate-400 font-sans lowercase first-letter:uppercase normal-case tracking-normal">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PRODUCTS CATALOG DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('products')}
          >
            <button
              onClick={() => navigateTo('products')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${currentPage === 'products' ? 'text-amber-500 font-bold' : 'text-slate-300 hover:text-amber-500'}`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[380px] bg-slate-950/95 border border-slate-800 rounded-2xl p-5 shadow-[0_30px_70px_rgba(0,0,0,0.95)] backdrop-blur-3xl"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-950 border-t border-l border-slate-800 -translate-y-2 rotate-45" />

                  <div className="mb-3 pb-2 border-b border-slate-800 flex justify-between items-center gap-2">
                    <span className="text-xs tracking-widest text-slate-400 font-bold block">⚙️ HARDWARE MATRIX HARDWARE</span>
                    <span className="text-xs text-amber-500 font-mono bg-amber-500/15 px-2 py-0.5 rounded font-bold hover:underline cursor-pointer shrink-0" onClick={() => navigateTo('products')}>PORTFOLIO</span>
                  </div>

                  <div className="space-y-2">
                    {PRODUCTS_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => navigateTo('products')}
                        className="w-full text-left p-2.5 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/40 flex items-center justify-between group/item cursor-pointer"
                      >
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-white/80 font-bold tracking-wide block uppercase group-hover/item:text-amber-500">
                            {cat.name}
                          </span>
                          <span className="text-[8.5px] font-sans text-slate-400 block normal-case font-light">
                            {cat.desc}
                          </span>
                        </div>
                        <ChevronRight className="w-4.5 h-4.5 text-slate-500 group-hover/item:text-amber-500 group-hover/item:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CASE STUDIES TABBED LIST */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('studies')}
          >
            <button
              onClick={() => navigateTo('case-studies')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${currentPage.startsWith('case-studies') ? 'text-amber-500 font-bold' : 'text-slate-300 hover:text-amber-500'}`}
            >
              <span>Case Studies</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'studies' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute left-1/2 -translate-x-[45%] top-full mt-4 w-[460px] bg-slate-950/95 border border-slate-800 rounded-2xl p-5 shadow-[0_30px_70px_rgba(0,0,0,0.95)] backdrop-blur-3xl"
                >
                  <div className="absolute top-0 right-24 w-4 h-4 bg-slate-950 border-t border-l border-slate-800 -translate-y-2 rotate-45" />

                  <div className="mb-3 pb-2 border-b border-slate-800 flex justify-between items-center gap-2">
                    <span className="text-xs tracking-widest text-slate-400 font-bold block">📊 ENTERPRISE VALIDATION PORTAL</span>
                    <span className="text-xs text-amber-500 hover:underline focus:outline-none bg-amber-500/15 px-2 py-0.5 rounded font-bold cursor-pointer shrink-0" onClick={() => navigateTo('case-studies')}>ACTIVE_STUDIES</span>
                  </div>

                  <div className="space-y-3">
                    {CASE_STUDIES_ITEMS.map((study) => (
                      <button
                        key={study.route}
                        onClick={() => navigateTo(study.route)}
                        className="w-full text-left p-3 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/40 flex flex-col gap-1 group/item cursor-pointer"
                      >
                        <span className="text-[10px] text-white/90 font-bold tracking-wide block uppercase group-hover/item:text-amber-500">
                          {study.title}
                        </span>
                        <p className="text-[9.5px] font-sans text-slate-400 leading-relaxed font-light lowercase first-letter:uppercase normal-case tracking-normal">
                          {study.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CORPORATE (ABOUT, FAQ & CONTACT PARAMETERS) */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('corporate')}
          >
            <button
              onClick={() => navigateTo('about')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${currentPage === 'about' || currentPage === 'contact' ? 'text-amber-500 font-bold' : 'text-slate-300 hover:text-amber-500'}`}
            >
              <span>Corporate</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'corporate' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="absolute right-0 top-full mt-4 w-[280px] bg-slate-950/95 border border-slate-800 rounded-2xl p-4 shadow-[0_30px_70px_rgba(0,0,0,0.95)] backdrop-blur-3xl"
                >
                  <div className="absolute top-0 right-10 w-4 h-4 bg-slate-950 border-t border-l border-slate-800 -translate-y-2 rotate-45" />

                  <div className="space-y-1">
                    <button
                      onClick={() => navigateTo('about')}
                      className={`w-full text-left p-2.5 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/40 flex items-center justify-between group/item cursor-pointer ${currentPage === 'about' ? 'bg-slate-900/40' : ''}`}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-amber-500" />
                        <span className="text-[10px] text-white/80 font-bold tracking-wide block uppercase group-hover/item:text-amber-500">
                          Team Profile & FAQ
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover/item:text-amber-500 transition-all" />
                    </button>

                    <button
                      onClick={() => navigateTo('contact')}
                      className={`w-full text-left p-2.5 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/40 flex items-center justify-between group/item cursor-pointer ${currentPage === 'contact' ? 'bg-slate-900/40' : ''}`}
                    >
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-500" />
                        <span className="text-[10px] text-white/80 font-bold tracking-wide block uppercase group-hover/item:text-amber-500">
                          Secure Contact Node
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover/item:text-amber-500 transition-all" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Mobile menu toggle action */}
        <div className="md:hidden flex items-center gap-4 z-20">
          <div className="flex items-center gap-1.5 bg-slate-900/50 border border-slate-800 py-1.5 px-3 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xs font-mono tracking-widest text-amber-500 font-bold">ONLINE</span>
          </div>

          <button 
            className="text-white/80 hover:text-white p-1 cursor-pointer focus:outline-none" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer with smooth responsive lists */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-4 right-4 mt-3 bg-slate-950/98 backdrop-blur-3xl border border-slate-800 rounded-2xl p-6 shadow-2xl z-[110] flex flex-col gap-4 text-xs font-mono uppercase tracking-widest text-left max-h-[80vh] overflow-y-auto"
          >
            <div className="pb-2 border-b border-slate-800 font-bold text-[8px] text-slate-500 tracking-[0.2em] flex justify-between">
              <span>SENTRA CORE RUNTIME</span>
              <span className="text-amber-500">SECURE GATEWAY</span>
            </div>

            <button 
              onClick={() => navigateTo('home')}
              className={`flex items-center justify-between py-2 border-b border-slate-800 cursor-pointer hover:text-amber-500 ${currentPage === 'home' ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
            >
              <span>01 // Home</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* SOLUTIONS EXPANSION FOR MOBILE */}
            <div className="flex flex-col gap-1.5 py-1">
              <span className="text-[9px] text-slate-500 px-2 tracking-[0.2em] font-extrabold block">Solutions Registry</span>
              {SOLUTIONS_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.route)}
                  className={`flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-900 cursor-pointer ${currentPage === item.route ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] capitalize leading-relaxed text-left font-sans normal-case">{item.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              ))}
            </div>

            <button 
              onClick={() => navigateTo('products')}
              className={`flex items-center justify-between py-2 border-b border-slate-800 cursor-pointer hover:text-amber-500 ${currentPage === 'products' ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
            >
              <span>02 // Hardware Catalog</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button 
              onClick={() => navigateTo('case-studies')}
              className={`flex items-center justify-between py-2 border-b border-slate-800 cursor-pointer hover:text-amber-500 ${currentPage.startsWith('case-studies') ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
            >
              <span>03 // Enterprise Case Studies</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button 
              onClick={() => navigateTo('about')}
              className={`flex items-center justify-between py-2 cursor-pointer hover:text-amber-500 ${currentPage === 'about' ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
            >
              <span>04 // About & Corporate</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button 
              onClick={() => navigateTo('contact')}
              className={`flex items-center justify-between py-2 border-t border-slate-800 cursor-pointer hover:text-amber-500 ${currentPage === 'contact' ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}
            >
              <span>05 // Secure Contact Node</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
