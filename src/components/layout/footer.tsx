import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

import { navigationLinks } from '@/data';

import { Container } from './container';

const footerLinks = {
  navigation: navigationLinks,
  services: [
    { label: 'Cloud Migration', href: '#services' },
    { label: 'Data Architecture', href: '#services' },
    { label: 'DaaS Platform', href: '#services' },
    { label: 'AI Engineering', href: '#services' },
  ],
  resources: [
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#portfolio' },
    { label: 'Resume', href: '#' },
  ],
} as const;

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/ama', icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/ama', icon: Github },
  { name: 'Twitter', href: 'https://twitter.com/ama', icon: Twitter },
  { name: 'Email', href: 'mailto:hello@ama.com', icon: Mail },
] as const;

/**
 * Footer component with links and social
 *
 * @component Server Component
 */
export function Footer() {
  return (
    <footer className="bg-[var(--color-dark)] py-16 text-white">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-[family-name:var(--font-syne)] text-xl font-bold"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <svg
                  className="h-4 w-4 text-[var(--color-dark)]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              Ama
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Data & Tech Leader Creating Intelligent Enterprise Platforms.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                  aria-label={social.name}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-[family-name:var(--font-syne)] font-semibold">Navigation</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-[family-name:var(--font-syne)] font-semibold">Services</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-[family-name:var(--font-syne)] font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="mailto:hello@ama.com"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  hello@ama.com
                </Link>
              </li>
              <li>
                <span className="text-sm text-white/60">Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Ama. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
