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
  Phone,
  Radio,
  Server,
  Zap,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';
import { PageRoute } from '../types';
import { useTheme } from '../ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { useTranslation } from '../LanguageContext';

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
    title: 'BridgePulse Drone System',
    desc: 'Drone-powered photogrammetry and mesh data tracking absolute crack depth, width, and rust overlays.'
  },
  {
    route: 'case-studies' as PageRoute,
    title: 'Railway IoT Integrations',
    desc: '24/7 continuous monitoring, load deflection tracing, and instant alert setups deployed on active rail bridge networks.'
  }
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { theme } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'products' | 'studies' | 'corporate' | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Close language dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync Live UTC clock in Navbar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.getUTCFullYear() + '-' + 
        String(now.getUTCMonth()+1).padStart(2, '0') + '-' + 
        String(now.getUTCDate()).padStart(2, '0') + ' ' + 
        String(now.getUTCHours()).padStart(2, '0') + ':' + 
        String(now.getUTCMinutes()).padStart(2, '0') + ':' + 
        String(now.getUTCSeconds()).padStart(2, '0') + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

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
      {/* Premium Glassmorphic Container with clean theme compatibility */}
      <div 
        className={`max-w-7xl mx-auto rounded-[2rem] px-5 py-3 md:px-8 border flex justify-between items-center relative transition-all duration-300 z-[100] ${
          theme === 'light' 
            ? 'bg-white/85 border-slate-200/90 shadow-[0_15px_40px_rgba(30,41,59,0.08)] text-slate-800' 
            : 'bg-slate-950/45 border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-slate-300'
        } backdrop-blur-2xl`}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`absolute inset-0 pointer-events-none rounded-[2rem] bg-gradient-to-r ${
          theme === 'light' ? 'from-amber-500/[0.02] to-slate-500/[0.01]' : 'from-amber-500/5 via-transparent to-white/2'
        }`} />

        {/* Brand logo & Secure active indicator */}
        <div className="flex items-center gap-6 relative z-10">
          <button 
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 cursor-pointer text-left focus:outline-none group"
            aria-label="Sentra Home"
          >
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-transform group-hover:scale-105">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-display font-black tracking-tight uppercase leading-none font-extrabold flex items-center gap-1.5 ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}>
                Sentra
              </span>
              <span className={`text-xs font-mono tracking-[0.14em] uppercase leading-none mt-1 font-semibold ${
                theme === 'light' ? 'text-amber-600/90' : 'text-amber-500/90'
              }`}>
                {t("A Clove Technologies Platform")}
              </span>
            </div>
          </button>
          
          {/* Active status indicator */}
          <div className={`hidden lg:flex items-center gap-2 px-4 border-l ${
            theme === 'light' ? 'border-slate-200' : 'border-white/10'
          }`}>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_12px_#f59e0b] animate-pulse shrink-0" />
            <span className={`text-xs font-mono uppercase tracking-[0.1em] font-bold ${
              theme === 'light' ? 'text-amber-700' : 'text-amber-500/80'
            }`}>
              {t("Monitoring Active")}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Cluster */}
        <div className={`hidden md:flex items-center gap-8 text-[9.5px] font-mono uppercase tracking-[0.25em] relative z-10 ${
          theme === 'light' ? 'text-slate-600' : 'text-slate-300'
        }`}>
          
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`transition-all relative py-2 cursor-pointer focus:outline-none ${
              currentPage === 'home' 
                ? (theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-500 font-bold') 
                : (theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500')
            }`}
          >
            {t("Home")}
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
              type="button"
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${
                currentPage.startsWith('solutions/') 
                  ? (theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-500 font-bold') 
                  : (theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500')
              }`}
            >
              <span>{t("Solutions")}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:rotate-180" />
            </button>
            
            <AnimatePresence>
              {activeDropdown === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className={`absolute left-1/2 -translate-x-[40%] top-full mt-4 w-[580px] border rounded-2xl p-6 backdrop-blur-3xl shadow-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-slate-800' 
                      : 'bg-slate-950/95 border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.95)] text-slate-300'
                  }`}
                >
                  <div className={`absolute top-0 left-12 w-4 h-4 border-t border-l -translate-y-2 rotate-45 ${
                    theme === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-950 border-white/10'
                  }`} />
                  
                  <div className={`mb-4 pb-2 border-b flex justify-between items-center gap-2 ${
                    theme === 'light' ? 'border-slate-100' : 'border-white/15'
                  }`}>
                    <span className={`text-xs tracking-widest font-bold block ${theme === 'light' ? 'text-slate-400' : 'text-slate-400'}`}>🧭 Structural Solutions Portfolio</span>
                    <span className="text-xs text-amber-600 font-mono bg-amber-500/10 px-2 py-0.5 rounded font-bold shrink-0">7 Solutions</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                    {SOLUTIONS_ITEMS.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => navigateTo(item.route)}
                          className={`group/item flex flex-col gap-1.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            theme === 'light' 
                              ? 'border-transparent hover:border-slate-100 hover:bg-slate-50' 
                              : 'border-transparent hover:border-white/10 hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                              theme === 'light' ? 'bg-slate-100 border-slate-200 group-hover/item:border-amber-500/30' : 'bg-slate-900/50 border-white/10 group-hover/item:border-amber-500/30'
                            }`}>
                              <IconComponent className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                            </div>
                            <span className={`text-[10px] font-bold tracking-wide uppercase transition-colors ${
                              theme === 'light' ? 'text-slate-800 group-hover/item:text-amber-600' : 'text-white/90 group-hover/item:text-amber-500'
                            }`}>
                              {t(item.title)}
                            </span>
                          </div>
                          <p className={`text-[9.5px] leading-relaxed font-sans normal-case tracking-normal ${
                            theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            {t(item.desc)}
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
              type="button"
              onClick={() => navigateTo('products')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${
                currentPage === 'products' 
                  ? (theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-500 font-bold') 
                  : (theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500')
              }`}
            >
              <span>{t("Products")}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className={`absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[380px] border rounded-2xl p-5 backdrop-blur-3xl shadow-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-slate-800' 
                      : 'bg-slate-950/95 border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.95)] text-slate-300'
                  }`}
                >
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 border-t border-l -translate-y-2 rotate-45 ${
                    theme === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-950 border-white/10'
                  }`} />

                  <div className={`mb-3 pb-2 border-b flex justify-between items-center gap-2 ${
                    theme === 'light' ? 'border-slate-100' : 'border-white/15'
                  }`}>
                    <span className="text-xs tracking-widest text-slate-400 font-bold block">⚙️ Sensors & Gateways</span>
                    <span className="text-xs text-amber-600 font-mono bg-amber-500/15 px-2 py-0.5 rounded font-bold hover:underline cursor-pointer shrink-0" onClick={() => navigateTo('products')}>PORTFOLIO</span>
                  </div>

                  <div className="space-y-2">
                    {PRODUCTS_CATEGORIES.map((cat) => (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => navigateTo('products')}
                        className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between group/item cursor-pointer ${
                          theme === 'light' 
                            ? 'border-transparent hover:border-slate-100 hover:bg-slate-50' 
                            : 'border-transparent hover:border-white/10 hover:bg-white/5'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className={`text-[10px] font-bold tracking-wide block uppercase ${
                            theme === 'light' ? 'text-slate-800 group-hover/item:text-amber-600' : 'text-white/80 group-hover/item:text-amber-500'
                          }`}>
                            {t(cat.name)}
                          </span>
                          <span className={`text-[8.5px] font-sans block font-light ${
                            theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            {t(cat.desc)}
                          </span>
                        </div>
                        <ChevronRight className="w-4.5 h-4.5 text-slate-400 group-hover/item:text-amber-600 group-hover/item:translate-x-1 transition-all" />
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
              type="button"
              onClick={() => navigateTo('case-studies')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${
                currentPage.startsWith('case-studies') 
                  ? (theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-500 font-bold') 
                  : (theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500')
              }`}
            >
              <span>{t("Case Studies")}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'studies' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className={`absolute left-1/2 -translate-x-[45%] top-full mt-4 w-[460px] border rounded-2xl p-5 backdrop-blur-3xl shadow-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-slate-800' 
                      : 'bg-slate-950/95 border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.95)] text-slate-300'
                  }`}
                >
                  <div className={`absolute top-0 right-24 w-4 h-4 border-t border-l -translate-y-2 rotate-45 ${
                    theme === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-950 border-white/10'
                  }`} />

                  <div className={`mb-3 pb-2 border-b flex justify-between items-center gap-2 ${
                    theme === 'light' ? 'border-slate-100' : 'border-white/15'
                  }`}>
                    <span className="text-xs tracking-widest text-slate-400 font-bold block">📊 Infrastructure Case Studies</span>
                    <span className="text-xs text-amber-600 hover:underline focus:outline-none bg-amber-500/15 px-2 py-0.5 rounded font-bold cursor-pointer shrink-0" onClick={() => navigateTo('case-studies')}>ACTIVE_STUDIES</span>
                  </div>

                  <div className="space-y-3">
                    {CASE_STUDIES_ITEMS.map((study) => (
                      <button
                        type="button"
                        key={study.route}
                        onClick={() => navigateTo(study.route)}
                        className={`w-full text-left p-3 rounded-xl border flex flex-col gap-1 group/item cursor-pointer ${
                          theme === 'light' 
                            ? 'border-transparent hover:border-slate-100 hover:bg-slate-50' 
                            : 'border-transparent hover:border-white/10 hover:bg-white/5'
                        }`}
                      >
                        <span className={`text-[10px] font-bold tracking-wide block uppercase ${
                          theme === 'light' ? 'text-slate-800 group-hover/item:text-amber-600' : 'text-white/90 group-hover/item:text-amber-500'
                        }`}>
                          {t(study.title)}
                        </span>
                        <p className={`text-[9.5px] font-sans leading-relaxed font-light ${
                          theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                        }`}>
                          {t(study.desc)}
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
              type="button"
              onClick={() => navigateTo('about')}
              className={`transition-all py-2 flex items-center gap-1.5 cursor-pointer focus:outline-none ${
                currentPage === 'about' || currentPage === 'contact' 
                  ? (theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-500 font-bold') 
                  : (theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500')
              }`}
            >
              <span>{t("Corporate")}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'corporate' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className={`absolute right-0 top-full mt-4 w-[280px] border rounded-2xl p-4 backdrop-blur-3xl shadow-xl ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-slate-800' 
                      : 'bg-slate-950/95 border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.95)] text-slate-300'
                  }`}
                >
                  <div className={`absolute top-0 right-10 w-4 h-4 border-t border-l -translate-y-2 rotate-45 ${
                    theme === 'light' ? 'bg-white border-slate-200/80' : 'bg-slate-950 border-white/10'
                  }`} />

                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => navigateTo('about')}
                      className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between group/item cursor-pointer ${
                        currentPage === 'about' 
                          ? (theme === 'light' ? 'bg-slate-100' : 'bg-white/10') 
                          : 'border-transparent hover:border-slate-100 hover:bg-slate-50 dark:hover:border-white/10 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        <span className={`text-[10px] font-bold tracking-wide block uppercase ${
                          theme === 'light' ? 'text-slate-800 group-hover/item:text-amber-600' : 'text-white/80 group-hover/item:text-amber-500'
                        }`}>
                          {t("About Sentra & FAQ")}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-amber-600 transition-all" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateTo('contact')}
                      className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between group/item cursor-pointer ${
                        currentPage === 'contact' 
                          ? (theme === 'light' ? 'bg-slate-100' : 'bg-white/10') 
                          : 'border-transparent hover:border-slate-100 hover:bg-slate-50 dark:hover:border-white/10 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        <span className={`text-[10px] font-bold tracking-wide block uppercase ${
                          theme === 'light' ? 'text-slate-800 group-hover/item:text-amber-600' : 'text-white/80 group-hover/item:text-amber-500'
                        }`}>
                          {t("Contact Support")}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-amber-600 transition-all" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* HIGH POLISHED DESKTOP LANGUAGE DROPDOWN */}
          <div className="relative shrink-0" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`p-2 rounded-xl border flex items-center gap-1.5 cursor-pointer focus:outline-none transition-all duration-300 text-[10px] font-mono uppercase tracking-wider ${
                theme === 'light' 
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]' 
                  : 'bg-slate-900/40 border-white/10 text-slate-300 hover:bg-white/5 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
              <span>{language.toUpperCase()}</span>
              <ChevronDown className={`w-3 h-3 opacity-60 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`absolute right-0 top-full mt-3 w-[285px] border rounded-xl p-2.5 backdrop-blur-3xl shadow-xl z-50 ${
                    theme === 'light' 
                      ? 'bg-white/95 border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] text-slate-800' 
                      : 'bg-slate-950/95 border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.95)] text-slate-300'
                  }`}
                >
                  <p className="text-[7.5px] font-mono font-black uppercase text-amber-500 mb-1.5 px-1.5 tracking-widest">
                    Select Language / क्षेत्र
                  </p>
                  <div className="grid grid-cols-2 gap-1 border-0">
                    {[
                      { code: 'en' as const, name: 'English', flag: '🇺🇸' },
                      { code: 'es' as const, name: 'Español', flag: '🇪🇸' },
                      { code: 'hi' as const, name: 'हिन्दी', flag: '🇮🇳' },
                      { code: 'te' as const, name: 'తెలుగు', flag: '🇮🇳' },
                      { code: 'ta' as const, name: 'தமிழ்', flag: '🇮🇳' },
                      { code: 'bn' as const, name: 'বাংলা', flag: '🇮🇳' },
                      { code: 'kn' as const, name: 'ಕನ್ನಡ', flag: '🇮🇳' },
                      { code: 'mr' as const, name: 'मराठी', flag: '🇮🇳' }
                    ].map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLanguage(item.code);
                          setIsLangOpen(false);
                        }}
                        className={`text-left px-2 py-1.5 rounded-xl border flex items-center gap-1.5 font-bold transition-all text-[8.5px] font-mono tracking-wider cursor-pointer truncate ${
                          language === item.code
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-500 font-extrabold'
                            : 'border-transparent hover:border-slate-100 dark:hover:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'
                        }`}
                      >
                        <span className="shrink-0">{item.flag}</span>
                        <span className="truncate">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* HIGH POLISHED DESKTOP THEME SWAPPER */}
          <ThemeToggle />

        </div>

        {/* Mobile menu toggle action */}
        <div className="md:hidden flex items-center gap-3 z-20">
          
          {/* Quick theme toggler for mobile header */}
          <ThemeToggle />

          <div className={`flex items-center gap-1.5 border py-1.5 px-3 rounded-full ${
            theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-slate-900/50 border-white/10'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className={`text-[10px] font-mono tracking-widest font-bold ${
              theme === 'light' ? 'text-amber-700' : 'text-amber-500'
            }`}>ACTIVE</span>
          </div>

          <button 
            type="button"
            className={`p-2 cursor-pointer focus:outline-none rounded-full border transition-all ${
              theme === 'light' 
                ? 'text-slate-800 bg-slate-100 hover:bg-slate-200 border-slate-200' 
                : 'text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border-white/5'
            }`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Highly luxurious, responsive mobile drawer menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -25, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute left-4 right-4 mt-3 border rounded-[2rem] p-6 sm:p-8 shadow-xl z-[90] flex flex-col gap-6 text-xs font-mono uppercase tracking-widest text-left max-h-[82vh] overflow-y-auto ${
              theme === 'light' 
                ? 'bg-white/95 border-slate-200 text-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.1)]' 
                : 'bg-slate-950/95 border-white/10 text-slate-300 shadow-[0_30px_70px_rgba(0,0,0,0.95)]'
            }`}
          >
            {/* Fine grid accent effect matching background */}
            <div className={`absolute inset-0 opacity-[0.03] pointer-events-none rounded-[2rem] ${
              theme === 'light' ? 'bg-slate-300' : 'bg-cyber-grid-fine'
            }`} />
            
            {/* Mobile Header Block */}
            <div className={`pb-3 border-b font-bold text-[8.5px] tracking-[0.2em] flex justify-between items-center relative z-10 ${
              theme === 'light' ? 'border-slate-100 text-slate-500' : 'border-white/10 text-slate-500'
            }`}>
              <span className="flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
                {t("Sentra Platform")}
              </span>
              <span className={`font-black px-2 py-0.5 rounded text-[8px] tracking-widest uppercase font-mono ${
                theme === 'light' ? 'text-amber-700 bg-amber-500/10' : 'text-amber-500 bg-amber-500/10 border border-amber-500/20'
              }`}>
                {t("Connected")}
              </span>
            </div>

            {/* Main grid separation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
              
              {/* Left Wing: System Directories */}
              <div className="space-y-4">
                <span className={`text-[10px] font-bold tracking-[0.18em] border-l-2 border-amber-500 pl-2 block uppercase ${
                  theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {t("Navigation Menu")}
                </span>
                
                <div className="flex flex-col gap-1.5">
                  <button 
                    type="button"
                    onClick={() => navigateTo('home')}
                    className={`flex items-center justify-between py-3 px-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                      currentPage === 'home' 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 font-extrabold' 
                        : (theme === 'light' 
                            ? 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100' 
                            : 'bg-white/2 border-transparent text-slate-300 hover:bg-white/5')
                    }`}
                  >
                    <span>01 // {t("Home")}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => navigateTo('products')}
                    className={`flex items-center justify-between py-3 px-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                      currentPage === 'products' 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 font-extrabold' 
                        : (theme === 'light' 
                            ? 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100' 
                            : 'bg-white/2 border-transparent text-slate-300 hover:bg-white/5')
                    }`}
                  >
                    <span>02 // {t("Products")}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => navigateTo('case-studies')}
                    className={`flex items-center justify-between py-3 px-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                      currentPage.startsWith('case-studies') 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 font-extrabold' 
                        : (theme === 'light' 
                            ? 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100' 
                            : 'bg-white/2 border-transparent text-slate-300 hover:bg-white/5')
                    }`}
                  >
                    <span>03 // {t("Case Studies")}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => navigateTo('about')}
                    className={`flex items-center justify-between py-3 px-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                      currentPage === 'about' 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 font-extrabold' 
                        : (theme === 'light' 
                            ? 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100' 
                            : 'bg-white/2 border-transparent text-slate-300 hover:bg-white/5')
                    }`}
                  >
                    <span>04 // {t("About Sentra & FAQ")}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {/* Mobile Language Swapper */}
                <div className="mt-6 pt-6 border-t border-dashed border-slate-200 dark:border-white/10 flex flex-col gap-3">
                  <span className={`text-[10px] font-bold tracking-[0.18em] border-l-2 border-amber-500 pl-2 block uppercase ${
                    theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    Language / भाषा / क्षेत्र
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { code: 'en' as const, name: 'EN (English)', flag: '🇺🇸' },
                      { code: 'es' as const, name: 'ES (Español)', flag: '🇪🇸' },
                      { code: 'hi' as const, name: 'HI (हिन्दी)', flag: '🇮🇳' },
                      { code: 'te' as const, name: 'TE (తెలుగు)', flag: '🇮🇳' },
                      { code: 'ta' as const, name: 'TA (தமிழ்)', flag: '🇮🇳' },
                      { code: 'bn' as const, name: 'BN (বাংলা)', flag: '🇮🇳' },
                      { code: 'kn' as const, name: 'KN (ಕನ್ನಡ)', flag: '🇮🇳' },
                      { code: 'mr' as const, name: 'MR (मराठी)', flag: '🇮🇳' }
                    ].map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLanguage(item.code)}
                        className={`py-2.5 rounded-xl border flex items-center justify-center gap-1.5 font-bold uppercase transition-all text-[9.5px] cursor-pointer ${
                          language === item.code
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 font-extrabold'
                            : (theme === 'light' ? 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-600' : 'bg-white/2 border-transparent hover:bg-white/5 text-slate-400')
                        }`}
                      >
                        <span>{item.flag}</span>
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Wing: Core Solutions Matrix */}
              <div className="space-y-4">
                <span className={`text-[10px] font-bold tracking-[0.18em] border-l-2 border-amber-500 pl-2 block uppercase ${
                  theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {t("Core Solutions")}
                </span>

                <div className="grid grid-cols-1 gap-2">
                  {SOLUTIONS_ITEMS.slice(0, 4).map((item) => {
                    const SolutionIcon = item.icon;
                    const isCurrent = currentPage === item.route;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => navigateTo(item.route)}
                        className={`group p-2.5 rounded-xl border transition-all text-left flex items-start gap-3 cursor-pointer ${
                          isCurrent 
                            ? 'bg-amber-500/10 border-amber-500/40' 
                            : (theme === 'light' 
                                ? 'bg-slate-50 border-slate-100 hover:border-slate-200' 
                                : 'bg-white/2 border-transparent hover:border-slate-800 hover:bg-white/5')
                        }`}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${
                          theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-950 border-white/10'
                        }`}>
                          <SolutionIcon className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-[9.5px] font-bold tracking-wide uppercase leading-tight ${
                            theme === 'light' ? 'text-slate-800 group-hover:text-amber-600' : 'text-white group-hover:text-amber-500'
                          }`}>
                            {t(item.title).split(' & ')[0].split(' (')[0]}
                          </span>
                          <span className={`text-[8.5px] font-sans normal-case tracking-normal truncate w-40 sm:w-48 mt-0.5 ${
                            theme === 'light' ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            {t(item.desc)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Quick Contact & Telemetry section */}
            <div className={`mt-4 pt-5 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-mono relative z-10 text-[10px] ${
              theme === 'light' ? 'border-slate-100' : 'border-white/10'
            }`}>
              <div className="space-y-3">
                <span className={`uppercase tracking-widest text-[8px] font-bold block ${
                  theme === 'light' ? 'text-slate-400' : 'text-slate-500'
                }`}>{t("Connected Coordinates")}</span>
                <div className="flex flex-col gap-2">
                  <a href="mailto:sentra@clovetech.com" className={`flex items-center gap-2 transition-colors cursor-pointer select-all ${
                    theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500'
                  }`}>
                    <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                    <span>sentra@clovetech.com</span>
                  </a>
                  <a href="tel:+917893023322" className={`flex items-center gap-2 transition-colors cursor-pointer select-all ${
                    theme === 'light' ? 'text-slate-600 hover:text-amber-600' : 'text-slate-300 hover:text-amber-500'
                  }`}>
                    <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                    <span>+91 7893023322</span>
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <span className={`uppercase tracking-widest text-[8px] font-bold block ${
                  theme === 'light' ? 'text-slate-400' : 'text-slate-500'
                }`}>{t("Network Status")}</span>
                <div className={`flex flex-col gap-2 ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500/70" />
                    <span>UTC Clock: {currentTime || "CALIBRATING..."}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Server className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500/70" />
                    <span>Uptime SLA: 99.98%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action block pinned inside mobile menu */}
            <div className="mt-2 relative z-10">
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-500 text-white font-mono text-[10px] font-extrabold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg shadow-amber-600/10 focus:outline-none"
              >
                <span>{t("Contact Support")}</span>
                <ArrowRight className="w-4 h-4 text-white animate-pulse" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
