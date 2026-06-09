import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div 
      className={`relative flex items-center p-1 rounded-xl border transition-all duration-300 ${className} ${
        theme === 'light'
          ? 'bg-slate-100 border-slate-200/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.03)]'
          : 'bg-white/5 border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]'
      }`}
    >
      {/* Sliding Highlight Indicator */}
      <motion.div
        layout
        className={`absolute top-1 bottom-1 rounded-lg ${
          theme === 'light'
            ? 'bg-white shadow-[0_2px_8px_rgba(30,41,59,0.08)] border border-slate-200/50'
            : 'bg-amber-500/15 border border-amber-500/30'
        }`}
        style={{
          left: theme === 'light' ? '4px' : 'calc(50% + 1px)',
          right: theme === 'light' ? 'calc(50% + 1px)' : '4px',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      />

      {/* Light Option button */}
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={`relative z-10 flex items-center justify-center gap-1.5 px-3 py-1 text-[9px] font-mono font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-none ${
          theme === 'light'
            ? 'text-amber-650 font-black'
            : 'text-slate-400 hover:text-slate-300'
        }`}
        aria-label="Set light mode"
      >
        <Sun className={`w-3.5 h-3.5 transition-transform duration-300 ${theme === 'light' ? 'rotate-12 scale-110 text-amber-600' : 'scale-90 text-slate-400'}`} />
        <span className="hidden sm:inline">Light</span>
      </button>

      {/* Dark Option button */}
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={`relative z-10 flex items-center justify-center gap-1.5 px-3 py-1 text-[9px] font-mono font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-none ${
          theme === 'dark'
            ? 'text-amber-500 font-extrabold'
            : 'text-slate-400 hover:text-slate-200'
        }`}
        aria-label="Set dark mode"
      >
        <Moon className={`w-3.5 h-3.5 transition-transform duration-300 ${theme === 'dark' ? 'scale-110 text-amber-500' : 'scale-90 text-slate-400'}`} />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}
