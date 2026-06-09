import { ArrowRight, Sparkles, Send, CheckCircle } from 'lucide-react';
import { PageRoute } from '../types';
import { HardwareShowcase } from '../components/HardwareShowcase';
import { CinematicScrollStack } from '../components/CinematicScrollStack';
import { CinematicModelViewer } from '../components/CinematicModelViewer';
import { CinematicBorderGlow } from '../components/CinematicBorderGlow';
import React, { useState } from 'react';

interface ProductsViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProductsView({ onNavigate }: ProductsViewProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 5000);
    }
  };

  return (
    <div className="space-y-16 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
      {/* Interactive 3D Spatial Digital Twin Showroom */}
      <div className="relative pt-4" id="immersive-3d-gltf-showroom">
        <CinematicModelViewer />
      </div>

      {/* Immersive 3D physics-based catalog wrapper */}
      <div className="relative">
        <HardwareShowcase />
      </div>

      {/* Cinematic Overlapping Scroll-linked Stack Workflow */}
      <div className="relative h-[400vh] bg-transparent" id="cinematic-scroll-stack-container">
        <CinematicScrollStack />
      </div>

      {/* Interactive Border Glow CTA Showcase */}
      <div className="relative py-12 max-w-3xl mx-auto" id="interactive-glow-demo-showcase">
        <div className="text-center mb-8">
          <span className="block font-mono text-[9px] text-[#f48120] font-extrabold tracking-[0.3em] uppercase drop-shadow-[0_0_15px_rgba(244,129,32,0.4)] animate-pulse mb-2">
            PREMIUM INTERFACE COMPONENTS
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
            TACTICAL EDGE-REACTIVITY
          </h2>
          <p className="text-xs text-slate-400 font-mono tracking-wider max-w-md mx-auto mt-2">
            The wrapper below applies a dynamic, cursor-tracking high-fidelity border glow responding in real-time to pointer coordinates.
          </p>
        </div>

        <CinematicBorderGlow
          edgeSensitivity={20}
          glowColor="24 90 54" // Sentra Brand Orange Accent HSL
          animated={true}
          colors={['#f48120', '#aa4d0a', '#ffd8bc']}
          fillOpacity={0.4}
        >
          <div className="p-8 md:p-10 text-left relative overflow-hidden select-none">
            {/* Fine cyber-decor vectors */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-radial from-amber-500/10 to-transparent opacity-45 pointer-events-none" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
              <div className="space-y-3.5 max-w-md">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/10 bg-amber-500/5 text-[9px] font-mono tracking-widest text-[#f48120] uppercase font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  REQUEST HARDWARE EVALUATION
                </div>
                <h3 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight">
                  SCHEDULE A SPATIAL DEMONSTRATION
                </h3>
                <p className="text-xs text-slate-300 font-mono tracking-wider leading-relaxed">
                  Connect our high-precision Wireless Tiltmeters and Laser scan telemetry modules directly to your BIM digital twins or industrial pipelines.
                </p>
              </div>

              <div className="shrink-0 w-full md:w-80">
                {submitted ? (
                  <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-center space-y-2.5 animate-pulse">
                    <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">REQUEST REGISTERED</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Our engineering architects will contact you shortly to plan your hardware deployment.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono tracking-wider text-slate-400 block uppercase font-bold">Corporate Contact E-mail</label>
                      <input
                        type="email"
                        required
                        placeholder="engineering@enterprise.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-white placeholder-slate-500 tracking-wider font-mono focus:border-amber-500/40 focus:outline-none transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 px-5 rounded-xl bg-amber-500 text-slate-950 font-mono font-black text-[10px] uppercase tracking-widest cursor-pointer hover:bg-amber-400 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 shadow-[0_5px_15px_rgba(244,129,32,0.25)]"
                    >
                      <span>CONFIRM APPOINTMENT</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </CinematicBorderGlow>
      </div>

      {/* Back button */}
      <div className="pt-6 border-t border-slate-900 flex justify-start flex-row select-none">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs sm:text-sm font-mono text-slate-400 hover:text-amber-500 uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Main Dashboard</span>
        </button>
      </div>
    </div>
  );
}
