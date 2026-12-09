import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { MonogramLogo } from '@/components/ui/MonogramLogo';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { ThemeMode } from '@/hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onResumeAction: () => void;
}

const SECTION_IDS = profileConfig.navigation.map((item) => item.id);

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, onResumeAction }) => {
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-surface shadow-[0_14px_40px_-14px_rgba(2,6,23,0.45)]'
            : 'glass-surface/80 border border-slate-300/40 dark:border-slate-700/45'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
          aria-label="Ansh Gangwar Home"
        >
          <MonogramLogo size={36} className="transition-transform duration-300 group-hover:scale-105" />
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {profileConfig.name}
            </span>
            <span className="block font-mono text-[10px] tracking-wider text-sky-600 uppercase dark:text-sky-400">
              {profileConfig.professionalTitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {profileConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-sky-400/35 bg-sky-400/12"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResumeAction}
            className="hidden items-center gap-1.5 rounded-xl border border-sky-400/35 bg-gradient-to-r from-sky-500/15 to-violet-500/15 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-700 transition-all hover:border-sky-400/70 hover:shadow-[0_0_20px_rgba(56,189,248,0.22)] sm:inline-flex dark:text-sky-200"
          >
            <Download className="h-3.5 w-3.5 text-sky-400" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 bg-white/70 text-slate-700 transition-colors hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-sky-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 bg-white/70 text-slate-700 transition-colors hover:border-sky-400/60 lg:hidden dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl glass-surface p-4 shadow-2xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {profileConfig.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-sky-400/40 bg-sky-400/15 text-sky-600 dark:text-sky-300'
                          : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onResumeAction();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-gradient-to-r from-sky-500/20 to-violet-500/20 px-4 py-2.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-200"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
