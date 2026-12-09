import React, { useState } from 'react';
import { UserCheck } from 'lucide-react';
import detectedAssets from 'virtual:portfolio-assets';
import { profileConfig } from '@/data/profile';
import { MonogramLogo } from './MonogramLogo';

interface PortraitFrameProps {
  variant?: 'hero' | 'about';
  className?: string;
}

export const PortraitFrame: React.FC<PortraitFrameProps> = ({ variant = 'hero', className = '' }) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  const isHero = variant === 'hero';
  const resolvedHeadshotSrc = detectedAssets.hasHeadshot
    ? detectedAssets.headshotPath
    : null;
  const showImage = Boolean(resolvedHeadshotSrc) && !imageUnavailable;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl glass-panel border border-sky-400/25 p-1.5 transition-all duration-300 hover:border-sky-400/50 ${className}`}
    >
      {/* Subtle Telemetry Frame Corners */}
      <span className="pointer-events-none absolute top-2 left-2 z-20 h-2.5 w-2.5 border-t-2 border-l-2 border-sky-400/80 rounded-tl-xs" />
      <span className="pointer-events-none absolute top-2 right-2 z-20 h-2.5 w-2.5 border-t-2 border-r-2 border-cyan-400/80 rounded-tr-xs" />
      <span className="pointer-events-none absolute bottom-2 left-2 z-20 h-2.5 w-2.5 border-b-2 border-l-2 border-violet-400/80 rounded-bl-xs" />
      <span className="pointer-events-none absolute bottom-2 right-2 z-20 h-2.5 w-2.5 border-b-2 border-r-2 border-sky-400/80 rounded-br-xs" />

      <div
        className={`relative overflow-hidden rounded-xl bg-slate-900/90 ${
          isHero ? 'aspect-[4/4.4]' : 'aspect-[4/4.3]'
        }`}
      >
        {showImage && resolvedHeadshotSrc ? (
          <img
            src={resolvedHeadshotSrc}
            alt={profileConfig.assets.headshotAlt}
            loading={isHero ? 'eager' : 'lazy'}
            onError={() => setImageUnavailable(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#091229] to-[#050816] px-4 py-6 text-center">
            <div className="absolute inset-0 bg-data-grid opacity-55" />
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-400/10 shadow-[0_0_24px_rgba(56,189,248,0.18)]">
                <MonogramLogo size={42} />
              </div>
              <div className="space-y-1">
                <p className="font-display text-sm font-semibold text-slate-100">
                  {profileConfig.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
                  {profileConfig.professionalTitle}
                </p>
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                <UserCheck className="h-3 w-3 shrink-0 text-cyan-400" />
                <span>Add public/images/ansh-headshot.jpg</span>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Identity Pill */}
        <div className="pointer-events-none absolute inset-x-2 bottom-2 z-20 flex items-center justify-between rounded-lg border border-white/10 bg-[#050816]/80 px-3 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            <span className="font-mono text-[10px] font-medium tracking-wider text-slate-200 uppercase">
              {profileConfig.name}
            </span>
          </div>
          <span className="font-mono text-[10px] text-sky-400">
            {profileConfig.location}
          </span>
        </div>
      </div>
    </div>
  );
};
