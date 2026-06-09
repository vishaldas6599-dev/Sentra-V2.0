import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Radio, 
  Database, 
  Server, 
  Clock, 
  ShieldCheck,
  Linkedin,
  Twitter,
  Youtube,
  Globe,
  Compass,
  FileText
} from 'lucide-react';
import { PageRoute } from '../types';
import Magnet from './Magnet';
import ElectricBorder from './ElectricBorder';

interface MagneticFooterProps {
  onNavigate: (route: PageRoute) => void;
  currentPage: PageRoute;
}

export function MagneticFooter({ onNavigate, currentPage }: MagneticFooterProps) {
  const [currentTime, setCurrentTime] = useState('');
  const [sysPulse, setSysPulse] = useState(0);

  // Sync UTC timestamp accurately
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
      setSysPulse(prev => prev + 1);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
  };

  const handle404Click = () => {
    alert("SYSTEM DIAGNOSTICS: Route is set to testing standby. Redirection active to primary Home view.");
    onNavigate('home');
  };

  return (
    <footer className="relative bg-slate-950/45 backdrop-blur-3xl border-t border-white/10 shadow-[0_-25px_60px_rgba(0,0,0,0.55)] text-slate-350 overflow-visible mt-28 z-20" id="tactile-magnetic-footer">
      
      {/* Sleek top ambient accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent pointer-events-none" />

      {/* Decorative Grid Mesh Strata Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-cyber-grid-fine opacity-[0.02]" />
      </div>

      {/* INTEGRATED PERSISTENT CALL TO ACTION ZONE */}
      {currentPage !== 'contact' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 select-none border-b border-white/10" id="footer-cta-container">
          <div className="bg-white/[0.02] border border-white/10 p-8 sm:p-14 rounded-[2rem] relative overflow-hidden backdrop-blur-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
            
            {/* Ambient telemetry indicators */}
            <div className="absolute top-4 right-6 hidden sm:flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
              <Database className="w-3 h-3 text-amber-500 animate-pulse" />
              <span>SENS_GRID_UP [T_{sysPulse}]</span>
            </div>

            <div className="absolute -left-16 -top-16 w-48 h-48 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-[80px]" />
            <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-gradient-to-tl from-amber-500/5 to-transparent rounded-full blur-[80px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              {/* Message */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] animate-ping" />
                  <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-amber-500 uppercase">
                    Connect With Clove Technologies
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
                  Reimagine <br />What's Possible
                </h2>
                
                <p className="text-sm text-slate-400 font-sans font-light max-w-xl leading-relaxed">
                  Sentra connects infrastructure, technology, and intelligence to build smarter, safer, and more sustainable systems. Build heavy-duty diagnostics systems with long life autonomous nodes.
                </p>
              </div>

              {/* Physical interactive buttons incorporating Magnet & Electric Glow */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4 justify-end items-stretch w-full">
                
                {/* 1. Primary "Contact Us" trigger showing continuously flowing ElectricBorder and Magnetic pull */}
                <Magnet padding={85} magnetStrength={14} wrapperClassName="grow w-full sm:w-1/2">
                  <ElectricBorder
                    color="#f48120"
                    speed={1.2}
                    chaos={0.10}
                    borderRadius={14}
                    className="w-full h-full"
                    style={{ background: 'transparent' }}
                  >
                    <button
                      onClick={() => handleNavClick('contact')}
                      className="w-full h-full py-4 px-6 bg-amber-500 hover:bg-amber-400 text-white font-mono text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg shadow-amber-500/10 focus:outline-none"
                    >
                      <span>Contact Us Now</span>
                      <ArrowRight className="w-4 h-4 text-white animate-pulse" />
                    </button>
                  </ElectricBorder>
                </Magnet>

                {/* 2. Secondary magnetized catalog link */}
                <Magnet padding={85} magnetStrength={14} wrapperClassName="grow w-full sm:w-1/2">
                  <button
                    onClick={() => handleNavClick('products')}
                    className="w-full h-full py-4 px-6 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-amber-500 font-mono text-xs font-black uppercase tracking-wider rounded-xl border border-amber-500/30 hover:border-amber-400 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                  >
                    <span>Explore Catalog</span>
                  </button>
                </Magnet>

              </div>
            </div>

            {/* Micro B2B ticker label */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-start gap-4 text-[9px] font-mono text-slate-500 leading-none">
              <span className="flex items-center gap-1">
                <Radio className="w-3 h-3 text-amber-500/60" />
                SYSTEM STATUS: ACTIVE
              </span>
              <span>●</span>
              <span>GRID COMM_SLA: 99.98% SUCCESS</span>
            </div>

          </div>
        </div>
      )}

      {/* FOOTER COLUMNS DIRECTORY GRID */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left pb-12 border-b border-white/10 items-start">
          
          {/* Column 1: Brand details & Social matrix */}
          <div className="md:col-span-1 lg:col-span-4 space-y-6">
            <div className="h-12 flex items-center gap-3.5 mb-6">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.35)] shrink-0">
                <Layers className="w-7 h-7 text-white" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-2xl font-display font-black tracking-tight text-white uppercase leading-none font-extrabold">
                  Sentra
                </h4>
                <span className="text-[10px] font-mono text-amber-500 tracking-[0.2em] uppercase leading-none mt-1.5 font-bold">
                  A CLOVE TECHNOLOGIES PLATFORM
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-black block">
                Smart Innovation. Strategic Growth.
              </span>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">
                Sentra connects infrastructure, technology, and intelligence to build smarter, safer, and more sustainable systems. We empower developers and engineers globally with synchronized hardware data loggers.
              </p>
            </div>

            {/* Tactile Magnetic Social Links widget */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                Secured Uplink Channels
              </span>
              <div className="flex items-center gap-3">
                <Magnet padding={40} magnetStrength={8}>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] backdrop-blur-md hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/35 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Magnet>

                <Magnet padding={45} magnetStrength={8}>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] backdrop-blur-md hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/35 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </Magnet>

                <Magnet padding={45} magnetStrength={8}>
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] backdrop-blur-md hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/35 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </Magnet>

                <Magnet padding={45} magnetStrength={8}>
                  <a 
                    href="https://clovetech.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/[0.04] backdrop-blur-md hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/35 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors cursor-pointer"
                    aria-label="Clove Technologies Website Link"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </Magnet>
              </div>
            </div>

          </div>

          {/* Column 2: Navigation map directory */}
          <div className="md:col-span-1 lg:col-span-2">
            <div className="h-12 flex items-center mb-6">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-[0.18em] font-black block leading-none">
                Quick Links
              </span>
            </div>
            <ul className="space-y-3.5 text-xs font-mono tracking-wider">
              <li>
                <button 
                  onClick={() => handleNavClick('home')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage === 'home' ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">01 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Home</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('products')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage === 'products' ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">02 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Products</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/shm')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage.startsWith('solutions/') ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">03 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Solutions</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('case-studies/bridgepulse')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage.startsWith('case-studies/') ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">04 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Case Studies</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('about')}
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage === 'about' ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">05 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">About Us</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('partnerships')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage === 'partnerships' ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">06 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Partnerships</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  className={`group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none ${currentPage === 'contact' ? 'text-amber-500 font-bold' : 'text-slate-400'}`}
                >
                  <span className="text-[10px] text-slate-600 font-semibold group-hover:text-amber-500/70 transition-colors">07 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Contact Us</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={handle404Click} 
                  className="group hover:text-amber-400 flex items-center gap-2 transition-all duration-300 text-left focus:outline-none text-slate-500"
                >
                  <span className="text-[10px] text-slate-700 font-semibold group-hover:text-amber-500/70 transition-colors">08 //</span>
                  <span className="uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300">Standby 404</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Solutions Matrix list */}
          <div className="md:col-span-1 lg:col-span-3">
            <div className="h-12 flex items-center mb-6">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-[0.18em] font-black block leading-none">
                Solutions Portfolio
              </span>
            </div>
            <ul className="space-y-3.5 text-xs">
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/shm')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Structural Health Monitoring (SHM)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/ndt')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Advanced Non-Destructive Testing</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/bridge-inspection')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Bridge Inspection & Conditions</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/asset-monitoring')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Consulting & Advisory Services</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/geotechnical')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Geotechnical & Foundation</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/fatigue-assessment')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Fatigue and Residual Life</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('solutions/digital-engineering')} 
                  className="group text-left cursor-pointer focus:outline-none text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300"
                >
                  <span className="w-1.5 h-[1px] bg-amber-500/30 group-hover:bg-amber-400 group-hover:w-3 px-0 transition-all duration-300 shrink-0" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300 leading-tight">Digital Engineering & Docs</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact details aligned precisely */}
          <div className="md:col-span-1 lg:col-span-3">
            <div className="h-12 flex items-center mb-6">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-[0.18em] font-black block leading-none">
                Contact Info
              </span>
            </div>

            <div className="space-y-5 text-xs font-mono">
              <div className="space-y-1 text-left">
                <span className="text-slate-500 block uppercase text-[10px] tracking-wider font-bold">Email Coordinates</span>
                <a 
                  href="mailto:sentra@clovetech.com"
                  className="group inline-flex items-center gap-2 text-white hover:text-amber-500 transition-colors cursor-pointer select-all font-bold"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="group-hover:underline">sentra@clovetech.com</span>
                </a>
              </div>

              <div className="space-y-1 text-left">
                <span className="text-slate-500 block uppercase text-[10px] tracking-wider font-bold">Telephone Uplink</span>
                <a 
                  href="tel:+917893023322"
                  className="group inline-flex items-center gap-2 text-white hover:text-amber-500 transition-colors cursor-pointer select-all font-extrabold"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="group-hover:underline">+91 7893023322</span>
                </a>
              </div>

              <div className="space-y-1 text-left">
                <span className="text-slate-500 block uppercase text-[10px] tracking-wider font-bold">Physical Station</span>
                <div className="flex gap-2 text-slate-350 leading-relaxed font-light text-left">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>IT SEZ, Hill no. 2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045</span>
                </div>
              </div>
            </div>
            
          </div>

        </div>

        {/* BOTTOM METADATA BAR STRIP */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-2xs sm:text-xs">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 font-mono text-slate-400 font-medium">
            <span className="uppercase tracking-[0.18em]">
              © 2026 Clove Technologies Pvt. Ltd. All Rights Reserved.
            </span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <button className="hover:text-white uppercase tracking-widest cursor-pointer select-none focus:outline-none">
              Privacy Policy
            </button>
          </div>

          <div className="flex items-center gap-6 font-mono font-bold uppercase tracking-widest text-slate-500">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-600 font-mono" />
              <span>STATION TIME: {currentTime || "SYNCING..."}</span>
            </span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <span className="text-amber-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SYSTEM COM_SLA</span>
            </span>
          </div>

        </div>

      </div>

    </footer>
  );
}
