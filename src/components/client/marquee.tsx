'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  pauseOnHover?: boolean;
  speed?: 'slow' | 'normal' | 'fast';
}

/**
 * Infinite horizontal scroll marquee with pause on hover
 *
 * @component Client Component
 */
export function Marquee({
  children,
  className,
  pauseOnHover = true,
  speed = 'normal',
}: MarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  const speedClass = {
    slow: '[animation-duration:40s]',
    normal: '[animation-duration:25s]',
    fast: '[animation-duration:15s]',
  };

  return (
    <div
      className={cn('relative flex overflow-hidden', className)}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div
        className={cn(
          'animate-marquee flex shrink-0 items-center gap-16',
          speedClass[speed],
          isPaused && '[animation-play-state:paused]'
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          'animate-marquee flex shrink-0 items-center gap-16',
          speedClass[speed],
          isPaused && '[animation-play-state:paused]'
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}
