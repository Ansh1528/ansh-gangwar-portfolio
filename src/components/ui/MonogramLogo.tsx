import React from 'react';

interface MonogramLogoProps {
  size?: number;
  className?: string;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({ size = 36, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ag-logo-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        className="fill-slate-900 dark:fill-[#0B1120]"
      />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke="url(#ag-logo-grad)"
        strokeWidth="2"
        strokeOpacity="0.65"
      />
      <path
        d="M14 43L22.6 20H27.1L33.8 43H29.3L27.8 37.5H20.9L19 43H14ZM22 33.8H26.8L24.5 25.4L22 33.8Z"
        fill="#F8FAFC"
      />
      <path
        d="M49.5 31.4H41.8V35.1H45.6C45.1 38.2 42.9 40.1 39.8 40.1C36.1 40.1 33.9 37.2 33.9 32C33.9 26.8 36.2 23.9 39.9 23.9C42.5 23.9 44.3 25.2 45 27.3H49.4C48.4 22.8 44.9 20 39.9 20C33.5 20 29.4 24.7 29.4 32C29.4 39.2 33.5 44 39.7 44C45.9 44 49.7 39.8 49.7 32.8C49.7 32.3 49.6 31.8 49.5 31.4Z"
        fill="url(#ag-logo-grad)"
      />
      <circle cx="50.5" cy="14.5" r="2.5" fill="#22D3EE" />
    </svg>
  );
};
