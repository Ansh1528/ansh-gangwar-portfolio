import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import { profileConfig } from '@/data/profile';
import { usePerformanceMode } from '@/hooks/usePerformanceMode';
import { CanvasErrorBoundary } from '@/components/ui/CanvasErrorBoundary';
import { HeroStaticFallback } from '@/components/three/HeroStaticFallback';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import { MagneticWrapper } from '@/components/ui/MagneticWrapper';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

interface HeroProps {
  onResumeAction: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onResumeAction }) => {
  const perf = usePerformanceMode();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (perf.reducedMotion) return;
    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % profileConfig.hero.rotatingTitles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [perf.reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-70" />
      <div className="pointer-events-none absolute inset-0 ambient-mesh" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column: Narrative & CTAs */}
        <div className="lg:col-span-6">
          <motion.div
            initial={perf.reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.2em] text-sky-600 uppercase dark:text-sky-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{profileConfig.hero.greeting}</span>
          </motion.div>

          <motion.h1
            initial={perf.reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.06 }}
            className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            {profileConfig.hero.name}
          </motion.h1>

          {/* Animated Rotating Professional Titles */}
          <div className="mt-3 flex min-h-[2.4rem] items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={profileConfig.hero.rotatingTitles[titleIndex]}
                initial={perf.reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={perf.reducedMotion ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className="font-mono text-base font-semibold tracking-wide text-gradient-analytics sm:text-lg"
              >
                {profileConfig.hero.rotatingTitles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={perf.reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.12 }}
            className="mt-4 font-display text-xl font-semibold leading-snug text-slate-800 sm:text-2xl dark:text-slate-100"
          >
            {profileConfig.hero.tagline}
          </motion.p>

          <motion.p
            initial={perf.reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.18 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {profileConfig.hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={perf.reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-8px_rgba(56,189,248,0.55)] transition-all hover:brightness-110"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={onResumeAction}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-sky-400/70 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <Download className="h-4 w-4 text-sky-400" />
                <span>Download Resume</span>
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-700 transition-all hover:border-sky-400/70 dark:text-sky-300"
              >
                <span>Contact Me</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </MagneticWrapper>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={perf.reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <span className="font-mono text-xs tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Connect:
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={profileConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ansh Gangwar GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 bg-white/70 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 hover:text-sky-600 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={profileConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ansh Gangwar LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 bg-white/70 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 hover:text-sky-600 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${profileConfig.email}`}
                aria-label={`Email ${profileConfig.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 bg-white/70 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 hover:text-sky-600 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
            <span className="hidden font-mono text-xs text-slate-500 sm:inline dark:text-slate-400">
              {profileConfig.educationSummary}
            </span>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Analytics Stage + Integrated Portrait Frame */}
        <motion.div
          initial={perf.reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="relative lg:col-span-6"
        >
          <div className="relative h-[430px] w-full overflow-hidden rounded-3xl border border-sky-400/25 bg-[#050816]/80 shadow-[0_25px_70px_-20px_rgba(56,189,248,0.28)] sm:h-[500px] lg:h-[540px]">
            {/* Top Telemetry Bar */}
            <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between rounded-xl border border-white/10 bg-[#050816]/75 px-3.5 py-2 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]" />
                <span className="font-mono text-[11px] tracking-wider text-slate-200">
                  3D ANALYTICS WORKSPACE
                </span>
              </div>
              <span className="font-mono text-[10px] text-sky-400">
                {perf.enable3D ? 'WebGL Interactive' : 'Static Telemetry View'}
              </span>
            </div>

            {/* 3D Canvas or Static Fallback */}
            {perf.enable3D ? (
              <CanvasErrorBoundary fallback={<HeroStaticFallback />}>
                <Suspense fallback={<HeroStaticFallback />}>
                  <HeroScene
                    enableMouseParallax={perf.enableMouseParallax}
                    particleCount={perf.particleCount}
                    dpr={perf.dpr}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <HeroStaticFallback />
            )}

            {/* Integrated Authentic Professional Portrait Frame */}
            <div className="absolute right-3 bottom-3 z-20 w-32 sm:right-4 sm:bottom-4 sm:w-40 lg:w-44">
              <PortraitFrame variant="hero" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
