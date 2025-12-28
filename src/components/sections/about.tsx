import Image from 'next/image';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';
import { Badge } from '../ui/badge';

const stats = [
  { value: '+50TB', label: 'Data Migrated' },
  { value: '+15', label: 'Enterprise Systems' },
  { value: '40%', label: 'Cost Reduction' },
] as const;

/**
 * About section with image and statistics
 *
 * @component Server Component
 */
export function About() {
  return (
    <Section id="about">
      <Container>
        <ScrollAnimation>
          <Badge showDot className="mb-6">
            About Me
          </Badge>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl lg:text-5xl">
            Building Data-Driven
            <br />
            Enterprise Solutions
          </h2>
        </ScrollAnimation>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <ScrollAnimation delay={100}>
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <Image
                src="/images/about.jpg"
                alt="Team collaboration on data projects"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white transition-transform hover:scale-110"
                  aria-label="Play video"
                >
                  <svg
                    className="ml-1 h-6 w-6 text-[var(--color-dark)]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </ScrollAnimation>

          {/* Stats */}
          <ScrollAnimation delay={200}>
            <div className="flex flex-col justify-center">
              <p className="mb-8 text-lg text-[var(--color-gray-500)]">
                With over 7 years of experience in enterprise data engineering, I specialize in
                transforming complex data landscapes into streamlined, efficient platforms that
                drive business value.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-[var(--color-gray-500)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </Container>
    </Section>
  );
}
