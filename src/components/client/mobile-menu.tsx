'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

import { navigationLinks } from '@/data';
import { cn } from '@/lib/utils';

import { Button } from '../ui/button';

/**
 * Mobile navigation menu with overlay
 *
 * @component Client Component
 */
export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[var(--color-gray-100)] lg:hidden"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <nav
        className={cn(
          'fixed top-0 right-0 z-40 flex h-full w-full max-w-sm flex-col bg-[var(--color-bg)] p-8 pt-24 shadow-2xl transition-transform duration-300 lg:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        aria-label="Mobile navigation"
      >
        <ul className="flex flex-col gap-2">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="block rounded-lg px-4 py-3 font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[var(--color-gray-700)] transition-colors hover:bg-[var(--color-gray-100)] hover:text-[var(--color-dark)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-[var(--color-gray-200)] pt-8">
          <Button asChild className="w-full">
            <Link href="mailto:hello@ama.com" onClick={closeMenu}>
              Let&apos;s Talk
            </Link>
          </Button>
        </div>
      </nav>
    </>
  );
}
