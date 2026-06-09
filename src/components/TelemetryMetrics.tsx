import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Activity, 
  Clock, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Database, 
  Cpu, 
  Terminal,
  RefreshCw,
  Signal
} from 'lucide-react';
import CountUp from './CountUp';

interface MetricCardProps {
  label: string;
  value: number;
  suffix: string;
  subtitle: string;
  icon: React.ReactNode;
  latencyMs: number;
  unit: string;
}

export function TelemetryMetrics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [pulseCount, setPulseCount] = useState(0);
  const [lastSyncTime, setLastSyncTime] = useState('');

  // Update a mock system heartbeat coordinate ticker or sync timestamp
  useEffect(() => {
    const updateTicker = () => {
      const now = new Date();
      setLastSyncTime(
        String(now.getUTCHours()).padStart(2, '0') + ':' +
        String(now.getUTCMinutes()).padStart(2, '0') + ':' +
        String(now.getUTCSeconds()).padStart(2, '0') + '.' +
        String(now.getUTCMilliseconds()).padStart(3, '0').slice(0, 2) + ' UTC'
      );
      setPulseCount(prev => prev + 1);
    };

    updateTicker();
    const interval = setInterval(updateTicker, 800);
    return () => clearInterval(interval);
  }, []);

  const metricsData: MetricCardProps[] = [
    {
      label: "Years of Experience",
      value: 21,
      suffix: "+",
      subtitle: "On Digital Civil Engineering & Structural Health Diagnostics",
      icon: <Clock className="w-5 h-5 text-amber-500" />,
      latencyMs: 14,
      unit: "YRS_AUTONOMY"
    },
    {
      label: "Satisfied Clients",
      value: 200,
      suffix: "+",
      subtitle: "Enterprise Infrastructure Collaborations Nationwide",
      icon: <Users className="w-5 h-5 text-amber-500" />,
      latencyMs: 8,
      unit: "NODE_SESSIONS"
    },
    {
      label: "Future Proof",
      value: 100,
      suffix: "%",
      subtitle: "Fully Enveloped Inbound State Telemetry Compliance",
      icon: <ShieldCheck className="w-5 h-5 text-amber-500" />,
      latencyMs: 2,
      unit: "SAFETY_INDEX"
    },
    {
      label: "Scalability Index",
      value: 95,
      suffix: "%",
      subtitle: "Adaptive Mesh Topology Coverage & High Dynamic Range",
      icon: <TrendingUp className="w-5 h-5 text-amber-500" />,
      latencyMs: 22,
      unit: "BANDWIDTH_EFF"
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="w-full space-y-12 select-none relative" 
      id="sentra-telemetry-metrics-section"
    >
      {/* Decorative Blueprint Background Grid underneath this block */}
      <div className="absolute inset-0 bg-[#020509]/30 rounded-[2.5rem] border border-slate-900 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 cyber-grid opacity-[0.04]" />
        <div className="absolute inset-0 cyber-grid-fine opacity-[0.02]" />
      </div>

      <div className="relative z-10 p-6 sm:p-10 space-y-8">
        
        {/* HUD Top-Bar Meta Panel */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800/60 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_10px_#f59e0b] animate-ping" />
              <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-amber-500 uppercase">
                Telemetry Station // SE-METRIC_SLA
              </span>
            </div>
            
            <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
              State Core Metrics
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-400 font-sans font-light max-w-xl">
              Real-time synchronization matrix monitoring active operational status indices, company experience benchmarks, and structural safety performance parameters.
            </p>
          </div>

          {/* System Telemetry Metadata Box representing realistic control cabinet */}
          <div className="flex flex-col sm:flex-row items-stretch select-all font-mono text-[10px] text-slate-500 gap-3 md:gap-4 shrink-0 bg-slate-950/80 border border-slate-900 p-4 rounded-xl">
            <div className="space-y-1 sm:pr-4 sm:border-r border-slate-900 text-left">
              <span className="block text-slate-600 font-black uppercase">HEARTBEAT SCANNER</span>
              <span className="flex items-center gap-1.5 font-bold text-white uppercase">
                <RefreshCw className={`w-3 h-3 text-amber-500 animate-spin`} />
                <span>SYNC_FREQ_0.8HZ</span>
              </span>
            </div>
            
            <div className="space-y-1 sm:pr-4 sm:border-r border-slate-900 text-left">
              <span className="block text-slate-600 font-black uppercase">GRID REFERENCE</span>
              <span className="font-bold text-white uppercase flex items-center gap-1">
                <Terminal className="w-3 h-3 text-slate-500" />
                <span>IN-AP_V21_T{pulseCount}</span>
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-slate-600 font-black uppercase">LAST MEASURED</span>
              <span className="text-slate-350 font-extrabold block">{lastSyncTime || "SYNCING..."}</span>
            </div>
          </div>
        </div>

        {/* METRICS CARD BENTO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {metricsData.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.12, type: "spring", stiffness: 100 }}
              className="group bg-[#040810]/45 border border-slate-900 hover:border-amber-500/15 p-6 rounded-2xl relative overflow-hidden transition-all duration-300 flex flex-col justify-between hover:bg-slate-950/80 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] h-[190px]"
            >
              {/* Back subtle radial focus light */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full opacity-60 blur-xl pointer-events-none group-hover:from-amber-500/10 transition-all duration-300" />
              
              {/* Top line panel */}
              <div className="flex justify-between items-start z-10">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900 text-slate-400 group-hover:text-amber-500 group-hover:border-amber-500/10 transition-colors">
                  {metric.icon}
                </div>
                
                {/* Monospace telemetry register label */}
                <div className="text-right font-mono text-[9px] text-slate-550 leading-none">
                  <span className="block text-slate-600 font-bold tracking-wider uppercase">PORT_{idx}</span>
                  <span className="block text-slate-500 select-all font-light mt-0.5">{metric.unit}</span>
                </div>
              </div>

              {/* Central counter display */}
              <div className="my-3 flex items-baseline gap-1 select-none z-10">
                {/* Pulse light dot inside the count block */}
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] shrink-0 self-center mr-2 animate-pulse" />
                
                <h4 className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-white select-inner">
                  <CountUp
                    from={0}
                    to={metric.value}
                    duration={1.8}
                    className="font-extrabold focus:outline-none"
                    startWhen={isInView}
                  />
                  <span className="text-amber-500 text-3xl font-display font-black leading-none ml-0.5">
                    {metric.suffix}
                  </span>
                </h4>
              </div>

              {/* Card Label and Meta description */}
              <div className="space-y-1 border-t border-slate-900/60 pt-2.5 z-10">
                <span className="text-xs font-semibold text-slate-200 block truncate group-hover:text-white transition-colors uppercase font-display tracking-wide">
                  {metric.label}
                </span>
                <span className="text-[10px] text-slate-450 block font-sans font-light leading-snug line-clamp-1">
                  {metric.subtitle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM HUD STATUS TAPE PANEL */}
        <div className="bg-[#040810]/35 border border-slate-900/50 rounded-xl p-3 flex justify-between items-center text-[10px] font-mono text-slate-550 relative z-10">
          <div className="flex items-center gap-2">
            <Signal className="w-3.5 h-3.5 text-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)] animate-pulse" />
            <span className="text-slate-400 font-bold">ALL PLATFORM RECOGNIZED METRICS VALIDATED</span>
          </div>

          <div className="hidden sm:flex items-center gap-5">
            <span>SENS_BUS_LOAD: NOMINAL [1.02 mV]</span>
            <span className="text-slate-800">|</span>
            <span>UPLINK_CARRIER: ACTIVE [99.98% SLA]</span>
          </div>
        </div>

      </div>
    </div>
  );
}
