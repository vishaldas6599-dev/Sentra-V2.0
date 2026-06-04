import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Activity, Radio, Info } from 'lucide-react';

export function StructuralBlueprint() {
  const [activeNode, setActiveNode] = useState<'wired' | 'wireless' | null>(null);

  return (
    <div className="relative w-full aspect-[4/3] max-w-xl mx-auto glass-panel border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden shadow-[0_0_85px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="scanline opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-0 p-6 font-mono text-xs text-white/10 uppercase tracking-[0.3em]">Clove_System_Blueprints // V0.7</div>

      {/* Blueprint Header */}
      <div className="flex items-start justify-between z-10 gap-3">
        <div>
          <span className="text-brand-blue font-mono text-xs uppercase tracking-[0.25em] font-bold block mb-1">Structural Asset Schema</span>
          <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight mt-1">Multi-Span Cabled Bridge</h4>
        </div>
        <div className="flex gap-2">
          <button 
            onMouseEnter={() => setActiveNode('wired')}
            onMouseLeave={() => setActiveNode(null)}
            className={`px-3 py-1.5 rounded border text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeNode === 'wired' ? 'bg-brand-blue/20 border-brand-blue text-brand-blue' : 'border-white/5 text-white/30'
            }`}
          >
            Wired Sensors
          </button>
          <button 
            onMouseEnter={() => setActiveNode('wireless')}
            onMouseLeave={() => setActiveNode(null)}
            className={`px-3 py-1.5 rounded border text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
              activeNode === 'wireless' ? 'bg-brand-teal/20 border-brand-teal text-brand-teal' : 'border-white/5 text-white/30'
            }`}
          >
            Wireless Sensors
          </button>
        </div>
      </div>

      {/* SVG Bridge Blueprint */}
      <div className="relative flex-1 flex items-center justify-center my-6 h-48">
        <svg className="w-full h-full max-h-48 overflow-visible" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Bridge Pylons */}
          <motion.path 
            d="M 120,130 L 120,30 L 110,130 M 120,30 L 130,130" 
            stroke="rgba(255, 255, 255, 0.4)" 
            strokeWidth="1.5"
            strokeDasharray="4 2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <motion.path 
            d="M 280,130 L 280,30 L 270,130 M 280,30 L 290,130" 
            stroke="rgba(255, 255, 255, 0.4)" 
            strokeWidth="1.5"
            strokeDasharray="4 2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          />

          {/* Core Road Deck Line */}
          <motion.line 
            x1="10" y1="110" x2="390" y2="110" 
            stroke="#00f0ff" 
            strokeWidth="2.5" 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Cabling Stays Support Structure */}
          {/* Cables from Left pylon */}
          {[
            { d: "M 120,35 L 50,110" },
            { d: "M 120,45 L 80,110" },
            { d: "M 120,55 L 100,110" },
            { d: "M 120,45 L 150,110" },
            { d: "M 120,35 L 180,110" },
          ].map((c, i) => (
            <motion.path 
              key={`c1-${i}`}
              d={c.d}
              stroke="rgba(0, 240, 255, 0.25)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.1 }}
            />
          ))}

          {/* Cables from Right pylon */}
          {[
            { d: "M 280,35 L 220,110" },
            { d: "M 280,45 L 250,110" },
            { d: "M 280,55 L 300,110" },
            { d: "M 280,45 L 330,110" },
            { d: "M 280,35 L 370,110" },
          ].map((c, i) => (
            <motion.path 
              key={`c2-${i}`}
              d={c.d}
              stroke="rgba(0, 255, 194, 0.25)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
            />
          ))}

          {/* Under-deck trusses representation */}
          <motion.path 
            d="M 10,110 L 20,120 L 30,110 L 40,120 L 50,110 L 60,120 L 70,110 L 80,120 L 90,110 L 100,120 L 110,110 L 120,120 L 130,110 L 140,120 L 150,110 L 160,120 L 170,110 L 180,120 L 190,110 L 200,120 L 210,110 L 220,120 L 230,110 L 240,120 L 250,110 L 260,120 L 270,110 L 280,120 L 290,110 M 290,110 L 300,120 L 310,110 L 320,120 L 330,110 L 340,120 L 350,110 L 360,120 L 370,110 L 380,120 L 390,110" 
            stroke="white" 
            strokeWidth="0.5" 
            opacity="0.15"
          />

          {/* Wired Sensor nodes */}
          <g className="sensor-nodes">
            {/* Accelerometer deck point */}
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wired')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="80" cy="110" r="4" fill="#00f0ff" className={activeNode === 'wired' ? 'animate-ping' : ''} />
              <circle cx="80" cy="110" r="2.5" fill="#0f172a" stroke="#00f0ff" strokeWidth="1.5" />
            </g>
            {/* Strain Gauge pylons point */}
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wired')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="120" cy="60" r="4" fill="#00f0ff" className={activeNode === 'wired' ? 'animate-ping' : ''} />
              <circle cx="120" cy="60" r="2.5" fill="#0f172a" stroke="#00f0ff" strokeWidth="1.5" />
            </g>
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wired')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="280" cy="80" r="4" fill="#00f0ff" className={activeNode === 'wired' ? 'animate-ping' : ''} />
              <circle cx="280" cy="80" r="2.5" fill="#0f172a" stroke="#00f0ff" strokeWidth="1.5" />
            </g>
          </g>

          {/* Wireless Sensor nodes */}
          <g className="wireless-nodes">
            {/* Tiltmeters */}
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wireless')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="180" cy="110" r="4" fill="#00ffc2" className={activeNode === 'wireless' ? 'animate-ping' : ''} />
              <circle cx="180" cy="110" r="2.5" fill="#0f172a" stroke="#00ffc2" strokeWidth="1.5" />
            </g>
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wireless')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="220" cy="110" r="4" fill="#00ffc2" className={activeNode === 'wireless' ? 'animate-ping' : ''} />
              <circle cx="220" cy="110" r="2.5" fill="#0f172a" stroke="#00ffc2" strokeWidth="1.5" />
            </g>
            {/* Laser Tiltmeters */}
            <g className="cursor-pointer" onMouseEnter={() => setActiveNode('wireless')} onMouseLeave={() => setActiveNode(null)}>
              <circle cx="330" cy="110" r="4" fill="#00ffc2" className={activeNode === 'wireless' ? 'animate-ping' : ''} />
              <circle cx="330" cy="110" r="2.5" fill="#0f172a" stroke="#00ffc2" strokeWidth="1.5" />
            </g>
          </g>
        </svg>

        {/* Hover node tooltip absolute panels */}
        <AnimatePresence>
          {activeNode === 'wired' && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.95 }}
              className="absolute bottom-4 inset-x-8 p-4 bg-onyx-950 border border-brand-blue/30 rounded-xl flex items-center gap-3 shadow-[0_4px_30px_rgba(0,240,255,0.15)] z-20"
            >
              <Layers className="w-5 h-5 text-brand-blue" />
              <div className="text-left">
                <p className="text-xs font-mono text-brand-blue uppercase tracking-wider font-bold">Wired Hardwired Node</p>
                <p className="text-xs text-white/70 italic font-sans animate-fade">Multiplexed accelerometer high frequency waveforms.</p>
              </div>
            </motion.div>
          )}

          {activeNode === 'wireless' && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.95 }}
              className="absolute bottom-4 inset-x-8 p-4 bg-onyx-950 border border-brand-teal/30 rounded-xl flex items-center gap-3 shadow-[0_4px_30px_rgba(0,255,194,0.15)] z-20"
            >
              <Radio className="w-5 h-5 text-brand-teal" />
              <div className="text-left">
                <p className="text-xs font-mono text-brand-teal uppercase tracking-wider font-bold">Wireless Tilt & Laser Hub</p>
                <p className="text-xs text-white/70 italic font-sans animate-fade">Mesh connection via Thread secure cellular gateways.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Blueprint Footer */}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center z-10 animate-fade">
        <span className="text-xs font-mono text-white/30 uppercase tracking-widest leading-none">Bridge-Span Ref: BR-108A</span>
        <div className="flex gap-1.5 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
          <span className="text-xs font-mono text-brand-teal uppercase tracking-widest font-black">Online Diagnostics Active</span>
        </div>
      </div>
    </div>
  );
}
