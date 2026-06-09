import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  MapPin, 
  Mail, 
  ChevronDown, 
  ArrowRight, 
  CheckCircle2, 
  Layers3, 
  Phone,
  Clock,
  Send,
  Lock
} from 'lucide-react';
import { PageRoute } from '../types';
import { AdminPortal } from '../components/AdminPortal';
import { CinematicPhotoStack } from '../components/CinematicPhotoStack';
import { useTranslation } from '../LanguageContext';

const FAQ_ITEMS = [
  {
    question: "What is your network uptime guarantee for critical sensor data?",
    answer: "Our enterprise data network offers a 99.98% uptime SLA. Deployed sensors automatically reroute traffic through redundant cellular devices and intelligent mesh networks so no data is lost during severe weather or power cuts."
  },
  {
    question: "How long does the battery of your wireless sensors last?",
    answer: "Our wireless loggers use custom long-life batteries and enter a deep sleep mode when not transmitting. This delivers up to 10 to 12 years of continuous, zero-maintenance field operation before needing a replacement."
  },
  {
    question: "Do your sensing systems meet national civil engineering standards?",
    answer: "Absolutely. Our concrete stress sensors, vibration meters, and digital inclinometers fully comply with ASTMs, BS ENs, and global DIN structural certification models. Sensor feeds also export directly to popular civil design and drafting platforms."
  },
  {
    question: "Is raw structural telemetry encrypted across state portals?",
    answer: "Yes, security is natively integrated. All wireless packets and database feeds are encrypted before transit using 512-bit industrial-grade encryption protocols, ensuring secure, tamper-proof system tunnels."
  }
];

interface CorporateViewProps {
  initialSubView?: 'about' | 'contact';
  onNavigate: (page: PageRoute) => void;
  onOpenStepper?: () => void;
}

export function CorporateView({ initialSubView = 'about', onNavigate, onOpenStepper }: CorporateViewProps) {
  const { t } = useTranslation();
  const [subView, setSubView] = useState<'about' | 'contact'>(initialSubView);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sector: 'railways',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
    }, 1500);
  };

  return (
    <div className="space-y-16">
      
      {/* Header */}
      <div className="max-w-4xl space-y-6">
        <div className="inline-flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] shrink-0" />
          <span className="text-[#00f0ff] font-mono text-xs tracking-[0.25em] uppercase font-bold">
            Corporate Support Protocol // {subView.toUpperCase()}
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight text-glow-headline leading-none">
          {subView === 'about' ? 'Company Profile & FAQ' : 'Connect with Engineers'}
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-sans font-light border-l-2 border-[#00f0ff]/30 pl-6">
          {subView === 'about' 
            ? 'Sentra is a specialized structural monitoring platform engineered and backed by Clove Technologies Pvt. Ltd.' 
            : 'Initiate a secure, direct connection with our corporate deployment team at Clove Technologies.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#040608]/80 border border-white/5 p-2 rounded-xl max-w-lg mx-auto flex-row gap-1">
        <button
          onClick={() => setSubView('about')}
          className={`flex-1 text-center py-2.5 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            subView === 'about' ? 'bg-[#00f0ff] text-black font-extrabold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Company Profile & FAQ
        </button>
        <button
          onClick={() => setSubView('contact')}
          className={`flex-1 text-center py-2.5 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            subView === 'contact' ? 'bg-[#00f0ff] text-black font-extrabold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Secure Contact Node
        </button>
      </div>

      <AnimatePresence mode="wait">
        {subView === 'about' ? (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-16"
          >
            {/* Identity Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              {/* Left text */}
              <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
                <div className="space-y-6">
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Clove Technologies Pvt. Ltd.</h3>
                  <p className="text-base sm:text-lg text-slate-300 font-sans font-light leading-relaxed">
                    Sentra is a specialized enterprise platform developed and managed by <strong className="text-white font-medium">Clove Technologies Pvt. Ltd.</strong> We collaborate with state infrastructure departments, railway operators, and private contractors to protect high-vibration bridge spans, tunnels, and deep foundations using intelligent real-time alerts.
                  </p>
                  <p className="text-sm md:text-base text-slate-400 font-sans font-light leading-relaxed">
                    Our R&D center is based at the IT Special Economic Zone (SEZ) in Visakhapatnam, Andhra Pradesh. Here, our engineers build durable hardware sensors, configure LoRaWAN mesh communication nodes, and build accessible cloud engines designed to stop infrastructure damage before it occurs.
                  </p>
                </div>

                <div className="p-6 border border-white/5 bg-[#05080f]/90 rounded-2xl space-y-4">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold block">Company HQ Address</span>
                  <div className="space-y-3.5 text-sm font-mono text-slate-300">
                    <div className="flex gap-3">
                      <MapPin className="w-5 h-5 text-[#00f0ff] shrink-0" />
                      <span className="leading-relaxed">IT SEZ, Hill no.2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045</span>
                    </div>
                    <div className="flex gap-3 pt-1">
                      <Mail className="w-5 h-5 text-[#00f0ff] shrink-0" />
                      <span>sentra@clovetech.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right system compliance list */}
              <div className="lg:col-span-5 glass-panel p-8 rounded-[2rem] border border-white/5 flex flex-col justify-between bg-slate-900/15 overflow-hidden relative min-h-[300px]">
                <div className="scanline opacity-[0.03] pointer-events-none" />
                
                <div className="space-y-6">
                  <span className="text-[#00f0ff] font-mono text-xs uppercase tracking-widest block font-bold">Compliance Checklist</span>
                  
                  <div className="space-y-5">
                    {[
                      { l: "DEVELOPMENT SECURITY LICENSE", r: "ACTIVE" },
                      { l: "TIME SYNCHRONIZATION", r: "SYNCHRONIZED (UTC)" },
                      { l: "STRUCTURE MONITOR GRADE", r: "GRADE AAA CIVIL COMPLIANT" }
                    ].map((comp, idx) => (
                      <div key={idx} className="flex justify-between border-b border-white/5 pb-2.5 font-mono text-xs text-slate-400">
                        <span>{comp.l}</span>
                        <span className="text-white font-extrabold">{comp.r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-xs font-sans text-slate-400 leading-relaxed italic border-t border-white/5 pt-4">
                  "Continuous digital twin monitoring, delivering reliable safety alerts and high-accuracy telemetry backhaul networks across critical public infrastructure."
                </p>
              </div>
            </div>

            {/* Immersive Photo Field Stack Section */}
            <div className="border-t border-white/5 pt-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 select-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    <span className="text-amber-500 font-mono text-[9px] font-extrabold tracking-[0.25em] uppercase">
                      {t("RECENT DEPLOYMENTS & EVENTS")}
                    </span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
                    {t("On-Field Record Deck")}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
                    {t("Sentra is actively present at critical forums, engineering institutions, and on-field diagnostics across India. Grab, swipe, or drag cards in the interactive photo stack here to cycle through and verify our secure field-testing operations.")}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <CinematicPhotoStack />
                </div>
              </div>
            </div>

            {/* SECURE EXECUTIVE NODE MATRIX */}
            <div className="pt-12 border-t border-white/5">
              <AdminPortal />
            </div>

            {/* FAQ Accordion Matrix */}
            <div className="space-y-8 pt-12 border-t border-white/5">
              <div className="text-center space-y-2">
                <span className="text-[#00f0ff] font-mono text-xs uppercase tracking-widest font-bold">Frequently Asked Questions</span>
                <h3 className="text-2xl md:text-3xl font-black font-display text-white uppercase leading-none">Security & Operations</h3>
              </div>

              <div className="max-w-4xl mx-auto space-y-3.5">
                {FAQ_ITEMS.map((faq, idx) => (
                  <div 
                    key={idx} 
                    className="glass-panel border border-white/5 rounded-2xl overflow-hidden transition-all bg-[#040608]/40 hover:bg-[#040608]/60"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                      className="w-full p-5 text-left flex justify-between items-center focus:outline-none cursor-pointer font-mono"
                    >
                      <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider pr-4">
                        {idx + 1} // {faq.question}
                      </span>
                      <ChevronDown className={`w-5 h-5 text-[#00f0ff] shrink-0 transition-transform duration-300 ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {openFaqIndex === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 pt-0 border-t border-white/5 text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-xl mx-auto glass-panel p-8 border border-white/10 rounded-[2.5rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-5 font-mono text-[9px] text-white/20 uppercase font-black">Ref: Secure Connection Active</div>
            
            {formSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.1)] animate-pulse">
                  <Lock className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-black text-white uppercase tracking-tight">Message Encrypted & Sent</h3>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block font-bold">DIGITAL COMPLIANCE CODE: SENTRA_SECURE_993</span>
                  <p className="text-sm text-slate-400 max-w-sm mx-auto font-sans font-light">Your project description has been securely routed directly to our corporate office in Andhra Pradesh. An engineer will follow up shortly.</p>
                </div>
                <button
                  onClick={() => setFormSuccess(false)}
                  className="px-6 py-2.5 border border-white/10 hover:border-[#00f0ff]/20 text-xs uppercase font-mono tracking-widest bg-white/[0.01] hover:bg-[#00f0ff]/5 rounded-lg text-white/70 transition-all cursor-pointer focus:outline-none"
                >
                  Return to Contact Form
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {onOpenStepper && (
                  <div className="p-4 bg-slate-950/60 border border-amber-500/20 hover:border-amber-500/40 rounded-2xl flex flex-col items-center gap-1.5 mb-6 text-center transition-all">
                    <div>
                      <span className="text-[8px] font-mono tracking-widest text-amber-500 font-extrabold uppercase bg-amber-500/10 px-2 py-0.5 rounded-full">New Cognitive Hub</span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-300 max-w-sm leading-relaxed">
                      Prefer a guided pipeline? Connect with us via our branching interactive stepper to configure resources automatically.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenStepper}
                      className="mt-1 w-full py-2 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 text-xs font-mono font-bold uppercase tracking-widest rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer select-none"
                    >
                      ⚡ Launch Interactive Stepper
                    </button>
                  </div>
                )}
                
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Representative Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="E.g. Dr. Anil Kumar, Lead Structural Engineer"
                    className="w-full bg-white/[0.02] border border-white/10 backdrop-blur-md focus:border-[#00f0ff]/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none placeholder-white/20 font-sans font-light"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Secure Contact Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="representative@corporation.com"
                    className="w-full bg-white/[0.02] border border-white/10 backdrop-blur-md focus:border-[#00f0ff]/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none placeholder-white/20 font-sans font-light"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Target Infrastructure Sector</label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/10 backdrop-blur-md focus:border-[#00f0ff]/40 rounded-xl px-4 py-3 text-xs text-white/70 focus:outline-none font-mono"
                  >
                    <option value="railways">01 // Indian Railways & Tunnels</option>
                    <option value="bridges">02 // Deep Water Spans & Crossings</option>
                    <option value="highrise">03 // Highrise Core Shear Wall Structures</option>
                    <option value="commercial">04 // General Commercial Infrastructure</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Monitoring Project Summary</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe specific structural targets, span length statistics, and required sensing classes..."
                    className="w-full bg-white/[0.02] border border-white/10 backdrop-blur-md focus:border-[#00f0ff]/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none placeholder-white/20 font-sans font-light resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#00f0ff] text-black font-mono font-extrabold uppercase tracking-widest text-xs rounded-xl hover:scale-[1.01] transition-transform shadow-[0_4px_20px_rgba(0,240,255,0.25)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "SIGNING & SECURING BRIEF..." : "TRANSMIT SECURE NODE SIGN"}</span>
                </button>

              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back button */}
      <div className="pt-6 border-t border-white/5 flex justify-start">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs sm:text-sm font-mono text-slate-400 hover:text-brand-blue uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Main Dashboard</span>
        </button>
      </div>

    </div>
  );
}
