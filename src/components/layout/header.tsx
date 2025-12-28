import Link from 'next/link';

import { navigationLinks } from '@/data';

import { HeaderScroll } from '../client/header-scroll';
import { MobileMenu } from '../client/mobile-menu';
import { Button } from '../ui/button';

/**
 * Header component with navigation
 *
 * @component Server Component (with Client wrapper for scroll effects)
 */
export function Header() {
  return (
    <HeaderScroll>
      <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-[family-name:var(--font-syne)] text-xl font-bold"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-dark)]">
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          Ama
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <ul className="flex gap-8">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative font-[family-name:var(--font-space-grotesk)] text-sm font-medium text-[var(--color-gray-700)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[var(--color-dark)] after:transition-all after:duration-300 hover:text-[var(--color-dark)] hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild>
            <Link href="mailto:hello@ama.com">Let&apos;s Talk</Link>
          </Button>
        </nav>

        {/* Mobile Menu */}
        <MobileMenu />
      </div>
    </HeaderScroll>
  );
}
