import React, { useState, useEffect } from 'react';
import { Moon, Sparkles, Palette, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type ThemeMode = 'midnight' | 'deep-charcoal';

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ className = '' }) => {
  const [theme, setTheme] = useState<ThemeMode>('midnight');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = (localStorage.getItem('portfolio-theme') as ThemeMode) || 'midnight';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const changeTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--surface-card,#12121A)] border border-[var(--border-subtle,#1F1F2B)] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 transition-all text-xs font-mono"
        aria-label="Switch Theme"
        title="Toggle Theme Mode"
      >
        <Palette className="w-3.5 h-3.5 text-purple-400" />
        <span className="hidden sm:inline capitalize">
          {theme === 'midnight' ? 'Midnight' : 'Deep Charcoal'}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop click to dismiss */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-48 rounded-xl bg-[var(--surface-card,#12121A)] border border-[var(--border-subtle,#1F1F2B)] shadow-2xl z-50 p-1.5 space-y-1 backdrop-blur-xl"
            >
              <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#8B8B96] font-semibold border-b border-[var(--border-subtle,#1F1F2B)] mb-1 pb-1">
                Select Theme Mode
              </div>

              <button
                onClick={() => changeTheme('midnight')}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                  theme === 'midnight'
                    ? 'bg-purple-500/15 text-purple-300 font-semibold'
                    : 'text-[#8B8B96] hover:text-[#F5F5F7] hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Midnight (Dark)</span>
                </div>
                {theme === 'midnight' && <Check className="w-3.5 h-3.5 text-purple-400" />}
              </button>

              <button
                onClick={() => changeTheme('deep-charcoal')}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                  theme === 'deep-charcoal'
                    ? 'bg-purple-500/15 text-purple-300 font-semibold'
                    : 'text-[#8B8B96] hover:text-[#F5F5F7] hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                  <span>Deep Charcoal</span>
                </div>
                {theme === 'deep-charcoal' && <Check className="w-3.5 h-3.5 text-purple-400" />}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
