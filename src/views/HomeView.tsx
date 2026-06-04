import { motion } from 'motion/react';
import { useState } from 'react';
import { SystemTerminal } from '../components/SystemTerminal';
import { DeploymentNetworkMap } from '../components/DeploymentNetworkMap';
import { BridgeShowcase } from '../components/BridgeShowcase';
import { ScrollHero } from '../components/ScrollHero';
import { DigitalTwinSolutions } from '../components/DigitalTwinSolutions';
import { PageRoute } from '../types';

const HOME_DATA = {
  tagline: "Smart. Secure. Scalable.",
  subtext: "Connecting the world, one smart solution at a time. Watch how we transform ideas into reality that leave a lasting impact.",
  corePillars: {
    title: "Smart Infrastructure Engineering",
    text: "At Sentra, we design intelligent structural monitoring systems that help bridge project managers, cities, and engineering firms protect public traffic and prolong asset lifespans."
  },
  lifecycle: [
    {
      step: "01",
      title: "Initial Analysis & Feasibility Check",
      description: "We inspect and review the physical structure, analyzing layout, stress loads, weathering, and movement limits to calibrate our monitoring system properly."
    },
    {
      step: "02",
      title: "Durable Sensor Installation",
      description: "We place high-precision vibration sensors, inclinometers, and load gauges directly on key supportive spans, joints, and pillars."
    },
    {
      step: "03",
      title: "Secure Real-Time Wire Transmissions",
      description: "Our sensors transmit accurate safety measurements continuously back to the gateway using encrypted wireless networks."
    },
    {
      step: "04",
      title: "Simplified Safety Insights Dashboard",
      description: "Our central dashboard converts raw data into simple warning charts to predict maintenance issues and avoid damage."
    }
  ],
  metrics: [
    { label: "Active Project Deployments across India", value: "350+" },
    { label: "Telemetry Carrier Uptime SLA Guaranteed", value: "99.98%" },
    { label: "High-Vibration Girders Real-time Tracking", value: "12,000 hrs" }
  ]
};

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="space-y-24">
      {/* Cinematic Scroll-driven Hero */}
      <ScrollHero onNavigate={onNavigate} />

      {/* Interactive Bridge Asset Showcase Section */}
      <section className="relative py-16 px-6 bg-[#020407]">
        <div className="max-w-7xl mx-auto">
          <BridgeShowcase />
        </div>
      </section>

      {/* Immersive Digital Twin Interaction Space for Core Solutions */}
      <DigitalTwinSolutions onNavigate={onNavigate} />

      {/* Mapped 4-Step Vertical Canvas Lifecycle Pipeline where paths light up */}
      <section className="relative py-24 px-6 bg-black border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f48120]" />
              <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-bold text-glow-amber">Simple Step-by-Step Process</span>
            </div>
            <h3 className="text-3xl md:text-5vw font-black font-display text-white uppercase tracking-tight text-glow-headline">
              How We Secure Critical Structures
            </h3>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Discover how we safely monitor, transmit, and display structural safety metrics to keep public infrastructure safe.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left pipeline details column */}
            <div className="lg:col-span-7 space-y-4">
              {HOME_DATA.lifecycle.map((lc, index) => (
                <button
                  key={lc.step}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex items-start gap-5 focus:outline-none cursor-pointer ${
                    activeStep === index
                      ? 'bg-slate-900/10 border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.04)]'
                      : 'bg-transparent border-slate-800/80 hover:border-slate-800'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono text-sm font-black shrink-0 border transition-colors ${
                    activeStep === index ? 'bg-amber-600 text-white border-amber-500' : 'bg-slate-900/40 text-slate-400 border-slate-800'
                  }`}>
                    {lc.step}
                  </div>
                  
                  <div className="space-y-1.5">
                    <h4 className={`text-lg font-display font-bold tracking-tight uppercase transition-colors ${activeStep === index ? 'text-amber-500' : 'text-white'}`}>
                      {lc.title}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans font-light normal-case tracking-normal">
                      {lc.description}
                    </p>
                  </div>

                  {/* Decorative active glow marker line */}
                  {activeStep === index && (
                    <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-amber-500" />
                  )}
                </button>
              ))}
            </div>

            {/* Right interactive thin vector scrolling canvas */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 glass-panel border border-slate-800 rounded-[2rem] bg-slate-900/10 relative overflow-hidden min-h-[380px]">
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-slate-500 uppercase tracking-[0.2em] font-bold">
                Data Stream Simulator
              </div>

              <div className="text-sm font-mono text-amber-500 uppercase tracking-widest font-bold">
                ACTIVE STEP: {activeStep+1} / 4
              </div>

              {/* Interactive Visual Canvas with thin pipelines */}
              <div className="relative flex-1 flex items-center justify-center min-h-[220px] my-3">
                <svg className="w-full h-full min-h-[200px] max-h-[220px] overflow-visible" viewBox="0 0 200 240">
                  <line x1="100" y1="10" x2="100" y2="230" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                  
                  {[40, 100, 160, 220].map((y, idx) => (
                    <g key={idx}>
                      <circle 
                        cx="100" 
                        cy={y} 
                        r={activeStep === idx ? "10" : "6"} 
                        fill={activeStep === idx ? "#f59e0b" : "#020617"} 
                        stroke={activeStep === idx ? "#f59e0b" : "#334155"} 
                        strokeWidth="1.5"
                        className="transition-all duration-300"
                      />
                      <text 
                        x="100" 
                        y={y + 3} 
                        textAnchor="middle" 
                        fontSize="8" 
                        fontFamily="monospace" 
                        fill={activeStep === idx ? "#000" : "#64748b"}
                        className="font-bold"
                      >
                        {idx + 1}
                      </text>
                      {activeStep === idx && (
                        <circle
                          cx="100"
                          cy={y}
                          r="18"
                          stroke="#f59e0b"
                          strokeWidth="1"
                          fill="none"
                          className="opacity-20 animate-ping"
                        />
                      )}
                    </g>
                  ))}

                  {/* Flowing neon tracking particle */}
                  <circle
                    cx="100"
                    cy={activeStep === 0 ? 40 : activeStep === 1 ? 100 : activeStep === 2 ? 160 : 220}
                    r="4"
                    fill="#f59e0b"
                    filter="drop-shadow(0 0 5px #f59e0b)"
                    className="transition-all duration-500"
                  />
                </svg>

                <div className="absolute bottom-2 left-2 right-2 p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-center text-xs font-mono text-slate-400">
                  STATUS: SECURED SIGNAL ACTIVE
                </div>
              </div>

              <div className="border-t border-slate-800 pt-3.5 flex justify-between items-center text-xs font-mono text-slate-500">
                <span>LIFECYCLE STATUS: LIVE MONITORING</span>
                <span>SECURED CORE TUNNEL OK</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Deployment network map */}
      <section className="relative py-24 px-6 bg-[#040609]">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16 text-center space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
              <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-bold">Interactive Coverage Map</span>
            </div>
            <h3 className="text-3xl md:text-5vw font-black font-display text-white uppercase tracking-tight">
              Our National Project Footprint
            </h3>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Explore the nationwide network of bridges, highways, and flyovers monitored by Sentra safety systems across India.
            </p>
          </div>

          <DeploymentNetworkMap />

        </div>
      </section>
    </div>
  );
}
