import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { 
  Layers, 
  ChevronDown, 
  ChevronRight, 
  Globe, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ArrowUpRight, 
  Activity, 
  Compass, 
  Database, 
  Shield, 
  Waves, 
  Cpu, 
  BookOpen, 
  Mail, 
  ArrowRight,
  Phone
} from 'lucide-react';
import { PageRoute } from '../types';
import { useTheme } from '../ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { useTranslation } from '../LanguageContext';

interface CinematicNavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

interface NavSubLink {
  label: string;
  route: PageRoute;
  ariaLabel: string;
}

interface NavItem {
  label: string;
  route: PageRoute;
  bgColor: string;
  borderColor: string;
  glowColor: string;
  textColor: string;
  subtitle: string;
  links: NavSubLink[];
}

export function CinematicNavbar({ currentPage, onNavigate }: CinematicNavbarProps) {
  const { theme } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const items: NavItem[] = [
    {
      label: "Home",
      route: "home" as PageRoute,
      bgColor: "rgba(245, 158, 11, 0.08)",
      borderColor: "rgba(245, 158, 11, 0.2)",
      glowColor: "rgba(245, 158, 11, 0.15)",
      textColor: "#fff",
      subtitle: "🏠 SENTRA WEB STATION",
      links: []
    },
    {
      label: "Solutions",
      route: "solutions/shm" as PageRoute,
      bgColor: "rgba(244, 129, 32, 0.08)",
      borderColor: "rgba(244, 129, 32, 0.2)",
      glowColor: "rgba(244, 129, 32, 0.15)",
      textColor: "#fff",
      subtitle: "🧭 Structural Solutions Portfolio",
      links: [
        { label: "Structural Health Monitoring (SHM)", route: "solutions/shm" as PageRoute, ariaLabel: "Real-time surveillance & IoT systems" },
        { label: "Advanced Non-Destructive Testing (NDT)", route: "solutions/ndt" as PageRoute, ariaLabel: "Advanced subsurface diagnostics" },
        { label: "Bridge Inspection & Assessment", route: "solutions/bridge-inspection" as PageRoute, ariaLabel: "Autonomous aerial & seabed captures" },
        { label: "Asset Monitoring Solutions", route: "solutions/asset-monitoring" as PageRoute, ariaLabel: "City-wide core sensor integrations" },
        { label: "Geotechnical & Foundation", route: "solutions/geotechnical" as PageRoute, ariaLabel: "Deep pile & soil behaviour analytics" },
        { label: "Fatigue & Life Assessment", route: "solutions/fatigue-assessment" as PageRoute, ariaLabel: "Predictive asset fatigue lifespans" },
        { label: "Digital Engineering & BIM", route: "solutions/digital-engineering" as PageRoute, ariaLabel: "Reality capture & 3D model twins" }
      ]
    },
    {
      label: "Products",
      route: "products" as PageRoute,
      bgColor: "rgba(14, 165, 233, 0.08)",
      borderColor: "rgba(14, 165, 233, 0.2)",
      glowColor: "rgba(14, 165, 233, 0.15)",
      textColor: "#fff",
      subtitle: "⚙️ SENSORS & GATEWAYS",
      links: [
        { label: "Wireless Data Acquisition", route: "products" as PageRoute, ariaLabel: "Analog, Digital & PicoNode data loggers" },
        { label: "Wireless Sensors", route: "products" as PageRoute, ariaLabel: "Tilt, laser & vibration meters" },
        { label: "Core Communications", route: "products" as PageRoute, ariaLabel: "4G gateways, repeaters & broadband nodes" },
        { label: "Wired Sensors", route: "products" as PageRoute, ariaLabel: "Strain gauges & accelerometers" }
      ]
    },
    {
      label: "Case Studies",
      route: "case-studies" as PageRoute,
      bgColor: "rgba(168, 85, 247, 0.08)",
      borderColor: "rgba(168, 85, 247, 0.2)",
      glowColor: "rgba(168, 85, 247, 0.15)",
      textColor: "#fff",
      subtitle: "📊 INFRASTRUCTURE CASE STUDIES",
      links: [
        { label: "BridgePulse Drone System", route: "case-studies/bridgepulse" as PageRoute, ariaLabel: "Absolute crack depth & width scans" },
        { label: "Railway IoT Integrations", route: "case-studies" as PageRoute, ariaLabel: "Bridge network continuous load & deflection tracking" }
      ]
    },
    {
      label: "Corporate",
      route: "about" as PageRoute,
      bgColor: "rgba(52, 211, 153, 0.08)",
      borderColor: "rgba(52, 211, 153, 0.2)",
      glowColor: "rgba(52, 211, 153, 0.15)",
      textColor: "#fff",
      subtitle: "ABOUT SENTRA & CONTACT",
      links: [
        { label: "About Sentra & FAQ", route: "about" as PageRoute, ariaLabel: "Corporate values & answers" },
        { label: "Global Partnerships", route: "partnerships" as PageRoute, ariaLabel: "Strategic & technical alliances" },
        { label: "Contact Engineering Team", route: "contact" as PageRoute, ariaLabel: "Get in touch with us" }
      ]
    }
  ];

  // Helper to determine active index based on route
  const getActiveIndex = (): number => {
    if (currentPage === 'home') return 0;
    if (currentPage.startsWith('solutions/')) return 1;
    if (currentPage === 'products') return 2;
    if (currentPage.startsWith('case-studies')) return 3;
    if (currentPage === 'about' || currentPage === 'contact' || currentPage === 'partnerships') return 4;
    return -1;
  };

  const activeIndex = getActiveIndex();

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

  const handleMouseEnterLink = (index: number) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setHoveredIndex(index);
    if (items[index].links && items[index].links.length > 0) {
      setActiveDropdown(index);
    } else {
      setActiveDropdown(null);
    }
  };

  const handleMouseLeaveLink = () => {
    setHoveredIndex(null);
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 250);
  };

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
  };

  const navigateTo = (route: PageRoute) => {
    onNavigate(route);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[1240px] px-4"
    >
      {/* Pillar 2: Global Glassmorphic Housing */}
      <div 
        className={`relative rounded-full px-4 lg:px-6 py-2 md:py-3.5 flex items-center justify-between border transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${
          isDark 
            ? 'bg-slate-950/40 border-white/10 backdrop-blur-3xl' 
            : 'bg-white/40 border-slate-200/50 backdrop-blur-2xl text-slate-800'
        }`}
        onMouseLeave={handleMouseLeaveLink}
      >
        {/* Subtle interior gradient glow flare matching scroll progress/theme */}
        <div className={`absolute inset-0 pointer-events-none rounded-full bg-gradient-to-r filter blur-[2px] ${
          isDark ? 'from-amber-500/5 via-transparent to-white/2' : 'from-amber-500/[0.02] to-slate-500/[0.01]'
        }`} />

        {/* Brand/Logo Section - Far Left */}
        <div className="flex items-center gap-2 relative z-10">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 cursor-pointer text-left focus:outline-none group"
            aria-label="Sentra Home"
          >
            <div className="w-9 h-9 bg-amber-600 rounded-full flex items-center justify-center relative shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-transform group-hover:scale-105">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col select-none">
              <span className={`text-lg font-display font-black tracking-widest uppercase leading-none ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Sentra
              </span>
              <span className="text-[7.5px] font-mono tracking-[0.16em] uppercase leading-none mt-1 text-amber-500 font-extrabold">
                {t("A Clove Technologies Platform")}
              </span>
            </div>
          </button>

          {/* Active status indicator badge */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 border-l border-white/10 ml-1.5 select-none">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] animate-pulse shrink-0" />
            <span className={`text-[8px] font-mono uppercase tracking-wider font-extrabold ${
              isDark ? 'text-amber-500/80' : 'text-amber-700'
            }`}>
              {t("Active")}
            </span>
          </div>
        </div>

        {/* Desktop Links Container - Center */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 relative z-10">
          {items.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isActive = activeIndex === index;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnterLink(index)}
              >
                <button
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`text-xs xl:text-sm font-semibold transition-colors duration-300 px-2.5 xl:px-4 py-1.5 xl:py-2 relative rounded-full select-none cursor-pointer focus:outline-none outline-none ${
                    isActive 
                      ? 'text-white font-bold' 
                      : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="relative z-10">{t(item.label)}</span>
                  
                  {/* Sliding Pill Background On Hover (Pillar 3) */}
                  {isHovered && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full border border-white/5 -z-10 shadow-[inner_0_1px_1px_rgba(255,255,255,0.1)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  {/* Steady Under-indicator when Active */}
                  {isActive && !isHovered && (
                    <motion.span 
                      layoutId="active-underline"
                      className="absolute bottom-1 left-4 right-4 h-[1.5px] bg-amber-500 shadow-[0_0_10px_#f59e0b] rounded-full" 
                      style={{ originY: 1 }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Action Controls & CTA - Far Right */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3.5 relative z-10">
          
          {/* Transparent Language Swapper */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`px-2.5 py-1.5 rounded-full border flex items-center gap-1 cursor-pointer focus:outline-none transition-all duration-300 text-[8px] lg:text-[9.5px] font-mono font-extrabold uppercase tracking-widest shrink-0 ${
                isDark 
                  ? 'bg-slate-900/40 border-white/10 text-slate-300 hover:bg-white/5' 
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Globe className="w-3 h-3 text-amber-500 shrink-0" />
              <span>{language.toUpperCase()}</span>
              <ChevronDown className={`w-2.5 h-2.5 opacity-60 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`absolute right-0 top-full mt-2 w-[280px] border rounded-2xl p-2.5 backdrop-blur-3xl shadow-xl z-50 ${
                    isDark 
                      ? 'bg-slate-950/95 border-white/10 text-slate-350 shadow-[0_30px_70px_rgba(0,0,0,0.95)]' 
                      : 'bg-white/95 border-slate-200/80 text-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
                  }`}
                >
                  <p className="text-[7.5px] font-mono font-black uppercase text-amber-500 mb-1.5 px-1.5 tracking-widest">
                    Select Language / क्षेत्र
                  </p>
                  <div className="grid grid-cols-2 gap-1">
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
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 font-extrabold'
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

          <ThemeToggle className="scale-[0.75] lg:scale-[0.8] xl:scale-[0.85] origin-right shrink-0" />

          {/* Pillar 4: Get in Touch CTA */}
          <button
            type="button"
            onClick={() => navigateTo('contact')}
            className="bg-amber-500/10 border border-amber-500 text-amber-500 text-xs xl:text-sm font-bold px-3.5 xl:px-6 py-1.5 xl:py-2 rounded-full hover:bg-amber-500 hover:text-white hover:shadow-[0_0_20px_rgba(244,129,32,0.4)] transition-all duration-300 cursor-pointer select-none shrink-0"
          >
            {t("Get in Touch")}
          </button>
        </div>

        {/* Mobile controls & toggle button */}
        <div className="lg:hidden flex items-center gap-2 relative z-20">
          <ThemeToggle className="scale-[0.8] origin-right" />
          
          <button 
            type="button"
            className={`p-2 cursor-pointer focus:outline-none rounded-full border transition-all ${
              isDark 
                ? 'text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border-white/5' 
                : 'text-slate-800 bg-slate-100 hover:bg-slate-200 border-slate-200'
            }`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Cinematic Drone-Down Desktop Popovers / Interactive Floating Dropdowns */}
      <AnimatePresence>
        {activeDropdown !== null && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleMouseLeaveLink}
            className={`absolute left-1/2 -translate-x-1/2 top-full mt-4 w-full max-w-3xl border rounded-3xl p-6 backdrop-blur-3xl shadow-[0_30px_70px_rgba(0,0,0,0.6)] ${
              isDark 
                ? 'bg-slate-950/95 border-white/10 text-slate-300' 
                : 'bg-white/95 border-slate-200/80 text-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
            }`}
          >
            <div className={`mb-4 pb-2 border-b flex justify-between items-center gap-2 ${
              isDark ? 'border-white/10' : 'border-slate-100'
            }`}>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono tracking-[0.25em] text-amber-500 font-extrabold uppercase">
                  {items[activeDropdown].subtitle}
                </span>
                <span className="text-sm font-display font-bold mt-0.5 text-white dark:text-white text-slate-900">
                  {t(items[activeDropdown].label)}
                </span>
              </div>
              <span className="text-[9px] text-white/25 font-mono">SYS_POPOVER_0{activeDropdown + 1}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {items[activeDropdown].links.map((sub, keyIdx) => (
                <button
                  type="button"
                  key={sub.label}
                  onClick={() => navigateTo(sub.route)}
                  className={`group/subitem text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isDark 
                      ? 'border-transparent hover:border-white/10 hover:bg-white/5' 
                      : 'border-transparent hover:border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold leading-tight group-hover/subitem:text-amber-500 transition-colors">
                      {t(sub.label)}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/subitem:text-amber-500 group-hover/subitem:translate-x-0.5 group-hover/subitem:-translate-y-0.5 transition-all" />
                  </div>
                  <span className="block font-mono text-[8.5px] mt-1 text-slate-400 group-hover/subitem:text-white/40">
                    {sub.ariaLabel}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rebuild the Responsive unfolding CardNav menu for mobile with Spring Physics */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
            className={`absolute left-4 right-4 mt-3 border rounded-[2rem] p-5 shadow-[0_30px_70px_rgba(0,0,0,0.95)] z-[90] flex flex-col gap-5 text-xs font-mono uppercase tracking-widest max-h-[82vh] overflow-y-auto ${
              isDark 
                ? 'bg-slate-950/95 border-white/15 text-slate-300' 
                : 'bg-white/95 border-slate-200 text-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.1)]'
            }`}
          >
            {/* Fine grids overlay inside mobile overlay */}
            <div className={`absolute inset-0 opacity-[0.03] pointer-events-none rounded-[2rem] ${
              isDark ? 'bg-cyber-grid-fine' : 'bg-slate-300'
            }`} />

            {/* Mobile Header Node Info */}
            <div className={`pb-2 border-b font-bold text-[8.5px] tracking-[0.2em] flex justify-between items-center relative z-10 ${
              isDark ? 'border-white/10 text-slate-500' : 'border-slate-100 text-slate-500'
            }`}>
              <span className="flex items-center gap-1.5">
                <Menu className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {t("Sentra Menu Uplink")}
              </span>
              <span className="font-extrabold px-2 py-0.5 rounded text-[8px] tracking-widest uppercase bg-amber-500/10 text-amber-500">
                {t("CONNECTED")}
              </span>
            </div>

            {/* Pillar 1 Data Payload rendered as "Cards" (Card Nav Style) with expanded view links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
              {items.map((item, idx) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-4 flex flex-col justify-between transition-all"
                  style={{
                    backgroundColor: item.bgColor,
                    borderColor: item.borderColor,
                    boxShadow: `0 10px 25px ${item.glowColor}`
                  }}
                >
                  <div>
                    <span className="block text-[8px] tracking-widest text-amber-500 font-extrabold mb-1">{item.subtitle}</span>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.route)}
                      className="text-lg font-display font-black text-white hover:text-amber-500 transition-colors text-left flex items-center gap-1 cursor-pointer focus:outline-none"
                    >
                      {t(item.label)}
                      <ArrowRight className="w-4 h-4 text-white/30" />
                    </button>
                  </div>

                  {/* Sub-links listing below label inside card */}
                  <div className="mt-4 space-y-2 border-t border-white/5 pt-3">
                    {item.links.map((subLink) => (
                      <button
                        type="button"
                        key={subLink.label}
                        onClick={() => navigateTo(subLink.route)}
                        className="w-full text-left text-[9px] text-slate-300 hover:text-white flex items-center justify-between font-mono lowercase tracking-normal py-1 group/mobile-link cursor-pointer"
                      >
                        <span className="truncate group-hover/mobile-link:text-amber-500 transition-colors flex items-center gap-1.5">
                          <span className="text-amber-500 font-extrabold font-mono text-[8px]">›</span>
                          {t(subLink.label)}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover/mobile-link:text-amber-500 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Footer / Extras (Language selection, contact coordinates) */}
            <div className={`mt-2 border-t pt-4 flex flex-col gap-4 text-left font-mono text-[9px] relative z-10 ${
              isDark ? 'border-white/10' : 'border-slate-150'
            }`}>
              <div className="flex flex-col gap-2">
                <span className="text-slate-500 tracking-wider">LANGUAGE / भाषा / क्षेत्र:</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    { code: 'en' as const, name: 'EN (US)', flag: '🇺🇸' },
                    { code: 'es' as const, name: 'ES (ES)', flag: '🇪🇸' },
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
                      className={`py-2 px-2.5 rounded-xl border font-bold transition-all text-[8.5px] cursor-pointer flex items-center justify-center gap-1 shrink-0 ${
                        language === item.code
                          ? 'bg-amber-500/20 border-amber-500 text-amber-500'
                          : isDark ? 'bg-white/5 border-transparent text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="shrink-0">{item.flag}</span>
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Get in Touch Quick CTA for mobile */}
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="w-full bg-amber-500 text-slate-950 font-bold tracking-[0.2em] font-mono text-[10px] py-3.5 rounded-full hover:bg-amber-400 active:scale-98 transition-all flex items-center justify-center gap-1.5 shrink-0 uppercase select-none cursor-pointer"
              >
                <span>{t("GET IN TOUCH")}</span>
                <ArrowRight className="w-3.5 h-3.5 font-bold" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
