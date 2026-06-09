import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Terminal, 
  X, 
  Compass, 
  ShieldAlert, 
  Activity, 
  Cpu, 
  Radio, 
  Layers, 
  CornerDownRight, 
  Play, 
  CheckCircle2, 
  AlertTriangle,
  Sparkles,
  Gauge,
  Workflow
} from 'lucide-react';
import { PageRoute } from '../types';
import { useTheme } from '../ThemeContext';

// Define custom SpeechRecognition interfaces for browser compatibility without typescript issues
interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: () => void;
  onend: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
}

interface GlobalWindow extends Window {
  SpeechRecognition?: {
    new (): SpeechRecognitionInstance;
  };
  webkitSpeechRecognition?: {
    new (): SpeechRecognitionInstance;
  };
}

const customWindow = window as unknown as GlobalWindow;

interface VoiceControllerProps {
  onNavigate: (page: PageRoute) => void;
  currentPage: PageRoute;
}

interface CommandGuideItem {
  phrase: string;
  actionDesc: string;
  keywords: string[];
  action: () => void;
}

export function VoiceController({ onNavigate, currentPage }: VoiceControllerProps) {
  const { theme, toggleTheme } = useTheme();
  
  // Voice interface visibility & states
  const [isOpen, setIsOpen] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; status: 'idle' | 'success' | 'executing' | 'error' }>({
    text: 'Awaiting voice authorization uplink...',
    status: 'idle'
  });

  // Speech Synthesis Mute Preference state
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = localStorage.getItem('sentra_voice_muted');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  // Persist sound preferences
  useEffect(() => {
    localStorage.setItem('sentra_voice_muted', JSON.stringify(isMuted));
  }, [isMuted]);

  // Unified voice synthesis interface
  const speakFeedback = (message: string) => {
    if (isMuted || !('speechSynthesis' in window)) return;

    try {
      // Cancel persistent queue to reduce latency overhead
      window.speechSynthesis.cancel();

      // Modular text filter to polish voice outputs for system context
      let polishedMsg = message
        .replace(/0x[a-f0-9]+/gi, 'node')
        .replace(/SHM/g, 'structural health monitoring')
        .replace(/µε/g, 'microstrain')
        .replace(/dBm/g, 'decibel milliwatts')
        .replace(/RF/g, 'radio frequency')
        .replace(/GNSS/g, 'g n s s')
        .replace(/Δ/g, 'delta ');

      const utterance = new SpeechSynthesisUtterance(polishedMsg);
      utterance.rate = 1.05; // Quick, professional cadence
      utterance.pitch = 1.0; 
      utterance.volume = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const preferredKeywords = ['Google US English', 'Microsoft Zira', 'Samantha', 'Karen', 'Daniel', 'en-US'];
      let optimalVoice = null;
      
      for (const keyword of preferredKeywords) {
        optimalVoice = voices.find(v => v.name.includes(keyword) || v.lang === keyword);
        if (optimalVoice) break;
      }
      
      if (optimalVoice) {
        utterance.voice = optimalVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Synthesis system non-blocking fail: ', e);
    }
  };

  // Speak when feedback changes state to success or error
  useEffect(() => {
    if (feedback.status === 'success' || feedback.status === 'error') {
      speakFeedback(feedback.text);
    }
  }, [feedback]);

  // Cancel any active speech on unmount or when mute is clicked mid-sentence
  useEffect(() => {
    if (isMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [isMuted]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);
  
  // Diagnostic Telemetry Modal state
  const [showDiagnosticModal, setShowDiagnosticModal] = useState(false);
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([]);
  const [diagnosticMetrics, setDiagnosticMetrics] = useState({
    deflection: 1.25,
    strain: 112.4,
    battery: 3.62,
    packetLoss: 0.05,
    structuralHealth: 98.7
  });

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Initialize Speech Recognition API
  useEffect(() => {
    const SpeechRecognition = customWindow.SpeechRecognition || customWindow.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSupported(true);
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setTranscript('');
        setFeedback({ text: 'Listening for voice uplink matrix...', status: 'executing' });
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (event: SpeechRecognitionEvent) => {
        const SpeechToText = event.results[0][0].transcript;
        setTranscript(SpeechToText);
        processSpeech(SpeechToText);
      };

      rec.onerror = (e: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error: ', e);
        setIsListening(false);
        setFeedback({ 
          text: `Link failed: ${e.error === 'not-allowed' ? 'Mic permissions block' : e.error || 'Signal packet loss'}`, 
          status: 'error' 
        });
      };

      recognitionRef.current = rec;
    }
  }, []);

  // Set up background generator for diagnostic modal elements
  useEffect(() => {
    if (showDiagnosticModal) {
      const interval = setInterval(() => {
        setDiagnosticMetrics(prev => ({
          deflection: Number((prev.deflection + (Math.random() - 0.5) * 0.15).toFixed(2)),
          strain: Number((prev.strain + (Math.random() - 0.5) * 3.5).toFixed(1)),
          battery: Number((prev.battery + (Math.random() - 0.5) * 0.01).toFixed(2)),
          packetLoss: Number(Math.max(0, Math.min(2, prev.packetLoss + (Math.random() - 0.5) * 0.02)).toFixed(3)),
          structuralHealth: Number(Math.max(90, Math.min(100, prev.structuralHealth + (Math.random() - 0.52) * 0.05)).toFixed(2))
        }));

        setDiagnosticLogs(prev => {
          const timestamp = new Date().toISOString().substring(11, 19);
          const commands = [
            `UPLINK [${timestamp}] Sub-strain gauge 0xAE4 feedback received: normal load.`,
            `TELEMETRY [${timestamp}] Broadcast packet rate normalized to 142 p/s.`,
            `BATTERY [${timestamp}] Ambient kinetic piezo cells charging: +12mV surge.`,
            `RF MATRIX [${timestamp}] Network latency ping structural nodes test payload: 8ms.`,
            `HARDWARE [${timestamp}] GNSS station sync offset: deltaX +0.44mm.`,
            `WAVEFORM [${timestamp}] FFT frequency spectrum validation pass. No seismic outliers.`
          ];
          const chosen = commands[Math.floor(Math.random() * commands.length)];
          const updated = [...prev, chosen];
          if (updated.length > 50) updated.shift();
          return updated;
        });

      }, 1000);

      return () => clearInterval(interval);
    }
  }, [showDiagnosticModal]);

  // Scroll diagnostic logs automatically
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [diagnosticLogs]);

  // Voice Command Mapping Registry
  const voiceCommands: CommandGuideItem[] = [
    {
      phrase: 'Show bridge status',
      actionDesc: 'Uplink diagnostic telemetry console',
      keywords: ['bridge', 'status', 'diagnostic', 'diagnose', 'telemetry', 'report'],
      action: () => {
        triggerDiagnosticSystem();
      }
    },
    {
      phrase: 'Go home',
      actionDesc: 'Route browser to main screen',
      keywords: ['home', 'main', 'first', 'index'],
      action: () => {
        onNavigate('home');
        setFeedback({ text: 'Authorized. Swapping matrix view components to: Home', status: 'success' });
      }
    },
    {
      phrase: 'Show products',
      actionDesc: 'Navigate to smart hardware matrix',
      keywords: ['product', 'hardware', 'sensor', 'array', 'device', 'laser'],
      action: () => {
        onNavigate('products');
        setFeedback({ text: 'Authorized. Routed pipeline to: Tech Catalog', status: 'success' });
      }
    },
    {
      phrase: 'Show solutions',
      actionDesc: 'Direct flow to structural health',
      keywords: ['solution', 'health', 'monitor', 'bridge inspection', 'inspect'],
      action: () => {
        onNavigate('solutions/shm');
        setFeedback({ text: 'Authorized. Launching: SHM Solution Array', status: 'success' });
      }
    },
    {
      phrase: 'Show case studies',
      actionDesc: 'Examine telemetry audit histories',
      keywords: ['case', 'study', 'history', 'log', 'track', 'record', 'client'],
      action: () => {
        onNavigate('case-studies/bridgepulse');
        setFeedback({ text: 'Authorized. Fetching project archives: BridgePulse', status: 'success' });
      }
    },
    {
      phrase: 'Show contact info',
      actionDesc: 'Open secure feedback channel',
      keywords: ['contact', 'email', 'phone', 'address', 'office'],
      action: () => {
        onNavigate('contact');
        setFeedback({ text: 'Authorized. Initializing coordinate uplink links.', status: 'success' });
      }
    },
    {
      phrase: 'Toggle visual theme',
      actionDesc: 'Swap lighting ambient grids',
      keywords: ['theme', 'dark', 'light', 'toggle', 'color', 'ambient'],
      action: () => {
        toggleTheme();
        setFeedback({ text: 'Grid luminance schema modulated.', status: 'success' });
      }
    }
  ];

  const triggerDiagnosticSystem = () => {
    // Scaffold system log entry
    const timestamp = new Date().toISOString().substring(11, 19);
    setDiagnosticLogs([
      `[${timestamp}] INITIALIZING HARDWARE DIAGNOSTIC UPLINK...`,
      `[${timestamp}] SECURING GATEWAY CONNECTION FOR SENSOR NETWORK...`,
      `[${timestamp}] SYSTEM CHECK: 14 DIRECT SENSOR ENDPOINTS RESPONDING.`,
      `[${timestamp}] ACTIVE MODULATION ENGINES OPERATING AT 433.92MHZ.`,
      `[${timestamp}] CALIBRATING COOPERATIVE POSITION REF: STAT_01`
    ]);
    setShowDiagnosticModal(true);
    setIsOpen(false);
    setFeedback({ text: 'Authorized. Bridge Diagnostics Terminal initiated.', status: 'success' });
  };

  const processSpeech = (spokenText: string) => {
    const textLower = spokenText.toLowerCase();
    
    // Fuzzy search through voiceCommand matrix
    const matchedCommand = voiceCommands.find(cmd => 
      cmd.keywords.some(kw => textLower.includes(kw))
    );

    if (matchedCommand) {
      matchedCommand.action();
    } else {
      setFeedback({ 
        text: `Command unrecognized: "${spokenText}". Ask to "show bridge status" or "go home".`, 
        status: 'error' 
      });
    }
  };

  const toggleListening = () => {
    if (!isSupported) {
      setFeedback({ text: 'System Error: Browser lacks speech synthesizer frameworks.', status: 'error' });
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error(err);
        recognitionRef.current?.abort();
        setTimeout(() => {
          recognitionRef.current?.start();
        }, 100);
      }
    }
  };

  return (
    <>
      {/* Floating Micro HUD Bubble Controller (Bottom-left grid sector) */}
      <div className="fixed bottom-6 left-6 md:bottom-8 md:col-span-1 z-50 text-left select-none">
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          {/* Main action triggers mic panels */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-3.5 bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 p-3.5 rounded-2xl relative shadow-[0_12px_45px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all cursor-pointer focus:outline-none hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] group"
          >
            {/* Pulsing visual core indicating state */}
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center relative shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] text-amber-500">
              <span className="absolute inset-0 bg-amber-500/10 rounded-xl animate-ping opacity-60" />
              <Mic className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
            </div>
            
            <div className="flex flex-col pr-1 text-left">
              <span className="text-[10px] font-mono text-amber-500 tracking-[0.2em] font-extrabold uppercase select-none leading-none">
                Uplink Active
              </span>
              <h5 className="text-[11px] font-mono text-slate-300 tracking-wider uppercase font-black tracking-tight leading-none mt-1.5 flex items-center gap-1.5">
                VOICE CONTROL
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </h5>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Voice Control Modal Panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Blurred shadow drop backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Cinematic panel */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-xl bg-slate-900/90 border border-white/10 rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.9)] backdrop-blur-3xl p-6 sm:p-8 flex flex-col gap-6 text-left max-h-[90vh] overflow-y-auto"
            >
              
              {/* Telemetry frame boundaries */}
              <div className="absolute top-4 left-4 w-4 h-[1px] bg-amber-500/30" />
              <div className="absolute top-4 left-4 w-[1px] h-4 bg-amber-500/30" />
              <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-amber-500/30" />
              <div className="absolute bottom-4 right-4 w-[1px] h-4 bg-amber-500/30" />

              {/* Header block */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-600/10 rounded-lg flex items-center justify-center text-amber-500 border border-amber-500/20 relative">
                    <Mic className="w-5 h-5" />
                    {isListening && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border border-slate-900 rounded-full animate-ping" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-black text-white uppercase tracking-tight leading-none">
                      Sentra Voice Navigator
                    </h3>
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none mt-1.5">
                      Sub-orbital telemetry audio interface
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    title={isMuted ? "Unmute vocal responses" : "Mute vocal responses"}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-all duration-250 focus:outline-none ${
                      isMuted 
                        ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20' 
                        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                    }`}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors focus:outline-none"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Status & Speech CRT Display */}
              <div className="bg-slate-950 p-4 rounded-xl border border-white/5 relative overflow-hidden flex flex-col justify-between min-h-[120px] font-mono">
                <div className="absolute top-1 right-2 flex items-center gap-1">
                  <span className="text-[8px] font-mono text-slate-600">LINK: ONLINE</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>

                <div className="space-y-3 relative z-10">
                  <span className="text-[9px] text-slate-500 uppercase block tracking-wider">
                    🛰️ Speech Input Stream:
                  </span>
                  <p className="text-sm font-bold text-white leading-relaxed select-all">
                    {transcript ? `"${transcript}"` : (
                      <span className="text-slate-600 italic">"Go to products", "Show bridge status", "Toggle visual theme", "Show solutions"...</span>
                    )}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 mt-4 flex items-center gap-2.5 text-xs">
                  {feedback.status === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                  {feedback.status === 'error' && <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />}
                  {feedback.status === 'executing' && <Activity className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />}
                  {feedback.status === 'idle' && <Terminal className="w-4 h-4 text-slate-500 shrink-0" />}
                  <span className={`leading-none uppercase font-bold ${
                    feedback.status === 'success' ? 'text-emerald-500' :
                    feedback.status === 'error' ? 'text-red-400' :
                    feedback.status === 'executing' ? 'text-amber-500' :
                    'text-slate-400'
                  }`}>
                    {feedback.text}
                  </span>
                </div>

                {/* CRT Screen flicker scanner sweep line */}
                <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none bg-gradient-to-b from-transparent via-white/[0.015] to-transparent animate-scanlines" />
              </div>

              {/* Listening Active Sine Waveform Graphics */}
              {isListening && (
                <div className="py-4 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col items-center gap-2">
                  <div className="flex items-end justify-center gap-1.5 h-12 w-full max-w-sm px-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((bar) => {
                      const baseDuration = 0.5 + Math.random() * 0.8;
                      return (
                        <motion.div
                          key={bar}
                          className="w-1.5 rounded-full bg-amber-500"
                          animate={{ height: ['15%', '100%', '15%'] }}
                          transition={{ repeat: Infinity, duration: baseDuration, ease: 'easeInOut' }}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest animate-pulse mt-1">
                    RECEIVING AUDIO SPECTRUM INPUT
                  </span>
                </div>
              )}

              {/* Command Action triggers */}
              <div className="space-y-3 text-left">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                  Available Commands (Fuzzy or Interactive Target Overrides)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {voiceCommands.map((cmd) => (
                    <button
                      key={cmd.phrase}
                      onClick={() => {
                        setTranscript(`Simulated Click: "${cmd.phrase}"`);
                        cmd.action();
                      }}
                      className="group p-3 bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 rounded-xl text-left flex items-start justify-between cursor-pointer focus:outline-none transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <span className="text-xs font-mono font-bold text-white group-hover:text-amber-400 transition-colors block">
                          "{cmd.phrase}"
                        </span>
                        <span className="text-[10px] text-slate-400 block leading-tight font-sans font-light">
                          {cmd.actionDesc}
                        </span>
                      </div>
                      <Play className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-500 mt-0.5 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Activation Controls */}
              <div className="pt-2">
                <button
                  onClick={toggleListening}
                  className={`w-full py-4 rounded-xl font-mono text-xs font-extrabold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3.5 ${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_5px_20px_rgba(239,68,68,0.3)] animate-pulse' 
                      : 'bg-amber-600 hover:bg-amber-500 text-white shadow-[0_5px_22px_rgba(245,158,11,0.25)]'
                  } cursor-pointer focus:outline-none`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-4 h-4 text-white" />
                      DISENGAGE VOICE SAT-LINK
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 text-white" />
                      ENGAGE VOICE SAT-LINK
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURE HIGH_DENSITY DIAGNOSTIC TELEMETRY REPORT OVERLAY (Triggered via Voice) */}
      <AnimatePresence>
        {showDiagnosticModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Blurred shadow drop backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDiagnosticModal(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Immersive high-density dashboard terminal card */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-4xl bg-slate-900/90 border border-amber-500/25 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] backdrop-blur-3xl p-6 sm:p-8 flex flex-col gap-6 text-left max-h-[92vh] overflow-y-auto"
            >
              
              {/* Telemetry border corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-500 rounded-tl-3xl pointer-events-none" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500 rounded-tr-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-500 rounded-bl-3xl pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-500 rounded-br-3xl pointer-events-none" />

              {/* Decorative technical elements */}
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 font-mono text-[9px] uppercase tracking-widest font-black">
                      SECURE COORDINATE REPORT // SYSTEM STATUS
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE TELEMETRY
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight flex items-center gap-2.5">
                    <Gauge className="w-6 h-6 text-amber-500 shrink-0" />
                    BRIDGEHEALTH DIAGNOSTIC READOUT
                  </h3>
                </div>

                <button
                  onClick={() => setShowDiagnosticModal(false)}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/30 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-all focus:outline-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Dynamic Telemetry Matrix Widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Deflection Metric Panel */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
                  <div className="flex justify-between items-start text-slate-500">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">Max Deflected Lift</span>
                    <Activity className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="my-3.5">
                    <span className="text-3xl font-mono text-white font-bold">{diagnosticMetrics.deflection}</span>
                    <span className="text-xs text-slate-400 font-mono ml-1.5">mm</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-emerald-500 font-bold">
                    <span>STATUS: EXCELLENT</span>
                    <span>SAFE ZONE</span>
                  </div>
                </div>

                {/* Microstrain Tension Panel */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
                  <div className="flex justify-between items-start text-slate-500">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">Active Load Tension</span>
                    <Layers className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="my-3.5">
                    <span className="text-3xl font-mono text-white font-bold">{diagnosticMetrics.strain}</span>
                    <span className="text-xs text-slate-400 font-mono ml-1.5">με</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-amber-400 font-bold">
                    <span>COEFF: NORMAL</span>
                    <span>9.4% LIMIT</span>
                  </div>
                </div>

                {/* Packet Delivery Grid Panel */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
                  <div className="flex justify-between items-start text-slate-500">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">RF packet loss</span>
                    <Radio className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="my-3.5">
                    <span className="text-3xl font-mono text-white font-bold">{diagnosticMetrics.packetLoss}</span>
                    <span className="text-xs text-slate-400 font-mono ml-1.5">%</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-emerald-400 font-bold">
                    <span>99.995% PASS</span>
                    <span>SIG_SECURE</span>
                  </div>
                </div>

                {/* Structural Health Rating Indicator Panel */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/10 flex flex-col justify-between shadow-[0_0_20px_rgba(245,158,11,0.02)]">
                  <div className="flex justify-between items-start text-slate-500">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">Structure Health Coeff</span>
                    <Compass className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="my-3.5">
                    <span className="text-3xl font-mono text-amber-500 font-black">{diagnosticMetrics.structuralHealth}</span>
                    <span className="text-xs text-slate-400 font-mono ml-1.5">% COEF</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-emerald-400 font-bold">
                    <span>RATING: EXCELLENT</span>
                    <span>STABLE SECURE</span>
                  </div>
                </div>

              </div>

              {/* Real-time Graph representation of Deflection */}
              <div className="bg-slate-950/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-3 font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">
                    Active Dynamic Load Distribution (Waveform FFT Sweep)
                  </span>
                  <span className="text-[9px] text-[#00f0ff] animate-pulse uppercase block font-mono">
                    🛰️ 64-bit encryption feed
                  </span>
                </div>

                <div className="h-28 w-full flex items-end justify-between gap-1 border-b border-white/10 pb-1 relative pt-2">
                  {/* Subtle horizontal grid lines */}
                  <div className="absolute inset-x-0 top-1/4 border-t border-white/[0.03]" />
                  <div className="absolute inset-x-0 top-2/4 border-t border-white/[0.03]" />
                  <div className="absolute inset-x-0 top-3/4 border-t border-white/[0.03]" />

                  {/* Animated simulated bars depicting dynamic load fluctuations */}
                  {Array.from({ length: 48 }).map((_, i) => {
                    const offsetHeight = 25 + Math.sin(i * 0.3) * 35 + Math.random() * 20;
                    return (
                      <div 
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-amber-600/20 to-amber-500/85 hover:to-amber-400 transition-all duration-300 group relative"
                        style={{ height: `${Math.min(100, Math.max(10, offsetHeight))}%` }}
                      >
                        {/* Hover tooltip */}
                        <div className="absolute bottom-[105%] left-1/2 -translate-x-1/2 bg-slate-900 border border-amber-550/30 rounded p-1 text-[8px] text-white opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity font-mono whitespace-nowrap z-30">
                          ID_{i}: {offsetHeight.toFixed(1)} µε
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between text-[9px] text-slate-600 uppercase">
                  <span>SPAN_01_WEST_FLANK_SENSORS</span>
                  <span>TIME SEC: NOW</span>
                  <span>SPAN_12_EAST_FLANK_SENSORS</span>
                </div>
              </div>

              {/* Technical terminal stream logs */}
              <div className="flex flex-col gap-2 font-mono flex-1 min-h-[160px] overflow-hidden">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">
                  SENTRA COORDINATE DATASTREAM FEED
                </span>
                
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 flex-1 overflow-y-auto max-h-[180px] h-[180px] flex flex-col gap-1.5 text-xs text-left scrollbar-thin scrollbar-thumb-slate-800">
                  {diagnosticLogs.map((log, idx) => (
                    <div 
                      key={idx} 
                      className={`leading-relaxed border-b border-white/[0.01] pb-1 font-mono hover:text-white transition-colors select-text ${
                        log.includes('UPLINK') ? 'text-blue-400' :
                        log.includes('BATTERY') ? 'text-amber-450' :
                        log.includes('SYSTEM CHECK') ? 'text-emerald-450' :
                        log.includes('INITIALIZING') ? 'text-cyan-400 font-extrabold' :
                        'text-slate-400'
                      }`}
                    >
                      <span className="text-slate-600 mr-2.5">❯</span>
                      {log}
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
              </div>

              {/* Status Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-slate-400 uppercase">ALL BRIDGE HARDWARE INTEGRATIONS: <strong className="text-emerald-400">SECURE OPERATIONAL STATUS</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const timestamp = new Date().toISOString().substring(11, 19);
                      setDiagnosticLogs(prev => [...prev, `[${timestamp}] FORCE TELEMETRY FLASH TRIGGERED.`]);
                    }}
                    className="px-4 py-2 border border-white/10 hover:border-amber-500/30 text-[10px] uppercase font-bold tracking-wider rounded-lg text-slate-300 hover:text-white hover:bg-amber-500/5 transition-all cursor-pointer focus:outline-none"
                  >
                    Flash Feed
                  </button>
                  <button
                    onClick={() => setShowDiagnosticModal(false)}
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-[10px] uppercase font-bold tracking-[0.14em] rounded-lg text-white font-extrabold shadow-[0_4px_16px_rgba(245,158,11,0.25)] transition-all cursor-pointer focus:outline-none"
                  >
                    Acknowledge & Close
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
