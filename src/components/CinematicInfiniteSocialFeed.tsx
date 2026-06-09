import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../LanguageContext';
import { Share2, Clock, Globe, ArrowUpRight } from 'lucide-react';

interface SocialUpdate {
  id: number;
  timestamp: string;
  source: string;
  text: string;
  mediaGradient: string;
}

const BASE_UPDATES: SocialUpdate[] = [
  {
    id: 1,
    timestamp: "12 mins ago",
    source: "JNTUK Kakinada Lab",
    text: "Live from JNTUK Kakinada: Technical presentation on Indian Railway Projects structural analysis and real-time vibration testing protocols.",
    mediaGradient: "from-amber-600/30 to-slate-950"
  },
  {
    id: 2,
    timestamp: "1 hr ago",
    source: "Global Deployments",
    text: "Global Deployment: New Scan-to-BIM digital twin workflows activated for high-density commercial infrastructure and airport terminals.",
    mediaGradient: "from-blue-600/30 to-slate-950"
  },
  {
    id: 3,
    timestamp: "3 hrs ago",
    source: "Hardware Lab",
    text: "Hardware Highlight: Wireless Tiltmeters now fully integrated with our high-frequency spatial software for micromillimeter deformation tracking.",
    mediaGradient: "from-emerald-600/30 to-slate-950"
  },
  {
    id: 4,
    timestamp: "5 hrs ago",
    source: "Telemetry Mainframe",
    text: "Operational Safety Milestone: Completed 12,000+ continuous hours of real-time monitoring on crucial flyovers without communication drops.",
    mediaGradient: "from-cyan-600/30 to-slate-950"
  },
  {
    id: 5,
    timestamp: "Yesterday",
    source: "Enterprise Integration",
    text: "Corporate Collaboration: Our technical team successfully completes training with audit partners on immediate alert thresholds and telemetry logs.",
    mediaGradient: "from-pink-600/30 to-slate-950"
  },
  {
    id: 6,
    timestamp: "2 days ago",
    source: "Sensor Innovation",
    text: "Precision Calibration: New triaxial vibration telemetry module finalized with built-in solar chargers, designed for severe weather environments.",
    mediaGradient: "from-purple-600/30 to-slate-950"
  }
];

export function CinematicInfiniteSocialFeed() {
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate payload to support infinite seamless marquee rotation
  const doubledUpdates = [...BASE_UPDATES, ...BASE_UPDATES];

  return (
    <div className="w-full relative py-12 bg-transparent select-none" id="sentra-infinite-social-feed">
      {/* Structural left-border labeled title */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <h3 className="text-2xl font-bold text-slate-300 tracking-tight border-l-2 border-amber-500 pl-4 mb-2 uppercase font-sans">
          {t("System Stream") || "System Stream"}
        </h3>
        <p className="text-xs text-slate-500 font-mono tracking-wider uppercase mb-10 pl-4">
          {t("LIVE B2B DISPATCHES & DEPLOYMENT FEED") || "LIVE B2B DISPATCHES & DEPLOYMENT FEED"}
        </p>
      </div>

      {/* Marquee scroll zone with lateral fadeout mask */}
      <div 
        className="w-full overflow-hidden relative py-4"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: isHovered ? 110 : 25,
          }}
        >
          {doubledUpdates.map((update, idx) => (
            <div
              key={`${update.id}-${idx}`}
              className="bg-slate-950/40 backdrop-blur-3xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] rounded-2xl p-6 w-80 md:w-96 shrink-0 flex flex-col gap-4 cursor-pointer group transition-all duration-500 hover:bg-slate-900/60 hover:border-amber-500/30 hover:shadow-[0_25px_50px_rgba(245,158,11,0.05)] justify-between"
            >
              <div className="flex flex-col gap-4">
                {/* Media Attachment Video/Photo Placeholder */}
                <div className="h-40 md:h-44 bg-slate-900/80 rounded-xl overflow-hidden relative border border-white/5 flex items-center justify-center group-hover:border-white/10 transition-colors">
                  {/* Neon wireframe background mesh */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${update.mediaGradient} opacity-40`} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />
                  
                  {/* Subtle technical overlay scanlins */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,0,0,0.06),rgba(0,0,0,0),rgba(18,24,38,0.06))] bg-[length:100%_4px,6px_100%]" />
                  
                  {/* Indicator graphics */}
                  <div className="z-10 flex flex-col items-center gap-1.5 font-mono text-[9px] text-amber-500/70 group-hover:text-amber-500 transition-colors">
                    <Globe className="w-5 h-5 animate-pulse" />
                    <span className="uppercase tracking-widest font-bold font-sans">
                      {t("ATTACHED COMM_STREAM_IMG") || "ATTACHED COMM_STREAM_IMG"}
                    </span>
                  </div>

                  <div className="absolute bottom-2.5 right-2.5 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-mono border border-white/5 text-slate-400">
                    Live Uplink: Valid
                  </div>
                </div>

                {/* Header Information Indicator */}
                <div className="text-xs font-mono text-amber-500 uppercase tracking-widest flex items-center justify-between">
                  <span className="flex items-center gap-1.5 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-bold">
                    <Clock className="w-3 h-3" />
                    {update.timestamp}
                  </span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                    {update.source}
                  </span>
                </div>

                {/* Main Body narrative */}
                <p className="text-xs md:text-sm font-sans text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-300 text-left">
                  {t(update.text) || update.text}
                </p>
              </div>

              {/* Action and feedback footer layout */}
              <div className="flex items-center justify-between border-t border-white/5 pt-3.5 mt-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                  Sentra Dispatch Unit #84
                </span>
                
                <span className="flex items-center gap-1 text-[9.5px] font-mono text-amber-500/80 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all duration-300 font-bold uppercase tracking-wider">
                  {t("VIEW DETAILS") || "VIEW DETAILS"}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
