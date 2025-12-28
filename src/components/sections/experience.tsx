import type { Experiences } from '@/data';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';
import { Badge } from '../ui/badge';

interface ExperienceProps {
  items: Experiences;
}

/**
 * Experience section with timeline
 *
 * @component Server Component
 */
export function Experience({ items }: ExperienceProps) {
  return (
    <Section id="experience">
      <Container>
        <ScrollAnimation>
          <Badge showDot className="mb-6">
            Experience
          </Badge>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl lg:text-5xl">
            Professional Journey
          </h2>
        </ScrollAnimation>

        <div className="mt-12 space-y-0">
          {items.map((exp, index) => (
            <ScrollAnimation key={exp.id} delay={index * 100}>
              <div className="group border-t border-[var(--color-gray-200)] py-8 transition-colors hover:bg-[var(--color-gray-100)]">
                <div className="grid items-start gap-4 md:grid-cols-12">
                  <div className="md:col-span-2">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-sm text-[var(--color-gray-500)]">
                      {exp.endYear
                        ? `${exp.startYear} - ${exp.endYear}`
                        : `${exp.startYear} - Present`}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-[family-name:var(--font-syne)] text-xl font-semibold transition-colors group-hover:text-[var(--color-accent)]">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-gray-500)]">{exp.company}</p>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-[var(--color-gray-700)]">{exp.description}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </Section>
  );
}
