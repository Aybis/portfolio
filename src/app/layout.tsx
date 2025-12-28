import type { Metadata } from 'next';
import { Syne, DM_Sans, Space_Grotesk } from 'next/font/google';

import './globals.css';

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ama | Data & Technology Operations Leader',
  description:
    'Data & Tech Leader Creating Intelligent Enterprise Platforms. Expert in cloud migration, data architecture, DaaS platforms, and AI engineering.',
  keywords: [
    'data engineering',
    'cloud migration',
    'data architecture',
    'AI platform',
    'enterprise data',
  ],
  authors: [{ name: 'Ama' }],
  creator: 'Ama',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Ama | Data & Technology Operations Leader',
    description: 'Data & Tech Leader Creating Intelligent Enterprise Platforms',
    siteName: 'Ama Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ama | Data & Technology Operations Leader',
    description: 'Data & Tech Leader Creating Intelligent Enterprise Platforms',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
