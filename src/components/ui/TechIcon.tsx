import React from 'react';
import {
  Activity,
  BarChart3,
  Database,
  FileSpreadsheet,
  Filter,
  Gauge,
  GitBranch,
  LayoutDashboard,
  LineChart,
  SearchCode,
  Sparkles,
} from 'lucide-react';
import type { TechIconKey } from '@/data/skills';

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-6 h-6' }) => {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 3C9.9 3 10.3 5.5 10.3 5.5V8.2H16V9H8.1C8.1 9 4.5 8.6 4.5 14.3C4.5 20 7.7 19.8 7.7 19.8H9.8V17C9.8 17 9.7 13.8 13 13.8H18.4C18.4 13.8 21.5 13.9 21.5 10.8V5.9C21.5 5.9 22 3 15.8 3ZM12.8 5.2C13.4 5.2 13.8 5.6 13.8 6.2C13.8 6.8 13.4 7.2 12.8 7.2C12.2 7.2 11.8 6.8 11.8 6.2C11.8 5.6 12.2 5.2 12.8 5.2Z"
            fill="#38BDF8"
          />
          <path
            d="M16.2 29C22.1 29 21.7 26.5 21.7 26.5V23.8H16V23H23.9C23.9 23 27.5 23.4 27.5 17.7C27.5 12 24.3 12.2 24.3 12.2H22.2V15C22.2 15 22.3 18.2 19 18.2H13.6C13.6 18.2 10.5 18.1 10.5 21.2V26.1C10.5 26.1 10 29 16.2 29ZM19.2 26.8C18.6 26.8 18.2 26.4 18.2 25.8C18.2 25.2 18.6 24.8 19.2 24.8C19.8 24.8 20.2 25.2 20.2 25.8C20.2 26.4 19.8 26.8 19.2 26.8Z"
            fill="#FACC15"
          />
        </svg>
      );

    case 'sql':
      return <Database className={className} style={{ color: '#22D3EE' }} aria-hidden="true" />;

    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8" rx="9" ry="4" stroke="#38BDF8" strokeWidth="2" />
          <path d="M7 8V16C7 18.2 11 20 16 20C21 20 25 18.2 25 16V8" stroke="#38BDF8" strokeWidth="2" />
          <path d="M7 16V24C7 26.2 11 28 16 28C21 28 25 26.2 25 24V16" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      );

    case 'sqlite':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="4" width="20" height="24" rx="4" stroke="#60A5FA" strokeWidth="2" />
          <path d="M11 11H21M11 16H21M11 21H17" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'duckdb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#FACC15" fillOpacity="0.16" stroke="#FACC15" strokeWidth="2" />
          <circle cx="14.5" cy="15.5" r="4.5" fill="#FACC15" />
          <path d="M19 15.5H24.5" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="16" width="5" height="11" rx="1.5" fill="#F59E0B" />
          <rect x="13" y="10" width="5" height="17" rx="1.5" fill="#FBBF24" />
          <rect x="21" y="5" width="5" height="22" rx="1.5" fill="#FDE047" />
        </svg>
      );

    case 'excel':
      return <FileSpreadsheet className={className} style={{ color: '#10B981' }} aria-hidden="true" />;

    case 'matplotlib':
      return <LineChart className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;

    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="4" width="3.5" height="10" rx="1" fill="#8B5CF6" />
          <rect x="8" y="16" width="3.5" height="3.5" rx="1" fill="#22D3EE" />
          <rect x="8" y="21.5" width="3.5" height="6.5" rx="1" fill="#8B5CF6" />
          <rect x="14.5" y="9" width="3.5" height="14" rx="1" fill="#F8FAFC" className="fill-slate-700 dark:fill-slate-100" />
          <rect x="21" y="4" width="3.5" height="6.5" rx="1" fill="#8B5CF6" />
          <rect x="21" y="12.5" width="3.5" height="3.5" rx="1" fill="#FACC15" />
          <rect x="21" y="18" width="3.5" height="10" rx="1" fill="#8B5CF6" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" stroke="#38BDF8" strokeWidth="2" fill="#38BDF8" fillOpacity="0.12" />
          <path d="M11 21V11L21 21V11" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'jupyter':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="11" ry="4.5" transform="rotate(-18 16 16)" stroke="#F97316" strokeWidth="2" />
          <circle cx="24" cy="7" r="2.2" fill="#94A3B8" />
          <circle cx="8" cy="25" r="2.2" fill="#94A3B8" />
          <circle cx="7" cy="9" r="1.6" fill="#F97316" />
        </svg>
      );

    case 'git':
      return <GitBranch className={className} style={{ color: '#FB7185' }} aria-hidden="true" />;

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#38BDF8" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.4" stroke="#38BDF8" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.4" transform="rotate(60 16 16)" stroke="#38BDF8" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.4" transform="rotate(120 16 16)" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#2563EB" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="2" />
          <path d="M9 14H16M12.5 14V23" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 15.2C22 14.3 20.1 14.1 19 15C18 15.8 18.2 17.4 20 18.1C21.8 18.8 23.2 19.6 22.8 21.4C22.4 22.9 20.1 23.3 18.2 22.4" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#14B8A6" fillOpacity="0.16" stroke="#22D3EE" strokeWidth="2" />
          <path d="M17.5 8L11 17.5H16L14.5 24L21 14.5H16L17.5 8Z" fill="#22D3EE" />
        </svg>
      );

    case 'cleaning':
      return <Filter className={className} style={{ color: '#22D3EE' }} aria-hidden="true" />;
    case 'profiling':
      return <SearchCode className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
    case 'eda':
      return <Sparkles className={className} style={{ color: '#8B5CF6' }} aria-hidden="true" />;
    case 'kpi':
      return <Gauge className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
    case 'bi':
      return <Activity className={className} style={{ color: '#22D3EE' }} aria-hidden="true" />;
    case 'dashboard':
      return <LayoutDashboard className={className} style={{ color: '#8B5CF6' }} aria-hidden="true" />;
    case 'dataviz':
      return <BarChart3 className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
  }
};
