import React, { useState } from 'react';
import { useTranslation } from '../LanguageContext';
import { CinematicCardSwap, Card } from '../components/CinematicCardSwap';
import { 
  Handshake, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Cpu, 
  Workflow, 
  ShieldCheck, 
  Network,
  Users2
} from 'lucide-react';
import { PageRoute } from '../types';

interface PartnershipsViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function PartnershipsView({ onNavigate }: PartnershipsViewProps) {
  const { t } = useTranslation();
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Simulated list of high-tech infrastructure partnerships to satisfy "Partner Logo" list from original script
  const partnerLogos = [
    { name: "CLOVE TECH", sub: "Digital Twins" },
    { name: "INFRA-GRID", sub: "Railway IoT" },
    { name: "BENTLEY SYS", sub: "BIM Compliance" },
    { name: "SIEMENS EN", sub: "Smart Automation" },
    { name: "TRIMBLE C", sub: "Geotechnical" },
    { name: "L&T CIVIL", sub: "Mega Structures" },
    { name: "INTEGRA SE", sub: "PicoNode Tech" },
    { name: "METRO MONITOR", sub: "Transit Safety" }
  ];

  return (
    <div className="w-full bg-transparent text-white space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none" id="partnerships-view-container">
      
      {/* Cinematic Header Block */}
      <div className="relative text-center md:text-left space-y-4 max-w-3xl" id="partnerships-heading-block">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono tracking-widest text-[#f48120] uppercase font-black">
          <Handshake className="w-3.5 h-3.5" />
          {t("CLIENTS & ALLIANCES")}
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase text-white tracking-tight leading-none">
          {t("Strong Partnerships,")} <br />
          <span className="text-[#f48120] drop-shadow-[0_0_30px_rgba(244,129,32,0.3)]">{t("Proven Success")}</span>
        </h1>
        <p className="text-sm md:text-base text-slate-400 font-mono tracking-wider max-w-2xl leading-relaxed">
          {t("Empowering businesses with IoT-driven telemetry insights and innovative hardware-software solutions. Together, let’s shape a smarter and more resilient future.")}
        </p>
      </div>

      {/* Two-Column Core Layout: Content left, Interactive Swap right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="partnerships-interactive-split">
        
        {/* Left Side: Context Narrative & Values */}
        <div className="lg:col-span-6 space-y-8" id="partnerships-context-col">
          <div className="space-y-4">
            <span className="block font-mono text-[10px] text-[#f48120] font-bold tracking-widest uppercase">
              {t("REIMAGINE WHAT’S POSSIBLE")}
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white uppercase tracking-tight">
              {t("See How We Build a Family")}
            </h2>
            <p className="text-sm text-slate-350 font-mono tracking-wider leading-relaxed">
              {t("At Sentra, collaboration is the bedrock of engineering safety. Our partnerships are not mere contracts—they are shared missions to secure global tunnels, railways, deep foundations, and highways.")}
            </p>
          </div>

          {/* Bullet highlights with miniature high-tech status badges */}
          <div className="space-y-4">
            <div className="p-5 rounded-2xl border border-white/5 bg-slate-950/20 flex gap-4 items-start hover:border-amber-500/20 transition-all duration-300">
              <div className="p-3.5 rounded-xl bg-amber-500/10 text-[#f48120] shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">{t("Edge-Linked Integrations")}</h4>
                <p className="text-xs text-slate-400 font-mono leading-relaxed">{t("Native compatibility with major industry digital twins, spatial simulation engines, and raw database clusters.")}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-white/5 bg-slate-950/20 flex gap-4 items-start hover:border-amber-500/20 transition-all duration-300">
              <div className="p-3.5 rounded-xl bg-amber-500/10 text-[#f48120] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">{t("Telemetry SLA Guarantees")}</h4>
                <p className="text-xs text-slate-400 font-mono leading-relaxed">{t("Enterprise connectivity agreements with fully encrypted Sub-GHz links, cellular secondary handshakes, and instant fallbacks.")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Centered Cinematic Swapping Cards Stack */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center min-h-[440px] relative" id="partnerships-swap-stage">
          
          <div className="w-full max-w-md h-[300px] relative pointer-events-auto" style={{ zIndex: 30 }}>
            {/* The Cinematic Swapping Component from React Bits */}
            <CinematicCardSwap
              width="100%"
              height="100%"
              cardDistance={20}
              verticalDistance={28}
              delay={4500}
              onCardClick={(idx) => setActiveCardIndex(idx)}
              skewAmount={2}
            >
              <Card className="flex flex-col justify-between p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#f48120] font-black uppercase">
                      CARD 01 // STRATEGIC ADVANTAGES
                    </span>
                    <TrendingUp className="w-4 h-4 text-[#f48120] opacity-80" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight leading-tight">
                    REIMAGINE WHAT'S POSSIBLE
                  </h3>
                  <p className="text-xs text-slate-300 font-mono tracking-wider leading-relaxed">
                    Empowering global corporate pipelines with sub-surface IoT telemetry, drone reality modeling, and instant risk indicators. Let's design safe spaces.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-[#f48120] uppercase font-bold">
                  <span>DEPLOYED GLOBALLY</span>
                  <span className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 tracking-widest text-[8px]">ACTIVE SLA</span>
                </div>
              </Card>

              <Card className="flex flex-col justify-between p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#f48120] font-black uppercase">
                      CARD 02 // TECHNICAL ECOSYSTEM
                    </span>
                    <Workflow className="w-4 h-4 text-[#f48120] opacity-80" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight leading-tight">
                    INTEGRATED PLATFORMS
                  </h3>
                  <p className="text-xs text-slate-300 font-mono tracking-wider leading-relaxed">
                    Connecting Wireless SENS-TILT nodes directly with modern CAD, Revit BIM Digital Twins, GIS, and corporate SCADA control rooms continuously.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-[#f48120] uppercase font-bold">
                  <span>99.9% SECURE UPLINK</span>
                  <span className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 tracking-widest text-[8px]">SUB-GHZ CORES</span>
                </div>
              </Card>

              <Card className="flex flex-col justify-between p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#f48120] font-black uppercase">
                      CARD 03 // PROVEN SUCCESS
                    </span>
                    <Network className="w-4 h-4 text-[#f48120] opacity-80" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight leading-tight">
                    COMMUNITY COOPERATION
                  </h3>
                  <p className="text-xs text-slate-300 font-mono tracking-wider leading-relaxed">
                    Strong relationships established directly with state authorities, bridge engineers, and global technology providers to scale safety nodes nationwide.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-[#f48120] uppercase font-bold">
                  <span>50+ ACTIVE SITES</span>
                  <span className="px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 tracking-widest text-[8px]">PROVEN SAFETY</span>
                </div>
              </Card>
            </CinematicCardSwap>
          </div>

          {/* Interactive cue requested in Pillar 4 */}
          <div className="text-amber-500 text-[10px] tracking-widest uppercase animate-pulse mt-12 flex items-center gap-2 font-mono font-black relative z-10" id="card-swap-interaction-hint">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />
            {t("TAP CARD MODULES TO CYCLICALLY SWAP CORES")}
          </div>
        </div>
      </div>

      {/* Structured Partner Logo grid (representing the "Partner Logo" list in original text) */}
      <div className="space-y-6 pt-12 border-t border-white/5" id="partnerships-alliances-gallery">
        <div className="text-center md:text-left space-y-1.5">
          <span className="font-mono text-[9px] text-slate-400 font-extrabold tracking-widest block uppercase">{t("GLOBAL INTEGRATIONS")}</span>
          <h3 className="text-lg font-mono font-black text-white uppercase tracking-wider">{t("OUR CONNECTED ECOSYSTEM TECHNOLOGY STACK")}</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="partnerships-logo-grid">
          {partnerLogos.map((logo, i) => (
            <div 
              key={i}
              className="p-5 rounded-2xl border border-white/5 bg-slate-950/10 hover:border-amber-500/20 hover:bg-slate-900/10 transition-all duration-300 flex flex-col items-center justify-center text-center group"
            >
              <Users2 className="w-5 h-5 text-slate-500 group-hover:text-[#f48120] mb-2.5 transition-colors duration-300" />
              <span className="font-mono font-black text-xs text-white tracking-widest block uppercase transition-colors group-hover:text-amber-400">
                {logo.name}
              </span>
              <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest mt-1">
                {logo.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Back to Home Navigation Button representing the standard layout rhythm */}
      <div className="pt-6 border-t border-slate-900 flex justify-start flex-row select-none" id="partnerships-footer-navigation">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/5 bg-slate-950/40 hover:bg-slate-900/60 hover:text-[#f48120] text-xs text-slate-400 font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
        >
          <ArrowRight className="w-4 h-4 rotate-185" />
          <span>{t("RETURN TO HUB")}</span>
        </button>
      </div>

    </div>
  );
}
