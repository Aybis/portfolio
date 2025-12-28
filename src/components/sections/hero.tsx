import Image from 'next/image';

import { clientLogos } from '@/data';

import { Marquee } from '../client/marquee';
import { Container } from '../layout/container';

import { ClientLogos } from './client-logos';

/**
 * Hero section with profile, headline, and client logos marquee
 *
 * @component Server Component
 */
export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-12">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h1 className="font-[family-name:var(--font-syne)] text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] font-bold tracking-tight">
              Data
              <br />
              Leader
            </h1>
            <p className="mt-6 max-w-lg text-lg text-[var(--color-gray-500)]">
              Data & Tech Leader Creating Intelligent Enterprise Platforms. I help organizations
              transform their data infrastructure and build AI-powered solutions.
            </p>
          </div>

          {/* Profile Image */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative h-[300px] w-[240px] overflow-hidden rounded-2xl transition-transform duration-500 hover:scale-[1.02] lg:h-[400px] lg:w-[320px]">
              <Image
                src="/images/profile.jpg"
                alt="Ama - Data Operations Lead"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 240px, 320px"
              />
            </div>
          </div>
        </div>
      </Container>

      {/* Client Logos Marquee */}
      <div className="mt-20 border-y border-[var(--color-gray-200)] py-8">
        <Marquee pauseOnHover speed="normal">
          <ClientLogos logos={clientLogos} />
        </Marquee>
      </div>
    </section>
  );
}
