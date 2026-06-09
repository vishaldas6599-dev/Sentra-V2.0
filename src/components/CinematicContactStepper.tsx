import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ArrowLeft, 
  Layers, 
  Briefcase, 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  CircleDot,
  Loader2,
  Calendar,
  DollarSign,
  FileText,
  Bookmark
} from 'lucide-react';
import { useTranslation } from '../LanguageContext';

interface CinematicContactStepperProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormIntent = 'project' | 'career' | null;

interface FormData {
  // Project Info
  hardwareType: string;
  solutionType: string;
  budget: string;
  timeline: string;
  // Career Info
  role: string;
  portfolio: string;
  coverText: string;
  // Contact Info
  name: string;
  email: string;
  company: string;
}

const initialFormData: FormData = {
  hardwareType: 'Wireless Sensor Node',
  solutionType: 'Structural Health (SHM)',
  budget: '₹5L - ₹20L',
  timeline: '1-3 Months',
  role: 'Frontend Architect',
  portfolio: '',
  coverText: '',
  name: '',
  email: '',
  company: ''
};

export function CinematicContactStepper({ isOpen, onClose }: CinematicContactStepperProps) {
  const { t, language } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formIntent, setFormIntent] = useState<FormIntent>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  // Prevent background scrolling when stepper overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Reset form state on open/close transition
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setFormIntent(null);
      setFormData(initialFormData);
      setIsSubmitting(false);
      setIsCompleted(false);
      setLogs([]);
    }
  }, [isOpen]);

  // Command-terminal logging effect simulation for cinematic Step 4
  useEffect(() => {
    if (currentStep === 4 && !isCompleted) {
      setIsSubmitting(true);
      const messages = [
        "Initializing secure teleport tunnel...",
        `Establishing context nodes for ${formIntent === 'project' ? 'PROJECT' : 'CAREER'} uplink...`,
        formIntent === 'project' 
          ? `MATCHED HARDWARE NODE: ${formData.hardwareType.toUpperCase()}`
          : `MATCHED TEAM CAREER STREAM: ${formData.role.toUpperCase()}`,
        formIntent === 'project'
          ? `SOLUTION DOMAIN RESOLVED: ${formData.solutionType.toUpperCase()}`
          : `CV PORTFOLIO PARSE: ${formData.portfolio || 'PENDING'}`,
        "Parsing metadata payloads and compiling secure payload package...",
        "Authorizing credentials via Clove Technologies active nodes...",
        "Pushing record state to database stream securely...",
        "Transmission complete. Thank you! We will get in touch shortly."
      ];

      messages.forEach((msg, idx) => {
        setTimeout(() => {
          setLogs((prev) => [...prev, `[${new Date().toISOString().slice(11, 19)}] ${msg}`]);
          if (idx === messages.length - 1) {
            setIsSubmitting(false);
            setIsCompleted(true);
          }
        }, (idx + 1) * 850);
      });
    }
  }, [currentStep, formIntent, isCompleted]);

  if (!isOpen) return null;

  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      // If going back to step 1, clear intent
      if (currentStep === 2) {
        setFormIntent(null);
      }
      setCurrentStep(prev => prev - 1);
    }
  };

  const selectIntent = (intent: FormIntent) => {
    setFormIntent(intent);
    setCurrentStep(2);
  };

  const updateField = (key: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Snappy spring config
  const slideVariants: any = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 380,
        damping: 30
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
      transition: { duration: 0.25, ease: 'easeInOut' }
    })
  };

  // Determine direction to feed custom to slide transition multiplier
  const direction = currentStep;

  // Header translations / fallback helper
  const getHeaderTitle = () => {
    if (currentStep === 1) return t("Get in Touch") || "Partner with Sentra";
    if (currentStep === 2) {
      return formIntent === 'project' 
        ? "Configure Project Spec" 
        : "Configure Career Role";
    }
    if (currentStep === 3) return "Secure Contact Tunnel";
    return "Uplink Synchronized";
  };

  const getSubtext = () => {
    if (currentStep === 1) return "SELECT YOUR TARGET SELECTION NODE TO BEGIN COOPERATION PROCESS";
    if (currentStep === 2) {
      return formIntent === 'project' 
        ? "SELECT DETAILED HARDWARE TYPE & DEPLOYMENT TIMELINE BOUNDS"
        : "CHOOSE YOUR DESIRED ROLE PATH & SUBMIT ACCREDITATIONS";
    }
    if (currentStep === 3) return "ENTER AUTHENTIC IDENTITY & DIGITAL COMMUNICATION VECTOR COORDINATES";
    return "ESTABLISHING PERSISTENT CONNECTION STREAM OVER TELEMETRY CORES";
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/85 backdrop-blur-md z-0"
        />

        {/* Outer close button */}
        <button
          id="stepper-overlay-close-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white transition-all z-10 cursor-pointer"
          aria-label="Close form"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Central Master Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="bg-slate-900/75 backdrop-blur-3xl border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.85)] rounded-3xl p-6 md:p-10 w-full max-w-2xl relative overflow-hidden z-10"
        >
          {/* Top Progress Bar indicator */}
          <div className="mb-6">
            <div className="flex justify-between text-[9px] font-mono tracking-widest text-slate-500 mb-2 uppercase">
              <span>STEP {currentStep} of {totalSteps}</span>
              <span>{formIntent ? `${formIntent.toUpperCase()} OUTLINE` : 'UNCOMMITTED INTENT'}</span>
            </div>
            <div className="h-1 w-full bg-slate-950 flex gap-1 rounded-full overflow-hidden">
              {[1, 2, 3, 4].map((stepNum) => (
                <div 
                  key={stepNum}
                  className={`h-full flex-1 transition-all duration-500 rounded-full ${
                    stepNum <= currentStep 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.5)]' 
                      : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step Typography */}
          <div className="relative mb-6">
            <h2 className="text-2xl md:text-3xl font-display font-black text-white mb-2 tracking-tight">
              {getHeaderTitle()}
            </h2>
            <p className="text-[10px] font-mono tracking-widest text-amber-500/85">
              {getSubtext()}
            </p>
          </div>

          {/* Input field render logic with snappy spring Slide transition */}
          <div className="min-h-[280px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 py-2"
              >
                {currentStep === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {/* Choose Deploy Project */}
                    <div
                      id="stepper-intent-project-card"
                      onClick={() => selectIntent('project')}
                      className={`group border rounded-2xl p-6 flex flex-col justify-between min-h-[180px] bg-slate-950/40 cursor-pointer hover:bg-slate-950/70 transition-all duration-300 ${
                        formIntent === 'project' 
                          ? 'border-amber-500 ring-1 ring-amber-500' 
                          : 'border-white/10 hover:border-white/30 shadow-md hover:shadow-xl hover:shadow-amber-500/5'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 group-hover:bg-amber-500/20 transition-all">
                          <Cpu className="w-6 h-6 text-amber-500" />
                        </div>
                        <CircleDot className={`w-4 h-4 transition-transform duration-300 ${formIntent === 'project' ? 'text-amber-500 scale-125' : 'text-slate-600'}`} />
                      </div>
                      <div className="mt-4">
                        <h3 className="text-base font-bold text-white tracking-tight uppercase">Deploy a Project</h3>
                        <p className="text-[11px] text-slate-400 font-mono tracking-wide mt-1">
                          Leverage high precision AI telemetry networks & structural diagnostic controllers.
                        </p>
                      </div>
                    </div>

                    {/* Choose Career Team */}
                    <div
                      id="stepper-intent-career-card"
                      onClick={() => selectIntent('career')}
                      className={`group border rounded-2xl p-6 flex flex-col justify-between min-h-[180px] bg-slate-950/40 cursor-pointer hover:bg-slate-950/70 transition-all duration-300 ${
                        formIntent === 'career' 
                          ? 'border-amber-500 ring-1 ring-amber-500' 
                          : 'border-white/10 hover:border-white/30 shadow-md hover:shadow-xl hover:shadow-cyan-500/5'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-all">
                          <Briefcase className="w-6 h-6 text-cyan-400" />
                        </div>
                        <CircleDot className={`w-4 h-4 transition-transform duration-300 ${formIntent === 'career' ? 'text-cyan-400 scale-125' : 'text-slate-600'}`} />
                      </div>
                      <div className="mt-4">
                        <h3 className="text-base font-bold text-white tracking-tight uppercase">Join the Core Team</h3>
                        <p className="text-[11px] text-slate-400 font-mono tracking-wide mt-1">
                          Innovate with Clove Tech. Secure engineering paths for global environments.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && formIntent === 'project' && (
                  <div className="space-y-4">
                    {/* Advanced Sensors & Hardware Selection */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block">
                          Select Core Instrumentation Node / Sensors
                        </label>
                        <span className="text-[8px] font-mono text-amber-500 bg-amber-500/15 px-2 py-0.5 rounded-full uppercase">HARDWARE LAYER</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {[
                          'Wireless Sensor Node', 
                          'PicoNode Data Logger', 
                          'Laser Tiltmeter', 
                          'Strain Gauge Node',
                          'Broadband Core Node',
                          'Ultrasonic NDT Kit'
                        ].map((hw) => (
                          <button
                            key={hw}
                            type="button"
                            onClick={() => updateField('hardwareType', hw)}
                            className={`py-1.5 px-2 text-center rounded-xl border font-mono text-[9px] transition-all cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis ${
                              formData.hardwareType === hw
                                ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold'
                                : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/20'
                            }`}
                          >
                            {hw}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Target Solutions Query Selection */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block">
                          Select Target Engineering / Solution Domain
                        </label>
                        <span className="text-[8px] font-mono text-cyan-400 bg-cyan-500/15 px-2 py-0.5 rounded-full uppercase">SOLUTION SECTOR</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {[
                          'Structural Health (SHM)',
                          'Advanced NDT Analytics',
                          'Bridge & Asset Assessment',
                          'Railway / Metro Telemetry',
                          'Geotechnical & Fdn',
                          'Digital Twin / BIM Sync'
                        ].map((sol) => (
                          <button
                            key={sol}
                            type="button"
                            onClick={() => updateField('solutionType', sol)}
                            className={`py-1.5 px-2 text-center rounded-xl border font-mono text-[9px] transition-all cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis ${
                              formData.solutionType === sol
                                ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold'
                                : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/20'
                            }`}
                          >
                            {sol}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Timeline & Budget Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Timeline Constraint
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => updateField('timeline', e.target.value)}
                          className="w-full bg-slate-950/50 border border-white/10 px-3 py-1.5 text-white focus:outline-none focus:border-amber-500 text-[11px] transition-all font-mono rounded-xl cursor-pointer"
                        >
                          <option className="bg-slate-900 text-xs" value="Immediate">Immediate / Emergency</option>
                          <option className="bg-slate-900 text-xs" value="1-3 Months">1-3 Months Phase</option>
                          <option className="bg-slate-900 text-xs" value="3-6 Months">3-6 Months Phase</option>
                          <option className="bg-slate-900 text-xs" value="Planning">Awaiting Tender Approval</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Financial Allocations
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => updateField('budget', e.target.value)}
                          className="w-full bg-slate-950/50 border border-white/10 px-3 py-1.5 text-white focus:outline-none focus:border-amber-500 text-[11px] transition-all font-mono rounded-xl cursor-pointer"
                        >
                          <option className="bg-slate-900 text-xs" value="< ₹5L">&lt; ₹5 Lakhs INR</option>
                          <option className="bg-slate-900 text-xs" value="₹5L - ₹20L">₹5L - ₹20 Lakhs INR</option>
                          <option className="bg-slate-900 text-xs" value="₹20L - ₹50L">₹20L - ₹50 Lakhs INR</option>
                          <option className="bg-slate-900 text-xs" value="> ₹50L">&gt; ₹50 Lakhs INR</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && formIntent === 'career' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Target Core Position
                        </label>
                        <select
                          value={formData.role}
                          onChange={(e) => updateField('role', e.target.value)}
                          className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-all font-mono rounded"
                        >
                          <option className="bg-slate-900" value="IoT Platform Architect">Platform Architect (IoT)</option>
                          <option className="bg-slate-900" value="UI/UX Motion Developer">UI/UX Motion Developer</option>
                          <option className="bg-slate-900" value="Structural Safety Engineer">Structural safety Specialist</option>
                          <option className="bg-slate-900" value="Data Scientist, Machine Deflections">Diagnostics Expert</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Acreditations Vector (CV / Web URL)
                        </label>
                        <input
                          type="url"
                          required
                          value={formData.portfolio}
                          onChange={(e) => updateField('portfolio', e.target.value)}
                          placeholder="linkedin.com/in/username"
                          className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-colors placeholder-slate-600 font-mono rounded"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                        Brief Cover Statement / Context payload
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formData.coverText}
                        onChange={(e) => updateField('coverText', e.target.value)}
                        placeholder="Explain how your expertise lines up with structural telemetry or dynamic mesh design..."
                        className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-colors placeholder-slate-600 font-mono rounded resize-none"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="Enter your name"
                          className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-colors placeholder-slate-600 font-mono rounded"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                          Work Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="client@corporate-node.com"
                          className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-colors placeholder-slate-600 font-mono rounded"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">
                        Company / Accompanying Affiliation
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="e.g. Clove Engineering Lab"
                        className="w-full bg-slate-950/50 border-b border-white/10 px-4 py-2 text-white focus:outline-none focus:border-amber-500 text-xs transition-colors placeholder-slate-600 font-mono rounded"
                      />
                    </div>

                    <div className="bg-slate-950/45 p-3 rounded-xl border border-white/5 flex gap-2.5 items-start">
                      <CircleDot className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                      <p className="text-[9.5px] font-mono text-slate-400 leading-normal">
                        Security Notice: Telemetry parameters, credentials, and message content will be compiled and streamed over SSL to Clove Technologies support nodes.
                      </p>
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-4">
                    {/* Log Screen Console */}
                    <div className="bg-black/90 p-4 rounded-2xl border border-white/15 h-48 font-mono text-[9px] text-cyan-400 overflow-y-auto leading-normal space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
                      <div className="text-slate-500 border-b border-white/5 pb-1 flex justify-between">
                        <span>SENTRA SECURE COMMS LINK</span>
                        <span>{isCompleted ? "ONLINE" : "TRANSMITTING..."}</span>
                      </div>
                      {logs.map((log, index) => (
                        <div key={index} className="transition-all duration-300">
                          {log}
                        </div>
                      ))}
                      {!isCompleted && (
                        <div className="flex items-center gap-1.5 text-amber-500 mt-2 font-bold animate-pulse">
                          <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                          <span>SYNCHRONIZING SECURE KEYSHAKES...</span>
                        </div>
                      )}
                    </div>

                    {isCompleted && (
                      <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex flex-col items-center justify-center text-center py-1 mt-1 text-white gap-2"
                      >
                        <div className="p-3 bg-gradient-to-tr from-emerald-500/20 to-emerald-400/20 rounded-full border border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="text-sm font-bold font-mono tracking-wider text-emerald-400 uppercase">Transmission Successful</p>
                          <p className="text-[10px] text-slate-400 font-mono tracking-wide max-w-sm mt-0.5">
                            Payload package signed and logged by our telemetry administrators. Direct communication window active.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Stepper Footer Nav buttons */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
              {currentStep > 1 && currentStep < 4 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-slate-400 hover:text-white text-xs font-mono uppercase tracking-widest flex items-center gap-1 cursor-pointer select-none transition-all"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>{t("Back") || "Back"}</span>
                </button>
              ) : (
                <div />
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  disabled={currentStep === 1 && !formIntent}
                  onClick={handleNext}
                  className={`bg-amber-500 text-slate-950 font-black font-mono tracking-widest text-[10px] uppercase px-5 py-2.5 rounded-xl hover:bg-amber-400 hover:scale-102 active:scale-98 cursor-pointer select-none transition-all flex items-center gap-1 ${
                    currentStep === 1 && !formIntent ? 'opacity-30 pointer-events-none' : ''
                  }`}
                >
                  <span>{t("Continue") || "Continue"}</span>
                </button>
              ) : currentStep === 3 ? (
                <button
                  type="button"
                  disabled={!formData.name || !formData.email}
                  onClick={handleNext}
                  className="bg-amber-500 text-slate-950 font-black font-mono tracking-widest text-[10px] uppercase px-5 py-2.5 rounded-xl hover:bg-amber-400 cursor-pointer transition-all flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none"
                >
                  <span>Establish Uplink</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold font-mono tracking-widest text-[10px] uppercase px-5 py-2.5 rounded-xl cursor-pointer transition-all w-full text-center"
                >
                  Terminate Connection
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
