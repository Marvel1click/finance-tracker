'use client';

import { useState, useEffect } from 'react';

interface LazyLoadProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  delay?: number;
}

export default function LazyLoad({ children, fallback = null, delay = 0 }: LazyLoadProps) {
  const [isLoaded, setIsLoaded] = useState(delay === 0);

  useEffect(() => {
    if (delay > 0) {
      const timer = setTimeout(() => setIsLoaded(true), delay);
      return () => clearTimeout(timer);
    }
  }, [delay]);

  if (!isLoaded) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
