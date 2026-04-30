'use client';

import { useEffect, useState } from 'react';

interface SkeletonProps {
  className?: string;
  count?: number;
  height?: string;
  width?: string;
}

export default function Skeleton({ 
  className = '', 
  count = 1, 
  height = 'h-4', 
  width = 'w-full' 
}: SkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) return null;

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`animate-pulse rounded-xl bg-white/[0.07] ${height} ${width} ${className}`}
          style={{
            animationDelay: `${index * 0.1}s`,
            animationDuration: '1.5s'
          }}
        />
      ))}
    </>
  );
}
