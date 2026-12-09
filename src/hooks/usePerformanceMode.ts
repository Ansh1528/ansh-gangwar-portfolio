import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { isWebGLSupported } from '@/utils/webgl';

export interface PerformanceProfile {
  isMobile: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
  enable3D: boolean;
  enableMouseParallax: boolean;
  particleCount: number;
  dpr: [number, number];
}

export function usePerformanceMode(): PerformanceProfile {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });
  const [hasWebGL] = useState<boolean>(() => isWebGLSupported());

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const hardwareConcurrency =
    typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 8;
  const deviceMemory =
    typeof navigator !== 'undefined' && 'deviceMemory' in navigator
      ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8)
      : 8;

  const isLowPower = hardwareConcurrency <= 2 || deviceMemory <= 2;

  return {
    isMobile,
    isLowPower,
    reducedMotion,
    enable3D: hasWebGL && !isLowPower && !reducedMotion,
    enableMouseParallax: !isMobile && !reducedMotion && !isLowPower,
    particleCount: isMobile ? 45 : 140,
    dpr: isMobile ? [1, 1.35] : [1, 2],
  };
}
