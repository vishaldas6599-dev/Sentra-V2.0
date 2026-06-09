import React, { useState } from 'react';
import { useTranslation } from '../LanguageContext';
import { CinematicFlowingMenu, FlowingMenuItem } from '../components/CinematicFlowingMenu';
import { 
  Building2, 
  MapPin, 
  Layers, 
  ArrowRight, 
  Cpu, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  Compass, 
  Target, 
  Fingerprint, 
  Users, 
  CheckCircle,
  Network
} from 'lucide-react';
import { PageRoute } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AboutUsViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutUsView({ onNavigate }: AboutUsViewProps) {
  const { t } = useTranslation();
  const [activeMenuIdx, setActiveMenuIdx] = useState<number | null>(0);

  // Menu Items for CinematicFlowingMenu (PILLAR 1)
  const menuItems: FlowingMenuItem[] = [
    {
      text: "Corporate Mission",
      sub: "ENGINEERING RESILIENT INFRASTRUCTURE SYSTEMS",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      link: "#mission"
    },
    {
      text: "Our Core Values",
      sub: "ACCURACY, TRANSPARENCY, AND LONG-TERM TRUST",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      link: "#values"
    },
    {
      text: "Why Choose Sentra",
      sub: "SMART DIGITAL SOLUTIONS & BRIDGEMONITOR CORES",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      link: "#why-choose"
    },
    {
      text: "Executive Leadership",
      sub: "GUIDED BY RECOGNIZED ENGINEERING EXPERTS",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      link: "#leadership"
    }
  ];

  const valuePillars = [
    {
      title: "Structural Health Monitoring",
      desc: "The Future of Smart Infrastructure. Infrastructure is the backbone of any economy, but as bridges, tunnels, and high-rises age, the need for continuous monitoring becomes critical.",
      tag: "CORE FIELD"
    },
    {
      title: "Innovative Smart Solutions",
      desc: "We blend technology with creativity — whether it’s smart infrastructure, automated systems, or connected devices — to help you stay ahead in a rapidly evolving digital world.",
      tag: "DIGITAL CORES"
    },
    {
      title: "Bridge Health Monitoring",
      desc: "BridgePulse - From inspection to insight, BridgePulse ensures every detail is visible. With AI and drone precision, you’ll always have a clear view of your infrastructure’s health and future stability.",
      tag: "BRIDGEPULSE"
    }
  ];

  const capabilities = [
    "Structural Health Monitoring",
    "Bridge Inspection",
    "Advanced NDT",
    "Asset Monitoring",
    "Geotechnical Monitoring",
    "Fatigue Assessment"
  ];

  const teamMembers = [
    { name: "Mr. Sidharth Kamsani", role: "Director & Lead Architect", bio: "Spearheading next-gen digital twin orchestration and structural automation telemetry solutions globally." },
    { name: "Srinivas V", role: "Chief of IoT Systems", bio: "Leading continuous firmware development, Sub-GHz mesh networks, and sensor resilience compliance pipelines." },
    { name: "Mrudul Reddy", role: "Director of Asset Safety", bio: "Directing state enterprise engineering relationships and high-vibration infrastructure defense deployments." }
  ];

  const stats = [
    { value: "21+", label: "Years of Experience on Digital Engineering" },
    { value: "200+", label: "Satisfied Global Clients" },
    { value: "100%", label: "Future Proof System Cores" },
    { value: "95%", label: "Scalability Optimization Rating" }
  ];

  return (
    <div className="w-full bg-transparent text-white space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none" id="about-us-view-wrapper">
      
      {/* Upper Cinematic Intro Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8" id="about-intro-grid">
        <div className="lg:col-span-7 space-y-6" id="about-intro-content">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono tracking-widest text-[#f48120] uppercase font-black">
            <Building2 className="w-3.5 h-3.5" />
            {t("WHO WE ARE")}
          </span>
          <h1 className="text-4xl sm:text-6xl font-display font-black uppercase text-white tracking-tight leading-none">
            {t("WHO WE ARE &")} <br />
            <span className="text-[#f48120] drop-shadow-[0_0_35px_rgba(244,129,32,0.25)]">{t("WHAT DRIVES US")}</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-mono tracking-wider">
            {t("At Sentra, we engineer intelligent monitoring solutions that empower infrastructure owners, engineers, and decision-makers to build safer, smarter, and more resilient assets. From bridges and tunnels to railways and high-rise structures, we turn complex data into clear insights that drive timely action and long-term reliability.")}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-4">
            {capabilities.map((it, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-white/5 bg-slate-950/10 flex items-center gap-2.5 font-mono text-[10px] tracking-wider uppercase text-slate-400 group hover:border-amber-500/20 hover:text-white transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 group-hover:scale-125 transition-transform" />
                {t(it)}
              </div>
            ))}
          </div>
        </div>

        {/* 21+ Years Experience Showcase Badge to the right */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end" id="about-intro-experience-badge">
          <div className="p-8 rounded-[2rem] border border-white/10 bg-slate-950/40 backdrop-blur-3xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] w-full max-w-sm text-center md:text-left relative overflow-hidden group hover:border-amber-500/35 transition-all duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />
            <h2 className="text-7xl font-display font-black text-amber-500 select-none">
              21<span className="text-white">+</span>
            </h2>
            <h3 className="font-mono text-xs uppercase text-slate-300 tracking-widest mt-2 leading-relaxed">
              {t("Years of Experience on Digital Engineering")}
            </h3>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider mt-4 leading-relaxed">
              {t("Partnered with Clove Technologies to protect high-impact global structures.")}
            </p>
          </div>
        </div>
      </div>

      {/* Centerpiece Interactive Component: CinematicFlowingMenu (PILLAR 1, 2, 3, 4) */}
      <div className="space-y-6 pt-8 border-t border-white/5" id="about-flowing-menu-block">
        <div className="text-center md:text-left space-y-2">
          <span className="font-mono text-[9px] text-[#f48120] tracking-widest font-black uppercase">
            {t("INTERACTIVE FLOWING SYSTEMS HUB")}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">
            {t("DISCOVER THE THINKING BEHIND OUR WORK")}
          </h2>
          <p className="text-xs text-slate-400 font-mono tracking-wider max-w-xl">
            {t("Hover dynamically across our core operational layers to reveal interactive data nodes and preview live parameters in real-time.")}
          </p>
        </div>

        {/* Cinematic Flowing Menu integration */}
        <div className="w-full relative py-6 border border-white/5 bg-slate-950/25 rounded-[2rem] overflow-hidden" id="flowing-menu-integrated-viewport">
          <CinematicFlowingMenu 
            items={menuItems} 
            onItemSelect={(idx) => setActiveMenuIdx(idx)}
            speed={12}
          />
        </div>
      </div>

      {/* Segment Details reflecting the active choice inside flowing menu */}
      <div className="p-8 md:p-12 rounded-[2.5rem] border border-white/5 bg-slate-950/20 backdrop-blur-2xl relative overflow-hidden" id="about-detail-viewports">
        <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-amber-500/[0.02] blur-3xl rounded-full pointer-events-none" />

        <AnimatePresence mode="wait">
          {activeMenuIdx === 0 && (
            <motion.div 
              key="mission-dt"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <Target className="w-6 h-6 text-[#f48120]" />
                <span className="font-mono text-xs tracking-widest uppercase font-black text-amber-500">CORPORATE MISSION</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">
                {t("Who We Are & What Drives Us")}
              </h3>
              <p className="text-sm md:text-base text-slate-300 font-mono tracking-wider leading-relaxed max-w-4xl">
                {t("At Sentra, we aim to redefine how infrastructure health is understood and maintained. Every project we deliver reflects our commitment to accuracy, dependability, and impact. Driven by innovation and precision, our systems interpret, predict, and protect.")}
              </p>
            </motion.div>
          )}

          {activeMenuIdx === 1 && (
            <motion.div 
              key="values-dt"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3">
                <Fingerprint className="w-6 h-6 text-[#f48120]" />
                <span className="font-mono text-xs tracking-widest uppercase font-black text-amber-500">OUR CORE VALUES</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">
                  {t("The Principles That Define Us")}
                </h3>
                <p className="text-sm text-slate-300 font-mono tracking-wider leading-relaxed max-w-4xl">
                  {t("In today’s rapidly evolving infrastructure landscape, precision and reliability are non-negotiable. At Sentra, our values guide every solution we build — from sensor design to system deployment. We stand for accuracy, transparency, and long-term trust, ensuring every project contributes to safer, smarter, and more sustainable infrastructure.")}
                </p>
              </div>
            </motion.div>
          )}

          {activeMenuIdx === 2 && (
            <motion.div 
              key="why-choose"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-[#f48120]" />
                <span className="font-mono text-xs tracking-widest uppercase font-black text-amber-500">WHY CHOOSE US</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">
                  {t("The Future of Smart Infrastructure")}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {valuePillars.map((pillar, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/5 bg-slate-950/20 hover:border-amber-500/25 transition-all duration-300 space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="px-2.5 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-[8px] font-mono tracking-widest text-[#f48120] uppercase font-bold inline-block">
                        {t(pillar.tag)}
                      </span>
                      <h4 className="text-sm font-mono text-white tracking-wide uppercase font-extrabold">{t(pillar.title)}</h4>
                      <p className="text-xs text-slate-400 font-mono tracking-wide leading-relaxed">{t(pillar.desc)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeMenuIdx === 3 && (
            <motion.div 
              key="leadership-dt"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-[#f48120]" />
                <span className="font-mono text-xs tracking-widest uppercase font-black text-amber-500">EXECUTIVE LEADERSHIP</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">
                  {t("Driving Global Telemetry Standards")}
                </h3>
                <p className="text-xs text-slate-400 font-mono max-w-2xl leading-relaxed">
                  {t("Our leadership team brings together expertise in structural engineering, IoT technology, and real-time analytics to design systems that go beyond measurement.")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teamMembers.map((member, i) => (
                  <div key={i} className="p-6 rounded-[1.5rem] border border-white/5 bg-slate-950/30 space-y-4 flex flex-col justify-between hover:border-amber-500/25 transition-all duration-300">
                    <div className="space-y-2">
                      <h4 className="text-base font-mono font-black uppercase text-white tracking-wide">{member.name}</h4>
                      <span className="text-[10px] font-mono tracking-widest text-[#f48120] uppercase block font-semibold">{t(member.role)}</span>
                      <p className="text-xs text-slate-400 font-mono leading-relaxed pt-2 border-t border-white/5">{t(member.bio)}</p>
                    </div>
                    <div className="text-[8px] font-mono text-slate-600 tracking-wider font-semibold uppercase mt-4">
                      VERIFIED OFFICE CREDENTIALS
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-white/5" id="about-metrics-mesh">
        {stats.map((st, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-white/5 bg-slate-950/15 text-center space-y-1.5 hover:border-amber-500/20 transition-all duration-300 group">
            <span className="text-3xl md:text-4xl font-display font-black text-amber-500 block group-hover:scale-105 transition-transform duration-300 select-none">
              {st.value}
            </span>
            <span className="text-[9px] font-mono text-slate-405 uppercase tracking-widest block leading-normal">
              {t(st.label)}
            </span>
          </div>
        ))}
      </div>

      {/* Partnerships CTA & Brand Loop */}
      <div className="p-8 md:p-12 rounded-[2rem] border border-[#f48120]/15 bg-gradient-to-r from-amber-500/5 to-transparent flex flex-col md:flex-row justify-between items-center gap-6" id="about-partnerships-banner">
        <div className="space-y-2.5 max-w-2xl text-center md:text-left">
          <span className="font-mono text-[#f48120] text-[10px] font-bold tracking-widest uppercase block">{t("JOIN THE NETWORK")}</span>
          <h3 className="text-lg md:text-2xl font-mono text-white tracking-wide uppercase font-black">{t("PARTNER WITH US TO BUILD SMARTER INFRASTRUCTURE")}</h3>
          <p className="text-xs text-slate-450 font-mono tracking-wider leading-relaxed">{t("Join our technology and engineering alliance to deploy high-vibration sensor telemetry and analytical maps globally.")}</p>
        </div>

        <button
          onClick={() => onNavigate('partnerships')}
          className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f48120] text-black font-mono font-black text-xs tracking-widest uppercase hover:bg-amber-400 transition-all duration-200 cursor-pointer shadow-[0_4px_20px_rgba(244,129,32,0.25)] shrink-0"
        >
          <span>{t("BECOME A PARTNER")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Back Button */}
      <div className="pt-6 border-t border-slate-900 flex justify-start select-none" id="about-footer-nav">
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
export default AboutUsView;
