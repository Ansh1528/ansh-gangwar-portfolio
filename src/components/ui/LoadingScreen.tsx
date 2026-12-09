import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MonogramLogo } from './MonogramLogo';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LOADING_PARTICLES = [
  { left: '14%', top: '24%', delay: 0 },
  { left: '24%', top: '68%', delay: 0.15 },
  { left: '38%', top: '18%', delay: 0.25 },
  { left: '66%', top: '22%', delay: 0.1 },
  { left: '78%', top: '64%', delay: 0.2 },
  { left: '84%', top: '34%', delay: 0.3 },
  { left: '52%', top: '76%', delay: 0.12 },
  { left: '19%', top: '44%', delay: 0.18 },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const quickTimer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 150);
      return () => window.clearTimeout(quickTimer);
    }

    let current = 12;
    setProgress(current);

    const interval = window.setInterval(() => {
      current = Math.min(100, current + 22);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setVisible(false);
          window.setTimeout(onComplete, 260);
        }, 140);
      }
    }, 95);

    return () => window.clearInterval(interval);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050816] text-slate-50"
          role="status"
          aria-live="polite"
          aria-label="Initializing Data Experience"
        >
          <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-60" />
          <div className="pointer-events-none absolute inset-0 ambient-mesh" />

          {/* Lightweight Animated Data Particles */}
          {!reducedMotion &&
            LOADING_PARTICLES.map((particle, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0.15, scale: 0.8 }}
                animate={{
                  opacity: [0.2, 0.75, 0.2],
                  y: [0, -10, 0],
                  scale: [0.85, 1.25, 0.85],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: particle.delay,
                  ease: 'easeInOut',
                }}
                style={{ left: particle.left, top: particle.top }}
                className="pointer-events-none absolute h-2 w-2 rounded-full bg-sky-400/70 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
              />
            ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 flex flex-col items-center gap-6 px-6 text-center"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-400/25 via-cyan-400/15 to-violet-500/25 blur-xl" />
              <MonogramLogo size={72} className="relative" />
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.22em] text-sky-300 uppercase">
                Initializing Data Experience...
              </p>
              <div className="mx-auto w-56 overflow-hidden rounded-full bg-slate-800/90 p-0.5">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="font-mono text-[11px] tabular-nums text-slate-400">{progress}%</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
