'use client';

import { useState, useEffect, useMemo } from 'react';
import { debounce } from '../utils/performance';

interface BreakpointConfig {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
}

const defaultBreakpoints: BreakpointConfig = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

const emptyBreakpoints: Partial<BreakpointConfig> = {};

export function useResponsive(breakpoints: Partial<BreakpointConfig> = emptyBreakpoints) {
  const finalBreakpoints = useMemo(() => ({ ...defaultBreakpoints, ...breakpoints }), [breakpoints]);
  
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  });

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = debounce(() => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setWindowSize({ width, height });
      setIsMobile(width < finalBreakpoints.md);
      setIsTablet(width >= finalBreakpoints.md && width < finalBreakpoints.lg);
      setIsDesktop(width >= finalBreakpoints.lg);
    }, 100);

    // Set initial values
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [finalBreakpoints]);

  const isBreakpoint = (breakpoint: keyof BreakpointConfig) => {
    return windowSize.width >= finalBreakpoints[breakpoint];
  };

  return {
    windowSize,
    isMobile,
    isTablet,
    isDesktop,
    isBreakpoint,
    breakpoints: finalBreakpoints,
  };
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const media = window.matchMedia(query);
    setMatches(media.matches);

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}
