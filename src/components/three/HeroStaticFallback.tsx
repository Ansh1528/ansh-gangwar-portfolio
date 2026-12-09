import React from 'react';

export const HeroStaticFallback: React.FC = () => {
  const bars = [42, 66, 52, 84, 70, 95];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#0B1120]/90 via-[#070D1D]/90 to-[#050816]/95 p-6"
      aria-label="Analytics data visualization scene"
    >
      <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-60" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          <span>SQL · Python · BI Core</span>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-slate-400">
          <span className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-cyan-300">
            SELECT *
          </span>
          <span className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-sky-300">
            pd.DataFrame
          </span>
        </div>
      </div>

      {/* Central Visual Chart Graphic */}
      <div className="relative z-10 my-auto flex items-end justify-center gap-3 pt-8 pb-4">
        {bars.map((height, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div
              className="w-7 sm:w-9 rounded-t-lg bg-gradient-to-t from-sky-500/35 via-cyan-400/65 to-violet-400/90 shadow-[0_0_20px_rgba(56,189,248,0.25)]"
              style={{ height: `${height * 1.5}px` }}
            />
            <span className="font-mono text-[10px] text-slate-500">M{idx + 1}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
        <span>Data Pipeline Active</span>
        <span className="text-sky-400">EDA · KPI · Dashboard</span>
      </div>
    </div>
  );
};
