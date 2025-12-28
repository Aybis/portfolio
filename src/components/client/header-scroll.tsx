'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

interface HeaderScrollProps {
  children: React.ReactNode;
}

/**
 * Wrapper that adds scroll-based styling to header
 *
 * @component Client Component
 */
export function HeaderScroll({ children }: HeaderScrollProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 bg-[var(--color-bg)]/80 px-[var(--container-padding)] py-4 backdrop-blur-xl transition-all duration-300',
        isScrolled && 'border-b border-[var(--color-gray-200)]'
      )}
    >
      {children}
    </header>
  );
}
