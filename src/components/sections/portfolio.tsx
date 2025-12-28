import Image from 'next/image';

import type { PortfolioItems } from '@/data';
import { cn } from '@/lib/utils';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';
import { Badge } from '../ui/badge';

interface PortfolioProps {
  items: PortfolioItems;
}

/**
 * Portfolio section with project grid
 *
 * @component Server Component
 */
export function Portfolio({ items }: PortfolioProps) {
  const getGridClass = (span: 'small' | 'medium' | 'large') => {
    switch (span) {
      case 'large':
        return 'md:col-span-7';
      case 'medium':
        return 'md:col-span-5';
      case 'small':
      default:
        return 'md:col-span-4';
    }
  };

  const getAspectClass = (span: 'small' | 'medium' | 'large') => {
    switch (span) {
      case 'large':
        return 'aspect-[16/9]';
      case 'medium':
        return 'aspect-[4/3]';
      case 'small':
      default:
        return 'aspect-square';
    }
  };

  return (
    <Section id="portfolio" background="muted">
      <Container>
        <ScrollAnimation>
          <Badge showDot className="mb-6">
            Portfolio
          </Badge>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl lg:text-5xl">
            Featured Projects
          </h2>
        </ScrollAnimation>

        <div className="mt-12 grid gap-6 md:grid-cols-12">
          {items.map((project, index) => (
            <ScrollAnimation
              key={project.id}
              delay={index * 100}
              className={cn('col-span-12', getGridClass(project.gridSpan))}
            >
              <div className="group relative overflow-hidden rounded-2xl">
                <div className={cn('relative w-full', getAspectClass(project.gridSpan))}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Badge variant="outline" className="mb-2 w-fit border-white/30 text-white">
                    {project.tech}
                  </Badge>
                  <h3 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{project.category}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </Section>
  );
}
